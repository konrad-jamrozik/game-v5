import { Canvas, type Drawing } from '../kit/canvas.ts'
import { DuelMap, mapKey, tile } from './_map.ts'

export default function tiredAndOutOfBreath(): Drawing {
  const canvas = new Canvas(1060, 530)

  const race = new DuelMap(canvas, { x: 20, y: 28, size: 15, columns: 63, rows: 15 }, 'Race to cover')
  const [first, second] = [tile(1, 13), tile(1, 1)]
  const [firstEnd, secondEnd] = [tile(61, 13), tile(61, 1)]
  race.wall('wall', 'below', tile(0, 7), tile(56, 7))
  race.wall('half', 'below', tile(61, 12))
  race.wall('half', 'below', secondEnd)
  race.way([first, firstEnd])
  race.way([second, secondEnd])
  race.agent(first, firstEnd)
  race.enemy(second, secondEnd)
  race.distance(first, firstEnd, '60 Tiles')
  race.height(secondEnd, firstEnd, '12 Tiles')

  const shaken = new DuelMap(canvas, { x: 20, y: 348, size: 24, columns: 15, rows: 3 }, 'Shaken')
  const [left, right] = [tile(1, 1), tile(13, 1)]
  shaken.agent(left, right)
  shaken.enemy(right, left)
  shaken.distance(left, right, '12 Tiles')

  mapKey(canvas, 20, 514, ['wall', 'half', 'way'])
  return canvas.finish()
}
