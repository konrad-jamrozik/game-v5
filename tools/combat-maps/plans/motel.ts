/**
 * A motel on a country road: a row of rooms and a short wing around a car park, with the office at one end and a
 * covered passage at the corner that leads to the back. The Enemies sit in the two rooms at the corner; the Agents
 * come along the road, behind its hedge.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import type { Furnish } from '../draft.ts'
import { bathroom, lined, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

const motelRoom: Furnish = (room) => {
  room.against(EAST, room.dice.pick(['double_bed', 'double_bed/red', 'double_bed/green']), 1)
  room.against(EAST, 'bedside_table', 0)
  room.against(WEST, 'tv_cabinet', 1)
  room.against(SOUTH, 'armchair', -1)
}

export const motel: PlaceMapPlan = {
  id: 'motel',
  name: 'Motel',
  width: 32,
  height: 24,
  seed: 2101,
  ground: 'grass',
  enemies: 3,
  agents: 12,
  draw(map) {
    // The road along the south, the car park with a bay before each room, and the way in from the one to the other.
    map.pave([0, 19, 32, 5], 'asphalt')
    for (let x = 1; x < 32; x += 4) {
      map.pave([x, 21, 2, 1], 'asphalt_line_we')
    }
    map.pave([7, 11, 17, 7], 'asphalt')
    map.pave([17, 18, 5, 1], 'asphalt')
    for (const x of [7, 11, 15]) {
      map.pave([x, 11, 1, 5], 'asphalt_line_ns')
    }
    map.paint([7, 9, 18, 2], 'paving')
    map.paint([23, 2, 2, 16], 'paving')
    map.paint([2, 10, 5, 2], 'paving')
    map.paint([0, 0, 32, 2], 'gravel')

    const rooms = [0, 1, 2, 3].map((k) => 7 + 4 * k)
    map.building({
      walls: 'cream_plaster',
      floor: 'blue_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        reception: {
          box: [2, 5, 5, 5],
          floor: 'floor_tiles',
          use: placed(
            [NORTH, 'potted_plant', 0],
            [WEST, 'sofa', 3],
            [EAST, 'vending_machine', 1],
            [EAST, 'newspaper_rack', 3],
          ),
        },
        manager: {
          box: [2, 2, 5, 3],
          floor: 'floorboards',
          use: lined({ back: ['desk'], left: ['filing_cabinets'], right: ['bookshelf'] }),
        },
        ...Object.fromEntries(
          rooms.flatMap((x, k) => [
            [`room${k}`, { box: [x, 4, 4, 5] as const, use: motelRoom, front: SOUTH }],
            [
              `bath${k}`,
              { box: [x, 2, 4, 2] as const, use: bathroom, floor: 'floor_tiles', windows: 'wall_with_high_window' },
            ],
          ]),
        ),
      },
      doors: [
        ['reception', 'S', 3],
        ['reception', 'W', 1],
        ['reception', 'manager', 1],
        ['manager', 'N', 3],
        ...rooms.flatMap(
          (_, k) =>
            [
              [`room${k}`, 'S', 0],
              [`room${k}`, `bath${k}`, 1],
            ] as const,
        ),
        ['room0', 'room1', 3],
        ['room2', 'room3', 3],
      ],
    })
    map.put('reception_desk', 3, 6)
    map.building({
      walls: 'cream_plaster',
      floor: 'blue_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        laundry: {
          box: [25, 2, 7, 4],
          floor: 'floor_tiles',
          windows: 'wall_with_high_window',
          use: lined({
            right: ['washing_machine', 'washing_machine', 'washing_machine'],
            back: ['shelf', 'shelf', 'steel_table'],
          }),
        },
        linen: {
          box: [25, 6, 7, 3],
          floor: 'floor_tiles',
          windows: null,
          use: lined({
            right: ['shelf', 'shelf'],
            left: ['trolley'],
            front: ['shelf', 'shelf', 'crate_stack', 'shelf'],
          }),
        },
        room4: { box: [25, 9, 5, 4], use: motelRoom, front: WEST },
        bath4: { box: [30, 9, 2, 4], use: bathroom, floor: 'floor_tiles', windows: null },
        room5: { box: [25, 13, 5, 4], use: motelRoom, front: WEST },
        bath5: { box: [30, 13, 2, 4], use: bathroom, floor: 'floor_tiles', windows: null },
      },
      doors: [
        ['laundry', 'W', 1],
        ['laundry', 'N', 3],
        ['laundry', 'linen', 2],
        ['linen', 'W', 1],
        ['room4', 'W', 0],
        ['room4', 'bath4', 1],
        ['room5', 'W', 0],
        ['room5', 'bath5', 1],
        ['room4', 'room5', 1],
      ],
    })
    // The roofs over the walk before the rooms and over the passage to the back.
    map.shelter([7, 9, 16, 2], 'roof_corrugated')
    map.shelter([23, 2, 2, 15], 'roof_corrugated')
    for (const x of [7, 11, 15, 19]) {
      map.put('porch_post', x, 10)
    }
    for (const y of [12, 16]) {
      map.put('porch_post', 23, y)
    }
    map.put('vending_machine/blue', 23, 4, 3)
    map.put('vending_machine/white', 23, 5, 3)

    map.car(8, 11, 3)
    map.car(12, 11, 3)
    map.put('pickup/mustard', 18, 13, 0)
    map.put('motel_sign', 22, 18)
    // The hedge along the road, which hides whoever comes along it.
    map.row('hedge', 2, 18, 14, [1, 0])
    map.paint([1, 10, 1, 9], 'paving')
    map.keep([1, 10, 1, 9])
    // The pool beside the car park.
    map.paint([2, 12, 5, 6], 'terracotta_paving')
    map.put('swimming_pool', 2, 12, 1)
    map.row('planter', 6, 12, 3, [0, 2], 1)
    map.put('sun_lounger', 0, 12, 1)
    map.put('sun_lounger/red', 0, 15, 1)
    map.put('lamp_post', 16, 18)
    map.put('flower_bed', 26, 18, 0)
    map.put('flower_bed/golden', 28, 18, 0)
    map.put('dumpster', 26, 1, 2)
    map.put('utility_cabinet', 12, 1, 2)
    map.put('gas_cylinders', 17, 1, 2)
    map.put('bin', 21, 11, 0)
    map.put('van', 1, 19, 0)
    map.put('small_tree', 0, 10)
    map.put('tree', 0, 6)
    map.scatter([0, 2, 2, 10], ['bush'], 0.1)
    map.scatter([25, 17, 7, 2], ['bush'], 0.15)

    map.agents([0, 19, 7, 5])
    map.enemies([20, 5, 2, 3], [25, 10, 2, 2])
  },
}
