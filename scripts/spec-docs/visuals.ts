import { readdir } from 'node:fs/promises'
import { basename } from 'node:path/posix'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import type { Image } from 'mdast'
import type { Node } from 'unist'

import type { Draw, GameRecord, VisualInput } from '../../visuals/kit/input.ts'
import { svgDocument } from '../../visuals/kit/svg.ts'
import {
  isCodeBlock,
  isHeading,
  isImage,
  isParent,
  isTable,
  lineOf,
  loneImage,
  parseDocument,
  textOf,
  visit,
  type ParsedDocument,
} from '../spec-linter/markdown.ts'
import { decodeUrlPart, isExternalUrl, resolvePath, splitUrl } from '../spec-linter/paths.ts'
import type { SourceFile, SpecificationCorpus } from '../spec-linter/types.ts'
import { needsResultBasis, resultBasisProblems } from './result-basis.ts'
import { isHtml, markProblems, numbersOfTable, parseVisualMark, tablesOfDrawing } from './visual-marks.ts'

/** The directory of the generated drawings, one folder for each specification that shows any. */
export const VISUALS_DIRECTORY = 'docs/images/visuals'
/** The directory of the files that draw them, with the same folders, and with the kit that all of them share. */
export const DRAWINGS_DIRECTORY = 'visuals'
const KIT_FOLDER = 'kit'

/** A drawing that a document shows. */
export interface VisualReference {
  /** The folder and the name of the drawing, e.g. `balance-pass/balance-pass-loop`. */
  readonly name: string
  readonly documentPath: string
  readonly line: number
  readonly alt: string
  readonly caption: string
  readonly input: VisualInput
  /** Everything that the section around the drawing says, with its table of numbers. */
  readonly sectionText: string
}

export interface RenderedVisuals {
  readonly outputs: ReadonlyMap<string, string>
  readonly findings: readonly string[]
}

/** The path of the drawing that an image shows, or `undefined` when it shows something else. */
export function drawingPathOf(image: Image, documentPath: string): string | undefined {
  if (isExternalUrl(image.url)) return undefined
  const path = decodeUrlPart(splitUrl(image.url).path)
  if (path === undefined) return undefined
  const resolved = resolvePath(documentPath, path)
  return resolved.startsWith(`${VISUALS_DIRECTORY}/`) ? resolved : undefined
}

/** The text of the nodes between the heading before `index` and the next heading of any depth. */
function sectionTextAround(document: ParsedDocument, index: number): string {
  const { children } = document
  let start = index
  while (start > 0) {
    const node = children[start - 1]
    if (node === undefined || isHeading(node)) break
    start -= 1
  }
  let end = index
  while (end < children.length) {
    const node = children[end]
    if (node === undefined || isHeading(node)) break
    end += 1
  }
  return children.slice(start, end).map(spacedText).join(' ')
}

/** The text of a node with a space between its blocks and cells. */
function spacedText(node: Node): string {
  if (isTable(node)) {
    return node.children.map((row) => row.children.map((cell) => textOf(cell)).join(' ')).join(' ')
  }
  if (node.type === 'paragraph') return textOf(node)
  return isParent(node) ? node.children.map(spacedText).join(' ') : textOf(node)
}

/** The drawings that `document` shows, and what is wrong with how it shows them and its marked tables. */
export function visualsOf(document: ParsedDocument): {
  readonly references: readonly VisualReference[]
  readonly findings: readonly string[]
} {
  const references: VisualReference[] = []
  const findings: string[] = []
  const alone = new Set<Image>()
  const { children } = document
  for (const [index, node] of children.entries()) {
    const at = `${document.path}:${String(lineOf(node))}`
    if (isHtml(node)) {
      try {
        const next = children[index + 1]
        const mark = parseVisualMark(node.value)
        if (mark === undefined) continue
        if (next === undefined || !isTable(next)) {
          findings.push(`${at}: the mark of a table must stand directly before the table.`)
        } else {
          findings.push(...markProblems(mark, next).map((problem) => `${at}: ${problem}`))
          if (mark.name === 'gallery') {
            visit(next, (inner) => {
              if (isImage(inner)) alone.add(inner)
            })
          }
        }
      } catch (error: unknown) {
        findings.push(`${at}: ${error instanceof Error ? error.message : String(error)}`)
      }
      continue
    }
    const image = loneImage(node)
    const path = image === undefined ? undefined : drawingPathOf(image, document.path)
    if (image === undefined || path === undefined) continue
    alone.add(image)
    const name = path.slice(VISUALS_DIRECTORY.length + 1).replace(/\.svg$/, '')
    const folder = basename(document.path, '.md')
    if (!path.endsWith('.svg') || name.split('/').length !== 2 || !name.startsWith(`${folder}/`)) {
      findings.push(`${at}: a drawing of this document must lie in ${VISUALS_DIRECTORY}/${folder}/ and end in .svg.`)
      continue
    }
    if ((image.alt ?? '') === '') findings.push(`${at}: the drawing "${name}" needs an alternative text.`)
    if ((image.title ?? '') === '') {
      findings.push(`${at}: the drawing "${name}" needs a caption, written as the title of the image.`)
    }
    const { basis, legend, numbers } = tablesOfDrawing(children, index)
    if (numbers.length > 0 && legend === undefined) {
      findings.push(
        `${at}: the chart "${name}" needs a Detailed legend, i.e. a table marked "legend" directly below it.`,
      )
    }
    if (basis !== undefined) {
      findings.push(...resultBasisProblems(basis).map((problem) => `${at}: ${problem}`))
    } else if (numbers.length > 0 && needsResultBasis(document.path)) {
      findings.push(`${at}: the chart "${name}" needs a Result basis, i.e. a table marked "basis" directly below it.`)
    }
    references.push({
      name,
      documentPath: document.path,
      line: lineOf(node),
      alt: image.alt ?? '',
      caption: image.title ?? '',
      input: { numbers: numbers.map(numbersOfTable) },
      sectionText: sectionTextAround(document, index),
    })
  }
  visit(document.tree, (node) => {
    const at = `${document.path}:${String(lineOf(node))}`
    if (isImage(node) && !alone.has(node) && drawingPathOf(node, document.path) !== undefined) {
      findings.push(`${at}: a drawing must stand in a paragraph of its own.`)
    }
    if (isCodeBlock(node) && node.lang === 'mermaid') {
      findings.push(`${at}: no page can show a Mermaid chart; draw it in ${DRAWINGS_DIRECTORY}/ instead.`)
    }
  })
  return { references, findings }
}

/** The words of a text without case, punctuation, and line breaks, so that a label can be found in a sentence. */
function plainWords(text: string): string {
  return ` ${text
    .toLowerCase()
    .replaceAll('’', "'")
    .replace(/[^\p{L}\p{N}%']+/gu, ' ')
    .trim()} `
}

/** What the drawing says and its document does not, so that somebody who only reads the document would miss it. */
export function unsaidStatements(statements: readonly string[], reference: VisualReference): readonly string[] {
  const said = plainWords([reference.alt, reference.caption, reference.sectionText].join(' . '))
  return statements.filter((statement) => !said.includes(plainWords(statement)))
}

/** The Prohibited synonyms of more than one word that stand for one canonical term wherever they appear. */
export function unconditionalSynonyms(corpus: SpecificationCorpus): ReadonlyMap<string, string> {
  const synonyms = new Map<string, string>()
  const terms = new Set(corpus.glossary.map((record) => record.term.toLowerCase()))
  for (const record of corpus.glossary) {
    const cell = textOf(
      parseDocument({ path: '', content: record.prohibitedSynonymsMarkdown.replaceAll('|', ' ') }).tree,
    )
    for (const part of cell.split(/[,;]/)) {
      const synonym = part.replace(/[“”"]/g, '').trim()
      const words = synonym.split(/\s+/)
      if (words.length < 2 || words.length > 4 || /[.():]|\b(?:naming|for|when|as|of a|in)\b/.test(synonym)) continue
      if (!terms.has(synonym.toLowerCase())) synonyms.set(synonym, record.term)
    }
  }
  return synonyms
}

function synonymFindings(
  text: string,
  synonyms: ReadonlyMap<string, string>,
  terms: readonly string[],
): readonly string[] {
  const words = plainWords(text)
  return [...synonyms].flatMap(([synonym, term]) => {
    const needle = plainWords(synonym)
    if (!words.includes(needle)) return []
    const insideTerm = terms.some((other) => {
      const longer = plainWords(other)
      return longer !== needle && longer.includes(needle) && words.includes(longer)
    })
    return insideTerm ? [] : [`says "${synonym}", a Prohibited synonym of "${term}"`]
  })
}

function isDrawModule(module: unknown): module is { readonly default: Draw } {
  return typeof module === 'object' && module !== null && 'default' in module && typeof module.default === 'function'
}

/** Loads the function that makes the drawing `name` from the repository at `root`. */
export async function loadDrawing(root: string, name: string): Promise<Draw> {
  const module: unknown = await import(pathToFileURL(resolve(root, DRAWINGS_DIRECTORY, `${name}.ts`)).href)
  if (!isDrawModule(module)) throw new Error('its file has no default export that draws it.')
  return module.default
}

/** The names of all drawings that have a file, e.g. `balance-pass/balance-pass-loop`. */
export async function drawingNames(root: string): Promise<readonly string[]> {
  const folders = await readdir(resolve(root, DRAWINGS_DIRECTORY), { withFileTypes: true })
  const names: string[] = []
  for (const folder of folders) {
    if (!folder.isDirectory() || folder.name === KIT_FOLDER) continue
    for (const file of await readdir(resolve(root, DRAWINGS_DIRECTORY, folder.name))) {
      // A name that begins with an underscore is a part that the drawings of the folder share.
      if (file.endsWith('.ts') && !file.startsWith('_')) names.push(`${folder.name}/${file.slice(0, -3)}`)
    }
  }
  return names.toSorted()
}

export interface VisualSources {
  /** The names of all drawings that have a file. */
  readonly names: readonly string[]
  readonly load: (name: string) => Promise<Draw>
}

const NO_RECORDS: ReadonlyMap<string, GameRecord> = new Map()

/** Draws every drawing that a document shows, from `records` of the game data, and names what is wrong with it. */
export async function renderVisuals(
  files: readonly SourceFile[],
  corpus: SpecificationCorpus,
  sources: VisualSources,
  records: ReadonlyMap<string, GameRecord> = NO_RECORDS,
): Promise<RenderedVisuals> {
  const outputs = new Map<string, string>()
  const findings: string[] = []
  const synonyms = unconditionalSynonyms(corpus)
  const terms = corpus.glossary.map((record) => record.term)
  const shown = new Map<string, string>()
  for (const file of files) {
    const path = file.path.replace(/\\/g, '/')
    if (!path.endsWith('.md')) continue
    const document = parseDocument({ path, content: file.content })
    const { references, findings: documentFindings } = visualsOf(document)
    findings.push(...documentFindings)
    for (const reference of references) {
      const at = `${reference.documentPath}:${String(reference.line)}: the drawing "${reference.name}"`
      const first = shown.get(reference.name)
      if (first !== undefined) {
        findings.push(`${at} is shown already in ${first}; link to it instead.`)
        continue
      }
      shown.set(reference.name, reference.documentPath)
      if (!sources.names.includes(reference.name)) {
        findings.push(`${at} has no file ${DRAWINGS_DIRECTORY}/${reference.name}.ts.`)
        continue
      }
      try {
        const draw = await sources.load(reference.name)
        const drawing = draw({ ...reference.input, records })
        findings.push(...drawing.problems.map((problem) => `${at}: ${problem}`))
        findings.push(
          ...unsaidStatements(drawing.statements, reference).map(
            (statement) =>
              `${at} says "${statement}", and neither its alternative text, its caption, nor its section does.`,
          ),
        )
        // What a drawing says stands in its alternative text, its caption, or its section, which the linter reads.
        for (const text of [reference.alt, reference.caption]) {
          findings.push(...synonymFindings(text, synonyms, terms).map((finding) => `${at} ${finding}.`))
        }
        const comment = `Drawn by ${DRAWINGS_DIRECTORY}/${reference.name}.ts. Change that file and run npm run docs:generate; do not edit this one.`
        outputs.set(`${VISUALS_DIRECTORY}/${reference.name}.svg`, svgDocument(drawing, reference.alt, comment))
      } catch (error: unknown) {
        findings.push(`${at}: ${error instanceof Error ? error.message : String(error)}`)
      }
    }
  }
  for (const name of sources.names) {
    if (!shown.has(name)) findings.push(`${DRAWINGS_DIRECTORY}/${name}.ts: no document shows this drawing.`)
  }
  return { outputs, findings }
}
