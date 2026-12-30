import { Canvas, type Drawing, type Point, type Rect } from '../kit/canvas.ts'
import { block, mark, stripKey, track } from '../kit/strip.ts'

const LINE = 78
const LEFT = 214
/** The width of one Turn with its Advance turn, and the distance between two marks of a Turn. */
const TURN = 276
const STEP = 50
const ROWS = [
  { name: 'The History', detail: 'reduced', y: 134, h: 74 },
  { name: 'The Turn report', detail: 'in full', y: 220, h: 66 },
  { name: 'The Current world state', detail: 'in full', y: 298, h: 66 },
] as const

/** Draws what can be looked up of one Campaign: in the middle of Turn 8, or after the Advance turn that ends it. */
export function layers(moment: 'during' | 'after'): Drawing {
  const after = moment === 'after'
  const canvas = new Canvas(1080, 420)
  const first = after ? 7 : 6
  const x = (turn: number, step: number): number => LEFT + 22 + turn * TURN + step * STEP
  const at = (turn: number, step: number): Point => ({ x: x(turn, step), y: LINE })
  const advance = (turn: number, style: 'box' | 'apart' = 'box'): Rect =>
    block(canvas, x(turn, 3) + 20, LINE, ['Advance', 'turn'], style)

  // The line of time.
  const ended = [advance(0), advance(1)]
  const now = after ? at(2, 0) : at(2, 2)
  track(canvas, at(0, 0), now.x, ended)
  if (after) canvas.line([now, { x: 1060, y: LINE }], 'info')
  else track(canvas, now, x(2, 3) + 20, [advance(2, 'apart')], 'info')
  for (const turn of [0, 1, 2]) {
    const isLast = turn === 2
    canvas.text(x(turn, 0) - 11, 34, `Turn ${String(first + turn)}`, 'name')
    mark(canvas, at(turn, 0), 'diamond', 'open', { now: isLast && after })
    if (isLast && after) continue
    mark(canvas, at(turn, 1), 'circle', 'open')
    mark(canvas, at(turn, 2), 'circle', 'open', { now: isLast })
    if (!isLast) mark(canvas, at(turn, 3), 'diamond', 'full')
  }

  // What can be looked up.
  for (const { name, detail, y, h } of ROWS) {
    canvas.line(
      [
        { x: 20, y: y - 6 },
        { x: 1060, y: y - 6 },
      ],
      'grid',
      { free: true },
    )
    canvas.text(20, y + h / 2 - 3, name, 'name')
    canvas.text(20, y + h / 2 + 18, detail, 'smallNote')
  }
  const part = (row: 0 | 1 | 2, from: number, to: number, look: 'full' | 'reduced' | 'open' | 'before'): Rect => {
    const { y, h } = ROWS[row]
    const style = { full: 'strongFill', reduced: 'partlyFill', open: 'partlyOpen', before: 'apart' } as const
    return canvas.box({ x: from, y: y + 4, w: to - from, h: h - 14 }, style[look], { padding: 6 })
  }
  const label = (box: Rect, lines: readonly string[], color: 'partlyText' | 'soft'): void => {
    const y = box.y + box.h / 2 + (lines.length > 1 ? -4 : 6)
    canvas.text(box.x + box.w / 2, y, lines, 'smallStrong', { anchor: 'middle', color, leading: 20 })
  }
  const beside = (box: Rect, lines: readonly string[]): void => {
    canvas.text(box.x + box.w + 12, box.y + box.h / 2 + (lines.length > 1 ? -4 : 6), lines, 'smallNote', {
      leading: 20,
    })
  }
  for (const turn of [0, 1] as const) {
    const entry = part(0, x(turn, 0) - 12, x(turn, 3) + 104, 'reduced')
    label(entry, [`History entry of Turn ${String(first + turn)}`], 'partlyText')
  }
  const open = part(0, x(2, 0) - 12, after ? x(2, 0) + 12 : x(2, 2) + 22, 'open')
  if (after) beside(open, ['Open History entry,', 'no Player action yet'])
  else label(open, ['Open', 'History entry'], 'partlyText')

  const report = part(1, x(1, 3) + 20, x(1, 3) + 104, 'full')
  beside(report, ['what this Advance turn did'])
  const state = part(2, now.x - 22, now.x + 22, 'full')
  beside(state, after ? ['the Turn-start state', 'of Turn 9'] : ['Turn 8 as it', 'stands now'])
  if (after) {
    for (const [row, from, to] of [
      [1, x(0, 3) + 20, report],
      [2, x(1, 2) - 34, state],
    ] as const) {
      const before = part(row, from, from + 84, 'before')
      label(before, ['before'], 'soft')
      const y = before.y + before.h / 2
      canvas.arrow([
        { x: before.x + before.w, y },
        { x: to.x, y },
      ])
    }
  }

  stripKey(canvas, 20, 402, [
    { shape: 'diamond', look: 'open', text: 'Turn-start state' },
    { shape: 'circle', look: 'open', text: 'World state after a Player action' },
    { shape: 'diamond', look: 'full', text: 'Turn-end state' },
    { shape: 'circle', look: 'open', text: 'Current world state', now: true },
  ])
  return canvas.finish()
}
