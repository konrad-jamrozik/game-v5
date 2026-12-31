import { timeChart } from '../balance-report/_time.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function timeByStep(input: VisualInput): Drawing {
  return timeChart(input, { from: 4.75, to: 9.25, day: '2026-12-31', words: 7.7, dropped: 'Dropped' })
}
