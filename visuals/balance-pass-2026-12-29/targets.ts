import { targetsChart } from '../balance-report/_targets.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function targets(input: VisualInput): Drawing {
  return targetsChart(input, { other: { mark: 'dot', style: 'goMark', text: 'Without any losses' } })
}
