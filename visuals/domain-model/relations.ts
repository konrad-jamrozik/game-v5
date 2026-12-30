import { Canvas, type Drawing, type Point, type Rect } from '../kit/canvas.ts'
import { bottom, lane, left, right, top } from '../kit/flow.ts'

const ROW_A = 109
const ROW_B = 194
const ROW_C = 436

export default function relations(): Drawing {
  const canvas = new Canvas(1080, 496)
  const concept = (x: number, middle: number, w: number, title: string, lines: readonly string[] = []): Rect => {
    const h = lines.length === 0 ? 48 : 46 + 20 * lines.length
    const rect = canvas.box({ x, y: middle - h / 2, w, h }, 'box')
    canvas.text(x + 14, rect.y + (lines.length === 0 ? 31 : 28), title, 'name')
    if (lines.length > 0) canvas.text(x + 14, rect.y + 51, lines, 'smallBody', { leading: 20 })
    return rect
  }
  const relate = (points: readonly Point[], what: string, x: number, y: number): void => {
    canvas.arrow(points)
    canvas.text(x, y, what, 'smallNote', { anchor: points[0]?.x === points[1]?.x ? 'start' : 'middle' })
  }

  const place = { x: 740, y: 14, w: 324, h: 306 }
  lane(canvas, place, 'Mission site')
  const response = concept(756, ROW_A, 292, 'Response Mission site', [
    'or created by game data at a',
    'fixed turn number',
  ])
  const initiative = concept(756, ROW_B, 292, 'Initiative Mission site')
  concept(756, 271, 292, 'Enemies', ['each present at one Mission site'])

  const faction = concept(20, ROW_A, 226, 'Faction')
  const occurrence = concept(376, ROW_A, 246, 'Faction operation occurrence')
  const lead = concept(20, ROW_B, 226, 'Lead', ['a GDR, no Campaign instance'])
  const investigation = concept(376, ROW_B, 246, 'Investigation')
  const agency = concept(20, ROW_C, 226, 'Agency', ['one in every Campaign'])
  const agents = concept(376, ROW_C, 246, 'Agents', ['each with one Assignment and', 'a Participation history'])
  const mission = concept(756, ROW_C, 292, 'Mission', ['leaves a Tactical combat report', 'in the Turn report'])

  relate([right(faction), left(occurrence)], 'carries out', 307, ROW_A - 9)
  relate([right(occurrence), left(response)], 'creates one', 684, ROW_A - 9)
  relate([left(investigation), right(lead)], 'investigates one', 315, ROW_B - 9)
  relate([right(investigation), left(initiative)], 'can create one', 684, ROW_B - 9)
  relate([right(agency), left(agents)], 'employs', 307, ROW_C - 9)
  relate([right(agents), left(mission)], 'fight as a team in', 687, ROW_C - 9)
  relate([top(agents), bottom(investigation)], 'work as a team on', 511, 306)
  relate([top(mission), { x: 902, y: place.y + place.h }], 'takes place at one', 914, 362)
  return canvas.finish()
}
