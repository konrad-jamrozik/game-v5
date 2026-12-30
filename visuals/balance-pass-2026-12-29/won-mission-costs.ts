import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, dot, linear, plot, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 60, y: 44, w: 800, h: 320 }
const CAMPAIGNS = 40
/** The value that both rows reach, one of them at 70% and the other at 100%. */
const MARKED = 19

export default function wonMissionCosts(input: VisualInput): Drawing {
  const { columns, rows } = numbersOf(input)
  const shares = columns.slice(1).map(numberIn)
  const canvas = new Canvas(1060, 424)
  const chart = plot(
    canvas,
    AREA,
    {
      scale: linear(48, 100, AREA.x, AREA.x + AREA.w),
      ticks: shares,
      format: (value) => `${String(value)}%`,
      title: 'Share of the Missions Won',
    },
    {
      scale: linear(0, CAMPAIGNS, AREA.y + AREA.h, AREA.y),
      ticks: steps(0, CAMPAIGNS, 10),
      title: `Campaigns won, of ${String(CAMPAIGNS)}`,
    },
  )
  for (const [index, [name = '', ...cells]] of [...rows.entries()].toReversed()) {
    const series: Series = index === 0 ? 'first' : 'second'
    const short = name.split(':')[0] ?? name
    const points = shares.map((share, at) => [share, numberIn(cells[at])] as const)
    curve(chart, points, series)
    for (const [share, won] of points) {
      const at = { x: chart.x(share), y: chart.y(won) }
      const tip = `${short}, ${String(share)}% of the Missions Won\n${String(won)} of ${String(CAMPAIGNS)} Campaigns won`
      dot(canvas, at, series, tip)
      if (won === MARKED) {
        canvas.text(at.x - 14, at.y - 10, `${String(won)} of ${String(CAMPAIGNS)}`, 'smallStrong', {
          anchor: 'end',
          halo: true,
        })
      }
    }
    const last = points.at(-1)
    if (last !== undefined) canvas.text(AREA.x + AREA.w + 18, chart.y(last[1]) + 5, short, 'smallStrong')
  }
  return canvas.finish()
}
