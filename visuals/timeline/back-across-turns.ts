import type { Drawing } from '../kit/canvas.ts'
import { campaign } from './_campaign.ts'

export default function backAcrossTurns(): Drawing {
  return campaign('back')
}
