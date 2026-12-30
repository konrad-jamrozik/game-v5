import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function keyForCampaignFacts(): Drawing {
  const lanes = new Lanes(286, { build: 'Game build', engine: 'Engine', state: 'Campaign state' })
  lanes.skip('build', 42)
  const lead = lanes.part('build', 'lead_1', ['a Lead, which holds no count', 'of its completions'])
  lanes.skip('engine', 32)
  const count = lanes.part('engine', 'Completions of lead_1', [
    'both Investigations are of it',
    'one of them is Completed',
    'so the count is 1',
  ])
  const first = lanes.part('state', 'investigation-1', ['of the Lead lead_1', 'Abandoned'])
  const second = lanes.part('state', 'investigation-2', ['of the Lead lead_1', 'Completed'])
  lanes.carry(lead, count, 'its identity', { from: 43, to: 53 })
  lanes.carry(first, count, '', { to: 30 })
  lanes.carry(second, count, '', { to: 76 })
  return lanes.finish()
}
