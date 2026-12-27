/**
 * A house in a quiet suburb between two others: a drive to its garage, a hedge before it, a fenced garden behind it, and
 * a lane behind the gardens. From the street it looks like any other; inside are bunks, a wall of plans, and arms in the
 * garage. The Enemies are in the house and its garden; the Agents come along the street from the west.
 */
import { EAST, NORTH, SOUTH } from '../canvas.ts'
import { bathroom, bedroom, dormitory, kitchen, livingRoom, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const suburbanHouse: PlaceMapPlan = {
  id: 'suburban_house',
  name: 'Suburban house',
  width: 40,
  height: 32,
  seed: 2106,
  ground: 'grass',
  enemies: 9,
  agents: 16,
  draw(map) {
    map.road('across', 26)
    map.paint([0, 25, 40, 1], 'paving')
    map.paint([0, 31, 40, 1], 'paving')
    map.pave([0, 0, 40, 2], 'gravel')

    // The house in the middle: a hall from the front to the back, rooms on both sides, and the garage.
    map.building({
      walls: 'white_plaster',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_large_window',
      rooms: {
        living: { box: [14, 14, 5, 6], use: livingRoom, front: SOUTH },
        bunks: { box: [14, 9, 5, 5], floor: 'grey_carpet', use: dormitory, front: SOUTH },
        hall: { box: [19, 9, 2, 11] },
        kitchen: { box: [21, 9, 4, 5], floor: 'floor_tiles', use: kitchen, front: SOUTH },
        bathroom: {
          box: [21, 14, 4, 2],
          floor: 'floor_tiles',
          use: bathroom,
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
        plans: {
          box: [21, 16, 4, 4],
          use: placed([NORTH, 'whiteboard', 1], [EAST, 'weapon_rack', 1], [SOUTH, 'potted_plant', 3]),
        },
      },
      doors: [
        ['living', 'hall', 3, 'archway'],
        ['bunks', 'hall', 1],
        ['bunks', 'living', 1],
        ['hall', 'S', 1],
        ['hall', 'N', 0],
        ['kitchen', 'hall', 3, 'archway'],
        ['bathroom', 'hall', 1],
        ['plans', 'hall', 1],
        ['kitchen', 'N', 1],
      ],
      faces: [['living', 'W', 'wall']],
    })
    map.put('desk', 22, 18)
    map.building({
      walls: 'white_plaster',
      floor: 'sealed_concrete',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_window',
      rooms: { garage: { box: [25, 12, 5, 8] } },
      doors: [
        ['garage', 'S', [1, 2, 3], 'roller_door/concrete'],
        ['garage', 'W', 1],
        ['garage', 'N', 3],
      ],
    })
    map.put('van', 26, 13, 1)
    map.put('arms_crate', 29, 13, 1)
    map.put('arms_crate', 29, 15, 1)
    map.put('ammo_crates', 25, 15, 3)
    map.put('crate_stack', 25, 17)
    map.put('workbench', 26, 12)

    // Its front: the drive with a van, the path to the door, and the hedge along the pavement.
    map.pave([26, 20, 3, 6], 'concrete_ground')
    map.paint([20, 20, 1, 5], 'paving')
    map.row('hedge', 13, 24, 6, [1, 0])
    map.row('hedge', 21, 24, 4, [1, 0])
    map.put('mailbox', 19, 24)
    map.put('flower_bed', 14, 20)
    map.put('flower_bed/golden', 16, 20)
    map.put('small_tree', 15, 22)
    map.put('bush', 22, 20)
    map.put('bush', 24, 20)
    map.put('bin', 29, 20)

    // Its garden behind a fence, with a gate to the lane and one to each neighbour.
    map.run('fence', [13, 20], [13, 3], [30, 3], [30, 20])
    map.gate([20, 3], [21, 3], 'wooden_gate')
    map.gate([13, 7], [13, 8], 'wooden_gate')
    map.gate([30, 9], [30, 10], 'wooden_gate')
    map.run('ivy_trellis', [11, 20], [14, 20])
    map.gate([13, 20], [14, 20], 'wooden_gate')
    map.gate([11, 20], [12, 20], 'wooden_gate')
    map.paint([17, 7, 9, 2], 'paving')
    map.put('garden_shed', 14, 3)
    map.put('trampoline', 17, 3)
    map.put('clothes_line', 23, 4)
    map.put('barbecue', 24, 7)
    map.put('table', 21, 7)
    map.put('woodpile', 25, 11, 2)
    map.put('vegetable_rows', 27, 4)
    map.put('tree', 28, 8)
    map.put('bush', 14, 7)

    // The neighbour to the west, with a pool behind the house.
    map.building({
      walls: null,
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_window',
      rooms: {
        living: { box: [1, 14, 6, 6], use: livingRoom, front: SOUTH },
        kitchen: { box: [7, 14, 4, 6], floor: 'floor_tiles', use: kitchen, front: SOUTH },
        bedroom: { box: [1, 10, 5, 4], floor: 'blue_carpet', use: bedroom, front: SOUTH },
        bathroom: {
          box: [6, 10, 5, 4],
          floor: 'floor_tiles',
          use: bathroom,
          windows: 'wall_with_high_window',
          front: SOUTH,
        },
      },
      doors: [
        ['living', 'S', 4],
        ['living', 'kitchen', 3, 'archway'],
        ['living', 'bedroom', 1],
        ['bedroom', 'bathroom', 2],
        ['bedroom', 'N', 3],
        ['kitchen', 'E', 1],
        ['kitchen', 'bathroom', 2],
      ],
    })
    map.paint([0, 3, 9, 6], 'paving')
    map.put('swimming_pool', 1, 4)
    map.put('sun_lounger/green', 8, 4, 1)
    map.put('sun_lounger', 8, 6, 1)
    map.put('garden_shed/white', 11, 3)
    map.paint([5, 20, 1, 5], 'paving')
    map.run('picket_fence', [0, 25], [13, 25])
    map.gate([5, 25], [6, 25], 'wooden_gate')
    map.gate([11, 25], [13, 25])
    map.pave([9, 20, 4, 5], 'concrete_ground')
    map.pave([11, 25, 2, 1], 'concrete_ground')
    map.put('hatchback/green', 9, 20, 3)
    map.put('flower_bed', 1, 20)
    map.put('small_tree', 2, 23)
    map.put('mailbox', 6, 24)
    map.put('bush', 7, 21)

    // The neighbour to the east, with swings and beds of vegetables behind the house.
    map.building({
      walls: 'tan_brick',
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_tiles' },
      windows: 'wall_with_window',
      rooms: {
        living: { box: [32, 14, 7, 5], use: livingRoom, front: SOUTH },
        kitchen: { box: [36, 9, 3, 5], floor: 'floor_tiles', use: kitchen, front: SOUTH },
        bedroom: { box: [32, 9, 4, 5], floor: 'green_carpet', use: bedroom, front: SOUTH },
      },
      doors: [
        ['living', 'S', 2],
        ['living', 'kitchen', 1],
        ['living', 'bedroom', 1],
        ['kitchen', 'N', 1],
        ['bedroom', 'W', 0],
      ],
    })
    map.put('swing_set', 36, 4)
    map.put('vegetable_rows', 32, 3)
    map.put('water_trough', 32, 6)
    map.paint([34, 19, 1, 6], 'paving')
    map.row('hedge', 30, 24, 4, [1, 0])
    map.row('hedge', 35, 24, 5, [1, 0])
    map.put('mailbox', 33, 23)
    map.put('oak_tree', 37, 21)
    map.put('flower_bed/golden', 36, 19)
    map.put('bench', 31, 21, 3)

    // The street and the lane.
    map.put('sedan/navy', 22, 26, 0)
    map.put('pickup/silver', 33, 29, 2)
    map.put('street_planter_tree', 9, 31)
    map.put('street_planter_tree', 25, 31)
    map.put('lamp_post', 17, 25)
    map.put('lamp_post', 32, 25)
    map.put('telephone_pole', 12, 2)
    map.put('telephone_pole', 31, 2)
    map.put('post_box', 13, 31)
    map.put('dumpster', 22, 2, 2)
    map.scatter([0, 2, 40, 8], ['bush'], 0.05)
    map.scatter([30, 3, 2, 21], ['bush'], 0.1)

    map.agents([0, 26, 6, 6])
    map.enemies([17, 15, 2, 2], [19, 12, 2, 2], [22, 17, 2, 1], [28, 15, 1, 3], [22, 8, 3, 1])
  },
}
