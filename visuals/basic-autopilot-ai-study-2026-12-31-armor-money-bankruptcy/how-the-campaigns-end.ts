import { Canvas, measure, type Drawing } from '../kit/canvas.ts'
import { legend, linear, rowsPlot, steps } from '../kit/chart.ts'
import { numberIn, numbersOf, type VisualInput } from '../kit/input.ts'
import type { ColorName, ShapeStyle } from '../kit/look.ts'

const NAMES = 306
const LEFT = 324
const WIDTH = 700
const TOP = 52
const ROW = 36
const BAR = 24
const HEADING = 36
/** The free space between two parts of a bar. */
const GAP = 2

interface Ending {
  readonly name: string
  readonly style: ShapeStyle
  /** The colour of a text that stands on it. */
  readonly ink: ColorName
}

/** How a Campaign can end, in the order of the parts of a bar and of the columns of the table. */
const ENDINGS: readonly Ending[] = [
  { name: 'Won', style: 'firstFill', ink: 'onBlue' },
  { name: 'Not over at Turn 400', style: 'quietBox', ink: 'ink' },
  { name: 'Lost by Panic', style: 'secondFill', ink: 'onAccent' },
  { name: 'Lost by an operation of level 5', style: 'thirdFill', ink: 'ground' },
  { name: 'Lost by money below zero', style: 'careFill', ink: 'ground' },
]

export default function howTheCampaignsEnd(input: VisualInput): Drawing {
  const { rows } = numbersOf(input)
  const groups = [...new Set(rows.map(([group = '']) => group))]
  const height = rows.length * ROW + groups.length * HEADING
  const canvas = new Canvas(1060, TOP + height + 62)
  const x = linear(0, 100, LEFT, LEFT + WIDTH)
  legend(
    canvas,
    16,
    24,
    ENDINGS.map(({ name, style }) => ({ mark: 'bar', style, text: name })),
  )
  rowsPlot(
    canvas,
    { x: LEFT, y: TOP, w: WIDTH, h: height },
    { scale: x, ticks: steps(0, 100, 20), title: 'Share of the Campaigns', format: (value) => `${String(value)}%` },
  )
  let y = TOP
  for (const group of groups) {
    canvas.text(16, y + 25, group, 'name', { color: 'soft', halo: true })
    y += HEADING
    for (const [rowGroup, name = '', campaigns = '', ...cells] of rows) {
      if (rowGroup !== group) continue
      canvas.text(NAMES, y + ROW / 2 + 6, name, 'smallBody', { anchor: 'end' })
      let before = 0
      for (const [index, ending] of ENDINGS.entries()) {
        const cell = cells[index] ?? ''
        const count = numberIn(cell)
        if (count === 0) continue
        const share = (100 * count) / numberIn(campaigns)
        const part = {
          x: x(before),
          y: y + (ROW - BAR) / 2,
          w: Math.max(2, x(before + share) - x(before) - GAP),
          h: BAR,
        }
        canvas.box(part, ending.style, {
          padding: 1,
          radius: 2,
          tip: `${name}\n${ending.name}: ${cell} of ${campaigns}`,
        })
        const said = `${share.toFixed(0)}%`
        if (measure(said, 'smallStrong') + 14 < part.w) {
          canvas.text(part.x + 7, y + ROW / 2 + 6, said, 'smallStrong', { color: ending.ink, silent: true })
        }
        before += share
      }
      y += ROW
    }
  }
  return canvas.finish()
}
