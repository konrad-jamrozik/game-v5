import { posix } from 'node:path'

import type { Element, ElementContent, Properties, Root as HtmlRoot, RootContent as HtmlRootContent } from 'hast'
import { toHtml } from 'hast-util-to-html'
import type { Heading, Image, Link, Node, Root, RootContent, Table, TableCell, TableRow } from 'mdast'
import { toHast, type State } from 'mdast-util-to-hast'

import {
  formulaRows,
  headingsWithSlugs,
  headingText,
  isHeading,
  isTable,
  loneImage,
  tableText,
  textOf,
  type ParsedDocument,
} from '../spec-linter/markdown.ts'
import { decodeUrlPart, isExternalUrl, resolvePath, splitUrl } from '../spec-linter/paths.ts'
import { escapeXml } from '../../visuals/kit/canvas.ts'
import { SMALLEST_TEXT } from '../../visuals/kit/look.ts'
import {
  isHtml,
  markBefore,
  markNames,
  parseVisualMark,
  tablesOfDrawing,
  type VisualMark,
} from '../spec-docs/visual-marks.ts'
import { TermLinker, tipOf, unescapeXml, type PageTerm, type PageTerms } from './page-terms.ts'

/** Where the sources lie on GitHub, for whatever has no page. */
export const SOURCE_URL = 'https://github.com/konrad-jamrozik/game-v5/blob/main'

/** Where the diagrams of the specifications lie, i.e. of what depends on what. */
const DIAGRAMS_DIRECTORY = 'docs/images/diagrams'

/** An SVG image that a page holds itself, so that its texts use the fonts of the page. */
interface Drawing extends Node {
  type: 'drawing'
  image: Image
  svg: string
  basis: Table | undefined
  legend: Table | undefined
  numbers: readonly Table[]
}

/** An image in a paragraph of its own that a page only links, e.g. a Screenshot. */
interface Picture extends Node {
  type: 'picture'
  image: Image
}

/** A table that a mark shows in another way. */
interface MarkedTable extends Node {
  type: 'markedTable'
  table: Table
  mark: VisualMark
}

declare module 'mdast' {
  interface RootContentMap {
    drawing: Drawing
    picture: Picture
    markedTable: MarkedTable
  }
}

export interface PageContext {
  /** The path of the page for a document or another file under `docs`, or `undefined` when it has none. */
  readonly pageOf: (path: string) => string | undefined
  readonly terms: PageTerms
  /** What each formula with an address says, by the path of its document, "#", and that address. */
  readonly formulas: ReadonlyMap<string, string>
  /** The paragraph with which each section begins, by the path of its document, "#", and the address of its heading. */
  readonly beginnings: ReadonlyMap<string, string>
  /** The content of the SVG images that a page holds itself, by path. */
  readonly drawings: ReadonlyMap<string, string>
}

export interface Section {
  readonly slug: string
  readonly title: string
  readonly depth: number
}

export interface RenderedDocument {
  readonly title: string
  /** The rows of the metadata table, e.g. "Spec ID", or none for a document that is no specification. */
  readonly metadata: ReadonlyMap<string, string>
  /** What the document is responsible for, or nothing for a document that is no specification. */
  readonly owns: string
  /** Every heading below the title. */
  readonly sections: readonly Section[]
  /** Every formula that has a row of its own, which the search finds as it finds a heading. */
  readonly formulas: readonly Omit<Section, 'depth'>[]
  readonly html: string
  /** The files that the page links but that are no pages, e.g. Screenshots. */
  readonly assets: readonly string[]
}

function element(tagName: string, properties: Properties, children: readonly (ElementContent | string)[]): Element {
  return {
    type: 'element',
    tagName,
    properties,
    children: children.map((child) => (typeof child === 'string' ? { type: 'text', value: child } : child)),
  }
}

/** Lets the Markdown of a document stand on a page: drawings and marked tables become nodes of their own. */
function pageNodes(nodes: readonly RootContent[], document: ParsedDocument, context: PageContext): RootContent[] {
  const result: RootContent[] = []
  let skipped = 0
  for (const [index, node] of nodes.entries()) {
    if (skipped > 0) {
      skipped -= 1
      continue
    }
    if (isHtml(node)) {
      if (!node.value.startsWith('<!--')) throw new Error(`${document.path} holds HTML that no page can show.`)
      parseVisualMark(node.value)
      continue
    }
    const image = loneImage(node)
    if (image !== undefined) {
      const path = resolvePath(document.path, decodeUrlPart(image.url) ?? image.url)
      const svg = context.drawings.get(path)
      if (svg === undefined) {
        result.push({ type: 'picture', image })
        continue
      }
      const { basis, legend, numbers } = tablesOfDrawing(nodes, index)
      skipped = 2 * (numbers.length + [basis, legend].filter((table) => table !== undefined).length)
      result.push({ type: 'drawing', image, svg, basis, legend, numbers })
      continue
    }
    const mark = markBefore(nodes, index)
    if (mark !== undefined && isTable(node)) result.push({ type: 'markedTable', table: node, mark })
    else result.push(node)
  }
  return result
}

/** The `<svg>` element of a drawing without its style sheet and its ground, which the page has already. */
export function inlineSvg(svg: string): { readonly markup: string; readonly width: number; readonly minWidth: number } {
  const width = Number(/<svg[^>]* width="([\d.]+)"/.exec(svg)?.[1] ?? '0')
  const smallest = Number(/data-smallest-text="([\d.]+)"/.exec(svg)?.[1] ?? '13')
  const markup = svg
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/<style>[\s\S]*?<\/style>\n?/g, '')
    .replace(/<rect width="[\d.]+" height="[\d.]+" fill="#[0-9A-Fa-f]{6}"\/>\n?/, '')
    .replace(/ width="[\d.]+" height="[\d.]+"/, '')
    .replace(/ data-smallest-text="[\d.]+"/, '')
    .trim()
  return { markup, width, minWidth: Math.ceil((width * Math.min(SMALLEST_TEXT, smallest)) / smallest) }
}

/** Splits a caption into what the drawing shows, which is its first sentence, and how to read it. */
function captionOf(image: Image): readonly (ElementContent | string)[] {
  const caption = image.title ?? image.alt ?? ''
  const end = /[.?!](?=\s+[A-Z\d])/.exec(caption)
  const first = end === null ? caption : caption.slice(0, end.index + 1)
  const rest = caption.slice(first.length).trim()
  const headline = element('b', {}, [first.replace(/\.$/, '')])
  return rest === '' ? [headline] : [headline, element('span', {}, [rest])]
}

/** A column whose cells are all numbers, so that they can stand below each other. */
function isNumeric(cells: readonly string[]): boolean {
  const filled = cells.filter((cell) => cell !== '')
  return filled.length > 0 && filled.every((cell) => /^[−+-]?[\d.,]+(?:\s?[%hs]|\s(?:min|h|s|of \d+))?$/.test(cell))
}

/** No longer than this is a cell that stays on one line. */
const SHORT_CELL = 26

class PageRenderer {
  readonly #document: ParsedDocument
  readonly #context: PageContext
  readonly #page: string
  readonly #slugs: ReadonlyMap<Heading, string>
  /** The address of each row that holds a formula. */
  readonly #rows: ReadonlyMap<TableRow, string>
  readonly linker: TermLinker
  readonly assets = new Set<string>()

  constructor(document: ParsedDocument, page: string, context: PageContext) {
    this.#document = document
    this.#context = context
    this.#page = page
    this.#slugs = new Map(headingsWithSlugs(document).map(({ heading, slug }) => [heading, slug]))
    this.#rows = new Map(formulaRows(document).map(({ row, slug }) => [row, slug]))
    this.linker = new TermLinker({
      terms: context.terms,
      path: document.path,
      urlOf: (term) => this.#urlOf(term),
      urlOfPlace: (path, anchor) => this.#urlOf({ ownerPath: path, anchor }),
    })
  }

  /** The URL on the page for a URL in the Markdown. */
  url(url: string): string {
    if (isExternalUrl(url)) return url
    const { path, fragment } = splitUrl(url)
    const anchor = fragment === undefined ? '' : `#${fragment}`
    if (path === '') return anchor
    const target = resolvePath(this.#document.path, decodeUrlPart(path) ?? path)
    const page = this.#context.pageOf(target)
    if (page !== undefined) return `${posix.relative(posix.dirname(this.#page), page)}${anchor}`
    if (!target.startsWith('docs/')) return `${SOURCE_URL}/${target}${anchor}`
    this.assets.add(target)
    return posix.relative(posix.dirname(this.#page), target.slice('docs/'.length))
  }

  /** The URL on the page of the Glossary that defines `term`. */
  #urlOf({ ownerPath, anchor }: Pick<PageTerm, 'ownerPath' | 'anchor'>): string {
    const page = ownerPath === this.#document.path ? undefined : this.#context.pageOf(ownerPath)
    return `${page === undefined ? '' : posix.relative(posix.dirname(this.#page), page)}#${anchor}`
  }

  heading = (state: State, node: Heading): Element => {
    const id = this.#slugs.get(node) ?? ''
    return element(`h${String(Math.min(node.depth + 1, 6))}`, { id }, [
      ...state.all(node),
      element('a', { className: ['here'], href: `#${id}`, ariaLabel: 'Link to this section' }, ['#']),
    ])
  }

  /** The path of the document to which a URL in the Markdown leads, and the same with "#" and the address in it. */
  #target(url: string): { readonly path: string; readonly place: string } {
    const { path, fragment = '' } = splitUrl(url)
    const target = path === '' ? this.#document.path : resolvePath(this.#document.path, decodeUrlPart(path) ?? path)
    return { path: target, place: `${target}#${decodeUrlPart(fragment) ?? fragment}` }
  }

  /** The markup of a drawing in which each question mark is a link that tells how the section begins to which it leads. */
  #withQuestions(markup: string): string {
    return markup.replace(
      /<g class="ask" data-href="([^"]*)" data-name="([^"]*)">([\s\S]*?)<\/g>/g,
      (_, href: string, name: string, mark: string) => {
        const url = unescapeXml(href)
        const beginning = isExternalUrl(url) ? undefined : this.#context.beginnings.get(this.#target(url).place)
        const tip = beginning === undefined ? '' : ` data-tip="${escapeXml(beginning)}"`
        return `<a class="ask" href="${escapeXml(this.url(url))}" aria-label="${name}: what it means exactly"${tip}>${mark}</a>`
      },
    )
  }

  link = (state: State, node: Link): Element => {
    const properties: Properties = { href: this.url(node.url) }
    if (!isExternalUrl(node.url)) {
      const { path, place } = this.#target(node.url)
      const term = this.#context.terms.named(textOf(node))
      if (term?.ownerPath === path) {
        properties['className'] = ['term']
        properties['dataTip'] = tipOf(term)
      }
      const formula = this.#context.formulas.get(place)
      if (formula !== undefined) properties['dataTip'] = formula
    }
    return element('a', properties, state.all(node))
  }

  drawing = (state: State, node: Drawing): Element => {
    const { markup, width, minWidth } = inlineSvg(node.svg)
    // The boxes of a diagram of the specifications hold their titles, and no terms.
    const isOfSpecifications = resolvePath(this.#document.path, node.image.url).startsWith(`${DIAGRAMS_DIRECTORY}/`)
    const children: ElementContent[] = [
      element('figcaption', {}, captionOf(node.image)),
      element('div', { className: ['scroll'], tabIndex: 0 }, [
        element('div', { style: `min-width:${String(minWidth)}px;max-width:${String(width)}px` }, [
          { type: 'raw', value: isOfSpecifications ? markup : this.#withQuestions(this.linker.drawing(markup)) },
        ]),
      ]),
    ]
    if (node.basis !== undefined) {
      children.push(
        element('div', { className: ['basis'] }, [element('b', {}, ['Result basis']), this.table(state, node.basis)]),
      )
    }
    if (node.legend !== undefined) {
      children.push(
        element('details', { className: ['legend'] }, [
          element('summary', {}, ['Detailed legend']),
          this.table(state, node.legend),
        ]),
      )
    }
    if (node.numbers.length > 0) {
      const tables = node.numbers.map((numbers) => this.table(state, numbers))
      children.push(element('details', {}, [element('summary', {}, ['Show the numbers']), ...tables]))
    }
    const name = posix.basename(node.image.url, '.svg')
    return element('figure', { className: ['drawing'], id: `drawing-${name}` }, children)
  }

  picture = (_state: State, node: Picture): Element => {
    const url = this.url(node.image.url)
    return element('figure', { className: ['picture'] }, [
      element('a', { href: url }, [element('img', { src: url, alt: node.image.alt ?? '', loading: 'lazy' }, [])]),
      element('figcaption', {}, [node.image.title ?? node.image.alt ?? '']),
    ])
  }

  #cell(state: State, cell: TableCell | undefined): ElementContent[] {
    return cell === undefined ? [] : state.all(cell)
  }

  table = (state: State, node: Table): Element => {
    const [head, ...rows] = node.children
    if (head === undefined) return element('div', {}, [])
    const texts = tableText(node)
    const labels = texts[0] ?? []
    const columns = labels.map((label, index) => {
      const cells = texts.slice(1).map((row) => row[index] ?? '')
      const names = [
        ...(isNumeric(cells) ? ['number'] : []),
        ...([label, ...cells].every((cell) => cell.length <= SHORT_CELL) ? ['short'] : []),
      ]
      return names.length > 0 ? { className: names } : {}
    })
    const row = (cells: TableRow): Element => {
      const id = this.#rows.get(cells)
      const here =
        id === undefined
          ? []
          : [element('a', { className: ['here'], href: `#${id}`, ariaLabel: 'Link to this formula' }, ['#'])]
      return element(
        'tr',
        id === undefined ? {} : { id },
        labels.map((label, index) =>
          element(
            index === 0 ? 'th' : 'td',
            { ...columns[index], ...(index === 0 ? { scope: 'row' } : { dataLabel: label }) },
            [...this.#cell(state, cells.children[index]), ...(index === 0 ? here : [])],
          ),
        ),
      )
    }
    return element('div', { className: ['scroll', 'table'] }, [
      element('table', { className: [`columns-${String(labels.length)}`] }, [
        element('thead', {}, [
          element(
            'tr',
            {},
            head.children.map((cell, index) =>
              element('th', { ...columns[index], scope: 'col' }, this.#cell(state, cell)),
            ),
          ),
        ]),
        element('tbody', {}, rows.map(row)),
      ]),
    ])
  }

  markedTable = (state: State, node: MarkedTable): Element => {
    const { table, mark } = node
    if (mark.name === 'cards') return this.#cards(state, table, mark)
    if (mark.name === 'gallery') return this.#gallery(state, table)
    const plain = this.table(state, table)
    if (['numbers', 'legend', 'basis'].includes(mark.name)) return plain
    if (mark.name === 'verdicts') {
      return this.#colored(plain, mark.name, (text) =>
        ['good', 'care', 'bad'].find((option) => markNames(mark, option, text)),
      )
    }
    return this.#colored(plain, mark.name, (text) =>
      markNames(mark, 'strong', text) ? 'strong' : markNames(mark, 'quiet', text) ? 'quiet' : 'partly',
    )
  }

  /** Gives each cell but the first of a row the class that `classOf` finds for its text. */
  #colored(table: Element, name: string, classOf: (text: string) => string | undefined): Element {
    const visitCells = (node: ElementContent): ElementContent => {
      if (node.type !== 'element') return node
      if (node.tagName === 'td') {
        const found = classOf(htmlText(node))
        if (found === undefined) return node
        const classes = node.properties['className']
        return {
          ...node,
          properties: { ...node.properties, className: [...(Array.isArray(classes) ? classes : []), found] },
        }
      }
      return { ...node, children: node.children.map(visitCells) }
    }
    const colored = visitCells(table)
    if (colored.type !== 'element') return table
    return { ...colored, properties: { ...colored.properties, className: ['scroll', 'table', name] } }
  }

  /** Each row as a card: its name, a drawing of another document that leads to it there, and the rest beside it. */
  #gallery(state: State, table: Table): Element {
    const [head, ...rows] = table.children
    const labels = head?.children.map((cell) => textOf(cell)) ?? []
    return element(
      'div',
      { className: ['gallery'] },
      rows.map((row) => {
        const name = textOf(row.children[0] ?? row)
        const link = row.children[1]?.children.find((node) => node.type === 'link')
        const image = link?.children.find((node) => node.type === 'image')
        const path = image === undefined ? '' : resolvePath(this.#document.path, decodeUrlPart(image.url) ?? image.url)
        const svg = this.#context.drawings.get(path)
        if (link === undefined || image === undefined || svg === undefined) {
          throw new Error(`${this.#document.path}: "${name}" of a gallery needs a drawing that is a link.`)
        }
        const href = `${this.url(link.url).split('#')[0] ?? ''}#drawing-${posix.basename(path, '.svg')}`
        return element('section', {}, [
          element('h4', {}, [name]),
          element('a', { href, title: 'Open it in full size' }, [{ type: 'raw', value: inlineSvg(svg).markup }]),
          element(
            'dl',
            {},
            labels.flatMap((label, index) =>
              index > 1
                ? [
                    element('div', {}, [
                      element('dt', {}, [label]),
                      element('dd', {}, this.#cell(state, row.children[index])),
                    ]),
                  ]
                : [],
            ),
          ),
        ])
      }),
    )
  }

  /** Each row as a card: its number, its title, what it changes, and the rest with the names of the columns. */
  #cards(state: State, table: Table, mark: VisualMark): Element {
    const [head, ...rows] = table.children
    const labels = head?.children.map((cell) => textOf(cell)) ?? []
    const pair = [...(mark.options.get('old') ?? []), ...(mark.options.get('new') ?? [])]
    const entries = (row: TableRow, wanted: (label: string) => boolean): Element[] =>
      labels.flatMap((label, index) =>
        index > 1 && wanted(label)
          ? [
              element('div', mark.options.get('new')?.includes(label) === true ? { className: ['new'] } : {}, [
                element('dt', {}, [label]),
                element('dd', {}, this.#cell(state, row.children[index])),
              ]),
            ]
          : [],
      )
    return element(
      'ol',
      { className: ['cards'] },
      rows.map((row) =>
        element('li', {}, [
          element('span', { className: ['count'] }, this.#cell(state, row.children[0])),
          element('h4', {}, this.#cell(state, row.children[1])),
          ...(pair.length > 0
            ? [
                element(
                  'dl',
                  { className: ['change'] },
                  entries(row, (label) => pair.includes(label)),
                ),
              ]
            : []),
          element(
            'dl',
            {},
            entries(row, (label) => !pair.includes(label)),
          ),
        ]),
      ),
    )
  }
}

function htmlText(node: HtmlRootContent | HtmlRoot): string {
  if (node.type === 'text') return node.value
  return 'children' in node ? node.children.map(htmlText).join('') : ''
}

/** The metadata table of a specification: the first table, when its first heading is "Metadata". */
function metadataOf(document: ParsedDocument): { readonly rows: ReadonlyMap<string, string>; readonly table?: Table } {
  const table = document.children.find(isTable)
  if (table === undefined || tableText(table)[0]?.[0] !== 'Metadata') return { rows: new Map() }
  return { rows: new Map(tableText(table).map((row) => [row[0] ?? '', row[1] ?? ''])), table }
}

/** Renders the Markdown of `document` as the content of the page at `page`. */
export function renderDocument(document: ParsedDocument, page: string, context: PageContext): RenderedDocument {
  const renderer = new PageRenderer(document, page, context)
  const metadata = metadataOf(document)
  const titleHeading = document.children.find(isHeading)
  const nodes = document.children.filter((node) => node !== titleHeading && node !== metadata.table)
  const tree: Root = { type: 'root', children: pageNodes(nodes, document, context) }
  const html = toHast(tree, {
    allowDangerousHtml: true,
    handlers: {
      heading: renderer.heading,
      link: renderer.link,
      table: renderer.table,
      drawing: renderer.drawing,
      picture: renderer.picture,
      markedTable: renderer.markedTable,
    },
  })
  const linked = (content: readonly HtmlRootContent[]): string =>
    toHtml(
      { type: 'root', children: content.flatMap((node) => renderer.linker.link(node)) },
      { allowDangerousHtml: true },
    )
  return {
    title: titleHeading === undefined ? document.path : headingText(titleHeading),
    metadata: metadata.rows,
    owns: linked([element('p', { className: ['owns'] }, [metadata.rows.get('Owns') ?? ''])]),
    sections: headingsWithSlugs(document)
      .filter(({ heading }) => heading !== titleHeading)
      .map(({ heading, slug }) => ({ slug, title: headingText(heading), depth: heading.depth })),
    formulas: formulaRows(document).map(({ section, label, slug }) => ({ slug, title: `${section}: ${label}` })),
    html: linked(html.type === 'root' ? html.children : []),
    assets: [...renderer.assets],
  }
}
