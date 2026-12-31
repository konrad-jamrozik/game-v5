import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, dot, legend, linear, plot, steps, type Series } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 60, y: 44, w: 800, h: 320 }
/** How much further down the chart lies below a legend. */
const LEGEND = 30
const CAMPAIGNS = 40

/** The number of a dot that the chart says beside it. */
interface Said {
  readonly row: number
  readonly share: number
  /** Whether it stands at the right below the dot. Otherwise it stands at the left above it. */
  readonly below?: boolean
}

export interface LimitLook {
  readonly said: readonly Said[]
  /** What the legend calls the third and the fourth row, i.e. the same two of the Balance report before this one. */
  readonly before?: string
}

/** The name of a row without the explanation after its colon. */
function shortOf(name: string): string {
  return name.split(':')[0] ?? name
}

/** How many Campaigns are won with which share of the Missions Won, without and with what a Mission costs. */
export function limitChart(input: VisualInput, { said, before }: LimitLook): Drawing {
  const { columns, rows } = numbersOf(input)
  const shares = columns.slice(1).map(numberIn)
  const lower = before === undefined ? 0 : LEGEND
  const area = { ...AREA, y: AREA.y + lower }
  const canvas = new Canvas(1060, 424 + lower)
  if (before !== undefined) {
    legend(canvas, 16, 20, [
      ...rows.slice(0, 2).map(([name = ''], index) => ({
        mark: 'line' as const,
        style: index === 0 ? ('first' as const) : ('second' as const),
        text: shortOf(name),
      })),
      { mark: 'line', style: 'firstThin', text: before },
      { mark: 'line', style: 'secondThin', text: before },
    ])
  }
  const chart = plot(
    canvas,
    area,
    {
      scale: linear(48, 100, area.x, area.x + area.w),
      ticks: shares,
      format: (value) => `${String(value)}%`,
      title: 'Share of the Missions Won',
    },
    {
      scale: linear(0, CAMPAIGNS, area.y + area.h, area.y),
      ticks: steps(0, CAMPAIGNS, 10),
      title: `Campaigns won, of ${String(CAMPAIGNS)}`,
    },
  )
  for (const [index, [, ...cells]] of rows.slice(2).entries()) {
    canvas.line(
      shares.map((share, at) => ({ x: chart.x(share), y: chart.y(numberIn(cells[at])) })),
      index === 0 ? 'firstThin' : 'secondThin',
    )
  }
  for (const [index, [name = '', ...cells]] of [...rows.slice(0, 2).entries()].toReversed()) {
    const series: Series = index === 0 ? 'first' : 'second'
    const short = shortOf(name)
    const points = shares.map((share, at) => [share, numberIn(cells[at])] as const)
    curve(chart, points, series)
    for (const [share, won] of points) {
      const at = { x: chart.x(share), y: chart.y(won) }
      const tip = `${short}, ${String(share)}% of the Missions Won\n${String(won)} of ${String(CAMPAIGNS)} Campaigns won`
      dot(canvas, at, series, tip)
      const words = said.find((one) => one.row === index && one.share === share)
      if (words !== undefined) {
        const below = words.below === true
        canvas.text(
          at.x + (below ? 14 : -14),
          at.y + (below ? 20 : -10),
          `${String(won)} of ${String(CAMPAIGNS)}`,
          'smallStrong',
          { anchor: below ? 'start' : 'end', halo: true },
        )
      }
    }
    const last = points.at(-1)
    if (last !== undefined) canvas.text(area.x + area.w + 18, chart.y(last[1]) + 5, short, 'smallStrong')
  }
  return canvas.finish()
}
