import { measure, wrap, type Canvas, type Point, type Rect } from './canvas.ts'
import type { ShapeStyle } from './look.ts'

/** Who decides about a step: the Game designer, both together, or the agent. */
export type Decider = 'designer' | 'both' | 'agent'

export interface Step extends Rect {
  readonly by: Decider
  readonly title: string
  /** Who does it, and how long it takes, at the right of the title. */
  readonly who?: string
  /** What happens in the step; a single string is split into lines. */
  readonly text?: string | readonly string[]
  /** What belongs to the step but is not built yet, in two lines at most. It stands at the bottom of the box. */
  readonly planned?: string
  /** True for a drawing with many steps. */
  readonly small?: boolean
}

const PADDING = 18
/** The height of the grey ground for what is planned, and the space around it. */
const PLANNED = { height: 52, margin: 8, padding: 10 }

/** Draws a step of a flow and returns its rectangle. */
export function step(canvas: Canvas, options: Step): Rect {
  const { x, y, w, h, small = false } = options
  const rect = canvas.box({ x, y, w, h }, options.by, { padding: 8 })
  const padding = small ? 14 : PADDING
  const titleLine = y + (small ? 27 : 33)
  const titleStyle = small ? 'name' : 'title'
  canvas.text(x + padding, titleLine, options.title, titleStyle)
  if (options.who !== undefined) {
    canvas.text(x + w - padding, titleLine, options.who, small ? 'smallNote' : 'note', { anchor: 'end' })
  }
  if (options.text !== undefined) {
    const style = small ? 'smallBody' : 'body'
    const lines = typeof options.text === 'string' ? wrap(options.text, style, w - 2 * padding) : options.text
    canvas.text(x + padding, titleLine + (small ? 23 : 27), lines, style, { leading: small ? 20 : 22 })
  }
  if (options.planned !== undefined) {
    const { height, margin, padding: inset } = PLANNED
    const ground = { x: x + margin, y: y + h - margin - height, w: w - 2 * margin, h: height }
    canvas.box(ground, 'raised', { padding: 6 })
    const lines = wrap(`Planned: ${options.planned}`, 'smallNote', ground.w - 2 * inset)
    canvas.text(ground.x + inset, ground.y + 21, lines, 'smallNote', { leading: 20 })
  }
  return rect
}

/** Draws the box in which a flow ends. */
export function end(canvas: Canvas, rect: Rect, title: string): Rect {
  canvas.box(rect, 'final', { padding: 8 })
  canvas.text(rect.x + rect.w / 2, rect.y + rect.h / 2 + 8, title, 'title', { anchor: 'middle' })
  return rect
}

/** Draws the area that holds everything one person or program does, with its name in the upper left corner. */
export function lane(canvas: Canvas, rect: Rect, title: string): void {
  canvas.area(rect, 'lane')
  canvas.text(rect.x + 16, rect.y + 32, title, 'title', { color: 'soft' })
}

/** The point on the right border of `box`, `down` pixels below its top, or in its middle. */
export function right(box: Rect, down = box.h / 2): Point {
  return { x: box.x + box.w, y: box.y + down }
}

export function left(box: Rect, down = box.h / 2): Point {
  return { x: box.x, y: box.y + down }
}

/** The point on the upper border of `box`, `along` pixels from its left end, or in its middle. */
export function top(box: Rect, along = box.w / 2): Point {
  return { x: box.x + along, y: box.y }
}

export function bottom(box: Rect, along = box.w / 2): Point {
  return { x: box.x + along, y: box.y + box.h }
}

/** The points of a line that leaves `from` sideways, runs up or down at `x`, and reaches `to` sideways. */
export function around(from: Point, x: number, to: Point): readonly Point[] {
  return [from, { x, y: from.y }, { x, y: to.y }, to]
}

/** The points of a line that leaves `from` up or down, runs sideways at `y`, and reaches `to` up or down. */
export function across(from: Point, y: number, to: Point): readonly Point[] {
  return [from, { x: from.x, y }, { x: to.x, y }, to]
}

export type KeyEntry = Decider | 'back' | 'info'

const KEY_TEXTS: Readonly<Record<KeyEntry, string>> = {
  designer: 'The Game designer',
  both: 'Both together',
  agent: 'The agent',
  back: 'A way back',
  info: 'Only information',
}

/** Draws the legend of a flow with its left end at `x` and its texts on the line `y`. */
export function flowKey(canvas: Canvas, x: number, y: number, entries: readonly KeyEntry[]): void {
  let cursor = x
  for (const entry of entries) {
    const text = KEY_TEXTS[entry]
    if (entry === 'back' || entry === 'info') {
      canvas.arrow(
        [
          { x: cursor, y: y - 6 },
          { x: cursor + 40, y: y - 6 },
        ],
        entry,
      )
      cursor += 50
    } else {
      const style: ShapeStyle = entry
      canvas.box({ x: cursor, y: y - 15, w: 30, h: 19 }, style)
      cursor += 40
    }
    canvas.text(cursor, y, text, 'smallNote', { silent: true })
    cursor += measure(text, 'smallNote') + 30
  }
}
