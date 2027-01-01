import { Canvas, type Drawing } from '../kit/canvas.ts'
import { DuelMap, mapKey, tile } from './_map.ts'

const SIZE = 30

export default function unnoticed(): Drawing {
  const canvas = new Canvas(1030, 544)

  const open = new DuelMap(canvas, { x: 20, y: 28, size: SIZE, columns: 33, rows: 3 }, 'Walking toward each other')
  const [first, second] = [tile(1, 1), tile(31, 1)]
  open.way([first, tile(7, 1)])
  open.way([second, tile(25, 1)])
  open.agent(first, second)
  open.enemy(second, first)
  open.distance(first, second, '30 Tiles at the start')

  const creep = new DuelMap(canvas, { x: 20, y: 222, size: SIZE, columns: 27, rows: 6 }, 'Creeping up on a guard')
  const [creeps, guard] = [tile(1, 3), tile(25, 3)]
  const third = tile(17, 2)
  creep.wall('half', 'right', tile(9, 2))
  creep.wall('half', 'right', tile(13, 3))
  creep.wall('half', 'right', third)
  creep.way([creeps, tile(8, 3), tile(9, 2), tile(9, 3), tile(13, 3), tile(13, 2), third])
  creep.agent(creeps, guard)
  creep.enemy(guard, creeps)
  creep.distance(third, tile(25, 2), '8 Tiles at the end')
  creep.distance(creeps, guard, '24 Tiles at the start', 1)

  mapKey(canvas, 20, 530, ['half', 'way'])
  return canvas.finish()
}
