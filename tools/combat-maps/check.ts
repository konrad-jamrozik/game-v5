/**
 * What no Combat map of this tool may have, whatever its plan says, e.g. a road that ends anywhere but at the rim or
 * in another road, a line that ends in the open, a Door beside no Wall, a building with one way in, a blind alley, or
 * ground that is cut off. A plan that breaks one makes no file.
 */
import {
  BUILDING,
  CARRIAGE,
  EAST,
  NORTH,
  SIDES,
  SOUTH,
  VERGE,
  WEST,
  type Canvas,
  type PlacedObject,
  type Side,
} from './canvas.ts'
import { bandOf, type Road } from './roads.ts'

/** The four Edges that meet at the corner at the north-west of the Tile `x`, `y`, each as a Tile and one of its sides. */
const edgesAt = (x: number, y: number): readonly (readonly [number, number, Side])[] => [
  [x, y, NORTH],
  [x, y, WEST],
  [x - 1, y - 1, SOUTH],
  [x - 1, y - 1, EAST],
]

/** Every Tile with its index. */
function* tilesOf({ width, height }: Canvas): Generator<readonly [number, number, number]> {
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      yield [x, y, y * width + x]
    }
  }
}

/**
 * The roads whose ends lie neither at the rim nor in the carriageway of another road, and the ground on which cars
 * drive that none reaches from the rim, i.e. by Tiles of such ground and by gates.
 */
function roadProblems(canvas: Canvas, roads: readonly Road[]): string[] {
  const problems: string[] = []
  const isDriven = (x: number, y: number) => canvas.has(x, y) && canvas.driven[canvas.at(x, y)] === 1
  /** A car also crosses the verge of a road, e.g. to a drive. */
  const isCrossed = (x: number, y: number) =>
    isDriven(x, y) || (canvas.has(x, y) && canvas.use[canvas.at(x, y)] === VERGE)
  for (const road of roads) {
    const middle = road.at + road.verge + Math.floor(road.carriage / 2)
    for (const beyond of [road.from - 1, road.to]) {
      const [x, y] = road.axis === 'we' ? [beyond, middle] : [middle, beyond]
      if (canvas.has(x, y) && !isDriven(x, y)) {
        problems.push(`A road ends at ${x}, ${y}, short of the rim and of any other road`)
      }
    }
    const { x, y } = bandOf(road)
    for (const verge of ['first', 'last'] as const) {
      if ((road.stops ?? []).filter((stop) => stop.verge === verge).length > 1) {
        problems.push(`The road from ${x}, ${y} has several bus stops on one side`)
      }
    }
  }
  const reached = new Uint8Array(canvas.width * canvas.height)
  const queue: (readonly [number, number])[] = []
  const reach = (x: number, y: number) => {
    if (isCrossed(x, y) && reached[canvas.at(x, y)] === 0) {
      reached[canvas.at(x, y)] = 1
      queue.push([x, y])
    }
  }
  for (const [x, y] of tilesOf(canvas)) {
    if (x === 0 || y === 0 || x === canvas.width - 1 || y === canvas.height - 1) {
      reach(x, y)
    }
  }
  for (const [x, y] of queue) {
    for (const side of SIDES) {
      if (canvas.passes(x, y, side) >= 0) {
        reach(...canvas.beside(x, y, side))
      }
    }
  }
  const lost = [...tilesOf(canvas)].filter(([x, y, index]) => isDriven(x, y) && reached[index] === 0)
  if (lost.length > 0) {
    problems.push(`No car reaches ${lost.length} Tiles of road or yard from the rim, e.g. ${lost[0]?.slice(0, 2)}`)
  }
  return problems
}

/** A building open on a side, one without a roof or with two, and a roof over open ground. */
function buildingProblems(canvas: Canvas): string[] {
  const problems: string[] = []
  const roofed = new Int32Array(canvas.width * canvas.height)
  for (const roof of canvas.roofs) {
    for (let y = roof.y; y < roof.y + roof.depth; y += 1) {
      for (let x = roof.x; x < roof.x + roof.width; x += 1) {
        roofed[canvas.at(x, y)] = (roofed[canvas.at(x, y)] ?? 0) + 1
      }
    }
  }
  for (const [x, y, index] of tilesOf(canvas)) {
    const isInside = canvas.use[index] === BUILDING
    if (roofed[index] !== (isInside || canvas.canopy[index] === 1 ? 1 : 0)) {
      problems.push(`${roofed[index]} roofs cover the Tile ${x}, ${y}`)
    }
    for (const side of SIDES) {
      const [bx, by] = canvas.beside(x, y, side)
      const beyond = canvas.has(bx, by) ? canvas.building[canvas.at(bx, by)] : 0
      if (isInside && beyond !== canvas.building[index] && canvas.edge(x, y, side) === null) {
        problems.push(`A building is open at ${x}, ${y}`)
      }
    }
  }
  return problems
}

/**
 * Each line: where only one Edge piece ends in a corner of the Tiles, a gate, a carriageway, or the rim is beside it;
 * and beside each Door, Doorway, and gate the line goes on at both ends.
 */
/** Lines that stand in the open and never in a building. */
const FOR_THE_OPEN = /fence|hedge|rampart|barbed_wire/

function lineProblems(canvas: Canvas): string[] {
  const problems: string[] = []
  const { kinds } = canvas
  for (const [x, y] of tilesOf(canvas)) {
    if (x === 0 || y === 0) {
      continue
    }
    const around = edgesAt(x, y)
    const pieces = around.filter(([a, b, side]) => canvas.edge(a, b, side) !== null)
    if (pieces.length !== 1) {
      continue
    }
    const isAlone = pieces.some(([a, b, side]) => canvas.alone.has(canvas.key(a, b, side)))
    const isGate = around.some(([a, b, side]) => canvas.openings.has(canvas.key(a, b, side)))
    const isAtRoad = [
      [x, y],
      [x - 1, y],
      [x, y - 1],
      [x - 1, y - 1],
    ].some(([a = 0, b = 0]) => canvas.use[canvas.at(a, b)] === CARRIAGE)
    if (!isAlone && !isGate && !isAtRoad) {
      problems.push(`A line ends in the open at ${x}, ${y}`)
    }
  }
  const isDoor = (kind: string) => !kinds.blocks(kind) && /door|gate|arch/.test(kind)
  let through = 0
  for (const [x, y, index] of tilesOf(canvas)) {
    for (const side of [NORTH, WEST] as const) {
      const piece = canvas.edge(x, y, side)
      if (piece !== null && FOR_THE_OPEN.test(piece.kind) && canvas.building[index] !== 0) {
        const [a, b] = canvas.beside(x, y, side)
        if (canvas.has(a, b) && canvas.building[canvas.at(a, b)] === canvas.building[index]) {
          problems.push(...(through === 0 ? [`The ${piece.kind} runs through a building at ${x}, ${y}`] : []))
          through += 1
        }
      }
      if (piece === null || !isDoor(piece.kind)) {
        continue
      }
      const ends: readonly (readonly [number, number])[] =
        side === NORTH
          ? [
              [x, y],
              [x + 1, y],
            ]
          : [
              [x, y],
              [x, y + 1],
            ]
      for (const [a, b] of ends) {
        const isAtRim = a === 0 || b === 0 || a === canvas.width || b === canvas.height
        const lines = edgesAt(a, b).filter(
          ([c, d, each]) =>
            canvas.has(c, d) && canvas.key(c, d, each) !== canvas.key(x, y, side) && canvas.edge(c, d, each) !== null,
        )
        if (!isAtRim && lines.length === 0) {
          problems.push(`The ${piece.kind} at ${x}, ${y} has nothing beside it at ${a}, ${b}`)
        }
      }
    }
  }
  return problems
}

/** The Tiles that are reached from one another without a Door or a gate: each has the number of its part, from 0. */
function partsOf(canvas: Canvas): { readonly part: Int32Array; readonly count: number } {
  const part = new Int32Array(canvas.width * canvas.height).fill(-1)
  let count = 0
  for (const [x0, y0, first] of tilesOf(canvas)) {
    if (part[first] !== -1) {
      continue
    }
    part[first] = count
    const queue: (readonly [number, number])[] = [[x0, y0]]
    for (const [x, y] of queue) {
      for (const side of SIDES) {
        const [bx, by] = canvas.beside(x, y, side)
        if (
          canvas.has(bx, by) &&
          part[canvas.at(bx, by)] === -1 &&
          canvas.edge(x, y, side) === null &&
          !canvas.openings.has(canvas.key(x, y, side))
        ) {
          part[canvas.at(bx, by)] = count
          queue.push([bx, by])
        }
      }
    }
    count += 1
  }
  return { part, count }
}

/** A room, a yard, or a building of some size has two ways in, or a window where it is a room. */
function wayProblems(canvas: Canvas): string[] {
  const { part, count } = partsOf(canvas)
  const problems: string[] = []
  const size = new Int32Array(count)
  const ways = Array.from({ length: count }, () => new Set<string>())
  const windows = new Int32Array(count)
  const first = new Array<string>(count).fill('')
  const isRoom = new Uint8Array(count)
  const atRim = new Uint8Array(count)
  const doors = new Map<number, Set<string>>()
  const ground = new Map<number, number>()
  for (const [x, y, index] of tilesOf(canvas)) {
    const own = part[index] ?? 0
    size[own] = (size[own] ?? 0) + 1
    first[own] ||= `${x}, ${y}`
    const building = canvas.building[index] ?? 0
    isRoom[own] = building > 0 ? 1 : 0
    ground.set(building, (ground.get(building) ?? 0) + 1)
    for (const side of SIDES) {
      const [bx, by] = canvas.beside(x, y, side)
      const piece = canvas.edge(x, y, side)
      if (!canvas.has(bx, by)) {
        atRim[own] = piece === null ? 1 : (atRim[own] ?? 0)
        continue
      }
      const next = canvas.at(bx, by)
      if (part[next] === own) {
        continue
      }
      if (canvas.passes(x, y, side) >= 0) {
        // Doors side by side are one way: it is named by its place without the last few Tiles.
        const way = `${part[next]}/${side}/${side % 2 === 0 ? y : x}/${Math.floor((side % 2 === 0 ? x : y) / 5)}`
        ways[own]?.add(way)
        if (building > 0 && canvas.building[next] !== building) {
          doors.set(building, (doors.get(building) ?? new Set()).add(way))
        }
      } else if (piece !== null && !canvas.kinds.hides(piece.kind)) {
        windows[own] = (windows[own] ?? 0) + 1
      }
    }
  }
  for (let own = 0; own < count; own += 1) {
    const isLarge = (size[own] ?? 0) >= (isRoom[own] === 1 ? 13 : 30)
    const isSeen = isRoom[own] === 1 && (windows[own] ?? 0) > 0
    if (isLarge && atRim[own] === 0 && !isSeen && (ways[own]?.size ?? 0) < 2) {
      problems.push(`The ${isRoom[own] === 1 ? 'room' : 'ground'} around ${first[own]} has only one way in`)
    }
  }
  for (const [building, tiles] of ground) {
    if (building > 0 && tiles >= 20 && (doors.get(building)?.size ?? 0) < 2) {
      problems.push(`The building ${building} of ${tiles} Tiles has only one way in`)
    }
  }
  return problems
}

/**
 * Blind alleys: open ground outside at most 3 Tiles wide that is closed at one end and, for more than twice its width,
 * on both sides.
 */
function alleyProblems(canvas: Canvas): string[] {
  const problems: string[] = []
  const isOpen = (x: number, y: number) =>
    canvas.has(x, y) && canvas.filled[canvas.at(x, y)] === 0 && canvas.use[canvas.at(x, y)] !== BUILDING
  for (const [x, y] of tilesOf(canvas)) {
    for (const ahead of SIDES) {
      const left = ((ahead + 3) % 4) as Side
      const right = ((ahead + 1) % 4) as Side
      const back = ((ahead + 2) % 4) as Side
      if (!isOpen(x, y) || canvas.passes(x, y, left) >= 0 || canvas.passes(x, y, back) >= 0) {
        continue
      }
      // From the corner at its closed end and its left, how wide it is.
      const row: [number, number][] = [[x, y]]
      let [ax, ay] = [x, y]
      while (row.length <= 3 && canvas.passes(ax, ay, right) >= 0 && isOpen(...canvas.beside(ax, ay, right))) {
        ;[ax, ay] = canvas.beside(ax, ay, right)
        row.push([ax, ay])
      }
      if (row.length > 3 || row.some(([a, b]) => canvas.passes(a, b, back) >= 0)) {
        continue
      }
      const isClosedAt = ([a, b]: readonly [number, number], side: Side) =>
        !canvas.has(...canvas.beside(a, b, side)) || canvas.passes(a, b, side) < 0
      let long = 0
      let line: readonly (readonly [number, number])[] = row
      while (
        line.every(([a, b]) => isOpen(a, b)) &&
        isClosedAt(line[0] ?? [x, y], left) &&
        isClosedAt(line.at(-1) ?? [x, y], right)
      ) {
        long += 1
        if (line.some(([a, b]) => canvas.passes(a, b, ahead) < 0)) {
          break
        }
        line = line.map(([a, b]) => canvas.beside(a, b, ahead))
      }
      if (long > 2 * row.length) {
        problems.push(`A blind alley ${row.length} wide and ${long} long starts at ${x}, ${y}`)
      }
    }
  }
  return problems
}

/** The Tiles a Tile object fills. */
function tilesUnder(canvas: Canvas, { kind, x, y, turns }: PlacedObject): (readonly [number, number])[] {
  const [w0, h0] = canvas.kinds.size(kind)
  const [w, h] = turns % 2 === 1 ? [h0, w0] : [w0, h0]
  return Array.from({ length: w * h }, (_, k) => [x + (k % w), y + Math.floor(k / w)] as const)
}

const VEHICLES =
  /^(sedan|hatchback|pickup|van|bus|police_car|ambulance|fire_engine|lorry|semi_trailer|tractor_unit|military_truck|armoured_car|missile_carrier|fuel_truck|technical|battle_tank)$/
const TRASH = /^(dumpster|skip_container)$/

/** Cars where none can drive, trash containers in the open, Sandbags that shield nothing, and what no roof covers. */
function objectProblems(canvas: Canvas): string[] {
  const problems: string[] = []
  const sandbags = new Set(canvas.objects.filter(({ kind }) => kind === 'sandbags').map(({ x, y }) => canvas.at(x, y)))
  for (const object of canvas.objects) {
    const { kind, x, y } = object
    const tiles = tilesUnder(canvas, object)
    if (
      VEHICLES.test(kind) &&
      !tiles.every(([a, b]) => canvas.driven[canvas.at(a, b)] === 1 || canvas.use[canvas.at(a, b)] === BUILDING)
    ) {
      problems.push(`The ${kind} at ${x}, ${y} stands where no car drives`)
    }
    const [first = [x, y]] = tiles
    const ceiling = canvas.ceilings.get(canvas.building[canvas.at(...first)] ?? 0) ?? Infinity
    if (canvas.kinds.tall(kind) > ceiling) {
      problems.push(`The ${kind} at ${x}, ${y} is higher than the roof over it`)
    }
    const isBesideLine = tiles.some(([a, b]) =>
      SIDES.some((side) => {
        const [c, d] = canvas.beside(a, b, side)
        return canvas.edge(a, b, side) !== null || (canvas.has(c, d) && canvas.edge(c, d, side) !== null)
      }),
    )
    if (TRASH.test(kind) && !isBesideLine) {
      problems.push(`The ${kind} at ${x}, ${y} stands beside no Wall and no fence`)
    }
    if (kind === 'sandbags') {
      const group = [canvas.at(x, y)]
      for (const index of group) {
        const [cx, cy] = [index % canvas.width, Math.floor(index / canvas.width)]
        for (const [dx, dy] of [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => [a, b] as const))) {
          const next = canvas.has(cx + dx, cy + dy) ? canvas.at(cx + dx, cy + dy) : -1
          if (sandbags.has(next) && !group.includes(next)) {
            group.push(next)
          }
        }
      }
      if (group.length < 3) {
        problems.push(`The Sandbags at ${x}, ${y} stand almost alone`)
      }
    }
  }
  return problems
}

export function problemsOf(canvas: Canvas, roads: readonly Road[]): string[] {
  const cutOff = canvas.cutOff()
  const [first = 0] = cutOff
  return [
    ...canvas.problems,
    ...roadProblems(canvas, roads),
    ...buildingProblems(canvas),
    ...lineProblems(canvas),
    ...wayProblems(canvas),
    ...alleyProblems(canvas),
    ...objectProblems(canvas),
    ...(cutOff.length > 0
      ? [`${cutOff.length} open Tiles are cut off, e.g. ${first % canvas.width}, ${Math.floor(first / canvas.width)}`]
      : []),
  ]
}
