import { Canvas, n, wrap, type Drawing, type Point, type Rect } from '../kit/canvas.ts'
import { bottom, left, right } from '../kit/flow.ts'

const TILE = { w: 512, h: 132 }
const GAP = 16
const COLUMNS = 2
/** The size of a sketch, which stands at the left in its tile. */
const SKETCH = { w: 170, h: 100 }

type Sketch = (canvas: Canvas, at: Point) => void

const flow: Sketch = (canvas, { x, y }) => {
  const box = (index: number, style: 'designer' | 'agent'): Rect =>
    canvas.box({ x: x + index * 63, y: y + 14, w: 44, h: 32 }, style, { padding: 0 })
  const first = box(0, 'designer')
  const second = box(1, 'agent')
  const third = box(2, 'agent')
  canvas.arrow([right(first), left(second)])
  canvas.arrow([right(second), left(third)])
  const start = bottom(third)
  const end = bottom(first)
  canvas.arrow([start, { x: start.x, y: y + 84 }, { x: end.x, y: y + 84 }, end], 'back')
}

const matrix: Sketch = (canvas, { x, y }) => {
  const rows = ['spqq', 'sspq', 'qssp', 'qqss']
  for (const [row, cells] of rows.entries()) {
    for (const [index, cell] of cells.split('').entries()) {
      const style = cell === 's' ? 'strongFill' : cell === 'p' ? 'partlyFill' : 'raised'
      canvas.area({ x: x + index * 43, y: y + 3 + row * 24, w: 40, h: 21 }, style)
    }
  }
}

const timeStrip: Sketch = (canvas, { x, y }) => {
  for (const [index, [from, length]] of [
    [0, 58],
    [44, 74],
    [104, 48],
  ].entries()) {
    canvas.path(`M${n(x + (from ?? 0))} ${n(y + 8 + index * 24)}h${n(length ?? 0)}v14h-${n(length ?? 0)}Z`, 'firstFill')
  }
  canvas.arrow([
    { x, y: y + 88 },
    { x: x + SKETCH.w, y: y + 88 },
  ])
}

const chart: Sketch = (canvas, { x, y }) => {
  for (const down of [6, 34, 62]) {
    canvas.line(
      [
        { x, y: y + down },
        { x: x + SKETCH.w, y: y + down },
      ],
      'grid',
    )
  }
  canvas.line(
    [
      { x, y: y + 90 },
      { x: x + SKETCH.w, y: y + 90 },
    ],
    'base',
  )
  canvas.path(
    `M${n(x)} ${n(y + 84)}C${n(x + 60)} ${n(y + 80)} ${n(x + 90)} ${n(y + 14)} ${n(x + 170)} ${n(y + 10)}`,
    'first',
  )
  canvas.path(
    `M${n(x)} ${n(y + 72)}C${n(x + 60)} ${n(y + 66)} ${n(x + 100)} ${n(y + 60)} ${n(x + 170)} ${n(y + 46)}`,
    'second',
  )
}

const ladder: Sketch = (canvas, { x, y }) => {
  for (const [index, length] of [136, 98, 66, 40].entries()) {
    const top = y + 4 + index * 24
    canvas.text(x + 6, top + 14, String(4 - index), 'tick', { silent: true })
    canvas.path(`M${n(x + 28)} ${n(top)}h${n(length)}v18h-${n(length)}Z`, index === 1 ? 'secondFill' : 'raised')
  }
}

const comparison: Sketch = (canvas, { x, y }) => {
  for (const [index, [from, to]] of [
    [16, 108],
    [44, 88],
    [70, 156],
  ].entries()) {
    const at = y + 20 + index * 30
    const ends = [
      { x: x + (from ?? 0), y: at },
      { x: x + (to ?? 0), y: at },
    ]
    canvas.line(ends, 'join')
    for (const [series, end] of ends.entries()) canvas.dot(end, 8, series === 0 ? 'firstDot' : 'secondDot')
  }
}

const dependencies: Sketch = (canvas, { x, y }) => {
  const box = (across: number, down: number): Rect =>
    canvas.box({ x: x + across, y: y + down, w: 42, h: 20 }, 'box', { padding: 0 })
  const top = box(64, 2)
  const middle = [box(0, 40), box(64, 40), box(128, 40)]
  const low = [box(32, 78), box(96, 78)]
  const link = (from: Rect, to: Rect): void => {
    const start = bottom(from)
    canvas.path(
      `M${n(start.x)} ${n(start.y)}C${n(start.x)} ${n(start.y + 10)} ${n(to.x + to.w / 2)} ${n(to.y - 10)} ${n(to.x + to.w / 2)} ${n(to.y)}`,
      'link',
      { ground: true },
    )
  }
  for (const part of middle) link(top, part)
  for (const [from, to] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
  ]) {
    const [start, end] = [middle[from ?? 0], low[to ?? 0]]
    if (start !== undefined && end !== undefined) link(start, end)
  }
}

const tryOut: Sketch = (canvas, { x, y }) => {
  canvas.path(
    `M${n(x)} ${n(y + 62)}C${n(x + 60)} ${n(y + 60)} ${n(x + 80)} ${n(y + 8)} ${n(x + 170)} ${n(y + 6)}`,
    'first',
  )
  const at = x + 84
  canvas.line(
    [
      { x: at, y: y + 28 },
      { x: at, y: y + 80 },
    ],
    'ideal',
  )
  canvas.line(
    [
      { x, y: y + 88 },
      { x: x + SKETCH.w, y: y + 88 },
    ],
    'base',
  )
  canvas.dot({ x: at, y: y + 27 }, 6, 'firstDot')
  canvas.dot({ x: at, y: y + 88 }, 9, 'secondDot')
}

const scene: Sketch = (canvas, { x, y }) => {
  for (let across = 0; across <= SKETCH.w; across += 17) {
    canvas.path(`M${n(x + across)} ${n(y)}v102`, 'grid', { ground: true })
  }
  for (let down = 0; down <= 102; down += 17) canvas.path(`M${n(x)} ${n(y + down)}h170`, 'grid', { ground: true })
  const viewer = { x: x + 25.5, y: y + 76.5 }
  canvas.path(`M${n(viewer.x)} ${n(viewer.y)}L${n(x + 146)} ${n(y + 4)}L${n(x + 164)} ${n(y + 46)}Z`, 'secondBand')
  canvas.path(`M${n(x + 85)} ${n(y + 68)}v34`, 'strongBox')
  canvas.dot(viewer, 7.5, 'firstDot')
  canvas.path(`M${n(x + 144.5)} ${n(y + 17)}l9 15h-18Z`, 'secondFill')
}

const screen: Sketch = (canvas, { x, y }) => {
  canvas.box({ x, y, w: SKETCH.w, h: SKETCH.h }, 'outline', { open: true, padding: 0 })
  canvas.path(`M${n(x + 2)} ${n(y + 2)}h166v14h-166Z`, 'raised')
  canvas.path(`M${n(x + 8)} ${n(y + 24)}h44v68h-44Z`, 'raised')
  for (const down of [26, 40, 54])
    canvas.path(`M${n(x + 62)} ${n(y + down)}h${n(down === 54 ? 60 : 98)}v5h-${n(down === 54 ? 60 : 98)}Z`, 'raised')
  canvas.path(`M${n(x + 122)} ${n(y + 76)}h38v16h-38Z`, 'secondFill')
}

const KINDS: readonly (readonly [name: string, question: string, sketch: Sketch])[] = [
  ['Flow', 'Who does what, in which order, and which ways lead back?', flow],
  ['Matrix', 'What holds in which case?', matrix],
  ['Time strip', 'What comes when, and how long does it take?', timeStrip],
  ['Chart', 'How much is it, and how does it change?', chart],
  ['Ladder', 'Which levels does a scale have, and what is each called?', ladder],
  ['Comparison', 'How do two things beside each other differ?', comparison],
  ['Dependencies', 'What depends on what?', dependencies],
  ['Try-out', 'What happens when I move something myself?', tryOut],
  ['Scene', 'Who stands where, seen from above or from the side?', scene],
  ['Picture of a screen', 'How does the game itself look?', screen],
]

export default function kinds(): Drawing {
  const rows = Math.ceil(KINDS.length / COLUMNS)
  const canvas = new Canvas(COLUMNS * TILE.w + GAP, rows * TILE.h + (rows - 1) * GAP)
  for (const [index, [name, question, sketch]] of KINDS.entries()) {
    const x = (index % COLUMNS) * (TILE.w + GAP)
    const y = Math.floor(index / COLUMNS) * (TILE.h + GAP)
    canvas.area({ x, y, ...TILE }, 'group')
    sketch(canvas, { x: x + 20, y: y + 16 })
    const textX = x + 20 + SKETCH.w + 28
    const lines = wrap(question, 'note', TILE.w - (textX - x) - 20)
    const first = y + (lines.length > 1 ? 50 : 60)
    canvas.text(textX, first, name, 'title')
    canvas.text(textX, first + 28, lines, 'note', { leading: 23 })
  }
  return canvas.finish()
}
