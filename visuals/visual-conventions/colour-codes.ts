import { Canvas, n, type Drawing, type LineKind, type Rect } from '../kit/canvas.ts'
import type { Decider } from '../kit/flow.ts'
import type { ColorName, ShapeStyle } from '../kit/look.ts'

const WIDTH = 1040
const GAP = 16
const PADDING = 24

/** Draws the ground of one code, with its name and with the Visuals that use it. */
function card(canvas: Canvas, rect: Rect, name: string, use: string): void {
  canvas.area(rect, 'group')
  canvas.text(rect.x + PADDING, rect.y + 38, name, 'title')
  canvas.text(rect.x + PADDING, rect.y + 64, use, 'note')
}

function deciders(canvas: Canvas, y: number): void {
  const entries: readonly (readonly [Decider, string])[] = [
    ['designer', 'the Game designer'],
    ['both', 'both together'],
    ['agent', 'an LLM alone'],
  ]
  for (const [index, [by, text]] of entries.entries()) {
    const rect = canvas.box({ x: 316 + index * 236, y, w: 212, h: 62 }, by, { padding: 8 })
    canvas.text(rect.x + rect.w / 2, y + 38, text, 'body', { anchor: 'middle' })
  }
}

function lines(canvas: Canvas, y: number): void {
  const entries: readonly (readonly [LineKind, string])[] = [
    ['go', 'the next step'],
    ['back', 'a way back'],
    ['info', 'only information'],
  ]
  for (const [index, [kind, text]] of entries.entries()) {
    const x = 316 + index * 236
    canvas.arrow(
      [
        { x, y },
        { x: x + 64, y },
      ],
      kind,
    )
    canvas.text(x + 76, y + 6, text, 'body')
  }
}

export default function colourCodes(): Drawing {
  const canvas = new Canvas(WIDTH, 452)
  canvas.area({ x: 0, y: 0, w: WIDTH, h: 196 }, 'group')
  canvas.text(PADDING, 48, 'A frame says who decides', 'title')
  canvas.text(PADDING, 74, 'in a flow', 'note')
  deciders(canvas, 24)
  canvas.text(PADDING, 144, 'A line says where it leads', 'title')
  canvas.text(PADDING, 170, 'in a flow', 'note')
  lines(canvas, 146)

  const y = 196 + GAP
  const w = (WIDTH - 2 * GAP) / 3
  const place = (index: number): Rect => ({ x: index * (w + GAP), y, w, h: 240 })
  const rowsOf = (index: number): { readonly x: number; readonly row: (at: number) => number } => ({
    x: place(index).x + PADDING,
    row: (at) => y + 92 + at * 46,
  })

  card(canvas, place(0), 'How strongly it holds', 'in a matrix')
  const strengths: readonly (readonly [ShapeStyle, ColorName, string])[] = [
    ['strongFill', 'strongText', 'fully'],
    ['partlyFill', 'partlyText', 'in part'],
    ['raised', 'soft', 'not at all'],
  ]
  for (const [index, [style, color, text]] of strengths.entries()) {
    const { x, row } = rowsOf(0)
    canvas.area({ x, y: row(index), w: 200, h: 38 }, style)
    canvas.text(x + 14, row(index) + 25, text, 'body', { color })
  }

  card(canvas, place(1), 'How good it is', 'in a table of results')
  const results: readonly (readonly [ShapeStyle, ColorName, string, string])[] = [
    ['goodFill', 'good', 'good', 'M0 7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z'],
    ['careFill', 'gold', 'take care', 'M7 -2l9 9l-9 9l-9 -9Z'],
    ['badFill', 'bad', 'bad', 'M0 0h14v14h-14Z'],
  ]
  for (const [index, [style, color, text, shape]] of results.entries()) {
    const { x, row } = rowsOf(1)
    canvas.path(moved(shape, x + 2, row(index) + 12), style)
    canvas.text(x + 32, row(index) + 25, text, 'body', { color })
  }

  card(canvas, place(2), 'Which series it is', 'in a chart')
  const series: readonly (readonly ['first' | 'second' | 'third', string])[] = [
    ['first', 'the first series'],
    ['second', 'the second series'],
    ['third', 'the third series'],
  ]
  for (const [index, [style, text]] of series.entries()) {
    const { x, row } = rowsOf(2)
    const middle = row(index) + 19
    canvas.line(
      [
        { x, y: middle },
        { x: x + 64, y: middle },
      ],
      style,
    )
    canvas.dot({ x: x + 32, y: middle }, 6, `${style}Dot`)
    canvas.text(x + 80, row(index) + 25, text, 'body')
  }
  return canvas.finish()
}

/** The path `shape`, whose first command is absolute and all others relative, moved by `x` and `y`. */
function moved(shape: string, x: number, y: number): string {
  return shape.replace(
    /^M(-?[\d.]+) (-?[\d.]+)/,
    (_start, left: string, top: string) => `M${n(Number(left) + x)} ${n(Number(top) + y)}`,
  )
}
