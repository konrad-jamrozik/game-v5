import { Canvas, type Drawing, type TextOptions } from '../kit/canvas.ts'
import { curve, digits, dot, linear, plot, ratio, readout, steps, type Plot } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const AREA = { x: 70, y: 44, w: 830, h: 480 }
const LAST_TURN = 150
const EVERY_TURNS = 5

/** Where the name of a band stands: in one of its corners, or before it when it is too thin to hold a name. */
type BandName = 'top left' | 'bottom left' | 'bottom right' | 'before'

/** Where the words beside the dot of the first Mission that was Won stand. */
interface WonName {
  /** How far below the dot. */
  readonly down: number
  /** From the dot on, from the thin line below it on, around that line, or up to the right end of the chart. */
  readonly from: 'dot' | 'line' | 'middle' | 'right end'
}

export interface ClockLook {
  /** The values that the axis at the left names, the first of which is its lower end. */
  readonly ticks: readonly number[]
  /** The upper end of the axis at the left. */
  readonly highest: number
  readonly bands: Readonly<Record<number, BandName>>
  readonly won: Readonly<Record<number, WonName>>
  /** The column with what the Balance report before this one measured, and the name of its line. */
  readonly before?: { readonly column: string; readonly name: string }
}

interface Level {
  readonly level: number
  readonly first: number
  /** The Turn of the first one Won, `undefined` when there was none. */
  readonly won: number | undefined
  readonly from: number
  readonly to: number
}

/** The Combat rating of the Agency by Turn, beside what the Missions of each operation level need. */
export function clockChart(input: VisualInput, look: ClockLook): Drawing {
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
  const [lowest = 1] = look.ticks
  const chart = plot(
    canvas,
    AREA,
    {
      scale: linear(0, LAST_TURN, AREA.x, AREA.x + AREA.w),
      ticks: steps(0, LAST_TURN, 25),
      title: 'Turn of the Campaign',
    },
    {
      scale: ratio(lowest, look.highest, AREA.y + AREA.h, AREA.y),
      ticks: look.ticks,
      title: 'Combat rating, each step twice the one below',
    },
  )
  for (const level of levels) need(chart, level, look.bands[level.level] ?? 'top left')
  const line = (values: readonly number[]): readonly (readonly [number, number])[] =>
    turns.map((turn, index) => [turn, values[index] ?? 0] as const).filter(([, value]) => value >= lowest)
  const nameAt = (values: readonly number[], name: string): void => {
    canvas.text(AREA.x + AREA.w + 14, chart.y(values.at(-1) ?? 0) + 5, name, 'smallStrong')
  }
  const { before } = look
  const past = before === undefined ? undefined : column(strength, before.column).map(numberIn)
  if (before !== undefined && past !== undefined) {
    canvas.line(
      line(past).map(([turn, value]) => ({ x: chart.x(turn), y: chart.y(value) })),
      'firstThin',
    )
  }
  curve(chart, line(all), 'third')
  curve(chart, line(deployable), 'first')
  for (const [index, turn] of turns.entries()) {
    const earlier = past === undefined ? '' : `\n${before?.name ?? ''}: ${digits(past[index] ?? 0)}`
    const tip = `Turn ${String(turn)}\nAll Agents: ${digits(all[index] ?? 0)}\nDeployable Agents: ${digits(deployable[index] ?? 0)}${earlier}`
    readout(chart, turn, (EVERY_TURNS * AREA.w) / LAST_TURN, tip)
  }
  nameAt(all, 'All Agents')
  nameAt(deployable, 'Deployable Agents')
  if (before !== undefined && past !== undefined) nameAt(past, before.name)
  /** The Combat rating of the Deployable Agents at a Turn between two of the table. */
  const strengthAt = (turn: number): number => {
    const after = turns.findIndex((other) => other >= turn)
    const [low = 0, high = 0] = [deployable[after - 1], deployable[after]]
    return low * (high / low) ** ((turn - (turns[after - 1] ?? 0)) / EVERY_TURNS)
  }
  for (const { level, won } of levels) {
    const name = look.won[level]
    if (won !== undefined && won <= LAST_TURN && name !== undefined) firstWon(chart, won, strengthAt(won), name)
  }
  return canvas.finish()
}

/** Draws the band of Combat ratings that a level needs, from the Turn of its first Mission site on, with its name. */
function need(chart: Plot, { level, first, from, to }: Level, place: BandName): void {
  const { canvas, area, x, y } = chart
  const right = area.x + area.w
  const band = { x: x(first), y: y(to), w: right - x(first), h: y(from) - y(to) }
  canvas.area(band, 'secondBand')
  const name = `Level ${String(level)}, from Turn ${String(first)} on`
  const [at, base, anchor]: readonly [number, number, TextOptions['anchor']] =
    place === 'bottom right'
      ? [right - 10, band.y + band.h - 10, 'end']
      : place === 'before'
        ? [band.x - 12, band.y + band.h, 'end']
        : [band.x + 12, place === 'top left' ? band.y + 24 : band.y + band.h - 10, 'start']
  canvas.text(at, base, name, 'smallStrong', { anchor })
}

/** Marks on the line of the Deployable Agents when the first Mission of a level was Won. */
function firstWon(chart: Plot, turn: number, strength: number, { down, from }: WonName): void {
  const { canvas, area, x, y } = chart
  const at = { x: x(turn), y: y(strength) }
  const text = `First one Won at Turn ${String(turn)}`
  if (from !== 'dot') canvas.line([at, { x: at.x, y: at.y + down - 16 }], 'leader')
  dot(canvas, at, 'first', text)
  const [place, anchor]: readonly [number, TextOptions['anchor']] =
    from === 'right end' ? [area.x + area.w - 6, 'end'] : [at.x, from === 'middle' ? 'middle' : 'start']
  canvas.text(place, at.y + down, text, 'smallBody', { anchor, halo: true })
}
