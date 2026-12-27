/** A picture of a Combat map from above, for a look at its layout before the game shows it. */
import { crc32, deflateSync } from 'node:zlib'
import type { Canvas, EdgeName } from './canvas.ts'

type Colour = readonly [number, number, number]

/** How many pixels a Tile is on a side. */
const SCALE = 8

const GREENERY = /tree|bush|pine|hedge|bramble|plant|flower|corn|wheat|vegetable/
const VEHICLE = /sedan|hatchback|pickup|van|bus$|truck|tractor|wagon|forklift/

function objectColour(kind: string): Colour {
  if (GREENERY.test(kind)) {
    return [20, 80, 25]
  }
  if (VEHICLE.test(kind)) {
    return [170, 30, 160]
  }
  return kind === 'sandbags' ? [240, 220, 120] : [60, 45, 30]
}

/** Black for a Wall, blue for a window, cyan for what opens, orange for a fence, and red for any other line. */
function edgeColour({ kind }: EdgeName): Colour {
  if (/window|shopfront/.test(kind)) {
    return [60, 120, 255]
  }
  if (kind === 'wall') {
    return [0, 0, 0]
  }
  if (/door|gate/.test(kind)) {
    return [0, 255, 255]
  }
  return kind.includes('fence') ? [255, 140, 0] : [255, 40, 40]
}

function png(size: number, pixels: Buffer): Buffer {
  const chunk = (type: string, data: Buffer) => {
    const body = Buffer.concat([Buffer.from(type), data])
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const sum = Buffer.alloc(4)
    sum.writeUInt32BE(crc32(body))
    return Buffer.concat([length, body, sum])
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 2
  const rows = Array.from({ length: size }, (_, y) =>
    Buffer.concat([Buffer.alloc(1), pixels.subarray(y * size * 3, (y + 1) * size * 3)]),
  )
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(rows))),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

export function pictureOf(canvas: Canvas): Buffer {
  const { n } = canvas
  const size = n * SCALE + 2
  const pixels = Buffer.alloc(size * size * 3)
  const box = (x: number, y: number, w: number, h: number, colour: Colour, share = 1) => {
    for (let b = Math.max(0, y); b < Math.min(size, y + h); b += 1) {
      for (let a = Math.max(0, x); a < Math.min(size, x + w); a += 1) {
        for (let k = 0; k < 3; k += 1) {
          const at = (b * size + a) * 3 + k
          pixels[at] = (pixels[at] ?? 0) * (1 - share) + (colour[k] ?? 0) * share
        }
      }
    }
  }
  const colourOf = (material: string): Colour => {
    const colour = Number.parseInt((canvas.kinds.colors.get(material) ?? '#ff00ff').slice(1), 16)
    return [colour >> 16, (colour >> 8) & 255, colour & 255]
  }
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const index = canvas.at(x, y)
      box(x * SCALE, y * SCALE, SCALE, SCALE, colourOf(canvas.ground[index] ?? ''))
      if (canvas.areas[index] !== '.') {
        box(x * SCALE, y * SCALE, SCALE, SCALE, canvas.areas[index] === 'A' ? [60, 110, 230] : [230, 60, 60], 0.5)
      }
    }
  }
  for (const roof of canvas.roofs) {
    box(roof.x * SCALE, roof.y * SCALE, roof.width * SCALE, roof.depth * SCALE, [150, 60, 60], 0.35)
  }
  for (const { kind, x, y, turns } of canvas.objects) {
    const [w, h] = canvas.kinds.size(kind)
    const [across, deep] = turns % 2 === 1 ? [h, w] : [w, h]
    box(x * SCALE + 1, y * SCALE + 1, across * SCALE - 1, deep * SCALE - 1, objectColour(kind))
  }
  canvas.north.forEach((piece, k) => {
    if (piece !== null) {
      box((k % n) * SCALE, Math.floor(k / n) * SCALE - 1, SCALE + 1, 2, edgeColour(piece))
    }
  })
  canvas.west.forEach((piece, k) => {
    if (piece !== null) {
      box((k % (n + 1)) * SCALE - 1, Math.floor(k / (n + 1)) * SCALE, 2, SCALE + 1, edgeColour(piece))
    }
  })
  return png(size, pixels)
}
