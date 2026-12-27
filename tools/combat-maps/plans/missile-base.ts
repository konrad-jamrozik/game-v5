/**
 * A missile base in the snow. Four silos stand open in the north-west, with the tanks of their fuel beside them; the
 * launch is run from a bunker of concrete in the middle, behind a vault door. South of the road lie the hall where
 * warheads are fitted, the red barracks, the mess, and the place of the helicopter. The Enemies are at the silos, in
 * the bunker, in the hall, and in the barracks. The Agents come out of the woods in the north-east, by the radar.
 */
import { NORTH, SOUTH, WEST } from '../canvas.ts'
import { both, dormitory, largeKitchen, lined, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const missileBase: PlaceMapPlan = {
  id: 'missile_base',
  name: 'Missile base',
  width: 100,
  height: 80,
  seed: 2116,
  ground: 'snow',
  enemies: 50,
  agents: 60,
  draw(map) {
    // A frozen lake before the fence, the roads of trodden snow, and the pads of concrete.
    map.patch(6, 74, 11, 9, 'ice')
    map.patch(95, 58, 7, 12, 'ice')
    map.pave([0, 40, 100, 5], 'trodden_snow')
    map.pave([45, 45, 5, 35], 'trodden_snow')
    map.pave([50, 47, 7, 18], 'concrete_ground')
    map.pave([57, 64, 24, 5], 'concrete_ground')
    map.pave([34, 45, 11, 4], 'trodden_snow')
    map.track(
      [
        [23, 40],
        [23, 0],
      ],
      4,
      'trodden_snow',
    )
    map.track(
      [
        [36, 26],
        [23, 26],
      ],
      3,
      'trodden_snow',
    )
    map.track(
      [
        [76, 40],
        [76, 14],
        [100, 14],
      ],
      3,
      'trodden_snow',
    )
    map.patch(63, 36, 8, 4, 'trodden_snow')
    map.patch(28, 58, 5, 10, 'trodden_snow')

    // The four silos on their pads, each with a wall of earth and concrete on two sides, and the lines of the fuel.
    for (const [u, v] of [
      [13, 14],
      [28, 14],
      [13, 30],
      [28, 30],
    ] as const) {
      map.paint([u - 2, v - 1, 9, 8], 'concrete_ground')
      map.put('missile_silo', u, v)
    }
    map.paint([37, 13, 7, 24], 'concrete_ground')
    map.run('bund_wall', [44, 13], [37, 13], [37, 37], [44, 37], [44, 13])
    map.gate([37, 24], [37, 27])
    map.gate([44, 18], [44, 20])
    map.gate([44, 31], [44, 33])
    for (const v of [15, 20, 28, 33]) {
      map.put('storage_tank/grey', 39, v)
    }
    for (const [v, u] of [
      [16, 34],
      [34, 34],
    ] as const) {
      map.put('pipeline_end/yellow', u, v, 2)
      map.put('pipeline_valve/yellow', u + 1, v)
      map.put('pipeline_end/yellow', u + 2, v)
    }

    // The bunker of the launch: a lock of steel doors, a corridor, and the control room behind a vault door.
    map.building({
      walls: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_snow' },
      windows: 'wall_with_slit',
      rooms: {
        power: {
          box: [50, 15, 7, 8],
          use: placed(
            [WEST, 'generator', 0, 1],
            [WEST, 'generator', 3, 1],
            [WEST, 'switchgear', 5],
            [NORTH, 'barrels', 6],
          ),
          front: SOUTH,
          windows: null,
        },
        control: { box: [57, 15, 11, 8], floor: 'steel_deck', windows: null },
        computers: {
          box: [68, 15, 5, 8],
          floor: 'white_vinyl',
          use: lined({
            left: ['server_rack', 'server_rack', 'server_rack'],
            right: ['server_rack', 'server_rack', 'server_rack', 'server_rack'],
          }),
          front: SOUTH,
          windows: null,
        },
        corridor: { box: [50, 23, 23, 2], windows: null },
        guards: {
          box: [50, 25, 8, 6],
          use: lined({
            left: ['weapon_rack', 'weapon_rack'],
            back: ['lockers', 'table'],
            front: ['bench', 'ammo_crates'],
          }),
          front: SOUTH,
        },
        lock: { box: [58, 25, 4, 6], floor: 'hazard_floor', windows: null },
        bunks: { box: [62, 25, 11, 6], use: dormitory, front: SOUTH },
      },
      doors: [
        ['lock', 'S', [1, 2], 'steel_door'],
        ['lock', 'corridor', [1, 2], 'steel_door'],
        ['guards', 'lock', 2, 'steel_door'],
        ['bunks', 'lock', 2, 'steel_door'],
        ['guards', 'corridor', 4],
        ['bunks', 'corridor', 7],
        ['control', 'corridor', [3, 4], 'vault_door'],
        ['control', 'computers', 5, 'steel_door'],
        ['control', 'power', 5, 'steel_door'],
        ['power', 'corridor', 3, 'steel_door'],
        ['computers', 'corridor', 2, 'steel_door'],
        ['corridor', 'W', 0, 'steel_door'],
        ['corridor', 'E', 1, 'steel_door'],
        ['power', 'N', [3, 4], 'steel_door'],
        ['guards', 'W', 3, 'steel_door'],
      ],
    })
    map.row('screen_wall', 58, 15, 3, [3, 0])
    map.row('control_console', 58, 17, 3, [3, 0])
    map.row('control_console', 59, 20, 3, [3, 0])

    // The radar on the rise in the north-east, with the hut of those who watch it.
    map.put('radar/white', 80, 17)
    map.put('radome', 81, 26)
    map.building({
      walls: 'barn_red',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_snow' },
      windows: 'wall_with_window',
      rooms: {
        watch: {
          box: [79, 32, 7, 6],
          use: lined({
            back: ['control_console', 'control_console'],
            right: ['server_rack', 'desk'],
            left: ['stove', 'shelf'],
          }),
          front: SOUTH,
        },
      },
      doors: [
        ['watch', 'S', 3],
        ['watch', 'W', 4],
      ],
    })

    // The hall in which warheads are fitted, tall enough for a missile, with their store.
    map.building({
      walls: 'green_corrugated',
      inner: 'concrete',
      floor: 'sealed_concrete',
      roof: { shape: 'gable', material: 'roof_snow' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        hall: { box: [58, 48, 17, 16] },
        warheads: { box: [75, 48, 7, 9], floor: 'hazard_floor', windows: null },
        office: {
          box: [75, 57, 7, 7],
          floor: 'grey_carpet',
          use: both(
            lined({ back: ['whiteboard', 'filing_cabinets'], right: ['desk', 'desk'] }),
            placed([WEST, 'lockers', 3]),
          ),
          front: SOUTH,
        },
      },
      doors: [
        ['hall', 'W', [5, 6, 7, 8, 9], 'roller_door'],
        ['hall', 'S', [6, 7, 8, 9], 'roller_door'],
        ['hall', 'N', 4],
        ['hall', 'N', 14],
        ['hall', 'warheads', [3, 4], 'steel_door'],
        ['hall', 'office', 5],
        ['warheads', 'N', 3, 'steel_door'],
        ['warheads', 'office', 5, 'steel_door'],
        ['office', 'S', 4],
      ],
    })
    map.put('missile_trolley', 63, 51)
    map.put('missile_trolley', 63, 55)
    map.put('missile_crates', 60, 62, 0)
    map.put('workbench', 60, 48)
    map.put('workbench', 65, 48)
    map.put('steel_table', 68, 48)
    map.put('gas_cylinders', 70, 48)
    map.put('crate_stack', 73, 62)
    map.put('crate_stack', 74, 63)
    map.put('crate_shelving/grey', 71, 54)
    map.put('crate_stack', 69, 60)
    map.put('crate', 69, 61)
    map.put('barrels', 58, 60)
    map.put('barrels', 58, 61)
    map.put('crate_stack', 60, 51)
    map.put('pallets', 60, 52)
    map.put('forklift/green', 71, 58, 1)
    map.put('missile_crates', 76, 49)
    map.put('missile_crates', 76, 54)
    map.put('missile_carrier/white', 51, 48, 1)

    // The barracks, red like every house of the north, the mess, and the stores.
    for (const v of [48, 60]) {
      map.building({
        walls: 'barn_red',
        inner: 'white_plaster',
        floor: 'dark_floorboards',
        roof: { shape: 'gable', material: 'roof_snow' },
        windows: 'wall_with_window',
        rooms: {
          bunks: { box: [12, v, 12, 8], use: dormitory, front: SOUTH },
          day: {
            box: [24, v, 5, 8],
            use:
              v === 48
                ? lined({ back: ['stove', 'shelf'], right: ['sofa', 'sofa'], front: ['bookshelf', 'table'] })
                : lined({
                    back: ['weapon_rack'],
                    right: ['lockers', 'lockers'],
                    front: ['weapon_rack', 'ammo_crates'],
                  }),
            front: SOUTH,
            windows: 'wall_with_high_window',
          },
        },
        doors: [
          ['bunks', 'day', 4],
          ['day', 'E', 3],
          ['bunks', 'W', 4],
          ['bunks', 'S', 6],
          ['day', 'N', 3],
        ],
      })
    }
    map.building({
      walls: 'barn_red',
      inner: 'white_plaster',
      floor: 'floor_tiles',
      roof: { shape: 'gable', material: 'roof_snow' },
      windows: 'wall_with_window',
      rooms: {
        mess: { box: [32, 50, 10, 8] },
        galley: { box: [32, 58, 10, 5], use: largeKitchen, front: NORTH },
      },
      doors: [
        ['mess', 'W', 3],
        ['mess', 'E', [3, 4]],
        ['mess', 'galley', 2],
        ['mess', 'galley', 7, 'doorway'],
        ['galley', 'W', 2],
        ['galley', 'E', 2],
      ],
    })
    map.put('canteen_table', 33, 51)
    map.put('canteen_table', 38, 51)
    map.put('canteen_table', 34, 55)
    map.put('canteen_table', 38, 55)

    // The place of the helicopter, vehicles, fuel, and the masts.
    map.paint([32, 65, 12, 8], 'concrete_ground')
    map.put('helicopter/olive', 34, 67)
    map.put('military_truck/white', 34, 46)
    map.put('battle_tank/white', 55, 41, 2)
    map.put('armoured_car/white', 30, 41)
    map.put('fuel_truck', 61, 65)
    map.put('snowmobile/white', 24, 45)
    map.put('snowmobile', 27, 45)
    map.put('radio_mast', 46, 12)
    map.put('water_tower', 84, 48)
    map.put('fuel_drums/military', 84, 53)
    map.put('fuel_drums/military', 84, 54)
    map.put('generator', 84, 57)

    // Posts at the crossing and at the main gate.
    map.row('sandbags', 51, 38, 5, [1, 0])
    map.row('sandbags', 51, 39, 1, [1, 0])
    map.row('sandbags', 43, 47, 3, [0, 1])
    map.put('concertina_wire', 41, 38)
    map.row('dragons_teeth', 36, 77, 4, [2, 0])
    map.row('dragons_teeth', 52, 77, 4, [2, 0])
    map.put('crate_stack', 57, 34)
    map.put('crate_stack', 58, 34)
    map.put('arms_crate', 56, 36)
    map.put('fuel_drums/military', 70, 34)
    map.put('snowmobile/white', 66, 38)

    // The fence with its gates and gaps, and the towers at its corners.
    map.gate([45, 74], [50, 74], 'boom_barrier')
    map.gate([8, 40], [8, 45], 'security_gate')
    map.gate([90, 40], [90, 45], 'security_gate')
    map.gate([21, 10], [25, 10], 'security_gate')
    map.gate([62, 10], [64, 10])
    map.gate([90, 13], [90, 16], 'security_gate')
    map.gate([90, 60], [90, 62])
    map.gate([28, 74], [30, 74])
    map.run('security_fence', [8, 10], [90, 10], [90, 74], [8, 74], [8, 10])
    map.put('watchtower', 9, 11)
    map.put('watchtower', 87, 71)
    map.put('watchtower', 9, 71)
    map.put('watchtower', 86, 11)
    map.put('guard_booth', 51, 71)
    map.put('technical/white', 45, 65, 3)

    // The woods in the snow; the Agents wait among the trees of their corner.
    for (const [name, u, v] of [
      ['snowy_boulder', 88, 6],
      ['snowy_boulder', 95, 7],
      ['snowy_boulder', 92, 2],
      ['snow_drift', 90, 9],
      ['snow_drift', 97, 4],
      ['snow_drift', 87, 3],
      ['snowy_pine', 86, 8],
      ['snowy_pine', 90, 5],
      ['snowy_pine', 94, 4],
      ['snowy_pine', 98, 8],
      ['snowy_pine', 89, 0],
      ['snowy_pine', 97, 1],
    ] as const) {
      map.put(name, u, v)
    }
    const wild = ['snowy_pine', 'snowy_pine', 'snowy_pine', 'snowy_bush', 'snowy_boulder', 'snow_drift']
    const snow = ['snow']
    map.scatter([0, 0, 100, 10], wild, 0.13, snow)
    map.scatter([0, 10, 8, 30], wild, 0.13, snow)
    map.scatter([0, 45, 8, 20], wild, 0.13, snow)
    map.scatter([90, 16, 10, 24], wild, 0.13, snow)
    map.scatter([90, 45, 10, 35], wild, 0.13, snow)
    map.scatter([14, 74, 31, 6], wild, 0.1, snow)
    map.scatter([50, 74, 40, 6], wild, 0.12, snow)
    const inside = ['snowy_pine', 'snowy_boulder', 'snow_drift', 'snow_drift', 'snowy_bush']
    map.scatter([46, 11, 28, 4], inside, 0.05)
    map.scatter([46, 32, 28, 8], inside, 0.05)
    map.scatter([10, 57, 20, 3], inside, 0.08)
    map.scatter([57, 69, 30, 5], inside, 0.08)
    map.scatter([83, 58, 7, 11], inside, 0.08)

    map.agents([86, 0, 14, 10])
    map.enemies(
      [58, 21, 6, 1],
      [51, 27, 4, 2],
      [19, 15, 3, 4],
      [34, 20, 2, 4],
      [20, 31, 3, 4],
      [41, 24, 2, 4],
      [60, 58, 6, 2],
      [66, 49, 5, 1],
      [15, 52, 6, 1],
      [34, 54, 6, 1],
      [50, 41, 4, 2],
      [15, 63, 6, 1],
      [46, 68, 3, 2],
      [36, 70, 5, 2],
    )
  },
}
