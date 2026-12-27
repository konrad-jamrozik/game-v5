/**
 * The headquarters of the Agency, inside a wall. The main building stands in the middle of a ring road: its core is the
 * operations room with a corridor all around it, a lobby of glass lies before that, and two wings hold the laboratory,
 * the infirmary, the armoury, and the briefing room, and the dormitory, the canteen, the cells, and the offices. In the
 * west is the training ground, in the east the motor pool, in the north two landing pads and the aerials, and in the
 * south the main gate with its gatehouse, the car park, and a garden for the fallen. The Agents are in the core. The
 * Enemies have broken in on three sides: through the main gate, through a breach in the west, and at the motor pool.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import type { Draft } from '../draft.ts'
import { both, dormitory, largeKitchen, lined, officeRows, placed, racks, rows } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

/** The laboratory: benches in rows, and along the Walls what a sample goes through. */
const laboratory = both(
  lined({
    back: ['glove_box', 'fume_cupboard', 'fume_cupboard', 'glove_box'],
    left: ['specimen_fridge', 'specimen_fridge', 'washbasin'],
  }),
  rows(['lab_bench'], 4, 2, [2, 3]),
  placed([EAST, 'bioreactor', 0], [WEST, 'server_rack', 5]),
)

/** The infirmary: beds with their heads to both long sides, and the medicine at the far end. */
const infirmary = (room: Draft): void => {
  for (let u = 1; u < room.d - 1; u += 3) {
    room.against(WEST, 'hospital_bed', u)
    room.against(EAST, 'hospital_bed', u)
  }
  room.lineUp(NORTH, ['medicine_racks', 'washbasin', 'specimen_fridge'])
}

export const agencyHeadquarters: PlaceMapPlan = {
  id: 'agency_headquarters',
  name: 'Headquarters of the Agency',
  width: 120,
  height: 96,
  seed: 2121,
  ground: 'grass',
  enemies: 99,
  agents: 80,
  draw(map) {
    // The way in from the south, the ring road, and the way out in the east.
    map.road('along', 57, 5, 70, 96)
    map.road('along', 26, 5, 16, 71)
    map.road('along', 89, 5, 16, 71)
    map.road('across', 16, 5, 26, 94)
    map.road('across', 66, 5, 26, 94)
    map.road('across', 40, 5, 94, 120)

    mainBuilding(map)
    training(map)
    motorPool(map)
    gate(map)
    north(map)

    // The wall, its gates, and the breach that the Enemies have blown.
    map.gate([57, 91], [62, 91], 'boom_barrier')
    map.gate([115, 40], [115, 45], 'security_gate')
    map.gate([5, 43], [5, 48])
    map.gate([59, 5], [61, 5], 'steel_gateway/green')
    map.gate([84, 91], [86, 91], 'steel_gateway/green')
    map.gate([5, 12], [5, 14], 'steel_gateway/green')
    map.ring('perimeter_wall', [5, 5, 110, 86])
    for (const [u, v] of [
      [2, 41],
      [6, 48],
      [3, 48],
    ] as const) {
      map.put('rubble/concrete', u, v)
    }
    for (const [u, v] of [
      [6, 6],
      [113, 6],
      [6, 89],
      [113, 89],
      [31, 14],
      [87, 14],
      [31, 72],
      [87, 72],
    ] as const) {
      map.put('floodlight_tower', u, v)
    }

    // Trees outside the wall and on the lawns.
    const wood = ['tree', 'oak_tree', 'pine', 'bush']
    map.scatter([0, 0, 120, 5], wood, 0.13)
    map.scatter([0, 91, 120, 5], wood, 0.13)
    map.scatter([0, 5, 5, 86], wood, 0.13)
    map.scatter([115, 5, 5, 86], wood, 0.13)
    const lawn = ['tree', 'oak_tree', 'birch_tree', 'small_tree', 'bush', 'bush/flowers']
    map.scatter([6, 6, 24, 9], lawn, 0.09)
    map.scatter([6, 81, 40, 9], lawn, 0.1)
    map.scatter([23, 72, 8, 18], lawn, 0.1)
    map.scatter([64, 72, 32, 18], lawn, 0.05)
    map.scatter([68, 6, 26, 9], lawn, 0.09)

    // The Agents are in the operations room and in the corridor around it.
    map.agents([51, 35, 18, 11], [48, 38, 3, 6], [69, 38, 3, 6])
    map.enemies(
      [63, 76, 4, 3],
      [51, 74, 4, 3],
      [48, 83, 3, 4],
      [72, 79, 5, 3],
      [37, 78, 3, 5],
      [7, 43, 3, 5],
      [14, 38, 4, 3],
      [12, 59, 5, 3],
      [12, 74, 5, 2],
      [106, 41, 5, 2],
      [108, 35, 4, 3],
      [104, 50, 3, 6],
      [105, 29, 4, 3],
      [100, 64, 6, 2],
      [102, 79, 6, 2],
    )
  },
}

/** The main building: two wings, the core with the operations room, and the lobby before it. */
function mainBuilding(map: Draft): void {
  map.paint([31, 21, 3, 45], 'paving')
  map.paint([86, 21, 3, 45], 'paving')
  map.paint([34, 62, 52, 4], 'paving')
  map.paint([48, 56, 24, 6], 'paving')
  map.paint([48, 26, 24, 6], 'terracotta_paving')
  map.paint([57, 21, 6, 5], 'paving')

  const wing = {
    walls: 'white_plaster',
    floor: 'white_vinyl',
    roof: { shape: 'flat', material: 'roof_membrane' },
    windows: 'wall_with_large_window',
  } as const
  map.building({
    ...wing,
    rooms: {
      laboratory: { box: [34, 26, 14, 9], use: laboratory, front: SOUTH },
      infirmary: { box: [34, 35, 14, 8], floor: 'green_vinyl', use: infirmary, front: EAST },
      armoury: {
        box: [34, 43, 14, 6],
        floor: 'steel_deck',
        use: both(
          lined({
            left: ['weapon_rack', 'weapon_rack'],
            right: ['weapon_rack', 'weapon_rack'],
            back: ['lockers', 'lockers', 'lockers'],
          }),
          rows(['arms_crate', 'ammo_crates', 'shelf'], 2, 3, [2, 3]),
        ),
        front: EAST,
        windows: 'wall_with_barred_window',
      },
      'west corridor': { box: [34, 49, 14, 3], floor: 'marble_floor' },
      briefing: { box: [34, 52, 14, 10], floor: 'blue_carpet' },
    },
    doors: [
      ['laboratory', 'E', 7, 'glass_door'],
      ['laboratory', 'infirmary', 3],
      ['laboratory', 'W', 4, 'steel_door'],
      ['infirmary', 'E', [3, 4]],
      ['armoury', 'E', 2, 'steel_door'],
      ['armoury', 'west corridor', 4, 'steel_door'],
      ['west corridor', 'W', 1, 'glass_door'],
      ['west corridor', 'E', [0, 1, 2], 'glass_door'],
      ['briefing', 'west corridor', [2, 11]],
      ['briefing', 'S', 11, 'glass_door'],
    ],
    faces: [
      ['laboratory', 'E', 'wall', [6, 9]],
      ['infirmary', 'E', 'wall'],
      ['armoury', 'E', 'wall'],
      ['briefing', 'E', 'wall', [0, 4]],
    ],
  })
  map.building({
    ...wing,
    rooms: {
      dormitory: { box: [72, 26, 14, 9], floor: 'dark_floorboards', use: dormitory, front: SOUTH },
      canteen: { box: [72, 35, 8, 8], floor: 'floor_tiles', use: rows(['canteen_table'], 4, 3, [1, 1]), front: WEST },
      kitchen: { box: [80, 35, 6, 8], floor: 'floor_tiles', use: largeKitchen, front: SOUTH },
      interrogation: { box: [72, 43, 5, 6], floor: 'sealed_concrete', windows: null },
      'cell hall': { box: [77, 46, 9, 3], floor: 'sealed_concrete' },
      'cell 1': {
        box: [77, 43, 3, 3],
        floor: 'sealed_concrete',
        use: placed([WEST, 'mattress', 0], [EAST, 'toilet', 0]),
        front: SOUTH,
      },
      'cell 2': {
        box: [80, 43, 3, 3],
        floor: 'sealed_concrete',
        use: placed([WEST, 'mattress', 0], [EAST, 'toilet', 0]),
        front: SOUTH,
      },
      'cell 3': {
        box: [83, 43, 3, 3],
        floor: 'sealed_concrete',
        use: placed([WEST, 'mattress', 0], [EAST, 'toilet', 0]),
        front: SOUTH,
        windows: null,
      },
      'east corridor': { box: [72, 49, 14, 3], floor: 'marble_floor' },
      offices: { box: [72, 52, 14, 10], floor: 'grey_carpet', use: officeRows, front: NORTH },
    },
    doors: [
      ['dormitory', 'W', 7],
      ['dormitory', 'canteen', 3],
      ['dormitory', 'E', 4, 'steel_door'],
      ['canteen', 'W', [3, 4]],
      ['canteen', 'kitchen', 3, 'doorway'],
      ['kitchen', 'E', 4],
      ['interrogation', 'W', 2, 'steel_door'],
      ['interrogation', 'cell hall', 1, 'steel_door'],
      ['cell hall', 'east corridor', 4, 'steel_door'],
      ['cell 1', 'cell hall', 1, 'cell_door'],
      ['cell 2', 'cell hall', 1, 'cell_door'],
      ['cell 3', 'cell hall', 1, 'cell_doorway'],
      ['east corridor', 'E', 1, 'glass_door'],
      ['east corridor', 'W', [0, 1, 2], 'glass_door'],
      ['offices', 'east corridor', [2, 11]],
      ['offices', 'S', 2, 'glass_door'],
    ],
    faces: [
      ['dormitory', 'W', 'wall', [6, 9]],
      ['canteen', 'W', 'wall'],
      ['interrogation', 'W', 'wall'],
      ['cell 1', 'cell hall', 'cell_bars'],
      ['cell 2', 'cell hall', 'cell_bars'],
      ['cell 3', 'cell hall', 'cell_bars'],
      ['offices', 'W', 'wall', [0, 4]],
    ],
  })
  for (const [u, side] of [
    [36, NORTH],
    [44, NORTH],
    [75, NORTH],
    [82, NORTH],
  ] as const) {
    map.put('bench', u, 49, side)
  }
  map.put('potted_plant', 40, 51)
  map.put('potted_plant', 79, 51)
  map.put('table', 73, 45)
  map.put('screen_wall', 73, 43)
  map.put('utility_cabinet', 85, 46, 1)

  // The briefing room, whose screen hangs at its western end.
  map.put('screen_wall', 34, 54, 3)
  map.put('screen_wall', 34, 57, 3)
  map.put('lectern', 36, 53, 3)
  for (const u of [39, 41, 43]) {
    map.put('seat_row/blue', u, 54, 1)
    map.put('seat_row/blue', u, 57, 1)
  }

  // The core: the operations room, and the corridor that goes all around it.
  map.building({
    walls: 'white_plaster',
    floor: 'grey_carpet',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_high_window',
    tall: true,
    rooms: {
      ring: {
        box: [
          [48, 32, 24, 3],
          [48, 35, 3, 11],
          [69, 35, 3, 11],
          [48, 46, 24, 3],
        ],
      },
      operations: { box: [51, 35, 18, 11], floor: 'blue_carpet' },
    },
    doors: [
      ['operations', 'ring/N', [8, 9], 'glass_door'],
      ['operations', 'ring/S', [2, 3], 'glass_door'],
      ['operations', 'ring/S', [14, 15], 'glass_door'],
      ['operations', 'ring/W', [5, 6], 'glass_door'],
      ['operations', 'ring/E', [5, 6], 'glass_door'],
      ['ring', 'N', [4, 5], 'glass_door'],
      ['ring', 'N', [18, 19], 'glass_door'],
      ['ring', 'S', [4, 5], 'metal_detector'],
      ['ring', 'S', [18, 19], 'metal_detector'],
    ],
  })
  for (const u of [52, 55, 61, 64]) {
    map.put('screen_wall', u, 35)
  }
  for (const u of [53, 56, 61, 64]) {
    map.put('control_console', u, 38)
    map.put('control_console', u, 43)
  }
  map.put('conference_table', 57, 40)
  map.put('map_table', 53, 40)
  map.put('map_table', 64, 40)
  map.put('server_rack', 51, 35)
  map.put('server_rack', 51, 36, 3)
  map.put('server_rack', 68, 35)
  map.put('server_rack', 68, 36, 1)
  map.put('whiteboard', 58, 45, 2)
  map.put('potted_plant', 48, 32)
  map.put('potted_plant', 71, 32)
  map.put('vending_machine/blue', 58, 46)
  map.put('vending_machine', 59, 46)
  map.put('notice_board', 61, 46)

  // The lobby under its roof of glass.
  map.building({
    walls: 'white_plaster',
    floor: 'marble_floor',
    roof: { shape: 'flat', material: 'roof_glass' },
    windows: null,
    tall: true,
    rooms: { lobby: { box: [48, 49, 24, 7] } },
    doors: [['lobby', 'S', [10, 11, 12, 13], 'glass_door']],
    faces: [['lobby', 'S', 'shopfront']],
  })
  map.put('reception_desk/white', 57, 51)
  map.put('reception_desk/white', 60, 51)
  map.put('potted_plant', 56, 51)
  map.put('potted_plant', 63, 51)
  map.put('seat_row/blue', 50, 55, 2)
  map.put('seat_row/blue', 53, 55, 2)
  map.put('seat_row/blue', 64, 55, 2)
  map.put('seat_row/blue', 67, 55, 2)
  map.put('statue/marble', 59, 53)

  // Before the lobby: the stone with the emblem, flags, and beds of flowers; behind the core: a terrace.
  map.put('emblem_stone', 58, 62)
  for (const u of [54, 65]) {
    map.put('flagpole', u, 62)
    map.put('flower_bed/golden', u - 1, 59)
  }
  for (const u of [49, 51, 66, 68]) {
    map.put('hedge', u, 57)
    map.put('hedge', u + 1, 57)
  }
  map.put('bench', 50, 60, 0)
  map.put('bench', 68, 60, 0)
  map.row('bollards', 48, 65, 12, [2, 0])
  for (const u of [50, 65]) {
    map.put('cafe_table/blue', u, 28)
    map.put('cafe_table', u + 3, 28)
  }
  map.put('planter/flowers', 58, 30)
  map.put('planter/flowers', 60, 30)
  for (const v of [24, 29, 34, 39, 44, 54, 59]) {
    map.put(v % 2 === 0 ? 'small_tree' : 'lamp_post', 32, v)
    map.put(v % 2 === 0 ? 'small_tree' : 'lamp_post', 87, v)
  }
}

/** The west: a shooting range, a course of obstacles, a court, and the gym. */
function training(map: Draft): void {
  map.paint([7, 21, 18, 10], 'packed_earth')
  for (const v of [22, 24, 26, 28]) {
    map.put('shooting_target', 7, v, 3)
    map.put('table', 21, v, 1)
  }
  map.run('fence', [5, 21], [25, 21], [25, 31], [5, 31])
  map.gate([25, 24], [25, 27])
  map.gate([14, 31], [17, 31])
  map.wild([8, 34, 16, 20], 'dirt')
  map.put('obstacle_wall', 15, 35, 1)
  map.put('obstacle_wall', 15, 48, 1)
  map.put('obstacle_wall', 21, 42, 1)
  map.put('balance_beam', 18, 36)
  map.put('balance_beam', 9, 52)
  map.put('balance_beam', 17, 52)
  map.put('dragons_teeth', 10, 38)
  map.put('dragons_teeth', 10, 41, 1)
  for (const [u, v] of [
    [18, 39],
    [19, 40],
    [18, 41],
    [18, 46],
    [19, 47],
    [18, 48],
    [12, 46],
    [12, 48],
    [11, 47],
  ] as const) {
    map.put('tire_stack', u, v)
  }
  map.put('crate_stack', 12, 35)
  map.put('crate', 13, 35)
  map.put('pallets', 22, 50)
  map.put('scaffolding', 21, 38)
  map.put('technical/coal', 9, 44, 0)
  map.track(
    [
      [0, 45.5],
      [8, 45.5],
      [15, 45.5],
    ],
    4,
    'dirt',
  )
  map.paint([8, 56, 16, 10], 'court_surface')
  map.put('basketball_hoop', 8, 60, 3)
  map.put('basketball_hoop', 23, 60, 1)
  map.put('bench', 11, 55, 0)
  map.put('bench', 18, 55, 0)
  map.building({
    walls: 'tan_brick',
    floor: 'floorboards',
    roof: { shape: 'gable', material: 'roof_green_steel' },
    windows: 'wall_with_high_window',
    rooms: {
      gym: { box: [8, 69, 12, 10] },
      lockers: {
        box: [20, 69, 5, 10],
        floor: 'floor_tiles',
        use: lined({
          back: ['lockers', 'lockers'],
          left: [],
          right: ['shower', 'shower', 'shower', 'washbasin', 'washbasin'],
        }),
        front: SOUTH,
      },
    },
    doors: [
      ['gym', 'N', [5, 6]],
      ['gym', 'S', 3],
      ['gym', 'lockers', 4],
      ['lockers', 'E', 7],
    ],
  })
  map.row('weight_bench', 9, 71, 3, [0, 2])
  map.row('treadmill', 17, 70, 1, [0, 2], 0)
  map.put('treadmill', 17, 77)
  map.put('punching_bag', 16, 72)
  map.put('punching_bag', 16, 75)
  map.put('bench', 13, 78, 2)
  map.paint([13, 66, 2, 3], 'paving')
  map.paint([25, 75, 1, 3], 'paving')
}

/** The east: the motor pool with its hall, its fuel, and its vehicles, the guard house at the gate, and the stores. */
function motorPool(map: Draft): void {
  map.pave([94, 45, 5, 22], 'concrete_ground')
  map.pave([99, 63, 15, 10], 'concrete_ground')
  map.pave([94, 25, 13, 15], 'concrete_ground')
  map.building({
    walls: 'corrugated',
    floor: 'sealed_concrete',
    roof: { shape: 'flat', material: 'roof_aluminium' },
    windows: 'wall_with_high_window',
    tall: true,
    rooms: {
      hall: { box: [99, 47, 11, 16] },
      parts: {
        box: [110, 47, 4, 16],
        use: lined({ right: ['shelf', 'shelf', 'workbench', 'shelf', 'shelf', 'tire_stack', 'tire_stack'] }),
        front: SOUTH,
      },
    },
    doors: [
      ['hall', 'W', [1, 2, 3], 'roller_door'],
      ['hall', 'W', [6, 7, 8], 'roller_door'],
      ['hall', 'W', [12, 13, 14], 'roller_door'],
      ['hall', 'N', 9],
      ['hall', 'S', 8],
      ['hall', 'parts', [2, 12]],
      ['parts', 'S', 1],
    ],
  })
  map.pave([99, 47, 11, 16], 'sealed_concrete')
  map.put('car_lift', 103, 47)
  map.put('car_lift/coal', 103, 53)
  map.put('van/navy', 104, 59)
  map.put('workbench/steel', 109, 51, 1)
  map.put('tire_stack', 109, 57)
  map.put('tire_stack', 109, 58)
  map.put('barrels/blue', 100, 57)

  // The fuel, under a roof of its own.
  map.shelter([96, 28, 7, 5], 'roof_aluminium')
  for (const u of [96, 102]) {
    for (const v of [28, 32]) {
      map.put('porch_post/steel', u, v)
    }
  }
  map.put('fuel_pump', 98, 30)
  map.put('fuel_pump/blue', 100, 30)
  map.put('storage_tank/grey', 109, 25)
  map.put('fuel_truck/tan', 97, 35)
  map.put('fuel_drums', 104, 26)

  // The guard house at the eastern gate.
  map.building({
    walls: 'white_plaster',
    floor: 'floor_tiles',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_window',
    rooms: {
      guards: {
        box: [107, 34, 7, 5],
        use: lined({ back: ['lockers', 'weapon_rack', 'desk'], left: ['table'] }),
        front: SOUTH,
      },
    },
    doors: [
      ['guards', 'S', 3],
      ['guards', 'W', 2],
    ],
  })

  // The vehicles of the Agency in their bays, and those of the Enemies.
  map.bays('across', 95, 68, [null, null, null, null, null, null])
  for (const u of [96, 102, 105]) {
    map.put('van/navy', u, 68, u === 102 ? 1 : 3)
  }
  map.put('sedan/coal', 111, 68, 3)
  map.put('armoured_car/white', 95, 48, 1)
  map.put('military_truck', 107, 40, 2)
  map.put('technical/coal', 100, 42, 2)
  map.put('van/coal', 95, 60, 3)

  // The stores.
  map.building({
    walls: 'concrete',
    floor: 'sealed_concrete',
    roof: { shape: 'flat', material: 'roof_corrugated' },
    windows: 'wall_with_high_window',
    rooms: {
      store: {
        box: [97, 76, 12, 11],
        use: racks(['crate_shelving/grey', 'crate_shelving'], ['crate_stack', 'arms_crate']),
        front: SOUTH,
      },
      cold: {
        box: [109, 76, 5, 11],
        use: lined({
          right: ['medicine_pallet', 'medicine_pallet/blue', 'medicine_pallet'],
          back: ['specimen_fridge', 'specimen_fridge'],
        }),
        front: SOUTH,
      },
    },
    doors: [
      ['store', 'N', [4, 5, 6], 'roller_door'],
      ['store', 'W', 5, 'steel_door'],
      ['store', 'cold', 5, 'steel_door'],
      ['cold', 'S', 1, 'steel_door'],
    ],
  })
  map.pave([99, 73, 9, 3], 'concrete_ground')
  map.put('forklift', 105, 73)
  map.put('dumpster', 97, 75, 2)
}

/** The south: the main gate and its gatehouse, the car park of the visitors, and the garden for the fallen. */
function gate(map: Draft): void {
  map.paint([55, 71, 2, 20], 'paving')
  map.paint([62, 71, 2, 20], 'paving')
  map.building({
    walls: 'white_plaster',
    floor: 'floor_tiles',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_window',
    rooms: {
      visitors: {
        box: [47, 80, 8, 4],
        use: both(placed([EAST, 'security_counter', 0]), lined({ back: ['seat_row/grey', 'potted_plant'] })),
        front: SOUTH,
      },
      guards: {
        box: [47, 84, 8, 5],
        use: lined({ left: ['weapon_rack', 'lockers'], front: ['desk', 'desk', 'control_console'] }),
        front: NORTH,
      },
    },
    doors: [
      ['visitors', 'E', 2, 'glass_door'],
      ['visitors', 'W', 1, 'glass_door'],
      ['visitors', 'guards', 2],
      ['guards', 'E', 2],
    ],
  })
  map.put('guard_booth/concrete', 62, 87)
  map.put('flagpole', 62, 73)
  map.put('flagpole', 56, 73)
  map.pave([37, 71, 4, 14], 'asphalt')
  map.bays('along', 32, 72, [2, null, 0, 2])
  map.bays('along', 41, 72, [0, 0, null, 2])
  map.paint([46, 80, 1, 3], 'paving')
  map.put('military_truck', 58, 78, 3)
  map.put('technical/coal', 60, 72, 3)
  map.put('van/coal', 57, 85, 3)
  map.put('street_barricade', 57, 75)

  // The garden for the fallen: a statue among hedges, benches, and trees in rows.
  map.paint([68, 75, 16, 12], 'gravel')
  map.paint([64, 80, 4, 2], 'gravel')
  map.paint([75, 71, 2, 4], 'gravel')
  map.paint([84, 80, 2, 2], 'gravel')
  map.paint([84, 82, 2, 9], 'gravel')
  map.put('statue', 75, 80)
  for (const [u, v] of [
    [72, 78],
    [78, 78],
    [72, 83],
    [78, 83],
  ] as const) {
    map.put('flower_bed/pink', u, v)
  }
  map.put('bench', 75, 77, 0)
  map.put('bench', 75, 84, 2)
  for (const u of [68, 70, 80, 82]) {
    map.put('hedge', u, 75)
    map.put('hedge', u + 1, 75)
    map.put('hedge', u, 86)
    map.put('hedge', u + 1, 86)
  }
  for (const v of [77, 84]) {
    map.put('tree', 69, v)
    map.put('tree', 82, v)
  }
}

/** The north: two landing pads, and the aerials behind a fence of their own. */
function north(map: Draft): void {
  for (const u of [33, 47]) {
    map.paint([u, 6, 11, 9], 'asphalt')
    for (const v of [6, 14]) {
      map.paint([u, v, 1, 1], 'hazard_floor')
      map.paint([u + 10, v, 1, 1], 'hazard_floor')
    }
  }
  map.paint([50, 8, 1, 5], 'white_vinyl')
  map.paint([54, 8, 1, 5], 'white_vinyl')
  map.paint([51, 10, 3, 1], 'white_vinyl')
  map.put('helicopter', 34, 9)
  map.put('luggage_trolley', 45, 12)
  map.put('fuel_drums', 45, 7, 1)
  map.paint([59, 5, 2, 11], 'gravel')

  map.paint([96, 7, 17, 15], 'gravel')
  map.ring('security_fence', [96, 7, 17, 15])
  map.gate([96, 17], [96, 19], 'security_gate')
  map.gate([102, 22], [104, 22], 'security_gate')
  map.pave([94, 17, 2, 2], 'gravel')
  map.put('radome', 98, 9)
  map.put('radar/white', 104, 9)
  map.put('radio_mast', 109, 9)
  map.row('satellite_dish', 104, 14, 3, [3, 0])
  map.put('generator/white', 98, 15)
  map.building({
    walls: 'concrete',
    floor: 'sealed_concrete',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_window',
    rooms: {
      signals: {
        box: [105, 16, 7, 5],
        use: lined({
          back: ['server_rack', 'server_rack', 'server_rack'],
          right: ['control_console'],
          front: ['desk'],
        }),
        front: SOUTH,
      },
    },
    doors: [
      ['signals', 'W', 3],
      ['signals', 'S', 4],
    ],
  })
}
