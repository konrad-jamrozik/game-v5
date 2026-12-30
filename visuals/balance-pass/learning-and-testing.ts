import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, end, flowKey, left, right, step, top, type Decider } from '../kit/flow.ts'

const MIDDLE = 606
const LINE = 76
const TWO_LINES = 98

export default function learningAndTesting(): Drawing {
  const canvas = new Canvas(1060, 1000)
  const box = (x: number, y: number, w: number, by: Decider, title: string, text: readonly string[]): Rect =>
    step(canvas, { x, y, w, h: text.length > 1 ? TWO_LINES : LINE, by, title, text })
  const above = (y: number, by: Decider, title: string, text: readonly string[]): Rect =>
    box(MIDDLE - 210, y, 420, by, title, text)
  const have = above(16, 'both', 'What a Player could have', ['by each Turn, from the estimate'])
  const choose = above(144, 'both', 'Choose teams and Mission sites', [
    'different on purpose, and only those',
    'whose fight is open',
  ])
  const fight = above(294, 'agent', 'Fight them all', ['each team one Tactical combat'])
  const learn = box(236, 436, 320, 'agent', 'Learn', ['from most of them'])
  const test = box(656, 436, 320, 'agent', 'Test', ['with the others'])
  const matchUps = box(44, 578, 160, 'agent', 'Match-ups', ['for the Combat', 'rating'])
  const adjust = box(236, 578, 320, 'agent', 'Adjust the numbers', [
    'of the Odds model, the Aftermath',
    'model, and the Combat rating',
  ])
  const compare = box(656, 578, 320, 'agent', 'Compare', ['what they foretell with', 'the Actual win rate'])
  const real = above(746, 'agent', 'Test once more', ['with Combats of real Campaigns'])
  const done = end(canvas, { x: MIDDLE - 125, y: 890, w: 250, h: 50 }, 'The numbers are right')

  canvas.arrow([bottom(have), top(choose)])
  canvas.arrow([bottom(choose), top(fight)])
  const branch = 403
  canvas.arrow([bottom(fight), { x: MIDDLE, y: branch }, { x: 396, y: branch }, top(learn)])
  canvas.arrow([bottom(fight), { x: MIDDLE, y: branch }, { x: 816, y: branch }, top(test)])
  canvas.arrow([bottom(learn), top(adjust)])
  canvas.arrow([bottom(test), top(compare)])
  canvas.arrow([right(matchUps), left(adjust)])
  canvas.arrow([right(adjust, 34), left(compare, 34)])
  canvas.arrow([left(compare, 66), right(adjust, 66)], 'back')
  canvas.text(MIDDLE, 667, 'too far off', 'note', { anchor: 'middle' })
  canvas.arrow([bottom(compare, 80), top(real, 340)])
  canvas.text(750, 717, 'close enough', 'note')
  canvas.arrow([bottom(real), top(done)])
  canvas.text(MIDDLE + 14, 861, 'close enough', 'note')
  canvas.arrow(around(left(real), 20, left(learn)), 'back')
  canvas.text(35, 814, 'Too far off', 'name')
  canvas.text(35, 835, ['half of them join those', 'to learn from'], 'note', { leading: 21 })
  canvas.arrow(around(right(real), 1032, right(test)), 'back')
  canvas.text(1017, 814, ['the other half', 'becomes the test'], 'note', { leading: 21, anchor: 'end' })

  flowKey(canvas, 20, 980, ['both', 'agent', 'back'])
  return canvas.finish()
}
