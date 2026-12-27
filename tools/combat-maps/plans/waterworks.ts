/**
 * The waterworks of a city: round settling tanks and filter beds on lawns, a pump house, a building with the control
 * room, one for the chemicals, a substation, and a workshop, with service roads between them. The Enemies are at
 * several places at once, each beside a charge that they have set. The Agents come from the road in the south-east.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, both, lined, placed, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const waterworks: PlaceMapPlan = {
  id: 'waterworks',
  name: 'Waterworks',
  width: 80,
  height: 64,
  seed: 2112,
  ground: 'grass',
  enemies: 31,
  agents: 40,
  draw(map) {
    // The public road, the drive to the main gate, and the service roads.
    map.road('along', 73)
    map.paint([71, 0, 2, 64], 'paving')
    map.pave([26, 25, 47, 4], 'asphalt')
    map.pave([26, 25, 4, 35], 'asphalt')
    map.pave([30, 44, 38, 4], 'asphalt')
    map.pave([64, 29, 4, 15], 'asphalt')
    map.pave([26, 60, 4, 4], 'asphalt')
    map.pave([38, 21, 8, 4], 'asphalt')
    // The yard of the tanks, and the walks between the filter beds.
    map.paint([4, 5, 22, 21], 'gravel')
    map.pave([26, 5, 4, 20], 'gravel')
    map.paint([4, 30, 18, 27], 'gravel')
    map.paint([22, 41, 4, 2], 'gravel')
    map.paint([0, 27, 13, 2], 'gravel')
    map.paint([31, 5, 22, 17], 'paving')
    map.paint([31, 30, 17, 14], 'paving')
    map.paint([49, 30, 13, 13], 'concrete_ground')
    map.paint([54, 5, 14, 19], 'gravel')
    map.paint([33, 48, 32, 10], 'concrete_ground')

    // Four settling tanks, and eight filter beds.
    for (const [u, v, turns] of [
      [5, 6, 0],
      [16, 6, 1],
      [5, 17, 3],
      [16, 17, 2],
    ] as const) {
      map.put('settling_tank', u, v, turns)
    }
    for (const v of [31, 38, 45, 52]) {
      map.put('filter_bed', 5, v)
      map.put('filter_bed', 14, v)
    }

    // The pump house: a hall with a row of pumps on one long pipe, and what drives them along its back.
    map.building({
      walls: null,
      floor: 'floor_tiles',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_window',
      tall: true,
      rooms: { hall: { box: [32, 7, 20, 14] } },
      doors: [
        ['hall', 'S', [8, 9, 10, 11], 'roller_door'],
        ['hall', 'S', 2],
        ['hall', 'W', 6],
        ['hall', 'E', 9],
        ['hall', 'N', 14],
      ],
    })
    map.row('switchgear', 34, 7, 5, [2, 0])
    map.put('control_console', 49, 8)
    for (const u of [34, 38, 42, 46]) {
      map.put('pump', u, 11)
    }
    map.put('pipeline_end', 33, 14, 2)
    map.row('pipeline', 34, 14, 3, [4, 0])
    map.put('pipeline_valve', 46, 14)
    map.put('pipeline_valve', 47, 14)
    map.put('pipeline_end', 48, 14)
    map.put('workbench', 36, 20, 2)
    map.put('crate_stack', 38, 19)
    map.put('barrels', 47, 19)
    map.put('barrels', 48, 19)
    map.put('steel_table', 45, 17)

    // The building of the control room.
    map.building({
      walls: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        control: {
          box: [32, 31, 9, 6],
          floor: 'blue_carpet',
          use: placed(
            [NORTH, 'screen_wall', 1],
            [NORTH, 'screen_wall', 5],
            [NORTH, 'control_console', 1, 2],
            [NORTH, 'control_console', 4, 2],
            [NORTH, 'control_console', 7, 2],
            [WEST, 'filing_cabinets', 3],
          ),
          front: SOUTH,
          windows: null,
        },
        manager: { box: [41, 31, 6, 6], use: study, front: SOUTH },
        corridor: { box: [32, 37, 15, 2], floor: 'floor_tiles' },
        laboratory: {
          box: [32, 39, 6, 4],
          floor: 'white_vinyl',
          use: both(lined({ front: ['lab_bench', 'lab_bench'] }), placed([WEST, 'specimen_fridge', 1])),
          front: SOUTH,
        },
        lobby: {
          box: [38, 39, 4, 4],
          floor: 'floor_tiles',
          use: placed([WEST, 'bench', 1], [EAST, 'potted_plant', 0]),
          front: SOUTH,
        },
        lockers: {
          box: [42, 39, 5, 4],
          floor: 'white_vinyl',
          use: both(bathroom, lined({ right: ['lockers'] })),
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
      },
      doors: [
        ['control', 'corridor', [1, 7]],
        ['manager', 'corridor', 2],
        ['corridor', 'W', 0],
        ['corridor', 'E', 1],
        ['laboratory', 'corridor', 2],
        ['lobby', 'corridor', [1, 2], 'doorway'],
        ['lobby', 'S', [1, 2], 'glass_door'],
        ['lockers', 'corridor', 3],
      ],
    })

    // The house of the chemicals, with two tanks beside it in a wall that holds what leaks.
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: 'wall_with_high_window',
      rooms: {
        dosing: { box: [50, 31, 11, 7] },
        store: {
          box: [50, 38, 11, 4],
          use: lined({
            back: ['chemical_drums', 'chemical_drums'],
            front: ['gas_cylinders', 'gas_cylinders', 'shelf'],
          }),
          front: SOUTH,
        },
      },
      doors: [
        ['dosing', 'N', [4, 5, 6], 'roller_door'],
        ['dosing', 'W', 3],
        ['dosing', 'store', 3],
        ['store', 'E', 1],
        ['store', 'W', 2],
      ],
    })
    map.row('chemical_drums/blue', 51, 36, 2, [2, 0])
    map.put('bioreactor', 58, 35)
    map.put('bioreactor', 56, 35)
    map.put('pipeline', 51, 33)
    map.put('pipeline_valve', 55, 33)
    map.put('pump/green', 58, 32, 1)

    // The substation in its own fence, and the tanks of clean water.
    map.ring('fence', [55, 6, 12, 9])
    map.gate([55, 9], [55, 11], 'security_gate')
    map.gate([60, 15], [62, 15], 'security_gate')
    map.put('power_transformer', 57, 8)
    map.put('power_transformer/grey', 62, 8)
    map.put('switchgear', 57, 13)
    map.put('switchgear', 64, 13)
    map.put('circuit_breaker', 58, 7)
    map.put('storage_tank', 55, 18)
    map.put('storage_tank', 60, 18)
    map.put('pipeline_end', 58, 19, 2)
    map.put('pipeline_end', 59, 19, 0)
    map.put('water_tower', 65, 19)

    // The workshop, and the yard of pipes beside it.
    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        garage: {
          box: [34, 49, 10, 9],
          use: lined({ left: ['workbench', 'shelf', 'shelf', 'tire_stack'], front: ['crate_stack', 'cable_spool'] }),
          front: SOUTH,
        },
        office: { box: [44, 49, 5, 4], use: lined({ back: ['desk'], right: ['filing_cabinets'] }), front: SOUTH },
        break: {
          box: [44, 53, 5, 5],
          floor: 'floor_tiles',
          use: lined({ right: ['kitchen_counter', 'fridge'], front: ['sofa'] }),
          front: WEST,
        },
      },
      doors: [
        ['garage', 'N', [2, 3, 4], 'roller_door'],
        ['garage', 'N', [6, 7, 8], 'roller_door'],
        ['garage', 'S', 7],
        ['garage', 'office', 1],
        ['garage', 'break', 2],
        ['break', 'E', 2],
      ],
    })
    map.put('van/green', 40, 51, 3)
    map.put('pipe_rack', 52, 50)
    map.put('pipe_rack', 52, 53)
    map.put('pipe_rack', 58, 50)
    map.put('cable_spool', 58, 53)
    map.put('cable_spool', 61, 54)
    map.put('skip_container', 53, 57)
    map.put('pallets', 57, 56)
    map.put('crate_stack', 63, 50)
    map.put('crate_stack', 63, 51)

    // Pipes between the houses, with gaps to walk through.
    map.put('pipeline_end', 13, 27, 2)
    map.row('pipeline', 14, 27, 2, [4, 0])
    map.put('pipeline_valve', 22, 27)
    map.put('pipeline_end', 23, 27)
    map.put('pipeline_end', 23, 33, 3)
    map.put('pipeline', 23, 34, 1)
    map.put('pipeline_end', 23, 38, 1)

    // The fence, its gates, and the booth at the main one.
    map.run('fence', [3, 4], [70, 4], [70, 60], [3, 60], [3, 4])
    map.gate([70, 25], [70, 29], 'boom_barrier')
    map.gate([26, 60], [30, 60], 'security_gate')
    map.gate([3, 27], [3, 29])
    map.gate([60, 60], [61, 60])
    map.gate([70, 44], [70, 45], 'security_gate')
    map.put('guard_booth', 68, 22)
    map.put('hatchback/white', 50, 45)
    map.put('van', 33, 25, 0)
    map.put('technical/coal', 58, 26, 2)
    map.put('lorry/coal', 26, 33, 1)
    map.put('van/coal', 41, 22, 1)

    // The charges.
    map.put('explosive_charge', 13, 11)
    map.put('explosive_charge', 14, 20)
    map.put('explosive_charge', 36, 12)
    map.put('explosive_charge', 44, 12)
    map.put('explosive_charge', 57, 34)
    map.put('explosive_charge', 61, 9)
    map.put('explosive_charge', 11, 47)

    // Lawns with trees, hedges along the road, and the woods around.
    map.row('hedge', 69, 47, 12, [0, 1])
    map.put('bench', 44, 43)
    map.put('flagpole', 37, 43)
    map.put('lamp_post', 30, 30)
    map.put('lamp_post', 30, 42)
    map.put('lamp_post', 48, 43)
    map.put('floodlight_tower', 25, 5)
    map.put('floodlight_tower', 53, 24)
    map.put('floodlight_tower', 23, 57)
    const trees = ['oak_tree', 'tree', 'birch_tree', 'small_tree', 'bush', 'bush']
    map.scatter([0, 0, 71, 4], trees, 0.13)
    map.scatter([0, 4, 3, 60], trees, 0.12)
    map.scatter([3, 60, 23, 4], trees, 0.12)
    map.scatter([31, 60, 32, 4], trees, 0.12)
    map.scatter([22, 30, 4, 11], ['small_tree', 'bush'], 0.12)
    map.scatter([78, 0, 2, 64], ['small_tree', 'bush', 'tree'], 0.16)
    map.scatter([49, 48, 21, 12], ['small_tree', 'bush'], 0.06)
    map.put('sedan/silver', 74, 12, 1)
    map.put('van/navy', 74, 40, 1)

    map.agents([70, 53, 10, 11])
    map.enemies(
      [13, 14, 3, 2],
      [12, 48, 2, 3],
      [36, 16, 4, 2],
      [44, 9, 4, 2],
      [35, 35, 5, 1],
      [53, 34, 3, 2],
      [58, 11, 4, 2],
      [35, 54, 3, 2],
      [22, 26, 2, 2],
    )
  },
}
