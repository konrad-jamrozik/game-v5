/**
 * A depot of medical supplies on the corner of two streets: a hall of racks whose three docks open on a fenced yard, a
 * cold store, a packing room, and an office at the corner. Two lorries stand before the docks to be loaded; the
 * Enemies are among the racks, between the lorries, and in the packing room. The Agents come from the crossing.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, lined, officeRows, placed, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const medicalDepot: PlaceMapPlan = {
  id: 'medical_depot',
  name: 'Medical depot',
  width: 40,
  height: 32,
  seed: 2103,
  ground: 'concrete_ground',
  enemies: 7,
  agents: 16,
  draw(map) {
    map.road('across', 27)
    map.road('along', 35, 5, 0, 27)
    map.pave([35, 27, 5, 5], 'asphalt')
    map.paint([0, 26, 35, 1], 'paving')
    map.paint([34, 0, 1, 27], 'paving')
    map.crossing('along', [35, 24, 5, 2])
    // The yard with its gate, and the lane behind the building.
    map.pave([0, 13, 23, 13], 'asphalt')
    map.pave([8, 26, 7, 1], 'asphalt')
    map.paint([0, 0, 34, 2], 'gravel')
    map.paint([0, 2, 2, 11], 'gravel')
    map.paint([23, 13, 11, 3], 'concrete_ground')
    map.pave([2, 13, 19, 1], 'hazard_floor')

    map.building({
      walls: 'corrugated',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { store: { box: [2, 2, 19, 11] } },
      doors: [
        ['store', 'N', 9],
        ['store', 'E', 2, 'high_door'],
        ['store', 'E', 8, 'high_door'],
        ['store', 'S', [2, 3, 4], 'roller_door'],
        ['store', 'S', [8, 9, 10], 'roller_door'],
        ['store', 'S', [14, 15, 16], 'roller_door'],
      ],
    })
    map.building({
      walls: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        cold: {
          box: [21, 2, 6, 5],
          floor: 'white_vinyl',
          windows: null,
          front: SOUTH,
          use: placed(
            [NORTH, 'fridge', 0],
            [NORTH, 'fridge', 1],
            [NORTH, 'fridge', 2],
            [NORTH, 'fridge', 3],
            [EAST, 'medicine_pallet/blue', 0],
            [EAST, 'medicine_pallet/blue', 1],
          ),
        },
        packing: {
          box: [21, 7, 6, 6],
          front: SOUTH,
          use: placed(
            [NORTH, 'shelf', 0],
            [NORTH, 'shelf', 4],
            [NORTH, 'shelf', 5],
            [SOUTH, 'crate_stack', 5],
            [EAST, 'medicine_pallet', 1],
            [WEST, 'trolley', 1],
          ),
        },
        canteen: {
          box: [27, 2, 7, 6],
          front: SOUTH,
          use: placed(
            [NORTH, 'kitchen_counter', 0],
            [NORTH, 'fridge', 2],
            [EAST, 'vending_machine', 0],
            [WEST, 'sofa', 2],
            [SOUTH, 'potted_plant', 6],
          ),
        },
        lockers: {
          box: [27, 8, 4, 5],
          front: SOUTH,
          use: lined({ left: ['lockers', 'lockers'], back: ['bench'] }),
        },
        washroom: { box: [31, 8, 3, 5], use: bathroom, windows: 'wall_with_high_window' },
      },
      doors: [
        ['cold', 'packing', 2, 'steel_door'],
        ['cold', 'N', 4, 'steel_door'],
        ['packing', 'S', 0],
        ['packing', 'lockers', 2],
        ['canteen', 'E', 3],
        ['canteen', 'lockers', 1],
        ['canteen', 'washroom', 1],
        ['lockers', 'S', 2],
      ],
    })
    map.put('dining_table', 30, 3)
    map.put('dining_table', 30, 6)
    map.put('steel_table', 23, 9)
    map.put('steel_table', 23, 10, 2)
    map.building({
      walls: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        dispatch: { box: [23, 16, 4, 10], use: officeRows, front: WEST },
        manager: { box: [27, 16, 7, 4], use: study, front: SOUTH },
        reception: {
          box: [27, 20, 7, 6],
          floor: 'floor_tiles',
          use: placed([WEST, 'sofa', 3], [NORTH, 'potted_plant', 6], [SOUTH, 'potted_plant', 0]),
        },
      },
      doors: [
        ['dispatch', 'W', 2],
        ['dispatch', 'N', 1],
        ['dispatch', 'reception', 2],
        ['manager', 'dispatch', 1],
        ['manager', 'reception', 2],
        ['reception', 'S', [2, 3], 'glass_door'],
        ['reception', 'E', 4],
      ],
    })
    map.put('reception_desk', 29, 22)

    // The fence before the yard, the gate through which the lorries came, and the gates of the lane and of the passage.
    map.run('security_fence', [0, 26], [23, 26])
    map.gate([8, 26], [14, 26], 'boom_barrier')
    map.gate([18, 26], [19, 26], 'security_gate')
    map.gate([0, 13], [2, 13], 'security_gate')
    map.gate([34, 13], [34, 16], 'security_gate')
    map.put('guard_booth', 15, 24)

    // The hall: racks in rows, and before the docks what is to go.
    for (const v of [4, 7]) {
      for (const u of [4, 7, 12, 15]) {
        map.put('medicine_racks', u, v)
      }
    }
    map.row('crate_shelving', 3, 2, 2, [3, 0])
    map.row('crate_shelving', 13, 2, 2, [3, 0])
    map.put('medicine_pallet', 2, 9)
    map.put('medicine_pallet/blue', 2, 10)
    map.put('medicine_pallet', 6, 10)
    map.put('medicine_pallet/blue', 9, 10)
    map.put('medicine_pallet', 14, 11)
    map.put('medicine_pallet', 15, 10)
    map.put('trolley', 9, 9)
    map.put('forklift', 16, 9, 2)
    map.put('medicine_pallet/blue', 20, 7)
    map.put('medicine_pallet', 20, 6)

    // The yard: the two lorries, and what stands about.
    map.put('lorry/coal', 4, 14, 1)
    map.put('lorry', 10, 14, 1)
    map.put('medicine_pallet', 8, 14)
    map.put('medicine_pallet/blue', 15, 14)
    map.put('pallets', 19, 14)
    map.put('medicine_pallet', 18, 15)
    map.put('container/blue', 15, 18)
    map.put('van', 17, 22, 2)
    map.put('dumpster', 21, 14, 1)
    map.put('floodlight_tower', 0, 24)
    map.put('floodlight_tower', 21, 24)
    map.put('crate_stack', 0, 15)
    map.put('crate_stack', 0, 16)
    map.put('pallets', 1, 15)
    map.put('barrels', 2, 24)
    map.put('barrels', 3, 24)
    // The lane, the passage, and the streets.
    map.put('generator', 8, 0)
    map.put('gas_cylinders', 14, 1, 2)
    map.put('dumpster', 23, 1, 2)
    map.put('utility_cabinet', 28, 15)
    map.put('bin', 30, 13, 0)
    map.put('bike_rack', 24, 13)
    map.put('pickup/navy', 35, 6, 3)
    map.put('hatchback/silver', 38, 16, 1)
    map.put('sedan/green', 22, 27, 0)
    map.put('bus_shelter', 4, 26, 2)
    map.put('street_planter_tree', 34, 4)
    map.put('street_planter_tree', 34, 20)
    map.put('lamp_post', 34, 11)
    map.put('lamp_post', 25, 26)
    map.put('hydrant', 34, 22)

    map.agents([30, 27, 10, 5], [36, 23, 4, 2])
    map.enemies([7, 9, 2, 2], [12, 9, 2, 2], [7, 16, 3, 1], [22, 11, 3, 1])
  },
}
