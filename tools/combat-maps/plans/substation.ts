/**
 * An electrical substation in the fields: three transformers in bays between fire walls, rows of circuit breakers under
 * the busbars, from which the power lines go south, and a switch house, all inside a fence. The Enemies lay charges at
 * the transformers and hold the switch house; the Agents come along the road from the west.
 */
import { SOUTH, WEST } from '../canvas.ts'
import { lined, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const substation: PlaceMapPlan = {
  id: 'substation',
  name: 'Substation',
  width: 40,
  height: 32,
  seed: 2104,
  ground: 'grass',
  enemies: 7,
  agents: 16,
  draw(map) {
    map.road('across', 27)
    map.paint([5, 3, 30, 21], 'gravel')
    // The drive from the road to the forecourt of the switch house, and the paths between the rows.
    map.pave([10, 15, 7, 12], 'asphalt')
    map.paint([5, 14, 12, 1], 'concrete_ground')
    map.paint([17, 9, 17, 1], 'concrete_ground')
    map.paint([17, 18, 17, 1], 'concrete_ground')
    map.paint([17, 9, 1, 10], 'concrete_ground')
    map.paint([33, 9, 1, 10], 'concrete_ground')

    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_high_window',
      rooms: {
        switchgear: { box: [7, 5, 10, 4] },
        control: {
          box: [7, 9, 6, 5],
          floor: 'floor_tiles',
          windows: 'wall_with_large_window',
          use: placed([WEST, 'filing_cabinets', 0], [SOUTH, 'potted_plant', 5]),
        },
        batteries: {
          box: [13, 9, 4, 5],
          use: lined({ back: ['server_rack', 'server_rack'], right: ['shelf', 'shelf'] }),
        },
      },
      doors: [
        ['switchgear', 'E', 1],
        ['switchgear', 'W', 2],
        ['switchgear', 'control', 0],
        ['switchgear', 'batteries', 2],
        ['control', 'S', 3],
        ['control', 'batteries', 3],
        ['batteries', 'S', 2],
      ],
      faces: [['switchgear', 'control', 'wall_with_screens', [2, 5]]],
    })
    for (const u of [8, 10, 12, 14]) {
      map.put(u % 4 === 0 ? 'switchgear' : 'switchgear/blue', u, 5)
    }
    map.put('switchgear', 9, 8, 2)
    map.put('switchgear/blue', 11, 8, 2)
    map.put('switchgear', 13, 8, 2)
    map.put('control_console', 9, 10)
    map.put('desk', 8, 12, 2)

    // The transformers in their bays, and in front of each its breakers under the busbars.
    for (const [k, u] of [19, 24, 29].entries()) {
      map.put(k === 1 ? 'power_transformer/grey' : 'power_transformer', u, 5)
      map.put('fire_wall', u - 1, 4, 1)
      for (const v of [10, 15, 20]) {
        map.put('busbar_post', u + 2, v)
      }
      map.put('circuit_breaker', u, 12)
      map.put('circuit_breaker', u + 2, 13)
      map.put('circuit_breaker', u, 17)
      map.put('utility_cabinet', u + 3, 16)
    }
    map.put('fire_wall', 33, 4, 1)
    map.put('explosive_charge', 21, 8)
    map.put('explosive_charge', 27, 8)
    map.put('explosive_charge', 30, 8)
    map.put('explosive_charge', 28, 13)
    // The lines go south over the road.
    map.put('pylon', 20, 25)
    map.put('pylon', 30, 25)

    map.ring('security_fence', [5, 3, 30, 21])
    map.gate([11, 24], [16, 24], 'security_gate')
    map.gate([5, 14], [5, 16], 'security_gate')
    map.gate([26, 3], [28, 3])
    map.gate([35, 19], [35, 20], 'security_gate')

    map.put('lorry/red', 13, 15, 1)
    map.put('van', 10, 18, 3)
    map.put('transformer', 7, 16)
    map.put('cable_spool', 7, 18)
    map.put('cable_spool', 7, 21)
    map.put('crate_stack', 6, 20)
    map.put('pallets', 9, 22)
    map.put('container', 23, 21)
    map.put('crate_stack', 18, 22)
    map.put('barrels', 32, 22)
    map.put('barrels', 33, 22)
    map.put('floodlight_tower', 6, 4)
    map.put('floodlight_tower', 33, 21)
    map.put('bin', 12, 14, 0)
    map.put('signpost', 9, 25)
    map.put('lamp_post', 17, 25)

    // The meadow and the trees around the fence.
    map.patch(2, 14, 2.4, 5, 'dry_grass')
    map.patch(37.5, 10, 2, 7, 'dry_grass')
    map.patch(24, 1, 6, 1.4, 'dry_grass')
    for (const [u, v] of [
      [1, 2],
      [3, 6],
      [1, 10],
      [3, 19],
      [37, 3],
      [38, 14],
      [36, 22],
      [15, 0],
    ] as const) {
      map.put('oak_tree', u, v)
    }
    map.put('boulder', 0, 22)
    map.row('hedge', 4, 22, 4, [0, 1])
    map.put('sedan/coal', 1, 28, 0)
    map.scatter([0, 0, 5, 26], ['bush', 'tree', 'bramble', 'bush'], 0.14)
    map.scatter([5, 0, 30, 3], ['bush', 'bramble', 'tree', 'tree_stump'], 0.14)
    map.scatter([35, 0, 5, 26], ['bush', 'tree', 'rock', 'fallen_log'], 0.14)
    map.scatter([17, 24, 23, 3], ['bush', 'rock'], 0.08)

    map.agents([0, 24, 5, 8])
    map.enemies([18, 8, 3, 1], [23, 8, 3, 1], [28, 8, 2, 1], [25, 14, 3, 1], [8, 11, 4, 1])
  },
}
