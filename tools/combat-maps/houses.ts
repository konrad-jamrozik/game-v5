/**
 * Houses that come again in a town. Each is drawn on a part of the plan whose front is the side of the street, so that
 * the same house stands on either side of it.
 */
import { NORTH } from './canvas.ts'
import type { BuildingPlan, DoorPlan, Draft, Furnish, RoomPlan } from './draft.ts'
import { lined, placed } from './rooms.ts'

export interface Shop {
  /** Along the street, in Tiles. */
  readonly wide: number
  readonly use: Furnish
  readonly floor?: string
  /** The Edge pieces of its front beside its Doors; without it a shop front. */
  readonly face?: string
  /** What stands in the room behind it. */
  readonly stock?: Furnish
}

export interface ShopHouse {
  readonly walls: string | null
  readonly roof: BuildingPlan['roof']
  readonly tall?: boolean
  readonly shops: readonly Shop[]
  /** How deep the rooms behind the shops are. */
  readonly behind?: number
  /** Whether a Door leads out of the room behind each shop, at its back. */
  readonly hasBackDoors?: boolean
  /** The sides of the house, seen from the street, on which the room behind the last shop there has a Door. */
  readonly sideDoors?: readonly ('left' | 'right')[]
}

const STOCK: readonly Furnish[] = [
  lined({ back: ['shelf', 'shelf', 'crate_stack'], left: ['crate_stack'] }),
  placed([NORTH, 'desk', 0], [NORTH, 'filing_cabinets', 2]),
  lined({ back: ['crate_stack', 'shelf', 'shelf'], right: ['kitchen_counter'] }),
]

/**
 * Shops side by side, each with a room for its stock behind it. The rooms behind are joined by Doors, so that nobody is
 * caught in a shop with one way out.
 */
export function shopHouse(house: Draft, plan: ShopHouse): void {
  const { walls, roof, tall = false, shops, behind = 4, hasBackDoors = true, sideDoors = [] } = plan
  const rooms: Record<string, RoomPlan> = {}
  const doors: DoorPlan[] = []
  const faces: (readonly [string, string, string])[] = []
  let u = 0
  shops.forEach(({ wide, use, floor, face = 'shopfront', stock }, k) => {
    rooms[`shop${k}`] = {
      box: [u, behind, wide, house.d - behind],
      use,
      front: 2,
      ...(floor === undefined ? {} : { floor }),
    }
    rooms[`stock${k}`] = {
      box: [u, 0, wide, behind],
      use: stock ?? STOCK[k % STOCK.length] ?? (() => undefined),
      floor: 'sealed_concrete',
      windows: 'wall_with_high_window',
      front: 2,
    }
    const middle = Math.floor((wide - 1) / 2)
    doors.push([`shop${k}`, 'S', wide >= 7 ? [middle, middle + 1] : middle, 'glass_door'])
    doors.push([`shop${k}`, `stock${k}`, -2])
    if (hasBackDoors) {
      doors.push([`stock${k}`, 'N', 1])
    }
    if (k > 0) {
      doors.push([`stock${k}`, `stock${k - 1}`, 1])
    }
    faces.push([`shop${k}`, 'S', face])
    u += wide
  })
  for (const side of sideDoors) {
    doors.push(side === 'left' ? ['stock0', 'W', 1] : [`stock${shops.length - 1}`, 'E', 1])
  }
  if (u !== house.w) {
    throw new Error(`The shops of a house are ${u} Tiles wide together, and the house is ${house.w}`)
  }
  house.building({
    walls,
    inner: 'white_plaster',
    floor: 'floor_tiles',
    roof,
    tall,
    windows: 'wall_with_window',
    rooms,
    doors,
    faces,
  })
}
