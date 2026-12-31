import { Canvas, type Drawing } from '../kit/canvas.ts'
import { digits, dot, legend, linear, type Series } from '../kit/chart.ts'
import { numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 424
const QUESTIONS = 439
const TRACK = { x: 462, w: 380 }
const VALUES = 872
const TOP = 72
const ROW = 58
const SQUARE = 10
const SQUARE_STEP = 13.5

const numbersIn = (cell: string): readonly number[] =>
  [...cell.matchAll(/\d[\d,]*/g)].map(([digitsOf]) => Number(digitsOf.replaceAll(',', '')))

export default function targets(input: VisualInput): Drawing {
  const { rows, links = [] } = numbersOf(input)
  const canvas = new Canvas(1060, TOP + rows.length * ROW + 4)
  legend(canvas, 16, 20, [
    { mark: 'bar', style: 'thirdFill', text: 'Wanted' },
    { mark: 'dot', style: 'secondDot', text: 'Measured, missed' },
    { mark: 'dot', style: 'firstDot', text: 'Measured, met' },
    { mark: 'line', style: 'secondThin', text: 'How far chance may shift it' },
    { mark: 'dot', style: 'goMark', text: 'Without any losses' },
  ])
  for (const [index, row] of rows.entries()) {
    const [name = '', scale = '', wanted = '', measured = '', chance = '', result = '', other = ''] = row
    const y = TOP + index * ROW
    const series: Series = result === 'Met' ? 'first' : 'second'
    const tip = `${name}\nWanted: ${wanted}\nMeasured: ${measured}\n${result}`
    const [value] = numbersIn(measured)
    canvas.text(NAMES, y + 5, name, 'smallBody', { anchor: 'end' })
    const definition = links[index]
    if (definition !== undefined) canvas.question({ x: QUESTIONS, y }, name, definition)
    canvas.text(
      VALUES,
      y + 5,
      value === undefined ? result : measured,
      value === undefined ? 'smallNote' : 'smallStrong',
      {
        silent: true,
      },
    )
    const [from = 0, to] = numbersIn(scale)
    if (to === undefined) {
      // Something that is counted: a square for each, filled where it is counted.
      for (let place = 0; place < from; place += 1) {
        const rect = { x: TRACK.x + place * SQUARE_STEP, y: y - SQUARE / 2, w: SQUARE, h: SQUARE }
        canvas.box(rect, place < (value ?? 0) ? 'secondFill' : value === undefined ? 'outline' : 'box', {
          padding: 0,
          tip,
        })
      }
      if (from === 1) canvas.text(TRACK.x + 20, y + 5, 'This one is missing', 'smallNote')
      continue
    }
    const x = linear(from, to, TRACK.x, TRACK.x + TRACK.w)
    const unit = scale.endsWith('%') ? '%' : ''
    canvas.area({ x: x(from), y: y - 1, w: TRACK.w, h: 2 }, 'thirdFill')
    const [low = 0, high] = numbersIn(wanted)
    const zone =
      high !== undefined
        ? { from: low, to: high }
        : wanted.startsWith('At most')
          ? { from, to: low }
          : { from: low, to }
    canvas.area({ x: x(zone.from), y: y - 7, w: x(zone.to) - x(zone.from), h: 14 }, 'thirdFill', { tip })
    const ends = [from, to, ...(zone.from === from ? [] : [zone.from]), ...(zone.to === to ? [] : [zone.to])]
    for (const end of ends) {
      canvas.text(x(end), y + 25, `${digits(end)}${unit}`, 'tick', { anchor: 'middle', silent: true })
    }
    const [least, most] = numbersIn(chance)
    if (least !== undefined && most !== undefined) {
      canvas.line(
        [
          { x: x(least), y: y - 12 },
          { x: x(most), y: y - 12 },
        ],
        `${series}Thin`,
        { free: true },
      )
    }
    const [second] = numbersIn(other)
    if (second !== undefined) canvas.dot({ x: x(second), y }, 7, 'goMark', { tip: `${name}\n${other}` })
    if (value !== undefined) dot(canvas, { x: x(value), y }, series, tip)
  }
  return canvas.finish()
}
