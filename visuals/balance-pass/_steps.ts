import type { Canvas, Rect } from '../kit/canvas.ts'
import type { Decider } from '../kit/flow.ts'

/** A step of the Balance pass loop, as every drawing of it names it. */
export interface PassStep {
  readonly by: Decider
  readonly title: string
}

export const PROPOSE: PassStep = { by: 'designer', title: '1. Propose' }
export const SET_VALUES: PassStep = { by: 'agent', title: '2. Set the values' }
export const ESTIMATE: PassStep = { by: 'agent', title: '3. Estimate' }
export const CHECK_LIMITS: PassStep = { by: 'agent', title: '4. Check the limits' }
export const FIGHT: PassStep = { by: 'agent', title: '5. Fight' }
export const PLAY_CAMPAIGNS: PassStep = { by: 'agent', title: '6. Play Campaigns' }
export const DECIDE: PassStep = { by: 'designer', title: '7. Play and decide' }
export const FINISH: PassStep = { by: 'agent', title: '8. Finish' }

/** Draws the Balance report, which is no step but what the agent hands to the Game designer. */
export function balanceReport(canvas: Canvas, rect: Rect): Rect {
  canvas.box(rect, 'strongBox', { padding: 8 })
  canvas.text(rect.x + rect.w / 2, rect.y + rect.h / 2 + 8, 'Balance report', 'title', { anchor: 'middle' })
  return rect
}
