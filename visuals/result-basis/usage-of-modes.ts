import {
  balanceReport,
  CHECK_LIMITS,
  DECIDE,
  ESTIMATE,
  FIGHT,
  PLAY_CAMPAIGNS,
  PROPOSE,
  SET_VALUES,
  type PassStep,
} from '../balance-pass/_steps.ts'
import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { around, bottom, left, step, top } from '../kit/flow.ts'

/** What is made in a step, with its Campaign mode and with its Combat mode in as many lines as it needs. */
type Made = readonly [what: string, campaignMode: string, combatMode: readonly string[]]

const NONE = '–'
const SINGLE_COMBATS = '– (single Combats)'
const SIMULTANEOUS = ['Tactical – Simultaneous']

const ROWS: readonly (readonly [step: PassStep, who: string, made: readonly Made[]])[] = [
  [PROPOSE, 'The Game designer', [['The estimate, on the Values screen', 'Campaign estimator', ['Averages']]]],
  [SET_VALUES, 'The agent, in minutes', [['Nothing is played', NONE, [NONE]]]],
  [ESTIMATE, 'The agent, in seconds', [['The estimate', 'Campaign estimator', ['Averages']]]],
  [
    CHECK_LIMITS,
    'The agent, in minutes',
    [
      [
        'Limit cases, whole Campaigns',
        'Autopilot run',
        ['Assumed odds, with No aftermath', 'or with a Modeled aftermath'],
      ],
    ],
  ],
  [
    FIGHT,
    'The agent, in hours',
    [
      ['Rating duels', SINGLE_COMBATS, ['Tactical – Simultaneous,', 'half of them Turn-based']],
      ['Odds sample', SINGLE_COMBATS, SIMULTANEOUS],
      ['Limit cases, one side always hits', SINGLE_COMBATS, SIMULTANEOUS],
    ],
  ],
  [
    PLAY_CAMPAIGNS,
    'In minutes to hours',
    [
      ['Many Campaigns, to search', 'Autopilot run', ['Modeled odds']],
      ['Fewer Campaigns, to confirm', 'Autopilot run', SIMULTANEOUS],
    ],
  ],
]

const PLAYED: Made = [
  'One Campaign',
  'Player',
  ['Tactical – Simultaneous, or Modeled', 'odds where they settle quickly'],
]

const WIDTH = 1160
const ROW = 42
const GAP = 34
const LEAST = 84
const REPORT = 46
/** Where the steps and the columns of what is made begin. */
const [STEPS, MADE, CAMPAIGN, COMBAT] = [190, 440, 710, 890] as const
const STEP_WIDTH = 220
const LANE = MADE - 18

export default function usageOfModes(): Drawing {
  const heights = ROWS.map(([, , made]) => Math.max(LEAST, made.length * ROW + 8))
  const total = heights.reduce((sum, height) => sum + height + GAP, 0)
  const canvas = new Canvas(WIDTH, 52 + total + REPORT + GAP + LEAST + 16)
  canvas.text(STEPS, 32, 'Step', 'smallNote')
  canvas.text(MADE, 32, 'What is made', 'smallNote')
  canvas.text(CAMPAIGN, 32, 'Campaign mode', 'name')
  canvas.text(COMBAT, 32, 'Combat mode', 'name')

  const line = ([what, campaignMode, combatMode]: Made, y: number): void => {
    canvas.text(MADE, y, what, 'smallBody')
    const styleOf = (mode: string) => (mode.startsWith(NONE) ? 'smallNote' : 'smallStrong')
    canvas.text(CAMPAIGN, y, campaignMode, styleOf(campaignMode), { silent: campaignMode === NONE })
    const [first = NONE] = combatMode
    const upper = y - (combatMode.length - 1) * 10
    canvas.text(COMBAT, upper, combatMode, styleOf(first), { leading: 20, silent: first === NONE })
  }
  const row = (y: number, h: number, { by, title }: PassStep, who: string, made: readonly Made[]): Rect => {
    const rect = step(canvas, { x: STEPS, y, w: STEP_WIDTH, h, by, title, text: [who], small: true })
    canvas.area({ x: LANE, y, w: WIDTH - LANE, h }, 'lane')
    const start = y + (h - made.length * ROW) / 2
    made.forEach((one, index) => {
      line(one, start + index * ROW + 27)
      if (index === 0) return
      const between = start + index * ROW
      canvas.line(
        [
          { x: MADE, y: between },
          { x: WIDTH - 16, y: between },
        ],
        'grid',
        { free: true },
      )
    })
    return rect
  }

  let y = 52
  const boxes = ROWS.map(([passStep, who, made], index) => {
    const h = heights[index] ?? LEAST
    const rect = row(y, h, passStep, who, made)
    y += h + GAP
    return rect
  })
  const report = balanceReport(canvas, { x: STEPS, y, w: STEP_WIDTH, h: REPORT })
  const decide = row(y + REPORT + GAP, LEAST, DECIDE, 'The Game designer', [PLAYED])
  const [propose, values, ...later] = boxes
  if (propose === undefined || values === undefined) throw new Error('The Balance pass loop has lost its first steps.')

  const down = [...boxes, report, decide]
  down.slice(1).forEach((box, index) => {
    const before = down[index]
    if (before !== undefined) canvas.arrow([bottom(before), top(box)])
  })
  later.forEach((box, index) => {
    const x = 134 - index * 27
    canvas.arrow(around(left(box), x, left(values, 70 - index * 16)), 'back')
    canvas.text(x + 9, box.y + box.h / 2 + 24, `Loop ${index + 1}`, 'name')
  })
  canvas.arrow(around(left(decide), 26, left(propose)), 'back')
  canvas.text(35, decide.y + 66, 'Loop 5', 'name')
  return canvas.finish()
}
