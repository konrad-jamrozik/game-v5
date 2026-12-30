import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, end, left, right, step, top, type Decider } from '../kit/flow.ts'

const X = 250
const WIDTH = 470

export default function rounds(): Drawing {
  const canvas = new Canvas(1060, 686)
  const stage = (y: number, by: Decider, title: string, who: string, text: readonly string[]): Rect =>
    step(canvas, { x: X, y, w: WIDTH, h: text.length > 1 ? 110 : 88, by, title, who, text })
  const say = stage(20, 'designer', '1. Say what should change', 'the Game designer', [
    'e.g. a new feature, or Designer feedback',
  ])
  const specify = stage(166, 'agent', '2. Change the specifications', 'an LLM', [
    'only when a term, a system, a dependency, an',
    'invariant, or a property of the game data changes',
  ])
  const implement = stage(334, 'agent', '3. Change the Implementation', 'an LLM', ['its code and its tests'])
  const play = stage(480, 'designer', '4. Play and review', 'the Game designer', ['Is it what they want?'])
  const done = end(canvas, { x: X + WIDTH / 2 - 150, y: 616, w: 300, h: 50 }, 'The game is as they want it')

  canvas.arrow([bottom(say), top(specify)])
  canvas.arrow([bottom(specify), top(implement)])
  canvas.arrow([bottom(implement), top(play)])
  canvas.arrow([bottom(play), top(done)])
  canvas.arrow(around(left(say), 206, left(implement)))
  canvas.text(192, 208, ['every other change', 'skips step 2'], 'note', { anchor: 'end', leading: 22 })
  canvas.arrow(around(right(play), 1036, right(say)), 'back')
  canvas.text(1020, 512, 'Designer feedback', 'name', { anchor: 'end' })

  const holds = (y: number, name: string, lines: readonly string[]): void => {
    canvas.text(744, y, name, 'name')
    canvas.text(744, y + 24, lines, 'note', { leading: 22 })
  }
  holds(192, 'What the specifications hold', ['what a term means, why a', 'system exists, and what it', 'depends on'])
  holds(362, 'What the code holds', ['how exactly a rule works'])
  return canvas.finish()
}
