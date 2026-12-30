import type { Drawing } from '../kit/canvas.ts'
import { bottom, top } from '../kit/flow.ts'
import { Lanes } from './_lanes.ts'

export default function displayContent(): Drawing {
  const lanes = new Lanes(288, { build: 'Game build', engine: 'Engine', state: 'User interface' })
  const thug = lanes.part('build', 'Thug', ['Health 10', 'display name and description'])
  lanes.skip('build', 22)
  const article = lanes.part('build', 'Thug article', ['body text'])
  const rules = lanes.part('engine', 'Game rules', ['read nothing but Health 10'])
  lanes.skip('engine', 20)
  const api = lanes.part('engine', 'Player API', ['hands on what is', 'Player-visible'])
  lanes.skip('state', 104)
  const view = lanes.part('state', 'What the player sees', ['the display name, the', 'description, and the article'])
  lanes.carry(thug, rules, 'Health', { from: 33 })
  lanes.carry(thug, api, 'texts', { from: 66, to: 26 })
  lanes.carry(article, api, 'text', { to: 66 })
  lanes.carry(api, view, '')
  lanes.canvas.arrow([top(article, 40), bottom(thug, 40)], 'info')
  lanes.canvas.text(article.x + 52, article.y - 14, 'its subject', 'smallNote')
  return lanes.finish()
}
