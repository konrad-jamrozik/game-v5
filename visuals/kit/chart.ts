import { measure, n, type Canvas, type Point, type Rect } from './canvas.ts'
import type { ShapeStyle } from './look.ts'

/** Turns a value into its place on an axis, in pixels. */
export type Scale = (value: number) => number

/** A scale on which equal distances are equal differences. */
export function linear(from: number, to: number, start: number, end: number): Scale {
  return (value) => start + ((value - from) / (to - from)) * (end - start)
}

/** A scale on which equal distances are equal ratios, e.g. each step twice as much as the one before. */
export function ratio(from: number, to: number, start: number, end: number): Scale {
  const whole = Math.log(to / from)
  return (value) => start + (Math.log(value / from) / whole) * (end - start)
}

/** The numbers from `from` to `to` with the distance `step`. */
export function steps(from: number, to: number, step: number): readonly number[] {
  return Array.from({ length: Math.round((to - from) / step) + 1 }, (_value, index) => from + index * step)
}

/** A number as a reader expects it, e.g. "1,801". */
export function digits(value: number): string {
  return value.toLocaleString('en-US').replace('-', '−')
}

export interface Axis {
  readonly scale: Scale
  readonly ticks: readonly number[]
  /** What the axis measures. Every axis says it, because a reader cannot tell it from the numbers alone. */
  readonly title: string
  readonly format?: (value: number) => string
}

export interface Plot {
  readonly canvas: Canvas
  readonly area: Rect
  readonly x: Scale
  readonly y: Scale
}

/** The three colours of the lines, dots, and bars of a chart, always used in this order. */
export type Series = 'first' | 'second' | 'third'

/** Draws the axes of a chart whose marks lie in `area`: a grid line for each value at the left, and values below. */
export function plot(canvas: Canvas, area: Rect, x: Axis, y: Axis): Plot {
  const { x: left, y: top, w } = area
  for (const [index, tick] of y.ticks.entries()) {
    const at = y.scale(tick)
    const line = [
      { x: left, y: at },
      { x: left + w, y: at },
    ]
    canvas.line(line, index === 0 ? 'base' : 'grid', { free: true })
    canvas.text(left - 10, at + 5, (y.format ?? digits)(tick), 'tick', { anchor: 'end', silent: true })
  }
  axisBelow(canvas, area, x)
  canvas.text(left, top - 16, y.title, 'axis')
  return { canvas, area, x: x.scale, y: y.scale }
}

/** Writes the values of an axis below `area`, and under them what it measures, which takes 52 pixels in all. */
function axisBelow(canvas: Canvas, area: Rect, axis: Axis): void {
  const bottom = area.y + area.h
  for (const tick of axis.ticks) {
    canvas.text(axis.scale(tick), bottom + 22, (axis.format ?? digits)(tick), 'tick', {
      anchor: 'middle',
      silent: true,
    })
  }
  canvas.text(area.x + area.w, bottom + 46, axis.title, 'axis', { anchor: 'end' })
}

/** Draws the axis of a chart whose rows lie in `area`: a grid line for each value, with the values and the name below. */
export function rowsPlot(canvas: Canvas, area: Rect, axis: Axis): void {
  for (const tick of axis.ticks) {
    const x = axis.scale(tick)
    const line = [
      { x, y: area.y },
      { x, y: area.y + area.h },
    ]
    canvas.line(line, tick === 0 ? 'base' : 'grid', { free: true })
  }
  axisBelow(canvas, area, axis)
}

/** Draws a line through the values of a series. */
export function curve(chart: Plot, points: readonly (readonly [number, number])[], series: Series): void {
  chart.canvas.line(
    points.map(([x, y]) => ({ x: chart.x(x), y: chart.y(y) })),
    series,
  )
}

/** Draws one value of a series as a dot. */
export function dot(canvas: Canvas, at: Point, series: Series, tip: string): void {
  canvas.dot(at, 7, `${series}Dot`, { tip })
}

function diamondPath({ x, y }: Point, radius: number): string {
  return `M${n(x)} ${n(y - radius)}L${n(x + radius)} ${n(y)}L${n(x)} ${n(y + radius)}L${n(x - radius)} ${n(y)}Z`
}

/** Draws a value of another time beside the dots of today, e.g. what the last Balance report measured. */
export function diamond(canvas: Canvas, at: Point, style: ShapeStyle, tip: string): void {
  canvas.path(diamondPath(at, 9), style, { tip })
}

/** Draws a bar whose far end, i.e. where its value is read, has round corners. */
export function bar(canvas: Canvas, rect: Rect, series: Series, tip: string, end: 'right' | 'left' = 'right'): void {
  const { x, y, w, h } = rect
  const radius = Math.min(4, w / 2)
  const across = w - radius
  const d =
    end === 'right'
      ? `M${n(x)} ${n(y)}h${n(across)}q${n(radius)} 0 ${n(radius)} ${n(radius)}v${n(h - 2 * radius)}q0 ${n(radius)} ${n(-radius)} ${n(radius)}h${n(-across)}Z`
      : `M${n(x + w)} ${n(y)}h${n(-across)}q${n(-radius)} 0 ${n(-radius)} ${n(radius)}v${n(h - 2 * radius)}q0 ${n(radius)} ${n(radius)} ${n(radius)}h${n(across)}Z`
  canvas.path(d, `${series}Fill`, { tip })
}

/** Lets a reader who points anywhere above `at` read all values there, with a line that shows the place. */
export function readout(chart: Plot, at: number, width: number, tip: string): void {
  const { x: left, y, w, h } = chart.area
  const middle = chart.x(at)
  const from = Math.max(left, middle - width / 2)
  const to = Math.min(left + w, middle + width / 2)
  chart.canvas.readout({ x: from, y, w: to - from, h }, middle, tip)
}

export interface PairRow {
  readonly name: string
  /** What stands between the name and the marks, e.g. a price. */
  readonly detail?: string
  /** The value of the second series, e.g. what was promised or what holds today. */
  readonly before: number
  /** The value of the first series, e.g. what came out. */
  readonly after: number
  readonly tip: string
}

/** Draws a row with two values of one thing, joined by a line, each with its number at its outer side. */
export function pairRow(
  canvas: Canvas,
  place: { readonly y: number; readonly names: number; readonly details?: number },
  scale: Scale,
  row: PairRow,
  format: (value: number) => string = digits,
): void {
  const { y } = place
  const before = scale(row.before)
  const after = scale(row.after)
  const low = Math.min(before, after)
  const high = Math.max(before, after)
  canvas.text(place.names, y + 6, row.name, 'smallBody', { anchor: 'end' })
  if (row.detail !== undefined && place.details !== undefined) {
    canvas.text(place.details, y + 5, row.detail, 'tick', { anchor: 'end' })
  }
  canvas.line(
    [
      { x: low, y },
      { x: high, y },
    ],
    'join',
  )
  const value = { color: 'ink', halo: true, silent: true } as const
  canvas.text(high + 14, y + 5, format(Math.max(row.before, row.after)), 'tick', value)
  if (row.before !== row.after) {
    canvas.text(low - 14, y + 5, format(Math.min(row.before, row.after)), 'tick', { ...value, anchor: 'end' })
    dot(canvas, { x: before, y }, 'second', row.tip)
  }
  dot(canvas, { x: after, y }, 'first', row.tip)
}

export type LegendMark = 'dot' | 'diamond' | 'line' | 'bar'

export interface LegendEntry {
  readonly mark: LegendMark
  readonly style: ShapeStyle
  readonly text: string
}

/** Draws what each colour of a chart stands for, from `x` to the right with its texts on the line `y`. */
export function legend(canvas: Canvas, x: number, y: number, entries: readonly LegendEntry[]): void {
  let cursor = x
  for (const { mark, style, text } of entries) {
    const middle = y - 5
    if (mark === 'dot') {
      canvas.path(`M${n(cursor)} ${n(middle)}a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z`, style)
      cursor += 22
    } else if (mark === 'diamond') {
      canvas.path(diamondPath({ x: cursor + 8, y: middle }, 8), style)
      cursor += 24
    } else if (mark === 'line') {
      canvas.path(`M${n(cursor)} ${n(middle)}h30`, style)
      cursor += 38
    } else {
      canvas.path(`M${n(cursor)} ${n(middle - 7)}h24v14h-24Z`, style)
      cursor += 32
    }
    canvas.text(cursor, y, text, 'smallNote', { silent: true })
    cursor += measure(text, 'smallNote') + 30
  }
}
