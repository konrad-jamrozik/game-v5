# Combat Map Editor

| Metadata | Value |
| --- | --- |
| Spec ID | MAPED |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Map editor of the Combat simulator V2 is for, what a Custom Combat map is and how it becomes content, and why Brushes, Strokes, Regions, and Stamps change a Combat map the way they do. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Combat map](../../mechanics/tactical-combat.md#combat-map) is easier drawn than typed: whether a room works shows only once its walls stand. The Map editor lets the Game designer draw a Combat map on the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary) itself, so that the ground is seen from any side while it is made.

Editing is painting. The Game designer picks a Brush, which says what to put and where it stands, and presses or drags on the floor; the Map view shows what a Stroke covers before it changes anything. Every change is kept at once and can be undone, and the checks of a valid Combat map stay in view, so that a broken Combat map is noticed when it breaks.

A large change is made on a Region, a rectangle of Tiles marked on the floor, whose content is moved, put down elsewhere as a Stamp, or remade by the [Map generator](../../mechanics/map-generation.md#glossary), which makes whole Combat maps too.

What the Map editor makes is a Custom Combat map, which the browser keeps rather than the Game build. Exported, it is the text of a CombatMap GDR file, which is how a Custom Combat map becomes content.

# Glossary

| Term | Definition |
| --- | --- |
| Map editor | The part of the [Combat simulator V2](combat-simulator-v2.md#glossary) in which the Game designer changes a Custom Combat map by Strokes on the [Map view](combat-simulator-v2.md#glossary). |
| Custom Combat map | A [Combat map](../../mechanics/tactical-combat.md#combat-map) that the Game designer made in the Map editor and that [Global configuration](../../foundation/engine-contract.md#persisted-data) keeps, rather than the [Game build](../../foundation/core-concepts.md#game-build-and-content). It need not be a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps). |
| Brush | What a Stroke does: it puts one kind of thing on [Edges](../../mechanics/tactical-combat.md#combat-map) or on [Tiles](../../mechanics/tactical-combat.md#combat-map), or takes away what they hold. |
| Stroke | One press of the primary mouse button on the Map view, with the drag that follows it, up to the release of the button. |
| Region | A rectangle of Tiles marked on the Map view, whose content the Map editor copies, moves, turns, mirrors, fills, clears, and regenerates. |
| Stamp | What a Copy or a Cut took from a Region, which Paste puts down again. |

# Custom Combat maps

A [CombatMap](../../mechanics/tactical-combat.md#combatmap) of the [Game build](../../foundation/core-concepts.md#game-build-and-content) is content, and the Map editor never changes one: what it changes is a Custom Combat map, which starts empty, as a copy of any Combat map, from the [Map generator](../../mechanics/map-generation.md#glossary), or from text. The Combat simulator V2 offers the Custom Combat maps beside the CombatMaps of the Game build and fights on them alike, so no two of all these have the same name.

A large Combat map takes the Map generator seconds, so the screen answers meanwhile and the generation can be stopped.

There are any number of Custom Combat maps. They are a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting, so they outlast the [Session](../../foundation/core-concepts.md#campaign-and-session), and each is gone for good once the Game designer deletes it.

# Opening the Map editor

The Map editor is a way of using the Combat simulator V2, not a screen of its own: it stands in the place of the [Combat panel](combat-simulator-v2.md#glossary), and the Map view stays. It cannot be opened while a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is under way, so that no Stroke changes the ground of one, and closing it loses nothing.

# Brushes

What there is to put is the content of the Game build, so the Brushes are made from it: a new kind of [Piece](../../mechanics/tactical-combat.md#pieces) is a new Brush, with no change to the Map editor. There are Brushes for all that a Combat map holds: its [Edge pieces](../../mechanics/tactical-combat.md#pieces), its [Tile objects](../../mechanics/tactical-combat.md#pieces), its ground, its roofs, and the [Starting area](../../mechanics/tactical-combat.md#combat-map) of each side.

What a Brush puts takes the place of what cannot stand there with it, so that a Combat map is drawn over rather than cleared first. Taking one thing away needs no change of Brush: a click erases the Edge piece or the Tile object under the pointer, whichever Brush is selected.

With a Brush for each kind of Piece there are many, so a Brush is also found by its name, taken again from those used last, or picked from a thing that stands on the Combat map.

## Strokes

What a Stroke covers follows from its Brush, so that one drag draws what is usually wanted: one straight wall, one rectangle, one Tile object of several Tiles, or every Tile the pointer passes over. A Brush of the ground may also fill a whole stretch of the same ground at once.

The pointer is read on the floor, so that a wall in front never hides the place behind it. The Map view highlights what a Stroke covers, in Danger where a Tile object would not be put. A Stroke changes the Custom Combat map only as it ends, as one change, and can be dropped before.

# Regions

A change to many Tiles starts by marking them, and the Map view outlines the Region in Accent. What a Region holds is whatever stands on its Tiles, on the Edges between them, and on its outline, and the Game designer chooses which kinds of it a change takes, e.g. the Tile objects of a house and not its Walls.

- **Fill and clear:** a Region is filled with what the selected Brush puts, or emptied.
- **Move, turn, and mirror:** what a Region holds goes elsewhere, with the Region around it. A Tile object is never mirrored itself: it is turned to face the mirrored way.
- **Regenerate:** the Map generator remakes a Region as one [Parcel](../../mechanics/map-generation.md#glossary), of a [Parcel kind](../../mechanics/map-generation.md#glossary) that the Game designer names or of one that fits the ground around. Each time another [Map seed](../../mechanics/map-generation.md#glossary) is drawn, so that asking again gives another Parcel.

## Stamps

The Stamp outlasts a change of the Combat map shown, so that a part of one Combat map, e.g. a house of a CombatMap of the Game build, is put down on another. A Stamp put down takes the place of what the rectangle under it held, but for its outline: where the Stamp has no Edge piece there, the Edge keeps its own, so that a Stamp of a lone house leaves the walls of a neighbour standing.

# Undo and redo

Drawing is trying, so a change must be cheap to take back. Every change of the Custom Combat map shown is one step, whether a Stroke, a click, or an operation on a Region made it, and steps are taken back and made again one by one. The steps belong to the Combat map shown and are forgotten once another is shown. Making and deleting a Custom Combat map are no steps.

# Checks

A Combat map under way is broken many times before it is done, so the Map editor never refuses a change that breaks it; it shows the breakage instead. The checks of a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps) follow every change at once, and the Map view marks with a cross in Warning each Tile that a failed check is about.

# Measures

Whether a Combat map makes a good fight shows in part before it is fought on, so beside the checks stands the [Map score](../../mechanics/map-generation.md#glossary) of the Combat map shown, with the measures it is made of, and follows every change too.

# Export and import

A Custom Combat map becomes content as a CombatMap [GDR](../../foundation/core-concepts.md#game-build-and-content) file, so the text that leaves and enters the Map editor is exactly that file. A CombatMap of the Game build can be exported as well. An imported Combat map need not be valid, as one that is drawn need not.

# Try it

Whether a Combat map works shows only when it is fought on, so the way from drawing to fighting is one step: a Tactical combat of the [Combatants](../../mechanics/domain-model.md#combatants) who are set up in the Combat panel starts at once on the Combat map shown, if it is a valid one.
