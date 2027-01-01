import { DuelMap, mapKey, tile } from '../combat-rating-evaluation/_map.ts'
import { Canvas, type Drawing } from '../kit/canvas.ts'

/** How many Tiles of bare floor lie beside the two and behind each of them. */
const ROOM = 8
/** The Duel distance with which the One-on-one simulator opens. */
const APART = 12

export default function ground(): Drawing {
  const canvas = new Canvas(800, 520)
  const map = new DuelMap(
    canvas,
    { x: 20, y: 28, size: 23, columns: APART + 1 + 2 * ROOM, rows: 2 * ROOM + 1 },
    'The ground of a Duel',
  )
  const [first, second] = [tile(ROOM, ROOM), tile(ROOM + APART, ROOM)]
  map.agent(first, second)
  map.enemy(second, first)
  map.distance(first, second, '12 Tiles here')
  mapKey(canvas, 20, 504)
  return canvas.finish()
}
