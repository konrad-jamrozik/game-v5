import { Canvas, type Drawing } from '../kit/canvas.ts'
import { legend } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'
import type { ColorName, ShapeStyle } from '../kit/look.ts'

const NAMES = 16
const LEFT = 118
const RIGHT = 1044
const TOP = 116
const ROW = 66
const GAP = 4

/** From strong enough by far to far too weak: how many times as strong the Agents would have to be, at most. */
const STEPS: readonly {
  readonly most: number
  readonly style: ShapeStyle
  readonly ink: ColorName
  readonly text: string
}[] = [
  { most: 0.75, style: 'firstDeep', ink: 'ink', text: 'Up to 0.75 times' },
  { most: 1, style: 'firstBand', ink: 'ink', text: 'Up to 1' },
  { most: 1.6, style: 'secondBand', ink: 'ink', text: 'Up to 1.6' },
  { most: 3, style: 'secondDeep', ink: 'ink', text: 'Up to 3' },
  { most: Number.POSITIVE_INFINITY, style: 'secondFill', ink: 'onAccent', text: 'More than 3' },
]

/** How many times as strong the Agents would have to be, for each operation level and each part of a Campaign. */
export default function howMuchStronger(input: VisualInput): Drawing {
  const { columns, rows } = numbersOf(input)
  const turns = columns.slice(1)
  const width = (RIGHT - LEFT) / turns.length
  const canvas = new Canvas(1060, TOP + rows.length * ROW + 4)
  legend(
    canvas,
    NAMES,
    24,
    STEPS.map(({ style, text }) => ({ mark: 'bar', style, text })),
  )
  canvas.text(NAMES, TOP - 48, 'Faction operation level of the Response Mission site', 'axis')
  canvas.text(RIGHT, TOP - 48, 'Turns in which it came up', 'axis', { anchor: 'end' })
  for (const [index, name] of turns.entries()) {
    canvas.text(LEFT + (index + 0.5) * width, TOP - 14, name, 'smallNote', { anchor: 'middle' })
  }
  for (const [row, [level = '', ...cells]] of rows.entries()) {
    const y = TOP + row * ROW
    canvas.text(NAMES, y + ROW / 2 + 4, level, 'smallStrong')
    for (const [index, cell] of cells.entries()) {
      const rect = { x: LEFT + index * width + GAP / 2, y, w: width - GAP, h: ROW - GAP }
      const middle = rect.x + rect.w / 2
      const [times = '', won = ''] = cell.split(', ')
      if (won === '') {
        canvas.box(rect, 'outline', {
          padding: 4,
          tip: `${level}, ${turns[index] ?? ''}\nFewer than ten Mission sites`,
        })
        canvas.text(middle, y + ROW / 2 + 4, cell, 'smallNote', { anchor: 'middle', silent: true })
        continue
      }
      const ratio = numberIn(times)
      const step = STEPS.find(({ most }) => ratio <= most)
      if (step === undefined) throw new Error(`"${cell}" of its table of numbers is no number.`)
      const { style, ink } = step
      canvas.box(rect, style, {
        padding: 4,
        tip: `${level}, ${turns[index] ?? ''}\nThe Agents would have to be ${times} as strong\n${won}`,
      })
      canvas.text(middle, y + 28, times, 'name', { anchor: 'middle', color: ink, silent: true })
      canvas.text(middle, y + 50, won, 'smallNote', { anchor: 'middle', color: ink, silent: true })
    }
  }
  return canvas.finish()
}
