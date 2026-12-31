import { Canvas, type Drawing } from '../kit/canvas.ts'
import { digits, legend, linear, plot, readout, steps } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const LAST_TURN = 150
const EVERY_TURNS = 10
const SIZE = { w: 420, h: 170 }
const LEFT = 64
const ACROSS = 540
const TOP = 84
const DOWN = 280

interface Quantity {
  /** The name of its chart. Its two columns are called the same, the second one with "before" behind it. */
  readonly name: string
  readonly ticks: readonly number[]
  readonly unit?: string
  readonly wanted?: number
}

const QUANTITIES: readonly Quantity[] = [
  { name: 'Panic', ticks: steps(0, 80, 20), unit: '%', wanted: 20 },
  { name: 'Serving Agents', ticks: steps(0, 120, 40) },
  { name: 'Combat rating of the Deployable Agents', ticks: steps(0, 8000, 2000) },
  { name: 'Money left at the end of a Turn', ticks: steps(0, 3000, 1000) },
]

/** Four quantities of the middle Campaign by Turn, each on a small chart, now and in the first Balance report. */
export default function courseOfACampaign(input: VisualInput): Drawing {
  const numbers = numbersOf(input)
  const turns = column(numbers, 'Turn').map(numberIn)
  const canvas = new Canvas(1060, TOP + DOWN + SIZE.h + 60)
  legend(canvas, 16, 24, [
    { mark: 'line', style: 'first', text: 'Now' },
    { mark: 'line', style: 'third', text: 'In the first Balance report' },
    { mark: 'line', style: 'ideal', text: 'Wanted: at most 20% Panic after Turn 100' },
  ])
  for (const [index, { name, ticks, unit = '', wanted }] of QUANTITIES.entries()) {
    const area = { x: LEFT + (index % 2) * ACROSS, y: TOP + Math.floor(index / 2) * DOWN, ...SIZE }
    const highest = ticks.at(-1) ?? 1
    const chart = plot(
      canvas,
      area,
      {
        scale: linear(0, LAST_TURN, area.x, area.x + area.w),
        ticks: steps(0, LAST_TURN, 50),
        title: 'Turn of the Campaign',
      },
      {
        scale: linear(0, highest, area.y + area.h, area.y),
        ticks,
        title: name,
        format: (value) => `${digits(value)}${unit}`,
      },
    )
    if (wanted !== undefined) {
      canvas.line(
        [
          { x: chart.x(0), y: chart.y(wanted) },
          { x: chart.x(LAST_TURN), y: chart.y(wanted) },
        ],
        'ideal',
      )
    }
    const [now, before] = [name, `${name} before`].map((heading) =>
      column(numbers, heading).map((cell) => (/\d/.test(cell) ? numberIn(cell) : undefined)),
    )
    for (const [values, style] of [
      [before, 'third'],
      [now, 'first'],
    ] as const) {
      canvas.line(
        turns.flatMap((turn, at) => {
          const value = values?.[at]
          return value === undefined ? [] : [{ x: chart.x(turn), y: chart.y(value) }]
        }),
        style,
      )
    }
    const said = (value: number | undefined): string => (value === undefined ? '–' : `${digits(value)}${unit}`)
    for (const [at, turn] of turns.entries()) {
      const tip = `${name}, Turn ${String(turn)}\nNow: ${said(now?.[at])}\nIn the first Balance report: ${said(before?.[at])}`
      readout(chart, turn, (EVERY_TURNS * SIZE.w) / LAST_TURN, tip)
    }
  }
  return canvas.finish()
}
