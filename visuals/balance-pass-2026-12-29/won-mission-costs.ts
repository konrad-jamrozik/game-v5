import { limitChart } from '../balance-report/_limit.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function wonMissionCosts(input: VisualInput): Drawing {
  return limitChart(input, {
    said: [
      { row: 0, share: 70 },
      { row: 1, share: 100 },
    ],
  })
}
