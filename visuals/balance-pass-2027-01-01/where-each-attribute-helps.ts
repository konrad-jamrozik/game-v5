import { Canvas, measure, wrap, type Drawing } from '../kit/canvas.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'
import { winsCell, winsLegend } from './_wins.ts'

const NAMES = 146
const LEFT = 158
const TOP = 142
const ROW = 32
const LEAST_COLUMN = 50
const LINE = 18
/** The two columns at the right, which stand apart from the cells. */
const LAST = 76
const APART = 14

/**
 * How often whoever has two levels more of an Attribute wins, in each Rating duel. The heading of each column of its table
 * holds the group of the Rating duel and its name, e.g. "In the open, Near".
 */
export default function whereEachAttributeHelps(input: VisualInput): Drawing {
  const { columns, rows } = numbersOf(input)
  const duels = columns.slice(1, -2).map((heading) => {
    const [group = '', name = ''] = heading.split(', ')
    const w = Math.max(LEAST_COLUMN, ...name.split(' ').map((word) => measure(word, 'smallNote') + 12))
    return { group, name, w }
  })
  const places = duels.map((_duel, index) => LEFT + duels.slice(0, index).reduce((sum, { w }) => sum + w, 0))
  const end = LEFT + duels.reduce((sum, { w }) => sum + w, 0)
  const canvas = new Canvas(end + APART + 2 * LAST + 8, TOP + rows.length * ROW + 44)
  for (const [index, { group, name, w }] of duels.entries()) {
    const x = places[index] ?? 0
    const lines = wrap(name, 'smallNote', w - 6)
    canvas.text(x + w / 2, TOP - 12 - (lines.length - 1) * LINE, lines, 'smallNote', {
      anchor: 'middle',
      leading: LINE,
    })
    if (group === duels[index - 1]?.group) continue
    const width = duels.filter((duel) => duel.group === group).reduce((sum, duel) => sum + duel.w, 0)
    canvas.text(x + width / 2, 22, wrap(group, 'smallStrong', width - 8), 'smallStrong', {
      anchor: 'middle',
      leading: LINE,
    })
  }
  for (const [index, heading] of columns.slice(-2).entries()) {
    const lines = wrap(heading, 'smallNote', LAST - 8)
    const x = end + APART + (index + 1) * LAST - 6
    canvas.text(x, TOP - 12 - (lines.length - 1) * LINE, lines, 'smallNote', { anchor: 'end', leading: LINE })
  }
  for (const [index, row] of rows.entries()) {
    const y = TOP + index * ROW
    const [attribute = '', ...cells] = row
    canvas.text(NAMES, y + ROW / 2 + 6, attribute, 'smallBody', { anchor: 'end' })
    for (const [at, { group, name, w }] of duels.entries()) {
      const cell = cells[at] ?? ''
      const wins = numberIn(cell)
      const strong = cell.includes('*')
      winsCell(canvas, { x: places[at] ?? 0, y, w, h: ROW }, wins, {
        strong,
        tip: `Two levels more ${attribute}\n${group}, ${name}\nWins ${String(wins)} of 100 fights${strong ? '\nMore than chance explains' : ''}`,
      })
    }
    for (const [at, cell] of cells.slice(-2).entries()) {
      canvas.text(end + APART + (at + 1) * LAST - 6, y + ROW / 2 + 6, cell, 'value', { anchor: 'end', silent: true })
    }
  }
  winsLegend(canvas, LEFT, TOP + rows.length * ROW + 32)
  return canvas.finish()
}
