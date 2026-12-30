import { Canvas, type Drawing, type Point } from '../kit/canvas.ts'
import { block, hop, mark, stepNumber, stripKey } from '../kit/strip.ts'

const LINE = 140
const FIRST = 90
const STEP = 172
const ACTIONS = ['Hire an Agent', 'Assign Agents', 'Purchase an upgrade', 'Assign Agents']
const AUTOSAVE = 922
const ADVANCE = 954

/** Draws one Turn with four Player actions, and how undo or redo goes through it. */
export function turn(direction: 'undo' | 'redo'): Drawing {
  const undo = direction === 'undo'
  const canvas = new Canvas(1060, 356)
  const at = (x: number): Point => ({ x, y: LINE })
  const entries = ACTIONS.map((_action, index) => at(FIRST + (index + 1) * STEP))
  const last = entries.at(-1) ?? at(FIRST)

  canvas.line([at(FIRST), last], undo ? 'go' : 'info')
  canvas.line([last, at(ADVANCE)], 'info')

  mark(canvas, at(FIRST), 'diamond', 'open', { now: !undo })
  if (!undo) canvas.text(FIRST, 70, 'Current world state', 'smallStrong', { anchor: 'middle' })
  canvas.text(FIRST, 91, 'Turn-start state', 'smallStrong', { anchor: 'middle' })
  canvas.text(FIRST, 111, 'no Timeline entry', 'smallNote', { anchor: 'middle' })
  for (const [index, entry] of entries.entries()) {
    const now = undo && entry === last
    mark(canvas, entry, 'circle', undo ? 'open' : 'gone', { now })
    if (now) canvas.text(entry.x, 91, 'Current world state', 'smallStrong', { anchor: 'middle' })
    canvas.text(entry.x, 111, ACTIONS[index] ?? '', 'smallNote', { anchor: 'middle' })
  }
  canvas.text(AUTOSAVE, 28, 'Turn-end Autosave', 'smallStrong', { anchor: 'middle' })
  canvas.text(AUTOSAVE, 49, 'written on Advance turn', 'smallNote', { anchor: 'middle' })
  canvas.line([{ x: AUTOSAVE, y: 58 }, at(AUTOSAVE)], 'leader')
  mark(canvas, at(AUTOSAVE), 'diamond', 'full')
  block(canvas, ADVANCE, LINE, ['Advance', 'turn'])

  // The step numbers count in the direction of the steps.
  const stops = [at(FIRST), ...entries]
  const path = undo ? stops.toReversed() : stops
  const kind = undo ? 'back' : 'go'
  const below = (point: Point, aside: number): Point => ({ x: point.x + (undo ? aside : -aside), y: LINE + 20 })
  for (const [index, from] of path.slice(0, -1).entries()) {
    const to = path[index + 1]
    if (to !== undefined) hop(canvas, below(from, -6), below(to, 6), 62, kind, index + 1)
  }
  const [start, goal] = [path[0], path.at(-1)]
  if (start !== undefined && goal !== undefined) {
    hop(canvas, below(start, 4), below(goal, -4), 150, kind, 'all at once')
  }

  stripKey(canvas, 20, 338, [
    { shape: 'circle', look: undo ? 'open' : 'gone', text: undo ? 'Timeline entry' : 'Undone action' },
  ])
  stepNumber(canvas, { x: 200, y: 333 }, 1, kind)
  canvas.text(222, 338, `to 4: one step of ${direction} after another`, 'smallNote', { silent: true })
  return canvas.finish()
}
