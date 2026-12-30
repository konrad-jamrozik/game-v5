import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { across, bottom, end, left, right, top } from '../kit/flow.ts'

export default function session(): Drawing {
  const canvas = new Canvas(1060, 388)
  const state = (x: number, title: string, text: string): Rect => {
    const rect = canvas.box({ x, y: 96, w: 240, h: 88 }, 'box')
    canvas.text(x + 120, 134, title, 'title', { anchor: 'middle' })
    canvas.text(x + 120, 162, text, 'note', { anchor: 'middle' })
    return rect
  }
  const starts = end(canvas, { x: 20, y: 115, w: 170, h: 50 }, 'The game starts')
  const menu = state(262, 'Main menu', 'no Current campaign')
  const current = state(760, 'Current campaign', 'the Session plays it')
  const exits = end(canvas, { x: 546, y: 284, w: 170, h: 50 }, 'The game exits')

  canvas.arrow([right(starts), left(menu)])
  canvas.arrow([right(menu, 28), left(current, 28)])
  canvas.text(631, 113, 'create or load', 'note', { anchor: 'middle' })
  canvas.arrow([left(current, 60), right(menu, 60)], 'back')
  canvas.text(631, 178, 'close', 'note', { anchor: 'middle' })
  canvas.arrow(across(top(current, 60), 46, top(current, 180)))
  canvas.text(880, 34, 'create or load another', 'note', { anchor: 'middle' })
  canvas.arrow([bottom(menu), { x: 382, y: 309 }, left(exits)])
  canvas.arrow([bottom(current), { x: 880, y: 309 }, right(exits)])
  canvas.text(631, 366, 'The Session ends, and nothing it holds is persisted.', 'note', { anchor: 'middle' })
  return canvas.finish()
}
