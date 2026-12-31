import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { posix, resolve } from 'node:path'

import { describe, expect, test } from 'vitest'

import { removePages, siteOf, STYLE_SHEET } from '../scripts/spec-pages/build.ts'
import { MOVED_DOCUMENTS } from '../scripts/spec-pages/moved.ts'
import {
  buildSite,
  FONT_FILES,
  HEADINGS_SCRIPT,
  pagePath,
  siteStyleSheet,
  type Site,
} from '../scripts/spec-pages/site.ts'
import type { SourceFile, SpecificationCorpus } from '../scripts/spec-linter/types.ts'
import { Canvas } from '../visuals/kit/canvas.ts'
import { svgDocument } from '../visuals/kit/svg.ts'

const INDEX = 'docs/specs/README.md'
const PARCELS = 'docs/specs/design/mechanics/parcels.md'
const PAGE = 'specs/design/mechanics/parcels.html'

const CORPUS: SpecificationCorpus = {
  specifications: [{ id: 'PARCEL', family: 'Mechanics', title: 'Parcels', owns: 'How Parcels travel.', path: PARCELS }],
  relationships: [],
  glossary: [
    {
      term: 'Parcel',
      definitionMarkdown: 'A box that a **customer** sends.',
      prohibitedSynonymsMarkdown: '',
      ownerId: 'PARCEL',
      ownerPath: PARCELS,
      anchor: 'glossary',
    },
    {
      term: 'Parcel weight',
      definitionMarkdown: 'How heavy a Parcel is.',
      prohibitedSynonymsMarkdown: 'Load',
      ownerId: 'PARCEL',
      ownerPath: PARCELS,
      anchor: 'glossary',
    },
    {
      term: 'Order',
      definitionMarkdown: 'What a customer asks for.',
      prohibitedSynonymsMarkdown: '',
      ownerId: 'PARCEL',
      ownerPath: PARCELS,
      anchor: 'glossary',
    },
  ],
}

function weightDrawing(): string {
  const canvas = new Canvas(400, 100)
  canvas.text(20, 50, 'Heavy', 'body')
  canvas.text(200, 50, ['The Parcel', 'weight & price'], 'body')
  canvas.question({ x: 90, y: 44 }, 'Heavy', '#what-heavy-means')
  return svgDocument(canvas.finish(), 'Heavy.', 'Drawn by a test.')
}

/** The site of an index, of one specification that holds `body` after its metadata, and of `others`. */
function siteWith(body: string, others: readonly SourceFile[] = []): Site {
  const files: readonly SourceFile[] = [
    { path: INDEX, content: '# All specifications\n\nSee [Parcels](design/mechanics/parcels.md).\n' },
    {
      path: PARCELS,
      content: [
        '# Parcels',
        '| Metadata | Value |\n| --- | --- |\n| Spec ID | PARCEL |\n| Family | Mechanics |\n| Owns | How Parcels travel. |',
        body,
        '',
      ].join('\n\n'),
    },
    ...others,
  ]
  return buildSite(files, CORPUS, new Map([['docs/images/visuals/parcels/weight.svg', weightDrawing()]]))
}

/** A table of formulas that has a single row. */
const formulaTable = (row: string): string => `| What | Formula |\n| --- | --- |\n| ${row} |`

/** The page of that specification. */
function pageWith(body: string): string {
  return siteWith(body).pages.get(PAGE) ?? ''
}

describe('the page of a specification', () => {
  test('lies where its document lies, without docs and with the extension of a page', () => {
    expect(pagePath(INDEX)).toBe('index.html')
    expect(pagePath(PARCELS)).toBe(PAGE)
    expect(pagePath('docs/derived/README.md')).toBe('derived/index.html')
    expect(pagePath('docs/game-design-brief.md')).toBe('game-design-brief.html')
    expect([...siteWith('Text.').pages.keys()]).toEqual(['index.html', PAGE])
  })

  test('is found at the address where its document lay before', () => {
    for (const [from, to] of MOVED_DOCUMENTS) {
      const { pages } = siteWith('Text.', [{ path: to, content: '# Prices\n\nText.\n' }])
      const old = pages.get(pagePath(from)) ?? ''
      const url = posix.relative(posix.dirname(pagePath(from)), pagePath(to))
      expect(old).toContain(`location.replace('${url}' + location.hash)`)
      expect(old).toContain(`<a href="${url}">Prices</a>`)
    }
  })

  test('opens with its title and with what it is responsible for, and shows no metadata table', () => {
    const page = pageWith('# Weight\n\nText.')
    expect(page).toMatch(/<h1>Parcels<\/h1><p class="owns">How .*travel\.<\/p>/)
    expect(page).toContain('<p class="place">Design / Mechanics</p>')
    expect(page).toContain('<h2 id="weight">Weight')
    expect(page).not.toContain('Metadata')
  })

  test('is named in the navigation of every page, with its own sections where it is open', () => {
    const site = siteWith('# Weight\n\nText.')
    expect(site.pages.get('index.html')).toContain('<a href="specs/design/mechanics/parcels.html">Parcels</a>')
    expect(site.pages.get(PAGE)).toContain('<li class="depth-1"><a href="#weight">Weight</a></li>')
  })

  test('leads to the newest Balance report from every page', () => {
    const logs = ['2026-01-02', '2026-03-04'].map((day) => ({
      path: `docs/specs/implementation/autopilot-studies/balance-pass-${day}.md`,
      content: `# Audit Log, ${day}\n`,
    }))
    const { pages } = siteWith('Text.', logs)
    const newest = 'implementation/autopilot-studies/balance-pass-2026-03-04.html'
    expect(pages.get('index.html')).toContain(`<a href="specs/${newest}">Newest Balance report</a>`)
    expect(pages.get(`specs/${newest}`)?.match(/aria-current="page"/g)).toHaveLength(1)
  })

  test('is found by every heading at any depth, each with its anchor', () => {
    const { headings, pages } = siteWith('# Weight\n\nText.\n\n## Heavy lids\n\nText.\n\n### Lids of iron\n\nText.')
    expect(headings).toBe(
      `window.headingsOfPages = {"index.html":[],"${PAGE}":[["Weight","weight"],["Heavy lids","heavy-lids"],["Lids of iron","lids-of-iron"]]}\n`,
    )
    expect(pages.get(PAGE)).toContain('<script src="../../../look/headings.js" defer></script>')
    expect(pages.get(PAGE)).not.toContain('<a href="#lids-of-iron">')
  })

  test('leads to the pages of other documents, and to GitHub for everything that has none', () => {
    const page = pageWith(
      'See [all](../../README.md#all-specifications), [here](#weight), and [the code](../../../../scripts/a.ts).\n\n# Weight\n\nText.',
    )
    expect(page).toContain('<a href="../../../index.html#all-specifications">all</a>')
    expect(page).toContain('<a href="#weight">here</a>')
    expect(page).toContain('<a href="https://github.com/konrad-jamrozik/game-v5/blob/main/scripts/a.ts">the code</a>')
  })

  test('explains a term of a Glossary where a text links it', () => {
    const page = pageWith('Two [Parcels](#glossary).\n\n# Glossary\n\nText.')
    expect(page).toContain('<a href="#glossary" class="term" data-tip="A box that a customer sends.">Parcels</a>')
  })

  /** The page with each Term link as its words and the first word of its tooltip in brackets. */
  function marked(body: string): string {
    return pageWith(body).replace(
      /<a (?:class="term" href="#glossary"|href="#glossary" class="term") data-tip="(\w+)[^"]*">([^<]*)<\/a>/g,
      '[$2: $1]',
    )
  }

  test('links every mention of a term, wherever it stands', () => {
    const page = marked(
      'A Parcel is a Parcel.\n\n- **Parcels** for all\n\n## The Parcel weight\n\n| Parcel | Price |\n| --- | --- |\n| Two Parcels | 20 |',
    )
    expect(page).toContain('<p>A [Parcel: A] is a [Parcel: A].</p>')
    expect(page).toContain('<strong>[Parcels: A]</strong> for all')
    expect(page).toMatch(/<h3 id="the-parcel-weight">The \[Parcel weight: How\]</)
    expect(page).toMatch(/<th [^>]*scope="col">\[Parcel: A\]</)
    expect(page).toMatch(/<th [^>]*scope="row">Two \[Parcels: A\]</)
    expect(page).toContain('<p class="owns">How [Parcels: A] travel.</p>')
  })

  test('gives every formula an address, a place in the search, and a tooltip on its links and its term', () => {
    const { pages, headings } = siteWith(
      `See [the fare](#price--fare) of a Parcel weight.\n\n# Price\n\n${formulaTable('Fare | = 2 × weight')}`,
      [
        {
          path: 'docs/derived/formulas.md',
          content: `# Formulas\n\n## Box\n\n${formulaTable('Parcel weight | = lid + box')}\n`,
        },
      ],
    )
    const page = pages.get(PAGE) ?? ''
    expect(page).toMatch(/<tr id="price--fare">/)
    expect(page).toMatch(/<a href="#price--fare"[^>]*data-tip="Fare\n= 2 × weight">the fare<\/a>/)
    expect(headings).toContain('"price--fare"')
    expect(page).toContain('data-tip="How heavy a Parcel is.\n\nFormula: = lid + box">Parcel weight</a>')
  })

  test('leaves alone what is no mention, or a link already', () => {
    const page = marked(
      'A `Parcel` and [this Parcel](#weight), but [Parcels](../../README.md) explain themselves.\n\nOrder the lids. An order comes in, and every order leaves, but an Order is kept.\n\n# Weight\n\nText.',
    )
    expect(page).toContain('<code>Parcel</code> and <a href="#weight">this Parcel</a>')
    expect(page).toContain('<a href="../../../index.html" data-tip="A box that a customer sends.">Parcels</a>')
    expect(page).toContain(
      '<p>Order the lids. An order comes in, and every order leaves, but an [Order: What] is kept.</p>',
    )
  })

  test('does not lead from the Glossary to the very row that is read', () => {
    const page = marked(
      '# Glossary\n\n| Term | Definition | Prohibited synonyms |\n| --- | --- | --- |\n| Parcel weight | How heavy a Parcel is; no Parcel weight is 0. | Parcel load |',
    )
    expect(page).toMatch(/scope="row">Parcel weight</)
    expect(page).toContain('>How heavy a [Parcel: A] is; no Parcel weight is 0.<')
    expect(page).toContain('>Parcel load<')
  })

  test('links the terms inside a drawing, also one that runs over two lines', () => {
    const page = marked('![Heavy.](../../../images/visuals/parcels/weight.svg "Heavy.")')
    expect(page).toMatch(/<text [^>]*>The \[Parcel: How\]<\/text>\n<text [^>]*>\[weight: How\] &amp; price<\/text>/)
    expect(page).toMatch(/<svg [^>]*role="group"/)
  })

  test('makes a question mark in a drawing a link that tells how the definition begins', () => {
    const image = '![Heavy.](../../../images/visuals/parcels/weight.svg "Heavy.")'
    const page = pageWith(`${image}\n\n# What heavy means\n\nMore than **20** kg.\n\nWithout the box.`)
    const link = /<a class="ask" ([^>]*)>([\s\S]*?)<\/a>/.exec(page)
    expect(link?.[1]).toBe(
      'href="#what-heavy-means" aria-label="Heavy: what it means exactly" data-tip="More than 20 kg."',
    )
    expect(link?.[2]).toContain('>?</text>')
  })

  test('holds each drawing itself, under a headline, with its legend and its numbers folded away', () => {
    const image =
      '![Heavy.](../../../images/visuals/parcels/weight.svg "Heavy boxes cost more. The line tells the price.")'
    const numbers = '<!-- visual: numbers -->\n\n| Weight | Price |\n| --- | --- |\n| 1 | 20 |'
    const legend = '<!-- visual: legend -->\n\n| What is drawn | What it shows |\n| --- | --- |\n| Line | Price |'
    const page = pageWith(`Text.\n\n${image}\n\n${legend}\n\n${numbers}\n\nMore.`)
    expect(page).toContain(
      '<figure class="drawing" id="drawing-weight"><figcaption><b>Heavy boxes cost more</b><span>The line tells the price.</span></figcaption>',
    )
    expect(page).toContain('aria-label="Heavy."')
    expect(page).toContain('<details class="legend"><summary>Detailed legend</summary>')
    expect(page.indexOf('Detailed legend')).toBeLessThan(page.indexOf('<details><summary>Show the numbers</summary>'))
    expect(page.match(/<table/g)).toHaveLength(2)
    // The page has the style sheet of every drawing already.
    expect(page).not.toContain('<style>')
  })

  test('shows any other image as a picture, whose file comes along', () => {
    const site = siteWith('Text.\n\n![The Depot.](../../../images/screens/depot.png "The Depot")')
    expect(site.pages.get(PAGE)).toContain('<figure class="picture"><a href="../../../images/screens/depot.png">')
    expect([...site.assets]).toEqual(['docs/images/screens/depot.png'])
  })

  test('colours the cells of a marked table by their texts', () => {
    const matrix = pageWith(
      '<!-- visual: matrix strong="Again" quiet="Only the*" -->\n\n| Part | Work |\n| --- | --- |\n| Lid | Again |\n| Hinge | Partly |\n| Box | Only the floor |',
    )
    expect(matrix).toContain('<div class="scroll table matrix">')
    const classes = [...matrix.matchAll(/<td class="([^"]*)" data-label="Work">([^<]*)</g)]
    expect(classes.map((match) => [match[2], match[1]?.split(' ').at(-1)])).toEqual([
      ['Again', 'strong'],
      ['Partly', 'partly'],
      ['Only the floor', 'quiet'],
    ])
    const verdicts = pageWith(
      '<!-- visual: verdicts good="Met" bad="Missed" -->\n\n| Target | Result |\n| --- | --- |\n| Fast | Met |\n| Cheap | Missed |\n| Safe | Unknown |',
    )
    expect(verdicts).toMatch(/<td class="[^"]*good" data-label="Result">Met</)
    expect(verdicts).toMatch(/<td class="[^"]*bad" data-label="Result">Missed</)
    expect(verdicts).not.toMatch(/<td class="[^"]*(?:good|care|bad)" data-label="Result">Unknown</)
  })

  test('shows each row of a table of suggestions as a card, with the old and the new side by side', () => {
    const page = pageWith(
      '<!-- visual: cards old="Today" new="New" -->\n\n| Nr. | Change | Today | New | Why |\n| --- | --- | --- | --- | --- |\n| 1 | Lighter lids | 2 kg | 1 kg | Lids are heavy. |',
    )
    expect(page).toContain('<ol class="cards"><li><span class="count">1</span><h4>Lighter lids</h4><dl class="change">')
    expect(page).toContain('<div><dt>Today</dt><dd>2 kg</dd></div><div class="new"><dt>New</dt><dd>1 kg</dd></div>')
    expect(page).toContain('<div><dt>Why</dt><dd>Lids are heavy.</dd></div>')
  })

  test('cannot hold HTML that a document brings along', () => {
    expect(() => pageWith('Text.\n\n<div>Box</div>')).toThrow('holds HTML that no page can show')
  })
})

describe('the pages of this repository', () => {
  test('have no link that leads nowhere, also where upper and lower case count', async () => {
    const root = process.cwd()
    const { pages, assets } = await siteOf(root)
    expect(pages.size).toBeGreaterThan(100)
    const onDisk = new Set(
      (await readdir(resolve(root, 'docs'), { recursive: true })).map((path) => `docs/${path.replace(/\\/g, '/')}`),
    )
    expect([...assets].filter((path) => !onDisk.has(path))).toEqual([])

    const others = new Set([
      STYLE_SHEET,
      HEADINGS_SCRIPT,
      'look/page.js',
      ...[...assets].map((path) => path.slice('docs/'.length)),
    ])
    const anchors = new Map(
      [...pages].map(([path, html]) => [path, new Set([...html.matchAll(/ id="([^"]*)"/g)].map((match) => match[1]))]),
    )
    const broken = [...pages].flatMap(([path, html]) =>
      [...html.matchAll(/ (?:href|src)="([^"]*)"/g)].flatMap((match) => {
        const url = decodeURIComponent((match[1] ?? '').replaceAll('&#x26;', '&').replaceAll('&amp;', '&'))
        if (/^(?:https?|data|mailto):/.test(url)) return []
        const [target = '', anchor] = url.split('#')
        const page = target === '' ? path : posix.join(posix.dirname(path), target)
        const leads = anchor === undefined ? pages.has(page) || others.has(page) : anchors.get(page)?.has(anchor)
        return leads === true ? [] : [`${path}: ${url}`]
      }),
    )
    expect(broken).toEqual([])
  }, 60_000)

  test('bring their fonts along, and name each of them', () => {
    const sheet = siteStyleSheet('body{margin:0}')
    expect(sheet).toContain('body{margin:0}')
    // A colour of its own comes after the colour of a text style, so that it wins.
    expect(sheet).toMatch(/\.v-name\{color:#\w+\}[\s\S]*\.v-ink-soft\{color:#\w+\}/)
    for (const font of FONT_FILES) {
      expect(sheet).toContain(`url(fonts/${font.file})`)
      expect(existsSync(resolve('node_modules/@fontsource', font.package, 'files', font.file))).toBe(true)
    }
  })

  test('replace those of an earlier run, and nothing else', async () => {
    const directory = await mkdtemp(resolve(tmpdir(), 'spec-pages-'))
    try {
      const earlier = resolve(directory, 'earlier')
      await mkdir(resolve(earlier, 'look'), { recursive: true })
      await writeFile(resolve(earlier, STYLE_SHEET), '')
      await removePages(earlier)
      expect(existsSync(earlier)).toBe(false)
      const other = resolve(directory, 'other')
      await mkdir(other)
      await writeFile(resolve(other, 'letter.txt'), 'Dear customer')
      await expect(removePages(other)).rejects.toThrow('holds other files')
      expect(existsSync(resolve(other, 'letter.txt'))).toBe(true)
      await removePages(resolve(directory, 'missing'))
    } finally {
      await rm(directory, { recursive: true })
    }
  })
})
