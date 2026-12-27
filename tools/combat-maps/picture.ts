/**
 * A picture of a Combat map from above, without its roofs, for a look at its layout before the game shows it: its
 * ground, the parts of every Tile object from the lowest to the highest, its lines, and its Starting areas, with the
 * numbers of its columns and rows along two sides.
 */
import { crc32, deflateSync } from 'node:zlib'
import type { Canvas, EdgeName, PlacedObject } from './canvas.ts'

type Colour = readonly [number, number, number]

/** How many Voxels a Tile is on a side, and how many pixels. */
const VOXELS = 15
const SCALE = 15
const MARGIN = 18

/** Black for a Wall, blue for a window, cyan for what opens, orange for a fence, and red for any other line. */
function edgeColour({ kind }: EdgeName): Colour {
  if (/window|shopfront|glass/.test(kind)) {
    return [60, 120, 255]
  }
  if (/^(wall|high_wall)/.test(kind)) {
    return [0, 0, 0]
  }
  if (/door|gate|arch|barrier/.test(kind)) {
    return [0, 230, 230]
  }
  return /fence|wire/.test(kind) ? [255, 140, 0] : [235, 40, 40]
}

/** A digit, 3 pixels wide and 5 high, row by row. */
const digitRows = (digit: number): readonly number[] => {
  const shapes = [
    [7, 5, 5, 5, 7],
    [2, 6, 2, 2, 7],
    [7, 1, 7, 4, 7],
    [7, 1, 7, 1, 7],
    [5, 5, 7, 1, 1],
    [7, 4, 7, 1, 7],
    [7, 4, 7, 5, 7],
    [7, 1, 1, 1, 1],
    [7, 5, 7, 5, 7],
    [7, 5, 7, 1, 7],
  ]
  return shapes[digit] ?? []
}

function png(width: number, height: number, pixels: Buffer): Buffer {
  const chunk = (type: string, data: Buffer) => {
    const body = Buffer.concat([Buffer.from(type), data])
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const sum = Buffer.alloc(4)
    sum.writeUInt32BE(crc32(body))
    return Buffer.concat([length, body, sum])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8
  header[9] = 2
  const rows = Array.from({ length: height }, (_, y) =>
    Buffer.concat([Buffer.alloc(1), pixels.subarray(y * width * 3, (y + 1) * width * 3)]),
  )
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(rows))),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

export function pictureOf(canvas: Canvas): Buffer {
  const [wide, high] = [canvas.width * SCALE + 2 * MARGIN, canvas.height * SCALE + 2 * MARGIN]
  const pixels = Buffer.alloc(wide * high * 3, 28)
  const dot = (x: number, y: number, colour: Colour, share: number) => {
    if (x < 0 || y < 0 || x >= wide || y >= high) {
      return
    }
    const at = (y * wide + x) * 3
    for (let k = 0; k < 3; k += 1) {
      pixels[at + k] = (pixels[at + k] ?? 0) * (1 - share) + (colour[k] ?? 0) * share
    }
  }
  const box = (x: number, y: number, w: number, h: number, colour: Colour, share = 1, isRound = false) => {
    const [x0, y0, x1, y1] = [Math.round(x), Math.round(y), Math.round(x + w), Math.round(y + h)]
    for (let b = y0; b < Math.max(y1, y0 + 1); b += 1) {
      for (let a = x0; a < Math.max(x1, x0 + 1); a += 1) {
        const [du, dv] = [(a + 0.5 - x - w / 2) / (w / 2), (b + 0.5 - y - h / 2) / (h / 2)]
        if (!isRound || du * du + dv * dv <= 1) {
          dot(a, b, colour, share)
        }
      }
    }
  }
  const colourOf = (material: string): Colour => {
    const colour = Number.parseInt((canvas.kinds.colors.get(material) ?? '#ff00ff').slice(1), 16)
    return [colour >> 16, (colour >> 8) & 255, colour & 255]
  }
  const number = (value: number, x: number, y: number) => {
    ;[...String(value)].forEach((digit, place) => {
      digitRows(Number(digit)).forEach((bits, row) => {
        for (let column = 0; column < 3; column += 1) {
          if ((bits >> (2 - column)) & 1) {
            box(x + place * 4 + column, y + row, 1, 1, [230, 230, 230])
          }
        }
      })
    })
  }
  const at = (tiles: number) => MARGIN + tiles * SCALE
  for (let y = 0; y < canvas.height; y += 1) {
    for (let x = 0; x < canvas.width; x += 1) {
      const index = canvas.at(x, y)
      box(at(x), at(y), SCALE, SCALE, colourOf(canvas.ground[index] ?? ''))
      if ((x + y) % 2 === 0) {
        box(at(x), at(y), SCALE, SCALE, [0, 0, 0], 0.05)
      }
      if (canvas.areas[index] !== '.') {
        box(at(x), at(y), SCALE, SCALE, canvas.areas[index] === 'A' ? [40, 100, 255] : [255, 40, 40], 0.55)
      }
    }
  }
  const drawObject = ({ kind, x, y, turns, variant }: PlacedObject) => {
    const [w, h] = canvas.kinds.size(kind).map((tiles) => tiles * VOXELS) as [number, number]
    const dress = canvas.kinds.dress(kind, variant)
    const tallest = canvas.kinds.tall(kind)
    const pixel = SCALE / VOXELS
    for (const part of [...canvas.kinds.parts(kind)].sort((a, b) => a.to[1] - b.to[1])) {
      let [x0, z0, x1, z1] = [part.from[0], part.from[2], part.to[0], part.to[2]]
      let [across, deep] = [w, h]
      for (let turn = 0; turn < turns; turn += 1) {
        // A quarter turn clockwise, as one looks from above.
        ;[x0, z0, x1, z1] = [deep - z1, x0, deep - z0, x1]
        ;[across, deep] = [deep, across]
      }
      const light = 0.55 + 0.45 * (part.to[1] / tallest)
      const colour = colourOf(dress[part.material] ?? part.material).map((value) => value * light)
      box(
        at(x) + x0 * pixel,
        at(y) + z0 * pixel,
        (x1 - x0) * pixel,
        (z1 - z0) * pixel,
        colour as unknown as Colour,
        /glass|mesh/.test(part.material) ? 0.5 : 1,
        part.shape === 'ellipsoid' || (part.shape === 'cylinder' && part.axis === 'y'),
      )
    }
  }
  for (const object of [...canvas.objects].sort((a, b) => canvas.kinds.tall(a.kind) - canvas.kinds.tall(b.kind))) {
    drawObject(object)
  }
  canvas.north.forEach((piece, k) => {
    if (piece !== null) {
      box(at(k % canvas.width) - 1, at(Math.floor(k / canvas.width)) - 1, SCALE + 2, 3, edgeColour(piece))
    }
  })
  canvas.west.forEach((piece, k) => {
    if (piece !== null) {
      const across = canvas.width + 1
      box(at(k % across) - 1, at(Math.floor(k / across)) - 1, 3, SCALE + 2, edgeColour(piece))
    }
  })
  for (let x = 0; x < canvas.width; x += 1) {
    if (x % 5 === 0) {
      number(x, at(x) + 1, 6)
      number(x, at(x) + 1, high - 11)
    }
    box(at(x), MARGIN - 4, 1, x % 5 === 0 ? 4 : 2, [230, 230, 230])
  }
  for (let y = 0; y < canvas.height; y += 1) {
    if (y % 5 === 0) {
      number(y, 2, at(y) + 1)
      number(y, wide - 14, at(y) + 1)
    }
    box(MARGIN - 4, at(y), y % 5 === 0 ? 4 : 2, 1, [230, 230, 230])
  }
  return png(wide, high, pixels)
}
