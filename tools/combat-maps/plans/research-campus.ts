/**
 * A research campus on lawns. Its heart is one large house: a wing of laboratories in the west, a tall wing in the
 * east with the hall of the bioreactors, the clean rooms, the animals, and the ventilation plant, a spine under glass
 * between them, and an atrium of glass before them. Around it are greenhouses, a lecture hall, a canteen by a pond, a
 * guest house, an energy yard, and the stores along the service road. The Enemies are at the ventilation plant, in the
 * laboratories, and at a helicopter in the north; the Agents come from the public road in the south.
 */
import { EAST, NORTH, SOUTH } from '../canvas.ts'
import type { Draft } from '../draft.ts'
import { bathroom, bedroom, both, largeKitchen, lined, livingRoom, officeRows, rows } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

/** Benches in rows, cupboards that draw off fumes along the back, and fridges along one side. */
const laboratory = both(
  lined({
    back: ['fume_cupboard', 'fume_cupboard', 'fume_cupboard'],
    right: ['specimen_fridge', 'specimen_fridge', 'washbasin', 'utility_cabinet'],
    left: ['desk', 'filing_cabinets'],
  }),
  rows(['lab_bench'], 4, 3, [2, 3]),
)

/** A greenhouse: beds in rows between the ways, and pots along the glass. */
const greenhouse = (room: Draft): void => {
  rows(['vegetable_rows', 'planter/flowers'], 4, 3, [1, 1])(room)
  lined({ left: ['clay_pots', 'potted_plant'], right: ['potted_plant', 'clay_pots'] })(room)
}

export const researchCampus: PlaceMapPlan = {
  id: 'research_campus',
  name: 'Research campus',
  width: 120,
  height: 96,
  seed: 2119,
  ground: 'grass',
  enemies: 78,
  agents: 80,
  draw(map) {
    // The public road, the service road, the car park, the paths, and the yards.
    map.road('across', 88)
    map.road('along', 100, 5, 0, 88)
    map.pave([12, 62, 5, 26], 'asphalt')
    map.bays('along', 7, 62, [0, null, 0, 0, null, 0, 0])
    map.bays('along', 17, 62, [2, 2, null, 0, 2, null, 2])
    map.paint([57, 71, 8, 17], 'paving')
    map.paint([22, 77, 35, 3], 'paving')
    map.paint([65, 74, 11, 3], 'paving')
    map.paint([24, 22, 3, 55], 'paving')
    map.paint([27, 22, 37, 3], 'paving')
    map.paint([46, 58, 6, 3], 'paving')
    map.paint([27, 58, 19, 3], 'paving')
    map.paint([70, 58, 30, 3], 'paving')
    map.paint([22, 29, 2, 2], 'gravel')
    map.paint([22, 40, 2, 2], 'gravel')
    map.paint([22, 51, 2, 2], 'gravel')
    map.pave([64, 5, 36, 18], 'concrete_ground')
    map.pave([96, 23, 4, 35], 'concrete_ground')
    map.pave([105, 22, 3, 36], 'concrete_ground')

    // The wing of the laboratories.
    map.building({
      walls: 'white_plaster',
      floor: 'white_vinyl',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        'laboratory 1': { box: [28, 26, 10, 14], use: laboratory, front: SOUTH },
        'laboratory 2': { box: [38, 26, 10, 14], use: laboratory, front: SOUTH },
        'cold store': {
          box: [48, 26, 10, 14],
          floor: 'sealed_concrete',
          use: both(
            lined({
              back: ['specimen_fridge', 'specimen_fridge', 'specimen_fridge', 'specimen_fridge', 'specimen_fridge'],
              left: ['specimen_fridge', 'specimen_fridge', 'specimen_fridge', 'specimen_fridge'],
            }),
            rows(['medicine_racks'], 4, 4, [2, 3]),
          ),
          front: SOUTH,
          windows: null,
        },
        corridor: { box: [28, 40, 30, 3] },
        offices: { box: [28, 43, 12, 14], floor: 'grey_carpet', use: officeRows, front: NORTH },
        library: {
          box: [40, 43, 9, 14],
          floor: 'blue_carpet',
          use: lined({
            left: ['bookshelf', 'bookshelf', 'bookshelf', 'bookshelf'],
            right: ['whiteboard', 'bookshelf', 'bookshelf'],
            front: ['armchair', 'potted_plant', 'armchair'],
          }),
          front: NORTH,
        },
        'laboratory 3': { box: [49, 43, 9, 14], use: laboratory, front: NORTH },
      },
      doors: [
        ['laboratory 1', 'corridor', [2, 7], 'glass_door'],
        ['laboratory 2', 'corridor', [2, 7], 'glass_door'],
        ['laboratory 1', 'laboratory 2', 6],
        ['cold store', 'corridor', [4, 5], 'steel_door'],
        ['cold store', 'N', 7, 'steel_door'],
        ['offices', 'corridor', [3, 8]],
        ['offices', 'S', 5],
        ['library', 'corridor', 4],
        ['library', 'laboratory 3', 9],
        ['laboratory 3', 'corridor', 4, 'glass_door'],
        ['laboratory 3', 'S', 4],
        ['corridor', 'W', 1, 'glass_door'],
        ['corridor', 'E', [0, 1, 2], 'glass_door'],
        ['laboratory 1', 'W', 5],
      ],
    })
    map.put('conference_table', 42, 48)

    // The tall wing: bioreactors, clean rooms behind their lock, animals, and the plant that breathes for the house.
    map.building({
      walls: 'corrugated',
      inner: 'white_plaster',
      floor: 'white_vinyl',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        bioreactors: { box: [62, 26, 14, 14], floor: 'sealed_concrete' },
        'clean room 1': {
          box: [76, 26, 7, 11],
          use: both(
            lined({ back: ['glove_box', 'glove_box', 'glove_box'], left: ['fume_cupboard', 'specimen_fridge'] }),
            rows(['lab_bench'], 4, 3, [2, 3]),
          ),
          front: SOUTH,
        },
        'clean room 2': {
          box: [83, 26, 6, 11],
          use: lined({
            back: ['fume_cupboard', 'fume_cupboard'],
            left: ['glove_box', 'glove_box'],
            right: ['glove_box', 'glove_box'],
          }),
          front: SOUTH,
        },
        'clean room 3': {
          box: [89, 26, 7, 11],
          use: both(
            lined({ back: ['glove_box', 'glove_box', 'glove_box'], right: ['fume_cupboard', 'specimen_fridge'] }),
            rows(['lab_bench'], 4, 3, [2, 3]),
          ),
          front: SOUTH,
        },
        lock: { box: [76, 37, 20, 3], floor: 'hazard_floor', windows: null },
        corridor: { box: [62, 40, 34, 3] },
        animals: {
          box: [62, 43, 13, 14],
          floor: 'green_vinyl',
          use: both(
            lined({
              left: ['animal_cages', 'animal_cages', 'animal_cages', 'animal_cages', 'animal_cages'],
              front: ['washbasin', 'grain_sacks', 'grain_sacks', 'shelf'],
            }),
            rows(['animal_cages'], 3, 3, [3, 3]),
          ),
          front: NORTH,
        },
        ventilation: { box: [75, 43, 21, 14], floor: 'steel_deck' },
      },
      doors: [
        ['corridor', 'W', [0, 1, 2], 'glass_door'],
        ['corridor', 'E', [0, 1, 2], 'steel_door'],
        ['bioreactors', 'corridor', [4, 5], 'steel_door'],
        ['bioreactors', 'N', [5, 6, 7], 'roller_door'],
        ['bioreactors', 'lock', 1, 'steel_door'],
        ['clean room 1', 'lock', 3, 'glass_door'],
        ['clean room 2', 'lock', 2, 'glass_door'],
        ['clean room 3', 'lock', 3, 'glass_door'],
        ['clean room 1', 'clean room 2', 8, 'glass_door'],
        ['clean room 2', 'clean room 3', 8, 'glass_door'],
        ['lock', 'corridor', [4, 14], 'steel_door'],
        ['lock', 'E', 1, 'steel_door'],
        ['animals', 'corridor', [5, 6], 'steel_door'],
        ['animals', 'S', 3, 'steel_door'],
        ['animals', 'ventilation', 7, 'steel_door'],
        ['ventilation', 'corridor', [5, 15], 'steel_door'],
        ['ventilation', 'E', [5, 6, 7], 'roller_door'],
        ['ventilation', 'S', 12, 'steel_door'],
      ],
      faces: [
        ['clean room 1', 'clean room 2', 'glass_partition'],
        ['clean room 2', 'clean room 3', 'glass_partition'],
        ['clean room 1', 'lock', 'glass_partition'],
        ['clean room 2', 'lock', 'glass_partition'],
        ['clean room 3', 'lock', 'glass_partition'],
      ],
    })
    for (const [k, u] of [64, 68, 72].entries()) {
      map.put(k === 1 ? 'bioreactor/amber' : 'bioreactor', u, 28)
      map.put(k === 1 ? 'bioreactor' : 'bioreactor/amber', u, 32)
    }
    map.put('pipe_rack', 62, 39)
    map.put('control_console', 69, 39, 2)
    map.put('chemical_drums/blue', 62, 36)
    for (const [k, u] of [77, 82, 87].entries()) {
      map.put('air_handling_unit', u, 45)
      map.put('air_handling_unit', u, 49)
      map.put('explosive_charge', u + 1, k === 1 ? 48 : 47)
    }
    map.put('chemical_drums', 77, 54)
    map.put('chemical_drums', 80, 54)
    map.put('chemical_drums', 84, 54)
    map.put('control_console', 91, 56, 2)
    map.put('exhaust_stacks', 97, 33, 1)
    map.put('exhaust_stacks', 97, 44, 1)
    map.put('exhaust_stacks', 97, 53, 1)

    // The spine under glass between the two wings, and the atrium.
    map.building({
      walls: 'white_plaster',
      floor: 'marble_floor',
      roof: { shape: 'flat', material: 'roof_glass' },
      windows: null,
      rooms: { spine: { box: [58, 26, 4, 31] } },
      doors: [
        ['spine', 'N', [1, 2], 'glass_door'],
        ['spine', 'S', [0, 1, 2, 3], 'glass_door'],
      ],
    })
    map.put('potted_plant', 58, 34)
    map.put('potted_plant', 61, 47)
    map.put('seat_row/blue', 58, 51, 3)
    map.building({
      walls: 'white_plaster',
      floor: 'marble_floor',
      roof: { shape: 'flat', material: 'roof_glass' },
      windows: 'shopfront',
      tall: true,
      rooms: { atrium: { box: [51, 57, 18, 14] } },
      doors: [
        ['atrium', 'S', [7, 8, 9, 10], 'glass_door'],
        ['atrium', 'W', 2, 'glass_door'],
        ['atrium', 'E', 2, 'glass_door'],
        ['atrium', 'N', [7, 8, 9, 10], 'glass_door'],
      ],
      faces: [
        ['atrium', 'S', 'shopfront'],
        ['atrium', 'W', 'shopfront', [4, 14]],
        ['atrium', 'E', 'shopfront', [4, 14]],
      ],
    })
    map.put('reception_desk/white', 58, 61)
    map.put('reception_desk/white', 53, 58)
    map.row('seat_row/blue', 53, 66, 2, [0, 2])
    map.row('seat_row/blue', 64, 66, 2, [0, 2])
    map.put('planter/flowers', 51, 64, 3)
    map.put('planter/flowers', 68, 64, 1)
    map.put('potted_plant', 57, 69)
    map.put('potted_plant', 62, 69)
    map.put('cafe_table/blue', 65, 59)
    map.put('menu_board', 64, 58)

    // The lecture hall, whose stage is at its back.
    map.building({
      walls: 'tan_brick',
      floor: 'dark_floorboards',
      roof: { shape: 'gable', material: 'roof_copper' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { hall: { box: [28, 61, 18, 15], floor: 'blue_carpet' } },
      doors: [
        ['hall', 'S', [8, 9]],
        ['hall', 'E', 2],
        ['hall', 'W', 12],
        ['hall', 'E', 12],
      ],
    })
    map.paint([28, 61, 18, 4], 'dark_floorboards')
    map.put('screen_wall', 34, 61)
    map.put('screen_wall', 37, 61)
    map.put('lectern', 32, 63)
    map.put('whiteboard', 41, 61)
    map.put('table', 36, 63)
    for (const v of [67, 69, 71, 73]) {
      for (const u of [30, 33, 38, 41]) {
        map.put('seat_row/purple', u, v, 2)
      }
    }

    // The canteen, with its terrace by the pond.
    map.building({
      walls: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_membrane' },
      windows: 'wall_with_large_window',
      rooms: {
        dining: { box: [76, 63, 12, 9] },
        kitchen: { box: [88, 63, 6, 9], use: largeKitchen, front: SOUTH },
      },
      doors: [
        ['dining', 'N', 3, 'glass_door'],
        ['dining', 'S', [4, 5], 'glass_door'],
        ['dining', 'W', 4, 'glass_door'],
        ['dining', 'kitchen', 4, 'doorway'],
        ['kitchen', 'E', 4],
      ],
    })
    for (const u of [77, 82]) {
      map.put('canteen_table', u, 64)
      map.put('canteen_table', u, 67)
    }
    map.put('serving_counter', 87, 64, 1)
    map.paint([76, 72, 18, 4], 'paving')
    for (const [u, name] of [
      [77, 'cafe_table/blue'],
      [83, 'cafe_table/green'],
      [87, 'cafe_table/blue'],
      [91, 'cafe_table/green'],
    ] as const) {
      map.put(name, u, 73)
    }
    map.put('pond', 80, 77)

    // Three greenhouses.
    for (const v of [26, 37, 48]) {
      map.building({
        walls: 'white_plaster',
        floor: 'soil',
        roof: { shape: 'gable', material: 'roof_glass' },
        windows: null,
        rooms: { house: { box: [8, v, 14, 8], use: greenhouse, front: EAST } },
        doors: [
          ['house', 'E', [3, 4], 'glass_door'],
          ['house', 'W', 3, 'glass_door'],
          ['house', 'S', 9, 'glass_door'],
        ],
        faces: [
          ['house', 'N', 'glass_partition'],
          ['house', 'E', 'glass_partition'],
          ['house', 'S', 'glass_partition'],
          ['house', 'W', 'glass_partition'],
        ],
      })
    }

    // The guest house, and the place where a helicopter has come down.
    map.building({
      walls: 'tan_brick',
      inner: 'white_plaster',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        'guest 1': { box: [9, 8, 6, 6], floor: 'green_carpet', use: bedroom, front: SOUTH },
        'guest 2': { box: [15, 8, 6, 6], floor: 'blue_carpet', use: bedroom, front: SOUTH },
        bath: { box: [21, 8, 4, 6], floor: 'floor_tiles', use: bathroom, front: SOUTH },
        common: { box: [9, 14, 16, 6], use: livingRoom, front: SOUTH },
      },
      doors: [
        ['guest 1', 'common', 3],
        ['guest 2', 'common', 3],
        ['bath', 'common', 1],
        ['common', 'S', 8],
        ['common', 'E', 3],
      ],
    })
    map.put('dining_table/dark', 20, 16)
    map.put('bookshelf', 14, 14)
    map.put('piano', 22, 19, 2)
    map.paint([15, 20, 3, 6], 'gravel')
    map.paint([15, 23, 9, 2], 'gravel')
    map.paint([36, 7, 14, 11], 'concrete_ground')
    map.paint([42, 18, 2, 4], 'paving')
    map.put('helicopter/olive', 39, 11)
    map.put('chemical_drums', 48, 9, 1)
    map.put('chemical_drums', 36, 15)
    map.put('missile_crates', 43, 16)
    map.put('ammo_crates', 49, 14)

    // The energy yard, and the stores along the service road.
    map.ring('fence', [66, 6, 14, 11])
    map.gate([71, 17], [74, 17], 'security_gate')
    map.gate([66, 10], [66, 12])
    map.gate([80, 10], [80, 12], 'security_gate')
    map.put('storage_tank/grey', 68, 7)
    map.put('storage_tank/grey', 72, 7)
    map.put('power_transformer', 76, 7)
    map.put('generator', 68, 14)
    map.put('switchgear', 76, 13)
    map.put('pipeline_end', 71, 11, 2)
    map.put('pipeline', 72, 11)
    map.put('pipeline_end', 76, 11)
    map.put('lorry/white', 84, 11)
    map.put('lorry/coal', 86, 17)
    map.put('technical/coal', 72, 19)
    map.put('pallets', 82, 7)
    map.put('crate_stack', 83, 7)
    map.put('crate_stack', 84, 7)
    map.put('medicine_pallet/blue', 86, 7)
    map.put('medicine_pallet', 87, 7)
    map.put('skip_container/blue', 92, 4)
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_corrugated' },
      windows: 'wall_with_high_window',
      rooms: {
        chemicals: {
          box: [108, 24, 8, 12],
          use: both(
            lined({
              right: ['chemical_drums', 'chemical_drums/blue', 'chemical_drums', 'gas_cylinders', 'gas_cylinders'],
              back: ['shelf', 'shelf'],
            }),
            rows(['chemical_drums/blue'], 3, 3, [2, 3]),
          ),
          front: SOUTH,
        },
        lift: {
          box: [108, 36, 8, 8],
          use: lined({ right: ['pallets', 'crate_stack', 'crate_stack'], back: ['crate_shelving/grey'] }),
          front: SOUTH,
        },
        workshop: {
          box: [108, 44, 8, 12],
          use: lined({ right: ['workbench', 'workbench', 'shelf', 'shelf'], front: ['tire_stack', 'cable_spool'] }),
          front: SOUTH,
        },
      },
      doors: [
        ['chemicals', 'W', [4, 5, 6], 'roller_door'],
        ['chemicals', 'lift', 3, 'steel_door'],
        ['lift', 'W', [2, 3, 4], 'roller_door'],
        ['lift', 'workshop', 3],
        ['workshop', 'W', [4, 5, 6], 'roller_door'],
        ['workshop', 'S', 2],
        ['chemicals', 'N', 2, 'steel_door'],
      ],
    })
    map.put('forklift/red', 111, 40)
    map.put('van/green', 109, 51)

    // The fence and the hedges with their gates.
    map.gate([12, 84], [17, 84], 'boom_barrier')
    map.gate([57, 84], [65, 84])
    map.gate([100, 84], [105, 84], 'boom_barrier')
    map.gate([100, 4], [105, 4], 'security_gate')
    map.gate([4, 45], [4, 47], 'steel_gateway/green')
    map.gate([42, 4], [44, 4], 'steel_gateway/green')
    map.gate([116, 60], [116, 62], 'steel_gateway/green')
    map.gate([29, 84], [31, 84], 'steel_gateway/green')
    map.gate([90, 84], [92, 84], 'steel_gateway/green')
    map.run('hedge_bank', [4, 84], [116, 84])
    map.run('iron_fence/green', [4, 84], [4, 4], [116, 4], [116, 84])
    map.put('guard_booth/white', 9, 85)
    map.put('guard_booth/white', 97, 81)

    // The front: the helix on the way to the atrium, flags, beds of flowers, benches, and trees in rows.
    map.paint([55, 74, 12, 7], 'paving')
    map.put('helix_sculpture', 60, 76)
    for (const u of [55, 65]) {
      map.put('flower_bed', u, 74)
      map.put('flower_bed', u, 80)
      map.put('bench', u, 77, 0)
    }
    for (const u of [54, 67]) {
      map.put('flagpole', u, 82)
    }
    map.row('hedge', 55, 72, 2, [1, 0])
    map.row('hedge', 65, 72, 2, [1, 0])
    map.put('bike_rack/white_and_blue', 47, 62)
    map.put('bike_rack/white_and_blue', 47, 64)
    for (const u of [25, 33, 41, 49]) {
      map.put('small_tree', u, 81)
      map.put('lamp_post', u + 4, 80)
    }
    for (const u of [70, 75, 92]) {
      map.put('small_tree', u, 79)
    }
    map.put('lamp_post', 66, 86)
    map.put('lamp_post', 55, 86)
    map.put('lamp_post', 27, 57)
    map.put('lamp_post', 27, 25)
    map.put('lamp_post', 72, 61)
    map.put('bench', 30, 57)
    map.put('bench', 36, 57)
    map.put('police_car', 46, 89, 0)
    map.put('police_car', 73, 90, 2)
    map.put('van/navy', 54, 91, 0)
    map.put('van/navy', 63, 89, 2)
    map.put('ambulance', 32, 89, 0)
    map.row('police_barrier', 51, 87, 2, [2, 0])
    map.row('police_barrier', 67, 87, 2, [2, 0])

    // The lawns with their trees, and the wood around.
    const lawn = ['oak_tree', 'tree', 'birch_tree', 'small_tree', 'bush', 'bush/flowers']
    map.scatter([27, 5, 9, 17], lawn, 0.09)
    map.scatter([50, 5, 14, 17], lawn, 0.09)
    map.scatter([5, 57, 19, 5], lawn, 0.09)
    map.scatter([22, 66, 6, 11], lawn, 0.08)
    map.scatter([46, 66, 5, 11], lawn, 0.08)
    map.scatter([66, 77, 34, 7], lawn, 0.07)
    map.scatter([94, 61, 6, 20], lawn, 0.09)
    map.scatter([105, 58, 11, 26], lawn, 0.09)
    map.scatter([105, 5, 11, 17], lawn, 0.09)
    map.scatter([0, 0, 120, 4], ['tree', 'oak_tree', 'bush'], 0.12)
    map.scatter([0, 4, 4, 84], ['tree', 'oak_tree', 'bush'], 0.12)
    map.scatter([116, 4, 4, 84], ['tree', 'oak_tree', 'bush'], 0.12)
    map.scatter([0, 93, 120, 3], ['tree', 'bush', 'bush'], 0.09)

    map.agents([51, 89, 21, 7])
    map.enemies(
      [64, 35, 6, 3],
      [84, 30, 4, 3],
      [78, 41, 12, 1],
      [66, 53, 5, 2],
      [80, 51, 8, 2],
      [90, 48, 3, 5],
      [31, 36, 5, 2],
      [51, 52, 4, 2],
      [50, 36, 6, 2],
      [58, 40, 4, 4],
      [53, 60, 4, 4],
      [33, 65, 8, 1],
      [41, 14, 6, 2],
      [82, 14, 4, 3],
      [109, 32, 5, 3],
      [11, 40, 6, 1],
      [78, 66, 6, 1],
    )
  },
}
