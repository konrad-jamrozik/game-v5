import { Canvas, measure, type Drawing, type Rect } from '../kit/canvas.ts'
import { bottom, end, lane, left, right, top } from '../kit/flow.ts'

/** The left ends and the widths of the three columns of boxes, and the middles of their rows. */
const BASE = { x: 60, w: 230 } as const
const TRANSIT = { x: 460, w: 240 } as const
const AWAY = { x: 870, w: 230 } as const
const ROWS = { first: 156, second: 236, standby: 372, mission: 502, end: 616 } as const
const LANE_TOP = 72
const HEIGHT = 48

export default function assignmentChanges(): Drawing {
  const canvas = new Canvas(1166, 706)
  const area = (column: { readonly x: number; readonly w: number }, title: string, until: number): Rect => {
    const rect = { x: column.x - 20, y: LANE_TOP, w: column.w + 40, h: until - LANE_TOP }
    lane(canvas, rect, title)
    return rect
  }
  const state = (
    column: { readonly x: number; readonly w: number },
    row: keyof typeof ROWS,
    name: string,
    takesOrders: boolean,
  ): Rect => {
    const rect = { x: column.x, y: ROWS[row] - HEIGHT / 2, w: column.w, h: HEIGHT }
    canvas.box(rect, takesOrders ? 'box' : 'apart')
    canvas.text(column.x + column.w / 2, ROWS[row] + 7, name, 'name', { anchor: 'middle' })
    return rect
  }
  const note = (x: number, y: number, text: string | readonly string[], anchor: 'start' | 'middle' = 'start'): void => {
    canvas.text(x, y, text, 'smallNote', { anchor, leading: 20 })
  }

  const base = area(BASE, 'Base Assignments', ROWS.standby + 44)
  area(TRANSIT, 'In transit', ROWS.mission + 44)
  canvas.text(TRANSIT.x + TRANSIT.w + 4, LANE_TOP + 32, 'one Advance turn', 'smallNote', { anchor: 'end' })
  const away = area(AWAY, 'Away Assignments', ROWS.second + 44)

  const training = state(BASE, 'first', 'Training', true)
  const standby = state(BASE, 'standby', 'Standby', true)
  const recovery = state(BASE, 'mission', 'Recovery', false)
  const toContracting = state(TRANSIT, 'first', 'to Contracting', false)
  const toInvestigation = state(TRANSIT, 'second', 'to an Investigation', false)
  const toStandby = state(TRANSIT, 'standby', 'to Standby', false)
  const toRecovery = state(TRANSIT, 'mission', 'to Recovery', false)
  const contracting = state(AWAY, 'first', 'Contracting', true)
  const investigation = state(AWAY, 'second', 'an Investigation', true)
  const deployed = state(AWAY, 'mission', 'Deployed', false)
  const ending = (column: { readonly x: number; readonly w: number }, title: string): Rect =>
    end(canvas, { x: column.x + 35, y: ROWS.end - 25, w: column.w - 70, h: 50 }, title)
  const dismissed = ending(BASE, 'Dismissed')
  const killed = ending(AWAY, 'Killed')

  // Within the base.
  canvas.arrow([bottom(training, 30), top(standby, 30)], 'go', { both: true })
  note(BASE.x + 42, 257, ['the player', 'assigns them'])
  canvas.arrow([bottom(training, 162), top(standby, 162)], 'info')
  note(BASE.x + 174, 257, ['Forced', 'return'])

  // To work away from base, and back.
  const middle = (ROWS.first + ROWS.second) / 2
  const split = TRANSIT.x - 36
  for (const to of [toContracting, toInvestigation]) {
    canvas.arrow([{ x: base.x + base.w, y: middle }, { x: split, y: middle }, { x: split, y: left(to).y }, left(to)])
  }
  note(base.x + base.w + 10, middle - 28, ['the player', 'assigns them'])
  for (const [from, to] of [
    [toContracting, contracting],
    [toInvestigation, investigation],
  ] as const) {
    canvas.arrow([right(from), left(to)], 'info')
    note(785, left(to).y - 9, 'they arrive', 'middle')
  }
  canvas.arrow([bottom(toInvestigation, 40), top(toStandby, 40)], 'info')
  note(TRANSIT.x + 52, 306, 'the Investigation ends')
  const awayBottom = away.y + away.h
  canvas.arrow([{ x: 908, y: awayBottom }, { x: 908, y: ROWS.standby - 14 }, right(toStandby, HEIGHT / 2 - 14)])
  note(738, ROWS.standby - 23, 'the player recalls them')
  canvas.arrow([{ x: 984, y: awayBottom }, { x: 984, y: ROWS.standby + 14 }, right(toStandby, HEIGHT / 2 + 14)], 'info')
  note(996, 316, ['Forced return, or the', 'Investigation ends'])

  // To a Mission, and back.
  canvas.arrow([
    top(base, 135),
    { x: base.x + 135, y: 38 },
    { x: 1146, y: 38 },
    { x: 1146, y: ROWS.mission },
    right(deployed),
  ])
  note(592, 27, 'the player deploys them', 'middle')
  canvas.line(
    [
      { x: 984, y: deployed.y },
      { x: 984, y: ROWS.standby + 14 },
    ],
    'info',
  )
  note(996, 434, 'unhurt')
  canvas.arrow([left(deployed), right(toRecovery)], 'info')
  note(785, ROWS.mission - 9, 'hurt', 'middle')
  canvas.arrow([bottom(deployed), top(killed)], 'info')
  note(996, 564, 'they die')

  // Home.
  canvas.arrow([left(toStandby), right(standby)], 'info')
  note(375, ROWS.standby - 9, 'they arrive', 'middle')
  canvas.arrow([left(toRecovery), right(recovery)], 'info')
  note(375, ROWS.mission - 9, 'they arrive', 'middle')
  canvas.arrow([top(recovery), bottom(standby)], 'info')
  note(187, 444, 'healed')
  canvas.arrow([left(standby), { x: 18, y: ROWS.standby }, { x: 18, y: ROWS.end }, left(dismissed)])
  note(30, 564, 'the player dismisses them')

  // The legend.
  let x = 20
  const key = (text: string, draw: (x: number) => number): void => {
    x += draw(x) + 10
    canvas.text(x, 688, text, 'smallNote', { silent: true })
    x += measure(text, 'smallNote') + 30
  }
  for (const [style, text] of [
    ['box', 'An Agent who can take orders'],
    ['apart', 'one who cannot'],
  ] as const) {
    key(text, (at) => canvas.box({ x: at, y: 673, w: 30, h: 19 }, style).w)
  }
  for (const [kind, text] of [
    ['go', 'The player orders it'],
    ['info', 'An Advance turn does it'],
  ] as const) {
    key(text, (at) => {
      canvas.arrow(
        [
          { x: at, y: 682 },
          { x: at + 40, y: 682 },
        ],
        kind,
      )
      return 40
    })
  }
  return canvas.finish()
}
