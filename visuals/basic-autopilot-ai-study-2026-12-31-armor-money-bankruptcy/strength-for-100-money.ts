import { Canvas, type Drawing } from '../kit/canvas.ts'
import { legend, linear, rowsPlot, type Series } from '../kit/chart.ts'
import { column, numberIn, numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 290
const AREA = { x: 304, y: 52, w: 660 }
const ROW = 34
const BAR = 20
const HIGHEST = 1.6

/** The colour of each kind of purchase, in the order of the legend. */
const KINDS: Readonly<Record<string, { readonly series: Series; readonly text: string }>> = {
  'Weapon or Upgrade': { series: 'first', text: 'Weapon or Upgrade' },
  Armor: { series: 'second', text: 'Armor' },
}
const LOCKED = 'Not unlocked at Turn 100'

/** How much stronger 100 money makes the Strike team, for each thing that it can be spent on. */
export default function strengthFor100Money(input: VisualInput): Drawing {
  const numbers = numbersOf(input)
  const { rows } = numbers
  const [values = [], kinds = [], unlocked = []] = ['Stronger for 100 money', 'Kind', 'Unlocked at Turn 100'].map(
    (heading) => column(numbers, heading),
  )
  const height = rows.length * ROW
  const canvas = new Canvas(1060, AREA.y + height + 60)
  legend(canvas, 16, 24, [
    ...Object.values(KINDS).map(({ series, text }) => ({ mark: 'bar', style: `${series}Fill`, text }) as const),
    { mark: 'bar', style: 'thirdFill', text: LOCKED },
  ])
  const x = linear(0, HIGHEST, AREA.x, AREA.x + AREA.w)
  rowsPlot(
    canvas,
    { ...AREA, h: height },
    {
      scale: x,
      ticks: [0, 0.4, 0.8, 1.2, 1.6],
      title: 'How much stronger the Strike team gets for 100 money',
      format: (value) => `${String(value)}%`,
    },
  )
  for (const [index, [name = '', ...cells]] of rows.entries()) {
    const y = AREA.y + index * ROW + (ROW - BAR) / 2
    const cell = values[index] ?? ''
    const kind = kinds[index] ?? ''
    const series: Series = unlocked[index]?.startsWith('0 of') === true ? 'third' : (KINDS[kind]?.series ?? 'third')
    canvas.text(NAMES, y + BAR / 2 + 6, name, 'smallBody', { anchor: 'end' })
    const w = x(numberIn(cell)) - x(0)
    canvas.box({ x: x(0), y, w, h: BAR }, `${series}Fill`, {
      padding: 0,
      radius: 2,
      tip: `${name}: ${cell} for 100 money\nPrice: ${cells[2] ?? ''} money\nUnlocked at Turn 100: ${unlocked[index] ?? ''}`,
    })
    canvas.text(x(0) + w + 10, y + BAR / 2 + 6, cell, 'value', { silent: true, halo: true })
  }
  return canvas.finish()
}
