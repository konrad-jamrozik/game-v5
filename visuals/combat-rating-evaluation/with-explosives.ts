import { Canvas, type Drawing } from '../kit/canvas.ts'
import { recordOf, type VisualInput } from '../kit/input.ts'
import { DuelMap, mapKey, tile } from './_map.ts'

const SIZE = 24
/** So many Tiles lie beside each of the two, so that the whole Blast is on the map. */
const ROOM = 4

export default function withExplosives(input: VisualInput): Drawing {
  const radius = Number(recordOf(input, 'frag_grenade').properties['blast_radius'])
  const canvas = new Canvas(1060, 346)
  for (const [x, name, halfWalls] of [
    [20, 'Throw in the open', false],
    [540, 'Throw over half-walls', true],
  ] as const) {
    const map = new DuelMap(canvas, { x, y: 28, size: SIZE, columns: 13 + 2 * ROOM, rows: 2 * ROOM + 1 }, name)
    const [first, second] = [tile(ROOM, ROOM), tile(ROOM + 12, ROOM)]
    map.circle(first, radius)
    map.circle(second, radius)
    if (halfWalls) {
      map.wall('half', 'right', first)
      map.wall('half', 'right', tile(ROOM + 11, ROOM))
    }
    map.agent(first, second)
    map.enemy(second, first)
    map.distance(first, second, '12 Tiles')
  }
  mapKey(canvas, 20, 330, ['half', 'blast'])
  return canvas.finish()
}
