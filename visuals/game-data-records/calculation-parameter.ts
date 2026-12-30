import type { Drawing } from '../kit/canvas.ts'
import { Lanes } from './_lanes.ts'

export default function calculationParameter(): Drawing {
  const lanes = new Lanes(266, { build: 'Game build', engine: 'Engine', state: 'Campaign state' })
  lanes.skip('build', 40)
  const rate = lanes.part('build', 'Standard contracting', ['a GDR of Type ContractingRate', 'value 2'])
  lanes.skip('engine', 40)
  const income = lanes.part('engine', 'Contracting income', ['2 × 100 = 200', 'a Derived value, kept nowhere'])
  const agent = lanes.part('state', 'Agent', ['100 Attribute points in', 'each Attribute'])
  const agency = lanes.part('state', 'Agency', ['its money grows by 200'])
  lanes.carry(rate, income, '2')
  lanes.carry(agent, income, '100', { to: 24 })
  lanes.carry(income, agency, '200', { from: 62 })
  return lanes.finish()
}
