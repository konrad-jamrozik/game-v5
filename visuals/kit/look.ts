import type { Face } from './widths.ts'

/**
 * The look that every drawing and every page of the specifications shares, as Visual Conventions describes it. A
 * drawing names a colour, a text style, or a shape style of this file, and never brings one of its own.
 */

export const COLORS = {
  ground: '#0D0D0B',
  panel: '#151512',
  raised: '#22211C',
  line: '#2B2A24',
  edge: '#3A382F',
  ink: '#E8E4D8',
  soft: '#B8B3A6',
  quiet: '#9C978A',
  accent: '#FF7A1A',
  accentText: '#FF8A33',
  blue: '#4AA3DF',
  /** The second colour of a chart. It is a little darker than the accent, so that no series outshines another. */
  orange: '#F07015',
  gold: '#E3C14B',
  good: '#B7C77A',
  bad: '#FF7F78',
  strong: '#6B5716',
  strongText: '#FFF6D6',
  partly: '#332B12',
  partlyText: '#EBD88F',
  onBlue: '#07131C',
  onAccent: '#1C0D02',
  /**
   * The colours of the Attribute levels below 4 and from 4 to below 8, as the game shows them. Those from 8 to below 10
   * and from 10 on are `blue` and `orange`.
   */
  untrained: '#A89C86',
  trained: '#23A889',
} as const

export type ColorName = keyof typeof COLORS

export const FONT_FAMILIES = {
  text: 'Barlow, "Segoe UI", sans-serif',
  head: '"Barlow Condensed", "Arial Narrow", "Segoe UI", sans-serif',
  num: '"JetBrains Mono", Consolas, monospace',
} as const

interface TextLook {
  readonly face: Face
  readonly size: number
  readonly color: ColorName
}

/** No text of a drawing is smaller than this, in pixels as the reader sees them. */
export const SMALLEST_TEXT = 13

export const TEXT_LOOKS = {
  /** The name of a box. */
  title: { face: 'head600', size: 23, color: 'ink' },
  /** The name of a small box, a loop, or a part of a drawing. */
  name: { face: 'head600', size: 20, color: 'ink' },
  /** What a box says. */
  body: { face: 'text400', size: 18, color: 'ink' },
  /** What stands beside a line, or who does something. */
  note: { face: 'text400', size: 18, color: 'soft' },
  /** The same as `body` and `note`, where a drawing holds much. */
  smallBody: { face: 'text400', size: 16, color: 'ink' },
  smallNote: { face: 'text400', size: 16, color: 'soft' },
  smallStrong: { face: 'text600', size: 16, color: 'ink' },
  /** A number that belongs to a mark. */
  value: { face: 'num500', size: 16, color: 'ink' },
  /** The scale of an axis, and what the axis measures. */
  tick: { face: 'num400', size: 14, color: 'quiet' },
  axis: { face: 'text400', size: 16, color: 'quiet' },
} as const satisfies Record<string, TextLook>

export type TextStyle = keyof typeof TEXT_LOOKS

/** Every shape a drawing can hold, with the style declarations of its class. */
export const SHAPE_LOOKS = {
  // Who decides, in a flow.
  designer: `fill:${COLORS.panel};stroke:${COLORS.accent};stroke-width:4`,
  both: `fill:${COLORS.panel};stroke:${COLORS.accent};stroke-width:3;stroke-dasharray:10 6`,
  agent: `fill:${COLORS.panel};stroke:${COLORS.soft};stroke-width:1.5`,
  final: `fill:${COLORS.raised}`,
  // Other boxes.
  box: `fill:${COLORS.panel};stroke:${COLORS.soft};stroke-width:1.5`,
  strongBox: `fill:${COLORS.panel};stroke:${COLORS.ink};stroke-width:2.5`,
  quietBox: `fill:${COLORS.panel};stroke:${COLORS.edge};stroke-width:1.5`,
  apart: `fill:${COLORS.panel};stroke:${COLORS.quiet};stroke-width:1.5;stroke-dasharray:6 5`,
  chosen: `fill:${COLORS.panel};stroke:${COLORS.accent};stroke-width:3`,
  group: `fill:${COLORS.panel}`,
  lane: `fill:${COLORS.panel}`,
  raised: `fill:${COLORS.raised}`,
  outline: `fill:none;stroke:${COLORS.edge};stroke-width:1.5`,
  // Lines.
  go: `fill:none;stroke:${COLORS.ink};stroke-width:2`,
  back: `fill:none;stroke:${COLORS.blue};stroke-width:2`,
  info: `fill:none;stroke:${COLORS.quiet};stroke-width:2;stroke-dasharray:6 5`,
  leader: `fill:none;stroke:${COLORS.soft};stroke-width:1.2`,
  /** One of many lines from box to box. */
  link: `fill:none;stroke:${COLORS.soft};stroke-width:1.3`,
  grid: `fill:none;stroke:${COLORS.line};stroke-width:1`,
  base: `fill:none;stroke:${COLORS.quiet};stroke-width:1.2`,
  ideal: `fill:none;stroke:${COLORS.ink};stroke-width:1.5;stroke-dasharray:5 5`,
  first: `fill:none;stroke:${COLORS.blue};stroke-width:2.5;stroke-linejoin:round`,
  second: `fill:none;stroke:${COLORS.orange};stroke-width:2.5;stroke-linejoin:round`,
  third: `fill:none;stroke:${COLORS.soft};stroke-width:2.5;stroke-linejoin:round`,
  firstThin: `fill:none;stroke:${COLORS.blue};stroke-width:1.5;opacity:.7`,
  secondThin: `fill:none;stroke:${COLORS.orange};stroke-width:1.5;opacity:.7`,
  join: `fill:none;stroke:${COLORS.edge};stroke-width:4`,
  /** The line of a readout, which only a page shows, and only while the reader points at it. */
  cross: `fill:none;stroke:${COLORS.soft};stroke-width:1;opacity:0`,
  // Marks on a line of time, and the numbers of steps.
  goMark: `fill:${COLORS.ground};stroke:${COLORS.ink};stroke-width:2`,
  backMark: `fill:${COLORS.ground};stroke:${COLORS.blue};stroke-width:2`,
  goneMark: `fill:${COLORS.ground};stroke:${COLORS.quiet};stroke-width:2;stroke-dasharray:3 3`,
  nowMark: `fill:none;stroke:${COLORS.accent};stroke-width:3`,
  /** The circle around a question mark, which leads to what a name means. */
  ask: `fill:${COLORS.ground};stroke:${COLORS.quiet};stroke-width:1.5`,
  // Fills.
  goHead: `fill:${COLORS.ink}`,
  backHead: `fill:${COLORS.blue}`,
  infoHead: `fill:${COLORS.quiet}`,
  linkHead: `fill:${COLORS.soft}`,
  firstFill: `fill:${COLORS.blue}`,
  secondFill: `fill:${COLORS.orange}`,
  thirdFill: `fill:${COLORS.soft}`,
  goodFill: `fill:${COLORS.good}`,
  careFill: `fill:${COLORS.gold}`,
  badFill: `fill:${COLORS.bad}`,
  /** The four ranges of an Attribute level, in the colours in which the game shows them. */
  untrainedFill: `fill:${COLORS.untrained}`,
  trainedFill: `fill:${COLORS.trained}`,
  eliteFill: `fill:${COLORS.blue}`,
  legendFill: `fill:${COLORS.orange}`,
  strongFill: `fill:${COLORS.strong}`,
  partlyFill: `fill:${COLORS.partly}`,
  partlyOpen: `fill:${COLORS.partly};stroke:${COLORS.partlyText};stroke-width:1.5;stroke-dasharray:6 5`,
  firstDot: `fill:${COLORS.blue};stroke:${COLORS.ground};stroke-width:2`,
  secondDot: `fill:${COLORS.orange};stroke:${COLORS.ground};stroke-width:2`,
  thirdDot: `fill:${COLORS.soft};stroke:${COLORS.ground};stroke-width:2`,
  secondBand: `fill:${COLORS.orange};opacity:.2`,
  /** What a Balance target allows, behind the marks of a chart. */
  thirdBand: `fill:${COLORS.soft};opacity:.25`,
  /** Together with `secondBand` and `secondFill`: from far better than enough, in blue, to far from enough, in orange. */
  firstDeep: `fill:${COLORS.blue};opacity:.5`,
  firstBand: `fill:${COLORS.blue};opacity:.25`,
  secondDeep: `fill:${COLORS.orange};opacity:.45`,
  hit: `fill:transparent`,
} as const satisfies Record<string, string>

export type ShapeStyle = keyof typeof SHAPE_LOOKS

function isTextStyle(name: string): name is TextStyle {
  return Object.hasOwn(TEXT_LOOKS, name)
}

function isShapeStyle(name: string): name is ShapeStyle {
  return Object.hasOwn(SHAPE_LOOKS, name)
}

function isColorName(name: string): name is ColorName {
  return Object.hasOwn(COLORS, name)
}

/** What a text can have besides its style. */
const TEXT_SETTINGS: Readonly<Record<string, string>> = {
  middle: 'text-anchor:middle',
  end: 'text-anchor:end',
  halo: `paint-order:stroke;stroke:${COLORS.ground};stroke-width:7px;stroke-linejoin:round`,
}

/** The style declarations of the class `v-<name>`; `v-ink-<color>` gives a text another colour than that of its style. */
function declarationsOf(name: string): string {
  if (isTextStyle(name)) {
    const { face, size, color } = TEXT_LOOKS[name]
    const family = face.startsWith('head')
      ? FONT_FAMILIES.head
      : face.startsWith('num')
        ? FONT_FAMILIES.num
        : FONT_FAMILIES.text
    return `font:${face.slice(-3)} ${String(size)}px ${family};fill:${COLORS[color]}`
  }
  if (isShapeStyle(name)) return SHAPE_LOOKS[name]
  const setting = TEXT_SETTINGS[name]
  if (setting !== undefined) return setting
  const color = name.startsWith('ink-') ? name.slice('ink-'.length) : ''
  if (isColorName(color)) return `fill:${COLORS[color]}`
  throw new Error(`The look has no style "${name}".`)
}

/** The rank of a class in the style sheet: a colour of its own must win over the colour of a text style. */
function rankOf(name: string): number {
  return isTextStyle(name) ? 0 : isShapeStyle(name) ? 1 : name.startsWith('ink-') ? 3 : 2
}

/** The style sheet of a drawing that uses the classes `v-<name>` of `names`. */
export function styleSheet(names: Iterable<string>): string {
  return [...new Set(names)]
    .toSorted((left, right) => rankOf(left) - rankOf(right) || (left < right ? -1 : 1))
    .map((name) => `.v-${name}{${declarationsOf(name)}}`)
    .join('\n')
}

/** Every class that gives a text its colour, with that colour, in an order in which a colour of its own wins. */
export function textColors(): readonly (readonly [name: string, color: string])[] {
  return [
    ...Object.entries(TEXT_LOOKS).map(([name, { color }]) => [name, COLORS[color]] as const),
    ...Object.entries(COLORS).map(([name, color]) => [`ink-${name}`, color] as const),
  ]
}

/** Every class name that a drawing can use, for a page that holds many drawings. */
export function allStyleNames(): readonly string[] {
  return [
    ...Object.keys(TEXT_LOOKS),
    ...Object.keys(SHAPE_LOOKS),
    ...Object.keys(TEXT_SETTINGS),
    ...Object.keys(COLORS).map((color) => `ink-${color}`),
  ]
}
