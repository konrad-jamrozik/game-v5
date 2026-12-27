/**
 * The hall of a small town, let for an evening: rows of seats before a stage with banners, a foyer with leaflets, a
 * kitchen and a meeting room beside it, and a car park. The Enemies stand on the stage and among the seats; the Agents
 * come along the street from the east, on the side of the garden.
 */
import { EAST, NORTH, SOUTH, WEST } from '../canvas.ts'
import { kitchen, placed } from '../rooms.ts'
import type { PlaceMapPlan } from './index.ts'

export const communityHall: PlaceMapPlan = {
  id: 'community_hall',
  name: 'Community hall',
  width: 32,
  height: 24,
  seed: 2102,
  ground: 'grass',
  enemies: 5,
  agents: 12,
  draw(map) {
    map.road('across', 19)
    map.paint([0, 17, 32, 2], 'paving')
    // The car park, its way in from the street, and the path between it and the hall.
    map.pave([0, 3, 8, 14], 'asphalt')
    map.pave([3, 17, 5, 2], 'asphalt')
    map.bays('along', 0, 4, [2, null, 2, 2])
    map.paint([8, 0, 2, 17], 'paving')
    map.paint([10, 0, 17, 2], 'gravel')
    map.paint([21, 2, 6, 2], 'gravel')
    map.paint([27, 8, 2, 9], 'paving')

    map.building({
      walls: null,
      floor: 'floorboards',
      roof: { shape: 'gable', material: 'roof_slate' },
      windows: 'wall_with_high_window',
      tall: true,
      rooms: {
        stage: { box: [10, 2, 11, 4], floor: 'dark_floorboards', windows: null },
        hall: { box: [10, 6, 11, 8] },
      },
      doors: [
        ['stage', 'W', 1],
        ['hall', 'W', 6],
        ['hall', 'E', 1],
        ['hall', 'E', 5],
        ['hall', 'S', 5],
      ],
      faces: [
        ['stage', 'hall', 'stage_step'],
        ['stage', 'N', 'wall_with_banner', [1, 3]],
        ['stage', 'N', 'wall_with_banner', [5, 6]],
        ['stage', 'N', 'wall_with_banner', [8, 10]],
        ['hall', 'W', 'wall_with_banner', [3, 4]],
      ],
    })
    map.building({
      walls: null,
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        foyer: {
          box: [10, 14, 11, 3],
          use: placed([WEST, 'potted_plant', 0], [EAST, 'potted_plant', 0], [EAST, 'clothes_rack', 1]),
        },
      },
      doors: [
        ['foyer', 'S', [4, 5, 6], 'glass_door'],
        ['foyer', 'W', 1],
      ],
      faces: [['foyer', 'E', 'wall_with_notices']],
    })
    map.building({
      walls: null,
      floor: 'floor_tiles',
      roof: { shape: 'flat', material: 'roof_gravel' },
      windows: 'wall_with_large_window',
      rooms: {
        kitchen: { box: [21, 4, 6, 4], use: kitchen, front: SOUTH },
        meeting: {
          box: [21, 8, 6, 6],
          floor: 'green_carpet',
          front: SOUTH,
          use: placed(
            [NORTH, 'bookshelf', 0],
            [NORTH, 'whiteboard', 2],
            [SOUTH, 'sofa/red', 0],
            [EAST, 'tv_cabinet', 0],
            [EAST, 'potted_plant', -1],
          ),
        },
      },
      doors: [
        ['kitchen', 'N', 4],
        ['kitchen', 'meeting', 4],
        ['meeting', 'E', 3],
      ],
    })
    map.put('dining_table', 23, 10)

    // The stage and the seats before it, in two blocks with a way in the middle and one along each side.
    map.put('lectern', 15, 4)
    map.put('loudspeaker', 11, 5)
    map.put('loudspeaker', 19, 5)
    map.put('altar', 14, 2)
    map.put('piano', 11, 2)
    map.put('leaflet_table', 18, 2)
    for (const y of [7, 9, 11]) {
      map.put('seat_row/purple', 12, y, 2)
      map.put('seat_row/purple', 16, y, 2)
    }
    map.put('leaflet_table', 11, 13, 2)
    map.put('leaflet_table', 11, 14)
    map.put('leaflet_table', 17, 14)

    // Before the hall: a porch, flags, and what tells of the evening.
    map.shelter([13, 17, 5, 2], 'roof_corrugated')
    map.put('porch_post/white', 13, 18)
    map.put('porch_post/white', 17, 18)
    map.put('flagpole/purple', 11, 18)
    map.put('flagpole/purple', 19, 18)
    map.put('notice_board', 21, 17)
    map.put('leaflet_table', 9, 17)
    map.put('bike_rack', 23, 17)
    map.put('van', 8, 19)
    map.put('lamp_post', 1, 18)
    map.put('lamp_post', 26, 18)

    // Behind the kitchen, and the garden to the east.
    map.put('dumpster', 21, 3, 2)
    map.put('gas_cylinders', 23, 3, 2)
    map.put('garden_shed', 28, 1)
    map.put('flower_bed', 21, 14)
    map.put('flower_bed/golden', 23, 14)
    map.put('bench', 29, 9, 3)
    map.put('swing_set', 29, 5)
    map.put('oak_tree', 30, 11)
    map.put('tree', 24, 16)
    map.put('hedge', 31, 14)
    map.row('hedge', 29, 14, 2, [1, 0])
    map.put('tree', 30, 16)
    map.put('tree', 8, 1)
    map.put('hatchback/navy', 24, 19, 2)
    map.scatter([28, 0, 4, 17], ['bush', 'small_tree'], 0.1)
    map.scatter([21, 14, 6, 3], ['bush'], 0.12)

    map.agents([26, 17, 6, 7])
    map.enemies([12, 5, 3, 1], [16, 5, 3, 1], [15, 7, 1, 5])
  },
}
