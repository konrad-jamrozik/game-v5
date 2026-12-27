/**
 * A small hotel in the country: a white house with a lobby, a lounge, a dining room, and two guest rooms along a
 * corridor, a drive around a fountain before it, a hedged garden to its west, and a pool to its east. The Enemies are
 * in the house and in the garden already; the Agents come along the road from the east.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, bedroom, largeKitchen, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const countryHotel: PlaceMapPlan = {
  id: 'country_hotel',
  name: 'Country hotel',
  width: 40,
  height: 32,
  seed: 2105,
  ground: 'grass',
  enemies: 7,
  agents: 16,
  draw(map) {
    map.road('across', 27)
    map.pave([0, 0, 40, 2], 'gravel')
    // The drive: through the gate and around the fountain.
    map.pave([13, 15, 14, 9], 'gravel')
    map.pave([17, 24, 6, 3], 'gravel')
    map.paint([17, 18, 6, 5], 'grass')
    map.paint([16, 15, 8, 2], 'paving')
    map.paint([6, 9, 3, 6], 'paving')
    map.paint([31, 3, 9, 13], 'terracotta_paving')
    map.paint([23, 2, 8, 1], 'paving')

    map.building({
      walls: 'white_plaster',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_large_window',
      rooms: {
        suite: { box: [9, 3, 6, 4], floor: 'blue_carpet', use: bedroom, front: SOUTH },
        suiteBath: {
          box: [15, 3, 2, 4],
          floor: 'floor_tiles',
          use: bathroom,
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
        guest: { box: [17, 3, 4, 4], floor: 'green_carpet', use: bedroom, front: SOUTH },
        guestBath: {
          box: [21, 3, 2, 4],
          floor: 'floor_tiles',
          use: bathroom,
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
        kitchen: { box: [23, 3, 8, 4], floor: 'floor_tiles', use: largeKitchen, front: SOUTH },
        corridor: { box: [9, 7, 22, 2], floor: 'red_carpet' },
        lounge: {
          box: [9, 9, 7, 6],
          use: placed(
            [NORTH, 'piano', 1],
            [NORTH, 'bookshelf', 3],
            [SOUTH, 'potted_plant', 0],
            [EAST, 'bar_shelf', 2],
            [SOUTH, 'armchair', 6],
          ),
        },
        lobby: {
          box: [16, 9, 8, 6],
          floor: 'marble_floor',
          use: placed(
            [WEST, 'potted_plant', 5],
            [EAST, 'potted_plant', 5],
            [WEST, 'sofa/red', 2],
            [EAST, 'newspaper_rack', 0],
          ),
        },
        dining: {
          box: [24, 9, 7, 6],
          floor: 'dark_floorboards',
          use: placed([NORTH, 'potted_plant', 0], [NORTH, 'bookshelf', 4]),
        },
      },
      doors: [
        ['suite', 'corridor', 2],
        ['suite', 'suiteBath', 1],
        ['suite', 'W', 2],
        ['guest', 'corridor', 1],
        ['guest', 'guestBath', 1],
        ['kitchen', 'corridor', 2],
        ['kitchen', 'N', 5],
        ['corridor', 'W', 0],
        ['corridor', 'E', 1],
        ['corridor', 'lounge', 5, 'archway'],
        ['corridor', 'lobby', [2, 3], 'archway'],
        ['corridor', 'dining', 2, 'archway'],
        ['lounge', 'W', [2, 3], 'glass_door'],
        ['lobby', 'S', [3, 4], 'glass_door'],
        ['dining', 'E', [2, 3], 'glass_door'],
      ],
      faces: [
        ['suite', 'corridor', 'wall_with_pictures', [3, 6]],
        ['guest', 'corridor', 'wall_with_pictures', [2, 4]],
        ['lounge', 'lobby', 'wall_with_pictures', [0, 2]],
      ],
    })
    map.put('fireplace', 9, 13, 3)
    map.put('sofa', 11, 12, 1)
    map.put('table', 11, 11)
    map.put('bar_counter', 13, 10, 1)
    map.put('reception_desk', 20, 10)
    map.put('luggage_trolley', 17, 13, 1)
    for (const [u, v] of [
      [25, 10],
      [28, 10],
      [25, 13],
      [28, 13],
    ] as const) {
      map.put(u === 25 ? 'restaurant_table' : 'restaurant_table/red', u, v)
    }

    // The porch, the fountain in its lawn, and the cars of the guests.
    map.shelter([16, 15, 8, 2], 'roof_membrane')
    for (const u of [16, 18, 21, 23]) {
      map.put('pillar', u, 16)
    }
    map.put('fountain', 18, 19)
    map.put('flower_bed', 17, 18)
    map.put('flower_bed/golden', 20, 18)
    map.put('flower_bed/golden', 17, 22, 2)
    map.put('flower_bed', 20, 22, 2)
    map.put('sedan/coal', 24, 17, 3)
    map.put('hatchback/silver', 13, 16, 3)
    map.put('van', 24, 0, 0)

    // The hedged garden to the west: beds around a statue, with ways in on three sides.
    map.paint([1, 4, 7, 12], 'gravel')
    map.keep([3, 4, 2, 4], [3, 12, 2, 4], [7, 9, 2, 2])
    for (const v of [4, 15]) {
      map.row('hedge', 1, v, 2, [1, 0])
      map.row('hedge', 5, v, 3, [1, 0])
    }
    map.row('hedge', 0, 4, 12, [0, 1])
    map.put('hedge', 7, 5)
    map.put('hedge', 7, 6)
    map.put('hedge', 7, 13)
    map.put('hedge', 7, 14)
    map.put('statue', 3, 9)
    map.put('flower_bed', 1, 6)
    map.put('flower_bed/golden', 5, 6)
    map.put('flower_bed/golden', 1, 13)
    map.put('flower_bed', 5, 13)
    map.put('bench', 1, 9, 3)
    map.put('potted_plant', 5, 8)
    map.put('potted_plant', 5, 11)

    // The terrace with its pool.
    map.put('swimming_pool', 33, 4)
    map.put('sun_lounger', 38, 9, 1)
    map.put('sun_lounger/red', 38, 11, 1)
    map.put('sun_lounger/green', 38, 13, 1)
    map.put('cafe_table', 33, 10)
    map.put('cafe_table/red', 34, 13)
    map.row('planter', 32, 16, 4, [2, 0])
    map.put('planter', 39, 3, 1)
    map.put('barbecue', 31, 4, 3)
    map.put('dumpster', 29, 2, 2)

    // The lawns before the house, and the hedge and the gate along the road.
    map.row('hedge', 0, 25, 4, [1, 0])
    map.row('hedge', 5, 25, 11, [1, 0])
    map.row('hedge', 24, 25, 16, [1, 0])
    map.run('stone_wall', [0, 26], [40, 26])
    map.gate([17, 26], [23, 26])
    map.gate([4, 26], [5, 26], 'wooden_gate')
    map.keep([4, 25, 1, 1])
    map.put('flagpole/red', 15, 23)
    map.put('flagpole/green', 24, 23)
    map.put('signpost', 16, 24)
    for (const [u, v] of [
      [2, 19],
      [7, 22],
      [10, 18],
      [30, 21],
      [35, 19],
      [38, 23],
    ] as const) {
      map.put('oak_tree', u, v)
    }
    map.put('bench', 8, 17)
    map.put('bench', 33, 22)
    map.put('sedan/navy', 26, 27, 0)
    map.scatter([0, 16, 13, 9], ['bush', 'small_tree', 'flower_bed'], 0.06)
    map.scatter([27, 16, 13, 9], ['bush', 'small_tree', 'flower_bed'], 0.06)

    map.agents([31, 27, 9, 5])
    map.enemies([5, 9, 2, 2], [10, 7, 3, 1], [11, 10, 2, 1], [19, 12, 3, 1], [26, 12, 3, 1], [32, 9, 1, 2])
  },
}
