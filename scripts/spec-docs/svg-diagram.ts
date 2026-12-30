import { Canvas, LINK_HEAD, measure, n, type BoxOptions, type Drawing, type Rect } from '../../visuals/kit/canvas.ts'
import type { TextStyle } from '../../visuals/kit/look.ts'
import { svgDocument } from '../../visuals/kit/svg.ts'

/** A box of the diagram. `layer` 1 is the top row; larger layers are drawn below it. */
export interface DiagramNode {
  readonly id: string
  readonly lines: readonly string[]
  readonly layer: number
  readonly external?: boolean
  /** What the tooltips of the other boxes call it, when that is shorter than its lines. */
  readonly name?: string
  /** Draws the box, for one that shows more than its lines. */
  readonly own?: {
    readonly w: number
    readonly h: number
    readonly draw: (canvas: Canvas, rect: Rect, options: BoxOptions) => void
  }
}

export interface DiagramEdge {
  readonly from: string
  readonly to: string
}

/** What an arrow says. */
export interface ArrowMeaning {
  /** What the box at its start is to the box at its end, e.g. "referenced by". */
  readonly legend: string
  /** What the tooltip of a box says before the names of the boxes that its arrows lead to, and that they come from. */
  readonly to: string
  readonly from: string
}

/** An arrow leads from a Dependency to its Dependent. */
const REFERENCES: ArrowMeaning = { legend: 'referenced by', to: 'Referenced by', from: 'References' }

export interface DiagramInput {
  readonly label: string
  readonly nodes: readonly DiagramNode[]
  readonly edges: readonly DiagramEdge[]
  readonly showLayerLabels: boolean
  /** What the arrows say; without it, they lead from a Dependency to its Dependent. */
  readonly meaning?: ArrowMeaning
  /** Sentences below the boxes. */
  readonly notes?: readonly string[]
}

const LABEL_STYLE: TextStyle = 'smallStrong'
const NOTE_STYLE: TextStyle = 'smallNote'
const LINE_HEIGHT = 21
const BOX_PADDING_X = 16
const BOX_PADDING_Y = 12
const PORT_SPACING = 20
const NODE_GAP = 32
const DUMMY_WIDTH = 4
const ROUTE_GAP = 8
const MAX_ROW_WIDTH = 1100
const ROW_GAP = 72
const SAME_ROW_ARC = 26
const MARGIN = 20
const LAYER_LABEL_WIDTH = 76
const LEGEND_HEIGHT = 40
const ARROW_GAP = 2

/** The width of a box that holds these lines. */
export function boxWidth(lines: readonly string[]): number {
  return Math.ceil(Math.max(0, ...lines.map((line) => measure(line, LABEL_STYLE)))) + BOX_PADDING_X * 2
}

function compareText(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0
}

/**
 * Assigns each id a layer. An id nothing in `ids` precedes is layer 1; any other id is one layer below the lowest of
 * the ids it depends on. The ids of one dependency loop share a layer, placed as if the loop were one id.
 */
export function computeLayers(
  ids: readonly string[],
  edges: readonly { readonly from: string; readonly to: string }[],
): ReadonlyMap<string, number> {
  const known = new Set(ids)
  const dependents = new Map<string, string[]>(ids.map((id) => [id, []]))
  for (const edge of edges) {
    if (edge.from === edge.to || !known.has(edge.from) || !known.has(edge.to)) continue
    dependents.get(edge.from)?.push(edge.to)
  }
  const index = new Map<string, number>()
  const low = new Map<string, number>()
  const onStack = new Set<string>()
  const stack: string[] = []
  const component = new Map<string, number>()
  let nextIndex = 0
  let componentCount = 0
  const connect = (id: string): void => {
    index.set(id, nextIndex)
    low.set(id, nextIndex)
    nextIndex += 1
    stack.push(id)
    onStack.add(id)
    for (const next of dependents.get(id) ?? []) {
      if (!index.has(next)) {
        connect(next)
        low.set(id, Math.min(low.get(id) ?? 0, low.get(next) ?? 0))
      } else if (onStack.has(next)) {
        low.set(id, Math.min(low.get(id) ?? 0, index.get(next) ?? 0))
      }
    }
    if (low.get(id) !== index.get(id)) return
    for (;;) {
      const member = stack.pop()
      if (member === undefined) break
      onStack.delete(member)
      component.set(member, componentCount)
      if (member === id) break
    }
    componentCount += 1
  }
  for (const id of ids) if (!index.has(id)) connect(id)

  const dependencies = new Map<number, Set<number>>()
  for (const edge of edges) {
    const from = component.get(edge.from)
    const to = component.get(edge.to)
    if (from === undefined || to === undefined || from === to) continue
    const set = dependencies.get(to) ?? new Set<number>()
    set.add(from)
    dependencies.set(to, set)
  }
  const componentLayer = new Map<number, number>()
  const layerOf = (target: number): number => {
    const cached = componentLayer.get(target)
    if (cached !== undefined) return cached
    let layer = 1
    for (const dependency of dependencies.get(target) ?? []) layer = Math.max(layer, layerOf(dependency) + 1)
    componentLayer.set(target, layer)
    return layer
  }
  return new Map(ids.map((id) => [id, layerOf(component.get(id) ?? 0)]))
}

interface Item {
  readonly key: string
  readonly node: DiagramNode | undefined
  readonly row: number
  width: number
  readonly height: number
  x: number
}

interface Chain {
  readonly keys: readonly string[]
  readonly step: 1 | -1
}

interface SameRowEdge {
  readonly from: string
  readonly to: string
  readonly row: number
  readonly depth: number
}

const EXTERNAL_TEXT = 'another family'

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

/**
 * The SVG document of a drawing that a generator makes. A mistake in the layout is one of the generator, because it
 * makes every box as large as its texts.
 */
export function generatedSvg(drawing: Drawing, label: string): string {
  const [problem] = drawing.problems
  if (problem !== undefined) throw new Error(`The diagram "${label}" has a mistake in its layout: ${problem}`)
  return svgDocument(drawing, label, 'Generated by npm run docs:generate; do not edit.')
}

/** Renders the diagram as a standalone SVG document. The same input always produces the same text. */
export function renderSvgDiagram(input: DiagramInput): string {
  return generatedSvg(drawDiagram(input), input.label)
}

/** The names of the boxes that the arrows of each box lead to, and that they come from, for its tooltip. */
function tooltips(input: DiagramInput, meaning: ArrowMeaning): ReadonlyMap<string, string> {
  const names = new Map(input.nodes.map((node) => [node.id, node.name ?? node.lines.join(', ')]))
  const list = (label: string, ids: readonly string[]): readonly string[] =>
    ids.length === 0
      ? []
      : [`${label}: ${[...new Set(ids.map((id) => names.get(id) ?? id))].toSorted(compareText).join(', ')}`]
  return new Map(
    input.nodes.map(({ id }) => [
      id,
      [
        ...list(
          meaning.from,
          input.edges.filter((edge) => edge.to === id).map((edge) => edge.from),
        ),
        ...list(
          meaning.to,
          input.edges.filter((edge) => edge.from === id).map((edge) => edge.to),
        ),
      ].join('\n'),
    ]),
  )
}

/** The part of a path that leads from one point to another and is upright at both. */
function curve(fromX: number, fromY: number, toX: number, toY: number): string {
  const middle = (fromY + toY) / 2
  return `C${n(fromX)} ${n(middle)} ${n(toX)} ${n(middle)} ${n(toX)} ${n(toY)}`
}

export function drawDiagram(input: DiagramInput): Drawing {
  const meaning = input.meaning ?? REFERENCES
  const nodeWidth = (node: DiagramNode): number => node.own?.w ?? boxWidth(node.lines)
  const nodes = input.nodes.toSorted((left, right) => compareText(left.id, right.id))
  const layerNumbers = [...new Set(nodes.map((node) => node.layer))].toSorted((left, right) => left - right)
  const connected = new Set(input.edges.flatMap((edge) => [edge.from, edge.to]))
  // A layer too wide to read is drawn as several rows; only its first row carries the layer label.
  const rowLayers: { readonly layer: number; readonly first: boolean }[] = []
  const rowOfNode = new Map<string, number>()
  for (const layer of layerNumbers) {
    const members = nodes.filter((node) => node.layer === layer)
    const total = members.reduce((sum, node) => sum + nodeWidth(node) + NODE_GAP, 0)
    const rowsNeeded = Math.max(1, Math.ceil(total / MAX_ROW_WIDTH))
    const perRow = Math.ceil(members.length / rowsNeeded)
    for (const [position, node] of members.entries()) {
      if (position % perRow === 0) rowLayers.push({ layer, first: position === 0 })
      rowOfNode.set(node.id, rowLayers.length - 1)
    }
  }
  const rowCount = rowLayers.length
  const items = new Map<string, Item>()
  const rows: string[][] = rowLayers.map(() => [])

  for (const node of nodes.toSorted(
    (left, right) =>
      Number(!connected.has(left.id)) - Number(!connected.has(right.id)) || compareText(left.id, right.id),
  )) {
    const row = rowOfNode.get(node.id) ?? 0
    items.set(node.id, {
      key: node.id,
      node,
      row,
      width: nodeWidth(node),
      height: node.own?.h ?? node.lines.length * LINE_HEIGHT + BOX_PADDING_Y * 2,
      x: 0,
    })
    rows[row]?.push(node.id)
  }

  // Split every arrow into one segment per row gap, so a long arrow passes between the boxes of the rows it skips.
  const chains: Chain[] = []
  const sameRowEdges: SameRowEdge[] = []
  const sameRowCounts = new Map<number, number>()
  const edges = input.edges.toSorted(
    (left, right) => compareText(left.from, right.from) || compareText(left.to, right.to),
  )
  for (const [edgeIndex, edge] of edges.entries()) {
    const from = items.get(edge.from)
    const to = items.get(edge.to)
    if (!from || !to || from === to) continue
    if (from.row === to.row) {
      const depth = sameRowCounts.get(from.row) ?? 0
      sameRowCounts.set(from.row, depth + 1)
      sameRowEdges.push({ from: from.key, to: to.key, row: from.row, depth })
      continue
    }
    const step = to.row > from.row ? 1 : -1
    const keys = [from.key]
    for (let row = from.row + step; row !== to.row; row += step) {
      const key = `\u0000${String(edgeIndex)}:${String(row)}`
      items.set(key, { key, node: undefined, row, width: DUMMY_WIDTH, height: 0, x: 0 })
      rows[row]?.push(key)
      keys.push(key)
    }
    keys.push(to.key)
    chains.push({ keys, step })
  }

  const above = new Map<string, string[]>()
  const below = new Map<string, string[]>()
  const segments: { readonly upper: string; readonly lower: string }[] = []
  for (const chain of chains) {
    for (let position = 0; position + 1 < chain.keys.length; position += 1) {
      const first = chain.keys[position]
      const second = chain.keys[position + 1]
      if (first === undefined || second === undefined) continue
      const upper = chain.step === 1 ? first : second
      const lower = chain.step === 1 ? second : first
      segments.push({ upper, lower })
      below.set(upper, [...(below.get(upper) ?? []), lower])
      above.set(lower, [...(above.get(lower) ?? []), upper])
    }
  }

  // Order each row to reduce crossings: repeatedly sort a row by the average position of its neighbors.
  const positions = (): Map<string, number> => {
    const result = new Map<string, number>()
    for (const row of rows) for (const [position, key] of row.entries()) result.set(key, position)
    return result
  }
  const crossings = (): number => {
    const position = positions()
    let count = 0
    for (let row = 0; row + 1 < rowCount; row += 1) {
      const pairs = segments
        .filter((segment) => items.get(segment.upper)?.row === row)
        .map((segment) => [position.get(segment.upper) ?? 0, position.get(segment.lower) ?? 0] as const)
      for (const [first, [upperA, lowerA]] of pairs.entries()) {
        for (const [upperB, lowerB] of pairs.slice(first + 1)) {
          if ((upperA - upperB) * (lowerA - lowerB) < 0) count += 1
        }
      }
    }
    return count
  }
  const sortRow = (row: number, neighbors: ReadonlyMap<string, readonly string[]>): void => {
    const position = positions()
    const current = rows[row] ?? []
    const weight = new Map(
      current.map((key) => {
        const linked = (neighbors.get(key) ?? []).map((neighbor) => position.get(neighbor) ?? 0)
        return [key, linked.length > 0 ? mean(linked) : (position.get(key) ?? 0)] as const
      }),
    )
    rows[row] = current.toSorted(
      (left, right) =>
        (weight.get(left) ?? 0) - (weight.get(right) ?? 0) || (position.get(left) ?? 0) - (position.get(right) ?? 0),
    )
  }
  let bestRows = rows.map((row) => [...row])
  let bestCrossings = crossings()
  for (let sweep = 0; sweep < 24 && bestCrossings > 0; sweep += 1) {
    if (sweep % 2 === 0) for (let row = 1; row < rowCount; row += 1) sortRow(row, above)
    else for (let row = rowCount - 2; row >= 0; row -= 1) sortRow(row, below)
    const count = crossings()
    if (count < bestCrossings) {
      bestCrossings = count
      bestRows = rows.map((row) => [...row])
    }
  }
  for (const [row, keys] of bestRows.entries()) rows[row] = keys

  // Widen a box that has more arrows on one side than its label leaves room for.
  const endpointCount = new Map<string, number>()
  for (const chain of chains) {
    const first = chain.keys[0] ?? ''
    const last = chain.keys.at(-1) ?? ''
    const leaving = `${first}:${chain.step === 1 ? 'bottom' : 'top'}`
    const entering = `${last}:${chain.step === 1 ? 'top' : 'bottom'}`
    endpointCount.set(leaving, (endpointCount.get(leaving) ?? 0) + 1)
    endpointCount.set(entering, (endpointCount.get(entering) ?? 0) + 1)
  }
  for (const item of items.values()) {
    if (!item.node) continue
    const ports = Math.max(endpointCount.get(`${item.key}:top`) ?? 0, endpointCount.get(`${item.key}:bottom`) ?? 0)
    item.width = Math.max(item.width, (ports + 1) * PORT_SPACING)
  }

  // Place each row, then pull every box toward the boxes it connects to while keeping the order and the gaps.
  const separation = (left: Item, right: Item): number =>
    (left.width + right.width) / 2 +
    (left.node && right.node ? NODE_GAP : left.node || right.node ? NODE_GAP / 2 : ROUTE_GAP)
  const rowItems = (row: number): Item[] =>
    (rows[row] ?? []).flatMap((key) => {
      const item = items.get(key)
      return item ? [item] : []
    })
  for (let row = 0; row < rowCount; row += 1) {
    const current = rowItems(row)
    let cursor = 0
    for (const [position, item] of current.entries()) {
      const previous = current[position - 1]
      if (previous) cursor += separation(previous, item)
      item.x = cursor
    }
    for (const item of current) item.x -= cursor / 2
  }
  const relaxRow = (row: number): void => {
    const current = rowItems(row)
    const desired = current.map((item) => {
      const linked = [...(above.get(item.key) ?? []), ...(below.get(item.key) ?? [])].flatMap((key) => {
        const neighbor = items.get(key)
        return neighbor ? [neighbor.x] : []
      })
      return linked.length > 0 ? mean(linked) : item.x
    })
    const forward: number[] = []
    for (const [position, item] of current.entries()) {
      const previous = current[position - 1]
      const wanted = desired[position] ?? item.x
      forward.push(previous ? Math.max(wanted, (forward[position - 1] ?? 0) + separation(previous, item)) : wanted)
    }
    const backward: number[] = Array.from({ length: current.length }, () => 0)
    for (let position = current.length - 1; position >= 0; position -= 1) {
      const item = current[position]
      const next = current[position + 1]
      if (!item) continue
      const wanted = desired[position] ?? item.x
      backward[position] = next ? Math.min(wanted, (backward[position + 1] ?? 0) - separation(item, next)) : wanted
    }
    for (const [position, item] of current.entries()) {
      item.x = ((forward[position] ?? item.x) + (backward[position] ?? item.x)) / 2
    }
  }
  for (let sweep = 0; sweep < 12; sweep += 1) {
    if (sweep % 2 === 0) for (let row = 1; row < rowCount; row += 1) relaxRow(row)
    else for (let row = rowCount - 2; row >= 0; row -= 1) relaxRow(row)
  }

  const contentLeft = MARGIN + (input.showLayerLabels ? LAYER_LABEL_WIDTH : 0)
  const allItems = [...items.values()]
  const minimumLeft = Math.min(...allItems.map((item) => item.x - item.width / 2))
  for (const item of allItems) item.x += contentLeft - minimumLeft
  const contentRight = Math.max(...allItems.map((item) => item.x + item.width / 2))

  const rowTop: number[] = []
  const rowHeight: number[] = []
  let cursorY = MARGIN + LEGEND_HEIGHT
  for (let row = 0; row < rowCount; row += 1) {
    const height = Math.max(0, ...rowItems(row).map((item) => item.height))
    rowTop.push(cursorY)
    rowHeight.push(height)
    const arcs = sameRowCounts.get(row) ?? 0
    cursorY += height + (row + 1 < rowCount ? ROW_GAP : 0) + (arcs > 0 ? SAME_ROW_ARC + arcs * 8 : 0)
  }
  const top = (item: Item): number => (rowTop[item.row] ?? 0) + ((rowHeight[item.row] ?? 0) - item.height) / 2
  const bottom = (item: Item): number => top(item) + item.height

  // Spread the arrows along each box edge in the order of where they come from or go to.
  const portX = new Map<string, number>()
  const portGroups = new Map<string, { readonly chain: number; readonly other: number }[]>()
  for (const [chainIndex, chain] of chains.entries()) {
    const first = chain.keys[0] ?? ''
    const last = chain.keys.at(-1) ?? ''
    const afterFirst = items.get(chain.keys[1] ?? '')?.x ?? 0
    const beforeLast = items.get(chain.keys.at(-2) ?? '')?.x ?? 0
    const leaving = `${first}:${chain.step === 1 ? 'bottom' : 'top'}`
    const entering = `${last}:${chain.step === 1 ? 'top' : 'bottom'}`
    portGroups.set(leaving, [...(portGroups.get(leaving) ?? []), { chain: chainIndex, other: afterFirst }])
    portGroups.set(entering, [...(portGroups.get(entering) ?? []), { chain: chainIndex, other: beforeLast }])
  }
  for (const [group, ports] of portGroups) {
    const item = items.get(group.slice(0, group.lastIndexOf(':')))
    if (!item) continue
    const sorted = ports.toSorted((left, right) => left.other - right.other || left.chain - right.chain)
    for (const [position, port] of sorted.entries()) {
      const x = item.x - item.width / 2 + (item.width * (position + 1)) / (sorted.length + 1)
      portX.set(`${group}:${String(port.chain)}`, x)
    }
  }

  const arrowText = measure(meaning.legend, NOTE_STYLE)
  const hasArrows = chains.length > 0 || sameRowEdges.length > 0
  const hasExternal = nodes.some((node) => node.external === true)
  const externalX = MARGIN + (hasArrows ? 42 + arrowText + 30 : 0)
  const legendRight = externalX + (hasExternal ? 40 + measure(EXTERNAL_TEXT, NOTE_STYLE) : 0)
  const notes = input.notes ?? []
  const notesRight = MARGIN + Math.max(0, ...notes.map((note) => measure(note, NOTE_STYLE)))
  const notesHeight = notes.length === 0 ? 0 : 16 + notes.length * LINE_HEIGHT
  const canvas = new Canvas(
    Math.ceil(Math.max(contentRight, legendRight, notesRight) + MARGIN),
    Math.ceil(cursorY + notesHeight + MARGIN),
  )

  for (const [chainIndex, chain] of chains.entries()) {
    const from = items.get(chain.keys[0] ?? '')
    const to = items.get(chain.keys.at(-1) ?? '')
    if (!from || !to) continue
    const down = chain.step === 1
    let x = portX.get(`${from.key}:${down ? 'bottom' : 'top'}:${String(chainIndex)}`) ?? from.x
    let y = down ? bottom(from) : top(from)
    const parts = [`M${n(x)} ${n(y)}`]
    for (const key of chain.keys.slice(1, -1)) {
      const dummy = items.get(key)
      if (!dummy) continue
      const bandTop = rowTop[dummy.row] ?? 0
      const bandBottom = bandTop + (rowHeight[dummy.row] ?? 0)
      parts.push(curve(x, y, dummy.x, down ? bandTop : bandBottom))
      x = dummy.x
      y = down ? bandBottom : bandTop
      parts.push(`V${n(y)}`)
    }
    const tip = {
      x: portX.get(`${to.key}:${down ? 'top' : 'bottom'}:${String(chainIndex)}`) ?? to.x,
      y: down ? top(to) - ARROW_GAP : bottom(to) + ARROW_GAP,
    }
    parts.push(curve(x, y, tip.x, tip.y + (down ? 1 - LINK_HEAD : LINK_HEAD - 1)))
    canvas.link({ from: from.key, to: to.key, d: parts.join(''), tip, down })
  }
  for (const edge of sameRowEdges) {
    const from = items.get(edge.from)
    const to = items.get(edge.to)
    if (!from || !to) continue
    const direction = to.x > from.x ? 1 : -1
    const startX = from.x + (direction * from.width) / 4
    const endX = to.x - (direction * to.width) / 4
    const startY = bottom(from)
    const tip = { x: endX, y: bottom(to) + ARROW_GAP }
    const endY = tip.y + LINK_HEAD - 1
    const dip = Math.max(startY, endY) + SAME_ROW_ARC + edge.depth * 8
    const d = `M${n(startX)} ${n(startY)}C${n(startX)} ${n(dip)} ${n(endX)} ${n(dip)} ${n(endX)} ${n(endY)}`
    canvas.link({ from: from.key, to: to.key, d, tip, down: false })
  }

  const legendLine = MARGIN + 13
  if (hasArrows) {
    canvas.path(`M${n(MARGIN)} ${n(legendLine - 5)}h${n(34 - LINK_HEAD)}`, 'link')
    canvas.path(
      `M${n(MARGIN + 34)} ${n(legendLine - 5)}l${n(-LINK_HEAD)} ${n(-LINK_HEAD / 2)}v${n(LINK_HEAD)}Z`,
      'linkHead',
    )
    canvas.text(MARGIN + 42, legendLine, meaning.legend, NOTE_STYLE, { silent: true })
  }
  if (hasExternal) {
    canvas.box({ x: externalX, y: legendLine - 14, w: 30, h: 18 }, 'apart')
    canvas.text(externalX + 40, legendLine, EXTERNAL_TEXT, NOTE_STYLE, { silent: true })
  }

  if (input.showLayerLabels) {
    for (const [row, { layer, first }] of rowLayers.entries()) {
      const middle = (rowTop[row] ?? 0) + (rowHeight[row] ?? 0) / 2
      if (first) canvas.text(MARGIN, middle + 5, `Layer ${String(layer)}`, NOTE_STYLE)
      if (row + 1 < rowCount && rowLayers[row + 1]?.first === true) {
        const ruleY = (rowTop[row] ?? 0) + (rowHeight[row] ?? 0) + ROW_GAP / 2
        canvas.path(`M${n(MARGIN)} ${n(ruleY)}h${n(LAYER_LABEL_WIDTH - 20)}`, 'grid')
      }
    }
  }

  const tips = tooltips(input, meaning)
  for (const row of rows) {
    for (const key of row) {
      const item = items.get(key)
      if (!item?.node) continue
      const { node } = item
      const rect: Rect = { x: item.x - item.width / 2, y: top(item), w: item.width, h: item.height }
      const tip = tips.get(node.id) ?? ''
      const options = tip === '' ? {} : { tip, id: node.id }
      if (node.own) {
        node.own.draw(canvas, rect, options)
        continue
      }
      canvas.box(rect, node.external === true ? 'apart' : 'box', options)
      for (const [lineIndex, line] of node.lines.entries()) {
        const baseline = rect.y + BOX_PADDING_Y + lineIndex * LINE_HEIGHT + 16
        canvas.text(item.x, baseline, line, LABEL_STYLE, { anchor: 'middle' })
      }
    }
  }
  for (const [index, note] of notes.entries()) {
    canvas.text(MARGIN, cursorY + 16 + (index + 1) * LINE_HEIGHT - 5, note, NOTE_STYLE)
  }
  return canvas.finish()
}
