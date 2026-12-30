import { Canvas, measure, wrap, type Drawing } from '../kit/canvas.ts'
import { linear, steps } from '../kit/chart.ts'
import { numbersOf, type VisualInput } from '../kit/input.ts'

const LEFT = 16
const WIDTH = 1028
const FIRST_HOUR = 12
const LAST_HOUR = 21
const GAP = 3
const WORK = { y: 34, h: 84 }
const RUNS = { y: 164, h: 52 }
const BOTTOM = 228

/** The minutes since midnight of a time such as "13:45". */
function minutesOf(time: string | undefined): number {
  const [hours, minutes] = (time ?? '').split(':').map(Number)
  if (hours === undefined || minutes === undefined) throw new Error(`"${time ?? ''}" is no time.`)
  return hours * 60 + minutes
}

function rangeOf(when: string): { readonly from: number; readonly to: number } {
  const [from, to] = when.split(' to ')
  return { from: minutesOf(from), to: minutesOf(to) }
}

export default function timeByStep(input: VisualInput): Drawing {
  const canvas = new Canvas(1060, 288)
  const x = linear(FIRST_HOUR * 60, LAST_HOUR * 60, LEFT, LEFT + WIDTH)
  for (const hour of steps(FIRST_HOUR, LAST_HOUR, 1)) {
    const at = x(hour * 60)
    const line = [
      { x: at, y: WORK.y },
      { x: at, y: BOTTOM },
    ]
    canvas.line(line, 'grid', { free: true })
    const anchor = hour === FIRST_HOUR ? 'start' : hour === LAST_HOUR ? 'end' : 'middle'
    canvas.text(at, BOTTOM + 20, `${String(hour)}:00`, 'tick', { anchor, silent: true })
  }
  canvas.text(LEFT + WIDTH, BOTTOM + 46, 'Time of day on 2026-12-29, Pacific time', 'axis', { anchor: 'end' })
  canvas.text(LEFT, WORK.y - 12, 'What the agent worked on', 'name')
  canvas.text(LEFT, RUNS.y - 12, 'What the computer fought and played', 'name', { halo: true })
  for (const [step = '', when = '', what = ''] of numbersOf(input, 0).rows) {
    const { from, to } = rangeOf(when)
    const w = x(to) - x(from) - GAP
    canvas.box({ x: x(from), ...WORK, w }, 'raised', {
      padding: 4,
      tip: `${step.includes('–') || step.includes(',') ? 'Steps' : 'Step'} ${step}: ${what}\n${when}`,
    })
    if (measure(step, 'name') + 16 > w) continue
    canvas.text(x(from) + 8, WORK.y + 23, step, 'name', { silent: true })
    const lines = wrap(what, 'smallNote', w - 16)
    if (lines.length <= 3 && lines.every((line) => measure(line, 'smallNote') <= w - 16)) {
      canvas.text(x(from) + 8, WORK.y + 42, lines, 'smallNote', { leading: 17 })
    }
  }
  for (const [what = '', when = '', time = ''] of numbersOf(input, 1).rows) {
    const { from, to } = rangeOf(when)
    const w = x(to) - x(from) - GAP
    canvas.box({ x: x(from), ...RUNS, w }, 'firstFill', { padding: 4, tip: `${what}\n${when}, ${time}` })
    const lines = wrap(what.replace(/ of the .*$/, ''), 'smallStrong', w - 16)
    if (lines.length <= 2 && lines.every((line) => measure(line, 'smallStrong') <= w - 16)) {
      const first = RUNS.y + (lines.length === 1 ? 32 : 23)
      canvas.text(x(from) + 8, first, lines, 'smallStrong', { color: 'onBlue' })
    }
  }
  return canvas.finish()
}
