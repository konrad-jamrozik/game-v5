import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, dot, legend, linear, plot, ratio, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type Numbers, type VisualInput } from '../kit/input.ts'

const TOP = 92
const SIZE = { w: 430, h: 300 }
/** The two charts: where each begins, and what its lines tell apart. */
const PANELS = [
  { left: 56, name: 'By Combat mode' },
  { left: 604, name: 'By distance' },
]
const SERIES: readonly Series[] = ['first', 'second', 'third']
const TICKS = [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6]

/** One chart, with a line for each name in the first column of its table. */
function panel(canvas: Canvas, left: number, title: string, { rows }: Numbers): void {
  const points = rows.map(([name = '', times, wins, chance, pairs = '']) => ({
    name,
    times: numberIn(times),
    wins: numberIn(wins),
    chance: numberIn(chance),
    pairs,
  }))
  const names = [...new Set(points.map(({ name }) => name))]
  canvas.text(left, 24, title, 'name')
  legend(
    canvas,
    left,
    56,
    names.map((text, index) => ({ mark: 'line', style: SERIES[index] ?? 'third', text })),
  )
  const chart = plot(
    canvas,
    { x: left, y: TOP, ...SIZE },
    {
      scale: ratio(1, 1.62, left, left + SIZE.w),
      ticks: TICKS,
      title: 'How many times as high the Combat rating is',
      format: (value) => `${String(value)}×`,
    },
    {
      scale: linear(0, 100, TOP + SIZE.h, TOP),
      ticks: steps(0, 100, 25),
      title: 'Wins of the Weapon that is rated higher, of 100 fights',
    },
  )
  canvas.line(
    [left, left + SIZE.w].map((at) => ({ x: at, y: chart.y(50) })),
    'ideal',
    { free: true },
  )
  canvas.text(left + SIZE.w - 8, chart.y(50) + 24, 'Both win equally often', 'smallNote', { anchor: 'end' })
  for (const [index, name] of names.entries()) {
    const series = SERIES[index] ?? 'third'
    const own = points.filter((point) => point.name === name)
    curve(
      chart,
      own.map(({ times, wins }) => [times, wins] as const),
      series,
    )
    for (const { times, wins, chance, pairs } of own) {
      const tip = `${name}\n${String(times)} times as high: wins ${String(wins)} of 100 fights, ±${String(chance)}\n${pairs} pairs of Weapons`
      dot(canvas, { x: chart.x(times), y: chart.y(wins) }, series, tip)
    }
  }
}

/** How much more often the Weapon that is rated higher wins, the further apart the two Combat ratings are. */
export default function ratedHigherWinsMore(input: VisualInput): Drawing {
  const canvas = new Canvas(1060, TOP + SIZE.h + 62)
  for (const [index, { left, name }] of PANELS.entries()) panel(canvas, left, name, numbersOf(input, index))
  return canvas.finish()
}
