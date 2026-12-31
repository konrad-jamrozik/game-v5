import { Canvas, type Drawing } from '../kit/canvas.ts'

const LEFT = 16
const WIDTH = 1028
const ROW = 56
const GAP = 6

/** Each part of a Balance report: its name, the question that it answers, and the charts in it. */
const PARTS: readonly (readonly [name: string, question: string, charts: string])[] = [
  ['The verdict', 'What came out, in one sentence and three numbers?', ''],
  ['The odds and the Combat rating', 'Was the winner foretold rightly?', 'Odds'],
  ['The Balance targets', 'Which ones hold, and which are missed?', 'Targets'],
  ['Why they are missed', 'Which causes, and how much does each count?', 'Clock, Panic, and Limit'],
  ['Planned: what was tried', 'What did each Variant change?', 'The same, for each Variant'],
  ['What the agent would change', 'What today, what instead, and why?', ''],
  ['The question of this pass', 'What did the Game designer want to know?', 'Items'],
  ['What makes no sense', 'Which values contradict each other?', ''],
  ['Surprises', 'What was unexpected, and what is worth watching?', 'Shots'],
  ['What was run', 'Where did the time and the processor go?', 'Time'],
  ['What was foretold', 'How far can the agent be trusted?', ''],
  ['What to decide next', 'Which questions wait for an answer?', ''],
  ['What the agent decided', 'What did nobody ask the Game designer?', ''],
]

export default function parts(): Drawing {
  const canvas = new Canvas(1060, 34 + PARTS.length * (ROW + GAP) + 6)
  canvas.text(LEFT + 14, 20, 'Part', 'axis')
  canvas.text(LEFT + 330, 20, 'What it answers', 'axis')
  canvas.text(LEFT + 760, 20, 'Charts', 'axis')
  for (const [index, [name, question, charts]] of PARTS.entries()) {
    const y = 34 + index * (ROW + GAP)
    const style = name.startsWith('Planned') ? 'raised' : name === 'What to decide next' ? 'designer' : 'quietBox'
    canvas.box({ x: LEFT, y, w: WIDTH, h: ROW }, style)
    canvas.text(LEFT + 14, y + 35, name, 'name')
    canvas.text(LEFT + 330, y + 34, question, 'smallBody')
    if (charts !== '') canvas.text(LEFT + 760, y + 34, charts, 'smallStrong', { color: 'blue' })
  }
  return canvas.finish()
}
