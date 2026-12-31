import type { Html, Table } from 'mdast'
import type { Node } from 'unist'

import { isTable, tableText } from '../spec-linter/markdown.ts'

/** The ways in which a page can show a table, each named by a comment such as `<!-- visual: matrix strong="Again" -->`. */
const MARK_OPTIONS = {
  /** How each part of the drawing above came about, e.g. who played and with which values. */
  basis: [],
  /** What each line, colour, and axis of the drawing above shows, and where it comes from. */
  legend: [],
  /** The numbers of the drawing above, which the drawing is made from. */
  numbers: [],
  /** Cells of three strengths, by their text; what neither option names is in between. */
  matrix: ['strong', 'quiet'],
  /** Each row as a card: its first column is the number, its second the title. */
  cards: ['old', 'new'],
  /** Each row as a card with a drawing of another document: its first column is the name, its second the linked drawing. */
  gallery: [],
  /** Cells that tell whether something is good, by their text; what no option names stays plain. */
  verdicts: ['good', 'care', 'bad'],
} as const satisfies Record<string, readonly string[]>

export type VisualMarkName = keyof typeof MARK_OPTIONS

export interface VisualMark {
  readonly name: VisualMarkName
  /** The values of each option, which the comment separates by `|`. */
  readonly options: ReadonlyMap<string, readonly string[]>
}

function isMarkName(name: string): name is VisualMarkName {
  return Object.hasOwn(MARK_OPTIONS, name)
}

export function isHtml(node: Node): node is Html {
  return node.type === 'html'
}

/** The mark that an HTML comment holds, `undefined` for any other comment. A mark that nobody knows is an error. */
export function parseVisualMark(html: string): VisualMark | undefined {
  const comment = /^<!--\s*visual:\s*(.*?)\s*-->$/s.exec(html.trim())
  if (comment === null) return undefined
  const content = comment[1] ?? ''
  const name = /^[a-z]+/.exec(content)?.[0] ?? ''
  if (!isMarkName(name)) {
    throw new Error(`"${name}" is no way to show a table; there are ${Object.keys(MARK_OPTIONS).join(', ')}.`)
  }
  const known: readonly string[] = MARK_OPTIONS[name]
  const options = new Map<string, readonly string[]>()
  const rest = content.slice(name.length).replace(/\s+([a-z]+)="([^"]*)"/g, (_match, key: string, value: string) => {
    if (!known.includes(key)) throw new Error(`"${name}" has no option "${key}".`)
    options.set(
      key,
      value.split('|').map((part) => part.trim()),
    )
    return ''
  })
  if (rest.trim() !== '') throw new Error(`"${rest.trim()}" cannot be read as an option of "${name}".`)
  return { name, options }
}

/** Whether an option names a cell by its text, in which `*` at the start or at the end stands for anything. */
export function markNames(mark: VisualMark, option: string, text: string): boolean {
  return (mark.options.get(option) ?? []).some((words) => {
    const anyStart = words.startsWith('*')
    const anyEnd = words.length > 1 && words.endsWith('*')
    const core = words.slice(anyStart ? 1 : 0, anyEnd ? -1 : undefined)
    if (anyStart && anyEnd) return text.includes(core)
    if (anyStart) return text.endsWith(core)
    return anyEnd ? text.startsWith(core) : text === core
  })
}

/** What is wrong with a mark when its table is not as the mark says, e.g. because a cell has another text by now. */
export function markProblems(mark: VisualMark, table: Table): readonly string[] {
  const [columns = [], ...rows] = tableText(table)
  const problems: string[] = []
  for (const [option, values] of mark.options) {
    for (const words of values) {
      if (mark.name === 'cards') {
        if (!columns.includes(words)) problems.push(`the mark names the column "${words}", which the table lacks.`)
        continue
      }
      const one: VisualMark = { name: mark.name, options: new Map([[option, [words]]]) }
      const cells = rows.flatMap((row) => row.slice(1))
      if (!cells.some((cell) => markNames(one, option, cell))) {
        problems.push(`the mark names "${words}", which no cell of the table holds.`)
      }
    }
  }
  return problems
}

/** The mark before the node at `index`, when that node is a table. */
export function markBefore(nodes: readonly Node[], index: number): VisualMark | undefined {
  const node = nodes[index]
  const before = nodes[index - 1]
  if (node === undefined || before === undefined || !isTable(node) || !isHtml(before)) return undefined
  return parseVisualMark(before.value)
}

/** The tables that belong to a drawing and stand directly below it. */
export interface TablesOfDrawing {
  /** The Result basis, which comes first. */
  readonly basis: Table | undefined
  /** The Detailed legend, which comes after it. */
  readonly legend: Table | undefined
  /** The numbers that the drawing is made from. */
  readonly numbers: readonly Table[]
}

/** The tables that belong to the drawing at `index`, each of which has its mark before it. */
export function tablesOfDrawing(nodes: readonly Node[], index: number): TablesOfDrawing {
  const numbers: Table[] = []
  let basis: Table | undefined
  let legend: Table | undefined
  for (let at = index + 2; ; at += 2) {
    const table = nodes[at]
    if (table === undefined || !isTable(table)) return { basis, legend, numbers }
    const name = markBefore(nodes, at)?.name
    if (name === 'basis' && at === index + 2) basis = table
    else if (name === 'legend' && legend === undefined && numbers.length === 0) legend = table
    else if (name === 'numbers') numbers.push(table)
    else return { basis, legend, numbers }
  }
}

/** The heading row and the other rows of a table, as text. */
export function numbersOfTable(table: Table): {
  readonly columns: readonly string[]
  readonly rows: readonly (readonly string[])[]
  readonly links: readonly (string | undefined)[]
} {
  const [columns = [], ...rows] = tableText(table)
  const links = table.children
    .slice(1)
    .map((row) => row.children[0]?.children.find((node) => node.type === 'link')?.url)
  return { columns, rows, links }
}
