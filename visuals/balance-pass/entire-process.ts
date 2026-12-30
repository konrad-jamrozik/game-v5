import { Canvas, type Drawing, type Rect } from '../kit/canvas.ts'
import { across, bottom, end, flowKey, lane, left, right, step, top, type Decider } from '../kit/flow.ts'

const WIDTH = 1160
const BOX_WIDTH = 196
const BOX_HEIGHT = 96
/** The boxes of the Game designer have room for what is planned. */
const DESIGNER_HEIGHT = 152
const COLUMN = BOX_WIDTH + 37

export default function entireProcess(): Drawing {
  const canvas = new Canvas(WIDTH, 862)
  lane(canvas, { x: 0, y: 0, w: WIDTH, h: 318 }, 'The Game designer')
  lane(canvas, { x: 0, y: 424, w: WIDTH, h: 392 }, 'The agent')

  const box = (
    column: number,
    y: number,
    by: Decider,
    title: string,
    text: readonly string[],
    planned?: string,
  ): Rect => {
    const h = by === 'designer' ? DESIGNER_HEIGHT : BOX_HEIGHT
    const rect = { x: 16 + column * COLUMN, y, w: BOX_WIDTH, h }
    return step(canvas, { ...rect, by, title, text, small: true, ...(planned === undefined ? {} : { planned }) })
  }
  const open = box(
    0,
    148,
    'designer',
    'Open the report',
    ['what was found, and', 'what is suggested'],
    'opened on the Values screen',
  )
  const decide = box(1, 148, 'designer', 'Decide', ['what goes into', 'the game'])
  const look = box(
    2,
    148,
    'designer',
    'Look and change',
    ['any value on the', 'Values screen'],
    'Variants from the agent',
  )
  const save = box(
    3,
    148,
    'designer',
    'Save a Variant',
    ['with what is', 'worth trying'],
    'a tick for what is to be tried',
  )
  const approve = box(4, 148, 'designer', 'Approve', ['the Balancing request', 'with levels and time'])
  const report = box(0, 470, 'agent', 'Report', ['always the', 'same parts'])
  const into = box(1, 470, 'agent', 'Into the game', ['by the apply skill,', 'only on their word'])
  const ask = box(3, 470, 'agent', 'Ask', ['with a Balancing', 'request'])
  const measure = box(4, 470, 'agent', 'Measure', ['the game as it is'])
  const confirm = box(3, 640, 'agent', 'Confirm', ['with other seeds'])
  const tryOut = box(4, 640, 'agent', 'Try out', ['each Variant goes', 'through three gates'])

  canvas.arrow([right(open), left(decide)])
  canvas.arrow([right(decide), left(look)])
  canvas.arrow([right(look), left(save)])
  const balanced = end(canvas, { x: decide.x, y: 34, w: BOX_WIDTH, h: 46 }, 'The game is balanced')
  canvas.arrow([top(decide, 48), bottom(balanced, 48)])
  canvas.text(decide.x + 62, 109, ['every target holds,', 'and it is fun'], 'smallNote')

  canvas.arrow([top(report, 110), bottom(open, 110)])
  canvas.text(open.x + 124, 356, ['findings, charts,', 'and suggestions'], 'smallNote')
  canvas.arrow([bottom(decide, 48), top(into, 48)])
  canvas.text(decide.x + 62, 356, ['a Variant that was', 'tried convinces them'], 'smallNote')
  canvas.arrow([bottom(save, 48), top(ask, 48)])
  canvas.text(save.x + 62, 356, ['what is to', 'be tried'], 'smallNote')
  canvas.arrow(across(top(ask, 166), 402, bottom(approve, 40)))
  canvas.arrow([bottom(approve, 100), top(measure, 100)])
  canvas.text(approve.x + 113, 375, 'yes', 'smallNote')
  canvas.arrow([bottom(measure, 100), top(tryOut, 100)])
  canvas.arrow([left(tryOut), right(confirm)])
  canvas.arrow(across(bottom(into, 48), 604, bottom(measure, 40)))
  canvas.text(into.x + 62, 594, 'the game has changed, so it is measured again', 'smallNote')

  // The three loops, from the shortest to the longest.
  canvas.arrow(across(top(look, 50), 122, top(look, 146)), 'back')
  canvas.text(look.x + 98, 70, 'In seconds', 'name', { anchor: 'middle' })
  canvas.text(look.x + 98, 92, ['change a value,', 'see the estimate'], 'smallNote', { anchor: 'middle', leading: 19 })
  canvas.arrow(across(bottom(tryOut, 50), 762, bottom(tryOut, 146)), 'back')
  canvas.text(tryOut.x + 98, 786, 'In hours', 'name', { anchor: 'middle' })
  canvas.text(tryOut.x + 98, 806, 'the next Variant', 'smallNote', { anchor: 'middle' })
  canvas.arrow([left(confirm), { x: report.x + 110, y: 688 }, bottom(report, 110)], 'back')
  canvas.text(report.x + 124, 716, 'Once for each Balance pass', 'name')
  canvas.text(report.x + 124, 737, 'a new report', 'smallNote')

  flowKey(canvas, 16, 848, ['designer', 'agent', 'back'])
  return canvas.finish()
}
