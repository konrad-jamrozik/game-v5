import { HEAD_LENGTH, HEAD_WIDTH, measure, n, TIP_GAP, type Canvas, type Point, type Rect } from './canvas.ts'
import type { ShapeStyle } from './look.ts'

/** The shapes that stand on a line of time. The triangle points forward. */
export type MarkShape = 'circle' | 'diamond' | 'square' | 'triangle'

/** Whether a mark is filled, only outlined, or dashed, for what is gone for now. */
export type MarkLook = 'full' | 'open' | 'gone'

/** Half the size of a mark. */
const HALF = 8
/** The radius of the ring around the mark where somebody is now. */
const RING = 17
const NUMBER_RADIUS = 13

const LOOKS: Readonly<Record<MarkLook, ShapeStyle>> = { full: 'goHead', open: 'goMark', gone: 'goneMark' }

function circle({ x, y }: Point, radius: number): string {
  const r = n(radius)
  return `M${n(x - radius)} ${n(y)}a${r} ${r} 0 1 0 ${n(2 * radius)} 0a${r} ${r} 0 1 0 ${n(-2 * radius)} 0Z`
}

function outline(shape: MarkShape, { x, y }: Point): string {
  if (shape === 'circle') return circle({ x, y }, HALF - 1)
  if (shape === 'square') return `M${n(x - HALF)} ${n(y - HALF)}h16v16h-16Z`
  if (shape === 'triangle') return `M${n(x - HALF)} ${n(y - HALF - 2)}v20l18 -10Z`
  return `M${n(x - HALF - 3)} ${n(y)}l11 -11l11 11l-11 11Z`
}

/** Draws a mark, with a ring around it when somebody is there now. */
export function mark(
  canvas: Canvas,
  at: Point,
  shape: MarkShape,
  look: MarkLook,
  options: { readonly now?: boolean } = {},
): void {
  const reach = options.now === true ? RING + 2 : HALF + 3
  canvas.path(outline(shape, at), LOOKS[look], {
    apart: { x: at.x - reach, y: at.y - reach, w: 2 * reach, h: 2 * reach },
  })
  if (options.now === true) canvas.path(circle(at, RING), 'nowMark')
}

/** Draws the number of a step in a circle. */
export function stepNumber(canvas: Canvas, at: Point, number: number, kind: 'go' | 'back'): void {
  canvas.path(circle(at, NUMBER_RADIUS), `${kind}Mark`)
  canvas.text(at.x, at.y + 5.5, String(number), 'smallStrong', { anchor: 'middle', silent: true })
}

/** Draws an arrow that leaves the line of time at `from`, runs below it, and comes back at `to`. */
export function hop(
  canvas: Canvas,
  from: Point,
  to: Point,
  depth: number,
  kind: 'go' | 'back',
  label: number | string,
): void {
  const tip = { x: to.x, y: to.y + TIP_GAP }
  const base = tip.y + HEAD_LENGTH
  const lowest = Math.max(from.y, base) + depth
  canvas.path(
    `M${n(from.x)} ${n(from.y)}C${n(from.x)} ${n(lowest)} ${n(tip.x)} ${n(lowest)} ${n(tip.x)} ${n(base - 1)}`,
    kind,
  )
  canvas.path(`M${n(tip.x - HEAD_WIDTH / 2)} ${n(base)}h${n(HEAD_WIDTH)}L${n(tip.x)} ${n(tip.y)}Z`, `${kind}Head`)
  // The lowest point of the curve, which is where it is halfway.
  const middle = { x: (from.x + to.x) / 2, y: (from.y + base - 1) / 8 + (3 * lowest) / 4 }
  if (typeof label === 'number') stepNumber(canvas, middle, label, kind)
  else canvas.text(middle.x, middle.y + 6, label, 'smallStrong', { anchor: 'middle', halo: true })
}

/** Draws a rectangle that stands on a line of time, with its name in one line or more. */
export function block(canvas: Canvas, x: number, y: number, lines: readonly string[], style: ShapeStyle = 'box'): Rect {
  const width = Math.max(...lines.map((line) => measure(line, 'smallStrong'))) + 24
  const height = lines.length * 20 + 18
  canvas.text(x + width / 2, y - height / 2 + 24, lines, 'smallStrong', { anchor: 'middle', leading: 20 })
  return canvas.box({ x, y: y - height / 2, w: width, h: height }, style, { padding: 6 })
}

/** Draws a line of time from `from` to the right until `end`, which stops at each of the boxes that stand on it. */
export function track(
  canvas: Canvas,
  from: Point,
  end: number,
  boxes: readonly Rect[],
  style: ShapeStyle = 'go',
): void {
  let { x } = from
  for (const box of boxes.toSorted((left, right) => left.x - right.x)) {
    canvas.line(
      [
        { x, y: from.y },
        { x: box.x, y: from.y },
      ],
      style,
    )
    x = box.x + box.w
  }
  if (x < end)
    canvas.line(
      [
        { x, y: from.y },
        { x: end, y: from.y },
      ],
      style,
    )
}

export interface StripEntry {
  readonly shape: MarkShape
  readonly look: MarkLook
  readonly text: string
  readonly now?: boolean
}

/** Draws what each mark stands for, from `x` to the right with its texts on the line `y`. */
export function stripKey(canvas: Canvas, x: number, y: number, entries: readonly StripEntry[]): void {
  let cursor = x
  for (const { shape, look, text, now = false } of entries) {
    const reach = now ? RING + 2 : HALF + 3
    mark(canvas, { x: cursor + reach, y: y - 5 }, shape, look, { now })
    cursor += 2 * reach + 8
    canvas.text(cursor, y, text, 'smallNote', { silent: true })
    cursor += measure(text, 'smallNote') + 28
  }
}
