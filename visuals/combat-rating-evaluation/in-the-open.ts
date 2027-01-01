import type { Drawing } from '../kit/canvas.ts'
import { threeDistances } from './_map.ts'

export default function inTheOpen(): Drawing {
  return threeDistances(false).finish()
}
