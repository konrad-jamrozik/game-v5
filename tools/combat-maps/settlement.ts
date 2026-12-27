/**
 * Draws a settlement: a Combat map whose plan only says which kind of place stands where and faces which road, e.g. a
 * farmstead or a terrace of shops. `places.ts` knows how each kind of place is laid out.
 */
import { Canvas, FREE, Frame, VERGE, type Rect } from './canvas.ts'
import type { Kinds } from './kinds.ts'
import {
  carPark,
  compound,
  crops,
  farmstead,
  hall,
  house,
  meadow,
  park,
  pasture,
  square,
  terrace,
  warehouse,
  woods,
  type Later,
} from './places.ts'
import type { PlacePlan, SettlementPlan } from './plans/settlements.ts'
import { layRoads, lineRoad, townWall } from './roads.ts'

/** A Starting area is this many Tiles deep, and nothing stands within `START_CLEAR` Tiles of its rim or 3 of its ends. */
const START_DEPTH = 4
const START_CLEAR = 7

/** The places that a line closes. */
const ENCLOSED = new Set([
  'house',
  'compound',
  'farmstead',
  'terrace',
  'hall',
  'warehouse',
  'corn_field',
  'wheat_field',
  'pasture',
])

function draw(canvas: Canvas, plan: PlacePlan): Later {
  const [x, y, w, h] = plan.box
  const rect: Rect = { x, y, w, h }
  canvas.claim(rect, `${plan.kind} at ${x}, ${y}`, ENCLOSED.has(plan.kind))
  const frame = new Frame(canvas, rect, plan.front)
  switch (plan.kind) {
    case 'house':
      return house(frame)
    case 'terrace':
      return terrace(frame, plan.uses)
    case 'square':
      return square(frame)
    case 'hall':
      return hall(frame, plan.use, plan.variant)
    case 'compound':
      return compound(frame)
    case 'warehouse':
      return warehouse(frame, plan.variant)
    case 'farmstead':
      return farmstead(frame)
    case 'park':
      return park(frame)
    case 'car_park':
      return carPark(frame)
    case 'corn_field':
    case 'wheat_field':
      return crops(frame, plan.kind, plan.gates, plan.line === undefined ? undefined : { kind: plan.line })
    case 'pasture':
      return pasture(frame, plan.gates, plan.line === undefined ? undefined : { kind: plan.line })
  }
}

export function settle(plan: SettlementPlan, kinds: Kinds): Canvas {
  const n = plan.size
  const canvas = new Canvas(n, n, plan.seed, kinds)
  plan.areas.forEach((first, side) => {
    for (let along = first - 3; along < first + plan.areaLength + 3; along += 1) {
      for (let deep = 0; deep < START_CLEAR; deep += 1) {
        const across = side === 0 ? deep : n - 1 - deep
        const index = plan.start === 'we' ? canvas.at(across, along) : canvas.at(along, across)
        canvas.start[index] = 1
        if (deep < START_DEPTH && along >= first && along < first + plan.areaLength) {
          canvas.areas[index] = side === 0 ? 'A' : 'E'
        }
      }
    }
  })
  layRoads(canvas, plan.roads)
  if (plan.townWall !== undefined) {
    townWall(canvas, plan.townWall, { kind: 'wall', variant: 'tan_brick' })
    canvas.ringWalls.push(plan.townWall)
  }
  // Every building and every line first, and then what stands around them, so that no Door is ever blocked.
  const later = plan.places.map((place) => draw(canvas, place))
  if (plan.townWall !== undefined) {
    paveWithin(canvas, plan.townWall)
  }
  later.push(...plan.woods.map(([x, y, w, h]) => woods(canvas, { x, y, w, h })))
  later.push(...plan.roads.map((road) => lineRoad(canvas, road)))
  for (const each of later) {
    each()
  }
  meadow(canvas)
  return canvas
}

/** Inside the wall of a town no ground is open land: what no place takes is cobbled, and nothing stands on it. */
function paveWithin(canvas: Canvas, rect: Rect): void {
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    for (let x = rect.x; x < rect.x + rect.w; x += 1) {
      const index = canvas.at(x, y)
      if (canvas.use[index] === FREE) {
        canvas.ground[index] = 'cobbles'
        canvas.use[index] = VERGE
      }
    }
  }
}
