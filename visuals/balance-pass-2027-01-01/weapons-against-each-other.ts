import { Canvas, type Drawing } from '../kit/canvas.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'
import { winsCell, winsLegend } from './_wins.ts'

const NAMES = 166
const RATINGS = 214
const LEFT = 230
const TOP = 78
const ROW = 32
const COLUMN = 74
const LINE = 18

/** How often the Weapon of each row wins against that of each column, both in the order of their Combat ratings. */
export default function weaponsAgainstEachOther(input: VisualInput): Drawing {
  const { columns, rows } = numbersOf(input)
  const others = columns.slice(2)
  const canvas = new Canvas(LEFT + others.length * COLUMN + 16, TOP + rows.length * ROW + 44)
  for (const [index, name] of others.entries()) {
    const lines = name.split(' ')
    canvas.text(LEFT + (index + 0.5) * COLUMN, TOP - 12 - (lines.length - 1) * LINE, lines, 'smallNote', {
      anchor: 'middle',
      leading: LINE,
    })
  }
  canvas.text(RATINGS, TOP - 12 - LINE, ['Combat', 'rating'], 'smallNote', { anchor: 'end', leading: LINE })
  for (const [index, [name = '', rating = '', ...cells]] of rows.entries()) {
    const y = TOP + index * ROW
    canvas.text(NAMES, y + ROW / 2 + 6, name, 'smallBody', { anchor: 'end' })
    canvas.text(RATINGS, y + ROW / 2 + 6, rating, 'value', { anchor: 'end', silent: true })
    for (const [at, cell] of cells.entries()) {
      if (!/\d/.test(cell)) continue
      const wins = numberIn(cell)
      const other = others[at] ?? ''
      winsCell(canvas, { x: LEFT + at * COLUMN, y, w: COLUMN, h: ROW }, wins, {
        strong: cell.includes('*'),
        tip: `${name} against ${other}\nWins ${String(wins)} of 100 fights`,
      })
    }
  }
  winsLegend(canvas, LEFT, TOP + rows.length * ROW + 32)
  return canvas.finish()
}
