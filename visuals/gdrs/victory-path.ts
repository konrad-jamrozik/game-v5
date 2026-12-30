import { Canvas, type Drawing, type Point, type Rect } from '../kit/canvas.ts'
import { bottom, end, left, right, top } from '../kit/flow.ts'
import { nameOf, recordOf, textsIn, type VisualInput } from '../kit/input.ts'

/** The Lead that creates the Mission site of each tier, and the Lead that a Won Mission there discovers. */
const TIERS = [
  ['locate_red_dawn_member', 'interrogate_red_dawn_member'],
  ['locate_red_dawn_safehouse', 'interrogate_red_dawn_handler'],
  ['locate_red_dawn_outpost', 'interrogate_red_dawn_lieutenant'],
  ['locate_red_dawn_logistics_hub', 'interrogate_red_dawn_commander'],
  ['locate_red_dawn_regional_stronghold', 'interrogate_red_dawn_high_commander'],
  ['locate_red_dawn_hq', 'interrogate_red_dawn_cult_leader'],
] as const
const FIRST_LEAD = 'criminal_organizations'
const PROFILE = 'red_dawn_profile'
const TERMINATE = 'terminate_red_dawn'
const LAST_LEAD = 'peace_on_earth'

const A = { x: 92, w: 326 } as const
const B = { x: 464, w: 246 } as const
const C = { x: 756, w: 326 } as const
const ROW = 80
const HEIGHT = 44

export default function victoryPath(input: VisualInput): Drawing {
  const canvas = new Canvas(1100, 1136)
  const name = (id: string): string => nameOf(recordOf(input, id))
  /** Fails when the game data no longer leads from one record to the next. */
  const mustLead = (from: string, to: string): void => {
    const enemies = Object.keys(recordOf(input, from).properties['enemies'] ?? {})
    const sources = textsIn(recordOf(input, to), 'discovered_when')
    if (sources.some((source) => source === from || enemies.includes(source))) return
    throw new Error(`"${from}" no longer leads to "${to}" in the game data.`)
  }
  const tile = (
    column: { readonly x: number; readonly w: number },
    row: number,
    text: string,
    isSite = false,
  ): Rect => {
    const y = 56 + row * ROW
    const rect = canvas.box({ x: column.x, y, w: column.w, h: HEIGHT }, isSite ? 'strongBox' : 'box')
    canvas.text(column.x + column.w / 2, y + 28, text, 'body', { anchor: 'middle', silent: true })
    return rect
  }
  /** A line from the end of one row to the start of the next one. */
  const onward = (from: Rect, to: Rect): void => {
    const between = from.y + from.h + 15
    const [start, goal] = [bottom(from), top(to)]
    canvas.arrow([start, { x: start.x, y: between }, { x: goal.x, y: between }, goal])
  }

  canvas.text(A.x, 34, 'A Lead', 'note')
  canvas.text(B.x, 34, 'creates a Mission site,', 'note')
  canvas.text(C.x, 34, 'and a Won Mission there discovers a Lead', 'note')

  const start = tile(A, 0, name(FIRST_LEAD))
  canvas.text(B.x, start.y + 28, 'opens the first Lead of every Faction', 'note')
  let before: { readonly id: string; readonly rect: Rect } = { id: FIRST_LEAD, rect: start }
  for (const [index, [locate, followUp]] of TIERS.entries()) {
    if (index === 1) {
      const profile = tile(A, 2, name(PROFILE))
      mustLead(before.id, PROFILE)
      onward(before.rect, profile)
      before = { id: PROFILE, rect: profile }
    }
    const row = index === 0 ? 1 : index + 2
    const site = textsIn(recordOf(input, locate), 'on_completion')[0] ?? ''
    mustLead(before.id, locate)
    mustLead(site, followUp)
    const locateTile = tile(A, row, name(locate))
    const siteTile = tile(B, row, name(site), true)
    const followUpTile = tile(C, row, name(followUp))
    canvas.text(20, locateTile.y + 29, `Tier ${String(index + 1)}`, 'name', { silent: true })
    if (before.rect.x === A.x) canvas.arrow([bottom(before.rect), top(locateTile)])
    else onward(before.rect, locateTile)
    canvas.arrow([right(locateTile), left(siteTile)])
    canvas.arrow([right(siteTile), left(followUpTile)])
    before = { id: followUp, rect: followUpTile }
  }
  mustLead(before.id, TERMINATE)
  mustLead(TERMINATE, LAST_LEAD)
  const terminate = tile(A, 8, name(TERMINATE))
  onward(before.rect, terminate)
  const eliminated = tile(B, 8, `${name('red_dawn')} Eliminated`)
  canvas.arrow([right(terminate), left(eliminated)])
  const last = tile(A, 9, name(LAST_LEAD))
  onward(eliminated, last)
  canvas.text(600, eliminated.y + HEIGHT + 22, 'once all three Factions are Eliminated', 'note')
  const won = end(canvas, { x: B.x, y: last.y - 3, w: B.w, h: 50 }, 'The Campaign is won')
  canvas.arrow([right(last), left(won)])

  // The ways to lose.
  const top0 = 56 + 10 * ROW + 12
  canvas.line(
    [
      { x: 20, y: top0 - 16 },
      { x: 1080, y: top0 - 16 },
    ],
    'grid',
  )
  canvas.text(20, top0 + 18, 'Meanwhile', 'name')
  const danger = (column: { readonly x: number; readonly w: number }, y: number, title: string, text: string): Rect => {
    const rect = canvas.box({ x: column.x, y, w: column.w, h: 62 }, 'box')
    canvas.text(column.x + 14, y + 26, title, 'name')
    canvas.text(column.x + 14, y + 48, text, 'smallNote')
    return rect
  }
  const ignored = danger(A, top0 + 30, 'A Response Mission site', 'is ignored or lost')
  const panic = danger(B, top0 + 30, 'Panic rises', 'and reaches its limit')
  const existential = danger(A, top0 + 108, 'An existential Faction operation', 'is not stopped')
  const money = danger(A, top0 + 186, "The Agency's money", 'falls below zero')
  const lost = end(canvas, { x: C.x + 40, y: existential.y + 6, w: 246, h: 50 }, 'The Campaign is lost')
  canvas.arrow([right(ignored), left(panic)])
  const join = 756
  const enter = (from: Point): void => {
    canvas.line([from, { x: join, y: from.y }, { x: join, y: left(lost).y }], 'go')
  }
  enter(right(panic))
  enter(right(money))
  canvas.arrow([right(existential), left(lost)])
  return canvas.finish()
}
