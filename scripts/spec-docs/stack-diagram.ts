import { Canvas, measure, wrap, type Rect } from '../../visuals/kit/canvas.ts'
import { FAMILY_KIND } from '../spec-linter/overviews.ts'
import type { SpecificationCorpus, SpecificationFamily, SpecificationRecord } from '../spec-linter/types.ts'
import { computeLayers, generatedSvg } from './svg-diagram.ts'

/** The generated layer diagram of the Foundation and Mechanics specifications, linked from the specification index. */
export const STACK_DIAGRAM_PATH = 'docs/images/diagrams/specification-stack.svg'

/** The Families drawn as layers, from the bottom of the stack to its top. */
const STACK_FAMILIES: readonly SpecificationFamily[] = ['Foundation', 'Mechanics']

const BAND_NAMES: Readonly<Partial<Record<SpecificationFamily, string>>> = {
  Foundation: 'The engine',
  Mechanics: 'Game concepts and mechanics',
}

/** One rectangle of the stack: a Family split into rows of layers. */
export interface StackBand {
  readonly family: SpecificationFamily
  /** Rows of the band from its top to its bottom; each row is one layer. */
  readonly rows: readonly (readonly SpecificationRecord[])[]
}

export interface StackLayout {
  /** Bands from the top of the stack to its bottom. */
  readonly bands: readonly StackBand[]
  /** True when no Foundation specification depends on a Mechanics specification. */
  readonly foundationIndependent: boolean
  /** Families that have specifications but are not part of the stack. */
  readonly besideFamilies: readonly SpecificationFamily[]
}

function compareText(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0
}

/**
 * Splits the Foundation and Mechanics specifications into rectangles and rows using their references:
 *
 * - Every specification is in its Family's rectangle. Within it, a specification's layer is one above the
 *   highest layer of the specifications of the same rectangle it depends on; one that depends on none of them is in
 *   layer 1, the bottom row. A specification that neither depends on nor is depended on by anything in its rectangle is
 *   drawn in the top row, nearest the specifications above that use it. Specifications that reference each other in a
 *   cycle share a layer, placed as if the cycle were one specification.
 */
export function computeStackLayout(corpus: SpecificationCorpus): StackLayout {
  const stack = corpus.specifications.filter((specification) => STACK_FAMILIES.includes(specification.family))
  const stackIds = new Set(stack.map((specification) => specification.id))
  const dependencies = new Map<string, Set<string>>(stack.map((specification) => [specification.id, new Set<string>()]))
  const dependents = new Map<string, Set<string>>(stack.map((specification) => [specification.id, new Set<string>()]))
  for (const relationship of corpus.relationships) {
    if (!stackIds.has(relationship.dependencyId) || !stackIds.has(relationship.dependentId)) continue
    dependencies.get(relationship.dependentId)?.add(relationship.dependencyId)
    dependents.get(relationship.dependencyId)?.add(relationship.dependentId)
  }
  const dependenciesOf = (id: string): ReadonlySet<string> => dependencies.get(id) ?? new Set<string>()
  const dependentsOf = (id: string): ReadonlySet<string> => dependents.get(id) ?? new Set<string>()
  const familyOf = new Map(stack.map((specification) => [specification.id, specification.family]))
  const byTitle = (left: SpecificationRecord, right: SpecificationRecord): number =>
    compareText(left.title, right.title)

  const foundation = stack.filter((specification) => specification.family === 'Foundation')
  const mechanics = stack.filter((specification) => specification.family === 'Mechanics')
  const rowsOf = (members: readonly SpecificationRecord[]): SpecificationRecord[][] => {
    const memberIds = new Set(members.map((member) => member.id))
    const inside = (ids: ReadonlySet<string>): string[] => [...ids].filter((id) => memberIds.has(id))
    const layers = new Map(
      computeLayers(
        members.map((member) => member.id),
        members.flatMap((member) => inside(dependenciesOf(member.id)).map((from) => ({ from, to: member.id }))),
      ),
    )
    const top = Math.max(1, ...layers.values())
    for (const member of members) {
      if (inside(dependenciesOf(member.id)).length === 0 && inside(dependentsOf(member.id)).length === 0) {
        layers.set(member.id, top)
      }
    }
    const rows: SpecificationRecord[][] = []
    for (let layer = top; layer >= 1; layer -= 1) {
      const row = members.filter((member) => layers.get(member.id) === layer).toSorted(byTitle)
      if (row.length > 0) rows.push(row)
    }
    return rows
  }

  const bands: StackBand[] = []
  if (mechanics.length > 0) bands.push({ family: 'Mechanics', rows: rowsOf(mechanics) })
  if (foundation.length > 0) bands.push({ family: 'Foundation', rows: rowsOf(foundation) })

  const foundationIndependent = foundation.every((specification) =>
    [...dependenciesOf(specification.id)].every((dependency) => familyOf.get(dependency) === 'Foundation'),
  )
  const besideFamilies = [
    ...new Set(
      corpus.specifications
        .map((specification) => specification.family)
        .filter((family) => !STACK_FAMILIES.includes(family) && FAMILY_KIND[family] !== 'Governance'),
    ),
  ]
  return { bands, foundationIndependent, besideFamilies }
}

const WIDTH = 1000
const MARGIN = 20
/** How far a Family is drawn narrower than the one below it, on each side. */
const BAND_STEP = 70
const BAND_PADDING = 16
const BAND_HEADER = 50
const BAND_GAP = 58
const ROW_PADDING = 8
const ROW_GAP = 6
const ROW_LABEL_WIDTH = 78
const CHIP_HEIGHT = 32
const CHIP_GAP = 8
const CHIP_PADDING = 13
const NOTE_LINE = 22

interface Chip {
  readonly title: string
  readonly width: number
}

/** Splits the titles of a layer into lines of boxes that fit `width`. */
function chipLines(titles: readonly string[], width: number): readonly (readonly Chip[])[] {
  const lines: Chip[][] = []
  let used = Number.POSITIVE_INFINITY
  for (const title of titles) {
    const chip = { title, width: Math.ceil(measure(title, 'smallBody')) + CHIP_PADDING * 2 }
    if (used + CHIP_GAP + chip.width > width) {
      lines.push([])
      used = -CHIP_GAP
    }
    used += CHIP_GAP + chip.width
    lines.at(-1)?.push(chip)
  }
  return lines
}

function joinTitles(titles: readonly string[]): string {
  if (titles.length <= 1) return titles.join('')
  return `${titles.slice(0, -1).join(', ')} and ${titles.at(-1) ?? ''}`
}

/** Renders the layer diagram of the Foundation and Mechanics specifications as an SVG document. */
export function renderStackDiagram(corpus: SpecificationCorpus): string {
  const layout = computeStackLayout(corpus)
  let y = MARGIN
  const bands = layout.bands.map((band, index) => {
    const x = MARGIN + (layout.bands.length - 1 - index) * BAND_STEP
    const w = WIDTH - 2 * x
    const chipsWidth = w - 2 * BAND_PADDING - 2 * ROW_LABEL_WIDTH
    const top = y
    y += BAND_HEADER
    const rows = band.rows.map((row, rowIndex) => {
      const lines = chipLines(
        row.map((member) => member.title),
        chipsWidth,
      )
      const h = 2 * ROW_PADDING + lines.length * (CHIP_HEIGHT + CHIP_GAP) - CHIP_GAP
      const rect: Rect = { x: x + BAND_PADDING, y, w: w - 2 * BAND_PADDING, h }
      y += h + ROW_GAP
      return { rect, lines, layer: band.rows.length - rowIndex }
    })
    y += BAND_PADDING - ROW_GAP
    const rect: Rect = { x, y: top, w, h: y - top }
    y += BAND_GAP
    return { ...band, rect, rows, members: band.rows }
  })
  const notes = [
    layout.foundationIndependent
      ? 'No Foundation specification depends on a Mechanics specification.'
      : 'Some Foundation specifications depend on Mechanics specifications.',
    ...(layout.besideFamilies.length > 0
      ? [`${joinTitles(layout.besideFamilies)} specifications sit beside the stack and are not drawn.`]
      : []),
  ].flatMap((note) => wrap(note, 'smallNote', WIDTH - 2 * MARGIN))
  const notesTop = y - BAND_GAP + 30
  const canvas = new Canvas(WIDTH, notesTop + (notes.length - 1) * NOTE_LINE + MARGIN)

  for (const [index, { family, rect, rows }] of bands.entries()) {
    canvas.area(rect, 'group')
    const name = BAND_NAMES[family] ?? ''
    canvas.text(rect.x + BAND_PADDING, rect.y + 34, family, 'title')
    canvas.text(rect.x + BAND_PADDING + measure(family, 'title') + 14, rect.y + 34, name, 'note')
    for (const row of rows) {
      canvas.area(row.rect, 'raised')
      const middle = row.rect.y + row.rect.h / 2
      canvas.text(row.rect.x + 14, middle + 5, `Layer ${String(row.layer)}`, 'smallNote')
      for (const [lineIndex, line] of row.lines.entries()) {
        const lineWidth = line.reduce((sum, chip) => sum + chip.width + CHIP_GAP, -CHIP_GAP)
        let x = (WIDTH - lineWidth) / 2
        for (const { title, width } of line) {
          const top = row.rect.y + ROW_PADDING + lineIndex * (CHIP_HEIGHT + CHIP_GAP)
          canvas.box({ x, y: top, w: width, h: CHIP_HEIGHT }, 'box', { padding: 6 })
          canvas.text(x + width / 2, top + 21, title, 'smallBody', { anchor: 'middle' })
          x += width + CHIP_GAP
        }
      }
    }
    const below = bands[index + 1]
    if (below !== undefined) {
      const x = WIDTH / 2
      canvas.arrow([
        { x, y: rect.y + rect.h },
        { x, y: below.rect.y },
      ])
      canvas.text(x + 16, rect.y + rect.h + BAND_GAP / 2 + 6, 'depends on', 'note')
    }
  }
  for (const [index, note] of notes.entries()) {
    canvas.text(MARGIN, notesTop + index * NOTE_LINE, note, 'smallNote')
  }
  const summaries = bands.map(
    ({ family, members }) =>
      `${family}, from its top layer to its bottom layer: ${members
        .map((row) => row.map((member) => member.title).join(', '))
        .join('; ')}`,
  )
  return generatedSvg(canvas.finish(), `Specification layers from top to bottom. ${summaries.join('. ')}.`)
}
