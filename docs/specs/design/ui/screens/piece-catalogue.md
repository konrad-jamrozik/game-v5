# Piece Catalogue

| Metadata | Value |
| --- | --- |
| Spec ID | PCAT |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Piece catalogue of the Combat simulator V2: what it shows of each kind of Piece, how a Piece is broken in it, and what it keeps. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A kind of [Piece](../../mechanics/tactical-combat.md#pieces) is game data, and whether it is right shows only when it is seen: whether a van looks like a van, whether its [Voxels](../../mechanics/tactical-combat.md#combat-map) stop a shot where the van is drawn, and whether it breaks as a van would. The Piece catalogue lets the Game designer look at each kind alone, at all kinds side by side, and at a whole [Combat map](../../mechanics/tactical-combat.md#combat-map) without a fight, on the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary).

Reviewing is comparing. The catalogue sets the look of a kind against its Voxels and against what the rules know of it, and lets the Game designer break it with a click. A kind is drawn and broken there by what draws and breaks it in a fight, so that what is reviewed is what is fought on.

It changes neither a Combat map nor a [Tactical combat](../../mechanics/tactical-combat.md#combat-map).

# Glossary

| Term | Definition |
| --- | --- |
| Piece catalogue | The part of the [Combat simulator V2](combat-simulator-v2.md#glossary) in which the Game designer reviews each kind of [Piece](../../mechanics/tactical-combat.md#pieces) of the [Game build](../../foundation/core-concepts.md#game-build-and-content): its look, its [Voxels](../../mechanics/tactical-combat.md#combat-map), what the rules know of it, and how it breaks. |

# Opening the Piece catalogue

The Piece catalogue is a way of using the Combat simulator V2, as the [Map editor](combat-map-editor.md#glossary) is, so one button of that screen's row of controls opens it: after the button of the Map editor stands a neutral button that the C key presses. It reads "Catalogue" while the Piece catalogue is closed and "Close catalogue" while it is open.

While it is open, its panel stands in the place of the [Combat panel](combat-simulator-v2.md#glossary), and the [Map view](combat-simulator-v2.md#glossary) shows what the Show select says, in place of the [Combat map](../../mechanics/tactical-combat.md#combat-map) of the Combat map select. The button is disabled from Place until a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is dropped. The Map editor and the Piece catalogue are never open together: opening one closes the other.

The setting [Combat simulator V2 view options](combat-simulator-v2.md#view-options) also holds what the Show select, the Voxel outlines checkbox, and the Break select were last set to, and the kind last selected. It does not hold whether the Piece catalogue is open: the screen opens with it closed.

# Panel

From top to bottom the panel holds:

- **Show:** a select of what the Map view shows, which opens at "One kind":
  - "One kind": the kind selected stands alone on bare ground, with 3 [Tiles](../../mechanics/tactical-combat.md#combat-map) of ground around it, an [Edge piece](../../mechanics/tactical-combat.md#pieces) on an [Edge](../../mechanics/tactical-combat.md#combat-map) in the middle. A standing figure and a [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) figure of the Agents' side stand beside it, so that its size is read against a person.
  - "All kinds": every kind stands on one bare ground, in rows, the Edge pieces first, with 1 Tile between one and the next, each behind its `name` on the floor.
  - "Combat map": the Combat map of the Combat map select, as it is drawn in a fight, with no [Combatants](../../mechanics/domain-model.md#combat).
- **Kinds:** a list of every [PieceKind](../../mechanics/tactical-combat.md#piecekind) of the Game build by its `name`, the Edge pieces first and then the [Tile objects](../../mechanics/tactical-combat.md#pieces), each in the order of their names. One is selected, and the list opens with the first. In "All kinds" and in "Combat map", selecting a kind moves the camera to a Piece of it, where one stands.
- **Variant** and **Quarter turn:** the controls [of the Map editor](combat-map-editor.md#brushes) by those names, for the kind selected, while "One kind" is shown.
- **Facts:** what the rules know of the kind selected: its `name` and its identifier; whether it is an Edge piece or a Tile object, with its size in Tiles; its Movement, where it is an Edge piece; its Sight; whether it `shelters`; the kind it opens as, where it is a [Door](../../mechanics/tactical-combat.md#pieces); its [top](../../mechanics/tactical-combat.md#pieces), in Voxels and in metres; how many Voxels and [Voxel columns](../../mechanics/tactical-combat.md#combat-map) it has; and each [PieceMaterial](../../mechanics/tactical-combat.md#piecematerial) of its parts, by its `name` beside its colour, with whether it stops a shot.
- **Voxel outlines:** a checkbox, which opens off. While it is on, the Map view draws over the look of each Piece shown the outline of every Voxel of it, in one colour where the Voxel stops a shot and in another where it does not, and over each figure the outline of every Voxel of its [body](../../mechanics/tactical-combat.md#bodies). With the Look button of the row, this sets what is drawn against what the rules read. The Voxels checkbox of the row is disabled while the Piece catalogue is open, with a tooltip that names this one.
- **Break:** a select of what a click of the primary mouse button on the Map view does: "Nothing", at which it opens, "Small hole", and each [Explosive](../../mechanics/tactical-combat.md#blasts) of the Game build by its `name`.
- **Restore:** a neutral button that makes every Piece shown whole again and removes the rubble and the scorch.

# Breaking a Piece

How a kind breaks is part of how it looks, so the catalogue breaks a Piece by the first step of a [Blast](../../mechanics/tactical-combat.md#blast) and by nothing else of one. A click with a Break other than "Nothing" bursts at the point under the pointer, on the floor or on a Piece: with an Explosive, by its `breach_radius` and its `blast`, and with "Small hole", by a `breach_radius` of 0.2 and the `blast` of `frag`. Voxel columns break and Pieces fall as that step says, and the Map view [shows](combat-simulator-v2.md#blasts-on-the-map-view) and [sounds](../sounds.md#tactical-combat-sounds) it as in a fight. Nobody is harmed, and no Tile burns.

What is broken stays broken until Restore is pressed or the Map view shows something else, e.g. another kind, another Variant of it, or another Combat map. Restore is disabled while nothing is broken.
