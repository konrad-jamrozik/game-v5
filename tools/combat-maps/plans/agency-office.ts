/**
 * An office of the Agency on the corner of two streets, raided. The Agents start in the operations room, in the middle
 * of the building, with a corridor all around it. The Enemies have driven up on three sides: at the crossing of the
 * streets, before the gate of the car park, and in the lane behind the building, each group by its van.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { bathroom, both, kitchen, lined, officeRows, placed, rows, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const agencyOffice: PlaceMapPlan = {
  id: 'agency_office',
  name: 'Agency office',
  width: 56,
  height: 44,
  seed: 2108,
  ground: 'paving',
  enemies: 13,
  agents: 24,
  draw(map) {
    // The streets, the lane behind the building, and the car park, which joins the lane to the main street.
    map.road('across', 36)
    map.road('along', 2, 5, 0, 36)
    map.road('along', 2, 5, 41, 44)
    map.pave([2, 36, 5, 5], 'asphalt')
    map.crossing('along', [2, 33, 5, 2])
    map.crossing('across', [8, 36, 2, 5])
    map.crossing('across', [26, 36, 2, 5])
    map.pave([7, 4, 47, 4], 'asphalt')
    map.pave([43, 8, 6, 28], 'asphalt')
    map.bays('along', 49, 9, [2, null, 0, 2, 2, null, 0])
    map.paint([12, 8, 30, 2], 'concrete_ground')
    map.wild([28, 0, 28, 4], 'grass')
    map.wild([54, 4, 2, 32], 'grass')
    map.wild([7, 42, 49, 2], 'grass')

    // The middle of the building, higher than its wings: the operations room, the corridor around it, and the lobby.
    map.building({
      walls: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'shopfront',
      tall: true,
      rooms: {
        ring: {
          box: [
            [21, 16, 13, 2],
            [21, 18, 2, 7],
            [32, 18, 2, 7],
            [21, 25, 13, 2],
          ],
        },
        operations: { box: [23, 18, 9, 7], floor: 'blue_carpet' },
        lobby: { box: [21, 27, 13, 6], floor: 'marble_floor' },
      },
      doors: [
        ['operations', 'ring/N', 4, 'glass_door'],
        ['operations', 'ring/S', [2, 6], 'glass_door'],
        ['operations', 'ring/W', 3],
        ['operations', 'ring/E', 3],
        ['lobby', 'ring', [3, 4], 'high_opening'],
        ['lobby', 'ring', [8, 9], 'high_opening'],
        ['lobby', 'S', [5, 6, 7], 'glass_door'],
        ['lobby', 'W', 2],
        ['lobby', 'E', 2],
        ['ring', 'W', [0, 1], 'high_opening'],
        ['ring', 'W', 4],
        ['ring', 'W', 7],
        ['ring', 'E', [0, 1], 'high_opening'],
        ['ring', 'E', 4],
        ['ring', 'E', 8],
        ['ring', 'N', 2],
        ['ring', 'N', 9],
      ],
      faces: [
        ['lobby', 'S', 'shopfront'],
        ['operations', 'ring/S', 'wall_with_large_window', [3, 6]],
      ],
    })
    // The west wing, of brick: the garage, the armoury, a room for interviews, and an open office on the corner.
    map.building({
      walls: null,
      inner: 'white_plaster',
      floor: 'grey_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: {
        garage: {
          box: [12, 10, 9, 6],
          floor: 'sealed_concrete',
          use: placed([EAST, 'workbench', 0], [EAST, 'tire_stack', 2], [EAST, 'crate_stack', 3]),
        },
        entrance: { box: [12, 16, 9, 2], floor: 'floor_tiles' },
        armoury: {
          box: [12, 18, 9, 4],
          floor: 'sealed_concrete',
          windows: 'wall_with_barred_window',
          front: SOUTH,
          use: lined({
            back: ['weapon_rack', 'weapon_rack', 'weapon_rack'],
            front: ['ammo_crates', 'arms_crate', 'arms_crate', 'lockers'],
          }),
        },
        interview: { box: [12, 22, 5, 4], floor: 'white_vinyl', windows: 'wall_with_high_window' },
        observation: { box: [17, 22, 4, 4], use: placed([NORTH, 'filing_cabinets', 0], [SOUTH, 'control_console', 0]) },
        office: { box: [12, 26, 9, 7], use: officeRows, front: EAST },
      },
      doors: [
        ['garage', 'N', [1, 2, 3, 4], 'roller_door'],
        ['garage', 'entrance', 7],
        ['entrance', 'W', [0, 1], 'glass_door'],
        ['armoury', 'entrance', 1, 'steel_door'],
        ['interview', 'observation', 3],
        ['observation', 'office', 1],
      ],
      faces: [['interview', 'observation', 'glass_partition', [0, 3]]],
    })
    map.put('van/navy', 14, 11, 3)
    map.put('table', 13, 23)
    map.put('armchair', 13, 24, 2)
    // The rooms behind: the servers and the records.
    map.building({
      walls: 'concrete',
      inner: 'white_plaster',
      floor: 'white_vinyl',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_high_window',
      rooms: {
        servers: { box: [21, 10, 6, 6], use: rows(['server_rack'], 1, 2, [1, 1]) },
        records: {
          box: [27, 10, 7, 6],
          floor: 'grey_carpet',
          use: both(
            lined({ right: ['bookshelf', 'bookshelf'], back: ['filing_cabinets', 'filing_cabinets'] }),
            placed([SOUTH, 'photocopier', 0]),
          ),
        },
      },
      doors: [
        ['servers', 'records', 1],
        ['records', 'N', -2],
      ],
    })
    map.put('table', 29, 12)
    // The east wing, plastered: the kitchen, the director's office, and the analysts' office with its large windows.
    map.building({
      walls: 'cream_plaster',
      inner: 'white_plaster',
      floor: 'blue_carpet',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        kitchen: { box: [34, 10, 5, 6], floor: 'floor_tiles', use: kitchen, front: SOUTH },
        washroom: { box: [39, 10, 3, 6], floor: 'white_vinyl', use: bathroom, windows: 'wall_with_high_window' },
        exit: { box: [34, 16, 8, 2], floor: 'floor_tiles' },
        director: { box: [34, 18, 8, 5], floor: 'dark_floorboards', use: study, front: SOUTH },
        analysts: { box: [34, 23, 8, 10], use: officeRows, front: WEST },
      },
      doors: [
        ['kitchen', 'N', 1],
        ['kitchen', 'exit', 1],
        ['washroom', 'exit', 1],
        ['exit', 'E', [0, 1], 'glass_door'],
        ['director', 'analysts', 6],
        ['analysts', 'E', 6],
      ],
    })

    // The operations room: desks before the screens, and the map of the current Mission in the middle.
    map.put('screen_wall', 23, 18)
    map.put('screen_wall', 29, 18)
    map.put('desk', 24, 20)
    map.put('desk', 29, 20)
    map.put('map_table', 26, 21)
    map.put('desk', 24, 22)
    map.put('desk', 29, 22)
    map.put('whiteboard', 27, 24, 2)
    // The lobby and the corridor.
    map.put('reception_desk/white', 26, 28)
    map.run('metal_detector', [26, 31], [29, 31])
    map.run('glass_partition', [21, 31], [34, 31])
    map.put('security_counter', 24, 29, 1)
    map.put('sofa', 33, 27, 1)
    map.put('potted_plant', 33, 30)
    map.put('potted_plant', 21, 32)
    map.put('potted_plant', 33, 32)
    map.put('planter', 22, 32)
    map.put('planter', 31, 32)
    map.put('vending_machine', 21, 26, 3)
    map.put('notice_board', 25, 16)
    map.put('potted_plant', 33, 26)

    // The forecourt.
    map.put('flagpole', 24, 34)
    map.put('flagpole', 30, 34)
    map.put('planter/flowers', 19, 34)
    map.put('planter/flowers', 21, 34)
    map.put('planter/flowers', 32, 34)
    map.put('planter/flowers', 34, 34)
    map.put('bench', 14, 33)
    map.put('bench', 38, 33)
    map.row('bollards', 24, 35, 1, [0, 0])
    map.row('bollards', 30, 35, 1, [0, 0])
    for (const u of [12, 17, 22, 33, 38]) {
      map.put('street_planter_tree', u, 35)
    }
    map.put('lamp_post', 15, 35)
    map.put('lamp_post', 36, 35)
    // The side street.
    for (const v of [10, 15, 21, 26, 31]) {
      map.put('street_planter_tree', 8, v)
    }
    map.row('hedge', 11, 19, 7, [0, 1])
    map.put('bike_rack', 10, 13, 1)
    map.put('lamp_post', 8, 18)
    map.put('phone_box', 1, 24)
    map.put('newspaper_rack', 1, 26)
    map.put('street_planter_tree', 0, 8)
    map.put('street_planter_tree', 0, 18)
    map.put('street_planter_tree', 0, 30)
    map.put('sedan/silver', 5, 12, 1)
    map.put('hatchback/green', 2, 20, 3)
    map.put('pickup/navy', 5, 25, 1)

    // The car park behind its gate.
    map.run('iron_fence', [42, 33], [55, 33])
    map.gate([54, 33], [55, 33])
    map.gate([43, 33], [49, 33], 'boom_barrier')
    map.put('guard_booth', 50, 31)
    map.row('hedge', 54, 8, 8, [0, 1])
    map.row('hedge', 54, 18, 8, [0, 1])
    map.row('hedge', 54, 28, 4, [0, 1])
    map.row('hedge', 42, 19, 7, [0, 1])

    // The lane, with lock-up garages across from the building.
    map.building({
      walls: 'tan_brick',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: null,
      rooms: {
        one: { box: [10, 0, 3, 4], use: lined({ back: ['workbench'], left: ['tire_stack'] }) },
        two: { box: [13, 0, 3, 4], use: lined({ back: ['shelf', 'shelf', 'crate'] }) },
        three: { box: [16, 0, 3, 4], use: placed([WEST, 'motorcycle', 1]) },
        four: { box: [19, 0, 3, 4], use: lined({ back: ['barrels', 'barrels', 'crate_stack'] }) },
        five: { box: [22, 0, 3, 4], use: lined({ back: ['sofa'], right: ['wardrobe'] }) },
      },
      doors: ['one', 'two', 'three', 'four', 'five'].map((name) => [name, 'S', 1, 'roller_door'] as const),
    })
    map.put('dumpster', 23, 9, 2)
    map.put('gas_cylinders', 18, 9, 2)
    map.put('generator', 29, 9, 2)
    map.put('utility_cabinet', 38, 9, 2)
    map.put('bin', 34, 9)
    map.scatter([28, 0, 28, 4], ['tree', 'small_tree', 'bush', 'oak_tree'], 0.16)
    map.scatter([54, 4, 2, 32], ['small_tree', 'bush'], 0.2)

    // A park across the main street.
    map.run('iron_fence', [7, 44], [7, 42], [56, 42])
    map.gate([10, 42], [12, 42])
    map.gate([26, 42], [28, 42])
    map.gate([51, 42], [53, 42])
    map.scatter([7, 42, 49, 2], ['tree', 'oak_tree', 'bush', 'flower_bed'], 0.16)
    map.put('bus_shelter', 34, 41)
    map.put('bus', 30, 38, 2)
    map.put('hydrant', 20, 41)
    map.put('lamp_post', 28, 41)

    // The raiders have left their vans where they stopped.
    map.put('van/coal', 8, 37, 2)
    map.put('technical/coal', 4, 39, 3)
    map.put('van', 9, 5, 2)
    map.put('van/coal', 44, 36, 3)
    map.put('technical/white', 50, 38, 2)
    map.put('arms_crate', 5, 4)

    map.agents([23, 18, 9, 7], [25, 16, 5, 2], [25, 25, 5, 2])
    map.enemies([5, 36, 3, 3], [47, 36, 3, 3], [5, 5, 3, 2])
  },
}
