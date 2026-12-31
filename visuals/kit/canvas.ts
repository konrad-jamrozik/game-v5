import { TEXT_LOOKS, type ColorName, type ShapeStyle, type TextStyle } from './look.ts'
import { CHARACTERS, WIDTHS, type Face } from './widths.ts'

export interface Point {
  readonly x: number
  readonly y: number
}

export interface Rect extends Point {
  readonly w: number
  readonly h: number
}

/** A finished drawing, without the `<svg>` element around it. */
export interface Drawing {
  readonly width: number
  readonly height: number
  /** The size of its smallest text, which decides how small a page may show the drawing. */
  readonly smallestText: number
  /** What the drawing says, one entry for all lines of a text that belong together. */
  readonly statements: readonly string[]
  /** What is wrong with its layout, e.g. a text that leaves its box. */
  readonly problems: readonly string[]
  /** The names of the styles it uses. */
  readonly styles: ReadonlySet<string>
  readonly body: string
}

export type Anchor = 'start' | 'middle' | 'end'

export interface TextOptions {
  readonly anchor?: Anchor
  readonly color?: ColorName
  /** The distance from line to line, in pixels. */
  readonly leading?: number
  /** True for what no words have to repeat, i.e. the scale of an axis, the legend, and a value from the table of numbers. */
  readonly silent?: boolean
  /** True for a text that stands on grid lines, which then stop short of its letters. */
  readonly halo?: boolean
}

export interface ShapeOptions {
  /** What a reader sees when they point at the shape. */
  readonly tip?: string
}

export interface BoxOptions extends ShapeOptions {
  /** The least distance between the border and a text in the box. */
  readonly padding?: number
  /** True when lines may run through the box, e.g. because it holds other boxes. */
  readonly open?: boolean
  /** The radius of its corners. */
  readonly radius?: number
  /** The ID by which the links of the drawing name the box. */
  readonly id?: string
}

export interface PathOptions extends ShapeOptions {
  /** True for a shape behind everything else. */
  readonly ground?: boolean
  /** The part of the drawing that no text may touch because of the shape. */
  readonly apart?: Rect
}

export type LineKind = 'go' | 'back' | 'info'

/** One of many lines that lead from box to box. */
export interface LinkOptions {
  /** The IDs of the boxes at its start and at its end. */
  readonly from: string
  readonly to: string
  /** Its path up to the arrowhead, as an SVG document holds it. */
  readonly d: string
  /** Where it ends, and whether it comes from above or from below. */
  readonly tip: Point
  readonly down: boolean
}

/** Barlow moves many pairs of letters closer together, so a text is about this much narrower than its letters. */
const KERNING = 0.985
const CAP_HEIGHT = 0.71
const DESCENT = 0.21
export const HEAD_LENGTH = 11
export const HEAD_WIDTH = 10
/** The free space between the tip of an arrow and what it points at. */
export const TIP_GAP = 2
/** How wide and how high the circle of a question mark is. */
export const QUESTION_SIZE = 18
/** The length and the width of the arrowhead of a link. */
export const LINK_HEAD = 9

/** The width of `text` in pixels. */
export function measure(text: string, style: TextStyle): number {
  const { face, size } = TEXT_LOOKS[style]
  return measureFace(text, face, size)
}

function measureFace(text: string, face: Face, size: number): number {
  let thousandths = 0
  for (const character of text) {
    const index = CHARACTERS.indexOf(character)
    const width = index < 0 ? undefined : WIDTHS[face][index]
    if (width === undefined) throw new Error(`The fonts of a drawing have no "${character}", as in "${text}".`)
    thousandths += width
  }
  return (thousandths * size * (face.startsWith('num') ? 1 : KERNING)) / 1000
}

/** Splits `text` into lines no wider than `width`. */
export function wrap(text: string, style: TextStyle, width: number): readonly string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const longer = line === '' ? word : `${line} ${word}`
    if (line !== '' && measure(longer, style) > width) {
      lines.push(line)
      line = word
    } else {
      line = longer
    }
  }
  return line === '' ? lines : [...lines, line]
}

export function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** A number as an SVG document holds it. */
export function n(value: number): string {
  return String(Math.round(value * 10) / 10)
}

interface PlacedText {
  readonly text: string
  readonly rect: Rect
}

interface PlacedBox {
  readonly rect: Rect
  readonly padding: number
  readonly open: boolean
}

interface Segment {
  readonly from: Point
  readonly to: Point
}

function grow(rect: Rect, by: number): Rect {
  return { x: rect.x - by, y: rect.y - by, w: rect.w + 2 * by, h: rect.h + 2 * by }
}

function overlaps(left: Rect, right: Rect): boolean {
  return (
    left.x < right.x + right.w && right.x < left.x + left.w && left.y < right.y + right.h && right.y < left.y + left.h
  )
}

function contains(outer: Rect, inner: Rect): boolean {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.w <= outer.x + outer.w &&
    inner.y + inner.h <= outer.y + outer.h
  )
}

/** Whether any part of the segment lies inside the rectangle. */
function crosses(segment: Segment, rect: Rect): boolean {
  const { from, to } = segment
  let start = 0
  let end = 1
  const clip = (delta: number, distance: number): boolean => {
    if (delta === 0) return distance > 0
    const at = distance / delta
    if (delta < 0) start = Math.max(start, at)
    else end = Math.min(end, at)
    return start < end
  }
  return (
    clip(from.x - to.x, from.x - rect.x) &&
    clip(to.x - from.x, rect.x + rect.w - from.x) &&
    clip(from.y - to.y, from.y - rect.y) &&
    clip(to.y - from.y, rect.y + rect.h - from.y)
  )
}

/**
 * Collects the shapes and texts of one drawing, paints them in the order ground, lines, boxes, readouts, marks, texts,
 * and finds what is wrong with the layout, so that nobody has to look for it.
 */
export class Canvas {
  readonly width: number
  readonly height: number
  readonly #ground: string[] = []
  readonly #lines: string[] = []
  readonly #boxes: string[] = []
  readonly #readouts: string[] = []
  readonly #marks: string[] = []
  readonly #words: string[] = []
  readonly #texts: PlacedText[] = []
  readonly #obstacles: PlacedBox[] = []
  readonly #segments: Segment[] = []
  readonly #statements: string[] = []
  readonly #styles = new Set<string>()
  #smallestText = Number.POSITIVE_INFINITY

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
  }

  #class(...names: readonly string[]): string {
    for (const name of names) this.#styles.add(name)
    return names.map((name) => `v-${name}`).join(' ')
  }

  /** Writes one line, or several lines that belong together, with the baseline of the first line at `y`. */
  text(x: number, y: number, text: string | readonly string[], style: TextStyle, options: TextOptions = {}): void {
    const lines = typeof text === 'string' ? [text] : text
    const { size } = TEXT_LOOKS[style]
    const anchor = options.anchor ?? 'start'
    const leading = options.leading ?? Math.round(size * 1.22)
    const names = [
      style,
      ...(anchor === 'start' ? [] : [anchor]),
      ...(options.halo === true ? ['halo'] : []),
      ...(options.color ? [`ink-${options.color}`] : []),
    ]
    this.#smallestText = Math.min(this.#smallestText, size)
    if (options.silent !== true) this.#statements.push(lines.join(' '))
    for (const [index, line] of lines.entries()) {
      const width = measure(line, style)
      const baseline = y + index * leading
      const left = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2
      this.#texts.push({
        text: line,
        rect: {
          x: left,
          y: baseline - CAP_HEIGHT * size,
          w: width,
          h: (CAP_HEIGHT + (/[gjpqy,;()|Q]/.test(line) ? DESCENT : 0)) * size,
        },
      })
      this.#words.push(
        `<text class="${this.#class(...names)}" x="${n(x)}" y="${n(baseline)}" textLength="${n(width)}" lengthAdjust="spacingAndGlyphs">${escapeXml(line)}</text>`,
      )
    }
  }

  /** Draws a rectangle that texts are either inside of or apart from, and that no line runs through unless it is open. */
  box(rect: Rect, style: ShapeStyle, options: BoxOptions = {}): Rect {
    this.#obstacles.push({ rect, padding: options.padding ?? 10, open: options.open ?? false })
    const target = options.open === true ? this.#ground : this.#boxes
    target.push(this.#shape(this.#rectangle(rect, style, options.radius), options.tip, options.id))
    return rect
  }

  /** Draws a rectangle behind everything, over which anything may stand. */
  area(rect: Rect, style: ShapeStyle, options: ShapeOptions = {}): void {
    this.#ground.push(this.#shape(this.#rectangle(rect, style), options.tip))
  }

  #rectangle(rect: Rect, style: ShapeStyle, radius?: number): string {
    // A border is painted half inside and half outside a rectangle; moving it inwards keeps the drawing as large as said.
    const border = style === 'designer' ? 2 : style === 'both' || style === 'chosen' ? 1.5 : 0.75
    const inset = /stroke:/.test(this.#declarations(style)) ? border : 0
    return `<rect class="${this.#class(style)}" x="${n(rect.x + inset)}" y="${n(rect.y + inset)}" width="${n(rect.w - 2 * inset)}" height="${n(rect.h - 2 * inset)}"${radius === undefined ? '' : ` rx="${n(radius)}"`}/>`
  }

  #declarations(style: ShapeStyle): string {
    return BORDERED.has(style) ? 'stroke:' : ''
  }

  #shape(markup: string, tip: string | undefined, id?: string): string {
    if (tip === undefined) return markup
    const name = id === undefined ? '' : ` data-id="${escapeXml(id)}"`
    return `<g class="v-tip"${name}><title>${escapeXml(tip)}</title>${markup}</g>`
  }

  /** Draws a line through `points`, which no text may touch. */
  line(points: readonly Point[], style: ShapeStyle, options: { readonly free?: boolean } = {}): void {
    for (const [index, to] of points.entries()) {
      const from = points[index - 1]
      if (from !== undefined && options.free !== true) this.#segments.push({ from, to })
    }
    this.#lines.push(`<path class="${this.#class(style)}" d="${pathOf(points)}"/>`)
  }

  /** Draws a line through `points` with an arrowhead at its end, and at its start too when `both` is given. */
  arrow(points: readonly Point[], kind: LineKind = 'go', options: { readonly both?: boolean } = {}): void {
    const heads: string[] = []
    const shorten = (path: readonly Point[]): readonly Point[] => {
      const tip = path.at(-1)
      const before = path.at(-2)
      if (tip === undefined || before === undefined) throw new Error('An arrow needs at least two points.')
      const length = Math.hypot(tip.x - before.x, tip.y - before.y)
      const unit = { x: (tip.x - before.x) / length, y: (tip.y - before.y) / length }
      const at = (distance: number, side: number): Point => ({
        x: tip.x - unit.x * distance - unit.y * side,
        y: tip.y - unit.y * distance + unit.x * side,
      })
      const base = TIP_GAP + HEAD_LENGTH
      heads.push(
        `<path class="${this.#class(`${kind}Head`)}" d="${pathOf([at(TIP_GAP, 0), at(base, HEAD_WIDTH / 2), at(base, -HEAD_WIDTH / 2)])}Z"/>`,
      )
      return [...path.slice(0, -1), at(base - 1, 0)]
    }
    for (const [index, to] of points.entries()) {
      const from = points[index - 1]
      if (from !== undefined) this.#segments.push({ from, to })
    }
    let path = shorten(points)
    if (options.both === true) path = shorten(path.toReversed()).toReversed()
    this.#lines.push(`<path class="${this.#class(kind)}" d="${pathOf(path)}"/>`, ...heads)
  }

  /**
   * Draws a link behind the boxes; nothing is checked against it. A page brings out the links of a box while the reader
   * points at the box.
   */
  link({ from, to, d, tip, down }: LinkOptions): void {
    const base = tip.y + (down ? -LINK_HEAD : LINK_HEAD)
    const half = LINK_HEAD / 2
    const head = `M${n(tip.x - half)} ${n(base)}h${n(LINK_HEAD)}L${n(tip.x)} ${n(tip.y)}Z`
    this.#ground.push(
      `<g data-ends="${escapeXml(`${from} ${to}`)}"><path class="${this.#class('link')}" d="${d}"/><path class="${this.#class('linkHead')}" d="${head}"/></g>`,
    )
  }

  /** Draws a circle that no text touches. */
  dot(center: Point, radius: number, style: ShapeStyle, options: ShapeOptions = {}): void {
    this.#obstacles.push({
      rect: { x: center.x - radius, y: center.y - radius, w: 2 * radius, h: 2 * radius },
      padding: 0,
      open: true,
    })
    const circle = `<circle class="${this.#class(style)}" cx="${n(center.x)}" cy="${n(center.y)}" r="${n(radius)}"/>`
    const hit = `<circle class="${this.#class('hit')}" cx="${n(center.x)}" cy="${n(center.y)}" r="${n(radius + 6)}"/>`
    this.#marks.push(options.tip === undefined ? circle : this.#shape(circle + hit, options.tip))
  }

  /**
   * Draws a question mark in a circle beside `name`. On a page it is a link to `url`, i.e. to what the name means
   * exactly, and tells the beginning of that when the reader points at it. `url` is as the document of the drawing has it.
   */
  question({ x, y }: Point, name: string, url: string): void {
    const radius = QUESTION_SIZE / 2
    this.#obstacles.push({
      rect: { x: x - radius, y: y - radius, w: QUESTION_SIZE, h: QUESTION_SIZE },
      padding: 0,
      open: true,
    })
    const circle = (style: ShapeStyle, r: number): string =>
      `<circle class="${this.#class(style)}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`
    const baseline = y + (CAP_HEIGHT * TEXT_LOOKS.smallNote.size) / 2
    const mark = `<text class="${this.#class('smallNote', 'middle')}" x="${n(x)}" y="${n(baseline)}">?</text>`
    this.#marks.push(
      `<g class="ask" data-href="${escapeXml(url)}" data-name="${escapeXml(name)}">${circle('hit', radius + 6)}${circle('ask', radius)}${mark}</g>`,
    )
  }

  /** Lets a reader who points anywhere in `rect` see `tip`, and a line at `x` that shows what it is about. */
  readout(rect: Rect, x: number, tip: string): void {
    const place = `<rect class="${this.#class('hit')}" x="${n(rect.x)}" y="${n(rect.y)}" width="${n(rect.w)}" height="${n(rect.h)}"/>`
    const line = `<path class="${this.#class('cross')}" d="M${n(x)} ${n(rect.y)}v${n(rect.h)}"/>`
    this.#readouts.push(this.#shape(place + line, tip))
  }

  /** Draws any other shape, which nothing is checked against but the texts that must stay out of `apart`. */
  path(d: string, style: ShapeStyle, options: PathOptions = {}): void {
    if (options.apart !== undefined) this.#obstacles.push({ rect: options.apart, padding: 0, open: true })
    const target = options.ground === true ? this.#ground : this.#marks
    target.push(this.#shape(`<path class="${this.#class(style)}" d="${d}"/>`, options.tip))
  }

  #problems(): readonly string[] {
    const problems: string[] = []
    const canvas: Rect = { x: 4, y: 4, w: this.width - 8, h: this.height - 8 }
    for (const [index, { text, rect }] of this.#texts.entries()) {
      if (!contains(canvas, rect)) problems.push(`"${text}" leaves the drawing.`)
      for (const other of this.#texts.slice(index + 1)) {
        if (overlaps(grow(rect, 1), other.rect)) problems.push(`"${text}" touches "${other.text}".`)
      }
      for (const box of this.#obstacles) {
        if (contains(grow(box.rect, 0.5 - box.padding), rect)) continue
        if (!overlaps(grow(rect, 2), box.rect)) continue
        const where = `at ${n(box.rect.x)}, ${n(box.rect.y)}, ${n(box.rect.w)} wide and ${n(box.rect.h)} high`
        const over = rect.x + rect.w + box.padding - (box.rect.x + box.rect.w)
        const by = over > 0 ? `, by ${n(over)} on the right` : ''
        problems.push(`"${text}" does not fit into or beside the box ${where}${by}.`)
      }
      if (this.#segments.some((segment) => crosses(segment, grow(rect, 3)))) {
        problems.push(`"${text}" touches a line.`)
      }
    }
    for (const { from, to } of this.#segments) {
      for (const box of this.#obstacles) {
        if (box.open || !crosses({ from, to }, grow(box.rect, -4))) continue
        problems.push(
          `The line from ${n(from.x)}, ${n(from.y)} to ${n(to.x)}, ${n(to.y)} runs through the box at ${n(box.rect.x)}, ${n(box.rect.y)}.`,
        )
      }
      for (const { x, y } of [from, to]) {
        if (x < 0 || y < 0 || x > this.width || y > this.height) {
          problems.push(`The line at ${n(x)}, ${n(y)} leaves the drawing.`)
        }
      }
    }
    for (const { rect } of this.#obstacles) {
      if (!contains({ x: 0, y: 0, w: this.width, h: this.height }, rect)) {
        problems.push(`The box at ${n(rect.x)}, ${n(rect.y)} leaves the drawing.`)
      }
    }
    return problems
  }

  finish(): Drawing {
    return {
      width: this.width,
      height: this.height,
      smallestText: this.#smallestText,
      statements: this.#statements,
      problems: this.#problems(),
      styles: this.#styles,
      body: [...this.#ground, ...this.#lines, ...this.#boxes, ...this.#readouts, ...this.#marks, ...this.#words].join(
        '\n',
      ),
    }
  }
}

const BORDERED: ReadonlySet<ShapeStyle> = new Set<ShapeStyle>([
  'designer',
  'both',
  'agent',
  'box',
  'strongBox',
  'quietBox',
  'apart',
  'chosen',
  'outline',
  'partlyOpen',
])

function pathOf(points: readonly Point[]): string {
  let previous: Point | undefined
  let path = ''
  for (const point of points) {
    if (previous === undefined) path += `M${n(point.x)} ${n(point.y)}`
    else if (n(previous.y) === n(point.y)) path += `H${n(point.x)}`
    else if (n(previous.x) === n(point.x)) path += `V${n(point.y)}`
    else path += `L${n(point.x)} ${n(point.y)}`
    previous = point
  }
  return path
}
