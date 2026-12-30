import { Canvas, type Drawing, type Point } from '../kit/canvas.ts'
import { block, hop, mark, stepNumber, stripKey, track } from '../kit/strip.ts'

const LINE = 170

/** Where each Autosave stands on the line of the Campaign, and the furthest World state of Turn 10. */
const X = {
  turn4End: 130,
  engagement: 268,
  autopilot: 610,
  disengagement: 744,
  turn9End: 834,
  furthest: 1064,
} as const

/** The boxes of Advance turn, and how far the lines between them reach. */
const ADVANCES = [152, 632, 856] as const
const ENDED = { x: 296, w: 184 } as const

/** Draws the Campaign from Turn 4 to Turn 10, and how Autosave navigation goes back or forward through it. */
export function campaign(direction: 'back' | 'forward'): Drawing {
  const back = direction === 'back'
  const canvas = new Canvas(1110, 372)
  const at = (x: number): Point => ({ x, y: LINE })
  const strong = 'smallStrong'

  canvas.area({ x: X.engagement - 20, y: 92, w: X.disengagement - X.engagement + 40, h: 122 }, 'group')
  const ended = canvas.box({ x: ENDED.x, y: LINE - 31, w: ENDED.w, h: 62 }, 'apart', { padding: 6 })
  canvas.text(ENDED.x + ENDED.w / 2, LINE - 6, 'Turns 5 to 7', strong, { anchor: 'middle' })
  canvas.text(ENDED.x + ENDED.w / 2, LINE + 16, 'their Autosaves are gone', 'smallNote', { anchor: 'middle' })
  canvas.text(X.engagement + 12, 116, 'Autopilot engagement', strong, { color: 'soft' })
  const advances = ADVANCES.map((x) => block(canvas, x, LINE, ['Advance', 'turn']))
  track(canvas, at(20), X.furthest, [ended, ...advances])

  for (const [name, x] of [
    ['Turn 4', 64],
    ['Turn 8', 548],
    ['Turn 9', 789],
    ['Turn 10', 1000],
  ] as const) {
    canvas.text(x, LINE - 24, name, strong, { anchor: 'middle' })
  }
  for (const x of [44, 84, 526, 570, 789, 976, 1020]) mark(canvas, at(x), 'circle', 'open')

  const named = (x: number, y: number, text: string, anchor: 'start' | 'middle' | 'end', aside = 0): void => {
    canvas.text(x + aside, y, text, strong, { anchor })
    canvas.line([{ x, y: y + 8 }, at(x)], 'leader')
  }
  named(X.turn4End, 60, 'Turn-end Autosave', 'middle')
  named(X.engagement, 32, 'Engagement Autosave', 'start', -20)
  named(X.autopilot, 60, 'Autopilot Autosave', 'middle')
  named(X.disengagement, 32, 'Disengagement Autosave', 'middle')
  named(X.turn9End, 60, 'Turn-end Autosave', 'start', -20)
  mark(canvas, at(X.turn4End), 'diamond', 'full', { now: !back })
  mark(canvas, at(X.engagement), 'square', 'full')
  mark(canvas, at(X.autopilot), 'diamond', 'full')
  mark(canvas, at(X.disengagement), 'square', 'open')
  mark(canvas, at(X.turn9End), 'diamond', 'full')
  if (back) {
    named(X.furthest, 32, 'Current world state', 'end', 30)
    mark(canvas, at(X.furthest), 'circle', 'open', { now: true })
  } else {
    canvas.text(X.turn4End, 39, 'Current world state', strong, { anchor: 'middle' })
    named(X.furthest, 32, 'Furthest progress Autosave', 'end', 30)
    mark(canvas, at(X.furthest), 'triangle', 'full')
  }

  const stops = [X.turn4End, X.engagement, X.autopilot, X.disengagement, X.turn9End, X.furthest]
  const path = back ? stops.toReversed() : stops
  const kind = back ? 'back' : 'go'
  for (const [index, from] of path.slice(0, -1).entries()) {
    const to = path[index + 1]
    if (to === undefined) continue
    const aside = back ? -6 : 6
    const long = Math.abs(to - from) > 300
    hop(canvas, { x: from + aside, y: LINE + 21 }, { x: to - aside, y: LINE + 21 }, long ? 104 : 66, kind, index + 1)
  }

  stripKey(canvas, 20, 354, [{ shape: 'circle', look: 'open', text: 'Timeline entry' }])
  stepNumber(canvas, { x: 200, y: 349 }, 1, kind)
  canvas.text(222, 354, `to 5: one step ${direction} after another`, 'smallNote', { silent: true })
  return canvas.finish()
}
