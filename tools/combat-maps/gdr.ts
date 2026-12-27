/** The text of a CombatMap GDR, as the Export of the Combat Map Editor writes it. */
import type { Canvas, EdgeName } from './canvas.ts'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

const letterKey = (letter: string) => (/\d/.test(letter) ? `'${letter}'` : letter)

/** The next letter not yet given, or an error where a Combat map has more to name than there are letters. */
function letterAt(place: number, what: string): string {
  const letter = LETTERS[place]
  if (letter === undefined) {
    throw new Error(`The Combat map has more ${what} than there are letters`)
  }
  return letter
}

/** The identifier that the Export gives a Combat map with this name. */
export const identifierOf = (name: string): string => name.toLowerCase().replaceAll(/[^\p{L}\p{N}]+/gu, '_')

/** A name as a value of YAML: in quotes only where it would not be read as this text without them, e.g. for its colon. */
const nameText = (name: string): string =>
  /^[A-Za-z]\w*( \w+)*$/.test(name) ? name : `'${name.replaceAll("'", "''")}'`

export function textOf(id: string, name: string, canvas: Canvas): string {
  const { width, height } = canvas
  const letters = new Map<string, string>()
  const pieces: string[] = []
  const letterOf = (piece: EdgeName | null): string => {
    if (piece === null) {
      return '.'
    }
    const piecename = `${piece.kind}/${piece.variant ?? ''}`
    const known = letters.get(piecename)
    if (known !== undefined) {
      return known
    }
    canvas.kinds.check(piece.kind, piece.variant)
    const letter = letterAt(letters.size, 'kinds of Edge piece')
    letters.set(piecename, letter)
    const variant = piece.variant === undefined ? '' : `, variant: ${piece.variant}`
    pieces.push(`  ${letterKey(letter)}: { kind: ${piece.kind}${variant} }`)
    return letter
  }
  const rows = (values: readonly string[], across: number) =>
    Array.from(
      { length: values.length / across },
      (_, k) => `  - '${values.slice(k * across, (k + 1) * across).join('')}'`,
    )
  const north = rows(canvas.north.map(letterOf), width)
  const west = rows(canvas.west.map(letterOf), width + 1)
  const materials = [...new Set(canvas.ground)]
  const groundLetters = new Map(materials.map((material, k) => [material, letterAt(k, 'kinds of ground')]))
  return [
    `id: ${id}`,
    'type: CombatMap',
    `name: ${nameText(name)}`,
    `width: ${width}`,
    `height: ${height}`,
    'edge_pieces:',
    ...pieces,
    'north_edges:',
    ...north,
    'west_edges:',
    ...west,
    'starting_areas:',
    ...rows(canvas.areas, width),
    'objects:',
    ...canvas.objects.map(({ kind, x, y, turns, variant }) => {
      const turned = turns === 0 ? '' : `, turns: ${turns}`
      return `  - { kind: ${kind}, x: ${x}, y: ${y}${turned}${variant === null ? '' : `, variant: ${variant}`} }`
    }),
    'ground_materials:',
    ...materials.map((material) => `  ${letterKey(groundLetters.get(material) ?? '.')}: ${material}`),
    'ground:',
    ...rows(
      canvas.ground.map((material) => groundLetters.get(material) ?? '.'),
      width,
    ),
    'roofs:',
    ...canvas.roofs.map(
      (r) =>
        `  - { shape: ${r.shape}, x: ${r.x}, y: ${r.y}, width: ${r.width}, depth: ${r.depth}, material: ${r.material} }`,
    ),
    '',
  ].join('\n')
}
