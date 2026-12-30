import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function archetype(): Drawing {
  const lanes = new Lanes(286, { build: 'Game build', engine: 'Engine', state: 'Campaign state' })
  lanes.skip('build', 52)
  const thug = lanes.part('build', 'Thug', ['a GDR of Type EnemyArchetype', 'Health 10'])
  lanes.skip('engine', 52)
  const creation = lanes.part('engine', 'Enemy creation', ['twice, each time with a', 'fresh Instance ID'])
  const first = lanes.part('state', 'enemy-1', ['Archetype Thug', 'Health left 10'])
  const second = lanes.part('state', 'enemy-2', ['Archetype Thug', 'Health left 10'])
  lanes.carry(thug, creation, 'Health 10')
  lanes.carry(creation, first, '10', { from: 24 })
  lanes.carry(creation, second, '10', { from: 62 })
  return lanes.finish()
}
