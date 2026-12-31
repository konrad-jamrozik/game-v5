import { timeChart } from '../balance-report/_time.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function timeByStep(input: VisualInput): Drawing {
  return timeChart(input, { from: 12, to: 21, day: '2026-12-29', words: 19 })
}
