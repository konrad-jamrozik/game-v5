import type { Drawing } from './canvas.ts'

/** A table of numbers that follows a drawing in its specification, as text. */
export interface Numbers {
  readonly columns: readonly string[]
  readonly rows: readonly (readonly string[])[]
  /** Where the first cell of each row leads, as the Markdown has it. */
  readonly links?: readonly (string | undefined)[]
}

/** One record of the game data, as its file under `content/` holds it. */
export interface GameRecord {
  readonly id: string
  readonly type: string
  readonly properties: Readonly<Record<string, unknown>>
}

/** What a drawing is made from, besides what its own file holds. */
export interface VisualInput {
  /** The tables marked with `visual: numbers` directly below the drawing, in their order. */
  readonly numbers?: readonly Numbers[]
  /** The records of the game data, from which a drawing takes every value and every name of the game that it shows. */
  readonly records?: ReadonlyMap<string, GameRecord>
}

/** The default export of every file with a drawing. */
export type Draw = (input: VisualInput) => Drawing

/** The table of numbers at `index` of a drawing that cannot be made without it. */
export function numbersOf(input: VisualInput, index = 0): Numbers {
  const numbers = input.numbers?.[index]
  if (numbers === undefined) {
    throw new Error('it needs a table of numbers below it, with the comment "visual: numbers" before the table.')
  }
  return numbers
}

/** The first number in the text of a cell, e.g. 1801 for "1,801 Combats". */
export function numberIn(cell: string | undefined): number {
  const match = /[−-]?\d[\d,]*(?:\.\d+)?/.exec(cell ?? '')
  if (match === null) throw new Error(`the cell "${cell ?? ''}" of its table of numbers holds no number.`)
  return Number(match[0].replaceAll(',', '').replace('−', '-'))
}

/** The record of the game data with the given identifier. */
export function recordOf(input: VisualInput, id: string): GameRecord {
  const record = input.records?.get(id)
  if (record === undefined) throw new Error(`the game data has no "${id}" any more, which it shows.`)
  return record
}

/** What the player calls the thing that a record describes. */
export function nameOf(record: GameRecord): string {
  const { name } = record.properties
  if (typeof name !== 'string') throw new Error(`"${record.id}" of the game data has no name.`)
  return name
}

function textsWithin(value: unknown): readonly string[] {
  if (typeof value === 'string') return [value]
  if (typeof value !== 'object' || value === null) return []
  return Object.values(value).flatMap(textsWithin)
}

/** Every text that a property of a record holds, however deep, e.g. the identifiers of the records that it names. */
export function textsIn(record: GameRecord, property: string): readonly string[] {
  return textsWithin(record.properties[property])
}

/** The column with the given heading, as one text for each row. */
export function column(numbers: Numbers, heading: string): readonly string[] {
  const index = numbers.columns.indexOf(heading)
  if (index < 0) throw new Error(`its table of numbers has no column "${heading}".`)
  return numbers.rows.map((row) => row[index] ?? '')
}
