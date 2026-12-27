/**
 * The kinds of place that the plan of a settlement puts on its Combat map. Each is drawn in a Frame whose front faces the road it
 * belongs to, and everything in it stands where it would stand for a reason: a line goes all around what it closes and
 * has gates, cars stand on drives and in stalls, and bins and dumpsters stand against the back Walls of the buildings.
 */
import {
  EAST,
  FREE,
  NORTH,
  SOUTH,
  WEST,
  type Canvas,
  type EdgeName,
  type Frame,
  type Rect,
  type Side,
} from './canvas.ts'
import { raise, type BuildingPlan, type Part, type Use } from './buildings.ts'

/** What is left to do in a place once every building and every line of the Combat map stands. */
export type Later = () => void

const CARS = ['sedan', 'hatchback', 'pickup', 'sedan', 'hatchback', 'van'] as const
const CAR_COLOURS = ['navy', 'white', 'mustard', 'green', 'silver', 'coal', 'blue'] as const

/** A car that lies across the Frame at even `turns` and along it at odd ones. */
export function car(frame: Frame, u: number, v: number, turns: number): boolean {
  const { dice } = frame.canvas
  const kind = dice.pick(CARS)
  return frame.put(kind, u, v, turns, kind === 'van' ? null : dice.pick(CAR_COLOURS))
}

const TILED = { shape: 'gable', material: 'roof_tiles' } as const
const SLATE = { shape: 'gable', material: 'roof_slate' } as const
const GRAVEL = { shape: 'flat', material: 'roof_gravel' } as const
const STEEL = { shape: 'gable', material: 'roof_corrugated' } as const

const HOUSE_WALLS = ['white_plaster', 'cream_plaster', 'tan_brick', null, 'fieldstone'] as const
const GARDEN_LINES: readonly EdgeName[] = [
  { kind: 'picket_fence' },
  { kind: 'split_rail_fence' },
  { kind: 'garden_wall', variant: 'fieldstone' },
  { kind: 'hedge_bank' },
  { kind: 'fence' },
]

/**
 * A house on its own ground, 14 to 20 Tiles wide and 17 to 22 deep: a line all around it, a drive with a car on it, a
 * path from the gate to the front Door, flowers under the front windows, and a back garden with a shed and a bed.
 */
export function house(frame: Frame): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  const mirrored = dice.chance(0.5)
  /** The column of something `across` Tiles wide, with the drive on the left or, mirrored, on the right. */
  const at = (u: number, across = 1) => (mirrored ? w - u - across : u)
  frame.paint(0, 0, w, d, 'grass')
  const wide = Math.min(11, w - 7)
  const v0 = d - 4 - 7
  const wing = v0 >= 8 && dice.chance(0.6)
  const parts: Part[] = [[at(5, wide), v0, wide, 7]]
  if (wing) {
    parts.push([at(5 + wide - 5, 5), v0 - 4, 5, 4])
  }
  const doorAt = at(5 + Math.floor(wide / 2))
  const furnish = raise(frame, {
    parts,
    variant: dice.pick(HOUSE_WALLS),
    roof: dice.pick([TILED, TILED, SLATE]),
    floor: 'floorboards',
    use: 'home',
    longestRoom: 6,
    doors: [
      { side: SOUTH, at: doorAt },
      { side: NORTH, at: at(6) },
    ],
  })
  frame.enclose(dice.pick(GARDEN_LINES), [NORTH, EAST, WEST])
  frame.enclose({ kind: 'picket_fence' }, [SOUTH])
  frame.gate(SOUTH, at(1, 3), 3)
  frame.gate(SOUTH, doorAt, 1, { kind: 'wooden_gate', variant: 'white' })
  frame.paint(at(1, 3), v0, 3, d - v0, 'gravel')
  frame.drive(at(1, 3), v0, 3, d - v0)
  frame.paint(doorAt, d - 4, 1, 4, 'paving')
  frame.keep(doorAt, d - 4, 1, 4)
  return () => {
    furnish()
    // The drive: the car stands beside the house, clear of the gate.
    car(frame, at(1, 2), v0 + 1, 1)
    for (const u of [doorAt - 3, doorAt + 2]) {
      frame.put('flower_bed', u, d - 4, 0, dice.pick(['pink', 'golden']))
    }
    frame.put('mailbox', doorAt + 1, d - 1, 2)
    frame.put('small_tree', at(w - 2), d - 2)
    // The back garden: the shed in its corner, a vegetable bed, and a tree.
    frame.put('garden_shed', at(1, 2), 1, 0, dice.pick(['barn_red', 'white']))
    if (v0 >= 5) {
      frame.put('vegetable_rows', at(w - 4, 3), 1)
      frame.put(dice.pick(['oak_tree', 'birch_tree', 'tree']), at(6), 1)
      frame.put('woodpile', at(3, 1), v0, 1)
      frame.put('bin', at(4), v0 + 1, 1)
    }
  }
}

const TOWN_WALLS = ['white_plaster', 'cream_plaster', 'tan_brick', null] as const

/**
 * A terrace of three or so buildings 9 Tiles deep that stand Wall to Wall along the street, with a walled court
 * behind them. The court is entered from both ends, so that it is a way through and never a blind one.
 */
export function terrace(frame: Frame, uses: readonly Use[]): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  const deep = 9
  const court = d - deep
  frame.paint(0, 0, w, court, 'cobbles')
  const each = Math.floor(w / uses.length)
  const looks = dice.shuffle(TOWN_WALLS)
  const later: Later[] = []
  uses.forEach((use, k) => {
    const u = k * each
    const wide = k === uses.length - 1 ? w - u : each
    const blind: Side[] = []
    if (k > 0) {
      blind.push(WEST)
    }
    if (k < uses.length - 1) {
      blind.push(EAST)
    }
    const middle = Math.floor(wide / 2)
    later.push(
      raise(frame, {
        parts: [[u, court, wide, deep]],
        variant: looks[k % looks.length] ?? null,
        roof: use === 'home' ? TILED : GRAVEL,
        floor: use === 'home' ? 'floorboards' : 'floor_tiles',
        use,
        longestRoom: 6,
        blind,
        shopfront: use === 'shop',
        doors: [
          { side: SOUTH, at: u + middle },
          { side: NORTH, at: u + 2 },
        ],
      }),
      () => {
        // Against the back Wall, beside the back Door.
        const back = u + 4
        if (use === 'shop') {
          frame.put('dumpster', back, court - 1, 2)
          frame.put('crate_stack', back + 3, court - 1, 2)
        } else if (use === 'office') {
          frame.put('dumpster', back, court - 1, 2)
          frame.put('bike_rack', back + 2, court - 1, 2)
        } else {
          frame.put('bin', back, court - 1, 2)
          frame.put('potted_plant', back + 2, court - 1, 2)
        }
      },
    )
  })
  const wall: EdgeName = { kind: 'garden_wall', variant: 'tan_brick' }
  frame.enclose(wall, [NORTH])
  for (const side of [EAST, WEST] as const) {
    for (let v = 0; v < court; v += 1) {
      frame.line(side === WEST ? 0 : w - 1, v, side, wall)
    }
    frame.gate(side, 1, 2)
  }
  return () => {
    for (const each of later) {
      each()
    }
    // Along the court's own Wall, across from the back Doors.
    for (let u = 3; u + 2 < w - 2; u += 6) {
      if (dice.chance(0.6)) {
        frame.put(dice.pick(['planter', 'pallets', 'crate', 'bench']), u, 0)
      }
    }
  }
}

/**
 * A market square: a fountain at its middle, two rows of stalls that face one another along the way through it,
 * benches that face the fountain, and trees and lamp posts at even distances along its rim.
 */
export function square(frame: Frame): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  frame.paint(0, 0, w, d, 'paving')
  frame.paint(3, 3, w - 6, d - 6, 'cobbles')
  const cu = Math.floor(w / 2)
  const cv = Math.floor(d / 2)
  frame.paint(cu - 4, cv - 4, 9, 9, 'paving')
  return () => {
    frame.put('fountain', cu - 1, cv - 1, 0, 'granite')
    frame.put('bench', cu - 4, cv - 1, 3)
    frame.put('bench', cu + 4, cv - 1, 1)
    for (const v of [cv - 9, cv + 9]) {
      const facing = v < cv ? 0 : 2
      const colour = v < cv ? null : 'green'
      for (let u = 4; u + 1 < w - 4; u += 4) {
        frame.put('market_stall', u, v, facing, colour)
        if (dice.chance(0.5)) {
          frame.put('crate', u + 2, v, facing)
        }
      }
    }
    for (let v = cv - 4; v <= cv + 4; v += 4) {
      frame.put('cafe_table', 3, v, 0, 'red')
      frame.put('cafe_table', w - 5, v, 0, 'blue')
    }
    for (let u = 1; u < w; u += 6) {
      if (Math.abs(u - cu) > 2) {
        frame.put('street_planter_tree', u, 1)
      }
      frame.put('street_planter_tree', u, d - 2)
    }
    for (const [u, v] of [
      [4, 1],
      [w - 5, 1],
      [4, d - 2],
      [w - 5, d - 2],
    ] as const) {
      frame.put('lamp_post', u, v)
    }
    frame.put('statue', cu - 1, 1, 0)
    frame.put('kiosk', cu + 3, d - 2, 2)
  }
}

/**
 * A public building with two wings, e.g. a town hall or a school, behind an iron fence: a forecourt with a path from
 * the gate to its front Door, planters in pairs along the path, and a gate at the back.
 */
export function hall(frame: Frame, use: Use, variant: string | null): Later {
  const { w, d } = frame
  const cu = Math.floor(w / 2)
  frame.paint(0, 0, w, d, 'grass')
  const right = w - 4
  const front = d - 11
  // The wings stand at both ends of the main part and reach farther toward the back; a porch stands out in front.
  const parts: Part[] = [
    [3, 3, 7, front - 3],
    [right - 6, 3, 7, front - 3],
    [10, front - 9, right - 16, 9],
  ]
  const furnish = raise(frame, {
    parts,
    variant,
    roof: GRAVEL,
    floor: 'floor_tiles',
    use,
    longestRoom: 8,
    window: 'wall_with_large_window',
    doors: [
      { side: SOUTH, at: cu },
      { side: NORTH, at: 6 },
      { side: NORTH, at: right - 3 },
    ],
  })
  frame.enclose({ kind: 'iron_fence' })
  frame.gate(SOUTH, cu - 2, 4)
  frame.gate(NORTH, cu - 1, 2, { kind: 'steel_gate' })
  frame.paint(cu - 2, front, 4, d - front, 'paving')
  frame.paint(3, front, w - 6, 2, 'paving')
  frame.paint(10, 0, right - 16, front - 9, 'paving')
  frame.keep(cu - 2, front, 4, d - front)
  return () => {
    furnish()
    for (let v = front + 3; v < d - 1; v += 3) {
      frame.put('planter', cu - 5, v, 0, 'flowers')
      frame.put('planter', cu + 3, v, 0, 'flowers')
    }
    for (const u of [3, w - 5]) {
      frame.put('bench', u, front + 3)
      frame.put('tree', u, d - 3)
      frame.put('tree', u, d - 6)
    }
    frame.put('bike_rack', w - 8, front + 3)
    // The yard between the wings.
    frame.put('dumpster', 11, front - 10, 2)
    frame.put('bin', 14, front - 10, 2)
    frame.put('potted_plant', right - 8, front - 10, 2)
  }
}

/**
 * A walled compound, at least 36 Tiles wide and 34 deep: one wide gate in the middle of its front with a guard booth
 * and sandbags inside it that cover the gate from both sides, barracks and a store that face one another across the
 * drive, the command building at its head, trucks drawn up beside the drive, and a second gate at the back.
 */
export function compound(frame: Frame): Later {
  const { w, d } = frame
  const cu = Math.floor(w / 2)
  frame.paint(0, 0, w, d, 'gravel')
  frame.drive(0, 0, w, d)
  const deep = d - 20
  const raised = [
    raise(frame, {
      parts: [[3, 11, 9, deep]],
      variant: 'concrete',
      roof: GRAVEL,
      floor: 'sealed_concrete',
      use: 'barracks',
      longestRoom: 8,
      doors: [
        { side: EAST, at: 13 },
        { side: EAST, at: 9 + deep },
      ],
    }),
    raise(frame, {
      parts: [[w - 12, 11, 9, deep]],
      variant: 'corrugated',
      roof: STEEL,
      floor: 'sealed_concrete',
      use: 'store',
      longestRoom: 10,
      doors: [
        { side: WEST, at: 7 + deep, count: 2, kind: 'roller_door' },
        { side: SOUTH, at: w - 8 },
      ],
    }),
    raise(frame, {
      parts: [[cu - 7, 3, 14, 7]],
      variant: 'concrete',
      roof: GRAVEL,
      floor: 'sealed_concrete',
      use: 'office',
      longestRoom: 7,
      window: 'wall_with_barred_window',
      doors: [
        { side: SOUTH, at: cu },
        { side: NORTH, at: cu - 3 },
      ],
    }),
  ]
  frame.enclose({ kind: 'wall', variant: 'concrete' })
  frame.gate(SOUTH, cu - 2, 4)
  frame.gate(NORTH, w - 9, 2, { kind: 'steel_gate' })
  frame.paint(cu - 2, 10, 4, d - 10, 'concrete_ground')
  frame.keep(cu - 1, 10, 2, d - 10)
  return () => {
    for (const each of raised) {
      each()
    }
    frame.put('guard_booth', cu + 2, d - 3, 0, 'concrete')
    for (const [from, back] of [
      [cu - 8, cu - 8],
      [cu + 4, cu + 7],
    ] as const) {
      for (let u = from; u < from + 4; u += 1) {
        frame.put('sandbags', u, d - 7)
      }
      frame.put('sandbags', back, d - 6)
    }
    frame.put('military_truck', cu - 6, 12, 1, 'camouflage')
    frame.put('military_truck', cu + 3, 12, 1, 'camouflage')
    frame.put('container', 2, d - 3, 0, 'green')
    frame.put('container', w - 8, d - 3, 0, 'green')
    frame.put('watchtower', 0, 0)
    frame.put('watchtower', w - 2, 0)
    frame.put('floodlight_tower', 0, d - 1)
    frame.put('floodlight_tower', w - 1, d - 1)
    // Beside the store and the barracks, along their Walls.
    frame.put('ammo_crates', w - 13, 12, 1, 'wood')
    frame.put('fuel_drums', w - 13, 14, 1, 'military')
    frame.put('crate_stack', 12, 11 + Math.floor(deep / 2), 3)
    frame.put('crate', 12, 12 + Math.floor(deep / 2), 3)
    frame.put('generator', cu - 10, 4, 1)
  }
}

/**
 * A warehouse in a fenced yard, at least 20 Tiles wide and 24 deep: the building along the back with its roller doors
 * to the yard, a van backed up to one, containers in rows at one side, and stacked goods along the front Wall.
 */
export function warehouse(frame: Frame, variant: string | null): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  frame.paint(0, 0, w, d, 'concrete_ground')
  frame.drive(0, 0, w, d)
  const furnish = raise(frame, {
    parts: [[3, 3, w - 6, 11]],
    variant,
    roof: STEEL,
    floor: 'sealed_concrete',
    use: 'store',
    longestRoom: 14,
    window: 'wall_with_high_window',
    doors: [
      { side: SOUTH, at: 7, count: 3, kind: 'roller_door' },
      { side: SOUTH, at: 15, count: 3, kind: 'roller_door' },
      { side: SOUTH, at: w - 6 },
      { side: NORTH, at: Math.floor(w / 2) },
    ],
  })
  frame.enclose({ kind: 'fence' })
  frame.gate(SOUTH, 6, 5)
  frame.gate(NORTH, w - 5, 2, { kind: 'steel_gate' })
  return () => {
    furnish()
    if (w >= 26) {
      frame.put('van', 16, 15, 1)
    }
    for (let v = d - 3; v >= 17; v -= 3) {
      frame.put(dice.chance(0.3) ? 'container_stack' : 'container', w - 7, v, 0)
    }
    frame.put('forklift', 12, 16, 0)
    for (const u of [4, 5, 11, 12, 20, 21].filter((each) => each < w - 6)) {
      frame.put(dice.pick(['pallets', 'crate_stack', 'crate']), u, 14)
    }
    frame.put('dumpster', 1, 8, 1)
    frame.put('barrels', 2, 11, 1)
    frame.put('skip_container', 1, d - 4, 0, 'rusted')
  }
}

/**
 * A farmstead, at least 20 Tiles wide and 26 deep: the house at the front, the barn across the yard from it with its
 * doors to the yard, a silo beside the barn, the tractor before it, and a wide gate at the front and at the back.
 */
export function farmstead(frame: Frame): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  frame.paint(0, 0, w, d, 'grass')
  frame.paint(12, 1, w - 13, d - 1, 'dirt')
  frame.drive(12, 1, w - 13, d - 1)
  const raised = [
    raise(frame, {
      parts: [
        [2, d - 11, 10, 7],
        [2, d - 15, 5, 4],
      ],
      variant: dice.pick(['fieldstone', 'white_plaster', null]),
      roof: SLATE,
      floor: 'floorboards',
      use: 'home',
      longestRoom: 6,
      doors: [
        { side: SOUTH, at: 7 },
        { side: EAST, at: d - 8 },
      ],
    }),
    raise(frame, {
      parts: [[w - 13, 3, 11, 9]],
      variant: 'green_corrugated',
      roof: { shape: 'gable', material: 'roof_green_steel' },
      floor: 'packed_earth',
      use: 'barn',
      longestRoom: 12,
      window: 'wall_with_high_window',
      doors: [
        { side: SOUTH, at: w - 9, count: 3, kind: 'roller_door' },
        { side: WEST, at: 6 },
      ],
    }),
  ]
  frame.enclose({ kind: 'split_rail_fence' })
  frame.gate(SOUTH, 14, 4)
  frame.gate(NORTH, w - 16, 2, { kind: 'wooden_gate' })
  return () => {
    for (const each of raised) {
      each()
    }
    frame.put('tractor', w - 6, 14, 0, 'red')
    frame.put('hay_wagon', w - 6, d - 5)
    frame.put('silo', w - 17, 6, 0, 'galvanized')
    frame.put('haystack', w - 3, d - 8)
    frame.put('round_bale', w - 3, 13, 0)
    frame.put('well', 14, d - 9, 0)
    frame.put('woodpile', 8, d - 12, 2)
    // The kitchen garden behind the house.
    frame.put('vegetable_rows', 1, 1)
    frame.put('vegetable_rows', 5, 1)
    frame.put('vegetable_rows', 1, 4)
    frame.put('vegetable_rows', 5, 4)
    frame.put('chicken_coop', 1, 8, 3)
    frame.put('oak_tree', 1, d - 2)
    frame.put('flower_bed', 3, d - 4)
    frame.put('flower_bed', 9, d - 4)
    frame.put('mailbox', 13, d - 1, 2)
    frame.put('water_trough', w - 13, 12, 0)
  }
}

/** The lines that close a field. */
const FIELD_LINES: readonly EdgeName[] = [{ kind: 'split_rail_fence' }, { kind: 'stone_wall' }, { kind: 'hedge_bank' }]

/** Closes a field, with a gate of 2 Edges in the middle of each side that `sides` names. */
function closeField(frame: Frame, line: EdgeName | undefined, sides: readonly Side[]): void {
  frame.enclose(line ?? frame.canvas.dice.pick(FIELD_LINES))
  for (const side of sides) {
    const length = side === NORTH || side === SOUTH ? frame.w : frame.d
    frame.gate(side, Math.floor(length / 2) - 1, 2, { kind: 'wooden_gate' })
  }
}

/** A field of a crop in blocks of 6 by 6 Tiles with lanes 2 Tiles wide between them and along its rim. */
export function crops(
  frame: Frame,
  crop: 'corn_field' | 'wheat_field',
  gates: readonly Side[],
  line?: EdgeName,
): Later {
  const { w, d } = frame
  frame.paint(0, 0, w, d, 'soil')
  closeField(frame, line, gates)
  const starts = (length: number) => {
    const blocks = Math.floor((length - 2) / 8)
    const first = Math.floor((length - (blocks * 8 - 2)) / 2)
    return Array.from({ length: blocks }, (_, k) => first + k * 8)
  }
  return () => {
    for (const v of starts(d)) {
      for (const u of starts(w)) {
        for (const [a, b] of [
          [0, 0],
          [3, 0],
          [0, 3],
          [3, 3],
        ] as const) {
          frame.put(crop, u + a, v + b)
        }
      }
    }
    frame.put('scarecrow', Math.floor(w / 2), 1)
  }
}

/** A pasture: round bales in rows where the hay was cut, a trough by the gate, and a few trees along its rim. */
export function pasture(frame: Frame, gates: readonly Side[], line?: EdgeName): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  frame.paint(0, 0, w, d, 'grass')
  closeField(frame, line, gates)
  return () => {
    for (let v = 4; v < d - 3; v += 5) {
      for (let u = 4; u < w - 4; u += 6) {
        if (dice.chance(0.8)) {
          frame.put('round_bale', u, v, 0, 'straw')
        }
      }
    }
    frame.put('water_trough', Math.floor(w / 2) + 3, d - 2, 2, 'fieldstone')
    for (const [u, v] of [
      [1, 1],
      [w - 2, 1],
      [1, d - 2],
      [w - 2, d - 2],
    ] as const) {
      frame.put(dice.pick(['oak_tree', 'tree', 'birch_tree']), u, v)
    }
    for (let k = 0; k < (w * d) / 90; k += 1) {
      const isAlong = dice.chance(0.5)
      const u = isAlong ? dice.int(1, w - 2) : dice.pick([0, w - 1])
      const v = isAlong ? dice.pick([0, d - 1]) : dice.int(1, d - 2)
      frame.put(dice.pick(['bush', 'bush', 'small_tree']), u, v)
    }
  }
}

/** A park: two paths that cross at a statue, benches along them, trees in rows beside them, and a hedge around it. */
export function park(frame: Frame): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  const cu = Math.floor(w / 2)
  const cv = Math.floor(d / 2)
  frame.paint(0, 0, w, d, 'grass')
  frame.paint(cu - 1, 0, 3, d, 'paving')
  frame.paint(0, cv - 1, w, 3, 'paving')
  frame.paint(cu - 3, cv - 3, 7, 7, 'paving')
  frame.keep(cu - 1, 0, 3, cv - 3)
  frame.keep(cu - 1, cv + 4, 3, d - cv - 4)
  frame.keep(0, cv - 1, cu - 3, 3)
  frame.keep(cu + 4, cv - 1, w - cu - 4, 3)
  return () => {
    frame.put('statue', cu, cv)
    for (const [u, v, turns] of [
      [cu - 3, cv - 3, 0],
      [cu + 2, cv - 3, 0],
      [cu - 3, cv + 3, 2],
      [cu + 2, cv + 3, 2],
    ] as const) {
      frame.put('flower_bed', u, v, turns, dice.pick(['pink', 'golden']))
    }
    // Along the paths: a bench with its back to the lawn, then a lamp post, then a tree, again and again.
    for (let v = 2; v < d - 2; v += 3) {
      const step = ['bench', 'tree', 'lamp_post', 'tree'][Math.floor(v / 3) % 4] ?? 'tree'
      if (Math.abs(v - cv) > 4) {
        frame.put(step, cu - 2, v, 3)
        frame.put(step === 'lamp_post' ? 'bin' : step, cu + 2, v, 1)
      }
    }
    for (let u = 2; u < w - 2; u += 3) {
      const step = ['bench', 'tree', 'bin', 'tree'][Math.floor(u / 3) % 4] ?? 'tree'
      if (Math.abs(u - cu) > 4) {
        frame.put(step, u, cv - 2, 0)
        frame.put(step === 'bin' ? 'tree' : step, u, cv + 2, 2)
      }
    }
    // The hedge around it, open where the paths leave it.
    for (let u = 0; u < w; u += 1) {
      if (Math.abs(u - cu) > 2) {
        frame.put('hedge', u, 0)
        frame.put('hedge', u, d - 1)
      }
    }
    for (let v = 1; v < d - 1; v += 1) {
      if (Math.abs(v - cv) > 2) {
        frame.put('hedge', 0, v)
        frame.put('hedge', w - 1, v)
      }
    }
    // A few trees on each lawn.
    for (let k = 0; k < (w * d) / 60; k += 1) {
      frame.put(dice.pick(['tree', 'birch_tree', 'small_tree', 'bush']), dice.int(2, w - 3), dice.int(2, d - 3))
    }
  }
}

/** A car park: rows of stalls 3 Tiles wide along its back and its front, with a lane between them. */
export function carPark(frame: Frame): Later {
  const { canvas, w, d } = frame
  const { dice } = canvas
  frame.paint(0, 0, w, d, 'asphalt')
  frame.drive(0, 0, w, d)
  return () => {
    for (let u = 1; u + 1 < w; u += 3) {
      if (dice.chance(0.7)) {
        car(frame, u, 1, 1)
      }
    }
    for (const u of [0, w - 1]) {
      frame.put('lamp_post', u, 0)
    }
  }
}

/** Woods: trees close together, thinner toward the rim, with bushes, stumps, and fallen logs between them. */
export function woods(canvas: Canvas, rect: Rect): Later {
  const { dice } = canvas
  const own: (readonly [number, number])[] = []
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    for (let x = rect.x; x < rect.x + rect.w; x += 1) {
      if (canvas.has(x, y) && canvas.use[canvas.at(x, y)] === FREE && canvas.start[canvas.at(x, y)] === 0) {
        own.push([x, y])
      }
    }
  }
  const inside = (x: number, y: number) =>
    Math.min(x === 0 ? 9 : x - rect.x, y === 0 ? 9 : y - rect.y, rect.x + rect.w - 1 - x, rect.y + rect.h - 1 - y)
  // The floor of the woods, in patches.
  for (let k = 0; k < own.length / 90; k += 1) {
    const [cx, cy] = dice.pick(own)
    const r = dice.int(2, 4)
    for (const [x, y] of own) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + dice.int(-3, 3)) {
        canvas.ground[canvas.at(x, y)] = 'soil'
      }
    }
  }
  return () => {
    for (const [x, y] of dice.shuffle(own)) {
      const share = Math.min(1, (inside(x, y) + 1) / 4) * 0.17
      if (dice.chance(share)) {
        const kind = dice.pick([
          'tree',
          'pine',
          'pine',
          'tree',
          'birch_tree',
          'oak_tree',
          'small_tree',
          'bush',
          'bush',
          'bramble',
          'tree_stump',
          'fallen_log',
          'rock',
        ])
        canvas.put(kind, x, y, dice.int(0, 1), null, (index) => canvas.use[index] === FREE)
      }
    }
  }
}

/** The open land between the places: a tree, a bush, or a boulder here and there, in small groups. */
export function meadow(canvas: Canvas): void {
  const { dice, width, height } = canvas
  const isFree = (index: number) => canvas.use[index] === FREE
  for (let k = 0; k < (width * height) / 260; k += 1) {
    const [cx, cy] = [dice.int(0, width - 1), dice.int(0, height - 1)]
    if (!isFree(canvas.at(cx, cy))) {
      continue
    }
    const group = dice.pick([
      ['boulder', 'rock', 'bush'],
      ['tree', 'bush', 'bush'],
      ['oak_tree', 'small_tree'],
      ['bramble', 'bush', 'rock'],
      ['pine', 'pine', 'tree_stump'],
    ])
    for (const kind of group) {
      canvas.put(kind, cx + dice.int(-2, 2), cy + dice.int(-2, 2), 0, null, isFree)
    }
  }
}

export type { BuildingPlan }
