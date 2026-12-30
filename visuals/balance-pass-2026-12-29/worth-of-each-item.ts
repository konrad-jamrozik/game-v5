import { Canvas, type Drawing } from '../kit/canvas.ts'
import { legend, linear, pairRow, rowsPlot, steps } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 224
const PRICES = 290
const LEFT = 330
const WIDTH = 670
const TOP = 52
const ROW = 30
const HEADING = 34

export default function worthOfEachItem(input: VisualInput): Drawing {
  const { rows } = numbersOf(input)
  const kinds = [...new Set(rows.map(([, kind = '']) => kind))]
  const height = rows.length * ROW + kinds.length * HEADING
  const canvas = new Canvas(1060, TOP + height + 62)
  const x = linear(50, 400, LEFT, LEFT + WIDTH)
  canvas.text(PRICES, 24, 'Price', 'smallNote', { anchor: 'end' })
  legend(canvas, LEFT, 24, [
    { mark: 'dot', style: 'secondDot', text: 'Today' },
    { mark: 'dot', style: 'firstDot', text: 'By the Tactical combats' },
  ])
  rowsPlot(
    canvas,
    { x: LEFT, y: TOP, w: WIDTH, h: height },
    { scale: x, ticks: steps(50, 400, 50), title: 'Combat rating of a Standard Agent with the Item' },
  )
  let y = TOP
  for (const kind of kinds) {
    canvas.text(NAMES, y + 24, kind, 'name', { anchor: 'end', color: 'soft' })
    y += HEADING
    for (const [name = '', rowKind, price = '', today, fought = ''] of rows) {
      if (rowKind !== kind) continue
      const row = {
        name,
        detail: price,
        before: numberIn(today),
        after: numberIn(fought),
        tip: `${name} for ${price} money\nToday: ${today ?? ''}\nBy the Tactical combats: ${fought}`,
      }
      pairRow(canvas, { y: y + ROW / 2, names: NAMES, details: PRICES }, x, row)
      y += ROW
    }
  }
  return canvas.finish()
}
