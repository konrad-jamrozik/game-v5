import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, linear, plot, readout, steps } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 60, y: 44, w: 860, h: 320 }
const LAST_TURN = 400
const EVERY_TURNS = 10
const WANTED = 80

/** How many Campaigns are not lost yet after each Turn, now and in the first Balance report. */
export default function notLostYet(input: VisualInput): Drawing {
  const numbers = numbersOf(input)
  const [turns = [], now = [], before = []] = ['Turn', 'Now', 'In the first Balance report'].map((heading) =>
    column(numbers, heading).map(numberIn),
  )
  const canvas = new Canvas(1060, 424)
  const chart = plot(
    canvas,
    AREA,
    {
      scale: linear(0, LAST_TURN, AREA.x, AREA.x + AREA.w),
      ticks: steps(0, LAST_TURN, 50),
      title: 'Turn of the Campaign',
    },
    {
      scale: linear(0, 100, AREA.y + AREA.h, AREA.y),
      ticks: steps(0, 100, 20),
      title: 'Campaigns that are not lost yet, of 100',
    },
  )
  const { x, y } = chart
  canvas.line(
    [
      { x: x(0), y: y(WANTED) },
      { x: x(LAST_TURN), y: y(WANTED) },
    ],
    'ideal',
  )
  canvas.text(x(LAST_TURN), y(WANTED) - 10, `Wanted: ${String(WANTED)} are won`, 'smallStrong', {
    anchor: 'end',
    halo: true,
  })
  curve(
    chart,
    turns.map((turn, index) => [turn, before[index] ?? 0] as const),
    'third',
  )
  curve(
    chart,
    turns.map((turn, index) => [turn, now[index] ?? 0] as const),
    'first',
  )
  for (const [index, turn] of turns.entries()) {
    const tip = `After Turn ${String(turn)} not lost yet\nNow: ${String(now[index] ?? 0)} of 100\nIn the first Balance report: ${String(before[index] ?? 0)} of 100`
    readout(chart, turn, (EVERY_TURNS * AREA.w) / LAST_TURN, tip)
  }
  canvas.text(x(LAST_TURN) + 14, y(now.at(-1) ?? 0) + 5, 'Now', 'smallStrong')
  canvas.text(x(134) - 10, y(50) + 5, 'In the first Balance report', 'smallStrong', { anchor: 'end', halo: true })
  return canvas.finish()
}
