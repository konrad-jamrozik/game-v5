/**
 * An outpost of the cult in a clearing of the woods: a fence with a watchtower at each corner, huts and tents around a
 * yard, a store, and a place for vehicles. A dirt track runs through both gates to the rim. The Agents come out of the
 * woods in the south-west; the Enemies are all over the outpost.
 */
import { NORTH, SOUTH, WEST } from '../canvas.ts'
import { dormitory, lined, placed, racks } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const forestOutpost: PlaceMapPlan = {
  id: 'forest_outpost',
  name: 'Forest outpost',
  width: 56,
  height: 44,
  seed: 2109,
  ground: 'grass',
  enemies: 18,
  agents: 24,
  draw(map) {
    // The clearing, worn by feet and wheels, and the track through both gates.
    map.patch(8, 38, 5, 3, 'dirt')
    map.patch(6, 14, 4, 5, 'dry_grass')
    map.patch(38, 40, 7, 3, 'dry_grass')
    map.paint([14, 6, 35, 29], 'grass')
    map.patch(30, 21, 8, 9, 'packed_earth')
    map.patch(21, 26, 7, 8, 'packed_earth')
    map.patch(44, 25, 5, 9, 'packed_earth')
    map.track(
      [
        [26, 44],
        [28, 39],
        [30, 35],
        [30, 26],
        [34, 17],
        [42, 14.5],
        [56, 14.5],
      ],
      4,
      'dirt',
    )
    map.pave([39, 7, 9, 6], 'gravel')

    // The fence: screened where the woods come near, of wire where the outpost looks out over open ground.
    map.run('screened_fence', [13, 16], [13, 36], [24, 36])
    map.run('screened_fence', [13, 5], [22, 5])
    map.ring('security_fence', [13, 5, 37, 31])
    map.gate([28, 36], [32, 36], 'boom_barrier')
    map.gate([50, 13], [50, 16], 'security_gate')
    map.gate([13, 19], [13, 20], null)
    map.gate([29, 5], [30, 5], null)
    map.gate([44, 36], [45, 36], 'security_gate')
    for (const [u, v] of [
      [14, 6],
      [47, 6],
      [14, 33],
      [47, 33],
    ] as const) {
      map.put('watchtower/timber', u, v)
    }

    // The huts of the crew.
    map.building({
      walls: 'planks',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_green_steel' },
      windows: 'wall_with_window',
      rooms: { bunks: { box: [17, 7, 10, 6], use: dormitory, front: SOUTH } },
      doors: [
        ['bunks', 'S', 4],
        ['bunks', 'E', 3],
      ],
    })
    map.building({
      walls: 'planks',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_green_steel' },
      windows: 'wall_with_window',
      rooms: {
        mess: { box: [16, 16, 6, 7], use: lined({ left: ['stove/black', 'kitchen_counter'] }), front: SOUTH },
        washroom: {
          box: [22, 16, 3, 7],
          floor: 'floor_tiles',
          windows: 'wall_with_high_window',
          use: lined({ back: ['washbasin', 'shower'], right: ['toilet', 'toilet'] }),
        },
      },
      doors: [
        ['mess', 'S', 3],
        ['mess', 'N', 4],
        ['mess', 'washroom', 5],
        ['washroom', 'S', 1],
      ],
    })
    map.put('canteen_table', 18, 17, 1)
    map.put('table', 18, 21)

    // The hut of the command: the room with the map and the radio, and behind it the bed of the leader.
    map.building({
      walls: 'planks',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_rust' },
      windows: 'wall_with_window',
      rooms: {
        command: {
          box: [30, 7, 7, 7],
          use: placed(
            [NORTH, 'server_rack', 0],
            [NORTH, 'control_console', 1],
            [NORTH, 'whiteboard', 4],
            [WEST, 'filing_cabinets', 4],
          ),
          front: SOUTH,
        },
        leader: { box: [27, 7, 3, 7], use: lined({ back: ['bed'], left: ['wardrobe', 'desk'] }), front: SOUTH },
      },
      doors: [
        ['command', 'S', 4],
        ['command', 'E', 3],
        ['leader', 'command', 4],
        ['leader', 'S', 1],
      ],
      faces: [['leader', 'command', 'wall_with_banner', [1, 3]]],
    })
    map.put('map_table', 32, 10)

    // The store of arms, with a roller door to the track.
    map.building({
      walls: 'green_corrugated',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_corrugated' },
      windows: 'wall_with_high_window',
      rooms: {
        store: {
          box: [40, 18, 8, 9],
          use: racks(['crate_shelving/grey', 'arms_crate'], ['weapon_rack', 'weapon_rack']),
        },
      },
      doors: [
        ['store', 'W', [3, 4, 5], 'roller_door/green_corrugated'],
        ['store', 'N', 1],
        ['store', 'S', -2],
      ],
    })

    // The yard: the fire, the mast, the flag, and what the crew works on.
    map.put('campfire', 29, 19)
    map.put('fallen_log', 28, 17)
    map.put('bench', 27, 19, 3)
    map.put('bench', 32, 19, 1)
    map.put('woodpile', 25, 14)
    map.put('radio_mast', 37, 8)
    map.put('flagpole/purple', 33, 23)
    map.put('notice_board', 25, 24, 2)
    map.put('clothes_line', 21, 14)
    map.put('water_tower', 14, 8)
    map.put('generator', 38, 14, 2)
    map.put('fuel_drums/military', 40, 13)

    // The tents along the west fence, and the camouflaged place for the cars.
    map.put('military_tent/camouflage', 15, 25)
    map.put('military_tent/camouflage', 15, 29)
    map.put('military_tent', 20, 31, 3)
    map.put('crate_stack', 19, 25)
    map.put('crate', 19, 26)
    map.put('ammo_crates', 20, 28)
    map.put('technical/camouflage', 40, 9, 2)
    map.put('camo_net', 45, 10)
    map.put('tire_stack', 46, 9)
    map.put('barrels', 45, 7)
    map.put('workbench', 43, 7)

    // The gate, held from behind sandbags; the chicane before it.
    map.put('guard_booth', 33, 33)
    map.row('sandbags', 25, 33, 3, [1, 0])
    map.row('sandbags', 25, 34, 1, [0, 1])
    map.row('sandbags', 34, 31, 3, [1, 0])
    map.row('sandbags', 36, 32, 1, [0, 1])
    map.put('floodlight_tower', 27, 35)
    map.put('floodlight_tower', 49, 17)
    // The range, on the open ground in the south-east.
    map.row('shooting_target', 38, 34, 3, [3, 0])
    map.put('bastion_line', 37, 35, 0)
    map.put('bastion_line', 40, 35, 0)
    map.put('table', 38, 28)
    map.put('ammo_crates', 41, 28)
    // The truck that brought arms, and what was unloaded from it.
    map.pave([32, 25, 8, 3], 'packed_earth')
    map.put('military_truck/camouflage', 32, 25, 2)
    map.put('arms_crate', 38, 20, 1)
    map.put('crate_stack', 39, 19)
    map.put('pallets', 38, 24)
    map.put('cable_spool', 22, 25)

    // The woods.
    const trees = ['pine', 'pine', 'pine', 'oak_tree', 'birch_tree', 'bush', 'bush', 'bramble', 'tree_stump']
    map.keep([24, 36, 9, 8], [50, 11, 6, 7])
    map.put('boulder/granite', 10, 27)
    map.put('boulder/granite', 40, 39)
    map.put('rock_outcrop', 3, 21)
    map.put('fallen_log', 8, 31)
    map.put('fallen_log', 33, 41)
    map.put('boulder/granite', 52, 28)
    map.put('fallen_log', 34, 2)
    map.scatter([0, 0, 13, 34], trees, 0.17)
    map.scatter([0, 34, 25, 10], trees, 0.1)
    map.scatter([32, 36, 24, 8], trees, 0.16)
    map.scatter([50, 0, 6, 36], trees, 0.15)
    map.scatter([13, 0, 37, 5], trees, 0.15)

    map.agents([0, 35, 7, 8])
    map.enemies(
      [28, 21, 3, 2],
      [32, 8, 3, 2],
      [18, 9, 3, 2],
      [42, 23, 2, 2],
      [27, 32, 3, 1],
      [44, 13, 3, 1],
      [20, 18, 2, 3],
    )
  },
}
