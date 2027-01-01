import { Canvas, type Drawing } from '../kit/canvas.ts'
import { DuelMap, mapKey, tile } from './_map.ts'

const SIZE = 32

export default function atCloseQuarters(): Drawing {
  const canvas = new Canvas(860, 376)

  // Turned by half a circle, the map is the same, so neither of the two has the better way.
  const corner = new DuelMap(canvas, { x: 20, y: 28, size: SIZE, columns: 14, rows: 9 }, 'Round the corner')
  const [first, second] = [tile(1, 7), tile(12, 1)]
  corner.wall('wall', 'below', tile(0, 6), tile(7, 6))
  corner.wall('wall', 'below', tile(6, 1), tile(13, 1))
  corner.way([first, tile(8, 7)])
  corner.way([second, tile(5, 1)])
  corner.agent(first, tile(8, 7))
  corner.enemy(second, tile(5, 1))

  const room = new DuelMap(canvas, { x: 560, y: 28, size: SIZE, columns: 7, rows: 5 }, 'Hand to hand')
  const [left, right] = [tile(2, 2), tile(4, 2)]
  room.wall('wall', 'below', tile(1, 0), tile(5, 0))
  room.wall('wall', 'below', tile(1, 3), tile(5, 3))
  room.wall('wall', 'right', tile(0, 1), tile(0, 3))
  room.wall('wall', 'right', tile(5, 1), tile(5, 3))
  room.agent(left, right)
  room.enemy(right, left)
  room.distance(left, right, '2 Tiles')

  mapKey(canvas, 20, 360, ['wall', 'way'])
  return canvas.finish()
}
