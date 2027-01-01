import { Canvas, n, type Point } from '../kit/canvas.ts'

/** A Tile of a map, by its column from the left and its row from the top. */
export interface Tile {
  readonly column: number
  readonly row: number
}

export const tile = (column: number, row: number): Tile => ({ column, row })

/** How far the top of a map lies below the baseline of its name. */
const NAME_ROOM = 14
/** How far below a map the line that says how far apart the two are stands. */
const DISTANCE_ROOM = 16

/** One map of a Rating duel, seen from above, with the two Combatants, the walls, and the ways that they go. */
export class DuelMap {
  readonly #canvas: Canvas
  readonly #x: number
  readonly #y: number
  readonly #size: number
  readonly #columns: number
  readonly #rows: number

  /** `x` and `y` are where the name of the map begins, and `size` is that of a Tile in pixels. */
  constructor(
    canvas: Canvas,
    { x, y, size, columns, rows }: Point & { readonly size: number; readonly columns: number; readonly rows: number },
    name: string,
  ) {
    this.#canvas = canvas
    this.#x = x
    this.#y = y + NAME_ROOM
    this.#size = size
    this.#columns = columns
    this.#rows = rows
    canvas.text(x, y, name, 'name')
    const [w, h] = [columns * size, rows * size]
    canvas.area({ x, y: this.#y, w, h }, 'group')
    const across = Array.from({ length: rows + 1 }, (_, row) => `M${n(x)} ${n(this.#y + row * size)}h${n(w)}`)
    const down = Array.from({ length: columns + 1 }, (_, column) => `M${n(x + column * size)} ${n(this.#y)}v${n(h)}`)
    canvas.path([...across, ...down].join(''), 'grid', { ground: true })
  }

  /** The middle of a Tile. */
  at({ column, row }: Tile): Point {
    return { x: this.#x + (column + 0.5) * this.#size, y: this.#y + (row + 0.5) * this.#size }
  }

  #combatant(on: Tile, looksTo: Tile, side: 'first' | 'second'): void {
    const [from, to] = [this.at(on), this.at(looksTo)]
    const length = Math.hypot(to.x - from.x, to.y - from.y)
    const [ux, uy] = [(to.x - from.x) / length, (to.y - from.y) / length]
    const radius = Math.min(8, this.#size * 0.4)
    const corner = (along: number, aside: number): string =>
      `${n(from.x + ux * along - uy * aside)} ${n(from.y + uy * along + ux * aside)}`
    this.#canvas.path(
      `M${corner(radius * 1.9, 0)}L${corner(radius * 0.5, radius * 0.85)}L${corner(radius * 0.5, -radius * 0.85)}Z`,
      side === 'first' ? 'firstFill' : 'secondFill',
    )
    this.#canvas.dot(from, radius, side === 'first' ? 'firstDot' : 'secondDot')
  }

  /** The one on the Agents' side, in blue, with a tip that points where they look. */
  agent(on: Tile, looksTo: Tile): void {
    this.#combatant(on, looksTo, 'first')
  }

  /** The one on the Enemies' side, in orange. */
  enemy(on: Tile, looksTo: Tile): void {
    this.#combatant(on, looksTo, 'second')
  }

  /** A wall, or a half-wall, along the right side of a Tile, or along the lower side of the Tiles `from` to `to`. */
  wall(kind: 'wall' | 'half', side: 'right' | 'below', from: Tile, to: Tile = from): void {
    const thick = kind === 'wall' ? 6 : 5
    const size = this.#size
    const x = this.#x + (side === 'right' ? from.column + 1 : from.column) * size
    const y = this.#y + (side === 'below' ? from.row + 1 : from.row) * size
    const w = side === 'right' ? 0 : (to.column - from.column + 1) * size
    const h = side === 'below' ? 0 : (to.row - from.row + 1) * size
    const half = thick / 2
    this.#canvas.path(
      `M${n(x - half)} ${n(y - half)}h${n(w + thick)}v${n(h + thick)}h${n(-w - thick)}Z`,
      kind === 'wall' ? 'goHead' : 'careFill',
    )
  }

  /** The way that somebody goes, with a head at its end. */
  way(through: readonly Tile[]): void {
    const points = through.map((each) => this.at(each))
    const [before, last] = [points.at(-2), points.at(-1)]
    if (before === undefined || last === undefined) throw new Error('A way needs at least two Tiles.')
    const length = Math.hypot(last.x - before.x, last.y - before.y)
    const [ux, uy] = [(last.x - before.x) / length, (last.y - before.y) / length]
    const corner = (along: number, aside: number): string =>
      `${n(last.x + ux * along - uy * aside)} ${n(last.y + uy * along + ux * aside)}`
    this.#canvas.path(points.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${n(x)} ${n(y)}`).join(''), 'ideal', {
      ground: true,
    })
    this.#canvas.path(`M${corner(8, 0)}L${corner(-3, 5)}L${corner(-3, -5)}Z`, 'goHead')
  }

  /** A circle round a Tile, with its radius in Tiles. */
  circle(on: Tile, radius: number): void {
    const { x, y } = this.at(on)
    const r = radius * this.#size
    this.#canvas.path(
      `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`,
      'thirdBand',
    )
  }

  /** Below the map, how far it is from one Tile to another along its columns. */
  distance(from: Tile, to: Tile, text: string, line = 0): void {
    const y = this.#y + this.#rows * this.#size + DISTANCE_ROOM + line * 40
    const [left, right] = [this.at(from).x, this.at(to).x]
    this.#canvas.path(`M${n(left)} ${n(y - 5)}v10M${n(right)} ${n(y - 5)}v10M${n(left)} ${n(y)}H${n(right)}`, 'base')
    this.#canvas.text((left + right) / 2, y + 20, text, 'smallNote', { anchor: 'middle', silent: true })
  }

  /** The same at the right of the map, along its rows. */
  height(from: Tile, to: Tile, text: string): void {
    const x = this.#x + this.#columns * this.#size + DISTANCE_ROOM
    const [top, bottom] = [this.at(from).y, this.at(to).y]
    this.#canvas.path(`M${n(x - 5)} ${n(top)}h10M${n(x - 5)} ${n(bottom)}h10M${n(x)} ${n(top)}V${n(bottom)}`, 'base')
    this.#canvas.text(x + 12, (top + bottom) / 2 + 6, text, 'smallNote', { silent: true })
  }
}

/** What the marks of a map mean, in one line from `x` on. */
export function mapKey(
  canvas: Canvas,
  x: number,
  y: number,
  shows: readonly ('wall' | 'half' | 'way' | 'blast')[] = [],
): void {
  let left = x
  const entry = (text: string, width: number): void => {
    canvas.text(left + 26, y, text, 'smallNote', { silent: true })
    left += 26 + width + 26
  }
  canvas.dot({ x: left + 10, y: y - 5 }, 7, 'firstDot')
  entry('Agents’ side', 88)
  canvas.dot({ x: left + 10, y: y - 5 }, 7, 'secondDot')
  entry('Enemies’ side', 96)
  if (shows.includes('wall')) {
    canvas.path(`M${n(left)} ${n(y - 8)}h20v6h-20Z`, 'goHead')
    entry('Wall', 30)
  }
  if (shows.includes('half')) {
    canvas.path(`M${n(left)} ${n(y - 7.5)}h20v5h-20Z`, 'careFill')
    entry('Half-wall', 64)
  }
  if (shows.includes('way')) {
    canvas.path(`M${n(left)} ${n(y - 5)}h20`, 'ideal')
    entry('The way that they go', 142)
  }
  if (shows.includes('blast')) {
    canvas.path(`M${n(left + 1)} ${n(y - 5)}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z`, 'thirdBand')
    entry('Blast of a Frag grenade', 166)
  }
}

/** The three distances of the shooting Rating duels, beside each other, with a half-wall before each of the two or none. */
export function threeDistances(halfWalls: boolean): Canvas {
  const canvas = new Canvas(1040, 236)
  let x = 20
  for (const [name, apart] of [
    ['Near', 6],
    ['Middle', 12],
    ['Far', 20],
  ] as const) {
    const size = 20
    const columns = apart + 3
    const map = new DuelMap(canvas, { x, y: 28, size, columns, rows: 5 }, name)
    const [first, second] = [tile(1, 2), tile(1 + apart, 2)]
    if (halfWalls) {
      map.wall('half', 'right', first)
      map.wall('half', 'right', tile(apart, 2))
    }
    map.agent(first, second)
    map.enemy(second, first)
    map.distance(first, second, `${String(apart)} Tiles`)
    x += columns * size + 24
  }
  mapKey(canvas, 20, 220, halfWalls ? ['half'] : [])
  return canvas
}
