import type { Drawing } from '../kit/canvas.ts'
import { threeDistances } from './_map.ts'

export default function behindHalfWalls(): Drawing {
  return threeDistances(true).finish()
}
