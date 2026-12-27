/**
 * Makes CombatMap GDRs from their plans.
 * Usage: node tools/combat-maps/make.ts [<id>...] [--out <dir>] [--picture <dir>] [--anyway]
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { BUILDING, Canvas, Frame, SOUTH } from './canvas.ts'
import { problemsOf } from './check.ts'
import { Draft } from './draft.ts'
import { identifierOf, textOf } from './gdr.ts'
import { Kinds } from './kinds.ts'
import { pictureOf } from './picture.ts'
import { PLACES, type PlaceMapPlan } from './plans/index.ts'
import { SETTLEMENTS, type SettlementPlan } from './plans/settlements.ts'
import { layRoads, lineRoad } from './roads.ts'
import { settle } from './settlement.ts'
import { sideProblems, sidesText } from './sides.ts'

/** Draws the plan of one place: its roads, then all that the plan draws, then what waits until the lines stand. */
function drawPlace(plan: PlaceMapPlan, kinds: Kinds): Canvas {
  const canvas = new Canvas(plan.width, plan.height, plan.seed, kinds, plan.ground)
  const roads = plan.roads ?? []
  layRoads(canvas, roads)
  plan.draw(new Draft(new Frame(canvas, { x: 0, y: 0, w: plan.width, h: plan.height }, SOUTH)))
  for (const road of roads) {
    canvas.later(1, lineRoad(canvas, road))
  }
  canvas.finish()
  return canvas
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, picture: { type: 'string' }, anyway: { type: 'boolean', default: false } },
})
const content = resolve(import.meta.dirname, '..', '..', 'content')
const out = resolve(values.out ?? join(content, 'tactical-combat', 'combat_maps'))
const kinds = new Kinds(content)
const plans: readonly (SettlementPlan | PlaceMapPlan)[] = [...SETTLEMENTS, ...PLACES]
for (const id of positionals) {
  if (!plans.some((plan) => plan.id === id)) {
    throw new Error(`No plan has the identifier ${id}`)
  }
}
for (const plan of plans.filter(({ id }) => positionals.length === 0 || positionals.includes(id))) {
  const isPlace = 'draw' in plan
  const canvas = isPlace ? drawPlace(plan, kinds) : settle(plan, kinds)
  if (values.picture !== undefined) {
    mkdirSync(values.picture, { recursive: true })
    writeFileSync(join(values.picture, `${plan.id}.png`), pictureOf(canvas))
  }
  const problems = [
    ...(plan.id === identifierOf(plan.name) ? [] : [`Its name asks for the identifier ${identifierOf(plan.name)}`]),
    ...problemsOf(canvas, plan.roads ?? []),
    ...(isPlace ? sideProblems(canvas, plan) : []),
  ]
  if (problems.length > 0) {
    process.exitCode = 1
    const shown = problems.slice(0, 40).join('\n  ')
    console.error(
      `${plan.id}: ${values.anyway ? '' : 'no file, since it has '}${problems.length} problems:\n  ${shown}`,
    )
  }
  if (problems.length === 0 || values.anyway) {
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, `${plan.id}.yaml`), textOf(plan.id, plan.name, canvas))
  }
  const count = (marks: Uint8Array, mark: number) => marks.reduce((sum, value) => sum + (value === mark ? 1 : 0), 0)
  const missed = [...canvas.misses].map(([kind, times]) => `${kind} ${times}`).join(', ')
  console.log(
    `${plan.id}: ${canvas.buildings} buildings on ${count(canvas.use, BUILDING)} Tiles, ` +
      `${count(canvas.driven, 1)} Tiles of roads and yards, ${canvas.objects.length} Tile objects` +
      (isPlace ? `; ${sidesText(canvas, plan)}` : '') +
      (missed === '' ? '' : `; found no room for: ${missed}`),
  )
}
