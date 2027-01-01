import { Canvas, n, type Drawing } from '../kit/canvas.ts'
import { digits, dot, legend, linear, plot, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const TOP = 100
const SIDE = 420

interface Way {
  readonly name: string
  readonly series: Series
  readonly left: number
  /** How many points its Balance target lets it be off. */
  readonly allowed: number
}

const WAYS: readonly Way[] = [
  { name: 'Combat rating', series: 'second', left: 60, allowed: 10 },
  { name: 'Odds of a Mission', series: 'first', left: 616, allowed: 5 },
]

/**
 * What was promised at the left and what came true below, so that whatever promises too much lies above the line. Each way
 * of foretelling has a chart of its own, because their Balance targets allow different gaps.
 */
export default function foretoldWinner(input: VisualInput): Drawing {
  const canvas = new Canvas(1060, 618)
  for (const way of WAYS) chartOf(canvas, way, input)
  legend(canvas, 60, 602, [
    { mark: 'bar', style: 'thirdBand', text: 'Allowed by the Balance target' },
    { mark: 'line', style: 'ideal', text: 'As many win as should' },
    { mark: 'line', style: 'third', text: 'How far chance may shift a dot' },
  ])
  return canvas.finish()
}

function chartOf(canvas: Canvas, { name, series, left, allowed }: Way, input: VisualInput): void {
  const { x, y } = plot(
    canvas,
    { x: left, y: TOP, w: SIDE, h: SIDE },
    { scale: linear(0, 100, left, left + SIDE), ticks: steps(0, 100, 20), title: 'Did win, of 100 teams' },
    { scale: linear(0, 100, TOP + SIDE, TOP), ticks: steps(0, 100, 20), title: 'Should win, of 100 teams' },
  )
  const corners = [
    [0, 0],
    [0, allowed],
    [100 - allowed, 100],
    [100, 100],
    [100, 100 - allowed],
    [allowed, 0],
  ] as const
  const band = corners.map(([did, should]) => `${n(x(did))} ${n(y(should))}`).join('L')
  canvas.path(`M${band}Z`, 'thirdBand', { ground: true })
  canvas.line(
    [
      { x: x(0), y: y(0) },
      { x: x(100), y: y(100) },
    ],
    'ideal',
    { free: true },
  )
  canvas.text(x(3), y(92), 'Promises too much', 'smallNote')
  canvas.text(x(97), y(5), 'Promises too little', 'smallNote', { anchor: 'end' })
  const points = numbersOf(input)
    .rows.filter(([way]) => way === name)
    .map(([, should, did, off, chance, fights]) => ({
      should: numberIn(should),
      did: numberIn(did),
      off: numberIn(off),
      chance: numberIn(chance),
      fights: numberIn(fights),
    }))
  for (const { should, did, off, chance, fights } of points) {
    const at = { x: x(did), y: y(should) }
    canvas.line(
      [
        { x: x(Math.max(0, did - chance)), y: at.y },
        { x: x(Math.min(100, did + chance)), y: at.y },
      ],
      series === 'first' ? 'firstThin' : 'secondThin',
      { free: true },
    )
    const tip = `${name}: ${String(should)} of 100 should win, and ${String(did)} did\nOff by ${String(off)} points, where ${String(allowed)} are allowed\n${digits(fights)} Tactical combats`
    dot(canvas, at, series, tip)
    // At the edge, the number stands beside the axis and not on it.
    const atEdge = did < 3
    canvas.text(at.x + (atEdge ? 10 : 0), at.y - 14, off.toFixed(1), 'tick', {
      anchor: atEdge ? 'start' : 'middle',
      color: 'ink',
      halo: true,
      silent: true,
    })
  }
  const most = Math.max(...points.map(({ off }) => off))
  canvas.text(left, 28, name, 'name')
  canvas.text(left, 54, `Off by ${String(most)} points at most, where ${String(allowed)} are allowed`, 'smallNote')
}
