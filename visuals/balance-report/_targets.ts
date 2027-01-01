import { Canvas, type Drawing } from '../kit/canvas.ts'
import { diamond, digits, dot, legend, linear, type LegendEntry, type Series } from '../kit/chart.ts'
import { column, numbersOf, type VisualInput } from '../kit/input.ts'

const NAMES = 424
const QUESTIONS = 439
const TRACK = { x: 462, w: 380 }
const VALUES = 872
const VALUES_BEFORE = 978
const TOP = 72
const ROW = 58
/** How much room the name of a group takes above its rows. */
const GROUP = 46
const SQUARE = 10
const SQUARE_STEP = 13.5

const numbersIn = (cell: string): readonly number[] =>
  [...cell.matchAll(/\d[\d,]*/g)].map(([digitsOf]) => Number(digitsOf.replaceAll(',', '')))

export interface TargetsLook {
  /** What the mark for the column "Otherwise" is, and what the legend calls it. */
  readonly other: LegendEntry
  /** The column with what the Balance report before this one measured, whose name the legend gives too. */
  readonly before?: string
}

/** How many of some Balance targets have each result, e.g. "1 missed, 1 not measured". */
function tally(results: readonly string[]): string {
  return ['Met', 'Missed', 'Not measured']
    .map((result) => [results.filter((each) => each === result).length, result.toLowerCase()] as const)
    .filter(([count]) => count > 0)
    .map(([count, result]) => `${String(count)} ${result}`)
    .join(', ')
}

/**
 * Each Balance target in a row with a scale of its own: what is wanted as a bar, and what was measured as a dot. The rows
 * stand in groups, in the order of the table, each under its name.
 */
export function targetsChart(input: VisualInput, { other, before }: TargetsLook): Drawing {
  const numbers = numbersOf(input)
  const { rows, links = [] } = numbers
  const earlier = before === undefined ? [] : column(numbers, before)
  const [names, scales, wishes, measurements, chances, results, others] = [
    'Balance target',
    'Scale',
    'Wanted',
    'Measured',
    'Chance',
    'Result',
    'Otherwise',
  ].map((heading) => column(numbers, heading))
  const groups = column(numbers, 'Group')
  const canvas = new Canvas(1060, TOP + new Set(groups).size * GROUP + rows.length * ROW + 4)
  legend(canvas, 16, 20, [
    { mark: 'bar', style: 'thirdFill', text: 'Wanted' },
    { mark: 'dot', style: 'secondDot', text: 'Measured, missed' },
    { mark: 'dot', style: 'firstDot', text: 'Measured, met' },
    ...(before === undefined ? [] : [{ mark: 'diamond', style: 'goMark', text: before } as const]),
    { mark: 'line', style: 'secondThin', text: 'How far chance may shift it' },
    other,
  ])
  if (before !== undefined) {
    canvas.text(VALUES, TOP - 20, 'Now', 'smallNote')
    canvas.text(VALUES_BEFORE, TOP - 20, 'Before', 'smallNote')
  }
  let next = TOP
  for (const index of rows.keys()) {
    const group = groups[index] ?? ''
    if (group !== groups[index - 1]) {
      canvas.text(16, next + 8, group, 'name')
      const inGroup = (results ?? []).filter((_result, place) => groups[place] === group)
      canvas.text(TRACK.x, next + 8, tally(inGroup), 'smallNote', { silent: true })
      next += GROUP
    }
    const [name = '', scale = '', wanted = '', measured = '', chance = '', result = '', otherwise = ''] = [
      names,
      scales,
      wishes,
      measurements,
      chances,
      results,
      others,
    ].map((cells) => cells?.[index])
    const was = earlier[index] ?? ''
    const y = next
    next += ROW
    const series: Series = result === 'Met' ? 'first' : 'second'
    const tip = `${name}\nWanted: ${wanted}\nMeasured: ${measured}${was === '' ? '' : `\n${before ?? ''}: ${was}`}\n${result}`
    const [value] = numbersIn(measured)
    canvas.text(NAMES, y + 5, name, 'smallBody', { anchor: 'end' })
    const definition = links[index]
    if (definition !== undefined) canvas.question({ x: QUESTIONS, y }, name, definition)
    canvas.text(
      VALUES,
      y + 5,
      value === undefined ? result : measured,
      value === undefined ? 'smallNote' : 'smallStrong',
      { silent: true },
    )
    if (was !== '' && value !== undefined) canvas.text(VALUES_BEFORE, y + 5, was, 'smallNote', { silent: true })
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
    const [second] = numbersIn(otherwise)
    if (second !== undefined) canvas.dot({ x: x(second), y }, 7, other.style, { tip: `${name}\n${otherwise}` })
    const [past] = numbersIn(was)
    if (past !== undefined && past !== value) {
      diamond(canvas, { x: x(past), y }, 'goMark', `${name}\n${before ?? ''}: ${was}`)
    }
    if (value !== undefined) dot(canvas, { x: x(value), y }, series, tip)
  }
  return canvas.finish()
}
