/**
 * The temple of the cult in an autumn wood, inside one high wall: the great hall with its idol, a cloister of cells to
 * the west of it with the dormitory and the refectory, and to the east the house of the leader, the armoury, and the
 * yard of the vehicles. A way between columns leads from the main gate to the doors of the hall. The Agents come from
 * the wood in the south-west, where the wall has fallen in one place.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, bedroom, both, dormitory, largeKitchen, lined, livingRoom, placed, racks, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const temple: PlaceMapPlan = {
  id: 'temple',
  name: 'Temple',
  width: 100,
  height: 80,
  seed: 2117,
  ground: 'grass',
  enemies: 57,
  agents: 60,
  draw(map) {
    // The wood, the track before the gate, the way between the columns, and the courts.
    for (const [u, v, ru, rv] of [
      [7, 12, 8, 12],
      [6, 44, 7, 14],
      [30, 3, 18, 4],
      [72, 3, 16, 4],
      [94, 20, 6, 14],
      [95, 62, 6, 9],
      [24, 68, 12, 5],
    ] as const) {
      map.patch(u, v, ru, rv, 'fallen_leaves')
    }
    map.track(
      [
        [0, 75],
        [30, 74],
        [70, 74],
        [100, 76],
      ],
      4,
      'packed_earth',
    )
    map.paint([47, 53, 7, 21], 'paving')
    map.paint([36, 53, 11, 13], 'gravel')
    map.paint([54, 53, 11, 13], 'gravel')
    map.pave([65, 45, 21, 17], 'packed_earth')
    map.pave([86, 49, 8, 5], 'packed_earth')
    map.pave([90, 54, 4, 20], 'packed_earth')
    map.pave([64, 66, 17, 7], 'gravel')

    // The great hall: columns along both sides, pews before the altar, and the idol over it.
    map.building({
      walls: 'sandstone',
      floor: 'marble_floor',
      roof: { shape: 'gable', material: 'roof_copper' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { nave: { box: [37, 20, 27, 28] } },
      doors: [
        ['nave', 'S', [11, 12, 13, 14, 15]],
        ['nave', 'W', 4],
        ['nave', 'W', [21, 22]],
        ['nave', 'E', 4],
        ['nave', 'E', [21, 22]],
        ['nave', 'N', 6],
        ['nave', 'N', 20],
      ],
      faces: [
        ['nave', 'N', 'wall_with_banner', [9, 18]],
        ['nave', 'W', 'wall_with_banner', [9, 11]],
        ['nave', 'W', 'wall_with_banner', [15, 17]],
        ['nave', 'E', 'wall_with_banner', [9, 11]],
        ['nave', 'E', 'wall_with_banner', [15, 17]],
      ],
    })
    map.paint([49, 26, 3, 22], 'red_carpet')
    map.paint([44, 20, 13, 6], 'red_carpet')
    map.put('idol', 49, 20)
    map.put('altar', 49, 25)
    map.put('throne', 46, 21)
    map.put('lectern', 54, 25)
    for (const [u, v] of [
      [47, 24],
      [53, 24],
      [44, 21],
      [56, 21],
      [48, 28],
      [52, 28],
    ] as const) {
      map.put('brazier', u, v)
    }
    for (const v of [23, 27, 31, 35, 39, 43]) {
      map.put('stone_column', 41, v)
      map.put('stone_column', 59, v)
    }
    for (const v of [30, 32, 34, 36, 38, 42, 44]) {
      for (const u of [43, 46, 52, 55]) {
        map.put('pew', u, v)
      }
    }
    // The porch before its doors.
    map.building({
      walls: 'sandstone',
      floor: 'marble_floor',
      roof: { shape: 'gable', material: 'roof_copper' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { porch: { box: [43, 48, 15, 5] } },
      doors: [
        ['porch', 'S', [5, 6, 7, 8, 9], 'high_opening'],
        ['porch', 'W', 2],
        ['porch', 'E', 2],
      ],
    })
    map.put('brazier', 47, 48)
    map.put('brazier', 53, 48)
    map.put('leaflet_table', 44, 48)
    map.put('leaflet_table', 55, 48)

    // Behind the hall: the robes, the inner room, and the treasury.
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'dark_floorboards',
      roof: { shape: 'flat', material: 'roof_tiles' },
      windows: 'wall_with_high_window',
      rooms: {
        robes: {
          box: [39, 12, 8, 8],
          use: lined({ back: ['wardrobe', 'wardrobe', 'wardrobe', 'wardrobe'], left: ['bench', 'clothes_rack'] }),
          front: SOUTH,
        },
        inner: {
          box: [47, 12, 7, 8],
          floor: 'red_carpet',
          use: placed([NORTH, 'altar', 2, 1], [WEST, 'brazier', 1], [EAST, 'brazier', 1], [WEST, 'bookshelf', 4]),
          front: SOUTH,
          windows: null,
        },
        treasury: {
          box: [54, 12, 8, 8],
          floor: 'sealed_concrete',
          use: both(
            lined({ back: ['deposit_boxes', 'deposit_boxes', 'safe', 'safe'], right: ['shelf', 'shelf', 'shelf'] }),
            placed([WEST, 'gold_trolley', 5, 1]),
          ),
          front: SOUTH,
          windows: null,
        },
      },
      doors: [
        ['robes', 'inner', 3],
        ['inner', 'treasury', 3, 'vault_door'],
        ['robes', 'W', 4],
        ['inner', 'N', 5],
        ['treasury', 'E', 5, 'steel_door'],
      ],
    })

    // The cloister: a garden inside a walk under tiles on pillars, with the cells of the brothers along its west side.
    map.paint([19, 23, 18, 20], 'terracotta_paving')
    map.wild([22, 26, 12, 14], 'grass')
    map.paint([27, 26, 2, 14], 'gravel')
    map.paint([22, 32, 12, 2], 'gravel')
    map.shelter([19, 23, 18, 3], 'roof_tiles')
    map.shelter([19, 40, 18, 3], 'roof_tiles')
    map.shelter([19, 26, 3, 14], 'roof_tiles')
    map.shelter([34, 26, 3, 14], 'roof_tiles')
    for (const v of [27, 30, 35, 38]) {
      map.put('pillar/sandstone', 21, v)
      map.put('pillar/sandstone', 34, v)
    }
    for (const u of [21, 24, 31, 34]) {
      map.put('pillar/sandstone', u, 25)
      map.put('pillar/sandstone', u, 40)
    }
    map.put('well', 27, 32)
    for (const [u, v] of [
      [23, 28],
      [30, 28],
      [23, 36],
      [30, 36],
    ] as const) {
      map.put('flower_bed', u, v)
      map.put('hedge', u + (u === 23 ? 0 : 1), v + 1)
    }
    map.put('small_tree', 25, 30)
    map.put('small_tree', 30, 34)
    map.put('bench', 24, 38)
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'floorboards',
      roof: { shape: 'flat', material: 'roof_tiles' },
      windows: 'wall_with_high_window',
      rooms: Object.fromEntries(
        [0, 1, 2, 3, 4].map((k) => [
          `cell ${k}`,
          {
            box: [14, 23 + 4 * k, 5, 4] as const,
            use: placed([NORTH, 'bed', 0], [WEST, k % 2 === 0 ? 'desk' : 'shelf', 2], [SOUTH, 'bed', 1]),
            front: EAST,
          },
        ]),
      ),
      doors: [0, 1, 2, 3, 4].map((k) => [`cell ${k}`, 'E', k % 2 === 0 ? 1 : 2] as const),
    })
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        dormitory: { box: [18, 15, 13, 8], use: dormitory, front: SOUTH },
        washroom: {
          box: [31, 15, 6, 8],
          floor: 'floor_tiles',
          use: lined({
            right: ['washbasin', 'washbasin', 'washbasin', 'shower', 'shower'],
            left: ['toilet', 'toilet'],
          }),
          front: SOUTH,
          windows: 'wall_with_high_window',
        },
      },
      doors: [
        ['dormitory', 'S', [5, 6]],
        ['dormitory', 'W', 4],
        ['dormitory', 'washroom', 4],
        ['washroom', 'S', 3],
        ['dormitory', 'N', 6],
      ],
    })
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        refectory: { box: [14, 43, 14, 8] },
        kitchen: { box: [28, 43, 8, 8], use: largeKitchen, front: SOUTH },
      },
      doors: [
        ['refectory', 'N', [6, 7]],
        ['refectory', 'S', 4],
        ['refectory', 'kitchen', 3],
        ['kitchen', 'S', 5],
        ['kitchen', 'E', 5],
        ['kitchen', 'N', 6],
      ],
    })
    for (const u of [16, 20, 24]) {
      map.put('canteen_table', u, 45)
      map.put('canteen_table', u, 48)
    }

    // The house of the leader, who has a pool of their own.
    map.building({
      walls: 'white_plaster',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_copper' },
      windows: 'wall_with_large_window',
      rooms: {
        salon: { box: [68, 12, 9, 8], floor: 'red_carpet', use: livingRoom, front: SOUTH },
        study: { box: [77, 12, 7, 5], use: study, front: SOUTH },
        bedroom: { box: [77, 17, 7, 6], floor: 'blue_carpet', use: bedroom, front: WEST },
        bath: { box: [68, 20, 4, 3], floor: 'marble_floor', use: bathroom, front: NORTH },
        hall: { box: [72, 20, 5, 3], floor: 'marble_floor' },
      },
      doors: [
        ['salon', 'hall', [1, 2], 'doorway'],
        ['salon', 'W', 4, 'glass_door'],
        ['salon', 'study', 3],
        ['study', 'bedroom', 3],
        ['hall', 'bedroom', 1],
        ['hall', 'bath', 1],
        ['hall', 'S', [1, 2], 'glass_door'],
        ['study', 'N', 5],
      ],
    })
    map.paint([66, 23, 20, 10], 'terracotta_paving')
    map.put('swimming_pool', 73, 26)
    map.put('sun_lounger', 80, 26, 1)
    map.put('sun_lounger', 80, 28, 1)
    map.put('potted_plant', 68, 24)
    map.put('potted_plant', 84, 24)
    map.put('palm_tree', 71, 30)
    map.put('barbecue', 83, 30)
    map.gate([65, 33], [67, 33])
    map.run('hedge_bank', [64, 33], [69, 33])

    // The armoury, and the yard of the vehicles.
    map.building({
      walls: 'fieldstone',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_slate' },
      windows: 'wall_with_barred_window',
      rooms: {
        arms: {
          box: [69, 33, 10, 11],
          use: racks(
            ['missile_crates', 'crate_shelving/grey'],
            ['weapon_rack', 'weapon_rack', 'arms_crate', 'weapon_rack'],
          ),
          front: SOUTH,
        },
        workshop: {
          box: [79, 33, 7, 11],
          use: lined({
            back: ['workbench', 'workbench'],
            right: ['weapon_rack', 'arms_crate', 'shelf', 'shelf'],
            left: ['steel_table', 'crate_stack'],
          }),
          front: SOUTH,
        },
      },
      doors: [
        ['arms', 'S', [3, 4], 'roller_door/concrete'],
        ['arms', 'N', 7, 'steel_door'],
        ['arms', 'workshop', 5, 'steel_door'],
        ['workshop', 'S', 3, 'steel_door'],
      ],
    })
    map.put('lorry/coal', 66, 46)
    map.put('technical/coal', 77, 47, 2)
    map.put('van/coal', 66, 57)
    map.put('van/coal', 73, 57)
    map.put('technical/coal', 80, 58, 2)
    map.put('fuel_drums/military', 84, 45)
    map.put('fuel_drums/military', 84, 46)
    map.put('tire_stack', 65, 60)
    map.put('crate_stack', 65, 52)
    map.put('crate_stack', 65, 53)

    // The way to the hall, between columns with fires, and the statues of the founders.
    for (const v of [55, 59, 63]) {
      map.put('stone_column/weathered', 45, v)
      map.put('stone_column/weathered', 55, v)
      map.put('brazier', 45, v + 1)
      map.put('brazier', 55, v + 1)
    }
    map.put('statue', 40, 57)
    map.put('statue', 59, 57)
    map.put('flagpole/purple', 43, 54)
    map.put('flagpole/purple', 57, 54)
    map.put('hedge', 37, 62)
    map.row('hedge', 38, 64, 4, [1, 0])
    map.row('hedge', 59, 64, 4, [1, 0])
    map.put('bench', 38, 60)
    map.put('bench', 61, 60)

    // The garden of the kitchen, by the place where the wall has fallen.
    map.paint([16, 54, 18, 7], 'soil')
    map.row('vegetable_rows', 17, 54, 5, [3, 0])
    map.row('vegetable_rows', 17, 58, 3, [3, 0])
    map.put('garden_shed', 31, 59)
    map.put('beehives', 28, 60)
    map.put('chicken_coop', 32, 52)
    map.put('water_trough', 27, 58)

    // The wall, its gates, and the breach.
    map.gate([47, 66], [54, 66], 'high_gate/sandstone')
    map.gate([86, 49], [86, 54], 'security_gate')
    map.gate([14, 56], [14, 59], 'high_wall_breach/sandstone')
    map.gate([30, 8], [32, 8], 'high_gate/sandstone')
    map.gate([64, 8], [66, 8], 'high_gate/sandstone')
    map.gate([86, 27], [86, 29], 'high_gate/sandstone')
    map.gate([14, 20], [14, 21], 'high_gate/sandstone')
    map.run(
      'high_wall/sandstone',
      [14, 8],
      [86, 8],
      [86, 62],
      [64, 62],
      [64, 66],
      [36, 66],
      [36, 62],
      [14, 62],
      [14, 8],
    )
    map.put('rubble', 11, 57)
    map.put('rubble', 15, 58)

    // The lot of those who come to pray.
    map.put('bus', 66, 67)
    map.car(66, 71)
    map.car(73, 71)
    map.put('signpost', 46, 71)

    // The gardens behind the hall and in the west, and the wood.
    map.put('statue', 49, 9)
    for (const u of [40, 43, 55, 58]) {
      map.put('hedge', u, 10)
    }
    map.put('bench', 45, 10)
    map.put('bench', 53, 10)
    map.scatter([15, 9, 22, 5], ['birch_tree/autumn', 'bush', 'small_tree'], 0.07)
    map.scatter([64, 9, 4, 14], ['bush', 'small_tree'], 0.08)
    map.scatter([64, 34, 5, 11], ['bush', 'small_tree', 'birch_tree/autumn'], 0.08)
    for (const [name, u, v] of [
      ['oak_tree/autumn', 2, 67],
      ['oak_tree/autumn', 8, 70],
      ['birch_tree/autumn', 5, 72],
      ['birch_tree/autumn', 12, 67],
      ['oak_tree/autumn', 3, 78],
      ['pine', 11, 79],
      ['boulder', 5, 68],
      ['boulder', 10, 72],
      ['rock', 1, 71],
      ['fallen_log', 8, 74],
    ] as const) {
      map.put(name, u, v)
    }
    const wild = [
      'oak_tree/autumn',
      'oak_tree/autumn',
      'birch_tree/autumn',
      'birch_tree/autumn',
      'pine',
      'bush',
      'bramble',
      'rock',
    ]
    map.scatter([0, 0, 100, 8], wild, 0.14)
    map.scatter([0, 8, 14, 58], wild, 0.14)
    map.scatter([86, 8, 14, 41], wild, 0.14)
    map.scatter([86, 54, 4, 19], wild, 0.12)
    map.scatter([94, 49, 6, 24], wild, 0.14)
    map.scatter([14, 62, 22, 10], wild, 0.12)
    map.scatter([16, 77, 84, 3], wild, 0.12)

    map.agents([0, 68, 12, 12])
    map.enemies(
      [49, 31, 3, 5],
      [38, 33, 3, 4],
      [60, 26, 3, 4],
      [45, 50, 3, 2],
      [21, 18, 6, 2],
      [24, 44, 3, 1],
      [31, 46, 3, 1],
      [25, 26, 2, 3],
      [48, 57, 5, 2],
      [57, 60, 2, 3],
      [70, 50, 6, 2],
      [80, 52, 4, 2],
      [72, 40, 4, 2],
      [70, 15, 4, 2],
      [79, 19, 2, 2],
      [67, 24, 3, 2],
      [49, 15, 3, 2],
      [55, 16, 2, 2],
    )
  },
}
