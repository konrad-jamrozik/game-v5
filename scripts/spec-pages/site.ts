import { posix } from 'node:path'

import { allStyleNames, COLORS, FONT_FAMILIES, styleSheet, textColors } from '../../visuals/kit/look.ts'
import { escapeXml } from '../../visuals/kit/canvas.ts'
import { FORMULAS_PATH } from '../compendium/compendium.ts'
import {
  formulaRows,
  headingsWithSlugs,
  headingText,
  isHeading,
  loneImage,
  parseDocument,
  textOf,
  type ParsedDocument,
} from '../spec-linter/markdown.ts'
import {
  FAMILY_KIND,
  FAMILY_ORDER,
  familyDirectoryPath,
  familyOverviewFileName,
  KIND_ORDER,
  kindDirectoryName,
} from '../spec-linter/overviews.ts'
import type { SourceFile, SpecificationCorpus, SpecificationKind } from '../spec-linter/types.ts'
import { auditLogs } from '../spec-docs/balance-passes.ts'
import { renderDocument, SOURCE_URL, type PageContext, type RenderedDocument } from './document.ts'
import { MOVED_DOCUMENTS, movedPageHtml } from './moved.ts'
import { formulasOfTerms, PageTerms } from './page-terms.ts'

/** The game itself, which every page links. */
const GAME_URL = 'https://konrad-jamrozik.github.io/game-v5-impl-web/'
const INDEX_DOCUMENT = 'docs/specs/README.md'
const SITE_NAME = 'Game v5'
export const HEADINGS_SCRIPT = 'look/headings.js'

export interface Site {
  /** The content of every page and of its style sheet, by path in the directory of the site. */
  readonly pages: ReadonlyMap<string, string>
  /** The script that tells the search of every page which headings there are. */
  readonly headings: string
  /** The files under `docs` that the pages show or link, which lie at the same path in the site without `docs/`. */
  readonly assets: ReadonlySet<string>
}

/** The path of the page for a document: its own path without `docs/`, and `index.html` for each `README.md`. */
export function pagePath(documentPath: string): string {
  if (documentPath === INDEX_DOCUMENT) return 'index.html'
  return documentPath
    .replace(/^docs\//, '')
    .replace(/(^|\/)README\.md$/, '$1index.html')
    .replace(/\.md$/, '.html')
}

/** The text of a Markdown snippet without its formatting. */
function plainText(markdown: string): string {
  return textOf(parseDocument({ path: '', content: markdown }).tree)
    .replace(/\s+/g, ' ')
    .trim()
}

interface NavEntry {
  readonly title: string
  readonly path: string
  readonly id: string
  /** Whether it stands a second time where it belongs, which alone shows the sections of the open page. */
  readonly isShortcut?: true
}

interface NavGroup {
  readonly title: string
  readonly entries: readonly NavEntry[]
}

interface NavPart {
  readonly title: string
  readonly groups: readonly NavGroup[]
}

function titleOf(document: ParsedDocument): string {
  const heading = document.headings.find((node) => isHeading(node) && node.depth === 1)
  return heading === undefined ? document.path : headingText(heading)
}

/** Every document in the order in which a reader looks for it: by Specification kind and Family, then all others. */
function navigationOf(documents: ReadonlyMap<string, ParsedDocument>, corpus: SpecificationCorpus): readonly NavPart[] {
  const left = new Set(documents.keys())
  const entry = (path: string, title?: string, id = ''): NavEntry[] => {
    const document = documents.get(path)
    if (document === undefined) return []
    left.delete(path)
    return [{ title: title ?? titleOf(document), path, id }]
  }
  // Whoever looks for what was last found out about the balance of the game knows the report and not its Family.
  const [newest] = auditLogs(documents.keys())
  const newestReport: readonly NavEntry[] =
    newest === undefined ? [] : [{ title: 'Newest Balance report', path: newest, id: '', isShortcut: true }]
  const start: NavGroup = {
    title: 'Start here',
    entries: [
      ...entry(INDEX_DOCUMENT, 'All specifications'),
      ...entry('docs/game-design-brief.md'),
      ...entry(FORMULAS_PATH),
      ...newestReport,
    ],
  }
  const kindParts = KIND_ORDER.map((kind: SpecificationKind): NavPart => {
    const directory = `docs/specs/${kindDirectoryName(kind)}`
    const overview = entry(`${directory}/about-${kindDirectoryName(kind)}.md`, `About ${kind} specifications`)
    const groups = FAMILY_ORDER.filter((family) => FAMILY_KIND[family] === kind).map((family): NavGroup => {
      const about = `docs/specs/${familyDirectoryPath(family)}/${familyOverviewFileName(family)}`
      const members = corpus.specifications
        .filter((specification) => specification.family === family && left.has(specification.path))
        .toSorted((first, second) => first.title.localeCompare(second.title, 'en'))
      return {
        title: family,
        entries: [
          ...entry(about, 'About this Family'),
          ...members.flatMap((specification) => entry(specification.path, undefined, specification.id)),
        ],
      }
    })
    return { title: kind, groups: [{ title: '', entries: overview }, ...groups] }
  })
  const derived = [...left].filter((path) => path.startsWith('docs/derived/')).toSorted()
  const derivedGroup: NavGroup = { title: 'Generated lists', entries: derived.flatMap((path) => entry(path)) }
  const others: NavGroup = { title: 'Notes', entries: [...left].toSorted().flatMap((path) => entry(path)) }
  return [
    { title: '', groups: [start] },
    ...kindParts,
    { title: 'Besides', groups: [derivedGroup, others].filter((group) => group.entries.length > 0) },
  ]
}

function relativeUrl(from: string, to: string): string {
  return posix.relative(posix.dirname(from), to)
}

function navigationHtml(
  navigation: readonly NavPart[],
  current: string,
  page: string,
  sections: RenderedDocument['sections'],
): string {
  const entryHtml = ({ title, path, id, isShortcut }: NavEntry): string => {
    const label = escapeXml(title).replace(/\d{4}-\d{2}-\d{2}/g, '<span class="date">$&</span>')
    const find = escapeXml(`${title} ${id}`.toLowerCase())
    if (path !== current || isShortcut === true) {
      return `<li data-find="${find}"><a href="${relativeUrl(page, pagePath(path))}">${label}</a></li>`
    }
    const inside = sections
      .filter((section) => section.depth <= 2)
      .map(
        (section) =>
          `<li class="depth-${String(section.depth)}"><a href="#${section.slug}">${escapeXml(section.title)}</a></li>`,
      )
    return `<li data-find="${find}" class="current"><a href="#content" aria-current="page">${label}</a><ul>${inside.join('')}</ul></li>`
  }
  const groupHtml = (group: NavGroup): string => {
    const entries = `<ul>${group.entries.map(entryHtml).join('')}</ul>`
    if (group.title === '') return entries
    const open = group.title === 'Start here' || group.entries.some((entry) => entry.path === current)
    return `<details${open ? ' open' : ''}><summary>${escapeXml(group.title)}</summary>${entries}</details>`
  }
  return navigation
    .map(
      (part) => `${part.title === '' ? '' : `<h2>${escapeXml(part.title)}</h2>`}${part.groups.map(groupHtml).join('')}`,
    )
    .join('')
}

/** A script and not a data file, because a browser that opens the pages from the disk reads no data files. */
function headingsScript(sections: ReadonlyMap<string, RenderedDocument['formulas']>): string {
  const headings = [...sections].map(([page, all]) => [page, all.map(({ title, slug }) => [title, slug])])
  return `window.headingsOfPages = ${JSON.stringify(Object.fromEntries(headings))}\n`
}

const ICON = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${COLORS.ground}"/><rect x="6" y="8" width="20" height="16" fill="none" stroke="${COLORS.accent}" stroke-width="4"/></svg>`,
)}`

function pageHtml(options: {
  readonly page: string
  readonly path: string
  readonly rendered: RenderedDocument
  readonly navigation: string
}): string {
  const { page, path, rendered, navigation } = options
  const metadata = (row: string): string => escapeXml(rendered.metadata.get(row) ?? '')
  const family = FAMILY_ORDER.find((candidate) => candidate === rendered.metadata.get('Family'))
  const place = family === undefined ? '' : `<p class="place">${FAMILY_KIND[family]} / ${family}</p>`
  const owns = metadata('Owns')
  const facts = [
    metadata('Spec ID'),
    metadata('Audience') === '' ? '' : `For the ${metadata('Audience')}`,
    `<a href="${SOURCE_URL}/${path}">Markdown on GitHub</a>`,
  ].filter((fact) => fact !== '')
  const home = relativeUrl(page, 'index.html')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeXml(rendered.title)} · ${SITE_NAME}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${owns === '' ? escapeXml(rendered.title) : owns}">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${ICON}">
<link rel="stylesheet" href="${relativeUrl(page, 'look/page.css')}">
<script src="${relativeUrl(page, HEADINGS_SCRIPT)}" defer></script>
<script src="${relativeUrl(page, 'look/page.js')}" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to the text</a>
<div class="bar"><button type="button" aria-controls="navigation" aria-expanded="false">Menu</button><a href="${home}">${SITE_NAME}</a></div>
<nav id="navigation" aria-label="Specifications">
<div class="site">
<p><a href="${home}">${SITE_NAME}</a><a href="${GAME_URL}">Play the game</a></p>
<input type="search" placeholder="Search all headings" aria-label="Search all headings">
<p class="nothing" role="status" hidden>Nothing has these words.</p>
</div>
${navigation}
</nav>
<main id="content">
<header>${place}<h1>${escapeXml(rendered.title)}</h1>${owns === '' ? '' : rendered.owns}<p class="facts">${facts.join(' · ')}</p></header>
${rendered.html}
</main>
</body>
</html>
`
}

function fontFace(family: string, weight: number, file: string): string {
  return `@font-face{font-family:"${family}";font-weight:${String(weight)};font-display:swap;src:url(fonts/${file}) format("woff2")}`
}

/** The style sheet of all pages: the colours and fonts of the look, the styles of all drawings, then `rules`. */
export function siteStyleSheet(rules: string): string {
  const variables = [
    ...Object.entries(COLORS).map(([name, value]) => `--${name}:${value}`),
    ...Object.entries(FONT_FAMILIES).map(([name, value]) => `--${name}-font:${value}`),
  ]
  return [
    ...FONT_FILES.map(({ family, weight, file }) => fontFace(family, weight, file)),
    `:root{${variables.join(';')}}`,
    rules.trim(),
    styleSheet(allStyleNames()),
    // The links inside a text take its colour from here, see "svg a.term".
    ...textColors().map(([name, color]) => `.v-${name}{color:${color}}`),
    '',
  ].join('\n')
}

/** The font files of the pages, each with its package. */
export const FONT_FILES = [
  { family: 'Barlow', weight: 400, package: 'barlow', file: 'barlow-latin-400-normal.woff2' },
  { family: 'Barlow', weight: 500, package: 'barlow', file: 'barlow-latin-500-normal.woff2' },
  { family: 'Barlow', weight: 600, package: 'barlow', file: 'barlow-latin-600-normal.woff2' },
  {
    family: 'Barlow Condensed',
    weight: 600,
    package: 'barlow-condensed',
    file: 'barlow-condensed-latin-600-normal.woff2',
  },
  {
    family: 'Barlow Condensed',
    weight: 700,
    package: 'barlow-condensed',
    file: 'barlow-condensed-latin-700-normal.woff2',
  },
  { family: 'JetBrains Mono', weight: 400, package: 'jetbrains-mono', file: 'jetbrains-mono-latin-400-normal.woff2' },
  { family: 'JetBrains Mono', weight: 500, package: 'jetbrains-mono', file: 'jetbrains-mono-latin-500-normal.woff2' },
] as const

/** The paragraph with which each section of a document begins, by its path, "#", and the address of the heading. */
function beginningsOf(path: string, document: ParsedDocument): readonly (readonly [place: string, text: string])[] {
  return headingsWithSlugs(document).flatMap(({ heading, slug }) => {
    const next = document.children[document.children.indexOf(heading) + 1]
    return next?.type === 'paragraph' && loneImage(next) === undefined ? [[`${path}#${slug}`, textOf(next)]] : []
  })
}

/**
 * Builds a page for every Markdown file of `files`. `drawings` holds the content of the SVG images that a page shows
 * itself, by path.
 */
export function buildSite(
  files: readonly SourceFile[],
  corpus: SpecificationCorpus,
  drawings: ReadonlyMap<string, string>,
): Site {
  const documents = new Map(
    files.filter((file) => file.path.endsWith('.md')).map((file) => [file.path, parseDocument(file)]),
  )
  const specifications = corpus.specifications.flatMap(({ path, title, family }) => {
    const document = documents.get(path)
    return document === undefined ? [] : [{ path, title, family, document }]
  })
  const formulas = documents.get(FORMULAS_PATH)
  const formulaOf = formulasOfTerms(formulas === undefined ? [] : formulaRows(formulas), FORMULAS_PATH)
  const terms = corpus.glossary.map((record) => ({
    ...record,
    definition: plainText(record.definitionMarkdown),
    formula: formulaOf(record.term),
  }))
  const context: PageContext = {
    pageOf: (path) => (documents.has(path) ? pagePath(path) : undefined),
    terms: new PageTerms(specifications, terms),
    formulas: new Map(
      [...documents].flatMap(([path, document]) =>
        formulaRows(document).map(({ slug, label, formula }) => [`${path}#${slug}`, `${label}\n${formula}`] as const),
      ),
    ),
    beginnings: new Map([...documents].flatMap(([path, document]) => beginningsOf(path, document))),
    drawings,
  }
  const navigation = navigationOf(documents, corpus)
  const pages = new Map<string, string>()
  const assets = new Set<string>()
  const sections = new Map<string, RenderedDocument['formulas']>()
  for (const [path, document] of documents) {
    const page = pagePath(path)
    const rendered = renderDocument(document, page, context)
    for (const asset of rendered.assets) assets.add(asset)
    sections.set(page, [...rendered.sections, ...rendered.formulas])
    pages.set(
      page,
      pageHtml({ page, path, rendered, navigation: navigationHtml(navigation, path, page, rendered.sections) }),
    )
  }
  for (const [from, to] of MOVED_DOCUMENTS) {
    const document = documents.get(to)
    if (document === undefined || documents.has(from)) continue
    pages.set(pagePath(from), movedPageHtml(pagePath(from), pagePath(to), titleOf(document)))
  }
  return { pages, headings: headingsScript(sections), assets }
}
