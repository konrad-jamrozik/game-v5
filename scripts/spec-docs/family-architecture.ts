import { FAMILY_KIND, isSpecificationFamily } from '../spec-linter/overviews.ts'
import type { SpecificationCorpus } from '../spec-linter/types.ts'
import { drawDiagram, generatedSvg, type ArrowMeaning, type DiagramEdge, type DiagramNode } from './svg-diagram.ts'

/** The generated diagram of how the Families build on one another, linked from the specification index. */
export const FAMILY_ARCHITECTURE_PATH = 'docs/images/diagrams/family-architecture.svg'

/** The Families drawn together as the game engine. */
const ENGINE_FAMILIES: readonly string[] = ['Foundation', 'Mechanics']

/** Governance specifications are followed implicitly; they are drawn as a caption rather than as boxes. */
function isGovernanceFamily(family: string): boolean {
  return isSpecificationFamily(family) && FAMILY_KIND[family] === 'Governance'
}

export interface FamilyArchitectureRow {
  readonly family: string
  readonly buildsOn: readonly string[]
}

/**
 * Derives what each Family builds on from the References between specifications: a Family
 * builds on another Family when one of its specifications references a specification of that other Family.
 * `families` lists every Family to draw, in order, including Families that have no specification yet.
 */
export function computeFamilyArchitecture(
  corpus: SpecificationCorpus,
  families: readonly string[],
): readonly FamilyArchitectureRow[] {
  const familyById = new Map(corpus.specifications.map((specification) => [specification.id, specification.family]))
  const buildsOn = new Map<string, Set<string>>(families.map((family) => [family, new Set<string>()]))
  for (const relationship of corpus.relationships) {
    const dependent = familyById.get(relationship.dependentId)
    const dependency = familyById.get(relationship.dependencyId)
    if (dependent === undefined || dependency === undefined || dependent === dependency) continue
    buildsOn.get(dependent)?.add(dependency)
  }
  return families.map((family) => ({
    family,
    buildsOn: families.filter((other) => buildsOn.get(family)?.has(other) === true),
  }))
}

const ENGINE_ID = 'engine'
const BUILDS_ON: ArrowMeaning = { legend: 'builds on', to: 'Builds on', from: 'What builds on it' }
const BOX_WIDTH = 190
const BOX_HEIGHT = 70
const ENGINE_WIDTH = 560
const ENGINE_HEADER = 48
const ENGINE_BAND_HEIGHT = 44
const ENGINE_BAND_GAP = 6
const ENGINE_PADDING = 14
/** How far Mechanics is drawn narrower than Foundation, on which it stands, on each side. */
const ENGINE_STEP = 40

function countText(count: number): string {
  if (count === 0) return 'no specifications yet'
  return count === 1 ? '1 specification' : `${String(count)} specifications`
}

/**
 * Renders the Families as boxes: the game engine (Foundation and Mechanics) at the bottom and every other Family above
 * the Families it builds on, with an arrow from each Family to each Family it builds on.
 */
export function renderFamilyArchitecture(corpus: SpecificationCorpus, rows: readonly FamilyArchitectureRow[]): string {
  const counts = new Map<string, number>()
  for (const specification of corpus.specifications) {
    counts.set(specification.family, (counts.get(specification.family) ?? 0) + 1)
  }
  const countOf = (family: string): string => countText(counts.get(family) ?? 0)
  const engineMembers = ENGINE_FAMILIES.filter((family) => rows.some((row) => row.family === family))
  const others = rows.filter((row) => !isGovernanceFamily(row.family) && !ENGINE_FAMILIES.includes(row.family))
  const buildsOn = new Map(rows.map((row) => [row.family, row.buildsOn]))

  const depthCache = new Map<string, number>()
  const depthOf = (family: string, visiting: ReadonlySet<string> = new Set()): number => {
    if (ENGINE_FAMILIES.includes(family)) return 0
    const cached = depthCache.get(family)
    if (cached !== undefined) return cached
    if (visiting.has(family)) return 1
    const next = new Set([...visiting, family])
    const depth =
      1 +
      Math.max(
        0,
        ...(buildsOn.get(family) ?? [])
          .filter((dependency) => !isGovernanceFamily(dependency))
          .map((dependency) => depthOf(dependency, next)),
      )
    depthCache.set(family, depth)
    return depth
  }
  const maxDepth = Math.max(0, ...others.map((row) => depthOf(row.family)))

  const engine: DiagramNode = {
    id: ENGINE_ID,
    lines: ['Game engine'],
    layer: maxDepth + 1,
    own: {
      w: ENGINE_WIDTH,
      h:
        ENGINE_HEADER +
        engineMembers.length * (ENGINE_BAND_HEIGHT + ENGINE_BAND_GAP) -
        ENGINE_BAND_GAP +
        ENGINE_PADDING,
      draw: (canvas, rect, options) => {
        const middle = rect.x + rect.w / 2
        canvas.box(rect, 'box', options)
        canvas.text(middle, rect.y + 32, 'Game engine', 'title', { anchor: 'middle' })
        // Mechanics is drawn above Foundation, as in the specification layer diagram.
        for (const [index, family] of engineMembers.toReversed().entries()) {
          const inset = ENGINE_PADDING + (family === 'Mechanics' ? ENGINE_STEP : 0)
          const y = rect.y + ENGINE_HEADER + index * (ENGINE_BAND_HEIGHT + ENGINE_BAND_GAP)
          canvas.box({ x: rect.x + inset, y, w: rect.w - 2 * inset, h: ENGINE_BAND_HEIGHT }, 'raised')
          canvas.text(rect.x + inset + 16, y + 29, family, 'name')
          canvas.text(rect.x + rect.w - inset - 16, y + 28, countOf(family), 'smallNote', { anchor: 'end' })
        }
      },
    },
  }
  const nodes = [
    ...others.map(({ family }): DiagramNode => ({
      id: family.toLowerCase().replaceAll(' ', '-'),
      lines: [family],
      layer: maxDepth - depthOf(family) + 1,
      own: {
        w: BOX_WIDTH,
        h: BOX_HEIGHT,
        draw: (canvas, rect, options) => {
          const middle = rect.x + rect.w / 2
          canvas.box(rect, 'box', options)
          canvas.text(middle, rect.y + 32, family, 'title', { anchor: 'middle' })
          canvas.text(middle, rect.y + 55, countOf(family), 'smallNote', { anchor: 'middle' })
        },
      },
    })),
    ...(engineMembers.length > 0 ? [engine] : []),
  ]
  const idOf = (family: string): string =>
    ENGINE_FAMILIES.includes(family) ? ENGINE_ID : family.toLowerCase().replaceAll(' ', '-')
  const edges = others.flatMap((row): readonly DiagramEdge[] =>
    [...new Set(row.buildsOn.filter((family) => !isGovernanceFamily(family)).map(idOf))].map((to) => ({
      from: idOf(row.family),
      to,
    })),
  )
  const empty = others.filter((row) => (counts.get(row.family) ?? 0) === 0).map((row) => row.family)
  const label = `Family architecture. ${others
    .map((row) => `${row.family} builds on ${row.buildsOn.join(' and ') || 'nothing'}`)
    .join('. ')}. Foundation and Mechanics form the game engine.`
  const drawing = drawDiagram({
    label,
    nodes,
    edges,
    showLayerLabels: false,
    meaning: BUILDS_ON,
    notes: [
      ...(empty.length > 0
        ? [
            `${empty.join(' and ')} ${empty.length === 1 ? 'has' : 'have'} no specifications yet, so no relationships either.`,
          ]
        : []),
      ...(rows.some((row) => isGovernanceFamily(row.family))
        ? ['Every specification also follows the Governance specifications, which are not drawn.']
        : []),
    ],
  })
  return generatedSvg(drawing, label)
}
