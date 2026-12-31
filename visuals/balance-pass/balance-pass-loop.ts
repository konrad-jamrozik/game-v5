import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, end, flowKey, left, right, step, top } from '../kit/flow.ts'
import {
  balanceReport,
  CHECK_LIMITS,
  DECIDE,
  ESTIMATE,
  FIGHT,
  FINISH,
  PLAY_CAMPAIGNS,
  PROPOSE,
  SET_VALUES,
  type PassStep,
} from './_steps.ts'

const FULL = 1000
const X = 270
const WIDTH = 460
const HEIGHT = 104
/** Where the texts beside the arrows between the steps begin. */
const BESIDE = 514

export default function balancePassLoop(): Drawing {
  const canvas = new Canvas(FULL, 1712)
  const zone = (y: number, h: number, title: string): void => {
    canvas.area({ x: 0, y, w: FULL, h }, 'lane')
    canvas.text(40, y + 32, title, 'title', { color: 'soft' })
  }
  zone(0, 140, 'The Game designer')
  zone(206, 914, 'The agent, alone')
  zone(1186, 170, 'The Game designer')
  zone(1430, 140, 'The agent')

  const place = (y: number, { by, title }: PassStep, text: readonly string[], who?: string): Rect =>
    step(canvas, { x: X, y, w: WIDTH, h: HEIGHT, by, title, text, ...(who === undefined ? {} : { who }) })
  const propose = place(18, PROPOSE, [
    'They look at the last Balance report, try values,',
    'and approve what the agent may change and play.',
  ])
  const values = place(
    224,
    SET_VALUES,
    ['Of the next Variant, within the approved levels.', 'The game itself stays as it is.'],
    'In minutes',
  )
  const estimate = place(
    388,
    ESTIMATE,
    ['Do the Agents grow as fast as the Enemies?', 'It is worked out, and nothing is played.'],
    'In seconds',
  )
  const limits = place(
    552,
    CHECK_LIMITS,
    ['Could a Player who wins e.g. 70% of the Missions', 'win the Campaign at all?'],
    'In minutes',
  )
  const fight = place(
    716,
    FIGHT,
    ['What is not worth its price? Do the Combat rating', 'and the Odds of a Mission foretell the winner?'],
    'In hours',
  )
  const campaigns = place(
    880,
    PLAY_CAMPAIGNS,
    ['The Basic Autopilot AI plays many Campaigns.', 'Why do they miss a Balance target?'],
    'In minutes to hours',
  )
  const report = balanceReport(canvas, { x: X, y: 1046, w: WIDTH, h: 56 })
  const decide = place(1204, DECIDE, [
    'Is it fun? No number can tell that. Which Variant,',
    'Combat setups, and changes of the AIs are right?',
  ])
  const finish = place(
    1448,
    FINISH,
    ['Everything that was approved goes into the game,', 'and the audit log is written.'],
    'In minutes',
  )
  const done = end(canvas, { x: 370, y: 1616, w: 260, h: 46 }, 'Balance pass done')

  const down = (from: Rect, to: Rect, lines: readonly string[]): void => {
    canvas.arrow([bottom(from), top(to)])
    const middle = (from.y + from.h + to.y) / 2
    canvas.text(BESIDE, middle + (lines.length > 1 ? -5 : 4), lines, 'note', { leading: 21 })
  }
  down(propose, values, ['Approved Balancing request: Variants,', 'Combat setups, Permission levels, and time'])
  down(values, estimate, ['Updated values'])
  down(estimate, limits, ['What a Player has', 'by each Turn'])
  down(limits, fight, ['Updated Combat setups', 'to fight'])
  down(fight, campaigns, ['Updated Combat rating formula,', 'Odds and Aftermath models'])
  down(campaigns, report, ['Campaign results: every Balance', 'target holds, or the time is over'])
  down(report, decide, [
    'Results of each Variant, and suggested updates',
    'of values, Combat setups, formulas, and AIs',
  ])
  canvas.arrow([bottom(decide), top(finish)])
  canvas.text(BESIDE, 1376, 'Yes, the loop ends', 'name')
  canvas.text(BESIDE, 1399, 'Final decision: the chosen Variant and updates', 'note')
  down(finish, done, ['Updated game, and the audit log'])

  const loop = (x: number, y: number, name: string, lines: readonly string[], anchor: 'start' | 'end'): void => {
    canvas.text(x, y, name, 'name', { anchor })
    canvas.text(x, y + 21, lines, 'note', { anchor, leading: 21 })
  }
  canvas.arrow(around(right(estimate, 34), 782, right(values, 80)), 'back')
  loop(797, 336, 'Loop 1', ['Agents or money', 'grow too slowly', 'or too fast'], 'start')
  canvas.arrow(around(left(limits), 222, left(values, 66)), 'back')
  loop(208, 420, 'Loop 2', ['too few or too', 'many Campaigns', 'can be won'], 'end')
  canvas.arrow(around(left(fight), 44, left(values, 36)), 'back')
  loop(58, 650, 'Loop 3', ['a Weapon or an', 'Enemy is too strong', 'or too weak'], 'start')
  canvas.arrow(around(right(campaigns, 78), 972, right(values, 28)), 'back')
  loop(797, 984, 'Loop 4', ['the Campaigns miss', 'a Balance target'], 'start')
  for (const corrected of [estimate, limits]) {
    canvas.arrow(around(right(campaigns, 30), 782, right(corrected, 80)), 'info')
  }
  loop(797, 710, 'Correction', ['what a Player', 'really had, and', 'the Usual losses'], 'start')
  canvas.arrow(around(left(decide), 20, left(propose, 70)), 'back')
  loop(40, 1280, 'Loop 5', ['Not yet: updated', 'Variants, Combat', 'setups, or AIs'], 'start')

  flowKey(canvas, 16, 1696, ['designer', 'agent', 'back', 'info'])
  return canvas.finish()
}
