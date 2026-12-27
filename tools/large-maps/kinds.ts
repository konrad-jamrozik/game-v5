/** What the tool reads of the PieceKind and PieceMaterial GDRs: how many Tiles a kind fills, and what blocks a way. */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse, parseAllDocuments } from 'yaml'

interface RawKind {
  readonly id: string
  readonly stands_on: 'tiles' | 'edge'
  readonly size?: readonly [number, number]
  readonly movement?: 'open' | 'blocked'
  readonly variants?: readonly { readonly id: string }[]
}

export class Kinds {
  private readonly byId = new Map<string, RawKind>()
  readonly colors = new Map<string, string>()

  constructor(content: string) {
    const directory = join(content, 'tactical-combat', 'piece_kinds')
    for (const file of readdirSync(directory)) {
      const kind = parse(readFileSync(join(directory, file), 'utf8')) as RawKind
      this.byId.set(kind.id, kind)
    }
    const materials = readFileSync(join(content, 'tactical-combat', 'piece_materials.yaml'), 'utf8')
    for (const document of parseAllDocuments(materials)) {
      const { id, color } = document.toJS() as { readonly id: string; readonly color: string }
      this.colors.set(id, color)
    }
  }

  private kind(id: string): RawKind {
    const kind = this.byId.get(id)
    if (kind === undefined) {
      throw new Error(`No PieceKind has the identifier ${id}`)
    }
    return kind
  }
  size(id: string): readonly [number, number] {
    return this.kind(id).size ?? [1, 1]
  }
  blocks(id: string): boolean {
    return this.kind(id).movement !== 'open'
  }
  variants(id: string): readonly string[] {
    return (this.kind(id).variants ?? []).map((variant) => variant.id)
  }
  /** Throws where a kind lacks a variant, so that a wrong name shows here and not in the game. */
  check(id: string, variant: string | null | undefined): void {
    if (variant !== null && variant !== undefined && !this.variants(id).includes(variant)) {
      throw new Error(`${id} has no variant ${variant}`)
    }
  }
}
