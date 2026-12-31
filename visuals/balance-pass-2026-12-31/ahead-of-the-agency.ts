import { clockChart } from '../balance-report/_clock.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function aheadOfTheAgency(input: VisualInput): Drawing {
  return clockChart(input, {
    ticks: [125, 250, 500, 1000, 2000, 4000, 8000, 16000],
    highest: 24000,
    bands: { 2: 'bottom right', 3: 'bottom left', 4: 'before' },
    won: { 2: { down: 136, from: 'line' }, 3: { down: 27, from: 'dot' } },
    before: { column: 'Deployable Agents before', name: 'The same before' },
  })
}
