import { Canvas, type Drawing } from '../kit/canvas.ts'
import { dot, legend, linear, rowsPlot, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 196
const RATINGS = 258
const PRICES = 322
const LEFT = 352
const WIDTH = 620
const ALL = 1044
const TOP = 78
const ROW = 32
const SERIES: readonly Series[] = ['first', 'second', 'third']

/**
 * How often each Item of a kind wins against all others of it: a row for each, with a dot for each kind of fight. The
 * columns of the table of numbers are the Item, its Combat rating, its price, one for each dot, and all of them together.
 */
export function itemRows(input: VisualInput, axisTitle: string): Drawing {
  const { columns, rows } = numbersOf(input)
  const kinds = columns.slice(3, -1)
  const height = rows.length * ROW
  const canvas = new Canvas(1060, TOP + height + 62)
  const x = linear(0, 100, LEFT, LEFT + WIDTH)
  legend(
    canvas,
    LEFT,
    24,
    kinds.map((text, index) => ({ mark: 'dot', style: `${SERIES[index] ?? 'third'}Dot`, text })),
  )
  const heading = { anchor: 'end', leading: 18 } as const
  canvas.text(RATINGS, TOP - 32, ['Combat', 'rating'], 'smallNote', heading)
  canvas.text(PRICES, TOP - 14, 'Price', 'smallNote', heading)
  canvas.text(ALL, TOP - 14, columns.at(-1) ?? '', 'smallNote', heading)
  const axis = { scale: x, ticks: steps(0, 100, 25), title: axisTitle }
  rowsPlot(canvas, { x: LEFT, y: TOP, w: WIDTH, h: height }, axis)
  canvas.line(
    [
      { x: x(50), y: TOP },
      { x: x(50), y: TOP + height },
    ],
    'ideal',
    { free: true },
  )
  for (const [index, [name = '', rating = '', price = '', ...wins]] of rows.entries()) {
    const y = TOP + (index + 0.5) * ROW
    canvas.text(NAMES, y + 6, name, 'smallBody', { anchor: 'end' })
    canvas.text(RATINGS, y + 5, rating, 'tick', { anchor: 'end', silent: true })
    canvas.text(PRICES, y + 5, price, 'tick', { anchor: 'end', silent: true })
    canvas.text(ALL, y + 5, wins[kinds.length] ?? '', 'tick', { anchor: 'end', color: 'ink', silent: true })
    const values = kinds.map((_kind, at) => numberIn(wins[at]))
    canvas.line(
      [
        { x: x(Math.min(...values)), y },
        { x: x(Math.max(...values)), y },
      ],
      'join',
      { free: true },
    )
    const tip = [name, ...kinds.map((kind, at) => `${kind}: ${wins[at] ?? ''} of 100 fights`)].join('\n')
    for (const [at, value] of values.entries()) dot(canvas, { x: x(value), y }, SERIES[at] ?? 'third', tip)
  }
  return canvas.finish()
}
