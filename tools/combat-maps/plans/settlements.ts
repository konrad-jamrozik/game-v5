/**
 * The plan of each large Combat map: its roads and which place stands where, drawn up by hand as a town planner would,
 * so that every place fronts a road and the ground between them is woods or meadow. Rectangles are `[x, y, w, h]` in
 * Tiles from the north-west corner; `front` is the side of a place that faces its road.
 */
import { EAST, NORTH, SOUTH, WEST, type Rect, type Side } from '../canvas.ts'
import type { Use } from '../buildings.ts'
import type { Road } from '../roads.ts'

type Box = readonly [number, number, number, number]

export type PlacePlan =
  | {
      readonly kind: 'house' | 'square' | 'compound' | 'farmstead' | 'park' | 'car_park'
      readonly box: Box
      readonly front: Side
    }
  | { readonly kind: 'terrace'; readonly box: Box; readonly front: Side; readonly uses: readonly Use[] }
  | {
      readonly kind: 'hall'
      readonly box: Box
      readonly front: Side
      readonly use: Use
      readonly variant: string | null
    }
  | { readonly kind: 'warehouse'; readonly box: Box; readonly front: Side; readonly variant: string | null }
  | {
      readonly kind: 'corn_field' | 'wheat_field' | 'pasture'
      readonly box: Box
      readonly front: Side
      /** The sides with a gate, seen from its front. */
      readonly gates: readonly Side[]
      readonly line?: string
    }

export interface SettlementPlan {
  readonly id: string
  readonly name: string
  readonly size: number
  readonly seed: number
  /** Whether the Starting areas lie along the west and the east rim, or along the north and the south one. */
  readonly start: 'we' | 'ns'
  /** The first row or column of each Starting area, the Agents' first, and how long both are. */
  readonly areas: readonly [number, number]
  readonly areaLength: number
  readonly roads: readonly Road[]
  readonly townWall?: Rect
  readonly places: readonly PlacePlan[]
  readonly woods: readonly Box[]
}

/** A town street: asphalt between pavements, with lamp posts and parked cars. */
const street = { carriage: 6, verge: 2, surface: 'asphalt', side: 'paving', lamps: 12, cars: 0.35 } as const
/** A country road: asphalt between strips of gravel. */
const lane = { carriage: 4, verge: 1, surface: 'asphalt', side: 'gravel', lamps: 0, cars: 0.08 } as const

export const SETTLEMENTS: readonly SettlementPlan[] = [
  {
    // A walled town around the crossing of its two streets: a market square, a town hall, and terraces with courts
    // inside the wall; houses at the gates, a warehouse, a farm, and woods outside it.
    id: 'large_120_old_town',
    name: 'Large 120: Old town',
    size: 120,
    seed: 1120,
    start: 'we',
    areas: [39, 39],
    areaLength: 42,
    roads: [
      {
        ...street,
        axis: 'we',
        at: 55,
        from: 0,
        to: 120,
        stops: [
          { along: 47, verge: 'last' },
          { along: 70, verge: 'first', bus: true },
        ],
      },
      { ...street, axis: 'ns', at: 55, from: 0, to: 120, cars: 0.25 },
    ],
    townWall: { x: 25, y: 23, w: 70, h: 74 },
    places: [
      { kind: 'terrace', box: [28, 41, 27, 14], front: SOUTH, uses: ['shop', 'office', 'shop'] },
      { kind: 'terrace', box: [28, 27, 27, 14], front: NORTH, uses: ['home', 'home', 'home'] },
      { kind: 'square', box: [65, 26, 27, 29], front: SOUTH },
      { kind: 'hall', box: [28, 65, 27, 29], front: NORTH, use: 'office', variant: 'cream_plaster' },
      { kind: 'terrace', box: [65, 65, 27, 14], front: NORTH, uses: ['shop', 'shop', 'home'] },
      { kind: 'terrace', box: [65, 79, 27, 14], front: SOUTH, uses: ['home', 'home', 'home'] },
      { kind: 'house', box: [7, 36, 15, 19], front: SOUTH },
      { kind: 'house', box: [7, 65, 15, 19], front: NORTH },
      { kind: 'house', box: [98, 36, 15, 19], front: SOUTH },
      { kind: 'house', box: [98, 65, 15, 19], front: NORTH },
      { kind: 'house', box: [35, 2, 20, 16], front: EAST },
      { kind: 'house', box: [65, 2, 20, 16], front: WEST },
      { kind: 'warehouse', box: [65, 100, 24, 20], front: WEST, variant: 'tan_brick' },
      { kind: 'farmstead', box: [28, 100, 27, 20], front: EAST },
    ],
    woods: [
      [0, 0, 22, 33],
      [88, 0, 32, 20],
      [98, 20, 22, 13],
      [0, 87, 22, 33],
      [98, 87, 22, 33],
    ],
  },
  {
    // Farmland on a border: two country roads that meet a third, a walled compound with a checkpoint before it, a
    // fenced depot across from it, farms with fields that share their fences, a few houses, and woods.
    id: 'large_120_frontier',
    name: 'Large 120: Frontier',
    size: 120,
    seed: 1121,
    start: 'ns',
    areas: [39, 39],
    areaLength: 42,
    roads: [
      { ...lane, axis: 'we', at: 57, from: 0, to: 120, checkpoints: [58] },
      { ...lane, axis: 'ns', at: 42, from: 0, to: 58 },
      { ...lane, axis: 'ns', at: 73, from: 62, to: 120 },
    ],
    places: [
      { kind: 'compound', box: [52, 21, 38, 36], front: SOUTH },
      { kind: 'farmstead', box: [14, 29, 28, 28], front: EAST },
      { kind: 'wheat_field', box: [14, 9, 28, 20], front: EAST, gates: [SOUTH, WEST] },
      { kind: 'house', box: [93, 38, 15, 19], front: SOUTH },
      { kind: 'warehouse', box: [79, 66, 28, 34], front: WEST, variant: 'corrugated' },
      { kind: 'house', box: [54, 66, 19, 15], front: EAST },
      { kind: 'house', box: [54, 81, 19, 15], front: EAST },
      { kind: 'corn_field', box: [26, 66, 28, 30], front: NORTH, gates: [SOUTH, NORTH] },
      { kind: 'pasture', box: [3, 66, 23, 30], front: NORTH, gates: [SOUTH, NORTH] },
    ],
    woods: [
      [0, 0, 11, 54],
      [93, 0, 27, 35],
      [52, 8, 38, 10],
      [111, 63, 9, 57],
      [0, 99, 38, 21],
      [82, 103, 29, 17],
      [40, 99, 30, 10],
    ],
  },
  {
    // A village along one road: a school with a car park, houses on their own ground, two farms with fields, and a
    // park.
    id: 'large_100_hamlet',
    name: 'Large 100: Hamlet',
    size: 100,
    seed: 1100,
    start: 'we',
    areas: [32, 32],
    areaLength: 36,
    roads: [
      { ...lane, axis: 'we', at: 47, from: 0, to: 100, lamps: 14, cars: 0.2, stops: [{ along: 40, verge: 'first' }] },
      { ...lane, axis: 'ns', at: 51, from: 0, to: 48, cars: 0.15 },
    ],
    places: [
      { kind: 'hall', box: [22, 18, 29, 29], front: SOUTH, use: 'office', variant: 'tan_brick' },
      { kind: 'house', box: [57, 28, 15, 19], front: SOUTH },
      { kind: 'house', box: [72, 28, 15, 19], front: SOUTH },
      { kind: 'house', box: [57, 9, 19, 16], front: WEST },
      { kind: 'house', box: [32, 2, 19, 16], front: EAST },
      { kind: 'farmstead', box: [8, 53, 28, 26], front: NORTH },
      { kind: 'pasture', box: [8, 79, 28, 20], front: NORTH, gates: [NORTH, EAST] },
      { kind: 'house', box: [36, 53, 15, 19], front: NORTH },
      { kind: 'park', box: [54, 53, 21, 21], front: NORTH },
      { kind: 'house', box: [78, 53, 15, 19], front: NORTH },
      { kind: 'wheat_field', box: [54, 77, 36, 20], front: NORTH, gates: [NORTH, WEST] },
    ],
    woods: [
      [0, 0, 19, 29],
      [79, 0, 21, 25],
      [39, 75, 12, 25],
    ],
  },
]
