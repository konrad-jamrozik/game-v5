/**
 * What the Starting areas of a Combat map must be like for the sides of a Mission: room for everybody, the Enemies
 * inside the place and not at the rim, far enough apart, hidden from one another, and several ways from the one to the
 * other, so that a large side does not queue before one Door.
 */
import { SIDES, type Canvas, type Side } from './canvas.ts'

/** How many of each side a Combat map is for. */
export interface Sides {
  readonly enemies: number
  /** The most Agents that may come. */
  readonly agents: number
}

/** A Starting area of the Enemies has this many Tiles for each of them, at least and at most. */
const ENEMY_ROOM = [1.4, 2.6] as const
/** The Starting area of the Agents has room for the most of them and a third more. */
const AGENT_ROOM = 4 / 3
/** No Enemy starts nearer to the rim than this, in Tiles, but for the few that a plan has to put there. */
const RIM = 5
const AT_RIM = 0.05
/** From this many Tiles of width on, the sides start at least so many Tiles apart. */
const WIDE = 56
const APART = 20
/** At most this share of the pairs of Tiles, one of each Starting area, see one another. */
const IN_SIGHT = 0.02
/** How far a Combatant with a trained eye sees, in Tiles. */
const SIGHT = 40

const tilesOf = (canvas: Canvas, letter: string): number[] =>
  canvas.areas.flatMap((each, index) => (each === letter ? [index] : []))

/** Whether a line between the middles of two Tiles is free of what hides, walked in short steps. */
function sees(canvas: Canvas, hides: Uint8Array, from: number, to: number): boolean {
  const { width } = canvas
  const [ax, ay] = [(from % width) + 0.5, Math.floor(from / width) + 0.5]
  const [bx, by] = [(to % width) + 0.5, Math.floor(to / width) + 0.5]
  const steps = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) * 4)
  let [x, y] = [Math.floor(ax), Math.floor(ay)]
  for (let k = 1; k <= steps; k += 1) {
    // A little off the middle, so that the line never runs along an Edge.
    const nx = Math.floor(ax + ((bx - ax) * k) / steps + 1e-6)
    const ny = Math.floor(ay + ((by - ay) * k) / steps + 1e-6)
    if (nx === x && ny === y) {
      continue
    }
    if (nx !== x && ny !== y) {
      // Past a corner: hidden where both ways around it are.
      const isHidden = (cx: number, cy: number) =>
        hides[canvas.at(cx, cy)] === 1 || hidesBetween(canvas, x, y, cx, cy) || hidesBetween(canvas, cx, cy, nx, ny)
      if (isHidden(nx, y) && isHidden(x, ny)) {
        return false
      }
    } else if (hidesBetween(canvas, x, y, nx, ny)) {
      return false
    }
    ;[x, y] = [nx, ny]
    const index = canvas.at(x, y)
    if (index !== to && hides[index] === 1) {
      return false
    }
  }
  return true
}

function hidesBetween(canvas: Canvas, x: number, y: number, nx: number, ny: number): boolean {
  const side = SIDES.find((each) => {
    const [bx, by] = canvas.beside(x, y, each)
    return bx === nx && by === ny
  })
  const piece = side === undefined ? null : canvas.edge(x, y, side)
  return piece !== null && canvas.kinds.hides(piece.kind)
}

/** The Tiles filled by a Tile object that hides what lies behind it. */
function hidingTiles(canvas: Canvas): Uint8Array {
  const out = new Uint8Array(canvas.width * canvas.height)
  for (const { kind, x, y, turns } of canvas.objects) {
    if (canvas.kinds.hides(kind)) {
      const [w0, h0] = canvas.kinds.size(kind)
      const [w, h] = turns % 2 === 1 ? [h0, w0] : [w0, h0]
      for (let b = y; b < y + h; b += 1) {
        for (let a = x; a < x + w; a += 1) {
          out[canvas.at(a, b)] = 1
        }
      }
    }
  }
  return out
}

/**
 * The share of the pairs of Tiles, one of each Starting area, that see one another, and of each area the Tile that sees
 * the most of the other.
 */
export function pairsInSight(canvas: Canvas): {
  readonly share: number
  readonly agent: number
  readonly enemy: number
} {
  const [agents, enemies] = [tilesOf(canvas, 'A'), tilesOf(canvas, 'E')]
  const hides = hidingTiles(canvas)
  const count = new Map<number, number>()
  let seen = 0
  for (const from of agents) {
    for (const to of enemies) {
      const [dx, dy] = [
        (from % canvas.width) - (to % canvas.width),
        Math.floor(from / canvas.width) - Math.floor(to / canvas.width),
      ]
      if (Math.hypot(dx, dy) <= SIGHT && sees(canvas, hides, from, to)) {
        seen += 1
        count.set(from, (count.get(from) ?? 0) + 1)
        count.set(to, (count.get(to) ?? 0) + 1)
      }
    }
  }
  const most = (tiles: readonly number[]) =>
    tiles.reduce((best, tile) => ((count.get(tile) ?? 0) > (count.get(best) ?? 0) ? tile : best), tiles[0] ?? 0)
  return { share: seen / Math.max(1, agents.length * enemies.length), agent: most(agents), enemy: most(enemies) }
}

/** The least distance between the two Starting areas, in Tiles. */
export function distanceBetween(canvas: Canvas): number {
  let least = Infinity
  for (const from of tilesOf(canvas, 'A')) {
    for (const to of tilesOf(canvas, 'E')) {
      least = Math.min(
        least,
        Math.hypot(
          (from % canvas.width) - (to % canvas.width),
          Math.floor(from / canvas.width) - Math.floor(to / canvas.width),
        ),
      )
    }
  }
  return least
}

/**
 * How many ways lead from the one Starting area to the other of which no two share a Tile, up to a most. Each search
 * finds one way more, going back along a part of the ways found before where that frees a Tile.
 */
export function waysBetween(canvas: Canvas, most: number): number {
  const { width, height } = canvas
  const tiles = width * height
  const agents = tilesOf(canvas, 'A')
  const enemies = new Uint8Array(tiles)
  for (const index of tilesOf(canvas, 'E')) {
    enemies[index] = 1
  }
  const isStart = new Uint8Array(tiles)
  for (const index of agents) {
    isStart[index] = 1
  }
  const beyond = Int32Array.from({ length: tiles * 4 }, (_, k) => {
    const index = k >> 2
    const next = canvas.passes(index % width, Math.floor(index / width), (k % 4) as Side)
    return next >= 0 && canvas.filled[next] === 0 ? next : -1
  })
  /** Whether a way takes a Tile, and whether one goes from it over each of its sides. */
  const taken = new Uint8Array(tiles)
  const goes = new Uint8Array(tiles * 4)
  let ways = 0
  while (ways < most) {
    // Each Tile is met twice: at twice its index on the way in, and one more on the way out.
    const from = new Int32Array(tiles * 2).fill(-2)
    const queue: number[] = []
    const visit = (state: number, previous: number) => {
      if (from[state] === -2) {
        from[state] = previous
        queue.push(state)
      }
    }
    for (const index of agents) {
      if (taken[index] === 0) {
        visit(index * 2, -1)
      }
    }
    let end = -1
    for (const state of queue) {
      const index = state >> 1
      if (state % 2 === 1) {
        if (enemies[index] === 1 && taken[index] === 0) {
          end = state
          break
        }
        for (const side of SIDES) {
          const next = beyond[index * 4 + side] ?? -1
          if (next >= 0 && isStart[next] === 0 && goes[index * 4 + side] === 0) {
            visit(next * 2, state)
          }
        }
        if (taken[index] === 1) {
          visit(index * 2, state)
        }
        continue
      }
      if (taken[index] === 0) {
        visit(state + 1, state)
      }
      for (const side of SIDES) {
        const [x, y] = canvas.beside(index % width, Math.floor(index / width), side)
        const back = canvas.has(x, y) ? canvas.at(x, y) : -1
        if (back >= 0 && goes[back * 4 + ((side + 2) % 4)] === 1) {
          visit(back * 2 + 1, state)
        }
      }
    }
    if (end < 0) {
      return ways
    }
    for (let state = end; (from[state] ?? -1) >= 0; state = from[state] ?? -1) {
      const previous = from[state] ?? 0
      const [a, b] = [previous >> 1, state >> 1]
      if (a === b) {
        taken[a] = previous % 2 === 0 ? 1 : 0
        continue
      }
      // From one Tile out to the next, or, back along a way, from a Tile in to the one before it.
      const isOnward = previous % 2 === 1
      const [here, there] = isOnward ? [a, b] : [b, a]
      const side = SIDES.find((each) => {
        const [x, y] = canvas.beside(here % width, Math.floor(here / width), each)
        return canvas.has(x, y) && canvas.at(x, y) === there
      })
      goes[here * 4 + (side ?? 0)] = isOnward ? 1 : 0
    }
    ways += 1
  }
  return ways
}

/** How many ways a side needs: three, and one more for every ten of a large one. */
export const waysNeeded = (sides: Sides): number => Math.max(3, Math.ceil(sides.agents / 10))

export function sideProblems(canvas: Canvas, sides: Sides): string[] {
  const { width, height } = canvas
  const [agents, enemies] = [tilesOf(canvas, 'A'), tilesOf(canvas, 'E')]
  const problems: string[] = []
  if (agents.length < sides.agents * AGENT_ROOM) {
    problems.push(`The Agents have ${agents.length} Tiles to start on; ${sides.agents} of them need a third more`)
  }
  const each = enemies.length / sides.enemies
  if (enemies.length < 8 || each > Math.max(ENEMY_ROOM[1], 9 / sides.enemies) || each < ENEMY_ROOM[0]) {
    problems.push(`The Enemies have ${enemies.length} Tiles to start on, which is ${each.toFixed(1)} for each`)
  }
  const atRim = enemies.filter((index) => {
    const [x, y] = [index % width, Math.floor(index / width)]
    return Math.min(x, y, width - 1 - x, height - 1 - y) < RIM
  })
  if (atRim.length > enemies.length * AT_RIM) {
    problems.push(`${atRim.length} Tiles on which Enemies start lie at the rim`)
  }
  const apart = distanceBetween(canvas)
  if (width >= WIDE && apart < APART) {
    problems.push(`The Starting areas lie only ${apart.toFixed(0)} Tiles apart`)
  }
  const { share, agent, enemy } = pairsInSight(canvas)
  if (share > IN_SIGHT) {
    const name = (index: number) => `${index % width}, ${Math.floor(index / width)}`
    problems.push(
      `Of the pairs of Tiles of the two Starting areas ${(share * 100).toFixed(1)} % see one another, ` +
        `the most from ${name(agent)} and from ${name(enemy)}`,
    )
  }
  const needed = waysNeeded(sides)
  const ways = waysBetween(canvas, needed)
  if (ways < needed) {
    problems.push(`Only ${ways} ways lead from the one Starting area to the other, and ${needed} are needed`)
  }
  return problems
}

/** What a run says of the Starting areas. */
export function sidesText(canvas: Canvas, sides: Sides): string {
  const [agents, enemies] = [tilesOf(canvas, 'A').length, tilesOf(canvas, 'E').length]
  return (
    `Agents ${agents} Tiles for ${sides.agents}, Enemies ${enemies} Tiles for ${sides.enemies}, ` +
    `${distanceBetween(canvas).toFixed(0)} Tiles apart, ${(pairsInSight(canvas).share * 100).toFixed(1)} % in sight, ` +
    `${waysBetween(canvas, 12)} ways`
  )
}
