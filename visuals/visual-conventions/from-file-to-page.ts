import { Canvas, type Drawing } from '../kit/canvas.ts'
import { around, left, right, step, top } from '../kit/flow.ts'

export default function fromFileToPage(): Drawing {
  const canvas = new Canvas(1040, 328)
  const source = (y: number, title: string, text: string): ReturnType<typeof step> =>
    step(canvas, { x: 0, y, w: 256, h: 72, by: 'agent', title, text: [text], small: true })
  const words = source(12, 'Words and tables', 'a Markdown file per document')
  const drawings = source(136, 'Drawings', 'a file of code for each')
  const values = source(236, 'Values of the game', 'the game data itself')
  const draw = step(canvas, {
    x: 330,
    y: 177,
    w: 200,
    h: 90,
    by: 'agent',
    title: 'Draw',
    text: ['one command writes', 'all images'],
    small: true,
  })
  const build = step(canvas, {
    x: 604,
    y: 177,
    w: 160,
    h: 90,
    by: 'agent',
    title: 'Build',
    text: ['one command', 'builds all pages'],
    small: true,
  })
  const page = step(canvas, {
    x: 836,
    y: 172,
    w: 204,
    h: 100,
    by: 'designer',
    title: 'Specification page',
    text: ['what the Game designer', 'reads, on any device'],
    small: true,
  })
  const readers = step(canvas, {
    x: 836,
    y: 12,
    w: 204,
    h: 72,
    by: 'agent',
    title: 'LLMs and checks',
    text: ['read the Markdown file'],
    small: true,
  })
  canvas.arrow([right(words, 24), left(readers, 24)])
  canvas.arrow([right(words, 50), { x: top(build).x, y: words.y + 50 }, top(build)])
  canvas.arrow(around(right(drawings), 293, left(draw, 31)))
  canvas.arrow(around(right(values), 293, left(draw, 59)))
  canvas.arrow([right(draw), left(build)])
  canvas.arrow([right(build), left(page)])
  return canvas.finish()
}
