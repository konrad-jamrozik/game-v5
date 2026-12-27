/**
 * An old airstrip in the desert on which arms change hands. A cargo plane stands on the apron with its hatches open;
 * behind its tail the two parties have laid out crates between their trucks and cars. There are lookouts in the hangar,
 * in the terminal, at the fuel tanks, and across the runway. The Agents come from the rocks in the west.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import type { Draft } from '../draft.ts'
import { bathroom, lined, placed, study } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

/** A cargo plane on a part of 22 by 20 Tiles, its nose to the right: the hold is a room with a hatch on each side. */
function cargoPlane(plane: Draft): void {
  plane.building({
    walls: null,
    floor: 'steel_deck',
    roof: { shape: 'gable', material: 'roof_aluminium' },
    windows: null,
    rooms: { hold: { box: [6, 8, 12, 4] } },
    doors: [
      ['hold', 'N', [1, 2], 'plane_hatch'],
      ['hold', 'S', [1, 2], 'plane_hatch'],
    ],
    faces: [
      ['hold', 'N', 'plane_hull'],
      ['hold', 'S', 'plane_hull'],
      ['hold', 'E', 'plane_hull'],
      ['hold', 'W', 'plane_hull'],
    ],
  })
  plane.put('plane_tail', 0, 8)
  plane.put('plane_nose', 18, 8)
  plane.put('plane_wing_north', 10, 0)
  plane.put('plane_wing_south', 10, 12)
  plane.put('arms_crate', 11, 8)
  plane.put('ammo_crates', 13, 8)
  plane.put('arms_crate', 11, 11, 2)
  plane.put('missile_crates', 13, 11, 2)
  plane.put('crate_stack', 17, 8)
  plane.put('crate_stack', 17, 9)
}

export const desertAirstrip: PlaceMapPlan = {
  id: 'desert_airstrip',
  name: 'Desert airstrip',
  width: 80,
  height: 64,
  seed: 2110,
  ground: 'sand',
  enemies: 29,
  agents: 40,
  draw(map) {
    map.patch(14, 34, 9, 8, 'bare_rock')
    map.patch(6, 10, 7, 6, 'packed_earth')
    map.patch(72, 10, 7, 8, 'dry_grass')
    map.patch(20, 60, 10, 4, 'bare_rock')
    map.patch(58, 60, 12, 4, 'dry_grass')
    // The runway from rim to rim, two taxiways, the apron, the road in the east, and the track in the west.
    map.road('across', 47, 9)
    map.crossing('across', [4, 48, 3, 7])
    map.crossing('across', [73, 48, 3, 7])
    map.pave([22, 20, 48, 22], 'concrete_ground')
    map.pave([24, 42, 6, 5], 'asphalt')
    map.pave([58, 42, 6, 5], 'asphalt')
    map.road('across', 34, 5, 70, 80)
    map.track(
      [
        [0, 21],
        [10, 20],
        [23, 21],
      ],
      4,
      'packed_earth',
    )

    // The hangar with its doors wide open.
    map.building({
      walls: 'corrugated',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_rust' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: { hangar: { box: [12, 4, 18, 14] } },
      doors: [
        ['hangar', 'S', [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 'high_opening'],
        ['hangar', 'N', 3],
        ['hangar', 'E', 4],
      ],
    })
    map.pave([16, 18, 10, 3], 'concrete_ground')
    map.put('light_plane/blue', 14, 8, 1)
    map.put('workbench', 17, 4)
    map.put('shelf', 19, 4)
    map.put('shelf', 20, 4)
    map.put('crate_shelving/grey', 22, 4)
    map.put('barrels', 29, 4)
    map.put('barrels', 28, 4)
    map.put('tire_stack', 12, 6)
    map.put('tire_stack', 12, 7)
    map.put('fuel_drums/military', 12, 15, 3)
    map.put('cable_spool', 20, 14)
    map.put('crate_stack', 28, 14)
    map.put('crate_stack', 28, 13)
    map.put('crate', 27, 14)
    map.put('technical', 22, 9)
    map.put('steel_table', 19, 9, 1)

    // The terminal with its hall, the rooms of the radio and of the office, a store, and the tower at its end.
    map.building({
      walls: 'adobe',
      floor: 'terracotta_paving',
      roof: { shape: 'flat', material: 'roof_adobe' },
      windows: 'wall_with_window',
      rooms: {
        hall: {
          box: [42, 5, 10, 10],
          use: placed(
            [WEST, 'seat_row', 2],
            [WEST, 'potted_plant', 0],
            [EAST, 'vending_machine', 1],
            [NORTH, 'notice_board', 4],
          ),
          front: SOUTH,
        },
        radio: {
          box: [52, 5, 6, 5],
          use: lined({ back: ['server_rack', 'control_console', 'control_console'], right: ['filing_cabinets'] }),
          front: SOUTH,
        },
        office: { box: [52, 10, 6, 5], use: study, front: SOUTH },
        washroom: {
          box: [38, 9, 4, 6],
          floor: 'white_vinyl',
          use: bathroom,
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
      },
      doors: [
        ['hall', 'S', [3, 4, 5], 'glass_door'],
        ['hall', 'N', 2],
        ['hall', 'radio', 3],
        ['hall', 'office', 2],
        ['radio', 'office', 4],
        ['washroom', 'hall', 3],
        ['office', 'S', 1],
      ],
    })
    map.put('seat_row', 46, 10)
    map.put('seat_row', 46, 8, 2)
    map.put('reception_desk/dark', 48, 13)
    map.building({
      walls: 'white_plaster',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'shopfront',
      tall: true,
      rooms: {
        tower: { box: [58, 7, 5, 5], use: placed([NORTH, 'control_console', 0], [EAST, 'control_console', 1]) },
      },
      doors: [
        ['tower', 'S', 2],
        ['tower', 'N', 3],
      ],
    })

    map.put('radio_mast', 64, 9)

    // The plane, its nose toward the west, and what was carried out of it.
    cargoPlane(map.part([24, 21, 22, 20], NORTH))
    map.put('military_truck/desert', 49, 23, 0)
    map.put('military_truck/desert', 50, 37, 0)
    map.put('missile_crates', 46, 27)
    map.put('missile_crates', 46, 29)
    map.put('arms_crate', 52, 28)
    map.put('arms_crate', 52, 30)
    map.put('ammo_crates', 47, 33)
    map.put('arms_crate', 50, 33)
    map.put('ammo_crates', 47, 35)
    map.put('crate_stack', 46, 31)
    map.put('crate_stack', 45, 36)
    map.put('crate', 45, 37)
    map.put('crate_stack', 57, 34)
    map.put('table', 55, 30, 1)
    map.put('gold_trolley', 57, 30)
    map.put('forklift', 42, 23, 2)
    map.put('crate_stack', 35, 19)
    map.put('pallets', 36, 19)
    map.put('crate_stack', 36, 18)
    map.put('pallets', 41, 25)
    map.put('technical/white', 60, 25, 2)
    map.put('technical/white', 61, 38, 3)
    map.put('sedan/coal', 60, 29, 2)
    map.put('sedan/coal', 60, 32, 2)
    map.put('pickup/white', 58, 21, 0)

    // The fuel tanks behind their low wall, with the truck that fills the planes.
    map.ring('bund_wall', [67, 20, 11, 11])
    map.gate([67, 24], [67, 26])
    map.gate([71, 31], [73, 31])
    map.put('storage_tank', 73, 21)
    map.put('storage_tank', 73, 25)
    map.put('pump/green', 70, 21)
    map.put('barrels', 68, 28)
    map.put('barrels', 69, 29)
    map.put('barrels', 68, 29)
    map.put('fuel_truck/tan', 62, 17)
    map.pave([62, 17, 7, 3], 'concrete_ground')

    // Posts of the lookouts: one at the east road, one across the runway.
    map.put('watchtower/rusted', 72, 40)
    map.row('sandbags', 70, 40, 1, [0, 1])
    map.row('sandbags', 70, 41, 3, [0, 1])
    map.put('watchtower/rusted', 39, 58)
    map.row('sandbags', 43, 57, 3, [0, 1])
    map.row('sandbags', 41, 59, 2, [1, 0])
    map.put('windsock', 55, 44)
    map.put('billboard', 66, 44)
    map.put('container_stack', 32, 43)
    map.put('container/blue', 40, 43)

    // Rocks, what little grows, and old wrecks.
    map.put('rock_outcrop', 12, 25)
    map.put('rock_outcrop', 13, 30)
    map.put('rock_outcrop', 17, 27)
    map.put('rock_outcrop', 11, 35)
    map.put('rock_outcrop', 16, 34)
    map.put('rock_outcrop', 13, 41)
    map.put('rock_outcrop', 18, 39)
    map.put('boulder', 9, 28)
    map.put('boulder', 20, 31)
    map.put('boulder', 10, 45)
    map.put('burnt_car', 12, 58)
    map.put('burnt_car', 60, 58)
    map.put('container/blue', 26, 59)
    map.put('rock_outcrop', 34, 60)
    map.put('rock_outcrop', 52, 58)
    map.put('rock_outcrop', 70, 60)
    map.put('boulder', 20, 58)
    map.put('date_palms', 2, 4)
    map.put('date_palms', 6, 6)
    map.put('well', 5, 2)
    map.put('dead_tree', 36, 3)
    const wild = ['desert_shrub', 'desert_shrub', 'prickly_pear', 'saguaro', 'rock', 'boulder']
    map.scatter([0, 0, 80, 4], wild, 0.09)
    map.scatter([0, 4, 12, 15], wild, 0.08)
    map.scatter([0, 23, 22, 24], wild, 0.09)
    map.scatter([0, 56, 80, 8], wild, 0.08)
    map.scatter([64, 0, 16, 20], wild, 0.09)
    map.scatter([70, 39, 10, 8], wild, 0.08)

    map.agents([1, 30, 8, 11])
    map.enemies(
      [34, 30, 4, 2],
      [48, 31, 5, 2],
      [54, 26, 3, 3],
      [53, 34, 3, 2],
      [26, 12, 3, 2],
      [54, 7, 3, 2],
      [70, 25, 2, 2],
      [41, 57, 2, 2],
      [71, 42, 3, 1],
    )
  },
}
