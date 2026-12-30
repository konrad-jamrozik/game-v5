import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function configurationPreset(): Drawing {
  const lanes = new Lanes(286, { build: 'Game build', engine: 'Engine', state: 'Campaign state' })
  lanes.part('build', 'Standard', ['the default preset', 'starting money 100, multiplier 1'], 'apart')
  const hard = lanes.part('build', 'Hard', ['the preset that the player picks', 'starting money 60, multiplier 2'])
  lanes.skip('engine', 82)
  const creation = lanes.part('engine', 'Campaign creation', [
    'takes the values of Hard, but',
    'starting money 80, which the',
    'player has set',
  ])
  const configuration = lanes.part('state', 'Campaign configuration', [
    'starting money 80, fixed',
    'multiplier 2, can still change',
  ])
  const agency = lanes.part('state', 'Agency', ['money 80'])
  lanes.carry(hard, creation, '60, 2', { from: 43, to: 65 })
  lanes.carry(creation, configuration, '80, 2', { from: 55 })
  lanes.carry(creation, agency, '80', { from: 55, late: true })
  return lanes.finish()
}
