import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function referencedGdr(): Drawing {
  const lanes = new Lanes(330, { build: 'Game build', state: 'Campaign state' })
  const { canvas } = lanes
  const firstArchetype = lanes.part('build', 'investigation_archetype_1', ['an InvestigationArchetype'])
  const lead = lanes.part('build', 'lead_1', ['a Lead'])
  const secondArchetype = lanes.part('build', 'investigation_archetype_2', ['an InvestigationArchetype'])
  lanes.skip('state', 8)
  const first = lanes.part('state', 'investigation-1', ['abandoned, progress 2'])
  lanes.skip('state', 68)
  const second = lanes.part('state', 'investigation-2', ['active, progress 0'])
  const reference = (from: typeof first, to: typeof lead, fromAt: number, toAt: number, what: string): void => {
    const [start, goal] = [
      { x: from.x, y: from.y + fromAt },
      { x: to.x + to.w, y: to.y + toAt },
    ]
    const turn = 535
    canvas.arrow(start.y === goal.y ? [start, goal] : [start, { x: turn, y: start.y }, { x: turn, y: goal.y }, goal])
    canvas.text(655, start.y - 8, what, 'smallNote', { anchor: 'middle' })
  }
  reference(first, firstArchetype, 18, 26, 'its Archetype')
  reference(first, lead, 50, 20, 'the Lead it investigates')
  reference(second, lead, 16, 46, 'the Lead it investigates')
  reference(second, secondArchetype, 48, 40, 'its Archetype')
  return lanes.finish()
}
