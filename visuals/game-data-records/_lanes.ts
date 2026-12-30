import { Canvas, type Drawing, type Point, type Rect } from '../kit/canvas.ts'
import { lane, left, right } from '../kit/flow.ts'
import type { ShapeStyle } from '../kit/look.ts'

export type Lane = 'build' | 'engine' | 'state'

const LANES: Readonly<Record<Lane, { readonly x: number; readonly w: number }>> = {
  build: { x: 20, w: 290 },
  engine: { x: 400, w: 270 },
  state: { x: 760, w: 280 },
}
const TOP = 14
const INSET = 16
const DISTANCE = 18

interface CarryOptions {
  /** How far below the top of each box the arrow runs; without it, at half the height of the box. */
  readonly from?: number
  readonly to?: number
  /** True when the words stand over the last part of a straight arrow, as over every other one. */
  readonly late?: boolean
}

/** One worked example of what a GDR is for: what the Game build holds, what the engine does, and what comes of it. */
export class Lanes {
  readonly canvas: Canvas
  readonly #height: number
  readonly #next: Record<Lane, number> = { build: TOP + 52, engine: TOP + 52, state: TOP + 52 }

  /** `names` leaves out a lane that the example does not need. */
  constructor(height: number, names: Readonly<Partial<Record<Lane, string>>>) {
    this.canvas = new Canvas(1060, height)
    this.#height = height
    for (const key of ['build', 'engine', 'state'] as const) {
      const name = names[key]
      const { x, w } = LANES[key]
      if (name !== undefined) lane(this.canvas, { x, y: TOP, w, h: height - 2 * TOP }, name)
    }
  }

  /** Leaves out `space` pixels below the last box of a lane. */
  skip(key: Lane, space: number): void {
    this.#next[key] += space
  }

  /** Draws a box below the last one of its lane. */
  part(key: Lane, title: string, lines: readonly string[], style: ShapeStyle = 'box'): Rect {
    const { x, w } = LANES[key]
    const y = this.#next[key]
    const rect = { x: x + INSET, y, w: w - 2 * INSET, h: 46 + 20 * lines.length }
    this.#next[key] = y + rect.h + DISTANCE
    if (y + rect.h > this.#height - TOP) throw new Error(`The box "${title}" does not fit into its lane.`)
    this.canvas.box(rect, style)
    this.canvas.text(rect.x + 14, y + 28, title, 'name')
    for (const [index, line] of lines.entries()) this.canvas.text(rect.x + 14, y + 51 + index * 20, line, 'smallBody')
    return rect
  }

  /** Draws an arrow from box to box, with what it carries above it. */
  carry(from: Rect, to: Rect, what: string, at: CarryOptions = {}): void {
    const forward = from.x < to.x
    const start: Point = forward ? right(from, at.from) : left(from, at.from)
    const goal: Point = forward ? left(to, at.to) : right(to, at.to)
    const middle = (start.x + goal.x) / 2
    const isStraight = Math.abs(start.y - goal.y) < 0.5
    this.canvas.arrow(isStraight ? [start, goal] : [start, { x: middle, y: start.y }, { x: middle, y: goal.y }, goal])
    if (what === '') return
    const x = (isStraight && at.late !== true ? middle : (middle + goal.x) / 2) - (forward ? 4 : -4)
    this.canvas.text(x, goal.y - 9, what, /^[\d, ]+$/.test(what) ? 'value' : 'smallNote', { anchor: 'middle' })
  }

  finish(): Drawing {
    return this.canvas.finish()
  }
}
