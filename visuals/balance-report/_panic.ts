import { Canvas, type Drawing } from '../kit/canvas.ts'
import { bar, linear, rowsPlot, steps } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 236, y: 40, w: 760, h: 270 }
const ROW = 45
const THICK = 24
const WANTED = 20

/** Which cause adds how much to Panic after Turn 100, from the first two columns of its table, whose last row is the sum. */
export function panicChart(input: VisualInput): Drawing {
  const { rows } = numbersOf(input)
  const canvas = new Canvas(1060, 372)
  const x = linear(0, 50, AREA.x, AREA.x + AREA.w)
  rowsPlot(canvas, AREA, {
    scale: x,
    ticks: steps(0, 50, 10),
    title: 'Panic, added up from cause to cause',
    format: (value) => `${String(value)}%`,
  })
  let sum = 0
  for (const [index, [name = '', points = '']] of rows.entries()) {
    const last = index === rows.length - 1
    const y = AREA.y + index * ROW + 10
    const middle = y + THICK / 2 + 6
    const value = numberIn(points)
    const from = last ? 0 : sum
    const to = last ? value : sum + value
    if (index > 0) {
      canvas.line(
        [
          { x: x(sum), y: y - (ROW - THICK) },
          { x: x(sum), y },
        ],
        'leader',
      )
    }
    const [low, high] = [Math.min(from, to), Math.max(from, to)]
    const label = last ? `${points}%` : points
    canvas.text(AREA.x - 14, middle, name, last ? 'smallStrong' : 'smallBody', { anchor: 'end' })
    bar(
      canvas,
      { x: x(low), y, w: x(high) - x(low), h: THICK },
      last ? 'third' : value < 0 ? 'first' : 'second',
      last ? `${name}: ${label}` : `${name}: ${label} points`,
      value < 0 ? 'left' : 'right',
    )
    canvas.text(x(high) + 10, middle, label, 'value', { silent: true, halo: true })
    sum = to
  }
  canvas.line(
    [
      { x: x(WANTED), y: AREA.y - 6 },
      { x: x(WANTED), y: AREA.y + AREA.h },
    ],
    'ideal',
  )
  canvas.text(x(WANTED), AREA.y - 14, `Wanted: at most ${String(WANTED)}%`, 'smallStrong', { anchor: 'middle' })
  return canvas.finish()
}
