/**
 * What no Combat map of this tool may have, whatever its plan says: a road that ends anywhere but at the rim or in
 * another road, a line that ends in the open, a building with a hole in its outer Walls or without a roof, and ground
 * that is cut off. A plan that breaks one makes no file.
 */
import { BUILDING, CARRIAGE, EAST, NORTH, SIDES, SOUTH, WEST, type Canvas, type Side } from './canvas.ts'
import { bandOf, type Road } from './roads.ts'

/** The roads whose ends lie neither at the rim nor in the carriageway of another road, and those off the rim altogether. */
function roadProblems(canvas: Canvas, roads: readonly Road[]): string[] {
  const { n } = canvas
  const problems: string[] = []
  const isCarriage = (x: number, y: number) => canvas.has(x, y) && canvas.use[canvas.at(x, y)] === CARRIAGE
  for (const road of roads) {
    const middle = road.at + road.verge + Math.floor(road.carriage / 2)
    for (const beyond of [road.from - 1, road.to]) {
      const [x, y] = road.axis === 'we' ? [beyond, middle] : [middle, beyond]
      if (canvas.has(x, y) && !isCarriage(x, y)) {
        problems.push(`A road ends at ${x}, ${y}, short of the rim and of any other road`)
      }
    }
  }
  const queue: (readonly [number, number])[] = []
  const reached = new Uint8Array(n * n)
  const reach = (x: number, y: number) => {
    if (isCarriage(x, y) && reached[canvas.at(x, y)] === 0) {
      reached[canvas.at(x, y)] = 1
      queue.push([x, y])
    }
  }
  for (let k = 0; k < n; k += 1) {
    reach(k, 0)
    reach(k, n - 1)
    reach(0, k)
    reach(n - 1, k)
  }
  for (const [x, y] of queue) {
    for (const side of SIDES) {
      reach(...canvas.beside(x, y, side))
    }
  }
  for (const road of roads) {
    const { x, y } = bandOf(road)
    const [a, b] = road.axis === 'we' ? [x, y + road.verge] : [x + road.verge, y]
    if (reached[canvas.at(a, b)] === 0) {
      problems.push(`The road from ${x}, ${y} leads to no rim`)
    }
  }
  return problems
}

export function problemsOf(canvas: Canvas, roads: readonly Road[]): string[] {
  const { n } = canvas
  const problems = roadProblems(canvas, roads)

  // Each building: a Wall, a Door, or a window on every outer Edge, and one roof over every Tile.
  const roofed = new Int32Array(n * n)
  for (const roof of canvas.roofs) {
    for (let y = roof.y; y < roof.y + roof.depth; y += 1) {
      for (let x = roof.x; x < roof.x + roof.width; x += 1) {
        roofed[canvas.at(x, y)] = (roofed[canvas.at(x, y)] ?? 0) + 1
      }
    }
  }
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const index = canvas.at(x, y)
      const isInside = canvas.use[index] === BUILDING
      if (roofed[index] !== (isInside ? 1 : 0)) {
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
  }

  // Each line: where only one Edge piece ends in a corner of the Tiles, a gate, a carriageway, or the rim is beside it.
  for (let y = 1; y < n; y += 1) {
    for (let x = 1; x < n; x += 1) {
      // The four Edges that meet at the north-west corner of the Tile x, y.
      const around: readonly (readonly [number, number, Side])[] = [
        [x, y, NORTH],
        [x, y, WEST],
        [x - 1, y - 1, SOUTH],
        [x - 1, y - 1, EAST],
      ]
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
  }

  const cutOff = canvas.cutOff()
  if (cutOff > 0) {
    problems.push(`${cutOff} open Tiles are cut off`)
  }
  return problems
}
