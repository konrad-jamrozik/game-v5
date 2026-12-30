import type { Drawing } from '../kit/canvas.ts'
import { layers } from './_layers.ts'

export default function duringATurn(): Drawing {
  return layers('during')
}
