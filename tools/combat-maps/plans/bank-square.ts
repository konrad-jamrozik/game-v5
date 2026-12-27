/**
 * A bank on a city square, robbed. Its hall of marble opens on the street before the square; the vault lies behind it,
 * and the robbers have blown a hole through its back wall to the lane. They hold the hall, the vault, the square, and
 * two houses beside it, with their vans before the doors. The Agents come from the north-west, where the police have
 * closed the lane and the street.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { shopHouse } from '../houses.ts'
import {
  barber,
  bookshop,
  both,
  cafe,
  clothesShop,
  florist,
  grocery,
  launderette,
  lined,
  officeRows,
  placed,
  study,
} from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const bankSquare: PlaceMapPlan = {
  id: 'bank_square',
  name: 'Bank square',
  width: 80,
  height: 64,
  seed: 2113,
  ground: 'paving',
  enemies: 33,
  agents: 40,
  draw(map) {
    // Four streets around the square and past the bank, and the lane behind it.
    map.road('across', 32)
    map.road('across', 56)
    map.road('along', 16)
    map.road('along', 59)
    for (const [u, v] of [
      [16, 32],
      [59, 32],
      [16, 56],
      [59, 56],
    ] as const) {
      map.pave([u, v, 5, 5], 'asphalt')
    }
    map.pave([0, 2, 16, 4], 'asphalt')
    map.pave([21, 2, 38, 4], 'asphalt')
    map.crossing('along', [16, 29, 5, 2])
    map.crossing('along', [16, 38, 5, 2])
    map.crossing('along', [59, 29, 5, 2])
    map.crossing('along', [59, 53, 5, 2])
    map.crossing('across', [22, 56, 2, 5])
    map.crossing('across', [56, 56, 2, 5])
    map.crossing('across', [39, 32, 2, 5])
    map.paint([24, 39, 32, 15], 'cobbles')
    map.paint([34, 41, 11, 11], 'terracotta_paving')

    // The hall of the bank: the counters with those who serve behind them, and pillars before.
    map.building({
      walls: 'sandstone',
      floor: 'marble_floor',
      roof: { shape: 'flat', material: 'roof_copper' },
      windows: 'wall_with_window',
      tall: true,
      rooms: { hall: { box: [31, 16, 18, 13] } },
      doors: [
        ['hall', 'S', [7, 8, 9, 10], 'glass_door'],
        ['hall', 'N', 1],
        ['hall', 'N', [8, 9], 'high_opening'],
        ['hall', 'N', 16],
        ['hall', 'W', 3],
        ['hall', 'W', 9],
        ['hall', 'E', 2],
        ['hall', 'E', 9],
      ],
    })
    for (const u of [33, 35, 37, 39, 41, 43, 45]) {
      map.put('teller_counter', u, 20)
    }
    map.row('stone_column/marble', 33, 23, 4, [4, 0])
    map.row('stone_column/marble', 34, 26, 2, [11, 0])
    map.put('bench', 37, 24)
    map.put('bench', 41, 24)
    map.put('desk', 32, 17)
    map.put('filing_cabinets', 35, 16)
    map.put('desk', 43, 17)
    map.put('cash_machine', 31, 27, 3)
    map.put('cash_machine', 31, 26, 3)
    map.put('potted_plant', 48, 28)
    map.put('gold_trolley', 39, 18)
    map.put('table', 36, 28, 2)

    // The bay in which the money comes and goes, the vault with the hole in its back wall, and the way to it.
    map.building({
      walls: 'sandstone',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        bay: {
          box: [45, 7, 11, 9],
          use: lined({ right: ['shelf', 'lockers'], front: ['crate_stack'] }),
          front: NORTH,
        },
      },
      doors: [
        ['bay', 'N', [3, 4, 5, 6], 'roller_door'],
        ['bay', 'E', 6],
        ['bay', 'W', 7],
        ['bay', 'S', -2],
      ],
    })
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: null,
      rooms: {
        vault: { box: [35, 7, 10, 6], floor: 'steel_deck' },
        guard: { box: [35, 13, 10, 3], floor: 'marble_floor', use: placed([WEST, 'security_counter', 0]) },
      },
      doors: [
        ['vault', 'guard', 4, 'vault_door'],
        ['vault', 'N', [6, 7], 'wall_breach'],
      ],
    })
    map.row('deposit_boxes', 35, 7, 2, [2, 0])
    map.row('deposit_boxes', 43, 7, 1, [0, 0])
    map.put('deposit_boxes', 35, 9, 3)
    map.put('deposit_boxes', 44, 10, 1)
    map.put('safe', 35, 12)
    map.put('safe', 36, 12)
    map.put('gold_trolley', 39, 10)
    map.put('gold_trolley', 41, 9)
    map.put('table', 42, 11)
    map.put('rubble', 39, 5)
    map.put('explosive_charge', 38, 14)
    map.put('armoured_car/white', 48, 9, 1)
    // The wing of the offices, and that of the guards and of who works here.
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        deposits: {
          box: [31, 7, 4, 9],
          floor: 'marble_floor',
          windows: 'wall_with_barred_window',
          use: placed([EAST, 'deposit_boxes', 0], [EAST, 'deposit_boxes', 2], [WEST, 'bench', 1]),
        },
        loans: { box: [24, 7, 7, 8], use: officeRows, front: SOUTH },
        meeting: { box: [24, 15, 7, 7], floor: 'blue_carpet' },
        manager: { box: [24, 22, 7, 7], floor: 'dark_floorboards', use: study, front: NORTH },
      },
      doors: [
        ['deposits', 'loans', 5],
        ['loans', 'meeting', 4],
        ['loans', 'W', 5],
        ['meeting', 'manager', 1],
      ],
    })
    map.put('conference_table', 25, 17)
    map.put('whiteboard', 26, 21, 2)
    map.building({
      walls: 'sandstone',
      inner: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        security: {
          box: [49, 16, 7, 5],
          floor: 'blue_carpet',
          windows: 'wall_with_barred_window',
          use: both(placed([NORTH, 'screen_wall', 0], [NORTH, 'control_console', 1, 2]), lined({ right: ['lockers'] })),
          front: SOUTH,
        },
        staff: {
          box: [49, 21, 7, 8],
          floor: 'floor_tiles',
          use: both(
            lined({ back: ['kitchen_counter', 'fridge'], right: ['sofa', 'vending_machine'] }),
            placed([SOUTH, 'potted_plant', 0]),
          ),
          front: SOUTH,
        },
      },
      doors: [
        ['security', 'staff', 4],
        ['staff', 'E', 4],
      ],
    })
    map.put('dining_table', 51, 24)

    // Before the bank: columns, flags, and the vans in which they mean to leave.
    map.row('stone_column/marble', 32, 30, 3, [3, 0])
    map.row('stone_column/marble', 42, 30, 3, [3, 0])
    map.put('flagpole/green', 30, 30)
    map.put('flagpole/green', 50, 30)
    map.put('planter/flowers', 26, 30)
    map.put('planter/flowers', 52, 30)
    map.put('van/coal', 33, 32)
    map.put('van/coal', 44, 33, 2)
    map.put('van', 25, 32, 1)
    map.put('technical/coal', 55, 32, 1)
    map.put('crate_stack', 41, 31)

    // The square: the fountain, flower beds, trees, a market on one side, and the tables of the café on the other.
    map.put('fountain', 38, 45)
    for (const [u, v, turns] of [
      [35, 42, 0],
      [42, 42, 0],
      [35, 50, 0],
      [42, 50, 0],
    ] as const) {
      map.put('flower_bed', u, v, turns)
    }
    map.put('bench', 36, 44, 1)
    map.put('bench', 42, 47, 3)
    map.put('statue', 28, 45)
    map.put('statue', 50, 45)
    for (const u of [25, 31, 47, 53]) {
      map.put('street_planter_tree', u, 40)
      map.put('street_planter_tree', u, 52)
    }
    map.put('market_stall', 26, 49)
    map.put('market_stall/green', 29, 49)
    map.put('market_stall', 26, 42, 2)
    map.put('market_stall/green', 29, 42, 2)
    map.put('flower_stall', 32, 48, 1)
    map.put('food_cart', 47, 49)
    map.put('cafe_table', 53, 43)
    map.put('cafe_table/blue', 53, 46)
    map.put('cafe_table', 53, 49)
    map.put('cafe_table/blue', 50, 42)
    map.put('kiosk', 46, 53, 2)
    map.put('newspaper_rack', 48, 53)
    map.put('lamp_post', 34, 39)
    map.put('lamp_post', 45, 39)
    map.put('lamp_post', 34, 53)
    map.put('lamp_post', 44, 53)
    map.row('street_barricade', 34, 38, 1, [0, 0])
    map.put('street_barricade', 41, 38)
    map.row('bollards', 26, 54, 1, [0, 0])
    map.put('bike_rack', 50, 54)
    map.put('phone_box', 57, 41)

    // Houses along the streets in the west and in the east.
    shopHouse(map.part([0, 8, 14, 11], EAST), {
      walls: null,
      roof: { shape: 'flat', material: 'roof_gravel' },
      shops: [
        { wide: 6, use: clothesShop, floor: 'floorboards' },
        { wide: 5, use: bookshop, floor: 'green_carpet' },
      ],
      hasBackDoors: false,
      sideDoors: ['right'],
    })
    map.building({
      walls: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        reception: {
          box: [7, 19, 7, 10],
          floor: 'marble_floor',
          use: placed([SOUTH, 'sofa', 1], [NORTH, 'potted_plant', 0]),
          front: EAST,
        },
        office: { box: [0, 19, 7, 10], use: officeRows, front: EAST },
      },
      doors: [
        ['reception', 'E', [4, 5], 'glass_door'],
        ['reception', 'office', 2],
        ['reception', 'S', 4],
        ['office', 'S', 1],
      ],
    })
    map.put('reception_desk/dark', 9, 23, 3)
    shopHouse(map.part([0, 38, 14, 16], EAST), {
      walls: 'cream_plaster',
      roof: { shape: 'gable', material: 'roof_tiles' },
      shops: [
        { wide: 5, use: florist },
        { wide: 6, use: barber },
        { wide: 5, use: launderette },
      ],
      hasBackDoors: false,
      sideDoors: ['left', 'right'],
    })
    shopHouse(map.part([66, 8, 14, 10], WEST), {
      walls: 'tan_brick',
      roof: { shape: 'flat', material: 'roof_gravel' },
      tall: true,
      shops: [{ wide: 10, use: grocery }],
      hasBackDoors: false,
      sideDoors: ['left'],
    })
    shopHouse(map.part([66, 18, 14, 11], WEST), {
      walls: 'white_plaster',
      roof: { shape: 'gable', material: 'roof_slate' },
      shops: [
        { wide: 6, use: bookshop, floor: 'dark_floorboards' },
        { wide: 5, use: barber },
      ],
      hasBackDoors: false,
      sideDoors: ['right'],
    })
    shopHouse(map.part([66, 38, 14, 16], WEST), {
      walls: null,
      roof: { shape: 'flat', material: 'roof_gravel' },
      shops: [
        { wide: 9, use: cafe, floor: 'dark_floorboards' },
        { wide: 7, use: clothesShop, floor: 'floorboards' },
      ],
      hasBackDoors: false,
      sideDoors: ['left', 'right'],
    })

    // Along the streets.
    for (const v of [9, 15, 21, 27, 41, 47, 53]) {
      map.put('street_planter_tree', 15, v)
      map.put('street_planter_tree', 64, v)
    }
    map.put('lamp_post', 22, 12)
    map.put('lamp_post', 22, 24)
    map.put('lamp_post', 57, 12)
    map.put('lamp_post', 57, 24)
    map.put('sedan/silver', 19, 14, 1)
    map.put('hatchback/mustard', 16, 20, 3)
    map.put('sedan/navy', 62, 14, 1)
    map.put('pickup/green', 59, 43, 3)
    map.put('hatchback/blue', 62, 22, 1)
    map.put('sedan/white', 38, 59)
    map.put('van/green', 44, 56, 2)
    map.put('bus_shelter', 24, 61, 0)
    map.put('bus', 22, 58, 0)
    map.put('newspaper_rack', 15, 31)
    map.put('hydrant', 23, 37)
    map.put('dumpster', 28, 6, 2)
    map.put('dumpster', 53, 6, 2)
    map.put('van/coal', 44, 3, 0)
    map.put('technical/coal', 33, 2, 2)
    map.row('hedge', 26, 1, 30, [1, 0])

    map.row('hedge', 0, 63, 14, [1, 0])
    map.row('hedge', 24, 63, 34, [1, 0])
    map.row('hedge', 65, 63, 15, [1, 0])

    // The police have closed the lane and the street in the north-west.
    map.put('police_car', 18, 3, 1)
    map.put('police_car', 12, 2, 0)
    map.put('ambulance', 5, 4, 0)
    map.put('police_barrier', 16, 8)
    map.put('police_barrier', 19, 8)
    map.put('police_barrier', 22, 3, 1)

    map.agents([0, 0, 16, 8])
    map.enemies(
      [36, 21, 7, 2],
      [36, 18, 2, 2],
      [38, 9, 4, 1],
      [47, 14, 3, 1],
      [26, 24, 3, 2],
      [36, 30, 4, 1],
      [35, 39, 4, 2],
      [46, 41, 3, 2],
      [70, 46, 2, 3],
      [70, 22, 2, 3],
    )
  },
}
