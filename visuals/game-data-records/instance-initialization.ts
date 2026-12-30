import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function instanceInitialization(): Drawing {
  const lanes = new Lanes(266, { build: 'Game build', engine: 'Engine', state: 'Campaign state' })
  const points = lanes.part('build', 'New Agent Attribute points', [
    'a GDR of Type AttributePoints',
    'value 100, for good',
  ])
  const hiring = lanes.part('engine', 'Agent hiring', ['creates an Agent with a', 'fresh Instance ID'])
  const agent = lanes.part('state', 'The hired Agent', ['100 Attribute points in', 'each Attribute'])
  const training = lanes.part('engine', 'Training, later', ['adds 10 in each Attribute'])
  const trained = lanes.part('state', 'The same Agent', ['110 Attribute points'])
  lanes.carry(points, hiring, '100')
  lanes.carry(hiring, agent, '100')
  lanes.carry(training, trained, '110')
  return lanes.finish()
}
