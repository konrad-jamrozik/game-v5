import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'
import { itemRows } from './_item-rows.ts'

/** How often each Explosive wins against all others in each of the two Combat modes, in the order of the Combat ratings. */
export default function explosivesByCombatMode(input: VisualInput): Drawing {
  return itemRows(input, 'Wins against all other Explosives, of 100 fights')
}
