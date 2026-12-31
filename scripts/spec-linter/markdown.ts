import type { Code, Heading, Image, Link, Root, RootContent, Table, TableCell, TableRow } from 'mdast'
import type { Node, Parent } from 'unist'
import GithubSlugger from 'github-slugger'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'

import type { SourceFile } from './types.ts'

export interface ParsedDocument extends SourceFile {
  readonly tree: Root
  readonly children: readonly RootContent[]
  readonly headings: readonly Heading[]
}

/** The tree of each text that was parsed. Nobody changes a tree, so every reader of a text can share it. */
const TREES = new Map<string, Root>()

export function parseDocument(file: SourceFile): ParsedDocument {
  const tree = TREES.get(file.content) ?? remark().use(remarkGfm).parse(file.content)
  TREES.set(file.content, tree)
  return {
    ...file,
    tree,
    children: tree.children,
    headings: tree.children.filter(isHeading),
  }
}

export function inlineMarkdown(cell: TableCell): string {
  const paragraph = { type: 'paragraph' as const, children: structuredClone(cell.children) }
  const tree: Root = { type: 'root', children: [paragraph] }
  return remark().use(remarkGfm).stringify(tree).trim()
}

export function isHeading(node: Node): node is Heading {
  return node.type === 'heading'
}

export function isTable(node: Node): node is Table {
  return node.type === 'table'
}

export function isLink(node: Node): node is Link {
  return node.type === 'link'
}

export function isParent(node: Node): node is Parent {
  return 'children' in node && Array.isArray(node.children)
}

export function isImage(node: Node): node is Image {
  return node.type === 'image'
}

/** Whether a node is a fenced or indented block of code. */
export function isCodeBlock(node: Node): node is Code {
  return node.type === 'code'
}

/** The image of a paragraph that holds nothing else. */
export function loneImage(node: Node): Image | undefined {
  if (node.type !== 'paragraph' || !isParent(node)) return undefined
  const [child, ...others] = node.children
  return child !== undefined && others.length === 0 && isImage(child) ? child : undefined
}

export function textOf(node: Node): string {
  if ('value' in node && typeof node.value === 'string') {
    return node.value
  }
  if (!isParent(node)) return ''
  return node.children.map(textOf).join('')
}

const INLINE_CONTAINERS: ReadonlySet<string> = new Set(['paragraph', 'heading', 'tableCell'])

/**
 * Returns the authored prose of a node: like textOf, but without code spans, fenced code, or raw HTML. Block-level
 * children are separated by a space so words in adjacent blocks or table cells do not merge.
 */
export function proseText(node: Node): string {
  if (node.type === 'inlineCode' || node.type === 'code' || node.type === 'html') return ''
  if ('value' in node && typeof node.value === 'string') return node.value
  if (!isParent(node)) return ''
  return node.children.map(proseText).join(INLINE_CONTAINERS.has(node.type) ? '' : ' ')
}

/**
 * Returns the rendered text of a node for word counting: prose and code spans, without fenced code or raw HTML.
 */
export function renderedText(node: Node): string {
  if (node.type === 'code' || node.type === 'html') return ''
  if ('value' in node && typeof node.value === 'string') return node.value
  if (!isParent(node)) return ''
  return node.children.map(renderedText).join(INLINE_CONTAINERS.has(node.type) ? '' : ' ')
}

export function visit(node: Node, visitor: (node: Node) => void): void {
  visitor(node)
  if (!isParent(node)) return
  for (const child of node.children) visit(child, visitor)
}

export function descendants(node: Node): readonly Node[] {
  const nodes: Node[] = []
  visit(node, (descendant) => {
    if (descendant !== node) nodes.push(descendant)
  })
  return nodes
}

export function linksIn(node: Node): readonly Link[] {
  return descendants(node).filter(isLink)
}

export function firstLink(node: Node): Link | undefined {
  if (isLink(node)) return node
  return linksIn(node)[0]
}

export function lineOf(node: Node | undefined): number {
  return node?.position?.start.line ?? 1
}

export function columnOf(node: Node | undefined): number {
  return node?.position?.start.column ?? 1
}

export function headingText(heading: Heading): string {
  return textOf(heading).trim()
}

export function findHeading(document: ParsedDocument, depth: number, text: string): Heading | undefined {
  return document.headings.find((heading) => heading.depth === depth && headingText(heading) === text)
}

export function directChildIndex(document: ParsedDocument, node: RootContent): number {
  return document.children.indexOf(node)
}

export function sectionNodes(document: ParsedDocument, heading: Heading): readonly RootContent[] {
  const start = directChildIndex(document, heading)
  if (start < 0) return []
  let end = document.children.length
  for (let index = start + 1; index < document.children.length; index += 1) {
    const child = document.children[index]
    if (child && isHeading(child) && child.depth <= heading.depth) {
      end = index
      break
    }
  }
  return document.children.slice(start + 1, end)
}

export function tablesIn(nodes: readonly RootContent[]): readonly Table[] {
  const tables: Table[] = []
  for (const node of nodes) {
    if (isTable(node)) tables.push(node)
    visit(node, (descendant) => {
      if (descendant !== node && isTable(descendant)) tables.push(descendant)
    })
  }
  return tables
}

export function tableRows(table: Table): readonly (readonly TableCell[])[] {
  return table.children.map((row) => row.children)
}

export function tableText(table: Table): readonly (readonly string[])[] {
  return tableRows(table).map((row) => row.map((cell) => textOf(cell).replace(/\s+/g, ' ').trim()))
}

export function topLevelHeadings(document: ParsedDocument): readonly Heading[] {
  return document.headings.filter((heading) => heading.depth === 1)
}

export function headingAtLine(document: ParsedDocument, line: number, depth: number): Heading | undefined {
  let current: Heading | undefined
  for (const heading of document.headings) {
    if (heading.depth !== depth) continue
    if (lineOf(heading) > line) break
    current = heading
  }
  return current
}

/** Every address in a document: of its headings, and of its rows that hold a formula. */
export function addressesIn(document: ParsedDocument): ReadonlySet<string> {
  return new Set([...headingsWithSlugs(document), ...formulaRows(document)].map(({ slug }) => slug))
}

export function headingsWithSlugs(
  document: ParsedDocument,
): readonly { readonly heading: Heading; readonly slug: string }[] {
  const slugger = new GithubSlugger()
  return document.headings.map((heading) => ({ heading, slug: slugger.slug(headingText(heading)) }))
}

/** The name of the column that makes a table one of formulas. */
const FORMULA_COLUMN = 'Formula'

export interface FormulaRow {
  readonly row: TableRow
  /** The address of the section, two hyphens, and the first cell as the address of a heading would have it. */
  readonly slug: string
  readonly section: string
  /** What the formula tells, and the formula, without their formatting. */
  readonly label: string
  readonly formula: string
}

/** The rows of every table with a column "Formula", so that a link can lead to a single formula. */
export function formulaRows(document: ParsedDocument): readonly FormulaRow[] {
  const slugs = new Map(headingsWithSlugs(document).map(({ heading, slug }) => [heading, slug]))
  const slugger = new GithubSlugger()
  const found: FormulaRow[] = []
  let section: Heading | undefined
  for (const node of document.children) {
    if (isHeading(node)) section = node
    if (!isTable(node)) continue
    const [head = [], ...texts] = tableText(node)
    const column = head.indexOf(FORMULA_COLUMN)
    if (column < 1 || section === undefined) continue
    const title = headingText(section)
    const address = slugs.get(section) ?? ''
    for (const [index, cells] of texts.entries()) {
      const row = node.children[index + 1]
      const label = cells[0] ?? ''
      if (row === undefined || label === '') continue
      const slug = slugger.slug(`${address}--${label}`)
      found.push({ row, slug, section: title, label, formula: cells[column] ?? '' })
    }
  }
  return found
}
