# Piece Catalogue

| Metadata | Value |
| --- | --- |
| Spec ID | PCAT |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Piece catalogue of the Combat simulator V2 is for, what a kind of Piece is set against in it, and why a Piece is broken there as in a fight. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A kind of [Piece](../../mechanics/tactical-combat.md#pieces) is game data, and whether it is right shows only when it is seen: whether a van looks like a van, whether its [Voxels](../../mechanics/tactical-combat.md#combat-map) stop a shot where the van is drawn, and whether it breaks as a van would. The Piece catalogue lets the Game designer look at each kind alone, at all kinds side by side, and at a whole [Combat map](../../mechanics/tactical-combat.md#combat-map) without a fight, on the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary).

Reviewing is comparing. The catalogue sets the look of a kind against its Voxels and against what the rules know of it, and lets the Game designer break it. A kind is drawn and broken there by what draws and breaks it in a fight, so that what is reviewed is what is fought on.

It changes neither a Combat map nor a [Tactical combat](../../mechanics/tactical-combat.md#combat-map).

# Glossary

| Term | Definition |
| --- | --- |
| Piece catalogue | The part of the [Combat simulator V2](combat-simulator-v2.md#glossary) in which the Game designer reviews each kind of [Piece](../../mechanics/tactical-combat.md#pieces) of the [Game build](../../foundation/core-concepts.md#game-build-and-content): its look, its [Voxels](../../mechanics/tactical-combat.md#combat-map), what the rules know of it, and how it breaks. |

# Opening the Piece catalogue

The Piece catalogue is a way of using the Combat simulator V2, as the [Map editor](combat-map-editor.md#glossary) is. It stands in the place of the [Combat panel](combat-simulator-v2.md#glossary), is never open together with the Map editor, and cannot be opened while a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is under way.

# Comparing a kind

A kind of Piece is judged against several things, so the Piece catalogue shows each beside it:

- **A person:** a kind shown alone stands beside a standing and a [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) figure, so that its size is read against a person.
- **The other kinds:** all kinds of the Game build stand in rows on one ground.
- **What stops a shot:** the outline of every Voxel is drawn over the look of a Piece, told apart by whether the Voxel stops a shot, and over a figure the outline of every Voxel of its body. So what is drawn is set against what the rules read.
- **What the rules know:** the facts of the kind, e.g. whether it shelters a Combatant and what it is made of.

# Breaking a Piece

How a kind breaks is part of how it looks, so the Game designer sends any [Explosive](../../mechanics/tactical-combat.md#blasts) of the Game build at a Piece, or makes a small hole in it. The Piece breaks by what a [Blast](../../mechanics/tactical-combat.md#blasts) does to Pieces and by nothing else of one: nobody is harmed, and no [Tile](../../mechanics/tactical-combat.md#combat-map) burns. It stays broken until it is restored or something else is shown.
