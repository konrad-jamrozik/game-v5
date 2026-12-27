/**
 * A shopping street with a restaurant between a grocery, a barber's, and a café, shops across from it, and an alley for
 * deliveries behind. The Enemies are in the restaurant, at the tables before it, and by the cars with which they block
 * the street; the Agents come around the corner from the side street.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { barber, bookshop, cafe, florist, grocery, largeKitchen, launderette, placed, washroom } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const restaurantStreet: PlaceMapPlan = {
  id: 'restaurant_street',
  name: 'Restaurant street',
  width: 40,
  height: 32,
  seed: 2107,
  ground: 'paving',
  enemies: 9,
  agents: 16,
  draw(map) {
    map.road('across', 17)
    map.road('along', 0, 5)
    map.pave([0, 17, 5, 5], 'asphalt')
    map.pave([5, 0, 35, 3], 'asphalt')
    map.crossing('along', [0, 14, 5, 2])
    map.crossing('across', [7, 17, 2, 5])

    // The north side, whose backs face the alley: a grocery, the restaurant, a barber's, and a café.
    map.building({
      walls: null,
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        grocery: { box: [6, 6, 7, 8], use: grocery, front: SOUTH },
        store: {
          box: [6, 4, 7, 2],
          floor: 'sealed_concrete',
          front: SOUTH,
          use: placed(
            [NORTH, 'crate_stack', 0],
            [NORTH, 'shelf', 1],
            [NORTH, 'crate_stack', 5],
            [NORTH, 'crate_stack', 6],
          ),
        },
      },
      doors: [
        ['grocery', 'S', [2, 3], 'glass_door'],
        ['grocery', 'store', 3],
        ['store', 'N', 3],
      ],
      faces: [['grocery', 'S', 'shopfront']],
    })
    map.building({
      walls: 'cream_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        dining: {
          box: [13, 7, 10, 7],
          floor: 'red_carpet',
          front: SOUTH,
          use: placed([EAST, 'potted_plant', 4], [WEST, 'potted_plant', 6]),
        },
        owner: {
          box: [13, 4, 4, 3],
          floor: 'dark_floorboards',
          front: SOUTH,
          use: placed([NORTH, 'desk', 1], [WEST, 'safe', 0], [EAST, 'filing_cabinets', 0]),
        },
        toilets: { box: [17, 4, 3, 3], windows: 'wall_with_high_window', use: washroom, front: SOUTH },
        backroom: {
          box: [23, 10, 5, 4],
          floor: 'red_carpet',
          front: SOUTH,
          use: placed([EAST, 'fireplace', 1], [NORTH, 'potted_plant', 4]),
        },
        kitchen: { box: [20, 4, 8, 3], use: largeKitchen, front: SOUTH },
        pantry: {
          box: [23, 7, 5, 3],
          windows: null,
          use: placed([EAST, 'fridge', 0], [EAST, 'shelf', 1], [NORTH, 'shelf', 3]),
        },
      },
      doors: [
        ['dining', 'S', [4, 5], 'glass_door'],
        ['dining', 'owner', 1],
        ['dining', 'toilets', 1],
        ['dining', 'kitchen', 1],
        ['dining', 'backroom', 1, 'archway'],
        ['dining', 'pantry', 1],
        ['kitchen', 'pantry', 2],
        ['backroom', 'pantry', 1],
        ['owner', 'N', 0],
        ['kitchen', 'N', 4],
      ],
      faces: [
        ['dining', 'S', 'wall_with_large_window'],
        ['backroom', 'S', 'wall_with_large_window', [1, 4]],
        ['dining', 'kitchen', 'wall_with_pictures'],
        ['dining', 'owner', 'wall_with_pictures', [2, 4]],
      ],
    })
    map.building({
      walls: 'tan_brick',
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_window',
      tall: true,
      rooms: {
        barber: { box: [28, 7, 5, 7], use: barber, front: SOUTH },
        back: {
          box: [28, 4, 5, 3],
          floor: 'sealed_concrete',
          use: placed([NORTH, 'shelf', 0], [EAST, 'washing_machine', 0]),
        },
      },
      doors: [
        ['barber', 'S', 2, 'glass_door'],
        ['barber', 'back', 2],
        ['back', 'N', 2],
      ],
      faces: [['barber', 'S', 'shopfront']],
    })
    map.building({
      walls: 'white_plaster',
      floor: 'floorboards',
      roof: { shape: 'flat', material: 'roof_green_steel' },
      windows: 'wall_with_large_window',
      rooms: { cafe: { box: [33, 4, 7, 10], use: cafe, front: SOUTH } },
      doors: [
        ['cafe', 'S', 3, 'glass_door'],
        ['cafe', 'N', 5],
      ],
      faces: [['cafe', 'S', 'shopfront']],
    })
    // The restaurant: booths along the wall, tables in the middle, the bar at the back.
    map.put('restaurant_booth', 13, 8, 3)
    map.put('restaurant_booth/blue', 13, 11, 3)
    map.put('bar_counter', 17, 9)
    map.put('bar_shelf', 15, 7)
    map.put('bar_shelf', 19, 7)
    map.put('restaurant_table/red', 16, 11)
    map.put('restaurant_table/red', 20, 11)
    map.put('restaurant_table', 24, 11)

    // The south side, up to the rim: a launderette, a bookshop, a florist's, and a pawnshop.
    map.building({
      walls: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: { launderette: { box: [6, 24, 7, 8], use: launderette, front: NORTH, windows: null } },
      doors: [
        ['launderette', 'N', 3, 'glass_door'],
        ['launderette', 'W', 4],
        ['launderette', 'E', 6],
      ],
      faces: [['launderette', 'N', 'shopfront']],
    })
    map.building({
      walls: null,
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { books: { box: [13, 24, 9, 8], use: bookshop, front: NORTH } },
      doors: [
        ['books', 'N', [3, 4], 'glass_door'],
        ['books', 'E', 6],
      ],
      faces: [['books', 'N', 'shopfront']],
    })
    map.building({
      walls: 'cream_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_green_steel' },
      windows: 'wall_with_window',
      rooms: { flowers: { box: [22, 24, 7, 8], use: florist, front: NORTH } },
      doors: [
        ['flowers', 'N', 3, 'glass_door'],
        ['flowers', 'E', 6],
      ],
      faces: [['flowers', 'N', 'shopfront']],
    })
    map.building({
      walls: 'tan_brick',
      floor: 'green_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        pawnshop: {
          box: [29, 24, 11, 8],
          front: NORTH,
          use: placed(
            [NORTH, 'shelf', 0],
            [NORTH, 'tv_cabinet', 2],
            [NORTH, 'bookshelf', 5],
            [NORTH, 'lockers', 7],
            [NORTH, 'safe', 10],
            [EAST, 'weapon_rack', 2],
            [WEST, 'piano', 3],
            [WEST, 'clothes_rack', 5],
          ),
        },
      },
      doors: [['pawnshop', 'N', 5, 'glass_door']],
      faces: [['pawnshop', 'N', 'wall_with_barred_window']],
    })
    map.put('reception_desk', 34, 29)
    map.put('checkout', 32, 27)
    map.put('tv_cabinet', 36, 27)
    map.put('grain_sacks', 31, 29)

    // The pavement before the restaurant, and the cars of the Enemies in the street.
    map.shelter([13, 14, 15, 1], 'roof_copper')
    map.put('cafe_table/red', 14, 15)
    map.put('cafe_table/red', 20, 15)
    map.put('cafe_table', 24, 15)
    map.put('menu_board', 19, 14)
    map.put('planter/flowers', 12, 14, 1)
    map.put('planter/flowers', 27, 15, 1)
    map.put('cafe_table/blue', 34, 15)
    map.put('cafe_table/green', 37, 15)
    map.put('van', 14, 17, 0)
    map.put('sedan/coal', 21, 17, 3)
    map.put('sedan/coal', 24, 17, 0)
    map.put('pickup/green', 32, 20, 2)
    map.put('hatchback/white', 10, 20, 2)
    map.put('street_planter_tree', 11, 16)
    map.put('street_planter_tree', 30, 16)
    map.put('street_planter_tree', 19, 22)
    map.put('street_planter_tree', 28, 22)
    map.put('lamp_post', 9, 16)
    map.put('lamp_post', 23, 22)
    map.put('lamp_post', 38, 22)
    map.put('newspaper_rack', 10, 15, 0)
    map.put('bike_rack', 14, 23, 2)
    map.put('bench', 11, 23, 2)
    map.put('hydrant', 6, 22)
    map.put('phone_box', 36, 23, 2)
    map.put('bin', 28, 23, 2)
    map.put('clay_pots', 24, 23, 2)
    map.put('clay_pots', 26, 23, 2)
    map.put('traffic_light', 5, 16)
    map.put('traffic_light', 5, 22, 2)

    // The alley behind, with what the shops put out, and the side street.
    map.put('dumpster', 7, 3, 2)
    map.put('dumpster', 26, 3, 2)
    map.put('crate_stack', 17, 3, 2)
    map.put('crate_stack', 18, 3, 2)
    map.put('barrels', 21, 3, 2)
    map.put('gas_cylinders', 10, 3, 2)
    map.put('lorry/green', 29, 0, 2)
    map.put('pallets', 22, 3, 2)
    map.put('hatchback/mustard', 0, 6, 3)
    map.put('sedan/silver', 3, 5, 1)

    map.agents([1, 26, 5, 6])
    map.enemies([17, 8, 4, 1], [18, 13, 3, 1], [24, 13, 4, 1], [17, 15, 3, 2], [23, 6, 3, 1])
  },
}
