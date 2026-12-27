/**
 * A nuclear power plant inside a double fence. Two reactors stand under their domes; between them is the hall of the
 * third, which is open for new fuel. South of them lie the hall of the turbines, the plant road, and the control
 * building; the cooling towers are in the north-east, the switchyard in the south-east, and the casks of spent fuel in
 * the north-west. The Enemies have driven through the gate and are at work at each of these places. The Agents come
 * from the car park in the west.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { both, lined, officeRows, placed, racks, washroom } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const nuclearPlant: PlaceMapPlan = {
  id: 'nuclear_plant',
  name: 'Nuclear plant',
  width: 100,
  height: 80,
  seed: 2115,
  ground: 'grass',
  enemies: 47,
  agents: 60,
  draw(map) {
    // The road through both gates, the car park of the visitors, and the lanes and yards of the plant.
    map.road('across', 50)
    map.pave([5, 20, 4, 30], 'asphalt')
    map.bays('along', 0, 21, [2, null, 2, 2, null, 0, 2, null, 2])
    map.bays('along', 9, 21, [null, 0, 0, null, 2, 0, null])
    map.paint([0, 48, 19, 2], 'paving')
    map.paint([0, 55, 19, 2], 'paving')
    map.paint([19, 55, 73, 2], 'paving')
    map.pave([28, 6, 48, 44], 'concrete_ground')
    map.pave([72, 6, 4, 44], 'asphalt')
    map.pave([28, 6, 44, 4], 'asphalt')
    map.pave([21, 55, 8, 2], 'concrete_ground')
    map.pave([60, 55, 14, 2], 'concrete_ground')
    map.pave([30, 28, 3, 22], 'asphalt')
    map.pave([20, 28, 10, 22], 'concrete_ground')
    map.paint([19, 28, 1, 12], 'gravel')
    map.paint([19, 6, 9, 22], 'gravel')
    map.paint([76, 6, 16, 44], 'gravel')
    map.paint([76, 57, 16, 17], 'gravel')
    map.pave([58, 57, 18, 17], 'concrete_ground')
    map.pave([19, 57, 13, 17], 'concrete_ground')
    // Gravel between the two fences.
    map.paint([15, 3, 81, 3], 'gravel')
    map.paint([15, 74, 81, 3], 'gravel')
    map.paint([15, 6, 4, 42], 'gravel')
    map.paint([15, 57, 4, 17], 'gravel')
    map.paint([92, 6, 4, 44], 'gravel')
    map.paint([92, 55, 4, 19], 'gravel')

    // The gatehouse: whoever walks in passes the metal detectors, past the room of the guards.
    map.building({
      walls: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_window',
      rooms: {
        check: { box: [14, 44, 6, 4], use: placed([NORTH, 'security_counter', 3]), front: SOUTH },
        guards: {
          box: [14, 40, 6, 4],
          use: lined({ left: ['desk', 'filing_cabinets'], right: ['weapon_rack'] }),
          front: SOUTH,
        },
      },
      doors: [
        ['check', 'W', [1, 2], 'glass_door'],
        ['check', 'E', [1, 2], 'glass_door'],
        ['check', 'guards', 1],
        ['guards', 'N', 3, 'steel_door'],
      ],
    })
    map.gate([17, 45], [17, 47], 'metal_detector')
    map.run('glass_partition', [17, 44], [17, 48])

    // The hall of the third reactor, tall, with the rooms through which its people come and go.
    map.building({
      walls: 'concrete',
      inner: 'white_plaster',
      floor: 'white_vinyl',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        reactor: { box: [41, 10, 20, 12], floor: 'steel_deck' },
        pumps: {
          box: [41, 22, 7, 6],
          floor: 'sealed_concrete',
          use: lined({ left: ['switchgear', 'switchgear'], right: ['workbench', 'gas_cylinders'] }),
          front: SOUTH,
        },
        lock: { box: [48, 22, 5, 6], floor: 'hazard_floor', windows: null },
        lockers: {
          box: [53, 22, 8, 6],
          floor: 'green_vinyl',
          use: both(
            lined({ right: ['shower', 'shower', 'shower', 'washbasin'] }),
            placed([NORTH, 'lockers', 3], [SOUTH, 'lockers', 5], [WEST, 'bench', 3]),
          ),
          front: SOUTH,
        },
      },
      doors: [
        ['reactor', 'N', [8, 9, 10, 11], 'roller_door'],
        ['reactor', 'N', 1, 'steel_door'],
        ['reactor', 'pumps', 3, 'steel_door'],
        ['reactor', 'lock', [1, 2, 3], 'steel_door'],
        ['reactor', 'lockers', 1, 'steel_door'],
        ['pumps', 'S', [2, 3, 4], 'roller_door'],
        ['lock', 'S', [1, 2, 3], 'steel_door'],
        ['lockers', 'lock', 2, 'glass_door'],
        ['lockers', 'S', 2, 'steel_door'],
      ],
    })
    map.put('reactor', 44, 13)
    map.put('fuel_pool', 52, 13)
    map.put('control_console', 41, 20, 3)
    map.put('steam_generator', 41, 11)
    map.put('steam_generator', 59, 11)
    map.put('crate_stack', 59, 20)
    map.put('crate_stack', 60, 20)
    map.put('chemical_drums', 57, 20, 2)
    map.put('trolley', 50, 11)
    map.put('pump', 43, 24)

    // The two domes beside it, the vent stack, and the pipes of the steam to the turbines.
    map.put('containment', 30, 11)
    map.put('containment', 61, 11)
    map.put('vent_stack', 63, 24)
    for (const u of [46, 54]) {
      map.put('pipeline_end/steel', u, 28, 3)
      map.put('pipeline/steel', u, 29, 1)
      map.put('pipeline_end/steel', u, 33, 1)
    }

    // The hall of the turbines.
    map.building({
      walls: 'corrugated',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_aluminium' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { turbines: { box: [33, 34, 36, 14] } },
      doors: [
        ['turbines', 'W', [5, 6, 7, 8], 'roller_door'],
        ['turbines', 'E', [5, 6, 7, 8], 'roller_door'],
        ['turbines', 'N', 3],
        ['turbines', 'N', [16, 17]],
        ['turbines', 'N', 32],
        ['turbines', 'S', 6],
        ['turbines', 'S', [17, 18, 19], 'roller_door'],
        ['turbines', 'S', 30],
      ],
    })
    map.put('turbine_set', 37, 39)
    map.put('turbine_set', 53, 39)
    for (const u of [39, 44, 57, 62]) {
      map.put('steam_generator', u, 34)
    }
    map.row('switchgear', 41, 47, 4, [2, 0], 2)
    map.row('switchgear', 54, 47, 4, [2, 0], 2)
    map.put('control_console', 48, 43)
    map.put('workbench', 34, 47, 2)
    map.put('tire_stack', 36, 47)
    map.put('crate_stack', 33, 36)
    map.put('crate_stack', 33, 37)
    map.put('barrels', 68, 35)
    map.put('barrels', 68, 36)
    map.put('cable_spool', 66, 46)
    map.put('forklift/red', 49, 36, 1)

    // The great transformers behind the turbines, each beside a fire wall.
    for (const [u, v] of [
      [70, 28],
      [69, 34],
      [69, 44],
    ] as const) {
      map.put('power_transformer', u, v, 1)
    }

    // The diesels for a day without the grid, and their fuel.
    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_high_window',
      rooms: { diesels: { box: [22, 31, 8, 11] } },
      doors: [
        ['diesels', 'E', [2, 3, 4], 'roller_door'],
        ['diesels', 'E', [7, 8, 9], 'roller_door'],
        ['diesels', 'S', 2],
        ['diesels', 'N', 6],
      ],
    })
    map.put('generator', 24, 33)
    map.put('generator', 24, 36)
    map.put('generator', 24, 39)
    map.put('switchgear', 22, 31)
    map.put('barrels', 22, 40)
    map.put('barrels', 22, 41)
    map.put('storage_tank/green', 22, 44)
    map.put('storage_tank/green', 26, 44)

    // The control building: the room with the great screens, and what belongs to it.
    map.building({
      walls: 'cream_plaster',
      inner: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        offices: { box: [33, 57, 10, 5], use: officeRows, front: SOUTH },
        lobby: {
          box: [43, 57, 5, 5],
          floor: 'marble_floor',
          use: placed([WEST, 'reception_desk/white', 1, 1], [EAST, 'sofa', 2]),
          front: NORTH,
        },
        lockers: {
          box: [48, 57, 8, 5],
          floor: 'white_vinyl',
          use: both(lined({ left: ['lockers', 'lockers'] }), washroom),
          front: SOUTH,
          windows: 'wall_with_high_window',
        },
        corridor: { box: [33, 62, 23, 2], floor: 'white_vinyl' },
        canteen: { box: [33, 64, 8, 7], floor: 'floor_tiles' },
        control: { box: [41, 64, 10, 7], floor: 'blue_carpet', windows: null },
        relays: {
          box: [51, 64, 5, 7],
          floor: 'sealed_concrete',
          use: lined({
            left: ['server_rack', 'server_rack', 'server_rack'],
            right: ['server_rack', 'server_rack', 'utility_cabinet'],
          }),
          front: SOUTH,
          windows: null,
        },
      },
      doors: [
        ['lobby', 'N', [1, 2, 3], 'glass_door'],
        ['lobby', 'corridor', [2, 3], 'doorway'],
        ['offices', 'corridor', 7],
        ['offices', 'W', 2],
        ['lockers', 'corridor', 4],
        ['corridor', 'W', 0],
        ['corridor', 'E', 1],
        ['canteen', 'corridor', 5],
        ['canteen', 'S', 5],
        ['control', 'corridor', [1, 8], 'glass_door'],
        ['control', 'relays', 1],
        ['control', 'canteen', 2],
        ['relays', 'S', 2, 'steel_door'],
      ],
      faces: [['control', 'corridor', 'glass_partition']],
    })
    map.row('screen_wall', 41, 70, 3, [3, 0], 2)
    map.row('control_console', 42, 68, 3, [3, 0], 2)
    map.row('control_console', 43, 66, 3, [3, 0], 2)
    map.put('canteen_table', 34, 65)
    map.put('canteen_table', 34, 68)
    map.put('vending_machine/blue', 40, 70, 2)
    map.put('vending_machine/green', 39, 70, 2)
    map.put('serving_counter', 33, 70, 2)

    // The station of the plant's fire engine, and the workshop with its store.
    map.building({
      walls: null,
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        engine: { box: [21, 59, 6, 11] },
        crew: {
          box: [27, 59, 4, 11],
          use: lined({ right: ['lockers', 'lockers', 'bunk_bed', 'bunk_bed', 'table'] }),
          front: SOUTH,
          windows: 'wall_with_high_window',
        },
      },
      doors: [
        ['engine', 'N', [1, 2, 3, 4], 'roller_door'],
        ['engine', 'crew', [3, 8]],
        ['engine', 'W', 7],
        ['crew', 'S', 1],
      ],
      faces: [['crew', 'E', 'wall']],
    })
    map.put('fire_engine', 22, 60, 3)
    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_corrugated' },
      windows: 'wall_with_window',
      rooms: {
        workshop: {
          box: [60, 58, 13, 7],
          use: lined({ left: ['workbench', 'workbench'], right: ['workbench', 'shelf', 'shelf'] }),
          front: SOUTH,
        },
        store: {
          box: [60, 65, 13, 6],
          use: racks(['crate_shelving/grey', 'crate_shelving'], ['chemical_drums', 'shelf', 'gas_cylinders']),
          front: EAST,
        },
      },
      doors: [
        ['workshop', 'N', [3, 4, 5], 'roller_door'],
        ['workshop', 'N', [8, 9, 10], 'roller_door'],
        ['workshop', 'W', 5],
        ['workshop', 'store', 6],
        ['store', 'E', [2, 3], 'roller_door'],
        ['store', 'W', 3],
      ],
    })
    map.put('steel_table', 64, 61)
    map.put('steel_table', 68, 61)
    map.put('gas_cylinders', 66, 61)
    map.put('cable_spool', 61, 62)

    // The cooling towers with the pumps that feed them.
    map.put('cooling_tower', 78, 9)
    map.put('cooling_tower', 78, 24)
    map.put('pipeline_end/green', 78, 22, 2)
    map.row('pipeline/green', 79, 22, 2, [4, 0])
    map.put('pipeline_valve/green', 87, 22)
    map.put('pipeline_end/green', 88, 22)
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: 'wall_with_high_window',
      rooms: { pumps: { box: [78, 39, 12, 8] } },
      doors: [
        ['pumps', 'W', [3, 4, 5], 'roller_door'],
        ['pumps', 'E', 4],
        ['pumps', 'N', 9],
        ['pumps', 'S', 2],
      ],
    })
    map.put('pump', 81, 41)
    map.put('pump', 85, 41)
    map.put('pipeline_end', 80, 44, 2)
    map.put('pipeline', 81, 44)
    map.put('pipeline_valve', 85, 44)
    map.put('pipeline_end', 86, 44)
    map.put('switchgear', 80, 39)
    map.put('workbench', 88, 46, 2)

    // The switchyard behind its own fence. The lines leave it over the two fences in the south.
    map.run('fence', [92, 57], [76, 57], [76, 74])
    map.gate([76, 64], [76, 67], 'security_gate')
    map.gate([83, 57], [85, 57], 'security_gate')
    map.put('power_transformer/grey', 78, 58, 2)
    map.put('power_transformer/grey', 85, 58, 2)
    for (const u of [79, 82, 85, 88]) {
      map.put('busbar_post', u, 62)
      map.put('busbar_post', u, 67)
    }
    map.row('circuit_breaker', 79, 65, 4, [3, 0])
    for (const v of [71, 77]) {
      map.put('pylon', 78, v)
      map.put('pylon', 88, v)
    }

    // The casks of spent fuel behind theirs.
    map.run('fence', [28, 6], [28, 28], [19, 28])
    map.gate([28, 14], [28, 17], 'security_gate')
    map.gate([22, 28], [25, 28], 'security_gate')
    for (const u of [21, 25]) {
      for (const v of [8, 12, 16, 20, 24]) {
        map.put('storage_cask', u, v)
      }
    }

    // The two fences around it all, with what leads through both.
    map.gate([15, 50], [15, 55], 'boom_barrier')
    map.gate([92, 50], [92, 55], 'security_gate')
    map.gate([96, 50], [96, 55], 'security_gate')
    map.gate([19, 50], [19, 55])
    map.gate([15, 18], [15, 20], 'security_gate')
    map.gate([19, 18], [19, 20], 'security_gate')
    map.gate([56, 3], [59, 3])
    map.gate([56, 6], [59, 6])
    map.gate([38, 74], [40, 74], 'security_gate')
    map.gate([38, 77], [40, 77], 'security_gate')
    map.gate([92, 42], [92, 44])
    map.gate([96, 42], [96, 44])
    map.run('security_fence', [15, 40], [15, 3], [96, 3], [96, 77], [15, 77], [15, 48])
    map.run('security_fence', [19, 40], [19, 6], [92, 6], [92, 74], [19, 74], [19, 48])

    // What the Enemies came in, and their charges.
    map.put('lorry/coal', 60, 6)
    map.put('van/coal', 40, 51, 2)
    map.put('technical/coal', 57, 52, 0)
    map.put('van/coal', 73, 30, 1)
    map.put('explosive_charge', 46, 18)
    map.put('explosive_charge', 55, 18)
    map.put('explosive_charge', 42, 42)
    map.put('explosive_charge', 58, 42)
    map.put('explosive_charge', 77, 15)
    map.put('explosive_charge', 77, 30)
    map.put('explosive_charge', 82, 59)
    map.put('explosive_charge', 60, 29)

    // The plant's own things in the open.
    map.put('guard_booth', 20, 47)
    map.put('billboard', 1, 56)
    map.put('flagpole', 12, 56)
    map.put('police_car', 2, 51, 2)
    map.put('police_barrier', 9, 51, 1)
    map.put('police_barrier', 9, 53, 1)
    map.scatter([0, 0, 15, 20], ['oak_tree', 'tree', 'birch_tree', 'bush', 'bush'], 0.13)
    map.scatter([0, 57, 15, 23], ['oak_tree', 'tree', 'birch_tree', 'bush', 'bush'], 0.13)
    map.scatter([15, 0, 85, 3], ['tree', 'bush', 'bush'], 0.1)
    map.scatter([15, 77, 60, 3], ['tree', 'bush', 'bush'], 0.1)
    map.scatter([75, 77, 18, 3], ['bush'], 0.1)
    map.scatter([93, 77, 7, 3], ['tree', 'bush', 'bush'], 0.1)
    map.scatter([96, 3, 4, 47], ['tree', 'bush', 'bush'], 0.12)
    map.scatter([96, 55, 4, 22], ['tree', 'bush', 'bush'], 0.12)

    map.agents([0, 24, 14, 11])
    map.enemies(
      [50, 19, 5, 2],
      [46, 11, 4, 1],
      [50, 40, 2, 4],
      [38, 36, 5, 2],
      [60, 44, 5, 2],
      [42, 65, 8, 1],
      [79, 64, 8, 1],
      [75, 31, 2, 4],
      [44, 53, 5, 2],
      [62, 63, 5, 2],
      [81, 46, 5, 1],
      [65, 30, 4, 2],
    )
  },
}
