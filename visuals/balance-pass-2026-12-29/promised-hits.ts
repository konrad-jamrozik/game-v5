import { Canvas, type Drawing } from '../kit/canvas.ts'
import { legend, linear, pairRow, rowsPlot, steps } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 200
const SHARES = 252
const LEFT = 320
const WIDTH = 610
const TOP = 48
const ROW = 40

function percent(value: number): string {
  return `${String(value)}%`
}

export default function promisedHits(input: VisualInput): Drawing {
  const { rows } = numbersOf(input)
  const height = rows.length * ROW
  const canvas = new Canvas(1060, TOP + height + 62)
  const x = linear(0, 30, LEFT, LEFT + WIDTH)
  canvas.text(SHARES, 24, 'Share of the shots', 'smallNote', { anchor: 'end' })
  legend(canvas, LEFT, 24, [
    { mark: 'dot', style: 'secondDot', text: 'Should hit' },
    { mark: 'dot', style: 'firstDot', text: 'Did hit' },
  ])
  rowsPlot(
    canvas,
    { x: LEFT, y: TOP, w: WIDTH, h: height },
    { scale: x, ticks: steps(0, 30, 5), title: 'Shots that hit, of 100 at such an Enemy', format: percent },
  )
  for (const [index, [name = '', share = '', should, did]] of rows.entries()) {
    const row = {
      name,
      detail: share,
      before: numberIn(should),
      after: numberIn(did),
      tip: `${name}: ${share} of the shots\nShould hit: ${should ?? ''}\nDid hit: ${did ?? ''}`,
    }
    pairRow(canvas, { y: TOP + index * ROW + ROW / 2, names: NAMES, details: SHARES }, x, row, percent)
  }
  return canvas.finish()
}
