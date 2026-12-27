/**
 * The ground a Combat map is drawn on: its Edges, its ground, its Tile objects, its roofs, and which Tiles are
 * taken. Every place claims its Tiles before it draws, so that no two places ever overlap and no line of one crosses a
 * line of another. `Frame` lets a place be drawn as if its front faced south, whichever way it really faces.
 */
import type { Kinds } from './kinds.ts'

/** A side of a Tile or of a rectangle: north, east, south, west. */
export type Side = 0 | 1 | 2 | 3
export const NORTH: Side = 0
export const EAST: Side = 1
export const SOUTH: Side = 2
export const WEST: Side = 3
export const SIDES: readonly Side[] = [NORTH, EAST, SOUTH, WEST]
const DX = [0, 1, 0, -1] as const
const DY = [-1, 0, 1, 0] as const

export interface Rect {
  readonly x: number
  readonly y: number
  readonly w: number
  readonly h: number
}

/** An Edge piece as it stands on an Edge. */
export interface EdgeName {
  readonly kind: string
  readonly variant?: string | undefined
}

export interface PlacedObject {
  readonly kind: string
  readonly x: number
  readonly y: number
  readonly turns: number
  readonly variant: string | null
}

export interface Roof {
  readonly shape: 'flat' | 'gable'
  readonly x: number
  readonly y: number
  readonly width: number
  readonly depth: number
  readonly material: string
}

/** What a Tile belongs to. */
export const FREE = 0
export const CARRIAGE = 1
export const VERGE = 2
export const PLACE = 3
export const BUILDING = 4

/** Two enclosed places share a line or lie at least this many Tiles apart, so that no blind alley lies between them. */
const LEAST_GAP = 3

/** Random numbers from a whole number, the same on every machine. */
export class Dice {
  private state: number
  constructor(seed: number) {
    this.state = seed >>> 0
  }
  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0
    let t = this.state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  int(low: number, high: number): number {
    return low + Math.floor(this.next() * (high - low + 1))
  }
  chance(share: number): boolean {
    return this.next() < share
  }
  pick<T>(list: readonly T[]): T {
    return list[Math.floor(this.next() * list.length)] as T
  }
  shuffle<T>(list: readonly T[]): T[] {
    const out = [...list]
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(this.next() * (i + 1))
      ;[out[i], out[j]] = [out[j] as T, out[i] as T]
    }
    return out
  }
}

export class Canvas {
  readonly width: number
  readonly height: number
  readonly dice: Dice
  readonly kinds: Kinds
  /** North Edges, one row more than the Combat map has, and west Edges, one more to a row than it has Tiles. */
  readonly north: (EdgeName | null)[]
  readonly west: (EdgeName | null)[]
  readonly ground: string[]
  readonly use: Uint8Array
  readonly start: Uint8Array
  readonly areas: string[]
  readonly filled: Uint8Array
  /** Tiles kept clear of Tile objects, e.g. both sides of a Door. */
  readonly clear: Uint8Array
  /** The Tiles on which cars drive and stand, e.g. a carriageway, a drive, or a yard. */
  readonly driven: Uint8Array
  /** The number of the building a Tile belongs to, from 1. */
  readonly building: Int32Array
  readonly objects: PlacedObject[] = []
  readonly roofs: Roof[] = []
  /** The Edges left open on purpose, e.g. the gap of a gate. */
  readonly openings = new Set<string>()
  /** The Edges of what stands alone on purpose, e.g. a concrete divider on a road. */
  readonly alone = new Set<string>()
  readonly enclosed: { readonly rect: Rect; readonly name: string }[] = []
  /** The walls around several places, e.g. that of a town. */
  readonly ringWalls: Rect[] = []
  buildings = 0
  /** How high the rooms of a building are under its roof, in Voxels, by its number, where its plan tells. */
  readonly ceilings = new Map<number, number>()
  /** What did not fit where a place wanted it, by kind. */
  readonly misses = new Map<string, number>()
  /** What is wrong with what a plan says, found while it is drawn. */
  readonly problems: string[] = []
  /** The Tiles under a roof that stands over open ground, e.g. over the walk before a row of rooms. */
  readonly canopy: Uint8Array
  /** What is done once every line and every building stands, the lower ranks first. */
  private readonly waiting: { readonly rank: number; readonly run: () => void }[] = []
  /** Whether lines and buildings are still drawn, so that a Tile object has to wait. */
  isDrawing = true
  private readonly mark: Int32Array
  private stamp = 0

  constructor(width: number, height: number, seed: number, kinds: Kinds, ground = 'grass') {
    const tiles = width * height
    this.width = width
    this.height = height
    this.dice = new Dice(seed)
    this.kinds = kinds
    this.north = Array.from({ length: (height + 1) * width }, () => null)
    this.west = Array.from({ length: height * (width + 1) }, () => null)
    this.ground = Array.from({ length: tiles }, () => ground)
    this.areas = Array.from({ length: tiles }, () => '.')
    this.use = new Uint8Array(tiles)
    this.start = new Uint8Array(tiles)
    this.filled = new Uint8Array(tiles)
    this.clear = new Uint8Array(tiles)
    this.driven = new Uint8Array(tiles)
    this.canopy = new Uint8Array(tiles)
    this.building = new Int32Array(tiles)
    this.mark = new Int32Array(tiles)
  }

  has(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.width && y < this.height
  }
  at(x: number, y: number): number {
    return y * this.width + x
  }
  /** Has something done once every line and every building stands. */
  later(rank: number, run: () => void): void {
    this.waiting.push({ rank, run })
  }
  /** Does all that waits, rank by rank; what is put in line meanwhile comes in its turn. */
  finish(): void {
    this.isDrawing = false
    while (this.waiting.length > 0) {
      const least = Math.min(...this.waiting.map(({ rank }) => rank))
      const [next] = this.waiting.splice(
        this.waiting.findIndex(({ rank }) => rank === least),
        1,
      )
      next?.run()
    }
  }
  beside(x: number, y: number, side: Side): readonly [number, number] {
    return [x + DX[side], y + DY[side]]
  }

  /** The name of the Edge on a side of a Tile. */
  key(x: number, y: number, side: Side): string {
    return side === NORTH
      ? `n${x},${y}`
      : side === SOUTH
        ? `n${x},${y + 1}`
        : side === WEST
          ? `w${x},${y}`
          : `w${x + 1},${y}`
  }
  edge(x: number, y: number, side: Side): EdgeName | null {
    if (side === NORTH || side === SOUTH) {
      return this.north[(side === NORTH ? y : y + 1) * this.width + x] ?? null
    }
    return this.west[y * (this.width + 1) + (side === WEST ? x : x + 1)] ?? null
  }
  setEdge(x: number, y: number, side: Side, piece: EdgeName | null): void {
    if (side === NORTH || side === SOUTH) {
      this.north[(side === NORTH ? y : y + 1) * this.width + x] = piece
    } else {
      this.west[y * (this.width + 1) + (side === WEST ? x : x + 1)] = piece
    }
  }
  /**
   * Stands an Edge piece on an Edge that holds none and is not left open on purpose: a shared line is drawn once. On
   * the rim it stands only for `atRim`, e.g. for the outer Wall of a building that the Combat map cuts off.
   */
  line(x: number, y: number, side: Side, piece: EdgeName, atRim = false): void {
    const [bx, by] = this.beside(x, y, side)
    if ((atRim || this.has(bx, by)) && this.edge(x, y, side) === null && !this.openings.has(this.key(x, y, side))) {
      this.setEdge(x, y, side, piece)
    }
  }
  /** Opens an Edge, or stands a gate on it, and keeps the way through clear. */
  open(x: number, y: number, side: Side, gate: EdgeName | null): void {
    this.setEdge(x, y, side, gate)
    this.openings.add(this.key(x, y, side))
    this.clear[this.at(x, y)] = 1
    const [bx, by] = this.beside(x, y, side)
    if (this.has(bx, by)) {
      this.clear[this.at(bx, by)] = 1
    }
  }

  /** Takes a rectangle for a place, or throws where some of it is taken or it leaves a blind alley beside another. */
  claim(rect: Rect, name: string, isEnclosed: boolean): void {
    for (let y = rect.y; y < rect.y + rect.h; y += 1) {
      for (let x = rect.x; x < rect.x + rect.w; x += 1) {
        const index = this.has(x, y) ? this.at(x, y) : -1
        if (index < 0 || this.use[index] !== FREE || this.start[index] === 1) {
          throw new Error(`${name}: the Tile ${x}, ${y} is taken, or belongs to a Starting area or no Tile`)
        }
        this.use[index] = PLACE
      }
    }
    if (!isEnclosed) {
      return
    }
    for (const other of this.enclosed) {
      const o = other.rect
      const gapX = Math.max(o.x - rect.x - rect.w, rect.x - o.x - o.w)
      const gapY = Math.max(o.y - rect.y - rect.h, rect.y - o.y - o.h)
      const narrow = (gap: number, across: number) => gap > 0 && gap < LEAST_GAP && across < 0
      if (narrow(gapX, gapY) || narrow(gapY, gapX)) {
        throw new Error(`${name} and ${other.name} leave an alley of ${Math.max(gapX, gapY)} Tiles between them`)
      }
    }
    for (const ring of this.ringWalls) {
      // How far each side of the place lies from the wall, on whichever side of the wall it is.
      const gaps = [
        [rect.x - ring.x, ring.x - rect.x - rect.w],
        [rect.y - ring.y, ring.y - rect.y - rect.h],
        [ring.x + ring.w - rect.x - rect.w, rect.x - ring.x - ring.w],
        [ring.y + ring.h - rect.y - rect.h, rect.y - ring.y - ring.h],
      ].flat()
      const isNear =
        rect.x < ring.x + ring.w + LEAST_GAP &&
        ring.x < rect.x + rect.w + LEAST_GAP &&
        rect.y < ring.y + ring.h + LEAST_GAP &&
        ring.y < rect.y + rect.h + LEAST_GAP
      if (isNear && gaps.some((gap) => gap > 0 && gap < LEAST_GAP)) {
        throw new Error(`${name} leaves an alley of less than ${LEAST_GAP} Tiles along the town wall`)
      }
    }
    this.enclosed.push({ rect, name })
  }

  /** The Tile that a step over one side of a Tile leads to, or -1 where nobody steps there. */
  passes(x: number, y: number, side: Side): number {
    const [bx, by] = this.beside(x, y, side)
    if (!this.has(bx, by)) {
      return -1
    }
    const piece = this.edge(x, y, side)
    return piece !== null && this.kinds.blocks(piece.kind) ? -1 : this.at(bx, by)
  }

  /** Every open Tile reached from a Tile, other than those of `without`; their number, with `mark` set to `stamp`. */
  private reach(from: number, without: ReadonlySet<number>): number {
    this.stamp += 1
    const queue = [from]
    this.mark[from] = this.stamp
    for (const index of queue) {
      const x = index % this.width
      const y = Math.floor(index / this.width)
      for (const side of SIDES) {
        const next = this.passes(x, y, side)
        if (next >= 0 && this.mark[next] !== this.stamp && this.filled[next] === 0 && !without.has(next)) {
          this.mark[next] = this.stamp
          queue.push(next)
        }
      }
    }
    return queue.length
  }

  /** Whether the open Tiles around some Tiles still reach one another within a few Tiles once those are filled. */
  private staysJoined(tiles: ReadonlySet<number>): boolean {
    const ring = new Set<number>()
    for (const index of tiles) {
      for (const side of SIDES) {
        const next = this.passes(index % this.width, Math.floor(index / this.width), side)
        if (next >= 0 && !tiles.has(next) && this.filled[next] === 0) {
          ring.add(next)
        }
      }
    }
    if (ring.size <= 1) {
      return true
    }
    const xs = [...tiles].map((t) => t % this.width)
    const ys = [...tiles].map((t) => Math.floor(t / this.width))
    const pad = 12
    const [x0, x1] = [Math.min(...xs) - pad, Math.max(...xs) + pad]
    const [y0, y1] = [Math.min(...ys) - pad, Math.max(...ys) + pad]
    this.stamp += 1
    const [first] = ring
    const queue = [first as number]
    this.mark[first as number] = this.stamp
    let found = 1
    for (const index of queue) {
      const x = index % this.width
      const y = Math.floor(index / this.width)
      for (const side of SIDES) {
        const next = this.passes(x, y, side)
        if (next < 0 || this.mark[next] === this.stamp || this.filled[next] === 1 || tiles.has(next)) {
          continue
        }
        const nx = next % this.width
        const ny = Math.floor(next / this.width)
        if (nx < x0 || nx > x1 || ny < y0 || ny > y1) {
          continue
        }
        this.mark[next] = this.stamp
        queue.push(next)
        found += ring.has(next) ? 1 : 0
      }
      if (found === ring.size) {
        return true
      }
    }
    return false
  }

  /** Stands a Tile object where it fits: on free Tiles that no Edge piece cuts, and never closing a way. */
  put(
    kind: string,
    x: number,
    y: number,
    turns: number,
    variant: string | null,
    allowed: (index: number) => boolean = () => true,
  ): boolean {
    const [w0, h0] = this.kinds.size(kind)
    const [w, h] = turns % 2 === 1 ? [h0, w0] : [w0, h0]
    const tiles = new Set<number>()
    for (let yy = y; yy < y + h; yy += 1) {
      for (let xx = x; xx < x + w; xx += 1) {
        const index = this.has(xx, yy) ? this.at(xx, yy) : -1
        if (
          index < 0 ||
          this.filled[index] === 1 ||
          this.clear[index] === 1 ||
          this.start[index] === 1 ||
          !allowed(index) ||
          (yy > y && this.edge(xx, yy, NORTH) !== null) ||
          (xx > x && this.edge(xx, yy, WEST) !== null)
        ) {
          return false
        }
        tiles.add(index)
      }
    }
    if (!this.staysJoined(tiles)) {
      return false
    }
    for (const index of tiles) {
      this.filled[index] = 1
    }
    this.objects.push({ kind, x, y, turns, variant })
    return true
  }
  /** The open Tiles that the first open Tile does not reach. */
  cutOff(): number[] {
    this.reach(this.filled.indexOf(0), new Set())
    return [...this.filled.keys()].filter((index) => this.filled[index] === 0 && this.mark[index] !== this.stamp)
  }
}

/**
 * A rectangle seen from its front: `u` runs along the front from 0 at the left as one looks from behind it to the
 * front, `v` from 0 at the back to `d` − 1 at the front, and everything is drawn as if the front faced south.
 */
export class Frame {
  readonly canvas: Canvas
  readonly rect: Rect
  /** The quarter turns, clockwise, from facing south to facing the way it does. */
  readonly rot: number
  readonly w: number
  readonly d: number

  constructor(canvas: Canvas, rect: Rect, front: Side) {
    this.canvas = canvas
    this.rect = rect
    this.rot = (front + 2) % 4
    const upright = this.rot % 2 === 0
    this.w = upright ? rect.w : rect.h
    this.d = upright ? rect.h : rect.w
  }

  tile(u: number, v: number): readonly [number, number] {
    const { x, y } = this.rect
    switch (this.rot) {
      case 0:
        return [x + u, y + v]
      case 1:
        return [x + this.d - 1 - v, y + u]
      case 2:
        return [x + this.w - 1 - u, y + this.d - 1 - v]
      default:
        return [x + v, y + this.w - 1 - u]
    }
  }
  side(side: Side): Side {
    return ((side + this.rot) % 4) as Side
  }
  index(u: number, v: number): number {
    const [x, y] = this.tile(u, v)
    return this.canvas.at(x, y)
  }
  isIn(u: number, v: number): boolean {
    return u >= 0 && v >= 0 && u < this.w && v < this.d
  }

  paint(u: number, v: number, w: number, d: number, material: string): void {
    for (let b = v; b < v + d; b += 1) {
      for (let a = u; a < u + w; a += 1) {
        if (this.isIn(a, b)) {
          this.canvas.ground[this.index(a, b)] = material
        }
      }
    }
  }
  /** Ground on which cars drive and stand. */
  drive(u: number, v: number, w: number, d: number): void {
    for (let b = v; b < v + d; b += 1) {
      for (let a = u; a < u + w; a += 1) {
        if (this.isIn(a, b)) {
          this.canvas.driven[this.index(a, b)] = 1
        }
      }
    }
  }
  line(u: number, v: number, side: Side, piece: EdgeName): void {
    this.canvas.line(...this.tile(u, v), this.side(side), piece)
  }
  open(u: number, v: number, side: Side, gate: EdgeName | null = null): void {
    this.canvas.open(...this.tile(u, v), this.side(side), gate)
  }
  /** Keeps a rectangle clear of Tile objects, e.g. a path. */
  keep(u: number, v: number, w: number, d: number): void {
    for (let b = v; b < v + d; b += 1) {
      for (let a = u; a < u + w; a += 1) {
        if (this.isIn(a, b)) {
          this.canvas.clear[this.index(a, b)] = 1
        }
      }
    }
  }
  /** The Tiles of one side of the rectangle, in order. */
  along(side: Side): (readonly [number, number])[] {
    const across = side === NORTH || side === SOUTH
    return Array.from({ length: across ? this.w : this.d }, (_, k) =>
      across ? [k, side === NORTH ? 0 : this.d - 1] : [side === WEST ? 0 : this.w - 1, k],
    )
  }
  /** Stands one kind of Edge piece all along some sides. */
  enclose(piece: EdgeName, sides: readonly Side[] = SIDES): void {
    for (const side of sides) {
      for (const [u, v] of this.along(side)) {
        this.line(u, v, side, piece)
      }
    }
  }
  /** Opens `count` Edges of a side from the `from`th on, or stands gates there. */
  gate(side: Side, from: number, count: number, gate: EdgeName | null = null): void {
    for (const [u, v] of this.along(side).slice(from, from + count)) {
      this.open(u, v, side, gate)
    }
  }
  /**
   * Stands a Tile object with its corner nearest the back and the left at `u`, `v`. At `turns` 0 its back is to the
   * back of the rectangle, at 1 to the right, at 2 to the front, and at 3 to the left.
   */
  put(kind: string, u: number, v: number, turns = 0, variant: string | null = null): boolean {
    const { canvas } = this
    const [w0, d0] = canvas.kinds.size(kind)
    const [w, d] = turns % 2 === 1 ? [d0, w0] : [w0, d0]
    const [ax, ay] = this.tile(u, v)
    const [bx, by] = this.tile(u + w - 1, v + d - 1)
    canvas.kinds.check(kind, variant)
    const stands =
      this.isIn(u, v) &&
      this.isIn(u + w - 1, v + d - 1) &&
      canvas.put(kind, Math.min(ax, bx), Math.min(ay, by), (turns + this.rot) % 4, variant)
    if (!stands) {
      canvas.misses.set(kind, (canvas.misses.get(kind) ?? 0) + 1)
    }
    return stands
  }
  /** A part of the rectangle, facing the same way. */
  part(u: number, v: number, w: number, d: number): Frame {
    const [ax, ay] = this.tile(u, v)
    const [bx, by] = this.tile(u + w - 1, v + d - 1)
    return new Frame(
      this.canvas,
      { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(ax - bx) + 1, h: Math.abs(ay - by) + 1 },
      this.side(SOUTH),
    )
  }
}
