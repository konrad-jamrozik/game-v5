import { Canvas, type Drawing } from '../kit/canvas.ts'
import { curve, digits, dot, linear, plot, ratio, readout, steps, type Plot } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 70, y: 44, w: 830, h: 480 }
const LAST_TURN = 150
const EVERY_TURNS = 5

interface Level {
  readonly level: number
  readonly first: number
  /** The Turn of the first one Won, `undefined` when there was none. */
  readonly won: number | undefined
  readonly from: number
  readonly to: number
}

export default function aheadOfTheAgency(input: VisualInput): Drawing {
  const levels = numbersOf(input, 0).rows.map(([name = '', first, won = '', , needed = '']): Level => {
    const [from, to] = needed.split(' to ')
    return {
      level: numberIn(name),
      first: numberIn(first),
      won: won === 'Never' ? undefined : numberIn(won),
      from: numberIn(from),
      to: numberIn(to),
    }
  })
  const strength = numbersOf(input, 1)
  const turns = column(strength, 'Turn').map(numberIn)
  const all = column(strength, 'Combat rating of all Agents').map(numberIn)
  const deployable = column(strength, 'Combat rating of the Deployable Agents').map(numberIn)

  const canvas = new Canvas(1060, 584)
  const chart = plot(
    canvas,
    AREA,
    {
      scale: linear(0, LAST_TURN, AREA.x, AREA.x + AREA.w),
      ticks: steps(0, LAST_TURN, 25),
      title: 'Turn of the Campaign',
    },
    {
      scale: ratio(50, 15000, AREA.y + AREA.h, AREA.y),
      ticks: [50, 100, 200, 400, 800, 1600, 3200, 6400, 12800],
      title: 'Combat rating, each step twice the one below',
    },
  )
  for (const level of levels) need(chart, level)
  curve(
    chart,
    turns.map((turn, index) => [turn, all[index] ?? 0] as const),
    'third',
  )
  curve(
    chart,
    turns.map((turn, index) => [turn, deployable[index] ?? 0] as const),
    'first',
  )
  for (const [index, turn] of turns.entries()) {
    const tip = `Turn ${String(turn)}\nAll Agents: ${digits(all[index] ?? 0)}\nDeployable Agents: ${digits(deployable[index] ?? 0)}`
    readout(chart, turn, (EVERY_TURNS * AREA.w) / LAST_TURN, tip)
  }
  const nameAt = (values: readonly number[], name: string): void => {
    canvas.text(AREA.x + AREA.w + 14, chart.y(values.at(-1) ?? 0) + 5, name, 'smallStrong')
  }
  nameAt(all, 'All Agents')
  nameAt(deployable, 'Deployable Agents')
  /** The Combat rating of the Deployable Agents at a Turn between two of the table. */
  const strengthAt = (turn: number): number => {
    const after = turns.findIndex((other) => other >= turn)
    const [low = 0, high = 0] = [deployable[after - 1], deployable[after]]
    return low * (high / low) ** ((turn - (turns[after - 1] ?? 0)) / EVERY_TURNS)
  }
  for (const { won } of levels) {
    if (won !== undefined) firstWon(chart, won, strengthAt(won))
  }
  return canvas.finish()
}

/** Draws the band of Combat ratings that a level needs, from the Turn of its first Mission site on, with its name. */
function need(chart: Plot, { level, first, from, to }: Level): void {
  const { canvas, area, x, y } = chart
  const right = area.x + area.w
  const band = { x: x(first), y: y(to), w: right - x(first), h: y(from) - y(to) }
  canvas.area(band, 'secondBand')
  const name = `Level ${String(level)}, from Turn ${String(first)} on`
  // A band that the lines enter at its left end has its name at its right end, and a thin one before it.
  if (level === 2) canvas.text(right - 10, band.y + band.h - 10, name, 'smallStrong', { anchor: 'end' })
  else if (band.h > 30) canvas.text(band.x + 12, band.y + 24, name, 'smallStrong')
  else canvas.text(band.x - 12, band.y + band.h, name, 'smallStrong', { anchor: 'end' })
}

/** Marks on the line of the Deployable Agents when the first Mission of a level was Won. */
function firstWon(chart: Plot, turn: number, strength: number): void {
  const { canvas, area, x, y } = chart
  const at = { x: x(turn), y: y(strength) }
  const text = `First one Won at Turn ${String(turn)}`
  const late = turn > 120
  const down = late ? 39 : 92
  canvas.line([at, { x: at.x, y: at.y + down - 16 }], 'leader')
  dot(canvas, at, 'first', text)
  canvas.text(late ? area.x + area.w - 6 : at.x, at.y + down, text, 'smallBody', {
    anchor: late ? 'end' : 'middle',
    halo: true,
  })
}
