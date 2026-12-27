/**
 * A prison inside a high wall with watchtowers: three blocks of cells around the yard, the canteen, the infirmary, the
 * laundry, and the house of the lone cells, and in the east the building through which everybody comes in, with the
 * lock for vehicles beside it. The Enemies have blown two breaches, and hold the blocks, the yard, and the offices. The
 * Agents come from the road in the north-east, where the police have closed it.
 */
import { EAST, NORTH, SOUTH, type Side, WEST } from '../canvas.ts'
import type { Draft } from '../draft.ts'
import { both, largeKitchen, lined, officeRows, placed, rows, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

/**
 * A block of cells, 13 Tiles deep: the post of the guards at its left end, then a long hall with cells along both
 * sides, whose fronts are bars. One place in each row is no cell but a way out. Of every three cells two stand open.
 */
function cellBlock(house: Draft, floor: string, exits: readonly [back: number, front: number]): void {
  const count = Math.floor((house.w - 4) / 3)
  const names: string[] = []
  const rooms: Record<
    string,
    { box: readonly [number, number, number, number]; use?: (room: Draft) => void; front: Side; windows?: null }
  > = {}
  for (const [row, v, exit] of [
    ['back', 0, exits[0]],
    ['front', 9, exits[1]],
  ] as const) {
    for (let k = 0; k < count; k += 1) {
      const name = `${row} ${k}`
      const isWay = k === exit
      names.push(name)
      rooms[name] = {
        box: [4 + 3 * k, v, 3, 4],
        front: row === 'back' ? SOUTH : NORTH,
        ...(isWay ? { windows: null } : { use: placed([WEST, 'bunk_bed', 0], [EAST, 'toilet', 0]) }),
      }
    }
  }
  const isWay = (name: string) => name === `back ${exits[0]}` || name === `front ${exits[1]}`
  house.building({
    walls: 'concrete',
    inner: 'white_plaster',
    floor: 'sealed_concrete',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_barred_window',
    rooms: {
      post: {
        box: [0, 0, 4, 13],
        use: lined({ back: ['lockers'], left: ['desk', 'filing_cabinets', 'weapon_rack', 'table'] }),
        front: SOUTH,
      },
      hall: { box: [4, 4, 3 * count, 5], floor },
      ...rooms,
    },
    doors: [
      ['post', 'hall', [1, 2, 3], 'cell_door'],
      ['post', 'S', 2, 'steel_door'],
      ['hall', 'E', 2, 'steel_door'],
      ...names.map((name, k) => [name, 'hall', 1, isWay(name) || k % 3 !== 1 ? 'cell_doorway' : 'cell_door'] as const),
      [`back ${exits[0]}`, 'N', 1, 'steel_door'],
      [`front ${exits[1]}`, 'S', 1, 'steel_door'],
    ],
    faces: [
      ['post', 'hall', 'cell_bars'],
      ...names.filter((name) => !isWay(name)).map((name) => [name, 'hall', 'cell_bars'] as const),
    ],
  })
  for (let u = 8; u + 3 < house.w; u += 9) {
    house.put('table', u, 6)
    house.put('bench', u, 7, 2)
  }
}

export const prison: PlaceMapPlan = {
  id: 'prison',
  name: 'Prison',
  width: 100,
  height: 80,
  seed: 2118,
  ground: 'grass',
  enemies: 58,
  agents: 60,
  draw(map) {
    // The road in the east with the car park, and the ways inside the wall.
    map.road('along', 91)
    map.pave([86, 53, 5, 6], 'asphalt')
    map.pave([85, 62, 6, 13], 'asphalt')
    map.bays('along', 85, 62, [2, null, 2, 2])
    map.pave([86, 8, 5, 16], 'asphalt')
    map.paint([86, 34, 5, 8], 'paving')
    map.paint([6, 6, 78, 68], 'gravel')
    map.pave([63, 23, 5, 39], 'concrete_ground')
    map.pave([24, 22, 5, 38], 'concrete_ground')
    map.pave([29, 22, 34, 3], 'concrete_ground')
    map.pave([29, 55, 34, 3], 'concrete_ground')
    map.pave([68, 52, 6, 8], 'concrete_ground')

    // The yard: a court, weights, benches, and a tower over it, inside a fence.
    map.pave([29, 25, 34, 30], 'packed_earth')
    map.paint([32, 29, 14, 9], 'court_surface')
    map.put('basketball_hoop', 32, 33, 3)
    map.put('basketball_hoop', 45, 33, 1)
    map.row('weight_bench', 34, 44, 4, [3, 0])
    map.row('weight_bench', 34, 47, 4, [3, 0])
    map.row('bench', 32, 27, 4, [3, 0])
    map.row('table', 51, 29, 2, [4, 0])
    map.row('table', 51, 33, 2, [4, 0])
    map.row('bench', 51, 30, 2, [4, 0], 2)
    map.row('bench', 51, 34, 2, [4, 0], 2)
    map.put('watchtower', 48, 40)
    map.put('burnt_car/blackened', 53, 44)
    map.put('technical/coal', 50, 49)
    map.put('street_barricade', 58, 39, 1)
    map.put('street_barricade', 41, 51)
    map.put('lorry/coal', 31, 51)
    map.put('tire_stack', 57, 37)
    map.put('mattress', 47, 45, 1)
    map.put('crate_stack', 60, 27)
    map.put('crate_stack', 61, 27)
    map.ring('security_fence', [29, 25, 34, 30])
    map.gate([44, 25], [47, 25], 'security_gate')
    map.gate([44, 55], [47, 55], 'security_gate')
    map.gate([29, 38], [29, 41], 'security_gate')
    map.gate([63, 46], [63, 49], 'security_gate')
    map.gate([63, 29], [63, 31])
    map.gate([29, 50], [29, 52])

    // The three blocks of cells.
    cellBlock(map.part([29, 9, 34, 13], SOUTH), 'green_vinyl', [3, 5])
    cellBlock(map.part([29, 58, 34, 13], NORTH), 'white_vinyl', [6, 4])
    cellBlock(map.part([11, 22, 13, 34], EAST), 'grey_carpet', [5, 5])

    // The house of the lone cells, and the laundry with the workshop.
    map.building({
      walls: 'concrete',
      inner: 'white_plaster',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_barred_window',
      rooms: {
        walk: { box: [11, 14, 13, 3] },
        ...Object.fromEntries(
          [0, 1, 2, 3].map((k) => [
            `lone ${k}`,
            { box: [11 + 3 * k, 10, 3, 4] as const, use: placed([WEST, 'bed', 0]), front: SOUTH },
          ]),
        ),
        shower: { box: [23, 10, 1, 4], windows: null },
      },
      doors: [
        ...[0, 1, 2, 3].map((k) => [`lone ${k}`, 'walk', 1, 'steel_door'] as const),
        ['shower', 'walk', 0, 'doorway'],
        ['walk', 'S', 6, 'steel_door'],
        ['walk', 'E', 1, 'steel_door'],
        ['walk', 'W', 1, 'steel_door'],
      ],
    })
    map.building({
      walls: 'tan_brick',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: 'wall_with_barred_window',
      rooms: {
        laundry: {
          box: [10, 60, 9, 12],
          use: both(
            lined({
              left: ['washing_machine', 'washing_machine', 'washing_machine', 'washing_machine', 'washing_machine'],
              back: ['washing_machine', 'washing_machine', 'washing_machine'],
            }),
            rows(['table'], 3, 3, [3, 3]),
          ),
          front: SOUTH,
        },
        workshop: {
          box: [19, 60, 7, 12],
          floor: 'sealed_concrete',
          use: both(
            lined({ right: ['shelf', 'crate_shelving'], back: ['workbench'] }),
            placed([WEST, 'workbench', 6], [SOUTH, 'pallets', 5]),
          ),
          front: SOUTH,
        },
      },
      doors: [
        ['laundry', 'N', 4, 'steel_door'],
        ['laundry', 'workshop', 5],
        ['workshop', 'E', 3, 'steel_door'],
        ['workshop', 'N', 5, 'steel_door'],
        ['laundry', 'W', 8, 'steel_door'],
      ],
    })

    // The canteen with its kitchen, and the infirmary.
    map.building({
      walls: 'tan_brick',
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: 'wall_with_barred_window',
      rooms: {
        canteen: { box: [66, 9, 12, 13] },
        kitchen: { box: [78, 9, 6, 13], use: largeKitchen, front: SOUTH },
      },
      doors: [
        ['canteen', 'W', [4, 5], 'steel_door'],
        ['canteen', 'S', 3, 'steel_door'],
        ['canteen', 'kitchen', 3],
        ['canteen', 'kitchen', 9, 'doorway'],
        ['kitchen', 'S', 4, 'steel_door'],
        ['canteen', 'N', 9, 'steel_door'],
      ],
    })
    for (const v of [11, 14, 17]) {
      map.put('canteen_table', 68, v)
      map.put('canteen_table', 73, v)
    }
    map.put('serving_counter', 77, 13, 1)
    map.building({
      walls: 'white_plaster',
      floor: 'white_vinyl',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_barred_window',
      rooms: {
        ward: { box: [66, 62, 10, 12] },
        treatment: {
          box: [76, 62, 8, 5],
          use: both(
            lined({ back: ['medicine_racks', 'washbasin', 'specimen_fridge'] }),
            placed([EAST, 'hospital_bed', 2]),
          ),
          front: SOUTH,
        },
        doctor: { box: [76, 67, 8, 7], use: study, front: NORTH },
      },
      doors: [
        ['ward', 'N', 2, 'steel_door'],
        ['ward', 'W', 5, 'steel_door'],
        ['ward', 'treatment', 3, 'glass_door'],
        ['ward', 'doctor', 2],
        ['treatment', 'doctor', 5],
        ['treatment', 'N', 6, 'steel_door'],
      ],
    })
    for (const v of [63, 65, 70, 72]) {
      map.put('hospital_bed', 66, v)
    }
    for (const v of [63, 67, 71, 73]) {
      map.put('hospital_bed', 74, v, 2)
    }
    map.put('lab_bench', 70, 68)

    // The building of the entrance: whoever comes in passes the metal detectors, then the bars.
    map.building({
      walls: null,
      inner: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        visits: { box: [79, 26, 7, 8], floor: 'floor_tiles' },
        lobby: {
          box: [79, 34, 7, 8],
          floor: 'floor_tiles',
          use: both(lined({ left: ['seat_row/blue', 'seat_row/blue'] }), placed([EAST, 'reception_desk/dark', 5])),
          front: EAST,
        },
        control: { box: [79, 42, 7, 8], floor: 'blue_carpet', windows: 'wall_with_slit' },
        corridor: { box: [76, 26, 3, 24], floor: 'white_vinyl' },
        warden: { box: [68, 26, 8, 6], use: study, front: SOUTH },
        offices: { box: [68, 32, 8, 7], use: officeRows, front: SOUTH },
        arms: {
          box: [68, 39, 8, 5],
          floor: 'sealed_concrete',
          use: lined({ back: ['weapon_rack', 'weapon_rack', 'weapon_rack'], front: ['ammo_crates', 'arms_crate'] }),
          front: SOUTH,
          windows: null,
        },
        staff: {
          box: [68, 44, 8, 6],
          floor: 'floor_tiles',
          use: lined({ back: ['lockers', 'lockers', 'lockers'], left: ['sofa'], front: ['kitchen_counter', 'fridge'] }),
          front: SOUTH,
        },
      },
      doors: [
        ['lobby', 'E', [3, 4], 'glass_door'],
        ['lobby', 'corridor', [3, 4], 'cell_door'],
        ['lobby', 'visits', 2],
        ['lobby', 'control', 0, 'steel_door'],
        ['visits', 'corridor', 5, 'cell_door'],
        ['control', 'corridor', 5, 'steel_door'],
        ['warden', 'corridor', 3],
        ['offices', 'corridor', 3],
        ['arms', 'corridor', 2, 'steel_door'],
        ['arms', 'staff', 7, 'steel_door'],
        ['staff', 'corridor', 3],
        ['staff', 'W', 3, 'steel_door'],
        ['offices', 'W', 3, 'steel_door'],
        ['corridor', 'N', 1, 'steel_door'],
        ['corridor', 'S', 1, 'steel_door'],
      ],
      faces: [['lobby', 'corridor', 'cell_bars']],
    })
    map.gate([82, 36], [82, 39], 'metal_detector')
    map.run('glass_partition', [82, 34], [82, 42])
    map.row('screen_wall', 80, 42, 2, [3, 0])
    map.row('control_console', 80, 44, 2, [3, 0])
    map.put('control_console', 81, 47)
    map.row('table', 80, 28, 2, [3, 0])
    map.row('bench', 80, 27, 2, [3, 0])
    map.row('table', 80, 31, 2, [3, 0])

    // The lock for vehicles: two gates, of which only one is ever open.
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: null,
      tall: true,
      rooms: { lock: { box: [74, 52, 12, 8] } },
      doors: [
        ['lock', 'E', [2, 3, 4, 5], 'roller_door'],
        ['lock', 'W', [2, 3, 4, 5], 'roller_door'],
        ['lock', 'N', 4, 'steel_door'],
        ['lock', 'S', 4, 'steel_door'],
      ],
    })
    map.pave([74, 54, 12, 4], 'sealed_concrete')
    map.put('van', 78, 57)
    map.put('barrels', 74, 52)

    // The wall with its towers, the breaches, and the way out behind.
    map.gate([64, 6], [67, 6], 'high_wall_breach/concrete')
    map.gate([26, 74], [29, 74], 'high_wall_breach/concrete')
    map.gate([26, 6], [27, 6], 'steel_door/concrete')
    map.gate([6, 58], [6, 59], 'steel_door/concrete')
    map.gate([64, 74], [65, 74], 'steel_door/concrete')
    map.run('perimeter_wall', [84, 26], [84, 6], [6, 6], [6, 74], [84, 74], [84, 60])
    map.run('perimeter_wall', [82, 50], [82, 52])
    for (const [u, v] of [
      [7, 7],
      [7, 71],
      [81, 7],
      [25, 11],
    ] as const) {
      map.put('watchtower', u, v)
    }
    map.put('rubble', 64, 7)
    map.put('rubble', 67, 3)
    map.put('rubble', 27, 70)
    map.put('rubble', 30, 76)

    // What the Enemies came in, inside the southern breach and on the lane.
    map.put('van/coal', 64, 34, 1)
    map.put('technical/coal', 68, 54, 2)
    map.put('street_barricade', 25, 34)
    map.put('street_barricade', 64, 42)

    // The police at their cordon, and the fields around.
    map.put('police_car', 91, 25, 0)
    map.put('police_car', 94, 27, 1)
    map.put('police_car', 87, 9, 1)
    map.put('ambulance', 87, 16, 1)
    map.put('fire_engine', 92, 11, 1)
    map.row('police_barrier', 90, 33, 3, [2, 0])
    map.put('lamp_post', 97, 24)
    map.put('lamp_post', 90, 45)
    map.put('lamp_post', 90, 70)
    map.put('flagpole', 88, 32)
    map.put('signpost', 89, 51)
    map.scatter([0, 0, 85, 6], ['tree', 'bush', 'bush', 'small_tree'], 0.07)
    map.scatter([0, 6, 6, 68], ['tree', 'bush', 'bush', 'small_tree'], 0.09)
    map.scatter([0, 74, 90, 6], ['tree', 'bush', 'bush', 'small_tree'], 0.07)
    map.scatter([96, 32, 4, 48], ['tree', 'bush', 'small_tree'], 0.12)

    map.agents([86, 8, 14, 12])
    map.enemies(
      [36, 14, 8, 1],
      [48, 16, 8, 1],
      [36, 64, 8, 1],
      [50, 62, 8, 1],
      [16, 30, 1, 8],
      [18, 44, 1, 7],
      [36, 40, 5, 2],
      [50, 37, 5, 2],
      [55, 47, 4, 3],
      [38, 32, 4, 2],
      [70, 41, 5, 1],
      [70, 47, 4, 2],
      [12, 15, 6, 1],
      [21, 64, 2, 4],
      [68, 66, 5, 2],
    )
  },
}
