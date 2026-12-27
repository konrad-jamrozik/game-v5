/**
 * A logistics hub between a railway and a road: two halls with docks, a yard of trailers, rows of containers, and an
 * office, in a fence with a gate on each side but the north, where the trains come through. The Enemies run it, and
 * they are in the halls, on the platform, in the yard, and in the office. The Agents come from the road in the west.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, both, largeKitchen, lined, officeRows, placed, rows, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const logisticsHub: PlaceMapPlan = {
  id: 'logistics_hub',
  name: 'Logistics hub',
  width: 80,
  height: 64,
  seed: 2111,
  ground: 'concrete_ground',
  enemies: 31,
  agents: 40,
  draw(map) {
    // The two tracks, the platform beside the halls, the yard, the drive to the gate, and the road.
    map.wild([0, 0, 80, 12], 'gravel')
    map.wild([0, 0, 80, 3], 'grass')
    map.paint([0, 3, 80, 3], 'railway_track')
    map.paint([0, 9, 80, 3], 'railway_track')
    map.wild([0, 12, 3, 46], 'grass')
    map.wild([77, 12, 3, 46], 'grass')
    map.wild([0, 57, 80, 2], 'grass')
    map.pave([4, 29, 48, 16], 'asphalt')
    map.pave([52, 30, 24, 15], 'asphalt')
    map.pave([44, 14, 8, 15], 'asphalt')
    map.pave([0, 36, 4, 4], 'asphalt')
    map.pave([76, 33, 4, 5], 'asphalt')
    map.road('across', 59)
    map.pave([40, 45, 7, 14], 'asphalt')
    map.pave([4, 45, 36, 11], 'concrete_ground')
    map.pave([14, 29, 30, 1], 'hazard_floor')
    map.pave([52, 30, 22, 1], 'hazard_floor')
    for (const u of [16, 20, 22, 26, 28, 32, 34, 38]) {
      map.pave([u, 30, 1, 10], 'asphalt_line_ns')
    }

    // The large hall: racks in the west of it, the belts on which goods are packed in the east.
    map.building({
      walls: 'corrugated',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { hall: { box: [14, 15, 30, 14] } },
      doors: [
        ['hall', 'S', [3, 4, 5], 'roller_door'],
        ['hall', 'S', [9, 10, 11], 'roller_door'],
        ['hall', 'S', [15, 16, 17], 'roller_door'],
        ['hall', 'S', [21, 22, 23], 'roller_door'],
        ['hall', 'S', 27],
        ['hall', 'N', [6, 7, 8], 'roller_door'],
        ['hall', 'N', [20, 21, 22], 'roller_door'],
        ['hall', 'W', 5],
        ['hall', 'E', [6, 7], 'roller_door'],
      ],
    })
    for (const v of [17, 18, 21, 22]) {
      for (const u of [16, 19, 22, 26, 29]) {
        map.put(v % 2 === 0 ? 'crate_shelving' : 'crate_shelving/grey', u, v)
      }
    }
    map.row('conveyor', 34, 18, 2, [4, 0])
    map.row('conveyor', 34, 22, 2, [4, 0])
    map.put('steel_table', 35, 20)
    map.put('steel_table', 39, 20)
    map.put('crate_stack', 16, 25)
    map.put('crate_stack', 15, 25)
    map.put('crate_stack', 15, 26)
    map.put('pallets', 21, 26)
    map.put('crate_stack', 26, 25)
    map.put('crate_stack', 27, 25)
    map.put('pallets', 27, 26)
    map.put('arms_crate', 33, 25)
    map.put('arms_crate', 33, 26)
    map.put('ammo_crates', 39, 25)
    map.put('forklift', 22, 24, 0)
    map.put('forklift/red', 31, 25, 3)
    map.put('crate_stack', 42, 16)
    map.put('crate_stack', 42, 17)
    map.put('trolley', 32, 20)

    // The hall where goods are sorted, of brick.
    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_corrugated' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        sorting: { box: [52, 15, 22, 11] },
        cage: { box: [52, 26, 8, 4], use: lined({ left: ['shelf', 'shelf'], front: ['arms_crate'] }), front: NORTH },
        dock: { box: [60, 26, 14, 4] },
      },
      doors: [
        ['sorting', 'W', [3, 4, 5], 'roller_door'],
        ['sorting', 'N', [9, 10, 11], 'roller_door'],
        ['sorting', 'dock', [2, 3], 'high_opening'],
        ['sorting', 'dock', [9, 10], 'high_opening'],
        ['sorting', 'cage', 2],
        ['cage', 'dock', 2],
        ['dock', 'S', [1, 2, 3], 'roller_door'],
        ['dock', 'S', [7, 8, 9], 'roller_door'],
        ['sorting', 'E', 3],
      ],
    })
    map.row('conveyor/yellow', 56, 17, 4, [4, 0])
    map.row('conveyor/yellow', 56, 22, 3, [4, 0])
    map.row('trolley', 57, 19, 4, [3, 0])
    map.put('crate_shelving', 69, 22)
    map.put('crate_stack', 73, 25)
    map.put('crate_stack', 72, 25)
    map.put('crate_stack', 66, 26)
    map.put('crate_stack', 66, 27)
    map.put('pallets', 65, 26)
    map.put('crate_stack', 72, 26)

    // The office: who comes in reports at the desk; behind it the dispatchers before their screens, and the canteen.
    map.building({
      walls: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        lobby: {
          box: [54, 45, 6, 6],
          floor: 'floor_tiles',
          use: placed([EAST, 'seat_row/blue', 0], [NORTH, 'potted_plant', 0], [SOUTH, 'potted_plant', 5]),
          front: WEST,
        },
        dispatch: {
          box: [60, 45, 8, 6],
          floor: 'blue_carpet',
          use: both(
            placed([NORTH, 'screen_wall', 1], [NORTH, 'screen_wall', 4]),
            rows(['control_console'], 3, 2, [1, 2]),
          ),
          front: SOUTH,
        },
        manager: { box: [68, 45, 6, 6], floor: 'dark_floorboards', use: study, front: SOUTH },
        planning: { box: [54, 51, 8, 5], use: officeRows, front: NORTH },
        canteen: { box: [62, 51, 8, 5], floor: 'floor_tiles', use: largeKitchen, front: SOUTH },
        washroom: { box: [70, 51, 4, 5], floor: 'white_vinyl', use: bathroom, windows: 'wall_with_high_window' },
      },
      doors: [
        ['lobby', 'W', [2, 3], 'glass_door'],
        ['lobby', 'dispatch', 4],
        ['lobby', 'planning', 1],
        ['dispatch', 'manager', 4],
        ['dispatch', 'canteen', 3],
        ['manager', 'washroom', 1],
        ['manager', 'E', 2],
        ['planning', 'canteen', 2],
        ['canteen', 'S', 4],
      ],
    })
    map.put('reception_desk/white', 56, 46)
    map.put('canteen_table', 63, 53)
    map.put('canteen_table', 67, 53, 1)

    // Trailers at the docks, one with what pulls it, and more in the yard.
    map.put('semi_trailer/red', 17, 30, 1)
    map.put('tractor_unit/red', 17, 40, 1)
    map.put('semi_trailer', 23, 30, 1)
    map.put('semi_trailer/coal', 35, 30, 1)
    map.put('lorry/green', 61, 32, 1)
    map.put('lorry/white', 67, 32, 1)
    map.put('semi_trailer/green', 45, 33, 0)
    map.put('tractor_unit/green', 55, 41, 2)
    map.put('semi_trailer', 60, 41, 2)
    map.put('technical/coal', 48, 39, 2)
    map.put('tractor_unit', 7, 31, 1)
    map.put('tractor_unit/coal', 11, 31, 1)
    map.put('container/blue', 28, 42)
    map.put('pallets', 27, 30)
    map.put('pallets', 27, 31)
    map.put('crate_stack', 29, 30)
    map.put('dumpster', 40, 30)
    map.put('dumpster', 42, 30)
    map.put('floodlight_tower', 14, 43)
    map.put('floodlight_tower', 42, 43)
    map.put('floodlight_tower', 74, 31)
    map.put('fuel_drums/military', 5, 42)
    map.put('fuel_drums/military', 5, 43)
    map.put('tire_stack', 7, 43)

    // The containers in rows, with the machine that stacks them.
    map.put('container_stack', 6, 46)
    map.put('container_stack', 13, 46)
    map.put('container/green', 21, 46)
    map.put('container_stack', 28, 46)
    map.put('container', 5, 51)
    map.put('container_stack', 12, 51)
    map.put('container_stack', 20, 51)
    map.put('container/blue', 30, 51)
    map.put('container/green', 6, 55)
    map.put('container_stack', 12, 55)
    map.put('container', 24, 55)
    map.put('container_stack', 31, 55)
    map.put('reach_stacker', 34, 48, 2)
    map.put('bollards', 38, 46, 1)

    // The platform and the trains.
    map.put('locomotive', 10, 9)
    map.put('goods_wagon', 23, 9)
    map.put('goods_wagon/green', 34, 9)
    map.put('goods_wagon/blue', 46, 9)
    map.put('goods_wagon/grey', 57, 9)
    map.put('tank_wagon', 52, 3)
    map.put('tank_wagon', 63, 3)
    map.put('goods_wagon/grey', 14, 3)
    map.put('goods_wagon', 25, 3)
    map.put('crate_stack', 26, 13)
    map.put('crate_stack', 27, 13)
    map.put('pallets', 28, 13)
    map.put('arms_crate', 39, 13)
    map.put('crate_stack', 41, 13)
    map.put('crate_stack', 58, 13)
    map.put('pallets', 59, 13)
    map.put('barrels', 66, 13)
    map.put('barrels', 67, 13)
    map.put('water_tower', 5, 14)
    map.put('garden_shed', 4, 19)
    map.put('generator', 5, 24)
    map.put('utility_cabinet', 7, 24)
    map.put('cable_spool', 9, 18)
    map.put('pipe_rack', 8, 22)

    // The fence, with the gates of the road, of the west, and of the east, and the gaps of the tracks.
    map.run('security_fence', [3, 0], [3, 57], [77, 57], [77, 0])
    map.gate([3, 3], [3, 6])
    map.gate([3, 9], [3, 12])
    map.gate([77, 3], [77, 6])
    map.gate([77, 9], [77, 12])
    map.gate([40, 57], [47, 57], 'boom_barrier')
    map.gate([3, 36], [3, 40], 'security_gate')
    map.gate([77, 33], [77, 38], 'security_gate')
    map.gate([18, 57], [19, 57])
    map.gate([64, 57], [65, 57], 'security_gate')
    map.put('guard_booth', 48, 55)
    map.put('flagpole/purple', 52, 44)
    map.bays('along', 48, 45, [0, null, 2])

    // The road, its cars, and what grows along it.
    map.put('sedan/blue', 14, 62)
    map.put('van/green', 30, 59, 2)
    map.put('hatchback/white', 52, 62)
    map.put('lamp_post', 10, 58, 2)
    map.put('lamp_post', 34, 58, 2)
    map.put('lamp_post', 58, 58, 2)
    map.put('billboard', 70, 58, 2)
    const wild = ['bush', 'small_tree', 'birch_tree', 'bush', 'bramble']
    map.scatter([0, 0, 80, 3], wild, 0.16)
    map.scatter([0, 12, 3, 46], wild, 0.14)
    map.scatter([77, 12, 3, 46], wild, 0.14)
    map.scatter([20, 57, 60, 2], ['bush', 'small_tree'], 0.08)

    map.agents([0, 57, 13, 7])
    map.enemies(
      [20, 19, 5, 1],
      [35, 24, 3, 2],
      [32, 13, 4, 1],
      [57, 20, 6, 1],
      [61, 28, 4, 2],
      [30, 34, 3, 2],
      [46, 22, 3, 2],
      [61, 48, 4, 1],
      [56, 49, 3, 2],
      [43, 41, 2, 2],
    )
  },
}
