/**
 * How rooms are furnished for what they are for. Each is given its room with the front to the side from which it is
 * entered, `u` toward the right and `v` toward the front, and stands its things where they stand in such a room:
 * against the Walls, or in rows with a way between them. What finds no room, e.g. since a Door is there, is left out.
 */
import { EAST, NORTH, SOUTH, WEST, type Side } from './canvas.ts'
import type { Draft, Furnish } from './draft.ts'

/** Several ways to furnish one after another, e.g. a common one and what one room has besides. */
export const both =
  (...ways: readonly Furnish[]): Furnish =>
  (room) => {
    for (const way of ways) {
      way(room)
    }
  }

/** Things that each stand against one side at a place along it. */
export const placed =
  (...things: readonly (readonly [side: Side, name: string, at: number, off?: number])[]): Furnish =>
  (room) => {
    for (const [side, name, at, off] of things) {
      room.against(side, name, at, off)
    }
  }

/** Things side by side along each side that is named. */
export const lined =
  (sides: Readonly<Partial<Record<'back' | 'right' | 'front' | 'left', readonly string[]>>>, gap = 0): Furnish =>
  (room) => {
    room.lineUp(NORTH, sides.back ?? [], 0, gap)
    room.lineUp(EAST, sides.right ?? [], 0, gap)
    room.lineUp(SOUTH, sides.front ?? [], 0, gap)
    room.lineUp(WEST, sides.left ?? [], 0, gap)
  }

/** Rows of one thing over the whole room, `across` and `deep` Tiles from one to the next, clear of a rim. */
export const rows =
  (
    names: readonly string[],
    across: number,
    deep: number,
    rim: readonly [number, number] = [1, 1],
    turns = 0,
  ): Furnish =>
  (room) => {
    let k = 0
    for (let v = rim[1]; v < room.d - rim[1]; v += deep) {
      for (let u = rim[0]; u < room.w - rim[0]; u += across) {
        room.fit(names[k % names.length] ?? '', u, v, turns)
        k += 1
      }
    }
  }

const BEDS = ['double_bed', 'double_bed/red', 'double_bed/green', 'double_bed/grey'] as const

/** A bedroom: the bed against the side that has room for it, with a table at its head, wardrobes, and a chair. */
export const bedroom: Furnish = (room) => {
  const bed = room.dice.pick(BEDS)
  const places = [EAST, WEST, NORTH].flatMap((side) => {
    const long = side === NORTH ? room.w : room.d
    const middle = Math.floor((long - 2) / 2)
    return [middle, middle + 1, middle - 1, 0, long - 2].map((at) => [side, at] as const)
  })
  const [side, at] = places.find(([each, place]) => place >= 0 && room.against(each, bed, place)) ?? [EAST, 0]
  if (at > 0) {
    room.against(side, 'bedside_table', at - 1)
  }
  room.against(side, 'bedside_table', at + 2)
  room.lineUp(side === WEST ? EAST : WEST, ['wardrobe', 'wardrobe', 'desk'])
  room.against(SOUTH, 'armchair', -1)
  room.against(NORTH, 'potted_plant', 0)
}

/** A bathroom: what it has stands along its back and its right side. */
export const bathroom: Furnish = (room) => {
  if (room.w >= 3) {
    room.against(NORTH, 'shower', -1)
    room.against(NORTH, 'toilet', 0)
    room.against(NORTH, 'washbasin', 1)
  } else {
    room.lineUp(NORTH, ['toilet', 'washbasin'])
    room.lineUp(WEST, ['shower', 'washbasin'])
  }
}

/** A row of washbasins across from a row of toilets, for many people. */
export const washroom: Furnish = (room) => {
  for (let u = 0; u < room.w; u += 1) {
    room.against(NORTH, 'toilet', u)
    room.against(SOUTH, 'washbasin', u)
  }
}

/** A kitchen of a home: counters along the back, the table in what room is left. */
export const kitchen: Furnish = (room) => {
  room.lineUp(NORTH, ['fridge', 'kitchen_counter', 'stove', 'kitchen_counter'])
  room.lineUp(WEST, ['kitchen_counter'], 1)
  if (room.w >= 4 && room.d >= 5) {
    room.fit('dining_table', room.w - 2, room.d - 3)
  }
}

/** A living room: a sofa that looks at the television, chairs, shelves, and plants. */
export const livingRoom: Furnish = (room) => {
  const middle = Math.floor(room.d / 2) - 1
  room.against(WEST, 'tv_cabinet', middle)
  room.fit(room.dice.pick(['sofa', 'sofa/red']), Math.min(room.w - 1, 3), middle, 1)
  room.fit('armchair', Math.min(room.w - 2, 2), Math.max(0, middle - 2), 0)
  room.lineUp(NORTH, ['bookshelf', 'bookshelf'], room.w - 4)
  room.against(NORTH, 'potted_plant', 0)
  room.against(SOUTH, 'potted_plant', -1)
}

/** A dining room: a long table or several, and a cabinet. */
export const diningRoom: Furnish = (room) => {
  for (let u = 1; u + 2 < room.w; u += 3) {
    for (let v = 1; v + 2 < room.d; v += 3) {
      room.fit('dining_table', u, v)
    }
  }
  room.lineUp(NORTH, ['bookshelf'], 0)
  room.against(SOUTH, 'potted_plant', 0)
}

/** An office of one person: the desk before the back, a chair for visitors, and cabinets. */
export const study: Furnish = (room) => {
  const middle = Math.floor((room.w - 2) / 2)
  room.fit('desk', middle, 1, 2)
  room.lineUp(NORTH, ['bookshelf', 'filing_cabinets'])
  room.lineUp(WEST, ['filing_cabinets'], 2)
  room.against(EAST, 'potted_plant', 0)
  room.fit('armchair', middle, 3, 2)
}

/** An office of many: desks back to back in rows, cabinets along the sides. */
export const officeRows: Furnish = (room) => {
  for (let u = 1; u + 1 < room.w - 1; u += 3) {
    for (let v = 1; v + 1 < room.d - 1; v += 4) {
      room.fit('desk', u, v, 2)
      room.fit('desk', u, v + 1, 0)
    }
  }
  room.lineUp(NORTH, ['photocopier', 'potted_plant'], room.w - 3)
  room.lineUp(WEST, ['filing_cabinets', 'filing_cabinets'], 1, 1)
}

/** A store: racks in rows with ways 2 Tiles wide between them, and goods along the Walls. */
export const racks =
  (names: readonly string[], along: readonly string[] = []): Furnish =>
  (room) => {
    let k = 0
    for (let v = 2; v < room.d - 2; v += 3) {
      for (let u = 2; u + 2 < room.w - 1; u += 3) {
        room.fit(names[k % names.length] ?? '', u, v)
        k += 1
      }
      k += 1
    }
    room.lineUp(NORTH, along, 0, 1)
  }

/**
 * Bunk beds with their heads to the two long sides, a Tile between one and the next and a way along the middle, and
 * lockers against the short sides.
 */
export const dormitory: Furnish = (room) => {
  const isWide = room.w >= room.d
  const [long, deep] = isWide ? [room.w, room.d] : [room.d, room.w]
  room.lineUp(isWide ? WEST : NORTH, ['lockers'], Math.floor((deep - 2) / 2))
  room.lineUp(isWide ? EAST : SOUTH, ['lockers'], Math.floor((deep - 2) / 2))
  for (let at = 1; at < long - 1; at += 2) {
    if (isWide) {
      room.fit('bunk_bed', at, 0, 1)
      room.fit('bunk_bed', at, room.d - 2, 3)
    } else {
      room.fit('bunk_bed', 0, at, 0)
      room.fit('bunk_bed', room.w - 2, at, 2)
    }
  }
}

/** Fills what is left of a room with a few things that stand about in it. */
export const strewn =
  (names: readonly string[], count: number): Furnish =>
  (room: Draft) => {
    for (let k = 0; k < count; k += 1) {
      room.fit(room.dice.pick(names), room.dice.int(0, room.w - 1), room.dice.int(0, room.d - 1), room.dice.int(0, 3))
    }
  }

// Shops, each with its front to the street

/** A grocery: rows of shelves with ways between them, the tills by the front, fridges along the back. */
export const grocery: Furnish = (room) => {
  for (let u = 0; u < room.w; u += 1) {
    room.against(NORTH, u % 3 === 2 ? 'crate_stack' : 'fridge', u)
  }
  for (let v = 2; v < room.d - 3; v += 2) {
    for (let u = 1; u + 3 < room.w; u += 3) {
      room.fit('gondola_shelf', u, v)
    }
  }
  room.fit('checkout', 1, room.d - 2)
  room.fit('checkout/red', Math.min(4, room.w - 2), room.d - 2)
}

/** A barber's: chairs before the mirrors along the left side, seats for those who wait along the right one. */
export const barber: Furnish = (room) => {
  for (let v = 1; v < room.d - 1; v += 2) {
    room.fit('barber_chair', 1, v, 3)
  }
  room.lineUp(EAST, ['bench', 'potted_plant', 'bench'], 1)
  room.lineUp(NORTH, ['shelf', 'washbasin', 'washbasin'], 0)
}

/** A launderette: machines along both sides, a table to fold on, and a bench. */
export const launderette: Furnish = (room) => {
  for (let v = 0; v < room.d - 1; v += 1) {
    room.against(WEST, 'washing_machine', v)
    room.against(EAST, 'washing_machine', v)
  }
  room.fit('steel_table', Math.floor(room.w / 2) - 1, 2)
  room.fit('bench', Math.floor(room.w / 2) - 1, 4)
}

/** A bookshop: shelves along the sides and back to back in the middle, the till by the front. */
export const bookshop: Furnish = (room) => {
  room.lineUp(NORTH, Array<string>(Math.floor(room.w / 2)).fill('bookshelf'))
  room.lineUp(WEST, Array<string>(Math.floor((room.d - 2) / 2)).fill('bookshelf'), 1)
  for (let u = 3; u + 1 < room.w - 1; u += 3) {
    room.fit('bookshelf', u, 3, 2)
    room.fit('bookshelf', u, 2, 0)
  }
  room.fit('checkout', 1, room.d - 2)
}

/** A florist's: stalls of flowers, plants in pots along the sides, the till at the back. */
export const florist: Furnish = (room) => {
  room.fit('flower_stall', 1, 2)
  room.fit('flower_stall', 1, 4)
  room.fit('flower_stall', room.w - 3, 3)
  for (let v = 0; v < room.d - 1; v += 1) {
    room.against(v % 2 === 0 ? WEST : EAST, 'potted_plant', v)
  }
  room.against(NORTH, 'table', -1)
}

/** A clothes shop: racks in rows, figures in the window, the till at the back. */
export const clothesShop: Furnish = (room) => {
  for (let v = 2; v < room.d - 2; v += 2) {
    for (let u = 1; u + 1 < room.w - 1; u += 3) {
      room.fit('clothes_rack', u, v)
    }
  }
  room.against(SOUTH, 'mannequin', 0)
  room.against(SOUTH, 'mannequin/green', -1)
  room.against(NORTH, 'checkout', 0)
}

/** A café: a counter before the back, tables in the room. */
export const cafe: Furnish = (room) => {
  room.lineUp(NORTH, ['bar_shelf', 'fridge', 'bar_shelf'])
  room.fit('bar_counter', 0, 2)
  for (let v = 4; v + 1 < room.d; v += 3) {
    for (let u = 1; u + 1 < room.w; u += 3) {
      room.fit(room.dice.pick(['restaurant_table', 'restaurant_table/red']), u, v)
    }
  }
}

/** The kitchen of a restaurant or a canteen: ranges and fridges along the back, tables of steel in the middle. */
export const largeKitchen: Furnish = (room) => {
  room.lineUp(NORTH, ['kitchen_range', 'kitchen_range', 'fridge', 'fridge', 'shelf'])
  for (let v = 2; v < room.d - 1; v += 2) {
    for (let u = 1; u + 1 < room.w - 1; u += 3) {
      room.fit('steel_table', u, v)
    }
  }
}
