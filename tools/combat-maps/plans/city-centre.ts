/**
 * A city centre under attack. An avenue comes down from the north to the main street, on which the trams run, and looks
 * across it at the market square, its fountain, and the town hall under its clock tower. East of the square is a
 * shopping centre around an arcade under glass, west of it rows of shops with yards behind them, and south of it a
 * theatre, offices, a park, and a car park. The Enemies are spread in groups over all of it. The Agents come down the
 * avenue, which the police have closed.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import type { Draft } from '../draft.ts'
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
  rows,
  study,
} from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

/** A chemist's: medicine along the Walls and in the middle, the till by the front. */
const chemist = both(
  lined({ back: ['medicine_racks', 'specimen_fridge', 'specimen_fridge', 'shelf'] }),
  rows(['gondola_shelf'], 4, 2, [1, 2]),
  placed([SOUTH, 'checkout', 0, 1]),
)

/** A shop for televisions and games. */
const electronics = both(
  lined({
    back: ['tv_cabinet/black', 'tv_cabinet/black', 'tv_cabinet/black', 'arcade_machine'],
    left: ['shelf', 'shelf', 'shelf'],
    right: ['arcade_machine/red', 'arcade_machine', 'arcade_machine/green'],
  }),
  rows(['table', 'tv_cabinet/black', 'tv_cabinet'], 3, 2, [2, 2]),
  placed([SOUTH, 'checkout', 0, 1]),
)

/** A bookshop that is wider than deep: shelves back to back across it, the till by the front. */
const books = (room: Draft): void => {
  lined({ back: Array<string>(Math.floor(room.w / 2)).fill('bookshelf') })(room)
  for (let v = 2; v + 1 < room.d - 3; v += 4) {
    for (let u = 0; u + 1 < room.w; u += 3) {
      room.fit('bookshelf', u, v, 2)
      room.fit('bookshelf', u, v + 1, 0)
    }
  }
  room.fit('checkout', 0, room.d - 2)
  room.fit('armchair', room.w - 1, room.d - 3, 1)
}

/** A supermarket: fridges along the back, long shelves with ways between them, and a row of tills before the way out. */
const supermarket = (room: Draft): void => {
  lined({ back: Array<string>(room.w).fill('fridge') })(room)
  for (let v = 2; v < room.d - 5; v += 2) {
    for (let u = 1; u + 3 < room.w; u += 4) {
      room.fit('gondola_shelf', u, v)
    }
  }
  for (let u = 1; u + 2 < room.w; u += 3) {
    room.fit(u % 2 === 0 ? 'checkout' : 'checkout/red', u, room.d - 3, 1)
  }
}

/** A hall of a cinema: the screen at the back, and rows of seats that look at it. */
const screen = (room: Draft): void => {
  const middle = Math.floor(room.w / 2)
  room.fit('screen_wall', middle - 3, 0)
  room.fit('screen_wall', middle, 0)
  room.fit('loudspeaker', 0, 0)
  room.fit('loudspeaker', room.w - 1, 0)
  for (let v = 3; v < room.d - 1; v += 2) {
    room.fit('seat_row/purple', middle - 5, v, 2)
    room.fit('seat_row/purple', middle - 2, v, 2)
    room.fit('seat_row/purple', middle + 2, v, 2)
  }
}

export const cityCentre: PlaceMapPlan = {
  id: 'city_centre',
  name: 'City centre',
  width: 120,
  height: 96,
  seed: 2120,
  ground: 'paving',
  enemies: 87,
  agents: 80,
  draw(map) {
    // The streets: the avenue, the main street with the tracks of the trams, one in the west, and two in the south.
    map.road('along', 26)
    map.road('across', 72)
    map.road('along', 62, 5, 77, 96)
    map.road('along', 51, 7, 0, 21)
    map.road('across', 21, 9)
    map.pave([0, 24, 120, 3], 'tram_track')
    for (const u of [31, 59, 88]) {
      map.crossing('across', [u, 21, 3, 3])
      map.crossing('across', [u, 27, 3, 3])
    }
    map.crossing('along', [51, 18, 7, 2])
    map.crossing('along', [26, 18, 5, 2])
    map.crossing('along', [26, 31, 5, 2])
    map.crossing('along', [26, 69, 5, 2])
    map.crossing('across', [58, 72, 3, 5])
    map.crossing('across', [32, 72, 3, 5])

    // The market square, with its fountain in the axis of the avenue.
    map.paint([33, 33, 44, 37], 'cobbles')
    map.paint([48, 35, 13, 14], 'terracotta_paving')
    map.put('fountain/marble', 53, 40)
    map.put('bench', 53, 37)
    map.put('bench', 54, 45, 2)
    map.put('bench', 50, 41, 3)
    map.put('bench', 58, 41, 1)
    for (const u of [49, 59]) {
      for (const v of [36, 46]) {
        map.put('street_planter_tree', u, v)
      }
      map.put('flower_bed', u === 49 ? 50 : 57, 36)
      map.put('flower_bed', u === 49 ? 50 : 57, 46)
    }

    // The lane from the street in the south to the square, for those who bring the goods.
    map.pave([67, 47, 3, 25], 'cobbles')

    // The town hall, whose clock tower stands before the middle of its front.
    const town = map.part([42, 54, 25, 15], NORTH)
    town.building({
      walls: 'tan_brick',
      inner: 'white_plaster',
      floor: 'marble_floor',
      roof: { shape: 'gable', material: 'roof_copper' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        archive: {
          box: [0, 0, 5, 8],
          floor: 'dark_floorboards',
          use: both(
            lined({ left: ['bookshelf', 'bookshelf', 'bookshelf'] }),
            placed([EAST, 'filing_cabinets', 1], [EAST, 'filing_cabinets', 6]),
          ),
          front: SOUTH,
        },
        council: { box: [5, 0, 15, 8], floor: 'blue_carpet' },
        mayor: { box: [20, 0, 5, 8], floor: 'dark_floorboards', use: study, front: SOUTH },
        registry: { box: [0, 8, 8, 7], floor: 'grey_carpet', use: officeRows, front: EAST },
        lobby: { box: [8, 8, 9, 7] },
        permits: {
          box: [17, 8, 8, 7],
          use: both(
            rows(['reception_desk/white'], 4, 9, [1, 2]),
            placed(
              [NORTH, 'filing_cabinets', 1],
              [NORTH, 'filing_cabinets', 4],
              [SOUTH, 'seat_row/grey', 1],
              [SOUTH, 'seat_row/grey', 4],
            ),
          ),
          front: SOUTH,
        },
      },
      doors: [
        ['lobby', 'S', [1, 2], 'glass_door'],
        ['lobby', 'S', [6, 7], 'glass_door'],
        ['lobby', 'council', [3, 4, 5]],
        ['lobby', 'registry', 3],
        ['lobby', 'permits', 4],
        ['registry', 'archive', 3],
        ['permits', 'mayor', 3],
        ['archive', 'council', 4],
        ['mayor', 'council', 4],
        ['council', 'N', [6, 7, 8], 'glass_door'],
        ['registry', 'W', 3],
        ['permits', 'E', 4],
      ],
    })
    map.put('clock_tower', 53, 51)
    town.put('statue/marble', 12, 10)
    town.put('potted_plant', 8, 8)
    town.put('potted_plant', 16, 8)
    town.put('conference_table', 10, 2)
    town.put('lectern', 7, 3, 3)
    town.row('seat_row/blue', 6, 6, 2, [10, 0], 2)
    town.put('potted_plant', 5, 0)
    town.put('potted_plant', 19, 0)
    for (const u of [48, 60]) {
      map.put('flagpole', u, 52)
    }
    map.put('street_barricade', 44, 49)
    map.put('street_barricade', 61, 50)

    // The market: rows of stalls, back to back, with ways between them; some have been knocked over.
    const stalls = [
      'market_stall',
      'market_stall/blue',
      'market_stall/green',
      'flower_stall',
      'market_stall/green',
      'market_stall',
      'flower_stall/red',
      'market_stall/blue',
    ]
    let k = 0
    for (const [v, turns] of [
      [35, 0],
      [38, 2],
      [39, 0],
      [42, 2],
      [43, 0],
      [46, 2],
    ] as const) {
      for (const u of [34, 37, 40, 43, 62, 65, 68, 71]) {
        const isGone = (v === 38 || v === 39) && (u === 40 || u === 65)
        const isEating = v >= 42 && u >= 62
        if (!isGone && !isEating) {
          map.put(stalls[k % stalls.length] ?? 'market_stall', u, v, turns)
        }
        k += 1
      }
    }
    map.put('fallen_stall/blue', 40, 38)
    map.put('fallen_stall', 65, 38, 2)
    map.put('food_cart/green', 63, 43)
    map.put('food_cart', 70, 43)
    map.put('cafe_table', 63, 46)
    map.put('cafe_table/green', 67, 45)
    map.put('cafe_table/blue', 71, 46)
    map.put('crate_stack', 46, 38)
    map.put('barrels/blue', 46, 43)
    map.put('grain_sacks', 74, 38)

    // The trees and the terraces at both sides of the town hall.
    for (const v of [52, 57, 62, 67]) {
      map.put('tree', 34, v)
      map.put('tree', 39, v)
    }
    for (const v of [54, 59, 64]) {
      map.put('bench', 34, v, 3)
      map.put('flower_bed/golden', 39, v, 1)
    }
    map.put('kiosk/blue', 36, 50)
    map.put('newspaper_rack', 38, 50)
    map.put('phone_box', 41, 69)
    for (const [v, name] of [
      [53, 'cafe_table/red'],
      [57, 'cafe_table'],
      [64, 'cafe_table/green'],
      [67, 'cafe_table/red'],
    ] as const) {
      map.put(name, 74, v)
    }
    for (const v of [52, 58, 66]) {
      map.put('street_planter_tree/blossom', 70, v)
    }
    map.put('bench', 70, 62, 3)

    // The shops around: in the north on both sides of the avenue, and in the west with their yards behind them.
    shopHouse(map.part([0, 4, 24, 14], SOUTH), {
      walls: null,
      roof: { shape: 'gable', material: 'roof_tiles' },
      shops: [
        { wide: 8, use: launderette },
        { wide: 8, use: grocery },
        { wide: 8, use: barber },
      ],
      sideDoors: ['right'],
    })
    shopHouse(map.part([33, 4, 15, 14], SOUTH), {
      walls: 'white_plaster',
      roof: { shape: 'flat', material: 'roof_gravel' },
      tall: true,
      shops: [
        { wide: 8, use: chemist, floor: 'white_vinyl' },
        { wide: 7, use: cafe, floor: 'dark_floorboards' },
      ],
      sideDoors: ['left', 'right'],
    })
    shopHouse(map.part([61, 4, 28, 14], SOUTH), {
      walls: 'cream_plaster',
      roof: { shape: 'gable', material: 'roof_slate' },
      shops: [
        { wide: 7, use: florist },
        { wide: 7, use: bookshop, floor: 'floorboards' },
        { wide: 7, use: clothesShop, floor: 'grey_carpet' },
        { wide: 7, use: electronics, floor: 'blue_carpet' },
      ],
      sideDoors: ['left', 'right'],
    })
    shopHouse(map.part([9, 33, 14, 17], EAST), {
      walls: 'white_plaster',
      roof: { shape: 'gable', material: 'roof_tiles' },
      shops: [
        { wide: 9, use: bookshop, floor: 'green_carpet' },
        { wide: 8, use: cafe, floor: 'floorboards' },
      ],
    })
    shopHouse(map.part([9, 53, 14, 17], EAST), {
      walls: 'tan_brick',
      roof: { shape: 'gable', material: 'roof_slate' },
      shops: [
        { wide: 8, use: clothesShop, floor: 'floorboards' },
        { wide: 9, use: grocery },
      ],
    })
    map.pave([5, 30, 4, 42], 'asphalt')
    map.bays('along', 0, 34, [0, null, 2, 0, null])
    map.wild([0, 51, 5, 19], 'grass')
    map.put('garden_shed', 1, 52)
    map.put('garden_shed/white', 1, 66)
    map.put('clothes_line', 1, 59)
    map.put('bench', 2, 63)
    map.scatter([0, 55, 5, 11], ['small_tree', 'bush', 'bush/flowers', 'tree'], 0.16)
    map.put('dumpster', 8, 45, 1)
    map.put('dumpster', 8, 62, 1)
    map.put('pallets', 9, 51)
    map.put('crate_stack', 10, 51)
    map.put('bike_rack', 14, 50)

    // The cinema in the north-east, with two halls behind its foyer.
    map.building({
      walls: 'concrete',
      inner: 'white_plaster',
      floor: 'red_carpet',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        foyer: { box: [91, 12, 27, 6] },
        'screen 1': { box: [91, 3, 13, 9], floor: 'blue_carpet', use: screen, front: SOUTH, windows: null },
        'screen 2': { box: [104, 3, 14, 9], floor: 'blue_carpet', use: screen, front: SOUTH, windows: null },
      },
      doors: [
        ['foyer', 'S', [5, 6, 7], 'glass_door'],
        ['foyer', 'S', [19, 20, 21], 'glass_door'],
        ['foyer', 'W', 3, 'glass_door'],
        ['screen 1', 'foyer', [1, 10]],
        ['screen 2', 'foyer', [1, 11]],
        ['screen 1', 'N', 1, 'steel_door'],
        ['screen 2', 'N', 12, 'steel_door'],
        ['screen 1', 'screen 2', 7, 'steel_door'],
      ],
      faces: [['foyer', 'S', 'shopfront']],
    })
    map.put('reception_desk', 102, 13)
    map.put('food_cart/cream', 106, 13)
    map.row('arcade_machine', 95, 12, 3, [1, 0])
    map.row('arcade_machine/red', 109, 12, 3, [1, 0])
    map.put('seat_row/purple', 92, 17, 2)
    map.put('seat_row/purple', 114, 17, 2)
    map.put('potted_plant', 91, 12)
    map.put('potted_plant', 117, 12)

    shoppingCentre(map)
    south(map)
    streets(map)

    map.agents([48, 0, 13, 8], [40, 0, 8, 4], [61, 0, 8, 4])
    map.enemies(
      [35, 40, 9, 2],
      [62, 40, 9, 2],
      [44, 51, 5, 2],
      [48, 64, 5, 2],
      [79, 49, 3, 5],
      [103, 49, 3, 5],
      [100, 45, 9, 1],
      [80, 62, 6, 2],
      [27, 47, 3, 4],
      [5, 55, 3, 4],
      [43, 84, 6, 2],
      [36, 80, 5, 2],
      [77, 81, 4, 3],
      [99, 85, 4, 3],
      [98, 14, 6, 2],
      [13, 83, 4, 3],
      [113, 52, 2, 4],
    )
  },
}

/** The shopping centre: an arcade in the shape of a cross under a roof of glass, with a shop in each of its corners. */
function shoppingCentre(map: Draft): void {
  const roof = { shape: 'flat', material: 'roof_membrane' } as const
  const common = {
    walls: 'white_plaster',
    floor: 'white_vinyl',
    roof,
    windows: 'wall_with_window',
    tall: true,
  } as const
  map.building({
    ...common,
    rooms: {
      books: { box: [78, 33, 13, 7], floor: 'floorboards', use: books, front: EAST },
      fashion: { box: [78, 40, 13, 8], floor: 'grey_carpet', use: clothesShop, front: SOUTH },
    },
    doors: [
      ['books', 'E', [2, 3], 'glass_door'],
      ['books', 'N', [5, 6], 'glass_door'],
      ['fashion', 'S', [5, 6], 'glass_door'],
      ['fashion', 'E', 3, 'glass_door'],
      ['books', 'fashion', 2],
    ],
    faces: [
      ['books', 'N', 'shopfront'],
      ['books', 'E', 'shopfront'],
      ['fashion', 'S', 'shopfront'],
      ['fashion', 'E', 'shopfront'],
      ['fashion', 'W', 'shopfront'],
    ],
  })
  map.building({
    ...common,
    rooms: { market: { box: [99, 33, 13, 15], use: supermarket, front: SOUTH } },
    doors: [
      ['market', 'S', [5, 6, 7], 'glass_door'],
      ['market', 'W', [11, 12], 'glass_door'],
      ['market', 'E', 3, 'steel_door'],
      ['market', 'E', [8, 9], 'roller_door'],
    ],
    faces: [
      ['market', 'S', 'shopfront'],
      ['market', 'W', 'shopfront'],
    ],
  })
  map.building({
    ...common,
    floor: 'floor_tiles',
    rooms: { food: { box: [78, 55, 13, 15] } },
    doors: [
      ['food', 'N', [5, 6], 'glass_door'],
      ['food', 'W', [6, 7], 'glass_door'],
      ['food', 'E', [4, 5], 'glass_door'],
      ['food', 'S', 2, 'steel_door'],
    ],
    faces: [
      ['food', 'N', 'shopfront'],
      ['food', 'W', 'shopfront'],
      ['food', 'E', 'shopfront'],
    ],
  })
  map.building({
    ...common,
    rooms: {
      games: { box: [99, 55, 13, 8], floor: 'blue_carpet', use: electronics, front: NORTH },
      store: {
        box: [99, 63, 13, 7],
        floor: 'sealed_concrete',
        use: both(
          rows(['crate_shelving/grey'], 4, 3, [1, 2]),
          lined({ back: ['crate_stack', 'pallets', 'crate_stack'] }),
        ),
        front: SOUTH,
      },
    },
    doors: [
      ['games', 'N', [5, 6], 'glass_door'],
      ['games', 'W', 3, 'glass_door'],
      ['games', 'store', 10],
      ['store', 'E', [2, 3, 4], 'roller_door'],
      ['store', 'W', 3, 'steel_door'],
      ['store', 'S', 6, 'steel_door'],
    ],
    faces: [
      ['games', 'N', 'shopfront'],
      ['games', 'W', 'shopfront'],
    ],
  })
  // The arcade comes last, so that the shops decide what stands between them and it.
  map.building({
    ...common,
    floor: 'marble_floor',
    roof: { shape: 'flat', material: 'roof_glass' },
    rooms: {
      arcade: {
        box: [
          [78, 48, 34, 7],
          [91, 33, 8, 15],
          [91, 55, 8, 15],
        ],
      },
    },
    doors: [
      ['arcade', 'W', [17, 18, 19], 'glass_door'],
      ['arcade', 'E', [17, 18, 19], 'glass_door'],
      ['arcade', 'N', [2, 3, 4, 5], 'glass_door'],
      ['arcade', 'S', [28, 29, 30, 31], 'glass_door'],
    ],
    faces: [
      ['arcade', 'W', 'shopfront', [15, 22]],
      ['arcade', 'E', 'shopfront', [15, 22]],
      ['arcade', 'N', 'shopfront', [0, 8]],
      ['arcade', 'S', 'shopfront', [26, 34]],
    ],
  })
  map.put('fountain', 93, 50)
  for (const u of [83, 88, 102, 107]) {
    map.put('street_planter_tree', u, 51)
  }
  for (const u of [84, 103]) {
    map.put('bench', u, 50, 0)
    map.put('bench', u, 52, 2)
  }
  for (const [u, v] of [
    [80, 48],
    [86, 54],
    [101, 54],
    [109, 48],
  ] as const) {
    map.put('planter/flowers', u, v, v === 48 ? 0 : 2)
  }
  map.put('kiosk', 99, 50)
  map.put('kiosk/red', 94, 41, 1)
  map.put('street_planter_tree', 94, 37)
  map.put('street_planter_tree', 95, 45)
  map.put('reception_desk/white', 93, 59)
  map.put('seat_row/blue', 93, 63, 0)
  map.put('seat_row/blue', 93, 64, 2)
  map.put('street_planter_tree', 95, 66)
  map.put('cash_machine', 91, 45, 3)
  map.put('cash_machine', 91, 46, 3)
  map.put('vending_machine/blue', 98, 64, 1)
  map.put('vending_machine', 98, 68, 1)
  // The food hall: counters along its south, tables before them.
  map.put('serving_counter', 82, 67)
  map.put('serving_counter', 85, 67)
  map.put('serving_counter', 88, 67)
  map.row('kitchen_range', 83, 69, 3, [2, 0], 2)
  map.put('fridge', 90, 69, 2)
  map.put('fridge/steel', 89, 69, 2)
  for (const [u, v] of [
    [80, 57],
    [80, 60],
    [84, 60],
    [87, 57],
    [87, 60],
    [80, 64],
    [84, 64],
    [87, 64],
  ] as const) {
    map.put((u + v) % 2 === 0 ? 'restaurant_table' : 'restaurant_table/red', u, v)
  }
  // The lane for deliveries, along its back.
  map.pave([112, 30, 8, 42], 'asphalt')
  map.bays('along', 115, 34, [2, null, 0, 2, null])
  map.put('lorry/white', 112, 55, 3)
  map.put('dumpster', 112, 45, 3)
  map.put('dumpster', 112, 47, 3)
  map.put('pallets', 112, 38)
  map.put('crate_stack', 112, 39)
  map.put('van/red', 117, 60, 3)
}

/** South of the second street: a park, a theatre, offices, and the car park of the shopping centre. */
function south(map: Draft): void {
  map.wild([0, 79, 24, 17], 'grass')
  map.track(
    [
      [0, 89],
      [9, 89],
      [15, 86],
      [24, 86],
    ],
    2.4,
    'gravel',
    false,
  )
  map.paint([2, 80, 9, 6], 'sand')
  map.put('swing_set', 3, 81)
  map.put('playground_slide', 6, 84)
  map.put('bench', 12, 80)
  map.put('bench', 12, 90)
  map.put('bench', 18, 84)
  map.put('kiosk', 20, 88)
  map.put('statue', 16, 88)
  map.scatter([0, 79, 24, 17], ['tree', 'oak_tree', 'small_tree', 'bush', 'bush/flowers', 'birch_tree'], 0.1)

  const theatre = map.part([33, 79, 26, 15], NORTH)
  theatre.building({
    walls: 'sandstone',
    inner: 'cream_plaster',
    floor: 'red_carpet',
    roof: { shape: 'gable', material: 'roof_slate' },
    windows: 'wall_with_window',
    tall: true,
    rooms: {
      foyer: { box: [0, 10, 26, 5] },
      hall: { box: [4, 0, 18, 10], windows: null },
      'left wing': {
        box: [0, 0, 4, 10],
        floor: 'dark_floorboards',
        use: lined({ left: ['clothes_rack', 'clothes_rack', 'wardrobe', 'wardrobe'] }),
        front: SOUTH,
      },
      'right wing': {
        box: [22, 0, 4, 10],
        floor: 'dark_floorboards',
        use: lined({ right: ['desk', 'desk', 'wardrobe', 'crate_stack', 'crate_stack'] }),
        front: SOUTH,
      },
    },
    doors: [
      ['foyer', 'S', [4, 5], 'glass_door'],
      ['foyer', 'S', [12, 13], 'glass_door'],
      ['foyer', 'S', [20, 21], 'glass_door'],
      ['hall', 'foyer', [3, 4]],
      ['hall', 'foyer', [13, 14]],
      ['left wing', 'foyer', 1],
      ['right wing', 'foyer', 2],
      ['left wing', 'hall', 1, 'doorway'],
      ['right wing', 'hall', 1, 'doorway'],
      ['left wing', 'N', 1, 'steel_door'],
      ['right wing', 'N', 2, 'steel_door'],
    ],
  })
  theatre.paint([4, 0, 18, 3], 'dark_floorboards')
  theatre.run('stage_step', [4, 3], [22, 3])
  theatre.put('screen_wall', 8, 0)
  theatre.put('screen_wall', 15, 0)
  theatre.put('piano', 12, 1)
  theatre.put('loudspeaker', 5, 2)
  theatre.put('loudspeaker', 20, 2)
  for (const v of [4, 6, 8]) {
    for (const u of [5, 8, 14, 17]) {
      theatre.put('seat_row/purple', u, v, 2)
    }
  }
  theatre.put('reception_desk', 8, 11)
  theatre.put('bar_counter', 14, 11)
  theatre.put('potted_plant', 0, 14)
  theatre.put('potted_plant', 25, 14)
  theatre.put('notice_board', 2, 10)
  theatre.put('notice_board', 9, 14, 2)

  const offices = map.part([69, 79, 20, 15], NORTH)
  offices.building({
    walls: 'cream_plaster',
    inner: 'white_plaster',
    floor: 'grey_carpet',
    roof: { shape: 'flat', material: 'roof_gravel' },
    windows: 'wall_with_large_window',
    rooms: {
      lobby: { box: [7, 9, 6, 6], floor: 'marble_floor' },
      left: { box: [0, 5, 7, 10], use: officeRows, front: SOUTH },
      right: { box: [13, 5, 7, 10], use: officeRows, front: SOUTH },
      meeting: { box: [0, 0, 7, 5] },
      hall: {
        box: [7, 0, 6, 9],
        floor: 'floor_tiles',
        use: placed([WEST, 'kitchen_counter', 0], [WEST, 'fridge', 2], [EAST, 'photocopier', 0]),
      },
      servers: { box: [13, 0, 7, 5], use: rows(['server_rack'], 2, 2, [1, 1]), windows: null },
    },
    doors: [
      ['lobby', 'S', [2, 3], 'glass_door'],
      ['lobby', 'left', 2],
      ['lobby', 'right', 2],
      ['lobby', 'hall', [2, 3], 'glass_door'],
      ['hall', 'meeting', 3],
      ['hall', 'servers', 3, 'steel_door'],
      ['hall', 'left', 2],
      ['hall', 'right', 2],
      ['hall', 'N', [2, 3]],
      ['meeting', 'left', 4],
      ['servers', 'right', 3, 'steel_door'],
    ],
  })
  offices.put('conference_table', 1, 1)
  offices.put('reception_desk/white', 9, 11)
  offices.put('sofa', 7, 14, 2)
  offices.put('potted_plant', 12, 14)

  // The car park, which is reached from the street across the pavement.
  map.pave([100, 77, 6, 2], 'asphalt')
  map.pave([92, 79, 28, 16], 'asphalt')
  map.bays('across', 92, 79, [3, 1])
  map.bays('across', 107, 79, [null, 3, 1, 3])
  map.bays('across', 92, 90, [1, 3, null, null, 1, 1, null, 3, 1])
  map.wild([90, 77, 2, 19], 'grass')
  map.wild([92, 95, 28, 1], 'grass')
}

/** What stands on the streets, and what the attack has left there. */
function streets(map: Draft): void {
  map.put('tram', 48, 24)
  map.put('bus_shelter', 66, 19)
  map.put('bus', 73, 27)
  map.put('burnt_car/blackened', 37, 21)
  map.put('burnt_car/blackened', 66, 21)
  map.put('burnt_car', 14, 27)
  map.car(42, 28, 0)
  map.put('fire_engine', 97, 21, 2)
  map.car(106, 28, 0)
  map.car(5, 22, 2)
  map.car(26, 8, 1)
  map.car(29, 88, 3)
  map.car(80, 73, 0)
  map.car(8, 75, 2)
  map.car(106, 72, 2)
  map.put('van/coal', 29, 53, 1)
  map.put('technical/coal', 26, 43, 3)
  map.put('street_barricade', 26, 51)
  map.put('street_barricade', 27, 39)
  map.put('technical/coal', 67, 49, 3)
  map.put('van/coal', 47, 73, 0)
  map.put('street_barricade', 56, 73, 1)
  map.put('van/coal', 104, 86, 0)
  map.put('police_car', 34, 27, 0)

  // The police at the avenue.
  map.put('police_car', 51, 9, 0)
  map.put('police_car', 53, 12, 2)
  map.row('police_barrier', 51, 15, 3, [2, 0])
  map.put('ambulance', 51, 1, 3)
  map.put('van/navy', 56, 2, 1)

  for (const u of [12, 40, 63, 78, 94, 110]) {
    map.put('lamp_post', u, 20)
    map.put('lamp_post', u, 30)
  }
  for (const u of [10, 40, 56, 74, 96]) {
    map.put('lamp_post', u, 71)
    map.put('lamp_post', u, 77)
  }
  for (const v of [40, 58]) {
    map.put('lamp_post', 24, v)
    map.put('lamp_post', 32, v)
  }
  for (const v of [9, 14]) {
    map.put('street_planter_tree', 49, v)
    map.put('street_planter_tree', 59, v)
  }
  for (const [u, v] of [
    [25, 20],
    [31, 20],
    [25, 30],
    [50, 20],
    [58, 20],
    [25, 71],
    [31, 77],
  ] as const) {
    map.put('traffic_light', u, v)
  }
  map.row('bollards', 36, 33, 5, [3, 0])
  map.row('bollards', 62, 33, 5, [3, 0])
  map.put('post_box', 23, 31)
  map.put('hydrant', 45, 20)
  map.put('bin', 70, 20)
  map.put('phone_box', 88, 19)
  map.put('newspaper_rack', 72, 20)
  map.put('bike_rack', 34, 78)
  map.put('billboard', 90, 78)
  map.put('dumpster', 4, 3, 2)
  map.put('dumpster', 14, 3, 2)
  map.put('dumpster', 73, 3, 2)
  map.put('dumpster', 85, 3, 2)
  map.put('crate_stack', 87, 3)
  map.put('pallets', 64, 3)
  map.put('crate_stack', 20, 3)
}
