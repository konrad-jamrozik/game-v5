/**
 * What the plan of one place is drawn with, piece by piece: its ground, its lines and their gates, its buildings room
 * by room, its Tile objects, and the Starting areas. All of it is measured in the Tiles of the Draft, `u` toward its
 * right and `v` toward its front, so that a place that comes again, e.g. a cell block or a house, is written once and
 * then turned whichever way it faces.
 *
 * A name is that of a kind of Piece, with a variant after a slash where it has one, e.g. `wall/concrete`.
 *
 * Lines and buildings are drawn at once. A Tile object waits until all of them stand, so that none blocks a Door that
 * is drawn after it: first what the plan puts at a Tile, then what furnishes the rooms, then what is scattered, and at
 * last the Starting areas, which take only the Tiles that are still open.
 */
import {
  BUILDING,
  EAST,
  FREE,
  Frame,
  NORTH,
  PLACE,
  SIDES,
  SOUTH,
  WEST,
  type Canvas,
  type Dice,
  type EdgeName,
  type Side,
} from './canvas.ts'
import { layRoofs } from './buildings.ts'

/** `u`, `v`, width, and depth, in Tiles. */
export type Box = readonly [u: number, v: number, w: number, d: number]
/** A corner of the Tiles: the one at the left and the back of the Tile `u`, `v`. */
export type Corner = readonly [u: number, v: number]

/** The order in which what waits is done. */
const PLACED = 0
const FURNISHED = 1
const SCATTERED = 2
const AREAS = 3

/** What stands in a room. It is given the room with its front to the side from which it is entered. */
export type Furnish = (room: Draft) => void

export interface RoomPlan {
  /** Its Tiles: a box, or several that make one room together, of which the first is furnished. */
  readonly box: Box | readonly Box[]
  readonly use?: Furnish
  readonly floor?: string
  /** The side from which it is seen as entered; without it the side of the first of its Doors. */
  readonly front?: Side
  /** The kind of its windows; null for none, and without it that of the building. */
  readonly windows?: string | null
}

/**
 * Another room by its name, or a side of the building: `N`, `E`, `S`, or `W`. Where two rooms share lines on several
 * sides, e.g. a hall and the corridor around it, a side after a slash says which of them, e.g. `corridor/N`.
 */
type Beyond = string

/**
 * A Door from a room to another or to the outside. The number says where along the line they share it stands, from its
 * left or back end; a negative one counts from the other end; several stand there side by side; without one it stands
 * in the middle. The kind is `door` where none is named.
 */
export type DoorPlan = readonly [room: string, beyond: Beyond, at?: number | readonly number[] | null, kind?: string]

export interface BuildingPlan {
  /** The variant of the Walls outside and, where it differs, inside; null for the standard one. */
  readonly walls: string | null
  readonly inner?: string | null
  readonly floor: string
  readonly roof: { readonly shape: 'flat' | 'gable'; readonly material: string }
  /** The kind of the windows, e.g. `wall_with_window`; null for none. */
  readonly windows?: string | null
  /** Whether all its Walls are High walls, as those of a hall are, with the Doors, roller doors, and windows of such. */
  readonly tall?: boolean
  readonly rooms: Readonly<Record<string, RoomPlan>>
  readonly doors: readonly DoorPlan[]
  /** Where another kind of Edge piece than a Wall stands: all along a line, or from one place of it up to another. */
  readonly faces?: readonly (readonly [
    room: string,
    beyond: Beyond,
    kind: string,
    range?: readonly [from: number, to: number],
  ])[]
}

const SIDE_NAMES: Readonly<Record<string, Side>> = { N: NORTH, E: EAST, S: SOUTH, W: WEST }

/** What stands in a building of High walls in place of each kind that is made for a Wall. */
const HIGH_KINDS: Readonly<Record<string, string>> = {
  wall: 'high_wall',
  wall_with_window: 'high_wall_with_windows',
  wall_with_large_window: 'high_wall_with_windows',
  wall_with_high_window: 'high_wall_with_windows',
  wall_with_slit: 'high_wall_with_slit',
  wall_with_banner: 'high_wall_with_banner',
  shopfront: 'high_shopfront',
  door: 'high_door',
  doorway: 'high_doorway',
  glass_door: 'high_glass_door',
  roller_door: 'high_roller_door',
}

/** An Edge as a Tile of the Draft and one of its sides. */
interface EdgeAt {
  readonly u: number
  readonly v: number
  readonly side: Side
}

const opposite = (side: Side): Side => ((side + 2) % 4) as Side

/** The kind and the variant that a name stands for. */
export function pieceNamed(name: string): EdgeName {
  const [kind = '', variant] = name.split('/')
  return { kind, variant }
}

/** Walls whose windows are over the heads of people, so that lockers and shelves stand under them. */
const HIGH_WINDOWS: ReadonlySet<string> = new Set(['wall_with_high_window', 'high_wall_with_windows'])

/** Where the windows of a stretch of outer Wall go: every other Edge, the same from both ends, and none at an end. */
function windowPlaces(length: number): number[] {
  const half = Math.ceil(length / 2)
  const near = Array.from({ length: half }, (_, k) => k).filter((k) => k % 2 === 1)
  return [...new Set([...near, ...near.map((k) => length - 1 - k)])].filter((k) => k > 0 && k < length - 1)
}

export class Draft {
  readonly frame: Frame
  readonly canvas: Canvas
  readonly w: number
  readonly d: number
  /** The Tiles on which Tile objects may stand, where not all do, e.g. those of a room. */
  private readonly own: ReadonlySet<number> | null

  constructor(frame: Frame, own: ReadonlySet<number> | null = null) {
    this.frame = frame
    this.canvas = frame.canvas
    this.w = frame.w
    this.d = frame.d
    this.own = own
  }

  get dice(): Dice {
    return this.canvas.dice
  }

  /** A part of it, turned so that the side that `front` names is its front. */
  part([u, v, w, d]: Box, front: Side = SOUTH): Draft {
    const { rect } = this.frame.part(u, v, w, d)
    return new Draft(new Frame(this.canvas, rect, this.frame.side(front)), this.own)
  }

  private each([u, v, w, d]: Box, act: (index: number, u: number, v: number) => void): void {
    for (let b = v; b < v + d; b += 1) {
      for (let a = u; a < u + w; a += 1) {
        const [x, y] = this.frame.tile(a, b)
        if (this.canvas.has(x, y)) {
          act(this.canvas.at(x, y), a, b)
        }
      }
    }
  }

  // The ground

  paint(box: Box, material: string): void {
    this.canvas.kinds.checkMaterial(material, 'ground')
    this.each(box, (index) => {
      this.canvas.ground[index] = material
      if (this.canvas.use[index] === FREE) {
        this.canvas.use[index] = PLACE
      }
    })
  }
  /** Ground on which cars drive and stand, e.g. a yard. */
  pave(box: Box, material: string): void {
    this.paint(box, material)
    this.each(box, (index) => {
      this.canvas.driven[index] = 1
    })
  }
  /** The ground with a line along the way from the left to the right of the Draft, or along its other way. */
  private lined(isAcross: boolean, what: 'line' | 'bars'): string {
    return `asphalt_${what}_${isAcross === (this.frame.rot % 2 === 0) ? 'we' : 'ns'}`
  }
  /**
   * A road of an odd number of Tiles across, with a broken line along its middle: from the left to the right of the
   * Draft for `across`, from the back to the front for `along`, or from one place of that way to another.
   */
  road(way: 'across' | 'along', at: number, wide = 5, from = 0, to = way === 'across' ? this.w : this.d): void {
    const isAcross = way === 'across'
    this.pave(isAcross ? [from, at, to - from, wide] : [at, from, wide, to - from], 'asphalt')
    const middle = at + Math.floor(wide / 2)
    for (let k = from + 1; k + 2 <= to; k += 4) {
      this.pave(isAcross ? [k, middle, 2, 1] : [middle, k, 1, 2], this.lined(isAcross, 'line'))
    }
  }
  /** A crossing for walkers over a road that runs that way: white bars side by side, each along the road. */
  crossing(way: 'across' | 'along', box: Box): void {
    this.pave(box, this.lined(way === 'across', 'bars'))
  }
  /**
   * Bays for cars, side by side in a row, each 2 Tiles wide and 5 deep between two lines. The row runs as `way` says
   * from `u`, `v`, and `cars` tells of each bay which way the nose of the car in it points, or null for none.
   */
  bays(way: 'across' | 'along', u: number, v: number, cars: readonly (number | null)[]): void {
    const isAcross = way === 'across'
    const wide = cars.length * 3 + 1
    this.pave(isAcross ? [u, v, wide, 5] : [u, v, 5, wide], 'asphalt')
    for (let k = 0; k <= cars.length; k += 1) {
      this.pave(isAcross ? [u + 3 * k, v, 1, 5] : [u, v + 3 * k, 5, 1], this.lined(!isAcross, 'line'))
      const nose = cars[k] ?? null
      if (nose !== null) {
        this.car(isAcross ? u + 3 * k + 1 : u, isAcross ? v : v + 3 * k + 1, nose)
      }
    }
  }
  /** Ground that is laid for no place, so that what grows wild stands on it. */
  wild(box: Box, material: string): void {
    this.canvas.kinds.checkMaterial(material, 'ground')
    this.each(box, (index) => {
      this.canvas.ground[index] = material
      this.canvas.use[index] = FREE
    })
  }
  /** Every Tile whose middle lies within half of `wide` of a way that bends at some points; cars drive on it. */
  track(points: readonly Corner[], wide: number, material: string, isDriven = true): void {
    this.canvas.kinds.checkMaterial(material, 'ground')
    const near = (u: number, v: number) =>
      points.slice(1).some(([bu, bv], k) => {
        const [au, av] = points[k] ?? [bu, bv]
        const [du, dv] = [bu - au, bv - av]
        const length = du * du + dv * dv
        const share = length === 0 ? 0 : Math.min(1, Math.max(0, ((u - au) * du + (v - av) * dv) / length))
        return Math.hypot(u - au - share * du, v - av - share * dv) <= wide / 2
      })
    this.each([0, 0, this.w, this.d], (index, u, v) => {
      if (near(u + 0.5, v + 0.5) && this.canvas.use[index] !== BUILDING) {
        this.canvas.ground[index] = material
        this.canvas.driven[index] ||= isDriven ? 1 : 0
        if (this.canvas.use[index] === FREE) {
          this.canvas.use[index] = PLACE
        }
      }
    })
  }
  /** A patch of ground with an uneven rim around a point, e.g. where the grass is worn; what grows wild stays on it. */
  patch(u: number, v: number, ru: number, rv: number, material: string, over: readonly string[] | null = null): void {
    this.canvas.kinds.checkMaterial(material, 'ground')
    const { dice } = this
    const waves = [2, 3, 5].map((times) => ({ times, much: 0.05 + dice.next() * 0.12, shift: dice.next() * 7 }))
    const reach = Math.ceil(Math.max(ru, rv) * 1.5)
    this.each([Math.floor(u) - reach, Math.floor(v) - reach, 2 * reach + 1, 2 * reach + 1], (index, a, b) => {
      const [du, dv] = [(a + 0.5 - u) / ru, (b + 0.5 - v) / rv]
      const angle = Math.atan2(dv, du)
      const rim = 1 + waves.reduce((sum, { times, much, shift }) => sum + much * Math.sin(times * angle + shift), 0)
      if (Math.hypot(du, dv) <= rim && (over === null || over.includes(this.canvas.ground[index] ?? ''))) {
        this.canvas.ground[index] = material
      }
    })
  }
  /** Keeps Tiles clear of Tile objects, e.g. a way through a yard. */
  keep(...boxes: readonly Box[]): void {
    for (const box of boxes) {
      this.each(box, (index) => {
        this.canvas.clear[index] = 1
      })
    }
  }

  // Lines

  /** The Edges along a straight way from one corner of the Tiles to another. */
  private edges([a, b]: Corner, [c, e]: Corner): EdgeAt[] {
    const isAcross = b === e
    if (!isAcross && a !== c) {
      throw new Error(`The way from ${a}, ${b} to ${c}, ${e} is not straight`)
    }
    const [first, last] = isAcross ? [Math.min(a, c), Math.max(a, c)] : [Math.min(b, e), Math.max(b, e)]
    return Array.from({ length: last - first }, (_, k) => {
      const [u, v] = isAcross ? [first + k, b] : [a, first + k]
      if (this.canvas.has(...this.frame.tile(u, v))) {
        return { u, v, side: isAcross ? NORTH : WEST }
      }
      return isAcross ? { u, v: v - 1, side: SOUTH } : { u: u - 1, v, side: EAST }
    })
  }
  private stand({ u, v, side }: EdgeAt, piece: EdgeName): void {
    this.canvas.line(...this.frame.tile(u, v), this.frame.side(side), piece, true)
  }
  private openAt({ u, v, side }: EdgeAt, piece: EdgeName | null): void {
    this.canvas.open(...this.frame.tile(u, v), this.frame.side(side), piece)
  }
  /** Stands one kind of Edge piece all along a way that bends at some corners of the Tiles. */
  run(name: string, ...corners: readonly Corner[]): void {
    const piece = pieceNamed(name)
    corners.slice(1).forEach((to, k) => {
      for (const edge of this.edges(corners[k] ?? to, to)) {
        this.stand(edge, piece)
      }
    })
  }
  /** Closes a box with one kind of Edge piece. */
  ring(name: string, [u, v, w, d]: Box): void {
    this.run(name, [u, v], [u + w, v], [u + w, v + d], [u, v + d], [u, v])
  }
  /** Opens a line from one corner to another: a gap where `name` is null, or a gate on each Edge. */
  gate(from: Corner, to: Corner, name: string | null = null): void {
    for (const edge of this.edges(from, to)) {
      this.openAt(edge, name === null ? null : pieceNamed(name))
    }
  }

  // Tile objects

  /**
   * Whether a Tile object stands with its corner at the left and the back at `u`, `v`. At `turns` 0 its back is to the
   * back of the Draft, at 1 to the right, at 2 to the front, and at 3 to the left.
   */
  private stands(name: string, u: number, v: number, turns: number): boolean {
    const { canvas, frame, own } = this
    const { kind, variant } = pieceNamed(name)
    canvas.kinds.check(kind, variant)
    const [w0, d0] = canvas.kinds.size(kind)
    const [w, d] = turns % 2 === 1 ? [d0, w0] : [w0, d0]
    const [ax, ay] = frame.tile(u, v)
    const [bx, by] = frame.tile(u + w - 1, v + d - 1)
    return canvas.put(
      kind,
      Math.min(ax, bx),
      Math.min(ay, by),
      (turns + frame.rot) % 4,
      variant ?? null,
      own === null ? undefined : (index) => own.has(index),
    )
  }
  /** Puts a Tile object where it must stand: no room for it is a mistake in the plan. */
  put(name: string, u: number, v: number, turns = 0): void {
    if (this.canvas.isDrawing) {
      this.canvas.later(PLACED, () => this.put(name, u, v, turns))
    } else if (!this.stands(name, u, v, turns)) {
      const [x, y] = this.frame.tile(u, v)
      this.canvas.problems.push(`No room for ${name} at ${x}, ${y}`)
    }
  }
  /** Puts a Tile object where there is room for it, and says whether there was. */
  fit(name: string, u: number, v: number, turns = 0): boolean {
    if (this.canvas.isDrawing) {
      this.canvas.later(PLACED, () => this.fit(name, u, v, turns))
      return true
    }
    return this.stands(name, u, v, turns)
  }
  /** Puts the same Tile object again and again, each a step from the last. */
  row(name: string, u: number, v: number, count: number, step: Corner, turns = 0): void {
    for (let k = 0; k < count; k += 1) {
      this.put(name, u + k * step[0], v + k * step[1], turns)
    }
  }
  /** Puts a car of one of the usual kinds and colours: at `turns` 0 its nose points right, at 1 to the front. */
  car(u: number, v: number, turns = 0): void {
    const { dice } = this
    const kind = dice.pick(['sedan', 'hatchback', 'pickup', 'sedan', 'hatchback'])
    this.put(`${kind}/${dice.pick(['navy', 'white', 'mustard', 'green', 'silver', 'coal', 'blue'])}`, u, v, turns)
  }
  /** What grows or lies here and there: about `share` of the Tiles of wild ground in a box take one of `names` each. */
  scatter(box: Box, names: readonly string[], share: number, on: readonly string[] | null = null): void {
    const { canvas, dice } = this
    canvas.later(SCATTERED, () => {
      const tiles: Corner[] = []
      this.each(box, (index, u, v) => {
        const isOn = on === null || on.includes(canvas.ground[index] ?? '')
        if (canvas.use[index] === FREE && canvas.start[index] === 0 && isOn) {
          tiles.push([u, v])
        }
      })
      const wild = new Set(tiles.map(([u, v]) => this.frame.index(u, v)))
      const free = new Draft(this.frame, wild)
      for (const [u, v] of dice.shuffle(tiles)) {
        if (dice.chance(share)) {
          free.fit(dice.pick(names), u, v, dice.int(0, 3))
        }
      }
    })
  }

  // Along the walls of a room

  /** How far a side of it runs. */
  private length(side: Side): number {
    return side === NORTH || side === SOUTH ? this.w : this.d
  }
  /** The Tile `at` along a side, and `off` Tiles away from it. */
  private along(side: Side, at: number, off = 0): Corner {
    switch (side) {
      case NORTH:
        return [at, off]
      case SOUTH:
        return [at, this.d - 1 - off]
      case WEST:
        return [off, at]
      default:
        return [this.w - 1 - off, at]
    }
  }
  /** Stands a Tile object with its back to a side, `at` along it, where there is room for it. */
  against(side: Side, name: string, at: number, off = 0): boolean {
    const [w0, d0] = this.canvas.kinds.size(pieceNamed(name).kind)
    const from = at < 0 ? this.length(side) - w0 + 1 + at : at
    const [au, av] = this.along(side, from, off)
    const [bu, bv] = this.along(side, from + w0 - 1, off + d0 - 1)
    return this.fit(name, Math.min(au, bu), Math.min(av, bv), side)
  }
  /** Whether a window that a person looks out of is on some Edge of a side, from one place along it up to another. */
  private hasWindow(side: Side, from: number, count: number): boolean {
    return Array.from({ length: count }, (_, k) => {
      const [u, v] = this.along(side, from + k)
      const piece = this.canvas.edge(...this.frame.tile(u, v), this.frame.side(side))
      return piece !== null && /window|shopfront|glass|bars/.test(piece.kind) && !HIGH_WINDOWS.has(piece.kind)
    }).some(Boolean)
  }
  /**
   * Stands Tile objects side by side along a side, each at the next place where there is room for it, and none so high
   * that it would stand before a window.
   */
  lineUp(side: Side, names: readonly string[], from = 0, gap = 0): void {
    const length = this.length(side)
    let at = from
    for (const name of names) {
      const { kind } = pieceNamed(name)
      const [w0] = this.canvas.kinds.size(kind)
      const isTall = this.canvas.kinds.tall(kind) > 24
      for (let k = at; k + w0 <= length; k += 1) {
        if (!(isTall && this.hasWindow(side, k, w0)) && this.against(side, name, k)) {
          at = k + w0 + gap
          break
        }
      }
    }
  }

  // Buildings

  /** Draws a building: its rooms, the Walls around and between them, its Doors and windows, and its roofs. */
  building(plan: BuildingPlan): void {
    const { canvas, frame } = this
    canvas.buildings += 1
    const number = canvas.buildings
    canvas.ceilings.set(number, canvas.kinds.tall(plan.tall === true ? 'high_wall' : 'wall'))
    canvas.kinds.checkMaterial(plan.roof.material, 'roof')
    const rooms = new Map<string, string>()
    const tiles: Corner[] = []
    for (const [name, room] of Object.entries(plan.rooms)) {
      for (const box of boxesOf(room)) {
        this.each(box, (index, u, v) => {
          if (canvas.use[index] === BUILDING) {
            throw new Error(`The room ${name} takes the Tile ${frame.tile(u, v).join(', ')} of another`)
          }
          canvas.use[index] = BUILDING
          canvas.building[index] = number
          canvas.ground[index] = room.floor ?? plan.floor
          rooms.set(`${u},${v}`, name)
          tiles.push([u, v])
        })
      }
      canvas.kinds.checkMaterial(room.floor ?? plan.floor, 'ground')
    }
    tiles.sort((a, b) => a[1] - b[1] || a[0] - b[0])
    // The lines: between two rooms by both names, and those to the outside by the name of the room and the side.
    const lines = new Map<string, EdgeAt[]>()
    const note = (key: string, edge: EdgeAt) => lines.set(key, [...(lines.get(key) ?? []), edge])
    for (const [u, v] of tiles) {
      const here = rooms.get(`${u},${v}`) ?? ''
      for (const side of SIDES) {
        const there = rooms.get([u + [0, 1, 0, -1][side]!, v + [-1, 0, 1, 0][side]!].join(','))
        if (there === undefined) {
          note(`${here}|${'NESW'[side]}`, { u, v, side })
        } else if (there !== here) {
          note(`${here}|${there}`, { u, v, side })
        }
      }
    }
    const lineOf = (room: string, beyond: string): EdgeAt[] => {
      const [next = '', side] = beyond.split('/')
      const all = lines.get(`${room}|${next}`)
      const line = side === undefined ? all : all?.filter((edge) => edge.side === SIDE_NAMES[side])
      if (line === undefined || line.length === 0) {
        throw new Error(`The room ${room} has no line to ${beyond}`)
      }
      return line
    }
    const dressed = (name: string, look: string | null): EdgeName => {
      const { kind: usual, variant } = pieceNamed(name)
      const kind = plan.tall === true ? (HIGH_KINDS[usual] ?? usual) : usual
      const has = look !== null && canvas.kinds.variants(kind).includes(look)
      return { kind, variant: variant ?? (has ? look : undefined) }
    }
    const inner = plan.inner === undefined ? plan.walls : plan.inner
    const lookBeyond = (beyond: string) => (beyond in SIDE_NAMES ? plan.walls : inner)
    const fronts = new Map<string, Side>()
    for (const [room, beyond, at, kind = 'door'] of plan.doors) {
      const line = lineOf(room, beyond)
      const places =
        at === undefined || at === null ? [Math.floor((line.length - 1) / 2)] : typeof at === 'number' ? [at] : at
      for (const place of places) {
        const edge = line.at(place)
        if (edge === undefined) {
          throw new Error(`The line from ${room} to ${beyond} has no place ${place}, only ${line.length}`)
        }
        this.openAt(edge, dressed(kind, lookBeyond(beyond)))
        for (const [name, side] of [
          [room, edge.side],
          [beyond.split('/')[0] ?? '', opposite(edge.side)],
        ] as const) {
          if (!fronts.has(name)) {
            fronts.set(name, side)
          }
        }
      }
    }
    for (const [room, beyond, kind, range] of plan.faces ?? []) {
      const line = lineOf(room, beyond)
      for (const edge of line.slice(range?.[0] ?? 0, range?.[1] ?? line.length)) {
        this.stand(edge, dressed(kind, lookBeyond(beyond)))
      }
    }
    for (const [key, line] of lines) {
      const [name = '', beyond = ''] = key.split('|')
      const wall = dressed('wall', lookBeyond(beyond))
      const windows = beyond in SIDE_NAMES ? (plan.rooms[name]?.windows ?? plan.windows ?? null) : null
      const isBlind = plan.rooms[name]?.windows === null
      for (const stretch of stretchesOf(line)) {
        const places = windows === null || isBlind ? [] : windowPlaces(stretch.length)
        stretch.forEach((edge, k) => {
          this.stand(edge, places.includes(k) && windows !== null ? dressed(windows, plan.walls) : wall)
        })
      }
    }
    if (plan.tall === true) {
      // What a lower building drew on a line that the two share is as high as this one.
      for (const [key, line] of lines) {
        const beyond = key.split('|')[1] ?? ''
        for (const edge of beyond in SIDE_NAMES ? line : []) {
          const [x, y] = frame.tile(edge.u, edge.v)
          const there = canvas.edge(x, y, frame.side(edge.side))
          const high = there === null ? undefined : HIGH_KINDS[there.kind]
          if (high !== undefined) {
            canvas.setEdge(x, y, frame.side(edge.side), dressed(high, plan.walls))
          }
        }
      }
    }
    layRoofs(frame, tiles, (u, v) => rooms.has(`${u},${v}`), plan.roof)
    for (const [name, room] of Object.entries(plan.rooms)) {
      if (room.use !== undefined) {
        const own = new Set(
          tiles.filter(([u, v]) => rooms.get(`${u},${v}`) === name).map(([u, v]) => frame.index(u, v)),
        )
        const [box = [0, 0, 1, 1]] = boxesOf(room)
        const furnish = room.use
        const place = new Draft(this.part(box, room.front ?? fronts.get(name) ?? SOUTH).frame, own)
        canvas.later(FURNISHED, () => furnish(place))
      }
    }
  }
  /** A flat roof over open ground, e.g. over the walk before a row of rooms; what holds it up is put apart. */
  shelter(box: Box, material: string): void {
    this.canvas.kinds.checkMaterial(material, 'roof')
    const [u, v, w, d] = box
    const { rect } = this.frame.part(u, v, w, d)
    this.canvas.roofs.push({ shape: 'flat', x: rect.x, y: rect.y, width: rect.w, depth: rect.h, material })
    this.each(box, (index) => {
      this.canvas.canopy[index] = 1
    })
  }

  // The Starting areas

  private area(letter: 'A' | 'E', boxes: readonly Box[]): void {
    for (const box of boxes) {
      this.each(box, (index) => {
        this.canvas.start[index] = letter === 'A' ? 2 : 0
      })
    }
    this.canvas.later(AREAS, () => {
      for (const box of boxes) {
        this.each(box, (index) => {
          if (this.canvas.filled[index] === 0) {
            this.canvas.areas[index] = letter
          }
        })
      }
    })
  }
  /** The Starting area of the Agents: the open Tiles of some boxes. */
  agents(...boxes: readonly Box[]): void {
    this.area('A', boxes)
  }
  /** The Starting area of the Enemies: the open Tiles of some boxes, one for each group of them. */
  enemies(...boxes: readonly Box[]): void {
    this.area('E', boxes)
  }
}

const boxesOf = ({ box }: RoomPlan): readonly Box[] => (typeof box[0] === 'number' ? [box as Box] : (box as Box[]))

/** A line cut wherever it bends or breaks off. */
function stretchesOf(line: readonly EdgeAt[]): EdgeAt[][] {
  const out: EdgeAt[][] = []
  for (const edge of line) {
    const found = out.find((stretch) => {
      const last = stretch.at(-1)
      return (
        last !== undefined &&
        last.side === edge.side &&
        (edge.side % 2 === 0 ? last.v === edge.v && last.u + 1 === edge.u : last.u === edge.u && last.v + 1 === edge.v)
      )
    })
    if (found === undefined) {
      out.push([edge])
    } else {
      found.push(edge)
    }
  }
  return out
}
