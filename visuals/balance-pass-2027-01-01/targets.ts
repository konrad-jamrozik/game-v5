import { Canvas, type Drawing } from '../kit/canvas.ts'
import { legend } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'
import type { ShapeStyle } from '../kit/look.ts'

const NAMES = 424
const QUESTIONS = 439
const LEFT = 466
const RESULTS = 870
const TOP = 76
const ROW = 46
/** How much room the name of a group takes above its rows. */
const GROUP = 42
const SQUARE = 10
const STEP = 13.5
const SQUARES_A_LINE = 28

/** The number in a cell of its table, and null for one that says that nothing was measured. */
const countIn = (cell: string | undefined): number | null => (/\d/.test(cell ?? '') ? numberIn(cell) : null)

/**
 * The Balance targets that Rating duels measure. Each has a square for each pair or group that is judged, filled where it
 * is out of order: fully where chance does not explain it.
 */
export default function targets(input: VisualInput): Drawing {
  const numbers = numbersOf(input)
  const [names, groups, judged, fails, sures, results] = [
    'Balance target',
    'Group',
    'Judged',
    'Out of order',
    'For sure',
    'Result',
  ].map((heading) => column(numbers, heading))
  const { rows, links = [] } = numbers
  const canvas = new Canvas(1060, TOP - 20 + new Set(groups).size * GROUP + rows.length * ROW)
  legend(canvas, 16, 22, [
    { mark: 'bar', style: 'secondFill', text: 'Out of order for sure' },
    { mark: 'bar', style: 'secondDeep', text: 'Out of order, but that may be chance' },
    { mark: 'bar', style: 'box', text: 'In order' },
    { mark: 'bar', style: 'goneMark', text: 'Not measured' },
  ])
  let next = TOP
  for (const index of rows.keys()) {
    const group = groups?.[index] ?? ''
    if (group !== groups?.[index - 1]) {
      canvas.text(16, next, group, 'name')
      next += GROUP - 8
    }
    const y = next
    next += ROW
    const name = names?.[index] ?? ''
    const all = numberIn(judged?.[index])
    const [out, sure] = [countIn(fails?.[index]), countIn(sures?.[index]) ?? 0]
    const result = results?.[index] ?? ''
    canvas.text(NAMES, y + 5, name, 'smallBody', { anchor: 'end' })
    const definition = links[index]
    if (definition !== undefined) canvas.question({ x: QUESTIONS, y }, name, definition)
    const says = out === null ? '' : `${String(out)} of ${String(all)}`
    const tip =
      out === null ? `${name}\n${result}` : `${name}\n${says} out of order, ${String(sure)} of them for sure\n${result}`
    const lines = Math.ceil(all / SQUARES_A_LINE)
    for (let place = 0; place < all; place += 1) {
      const line = Math.floor(place / SQUARES_A_LINE)
      const style: ShapeStyle =
        out === null ? 'goneMark' : place < sure ? 'secondFill' : place < out ? 'secondDeep' : 'box'
      const rect = {
        x: LEFT + (place % SQUARES_A_LINE) * STEP,
        y: y - (lines * STEP) / 2 + line * STEP + (STEP - SQUARE) / 2,
        w: SQUARE,
        h: SQUARE,
      }
      canvas.box(rect, style, { padding: 0, tip })
    }
    canvas.text(RESULTS, y + 5, says === '' ? result : `${result}: ${says}`, 'smallStrong', { silent: true })
  }
  return canvas.finish()
}
