/**
 * Roads and what lines them. A road is a band of carriageway with a verge along both sides. Cars park along its edges
 * in the direction of the road, lamp posts stand at even distances, and a bus shelter stands on the verge at a bus
 * stop that the plan names, facing the carriageway, with the bus drawn up at it.
 */
import { CARRIAGE, NORTH, VERGE, WEST, type Canvas, type EdgeName, type Rect, type Side } from './canvas.ts'
import type { Later } from './places.ts'

export interface Road {
  /** `we` for a road that runs from west to east, `ns` for one from north to south. */
  readonly axis: 'we' | 'ns'
  /** The first row or column of its band, its verges among them. */
  readonly at: number
  readonly from: number
  /** The first Tile along it that is no longer part of it. */
  readonly to: number
  /** How many Tiles wide its carriageway and each of its verges are. */
  readonly carriage: number
  readonly verge: number
  readonly surface: string
  readonly side: string
  /** How many Tiles lie from one lamp post to the next; 0 for a road with none. */
  readonly lamps: number
  /** How often a stretch of 8 Tiles along an edge has a parked car, from 0 to 1. */
  readonly cars: number
  /** Bus stops: how far along the road each lies, and on which verge. */
  readonly stops?: readonly { readonly along: number; readonly verge: 'first' | 'last'; readonly bus?: boolean }[]
  /** Checkpoints: how far along the road each lies. */
  readonly checkpoints?: readonly number[]
}

export const bandOf = (road: Road): Rect => {
  const band = road.carriage + 2 * road.verge
  return road.axis === 'we'
    ? { x: road.from, y: road.at, w: road.to - road.from, h: band }
    : { x: road.at, y: road.from, w: band, h: road.to - road.from }
}

/** Lays all roads: first every verge, then every carriageway, so that a road that meets another opens into it. */
export function layRoads(canvas: Canvas, roads: readonly Road[]): void {
  const fill = (rect: Rect, use: number, material: string) => {
    for (let y = rect.y; y < rect.y + rect.h; y += 1) {
      for (let x = rect.x; x < rect.x + rect.w; x += 1) {
        canvas.use[canvas.at(x, y)] = use
        canvas.driven[canvas.at(x, y)] = use === CARRIAGE ? 1 : 0
        canvas.ground[canvas.at(x, y)] = material
      }
    }
  }
  for (const road of roads) {
    fill(bandOf(road), VERGE, road.side)
  }
  for (const road of roads) {
    const band = bandOf(road)
    fill(
      road.axis === 'we'
        ? { ...band, y: band.y + road.verge, h: road.carriage }
        : { ...band, x: band.x + road.verge, w: road.carriage },
      CARRIAGE,
      road.surface,
    )
  }
}

/** Furnishes a road. It comes after every place, since the gates of the places keep their ways across the verge clear. */
export function lineRoad(canvas: Canvas, road: Road): Later {
  const { dice } = canvas
  const band = road.carriage + 2 * road.verge
  /** The Tile `along` the road and `across` its band. */
  const tile = (along: number, across: number): readonly [number, number] =>
    road.axis === 'we' ? [along, road.at + across] : [road.at + across, along]
  const useAt = (along: number, across: number) => {
    const [x, y] = tile(along, across)
    return canvas.has(x, y) ? canvas.use[canvas.at(x, y)] : -1
  }
  /** Whether the road runs on here with a verge on both sides, i.e. no other road meets it. */
  const isPlain = (along: number) =>
    along >= road.from &&
    along < road.to &&
    Array.from({ length: band }, (_, k) => k).every(
      (across) => useAt(along, across) === (across < road.verge || across >= band - road.verge ? VERGE : CARRIAGE),
    )
  const isPlainFrom = (from: number, count: number) => Array.from({ length: count }, (_, k) => from + k).every(isPlain)
  const isClear = (from: number, count: number, across: number) =>
    Array.from({ length: count }, (_, k) => tile(from + k, across)).every(
      ([x, y]) => canvas.has(x, y) && canvas.clear[canvas.at(x, y)] === 0,
    )
  const isFree = (from: number, count: number) =>
    Array.from({ length: count }, (_, k) => k).every((k) =>
      Array.from({ length: road.carriage }, (_, across) => tile(from + k, road.verge + across)).every(
        ([x, y]) => canvas.has(x, y) && canvas.filled[canvas.at(x, y)] === 0,
      ),
    )
  const put = (kind: string, along: number, across: number, turns: number, variant: string | null) => {
    const [x, y] = tile(along, across)
    return canvas.put(kind, x, y, turns, variant)
  }
  return () => {
    const lengthwise = road.axis === 'we' ? 0 : 1
    for (const stop of road.stops ?? []) {
      const first = stop.verge === 'first'
      // Its back is toward the outer edge of the verge: to the north or west of the road, or to the south or east.
      const turns = road.axis === 'we' ? (first ? 0 : 2) : first ? 3 : 1
      if (!put('bus_shelter', stop.along, first ? 0 : band - 1, turns, null)) {
        throw new Error(`The bus stop at ${stop.along} has no room`)
      }
      put('bin', stop.along + 4, first ? 0 : band - 1, 0, null)
      if (stop.bus === true) {
        put('bus', stop.along - 4, first ? road.verge : band - road.verge - 3, lengthwise, null)
      }
    }
    for (const along of road.checkpoints ?? []) {
      // Two lines of concrete dividers, each across half of the carriageway, so that a car has to wind through.
      const half = Math.ceil(road.carriage / 2)
      for (const [where, start] of [
        [along, road.verge],
        [along + 5, band - road.verge - half],
      ] as const) {
        const piece: EdgeName = { kind: 'concrete_divider', variant: 'striped' }
        const side: Side = road.axis === 'we' ? WEST : NORTH
        for (let across = start; across < start + half; across += 1) {
          const [x, y] = tile(where, across)
          canvas.line(x, y, side, piece)
          canvas.alone.add(canvas.key(x, y, side))
        }
      }
    }
    if (road.lamps > 0) {
      let isFirst = true
      for (let along = road.from + 3; along < road.to - 2; along += road.lamps) {
        const across = isFirst ? 0 : band - 1
        isFirst = !isFirst
        const where = [0, 1, -1, 2, -2]
          .map((step) => along + step)
          .find((each) => isPlainFrom(each - 1, 3) && isClear(each, 1, across))
        if (where !== undefined) {
          put('lamp_post', where, across, 0, null)
        }
      }
    }
    // Parked cars: along both edges, one lane left free, clear of junctions, gates, and checkpoints.
    const colours = canvas.kinds.variants('sedan')
    for (const first of [true, false]) {
      const across = first ? road.verge : band - road.verge - 2
      const verge = first ? road.verge - 1 : band - road.verge
      for (let along = road.from + 2; along + 7 < road.to; along += 8) {
        const from = along + dice.int(0, 2)
        const nearCheckpoint = (road.checkpoints ?? []).some((each) => from > each - 9 && from < each + 9)
        if (
          dice.chance(road.cars) &&
          !nearCheckpoint &&
          isPlainFrom(from - 2, 9) &&
          // On a narrow road a car stands only where nothing stands across from it, so that one lane stays free.
          (road.carriage >= 6 || isFree(from - 1, 7)) &&
          isClear(from, 5, verge)
        ) {
          const kind = dice.pick(['sedan', 'hatchback', 'pickup', 'van'])
          put(kind, from, across, lengthwise + dice.pick([0, 2]), kind === 'van' ? null : dice.pick(colours))
        }
      }
    }
  }
}

/** The wall of an old town around a rectangle: closed but for the carriageways of the roads that pass through it. */
export function townWall(canvas: Canvas, rect: Rect, wall: EdgeName): void {
  const stand = (x: number, y: number, side: Side) => {
    const [bx, by] = canvas.beside(x, y, side)
    if (
      canvas.use[canvas.at(x, y)] === CARRIAGE ||
      (canvas.has(bx, by) && canvas.use[canvas.at(bx, by)] === CARRIAGE)
    ) {
      canvas.open(x, y, side, null)
    } else {
      canvas.line(x, y, side, wall)
    }
  }
  for (let x = rect.x; x < rect.x + rect.w; x += 1) {
    stand(x, rect.y, 0)
    stand(x, rect.y + rect.h - 1, 2)
  }
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    stand(rect.x, y, 3)
    stand(rect.x + rect.w - 1, y, 1)
  }
}
