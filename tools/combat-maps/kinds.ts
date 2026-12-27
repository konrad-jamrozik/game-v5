/**
 * What the tool reads of the PieceKind and PieceMaterial GDRs: how many Tiles a kind fills, what blocks a way or hides
 * what lies behind it, and of which parts a kind is made, for the picture.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse, parseAllDocuments } from 'yaml'

export interface KindPart {
  readonly shape: 'box' | 'cylinder' | 'ellipsoid'
  readonly axis?: 'l' | 'y' | 'w'
  readonly from: readonly [number, number, number]
  readonly to: readonly [number, number, number]
  readonly material: string
}

interface RawKind {
  readonly id: string
  readonly stands_on: 'tiles' | 'edge'
  readonly size?: readonly [number, number]
  readonly movement?: 'open' | 'blocked'
  readonly sight?: 'open' | 'blocked'
  readonly parts: readonly KindPart[]
  readonly variants?: readonly { readonly id: string; readonly materials: Readonly<Record<string, string>> }[]
}

interface RawMaterial {
  readonly id: string
  readonly covers?: 'piece' | 'ground' | 'roof'
  readonly color: string
}

export class Kinds {
  private readonly byId = new Map<string, RawKind>()
  readonly colors = new Map<string, string>()
  private readonly covers = new Map<string, string>()

  constructor(content: string) {
    const directory = join(content, 'tactical-combat', 'piece_kinds')
    for (const file of readdirSync(directory)) {
      const kind = parse(readFileSync(join(directory, file), 'utf8')) as RawKind
      this.byId.set(kind.id, kind)
    }
    const materials = readFileSync(join(content, 'tactical-combat', 'piece_materials.yaml'), 'utf8')
    for (const document of parseAllDocuments(materials)) {
      const { id, color, covers } = document.toJS() as RawMaterial
      this.colors.set(id, color)
      this.covers.set(id, covers ?? 'piece')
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
  /** Whether a kind hides what lies behind it. */
  hides(id: string): boolean {
    return this.kind(id).sight === 'blocked'
  }
  parts(id: string): readonly KindPart[] {
    return this.kind(id).parts
  }
  /** How high a kind reaches, in Voxels. */
  tall(id: string): number {
    return Math.max(...this.kind(id).parts.map((part) => part.to[1]))
  }
  variants(id: string): readonly string[] {
    return (this.kind(id).variants ?? []).map((variant) => variant.id)
  }
  /** The PieceMaterials that a variant puts in place of those of the parts. */
  dress(id: string, variant: string | null | undefined): Readonly<Record<string, string>> {
    return this.kind(id).variants?.find((each) => each.id === variant)?.materials ?? {}
  }
  /** Throws where a kind lacks a variant, so that a wrong name shows here and not in the game. */
  check(id: string, variant: string | null | undefined): void {
    if (variant !== null && variant !== undefined && !this.variants(id).includes(variant)) {
      throw new Error(`${id} has no variant ${variant}`)
    }
  }
  /** Throws where a PieceMaterial does not cover what it is used for. */
  checkMaterial(id: string, use: 'ground' | 'roof'): void {
    if (this.covers.get(id) !== use) {
      throw new Error(`${id} is no PieceMaterial that covers ${use}`)
    }
  }
}
