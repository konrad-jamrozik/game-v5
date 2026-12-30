import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, end, flowKey, left, right, step, top, type Decider } from '../kit/flow.ts'

const X = 270
const WIDTH = 460
const HEIGHT = 110
const DISTANCE = 178

export default function fiveStages(): Drawing {
  const canvas = new Canvas(1000, 1010)
  const stage = (index: number, by: Decider, title: string, who: string, text: readonly string[]): Rect =>
    step(canvas, { x: X, y: 20 + index * DISTANCE, w: WIDTH, h: HEIGHT, by, title, who, text })
  const values = stage(0, 'designer', '1. Set the values', 'The Game designer', [
    'Rough values that they believe in.',
    'Every later stage corrects them.',
  ])
  const estimate = stage(1, 'both', '2. Estimate', 'Both together, in minutes', [
    'Do the Agents grow as fast as the Enemies?',
    'What do the Limit cases allow?',
  ])
  const fight = stage(2, 'agent', '3. Fight', 'The agent, in hours', [
    'What is not worth its price? Do the Combat rating',
    'and the Odds of a Mission foretell the winner?',
  ])
  const campaigns = stage(3, 'agent', '4. Play Campaigns', 'The agent, in minutes to hours', [
    'The Basic Autopilot AI plays many Campaigns.',
    'Why do they miss a Balance target?',
  ])
  const play = stage(4, 'designer', '5. Play it', 'The Game designer', ['Is it fun?', 'No number can tell that.'])
  const balanced = end(canvas, { x: 370, y: 896, w: 260, h: 50 }, 'The game is balanced')

  const down = (from: Rect, to: Rect, lines: readonly string[]): void => {
    canvas.arrow([bottom(from), top(to)])
    const middle = (from.y + from.h + to.y) / 2
    canvas.text(514, middle + (lines.length > 1 ? -5 : 4), lines, 'note', { leading: 21 })
  }
  down(values, estimate, ['the values'])
  down(estimate, fight, ['the teams that a', 'Player could have'])
  down(fight, campaigns, ['a right Combat rating', 'and right odds'])
  down(campaigns, play, ['the Balance targets hold'])
  down(play, balanced, ['it is fun'])

  const loop = (x: number, y: number, name: string, lines: readonly string[], anchor: 'start' | 'end'): void => {
    canvas.text(x, y, name, 'name', { anchor })
    canvas.text(x, y + 21, lines, 'note', { anchor, leading: 21 })
  }
  canvas.arrow(around(right(estimate, 34), 782, right(values, 86)), 'back')
  loop(797, 150, 'Loop 1', ['Agents or money', 'grow too slowly', 'or too fast'], 'start')
  canvas.arrow(around(left(fight), 222, left(values, 86)), 'back')
  loop(208, 236, 'Loop 2', ['a Weapon or an', 'Enemy is too strong', 'or too weak'], 'end')
  canvas.arrow(around(right(campaigns, 84), 964, right(values, 28)), 'back')
  loop(797, 670, 'Loop 3', ['the Campaigns miss', 'a Balance target'], 'start')
  canvas.arrow(around(left(play), 34, left(values, 28)), 'back')
  loop(49, 690, 'Loop 4', ['it meets the Balance', 'targets but feels', 'wrong'], 'start')
  canvas.arrow(around(right(campaigns, 30), 782, right(estimate, 84)), 'info')
  loop(797, 420, 'Correction', ['what a Player', 'really had'], 'start')

  flowKey(canvas, 34, 990, ['designer', 'both', 'agent', 'back', 'info'])
  return canvas.finish()
}
