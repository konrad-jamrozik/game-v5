/**
 * Buildings. Each is the union of a few rectangles, closed all around by its outer Walls, under roofs that cover every
 * Tile of it once, with every room reached from its Doors to the outside, and with what stands in a room chosen for
 * what the room is for and standing against its Walls.
 */
import { BUILDING, EAST, NORTH, SIDES, SOUTH, WEST, type EdgeName, type Frame, type Side } from './canvas.ts'

/** A rectangle of a building in the Tiles of its Frame: `u`, `v`, width, depth. */
export type Part = readonly [number, number, number, number]

export interface DoorPlace {
  /** The side of the building it is on, in its Frame, and about where along that side. */
  readonly side: Side
  readonly at: number
  /** How many Doors stand side by side, e.g. 3 for the opening of a barn. */
  readonly count?: number
  readonly kind?: 'door' | 'roller_door'
}

export type Use = 'home' | 'shop' | 'office' | 'barracks' | 'store' | 'barn'

export interface BuildingPlan {
  readonly parts: readonly Part[]
  readonly variant: string | null
  readonly roof: { readonly shape: 'flat' | 'gable'; readonly material: string }
  readonly floor: string
  readonly use: Use
  readonly doors: readonly DoorPlace[]
  /** No room is longer than this. */
  readonly longestRoom: number
  /** The sides without windows, e.g. where it stands against the next house of a terrace. */
  readonly blind?: readonly Side[]
  /** Whether shop windows line its front. */
  readonly shopfront?: boolean
  readonly window?: string
}

const edgeName = (kind: string, variant: string | null): EdgeName => ({
  kind,
  variant: variant ?? undefined,
})

/** What stands in a room against its Walls, in the order in which it is put there. */
const ROOMS: Readonly<Record<Use, readonly (readonly string[])[]>> = {
  home: [
    ['sofa', 'tv_cabinet', 'armchair', 'bookshelf', 'potted_plant'],
    ['kitchen_counter', 'stove', 'fridge', 'kitchen_counter', 'table'],
    ['bed', 'wardrobe', 'desk', 'wardrobe'],
    ['bathtub', 'shelf'],
    ['bed', 'wardrobe', 'bookshelf'],
    ['desk', 'bookshelf', 'armchair', 'potted_plant'],
  ],
  shop: [
    ['security_counter', 'shelf', 'shelf', 'shelf', 'vending_machine', 'potted_plant'],
    ['shelf', 'shelf', 'crate_stack', 'crate', 'shelf'],
    ['desk', 'filing_cabinets', 'potted_plant'],
    ['kitchen_counter', 'fridge', 'table'],
  ],
  office: [
    ['reception_desk', 'sofa', 'potted_plant', 'vending_machine', 'armchair'],
    ['desk', 'desk', 'filing_cabinets', 'desk', 'potted_plant'],
    ['desk', 'bookshelf', 'filing_cabinets', 'photocopier', 'desk'],
    ['kitchen_counter', 'fridge', 'table', 'vending_machine'],
    ['bookshelf', 'desk', 'bookshelf', 'armchair'],
  ],
  barracks: [
    ['bunk_bed', 'bunk_bed', 'lockers', 'bunk_bed', 'lockers'],
    ['lockers', 'lockers', 'ammo_crates', 'shelf', 'ammo_crates'],
    ['kitchen_counter', 'stove', 'fridge', 'table', 'table'],
    ['desk', 'filing_cabinets', 'desk', 'shelf'],
  ],
  store: [
    ['shelf', 'shelf', 'crate_stack', 'workbench', 'crate', 'barrels', 'pallets', 'crate_stack'],
    ['desk', 'filing_cabinets', 'lockers', 'vending_machine'],
  ],
  barn: [['square_bales', 'square_bales', 'haystack', 'grain_sacks', 'workbench', 'crate', 'barrels', 'grain_sacks']],
}

/** Draws a building and returns what furnishes it, to be called once everything around it stands. */
export function raise(frame: Frame, plan: BuildingPlan): () => void {
  const { canvas } = frame
  const { dice } = canvas
  canvas.buildings += 1
  const number = canvas.buildings
  const w = frame.w
  const key = (u: number, v: number) => v * w + u
  const room = new Map<number, number>()
  plan.parts.forEach(([pu, pv, pw, pd], part) => {
    for (let v = pv; v < pv + pd; v += 1) {
      for (let u = pu; u < pu + pw; u += 1) {
        if (!frame.isIn(u, v)) {
          throw new Error(`A building leaves its place at ${u}, ${v}`)
        }
        if (!room.has(key(u, v))) {
          if (canvas.use[frame.index(u, v)] === BUILDING) {
            throw new Error('Two buildings overlap')
          }
          room.set(key(u, v), part)
        }
      }
    }
  })
  const tiles = [...room.keys()].map((k) => [k % w, Math.floor(k / w)] as const)
  const has = (u: number, v: number) => u >= 0 && v >= 0 && u < w && room.has(key(u, v))
  for (const [u, v] of tiles) {
    const index = frame.index(u, v)
    canvas.use[index] = BUILDING
    canvas.building[index] = number
    canvas.ground[index] = plan.floor
  }
  splitRooms(room, w, plan.longestRoom, plan.parts.length, (low, high) => dice.int(low, high))

  // The outer Walls, run by run, with a window on every third Edge of a run and none at its ends.
  const wall = edgeName('wall', plan.variant)
  const beside = (u: number, v: number, side: Side) => [u + [0, 1, 0, -1][side]!, v + [-1, 0, 1, 0][side]!] as const
  const outer: { u: number; v: number; side: Side; k: number; length: number }[] = []
  for (const side of SIDES) {
    const upright = side === EAST || side === WEST
    for (const [u, v] of tiles) {
      const isOuter = (a: number, b: number) => has(a, b) && !has(...beside(a, b, side))
      if (!isOuter(u, v) || (upright ? isOuter(u, v - 1) : isOuter(u - 1, v))) {
        continue
      }
      let length = 1
      while (upright ? isOuter(u, v + length) : isOuter(u + length, v)) {
        length += 1
      }
      for (let k = 0; k < length; k += 1) {
        outer.push({ u: upright ? u : u + k, v: upright ? v + k : v, side, k, length })
      }
    }
  }
  for (const { u, v, side, k, length } of outer) {
    const blind = plan.blind?.includes(side) === true
    const isWindow = !blind && length >= 3 && k > 0 && k < length - 1 && k % 3 === 1
    const isShopfront = plan.shopfront === true && side === SOUTH && k > 0 && k < length - 1
    frame.line(
      u,
      v,
      side,
      isShopfront
        ? edgeName('shopfront', plan.variant)
        : isWindow
          ? edgeName(plan.window ?? 'wall_with_window', plan.variant)
          : wall,
    )
  }
  // The Doors to the outside: on the outermost run of the side, as near the place asked for as they go.
  for (const door of plan.doors) {
    const upright = door.side === EAST || door.side === WEST
    const count = door.count ?? 1
    const depth = (each: { u: number; v: number }) =>
      door.side === SOUTH ? each.v : door.side === NORTH ? -each.v : door.side === EAST ? each.u : -each.u
    const places = outer.filter((each) => each.side === door.side && each.k > 0 && each.k + count < each.length)
    const along = (each: { u: number; v: number }) => (upright ? each.v : each.u)
    const score = (each: { u: number; v: number }) => Math.abs(along(each) - door.at) * 10 - depth(each)
    const place = [...places].sort((a, b) => score(a) - score(b))[0]
    if (place === undefined) {
      throw new Error('A Door has no room')
    }
    for (let k = 0; k < count; k += 1) {
      frame.open(
        upright ? place.u : place.u + k,
        upright ? place.v + k : place.v,
        door.side,
        edgeName(door.kind ?? 'door', plan.variant),
      )
    }
  }
  joinRooms(frame, room, w, wall, plan.variant)
  layRoofs(frame, tiles, has, plan.roof)
  return () => furnish(frame, room, w, plan.use)
}

/** Cuts every room longer than `longest` in two, again and again, across its longer side. */
function splitRooms(
  room: Map<number, number>,
  w: number,
  longest: number,
  parts: number,
  int: (low: number, high: number) => number,
): void {
  let next = parts
  const waiting = Array.from({ length: parts }, (_, k) => k)
  for (const number of waiting) {
    const own = [...room].filter(([, each]) => each === number).map(([k]) => k)
    const us = own.map((k) => k % w)
    const vs = own.map((k) => Math.floor(k / w))
    const [u0, v0] = [Math.min(...us), Math.min(...vs)]
    const across = Math.max(...us) - u0 + 1
    const deep = Math.max(...vs) - v0 + 1
    if (own.length === 0 || Math.max(across, deep) <= longest || Math.max(across, deep) < 6) {
      continue
    }
    const upright = across >= deep
    const length = upright ? across : deep
    const cut = int(Math.max(3, Math.ceil(length * 0.4)), Math.min(length - 3, Math.floor(length * 0.6)))
    for (const k of own) {
      if ((upright ? (k % w) - u0 : Math.floor(k / w) - v0) >= cut) {
        room.set(k, next)
      }
    }
    waiting.push(number, next)
    next += 1
  }
}

/** Walls between the rooms, with a way between enough of them that every room is reached, and a few more. */
function joinRooms(
  frame: Frame,
  room: ReadonlyMap<number, number>,
  w: number,
  wall: EdgeName,
  variant: string | null,
): void {
  const { dice } = frame.canvas
  const between = new Map<string, (readonly [number, number, Side])[]>()
  for (const [k, own] of room) {
    const [u, v] = [k % w, Math.floor(k / w)]
    for (const [side, other] of [
      [EAST, u + 1 < w ? k + 1 : -1],
      [SOUTH, k + w],
    ] as const) {
      const beyond = room.get(other)
      if (beyond !== undefined && beyond !== own) {
        frame.line(u, v, side, wall)
        const pair = `${Math.min(own, beyond)},${Math.max(own, beyond)}`
        between.set(pair, [...(between.get(pair) ?? []), [u, v, side]])
      }
    }
  }
  const parent = new Map([...new Set(room.values())].map((each) => [each, each]))
  const root = (each: number): number => {
    const up = parent.get(each) ?? each
    return up === each ? each : root(up)
  }
  for (const [pair, edges] of dice.shuffle([...between])) {
    const [a = 0, b = 0] = pair.split(',').map(Number)
    if (edges.length < 2 || (root(a) === root(b) && !dice.chance(0.25))) {
      continue
    }
    parent.set(root(a), root(b))
    const [u, v, side] = edges[Math.floor(edges.length / 2)] ?? [0, 0, NORTH]
    frame.open(u, v, side, edgeName(dice.chance(0.35) ? 'door' : 'doorway', variant))
  }
  if (new Set([...parent.keys()].map(root)).size > 1) {
    throw new Error('A room of a building is reached from no other')
  }
}

/** Roofs that cover the building once, each as large a rectangle as the Tiles left allow. */
export function layRoofs(
  frame: Frame,
  tiles: readonly (readonly [number, number])[],
  has: (u: number, v: number) => boolean,
  roof: BuildingPlan['roof'],
): void {
  const done = new Set<string>()
  const free = (u: number, v: number) => has(u, v) && !done.has(`${u},${v}`)
  for (;;) {
    let best: Part | null = null
    for (const [u, v] of tiles) {
      if (!free(u, v)) {
        continue
      }
      let widest = Infinity
      for (let d = 0; free(u, v + d); d += 1) {
        let across = 0
        while (across < widest && free(u + across, v + d)) {
          across += 1
        }
        widest = across
        if (best === null || across * (d + 1) > best[2] * best[3]) {
          best = [u, v, across, d + 1]
        }
      }
    }
    if (best === null) {
      return
    }
    const [u, v, w, d] = best
    for (let b = v; b < v + d; b += 1) {
      for (let a = u; a < u + w; a += 1) {
        done.add(`${a},${b}`)
      }
    }
    const { rect } = frame.part(u, v, w, d)
    frame.canvas.roofs.push({
      shape: Math.min(w, d) >= 3 ? roof.shape : 'flat',
      x: rect.x,
      y: rect.y,
      width: rect.w,
      depth: rect.h,
      material: roof.material,
    })
  }
}

/** Stands racks in rows down the middle of a store room of at least 8 by 8 Tiles, with aisles 2 Tiles wide. */
function rackAisles(frame: Frame, tiles: readonly (readonly [number, number])[]): void {
  const us = tiles.map(([u]) => u)
  const vs = tiles.map(([, v]) => v)
  const [u0, u1, v0, v1] = [Math.min(...us), Math.max(...us), Math.min(...vs), Math.max(...vs)]
  if (u1 - u0 < 7 || v1 - v0 < 7) {
    return
  }
  for (let v = v0 + 3; v <= v1 - 3; v += 3) {
    for (let u = u0 + 3; u + 2 <= u1 - 2; u += 3) {
      frame.put('crate_shelving', u, v)
    }
  }
}

/** Furnishes each room for one purpose, the largest first, with everything against a Wall and nothing before a Door. */
function furnish(frame: Frame, room: ReadonlyMap<number, number>, w: number, use: Use): void {
  const { canvas } = frame
  const { dice, kinds } = canvas
  const rooms = new Map<number, (readonly [number, number])[]>()
  for (const [k, number] of room) {
    rooms.set(number, [...(rooms.get(number) ?? []), [k % w, Math.floor(k / w)]])
  }
  const purposes = ROOMS[use]
  ;[...rooms.values()]
    .sort((a, b) => b.length - a.length)
    .forEach((tiles, k) => {
      const own = new Set(tiles.map(([u, v]) => frame.index(u, v)))
      const things = purposes[k % purposes.length] ?? []
      // The more ground a room has, the more often its things come again.
      const isHall = use === 'store' || use === 'barn'
      const rounds = Math.max(1, Math.floor(tiles.length / (isHall ? 70 : 28)))
      if (use === 'store') {
        rackAisles(frame, tiles)
      }
      for (const kind of Array.from({ length: rounds }, () => things).flat()) {
        const looks = kinds.variants(kind)
        const variant = looks.length > 0 && dice.chance(0.6) ? dice.pick(looks) : null
        const [w0, d0] = kinds.size(kind)
        const spots = dice.shuffle(
          tiles.flatMap(([u, v]) =>
            SIDES.filter((side) => {
              const [x, y] = frame.tile(u, v)
              const piece = canvas.edge(x, y, frame.side(side))
              return piece !== null && kinds.blocks(piece.kind)
            }).map((side) => [u, v, side] as const),
          ),
        )
        for (const [u, v, side] of spots) {
          const [across, deep] = side % 2 === 1 ? [d0, w0] : [w0, d0]
          const a = side === EAST ? u - across + 1 : u
          const b = side === SOUTH ? v - deep + 1 : v
          const [ax, ay] = frame.isIn(a, b) ? frame.tile(a, b) : [-1, -1]
          const [bx, by] = frame.isIn(a + across - 1, b + deep - 1)
            ? frame.tile(a + across - 1, b + deep - 1)
            : [-1, -1]
          if (Math.min(ax, bx) < 0) {
            continue
          }
          if (
            canvas.put(kind, Math.min(ax, bx), Math.min(ay, by), (side + frame.rot) % 4, variant, (index) =>
              own.has(index),
            )
          ) {
            break
          }
        }
      }
    })
}
