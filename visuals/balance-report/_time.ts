import { Canvas, measure, wrap, type Drawing } from '../kit/canvas.ts'
import { linear, steps } from '../kit/chart.ts'
import { column, numbersOf, type VisualInput } from '../kit/input.ts'
import type { ColorName, ShapeStyle } from '../kit/look.ts'

const LEFT = 16
const WIDTH = 1028
const GAP = 3
const WORK = { y: 34, h: 84 }
const RUNS = { y: 164, h: 52 }
const THREADS = { y: 264, h: 96 }
const BOTTOM = 372
/** All threads of the computer, and how many of them a command may ask for. */
const HAS = 32
const ALLOWED = 30

export interface TimeLook {
  /** The hours of the day at which the chart begins and ends, e.g. 4.75 for a quarter to five. */
  readonly from: number
  readonly to: number
  readonly day: string
  /** The hour of the day beside which the words of the lowest row stand. */
  readonly words: number
  /** The text in the column "What became of it" of a run for something that was dropped. */
  readonly dropped?: string
}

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

/** What the agent worked on, what the computer fought and played beside it, and how much of the processor that took. */
export function timeChart(input: VisualInput, look: TimeLook): Drawing {
  const canvas = new Canvas(1060, 432)
  const x = linear(look.from * 60, look.to * 60, LEFT, LEFT + WIDTH)
  for (const hour of steps(Math.ceil(look.from), Math.floor(look.to), 1)) {
    const at = x(hour * 60)
    const line = [
      { x: at, y: WORK.y },
      { x: at, y: BOTTOM },
    ]
    canvas.line(line, 'grid', { free: true })
    const anchor = hour === look.from ? 'start' : hour === look.to ? 'end' : 'middle'
    canvas.text(at, BOTTOM + 20, `${String(hour)}:00`, 'tick', { anchor, silent: true })
  }
  canvas.text(LEFT + WIDTH, BOTTOM + 46, `Time of day on ${look.day}, Pacific time`, 'axis', { anchor: 'end' })
  canvas.text(LEFT, WORK.y - 12, 'What the agent worked on', 'name')
  canvas.text(LEFT, RUNS.y - 12, 'What the computer fought and played', 'name', { halo: true })
  for (const [step = '', when = '', what = ''] of numbersOf(input, 0).rows) {
    const { from, to } = rangeOf(when)
    const w = x(to) - x(from) - GAP
    const numbered = `${step.includes('–') || step.includes(',') ? 'Steps' : 'Step'} ${step}`
    canvas.box({ x: x(from), ...WORK, w }, 'raised', {
      padding: 4,
      tip: `${/\d/.test(step) ? numbered : step}: ${what}\n${when}`,
    })
    if (measure(step, 'name') + 16 > w) continue
    canvas.text(x(from) + 8, WORK.y + 23, step, 'name', { silent: true })
    const lines = wrap(what, 'smallNote', w - 16)
    if (lines.length <= 3 && lines.every((line) => measure(line, 'smallNote') <= w - 16)) {
      canvas.text(x(from) + 8, WORK.y + 42, lines, 'smallNote', { leading: 17 })
    }
  }
  const runs = numbersOf(input, 1)
  const [names, times, lengths, wishes, jobs] = [
    'What the computer did',
    'When',
    'Time',
    'Threads asked for',
    'Threads with a job',
  ].map((heading) => column(runs, heading))
  const marks = runs.columns.includes('Nr') ? column(runs, 'Nr') : undefined
  const fates = look.dropped === undefined ? undefined : column(runs, 'What became of it')
  const played = runs.rows.map((_row, index) => {
    const { from, to } = rangeOf(times?.[index] ?? '')
    const dropped = fates !== undefined && fates[index] === look.dropped
    const style: ShapeStyle = dropped ? 'careFill' : 'firstFill'
    const ink: ColorName = dropped ? 'ground' : 'onBlue'
    return {
      what: names?.[index] ?? '',
      when: times?.[index] ?? '',
      time: lengths?.[index] ?? '',
      asked: wishes?.[index] ?? '',
      busy: jobs?.[index] ?? '',
      mark: marks?.[index],
      style,
      ink,
      left: x(from),
      w: marks === undefined ? x(to) - x(from) - GAP : Math.max(x(to) - x(from) - GAP, 3),
    }
  })
  for (const { what, when, time, mark, style, ink, left, w } of played) {
    canvas.box({ x: left, ...RUNS, w }, style, {
      padding: mark === undefined ? 4 : 1,
      tip: `${what}\n${when}, ${time}`,
    })
    if (mark !== undefined) {
      if (measure(mark, 'smallStrong') + 4 > w) continue
      canvas.text(left + w / 2, RUNS.y + 32, mark, 'smallStrong', { anchor: 'middle', color: ink, silent: true })
      continue
    }
    const lines = wrap(what.replace(/ of the .*$/, ''), 'smallStrong', w - 16)
    if (lines.length <= 2 && lines.every((line) => measure(line, 'smallStrong') <= w - 16)) {
      const first = RUNS.y + (lines.length === 1 ? 32 : 23)
      canvas.text(left + 8, first, lines, 'smallStrong', { color: ink })
    }
  }
  const up = linear(0, HAS, THREADS.y + THREADS.h, THREADS.y)
  canvas.text(LEFT, THREADS.y - 12, 'Threads of the processor', 'name', { halo: true })
  canvas.line(
    [LEFT, LEFT + WIDTH].map((at) => ({ x: at, y: up(0) })),
    'base',
    { free: true },
  )
  canvas.line(
    [LEFT, LEFT + WIDTH].map((at) => ({ x: at, y: up(ALLOWED) })),
    'ideal',
  )
  for (const { what, when, asked, busy, style, ink, left, w } of played) {
    const tip = `${what}\n${when}\nAsked for: ${asked}\nWith a job: ${busy}`
    const high = Number.isNaN(Number(asked)) ? 12 : Number(asked)
    canvas.box({ x: left, y: up(high), w, h: up(0) - up(high) }, 'box', { padding: 2, tip })
    if (Number.isNaN(Number(busy))) {
      if (w > 20) canvas.text(left + w / 2, up(4), '?', 'smallStrong', { anchor: 'middle', silent: true })
      continue
    }
    canvas.box({ x: left, y: up(Number(busy)), w, h: up(0) - up(Number(busy)) }, style, { padding: 2, tip })
    if (w > 60) canvas.text(left + 8, up(4), `${busy} of ${asked}`, 'smallStrong', { color: ink, silent: true })
  }
  const side = x(look.words * 60) + 12
  canvas.text(side, up(ALLOWED) + 20, `Available: ${String(ALLOWED)} of ${String(HAS)}`, 'smallNote', { halo: true })
  canvas.text(side, up(10), 'Frame: asked for', 'smallNote', { halo: true })
  canvas.text(side, up(3), look.dropped === undefined ? 'Blue: with a job' : 'Filled: with a job', 'smallNote', {
    halo: true,
  })
  return canvas.finish()
}
