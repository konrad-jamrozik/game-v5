/**
 * Makes the large CombatMap GDRs from their plans.
 * Usage: node tools/large-maps/make.ts [<id>...] [--out <dir>] [--picture <dir>]
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { BUILDING, CARRIAGE, Canvas, FREE, Frame, VERGE, type EdgeName, type Rect } from './canvas.ts'
import { problemsOf } from './check.ts'
import { Kinds } from './kinds.ts'
import { pictureOf } from './picture.ts'
import {
  carPark,
  compound,
  crops,
  farmstead,
  hall,
  house,
  meadow,
  park,
  pasture,
  square,
  terrace,
  warehouse,
  woods,
  type Later,
} from './places.ts'
import { PLANS, type MapPlan, type PlacePlan } from './plans.ts'
import { layRoads, lineRoad, townWall } from './roads.ts'

/** A Starting area is this many Tiles deep, and nothing stands within `START_CLEAR` Tiles of its rim or 3 of its ends. */
const START_DEPTH = 4
const START_CLEAR = 7

/** The places that a line closes. */
const ENCLOSED = new Set([
  'house',
  'compound',
  'farmstead',
  'terrace',
  'hall',
  'warehouse',
  'corn_field',
  'wheat_field',
  'pasture',
])

function draw(canvas: Canvas, plan: PlacePlan): Later {
  const [x, y, w, h] = plan.box
  const rect: Rect = { x, y, w, h }
  canvas.claim(rect, `${plan.kind} at ${x}, ${y}`, ENCLOSED.has(plan.kind))
  const frame = new Frame(canvas, rect, plan.front)
  switch (plan.kind) {
    case 'house':
      return house(frame)
    case 'terrace':
      return terrace(frame, plan.uses)
    case 'square':
      return square(frame)
    case 'hall':
      return hall(frame, plan.use, plan.variant)
    case 'compound':
      return compound(frame)
    case 'warehouse':
      return warehouse(frame, plan.variant)
    case 'farmstead':
      return farmstead(frame)
    case 'park':
      return park(frame)
    case 'car_park':
      return carPark(frame)
    case 'corn_field':
    case 'wheat_field':
      return crops(frame, plan.kind, plan.gates, plan.line === undefined ? undefined : { kind: plan.line })
    case 'pasture':
      return pasture(frame, plan.gates, plan.line === undefined ? undefined : { kind: plan.line })
  }
}

function make(plan: MapPlan, kinds: Kinds): Canvas {
  const canvas = new Canvas(plan.size, plan.seed, kinds)
  const n = plan.size
  plan.areas.forEach((first, side) => {
    for (let along = first - 3; along < first + plan.areaLength + 3; along += 1) {
      for (let deep = 0; deep < START_CLEAR; deep += 1) {
        const across = side === 0 ? deep : n - 1 - deep
        const index = plan.start === 'we' ? canvas.at(across, along) : canvas.at(along, across)
        canvas.start[index] = 1
        if (deep < START_DEPTH && along >= first && along < first + plan.areaLength) {
          canvas.areas[index] = side === 0 ? 'A' : 'E'
        }
      }
    }
  })
  layRoads(canvas, plan.roads)
  if (plan.townWall !== undefined) {
    townWall(canvas, plan.townWall, { kind: 'wall', variant: 'tan_brick' })
    canvas.ringWalls.push(plan.townWall)
  }
  // Every building and every line first, and then what stands around them, so that no Door is ever blocked.
  const later = plan.places.map((place) => draw(canvas, place))
  if (plan.townWall !== undefined) {
    paveWithin(canvas, plan.townWall)
  }
  later.push(...plan.woods.map(([x, y, w, h]) => woods(canvas, { x, y, w, h })))
  later.push(...plan.roads.map((road) => lineRoad(canvas, road)))
  for (const each of later) {
    each()
  }
  meadow(canvas)
  return canvas
}

/** Inside the wall of a town no ground is open land: what no place takes is cobbled, and nothing stands on it. */
function paveWithin(canvas: Canvas, rect: Rect): void {
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    for (let x = rect.x; x < rect.x + rect.w; x += 1) {
      const index = canvas.at(x, y)
      if (canvas.use[index] === FREE) {
        canvas.ground[index] = 'cobbles'
        canvas.use[index] = VERGE
      }
    }
  }
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

/** The text of the CombatMap GDR, as the Export of the Combat Map Editor writes it. */
function textOf(plan: MapPlan, canvas: Canvas): string {
  const { n } = canvas
  const letterKey = (letter: string) => (/\d/.test(letter) ? `'${letter}'` : letter)
  const letters = new Map<string, string>()
  const pieces: string[] = []
  const letterOf = (piece: EdgeName | null): string => {
    if (piece === null) {
      return '.'
    }
    const name = `${piece.kind}/${piece.variant ?? ''}`
    const known = letters.get(name)
    if (known !== undefined) {
      return known
    }
    canvas.kinds.check(piece.kind, piece.variant)
    const letter = LETTERS[letters.size]
    if (letter === undefined) {
      throw new Error(`${plan.id} has more kinds of Edge piece than letters`)
    }
    letters.set(name, letter)
    const variant = piece.variant === undefined ? '' : `, variant: ${piece.variant}`
    pieces.push(`  ${letterKey(letter)}: { kind: ${piece.kind}${variant} }`)
    return letter
  }
  const rows = (values: readonly string[], width: number) =>
    Array.from(
      { length: values.length / width },
      (_, k) => `  - '${values.slice(k * width, (k + 1) * width).join('')}'`,
    )
  const north = rows(canvas.north.map(letterOf), n)
  const west = rows(canvas.west.map(letterOf), n + 1)
  const materials = [...new Set(canvas.ground)]
  const groundLetters = new Map(materials.map((material, k) => [material, LETTERS[k] ?? '.']))
  return [
    `id: ${plan.id}`,
    'type: CombatMap',
    `name: '${plan.name}'`,
    `width: ${n}`,
    `height: ${n}`,
    'edge_pieces:',
    ...pieces,
    'north_edges:',
    ...north,
    'west_edges:',
    ...west,
    'starting_areas:',
    ...rows(canvas.areas, n),
    'objects:',
    ...canvas.objects.map(({ kind, x, y, turns, variant }) => {
      const turned = turns === 0 ? '' : `, turns: ${turns}`
      return `  - { kind: ${kind}, x: ${x}, y: ${y}${turned}${variant === null ? '' : `, variant: ${variant}`} }`
    }),
    'ground_materials:',
    ...materials.map((material) => `  ${letterKey(groundLetters.get(material) ?? '.')}: ${material}`),
    'ground:',
    ...rows(
      canvas.ground.map((material) => groundLetters.get(material) ?? '.'),
      n,
    ),
    'roofs:',
    ...canvas.roofs.map(
      (r) =>
        `  - { shape: ${r.shape}, x: ${r.x}, y: ${r.y}, width: ${r.width}, depth: ${r.depth}, material: ${r.material} }`,
    ),
    '',
  ].join('\n')
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, picture: { type: 'string' } },
})
const content = resolve(import.meta.dirname, '..', '..', 'content')
const out = resolve(values.out ?? join(content, 'tactical-combat', 'combat_maps'))
const kinds = new Kinds(content)
for (const id of positionals) {
  if (!PLANS.some((plan) => plan.id === id)) {
    throw new Error(`No plan has the identifier ${id}`)
  }
}
for (const plan of PLANS.filter(({ id }) => positionals.length === 0 || positionals.includes(id))) {
  const canvas = make(plan, kinds)
  const text = textOf(plan, canvas)
  if (values.picture !== undefined) {
    mkdirSync(values.picture, { recursive: true })
    writeFileSync(join(values.picture, `${plan.id}.png`), pictureOf(canvas))
  }
  const problems = problemsOf(canvas, plan.roads)
  if (problems.length > 0) {
    process.exitCode = 1
    console.error(
      `${plan.id}: no file, since it has ${problems.length} problems:\n  ${problems.slice(0, 12).join('\n  ')}`,
    )
    continue
  }
  mkdirSync(out, { recursive: true })
  writeFileSync(join(out, `${plan.id}.yaml`), text)
  const count = (use: number) => canvas.use.reduce((sum, value) => sum + (value === use ? 1 : 0), 0)
  const missed = [...canvas.misses].map(([kind, times]) => `${kind} ${times}`).join(', ')
  console.log(
    `${plan.id}: ${canvas.buildings} buildings on ${count(BUILDING)} Tiles, ${count(CARRIAGE)} Tiles of carriageway, ` +
      `${canvas.objects.length} Tile objects; found no room for: ${missed === '' ? 'none' : missed}`,
  )
}
