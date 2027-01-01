import type { Canvas, Rect } from '../kit/canvas.ts'
import { legend } from '../kit/chart.ts'
import type { ShapeStyle } from '../kit/look.ts'

/** The colour of how many of 100 fights somebody wins, from this number on: blue above half, and orange below. */
const SHADES: readonly { readonly from: number; readonly style: ShapeStyle; readonly text: string }[] = [
  { from: 70, style: 'firstDeep', text: '70 and more' },
  { from: 55, style: 'firstBand', text: '55 to 69' },
  { from: 46, style: 'raised', text: '46 to 54' },
  { from: 31, style: 'secondBand', text: '31 to 45' },
  { from: 0, style: 'secondDeep', text: '30 and less' },
]

const GAP = 2

/** Draws how many of 100 fights somebody wins as a coloured cell. A strong number is one that chance does not explain. */
export function winsCell(
  canvas: Canvas,
  { x, y, w, h }: Rect,
  wins: number,
  options: { readonly strong: boolean; readonly tip: string },
): void {
  const style = SHADES.find(({ from }) => wins >= from)?.style ?? 'secondDeep'
  canvas.area({ x: x + GAP / 2, y: y + GAP / 2, w: w - GAP, h: h - GAP }, style, { tip: options.tip })
  canvas.text(x + w / 2, y + h / 2 + 6, String(wins), options.strong ? 'smallStrong' : 'smallNote', {
    anchor: 'middle',
    silent: true,
  })
}

/** Says what each colour of the cells means, from `x` to the right. */
export function winsLegend(canvas: Canvas, x: number, y: number): void {
  legend(
    canvas,
    x,
    y,
    SHADES.map(({ style, text }) => ({ mark: 'bar', style, text })),
  )
}
