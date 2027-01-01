import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'
import { itemRows } from './_item-rows.ts'

/** How often each Weapon wins against all others in each of the two Combat modes, in the order of the Combat ratings. */
export default function weaponsByCombatMode(input: VisualInput): Drawing {
  return itemRows(input, 'Wins against all other Weapons, of 100 fights')
}
