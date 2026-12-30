import { Canvas, type Drawing } from '../kit/canvas.ts'

/** One bar: what it stands for, its minutes, and what became of it. */
interface Bar {
  readonly name: string
  readonly minutes: number
  readonly fate?: 'dropped' | 'kept'
}

const TOTAL = 480
const LEFT = 16
const WIDTH = 1128
const GAP = 6

// Every number is invented: the drawing shows only how such a picture is read.
const KINDS: readonly Bar[] = [
  { name: 'Tactical combats', minutes: 325 },
  { name: 'Campaigns', minutes: 60 },
  { name: 'The agent', minutes: 40 },
  { name: 'Waiting', minutes: 55 },
]
const VARIANTS: readonly Bar[] = [
  { name: 'Variant 1', minutes: 130, fate: 'dropped' },
  { name: 'Variant 2', minutes: 50, fate: 'dropped' },
  { name: 'Variant 3', minutes: 145, fate: 'kept' },
  { name: 'Variant 3', minutes: 60, fate: 'kept' },
]
const SAMPLES: readonly Bar[] = [
  { name: 'Small sample', minutes: 50, fate: 'dropped' },
  { name: 'Full sample', minutes: 80, fate: 'dropped' },
  { name: 'Small sample', minutes: 50, fate: 'dropped' },
  { name: 'Small sample', minutes: 50, fate: 'kept' },
  { name: 'Full sample', minutes: 95, fate: 'kept' },
]

function duration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return [hours > 0 ? `${String(hours)} h` : '', rest > 0 ? `${String(rest)} min` : ''].filter(Boolean).join(' ')
}

export default function timeSpent(): Drawing {
  const canvas = new Canvas(1160, 284)
  let y = 8
  const row = (height: number, bars: readonly Bar[], namesFate = false): void => {
    let x = LEFT
    for (const bar of bars) {
      const width = (bar.minutes / TOTAL) * WIDTH
      const dropped = bar.fate === 'dropped'
      canvas.box({ x, y, w: width - 3, h: height }, dropped ? 'strongFill' : 'raised', { padding: 6 })
      const color = dropped ? { color: 'strongText' as const } : {}
      canvas.text(x + 10, y + 25, bar.name, 'name', color)
      const lines = [duration(bar.minutes), ...(bar.fate === undefined || !namesFate ? [] : [bar.fate])]
      const oneLine = width > 160 ? [lines.join(', ')] : lines
      canvas.text(x + 10, y + 46, oneLine, 'smallBody', { ...color, leading: 19 })
      x += width
    }
    y += height + GAP
  }
  row(58, [{ name: 'The whole Balance pass', minutes: TOTAL }])
  row(58, KINDS)
  row(76, VARIANTS, true)
  row(58, SAMPLES)
  return canvas.finish()
}
