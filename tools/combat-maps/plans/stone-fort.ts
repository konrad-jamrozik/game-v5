/**
 * An old stone fort in the hills that the cult holds as a stronghold: ramparts with a bastion at each corner, a
 * gatehouse on the road, barracks and stores along the inside of the ramparts, vehicles and guns in the court, and the
 * house of the command in its middle. The Agents come from the south-east; there is the gate, a postern in the east,
 * and a breach in the west, and a charge opens a rampart anywhere else.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { both, dormitory, largeKitchen, lined, placed, racks, rows } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const stoneFort: PlaceMapPlan = {
  id: 'stone_fort',
  name: 'Stone fort',
  width: 80,
  height: 64,
  seed: 2114,
  ground: 'dry_grass',
  enemies: 37,
  agents: 40,
  draw(map) {
    // The hills around, the road to the gate, the path to the postern, and the court.
    map.patch(8, 14, 8, 9, 'grass')
    map.patch(6, 46, 7, 10, 'grass')
    map.patch(72, 14, 8, 10, 'grass')
    map.patch(72, 40, 7, 8, 'bare_rock')
    map.patch(24, 60, 10, 4, 'bare_rock')
    map.patch(34, 2, 14, 3, 'bare_rock')
    map.paint([18, 10, 44, 42], 'gravel')
    map.paint([29, 18, 24, 21], 'cobbles')
    map.track(
      [
        [80, 33],
        [71, 30],
        [62, 29],
      ],
      3,
      'packed_earth',
      false,
    )
    map.track(
      [
        [40, 64],
        [40, 56],
        [40, 40],
      ],
      4,
      'packed_earth',
    )
    map.pave([30, 39, 32, 9], 'packed_earth')
    map.pave([51, 18, 11, 22], 'packed_earth')

    // The gatehouse: the passage with a gate at each end between two towers with slits.
    map.building({
      walls: 'fieldstone',
      floor: 'cobbles',
      roof: { shape: 'flat', material: 'roof_slate' },
      windows: 'wall_with_slit',
      tall: true,
      rooms: {
        west: { box: [33, 47, 5, 7], use: lined({ left: ['ammo_crates', 'bench'] }), front: EAST },
        passage: { box: [38, 47, 4, 7], windows: null },
        east: { box: [42, 47, 5, 7], use: lined({ right: ['weapon_rack', 'table'] }), front: WEST },
      },
      doors: [
        ['passage', 'S', [0, 1, 2, 3], 'high_gate'],
        ['passage', 'N', [0, 1, 2, 3], 'high_opening'],
        ['west', 'passage', 2],
        ['east', 'passage', 2],
        ['west', 'N', 2],
        ['east', 'N', 2],
      ],
    })
    // The four bastions, each a round of slits, with a Door to the court.
    for (const [name, u, v, doors] of [
      [
        'north-west',
        14,
        6,
        [
          ['E', 6],
          ['S', 6],
        ],
      ],
      [
        'north-east',
        58,
        6,
        [
          ['W', 6],
          ['S', 1],
        ],
      ],
      [
        'south-west',
        14,
        48,
        [
          ['N', 6],
          ['E', 1],
        ],
      ],
      [
        'south-east',
        58,
        48,
        [
          ['N', 1],
          ['W', 1],
        ],
      ],
    ] as const) {
      map.building({
        walls: 'fieldstone',
        floor: 'sealed_concrete',
        roof: { shape: 'flat', material: 'roof_slate' },
        windows: 'wall_with_slit',
        tall: true,
        rooms: {
          [name]: {
            box: [u, v, 8, 8],
            use: placed(
              [NORTH, 'ammo_crates', 1],
              [SOUTH, 'crate_stack', 6],
              [EAST, 'arms_crate', 3],
              [WEST, 'bench', 3],
            ),
            front: SOUTH,
          },
        },
        doors: doors.map(([side, at]) => [name, side, at] as const),
      })
    }

    // The ramparts between them, with slits, the postern, and the breach.
    map.gate([18, 33], [18, 36], 'high_wall_breach/fieldstone')
    map.gate([62, 28], [62, 30], 'high_gate/fieldstone')
    for (const [name, ...ways] of [
      ['rampart_with_slit', [26, 52], [28, 52]],
      ['rampart_with_slit', [51, 52], [53, 52]],
      ['rampart_with_slit', [62, 22], [62, 24]],
      ['rampart_with_slit', [62, 37], [62, 39]],
      ['rampart_with_slit', [18, 28], [18, 30]],
      ['rampart_with_slit', [18, 42], [18, 44]],
    ] as const) {
      map.run(name, ...ways)
    }
    map.run('rampart', [22, 10], [58, 10])
    map.run('rampart', [22, 52], [33, 52])
    map.run('rampart', [47, 52], [58, 52])
    map.run('rampart', [18, 14], [18, 48])
    map.run('rampart', [62, 14], [62, 48])

    // Along the north rampart: the barracks, and the mess with its kitchen.
    map.building({
      walls: 'fieldstone',
      inner: 'white_plaster',
      floor: 'dark_floorboards',
      roof: { shape: 'flat', material: 'roof_slate' },
      windows: 'wall_with_window',
      rooms: {
        bunks: { box: [23, 10, 11, 7], use: dormitory, front: SOUTH },
        officers: {
          box: [34, 10, 5, 7],
          use: lined({ back: ['bed', 'bed'], right: ['wardrobe', 'desk'], left: ['wardrobe'] }),
          front: SOUTH,
        },
      },
      doors: [
        ['bunks', 'S', 3],
        ['bunks', 'W', 5],
        ['bunks', 'officers', 5],
        ['officers', 'S', 2],
      ],
    })
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        mess: { box: [39, 10, 10, 7] },
        kitchen: { box: [49, 10, 6, 7], use: largeKitchen, front: SOUTH },
      },
      doors: [
        ['mess', 'S', [4, 5]],
        ['mess', 'kitchen', 3],
        ['kitchen', 'S', 3],
        ['kitchen', 'E', 5],
      ],
    })
    map.put('canteen_table', 40, 11)
    map.put('canteen_table', 45, 11)
    map.put('canteen_table', 40, 14)
    map.put('canteen_table', 45, 14)

    // Along the west rampart: the magazine, and the cells.
    map.building({
      walls: 'fieldstone',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_slate' },
      windows: 'wall_with_barred_window',
      rooms: {
        magazine: {
          box: [18, 17, 9, 10],
          use: racks(['missile_crates', 'crate_shelving/grey'], ['weapon_rack', 'weapon_rack', 'weapon_rack']),
          front: EAST,
        },
      },
      doors: [
        ['magazine', 'E', [3, 4], 'roller_door/concrete'],
        ['magazine', 'S', 5, 'steel_door'],
      ],
    })
    map.building({
      walls: 'fieldstone',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_slate' },
      windows: 'wall_with_barred_window',
      rooms: {
        one: { box: [18, 38, 3, 3], use: placed([WEST, 'bed', 0]), front: EAST },
        two: { box: [18, 41, 3, 3], use: placed([WEST, 'bed', 0]), front: EAST },
        three: { box: [18, 44, 3, 3], use: placed([WEST, 'bed', 0]), front: EAST },
        guard: {
          box: [21, 38, 5, 9],
          use: placed([NORTH, 'desk', 1, 1], [EAST, 'weapon_rack', 5], [SOUTH, 'lockers', 0]),
          front: EAST,
        },
      },
      doors: [
        ['one', 'guard', 1, 'cell_door'],
        ['two', 'guard', 1, 'cell_door'],
        ['three', 'guard', 1, 'cell_door'],
        ['guard', 'N', 2, 'steel_door'],
        ['guard', 'E', 4, 'steel_door'],
      ],
      faces: [
        ['one', 'guard', 'cell_bars'],
        ['two', 'guard', 'cell_bars'],
        ['three', 'guard', 'cell_bars'],
      ],
    })

    // The house of the command: the hall under its banners, the room of the maps, and the radio.
    map.building({
      walls: 'fieldstone',
      inner: 'white_plaster',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        hall: {
          box: [33, 28, 16, 8],
          floor: 'red_carpet',
          use: both(
            placed([WEST, 'throne', 3], [WEST, 'brazier', 1], [WEST, 'brazier', 6]),
            rows(['bench'], 3, 3, [4, 2]),
          ),
          front: SOUTH,
        },
        maps: {
          box: [33, 21, 9, 7],
          use: placed([NORTH, 'screen_wall', 1], [NORTH, 'whiteboard', 5], [WEST, 'filing_cabinets', 3]),
          front: SOUTH,
        },
        radio: {
          box: [42, 21, 7, 7],
          use: lined({ back: ['server_rack', 'control_console', 'control_console'], right: ['desk', 'weapon_rack'] }),
          front: SOUTH,
        },
      },
      doors: [
        ['hall', 'S', [7, 8], 'door'],
        ['hall', 'E', 3],
        ['hall', 'W', 6],
        ['hall', 'maps', 6],
        ['hall', 'radio', 2],
        ['maps', 'radio', 3],
        ['maps', 'N', 7],
        ['radio', 'E', 3],
      ],
      faces: [
        ['hall', 'W', 'high_wall_with_banner', [2, 5]],
        ['hall', 'maps', 'high_wall_with_banner', [1, 3]],
        ['hall', 'radio', 'high_wall_with_banner', [4, 6]],
      ],
    })
    map.put('map_table', 36, 24)

    // The court: the tank and the trucks in the east, guns and stores in the south, the well.
    map.put('battle_tank/tan', 54, 20, 2)
    map.put('military_truck/desert', 53, 24, 2)
    map.put('technical', 55, 32, 2)
    map.put('military_truck/desert', 53, 36, 2)
    map.put('fuel_drums/military', 60, 34)
    map.put('fuel_drums/military', 60, 35)
    map.put('workbench', 60, 17, 1)
    map.put('tire_stack', 61, 20)
    map.put('howitzer/tan', 30, 41, 1)
    map.put('howitzer/tan', 48, 41, 1)
    map.row('sandbags', 29, 47, 4, [1, 0])
    map.row('sandbags', 48, 47, 4, [1, 0])
    map.put('ammo_crates', 33, 44)
    map.put('ammo_crates', 51, 44)
    map.put('well', 27, 30)
    map.put('flagpole/purple', 36, 38)
    map.put('flagpole/purple', 45, 38)
    map.put('campfire', 28, 20)
    map.put('bench', 28, 23)
    map.put('crate_stack', 27, 24)
    map.put('crate_stack', 28, 25)
    map.put('missile_crates', 22, 28)
    map.put('radio_mast', 50, 18)
    map.put('water_tower', 56, 43)
    map.put('woodpile', 56, 10)
    map.put('rubble', 19, 34)
    map.put('rubble', 15, 32)
    map.put('concertina_wire', 20, 32, 1)

    // Before the walls: teeth that keep cars on the road, and a bunker that watches it.
    map.row('dragons_teeth', 22, 57, 5, [2, 0])
    map.row('dragons_teeth', 44, 57, 7, [2, 0])
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_slit',
      rooms: { bunker: { box: [33, 57, 4, 4], use: placed([WEST, 'ammo_crates', 0]) } },
      doors: [['bunker', 'N', 2, 'steel_door']],
      faces: [['bunker', 'E', 'wall_with_slit', [1, 3]]],
    })
    map.put('signpost', 44, 61)

    // The hills.
    const wild = ['pine', 'pine', 'rock', 'bush', 'bush', 'dead_tree', 'birch_tree']
    for (const [u, v] of [
      [5, 30],
      [9, 55],
      [70, 44],
      [73, 48],
      [73, 56],
      [66, 20],
      [40, 4],
      [28, 2],
      [22, 60],
    ] as const) {
      map.put('rock_outcrop', u, v)
    }
    for (const [u, v] of [
      [68, 50],
      [69, 58],
      [74, 61],
      [10, 24],
      [52, 60],
      [64, 40],
      [50, 3],
      [76, 30],
    ] as const) {
      map.put('boulder/granite', u, v)
    }
    for (const [u, v] of [
      [67, 61],
      [77, 58],
      [71, 62],
      [78, 62],
      [67, 56],
    ] as const) {
      map.put('pine', u, v)
    }
    map.keep([37, 52, 7, 12])
    map.scatter([0, 0, 14, 64], wild, 0.1)
    map.scatter([14, 0, 52, 6], wild, 0.09)
    map.scatter([66, 0, 14, 64], wild, 0.09)
    map.scatter([14, 56, 52, 8], wild, 0.07)

    map.agents([66, 55, 14, 9])
    map.enemies(
      [34, 49, 2, 3],
      [43, 47, 2, 3],
      [38, 30, 6, 2],
      [38, 25, 4, 2],
      [26, 13, 4, 1],
      [43, 13, 4, 1],
      [30, 45, 5, 1],
      [49, 33, 3, 3],
      [24, 20, 2, 3],
      [23, 41, 2, 3],
      [51, 13, 3, 1],
    )
  },
}
