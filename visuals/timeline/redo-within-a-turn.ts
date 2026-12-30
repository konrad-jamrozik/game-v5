import type { Drawing } from '../kit/canvas.ts'
import { turn } from './_turn.ts'

export default function redoWithinATurn(): Drawing {
  return turn('redo')
}
