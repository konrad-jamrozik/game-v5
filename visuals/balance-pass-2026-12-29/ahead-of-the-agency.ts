import { clockChart } from '../balance-report/_clock.ts'
import type { Drawing } from '../kit/canvas.ts'
import type { VisualInput } from '../kit/input.ts'

export default function aheadOfTheAgency(input: VisualInput): Drawing {
  return clockChart(input, {
    ticks: [50, 100, 200, 400, 800, 1600, 3200, 6400, 12800],
    highest: 15000,
    bands: { 2: 'bottom right', 3: 'top left', 4: 'before' },
    won: { 2: { down: 92, from: 'middle' }, 3: { down: 39, from: 'right end' } },
  })
}
