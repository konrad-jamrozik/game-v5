import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, digits, dot, linear, plot, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 60, y: 44, w: 640, h: 400 }
const NOTES = 760

const WAYS: readonly { readonly name: string; readonly series: Series; readonly gap: string }[] = [
  { name: 'Odds of a Mission', series: 'first', gap: 'Off by 2.1 points at most' },
  { name: 'Combat rating', series: 'second', gap: 'Off by 27.1 points at most' },
]

export default function foretoldWinner(input: VisualInput): Drawing {
  const canvas = new Canvas(1060, 504)
  const chart = plot(
    canvas,
    AREA,
    { scale: linear(0, 100, AREA.x, AREA.x + AREA.w), ticks: steps(0, 100, 20), title: 'Should win, of 100 teams' },
    { scale: linear(0, 100, AREA.y + AREA.h, AREA.y), ticks: steps(0, 100, 20), title: 'Did win, of 100 teams' },
  )
  const { x, y } = chart
  canvas.line(
    [
      { x: x(0), y: y(0) },
      { x: x(100), y: y(100) },
    ],
    'ideal',
  )
  const { rows } = numbersOf(input)
  for (const { name, series } of WAYS.toReversed()) {
    const points = rows
      .filter(([way]) => way === name)
      .map(([, should, did, chance, fights]) => ({
        should: numberIn(should),
        did: numberIn(did),
        chance: numberIn(chance),
        fights: numberIn(fights),
      }))
    curve(
      chart,
      points.map(({ should, did }) => [should, did] as const),
      series,
    )
    for (const { should, did, chance, fights } of points) {
      canvas.line(
        [
          { x: x(should), y: y(Math.max(0, did - chance)) },
          { x: x(should), y: y(Math.min(100, did + chance)) },
        ],
        `${series}Thin` === 'firstThin' ? 'firstThin' : 'secondThin',
      )
      const tip = `${name}: ${String(should)} of 100 should win, and ${String(did)} did\n${digits(fights)} Tactical combats`
      dot(canvas, { x: x(should), y: y(did) }, series, tip)
    }
  }
  notes(canvas)
  return canvas.finish()
}

/** Names the colours beside the chart, with what each way of foretelling came to. */
function notes(canvas: Canvas): void {
  let at = 130
  for (const { name, series, gap } of WAYS) {
    canvas.dot({ x: NOTES + 8, y: at - 7 }, 8, `${series}Dot`)
    canvas.text(NOTES + 30, at, name, 'title')
    canvas.text(NOTES + 30, at + 26, gap, 'note')
    at += 84
  }
  canvas.line(
    [
      { x: NOTES - 8, y: at - 6 },
      { x: NOTES + 18, y: at - 6 },
    ],
    'ideal',
  )
  canvas.text(NOTES + 30, at, 'As many win as should', 'note', { silent: true })
}
