import { balanceReport } from '../balance-pass/_steps.ts'
import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, end, flowKey, left, right, step, top, type Decider } from '../kit/flow.ts'

const FULL = 1000
const X = 270
const WIDTH = 460
const HEIGHT = 104
/** From the top of a step of the agent to that of the next one. */
const APART = 164
/** Where the texts beside the arrows between the steps begin. */
const BESIDE = 514

export default function combatRatingPass(): Drawing {
  const canvas = new Canvas(FULL, 1842)
  const zone = (y: number, h: number, title: string): void => {
    canvas.area({ x: 0, y, w: FULL, h }, 'lane')
    canvas.text(40, y + 32, title, 'title', { color: 'soft' })
  }
  zone(0, 140, 'The Game designer')
  zone(206, 1078, 'The agent, alone')
  zone(1350, 140, 'The Game designer')
  zone(1556, 140, 'The agent')

  const place = (y: number, by: Decider, title: string, text: readonly string[], who?: string): Rect =>
    step(canvas, { x: X, y, w: WIDTH, h: HEIGHT, by, title, text, ...(who === undefined ? {} : { who }) })
  const ofAgent = (at: number): number => 224 + at * APART

  const approve = place(18, 'designer', '1. Approve', ['Is the formula only judged, or may others', 'be tried?'])
  const check = place(
    ofAgent(0),
    'agent',
    '2. Check the Attributes',
    ['Does more of each Attribute win more often', 'in at least one Rating duel?'],
    'In minutes',
  )
  const fight = place(
    ofAgent(1),
    'agent',
    '3. Fight',
    ['Every Item meets every other one of its kind,', 'and many pairs of Combatants meet.'],
    'In minutes',
  )
  const look = place(ofAgent(2), 'agent', '4. Look', [
    'Who is rated higher and does not win more?',
    'Against whom, and on which ground?',
  ])
  const cause = place(ofAgent(3), 'agent', '5. Find the cause', [
    'Is the formula wrong, or something else',
    'in the game?',
  ])
  const others = place(
    ofAgent(4),
    'agent',
    '6. Try other formulas',
    ['The same fights judge each of them.', 'Nothing new is fought.'],
    'In seconds',
  )
  const confirm = place(ofAgent(5), 'agent', '7. Confirm', ['Does it hold in new Rating duels too?'], 'In minutes')
  const report = balanceReport(canvas, { x: X, y: 1210, w: WIDTH, h: 56 })
  const decide = place(1368, 'designer', '8. Look and decide', [
    'They look at the pairs and watch the fights in the',
    'Combat rating viewer. Which formula is right?',
  ])
  const finish = place(1574, 'agent', '9. Finish', ['The formula goes into the game,', 'and the audit log is written.'])
  const done = end(canvas, { x: 340, y: 1746, w: 320, h: 46 }, 'Combat rating pass done')

  const down = (from: Rect, to: Rect, lines: readonly string[]): void => {
    canvas.arrow([bottom(from), top(to)])
    const middle = (from.y + from.h + to.y) / 2
    canvas.text(BESIDE, middle + (lines.length > 1 ? -5 : 4), lines, 'note', { leading: 21 })
  }
  down(approve, check, ['Approved Balancing request'])
  down(check, fight, ['Each of them matters', 'somewhere'])
  down(fight, look, ['Rating duel run'])
  down(look, cause, ['What is out of order'])
  down(cause, others, ['The formula is wrong,', 'and others may be tried'])
  down(others, confirm, ['The simplest formula', 'that holds'])
  down(confirm, report, ['It does'])
  down(report, decide, ['Everything that is out of order,', 'and the formula that the agent suggests'])
  down(decide, finish, ['Yes: this formula,', 'or that of today'])
  canvas.arrow([bottom(finish), top(done)])

  const way = (x: number, y: number, name: string, lines: readonly string[]): void => {
    canvas.text(x, y, name, 'name')
    canvas.text(x, y + 21, lines, 'note', { leading: 21 })
  }
  canvas.arrow(around(left(check), 212, left(approve, 76)), 'back')
  way(40, 290, 'It helps nowhere', ['a fight is missing in', 'the list, or a rule', 'is wrong'])
  canvas.arrow(around(left(confirm), 212, left(others, 76)), 'back')
  way(40, 1000, 'It does not hold', ['only chance liked', 'this formula'])
  canvas.arrow(around(left(decide), 20, left(approve, 40)), 'back')
  way(40, 1444, 'Not yet', ['another formula,', 'or other fights'])
  canvas.arrow(around(right(cause), 782, right(report)), 'info')
  way(797, 952, 'Something else', ['a price, a Weapon,', 'or a rule is wrong'])

  flowKey(canvas, 16, 1826, ['designer', 'agent', 'back', 'info'])
  return canvas.finish()
}
