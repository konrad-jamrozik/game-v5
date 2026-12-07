# Combat Map Editor

| Metadata | Value |
| --- | --- |
| Spec ID | MAPED |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Map editor of the Combat simulator V2: its Brushes and Strokes, undo, the checks it shows, and the Custom Combat maps it makes, with the setting that keeps them and their export and import as text. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Combat map](../../mechanics/tactical-combat.md#combat-map) is easier drawn than typed: whether a room works shows only once its walls stand. The Map editor lets the Game designer draw a Combat map on the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary) itself, so that the ground is seen from any side while it is made.

Editing is painting. The Game designer picks a Brush, which says what to put and where it stands, and presses or drags on the floor; the Map view shows what a Stroke covers before it changes anything. Every change is kept at once and can be undone, and the checks of a valid Combat map stay in view, so that a broken Combat map is noticed when it breaks rather than when it is fought on.

What the Map editor makes is a Custom Combat map, which the browser keeps rather than the Game build. Exported, it is the text of a CombatMap GDR file, which is how a Custom Combat map becomes content.

# Glossary

| Term | Definition |
| --- | --- |
| Map editor | The part of the [Combat simulator V2](combat-simulator-v2.md#glossary) in which the Game designer changes a Custom Combat map by Strokes on the [Map view](combat-simulator-v2.md#glossary). |
| Custom Combat map | A [Combat map](../../mechanics/tactical-combat.md#combat-map) that the Game designer made in the Map editor and that [Global configuration](../../foundation/engine-contract.md#persisted-data) keeps, rather than the [Game build](../../foundation/core-concepts.md#game-build-and-content). It need not be a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps). |
| Brush | What a Stroke does: it puts one kind of thing on [Edges](../../mechanics/tactical-combat.md#combat-map) or on [Tiles](../../mechanics/tactical-combat.md#combat-map), or takes away what they hold. |
| Stroke | One press of the primary mouse button on the Map view, with the drag that follows it, up to the release of the button. |

# Custom Combat maps

A [CombatMap](../../mechanics/tactical-combat.md#combatmap) of the Game build is content, and the Map editor never changes one: what it changes is a Custom Combat map. The Combat map select of the Combat simulator V2 lists every Custom Combat map after the CombatMaps of the Game build, under the label "Custom", in the order in which they were made, each by its name.

No two Combat maps of the select have the same name. Where the name of a new Custom Combat map is taken, the Map editor adds a space and the lowest whole number from 2 that makes the name new, e.g. "Compound copy 2".

The Custom Combat maps are a [Global configuration](../../foundation/configuration.md#global-configuration) setting, so they outlast the [Session](../../foundation/core-concepts.md#campaign-and-session):

| Setting | Permitted values | Game build default | Set by |
| --- | --- | --- | --- |
| Custom Combat maps | A list of Combat maps, each with the properties of a [CombatMap](../../mechanics/tactical-combat.md#combatmap), and each with a name no other has | An empty list | Every change the Map editor makes |

# Opening the Map editor

The Map editor is a way of using the Combat simulator V2, not a screen of its own, so one button of that screen's row of controls opens it: after the button that turns [cutting walls down](combat-simulator-v2.md#walls-cut-down) off and on stands a neutral button that the M key presses. It reads "Edit map" while the Map editor is closed and "Close editor" while it is open. The Map editor stands in the place of the [Combat panel](combat-simulator-v2.md#glossary) while it is open, and the button is disabled from Place until a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is dropped, so that no Stroke changes its ground.

While the Map editor is open, its panel stands at the right side of the Map view, and on a Custom Combat map the primary mouse button on the Map view makes [Strokes](#strokes), and a click of the secondary one [erases what is under the pointer](#erasing-by-click). The camera is then panned with the middle mouse button alone, and turned as it always is. Closing the Map editor loses nothing.

From top to bottom the panel holds the [map controls](#map-controls), the [Brushes](#brushes), the Undo and Redo buttons, the [checks](#checks), the Export and Import buttons, and the [Try it](#try-it) button.

While the Combat map shown is a CombatMap of the Game build, the line "A Combat map of the Game build is not edited. Duplicate it to edit a copy." stands at the top of the panel, and every control that would change the Combat map is disabled: the Name field, the size fields, Resize, Delete, the Brushes, Undo, and Redo.

# Map controls

The map controls act on a Combat map as a whole.

- **New:** a neutral button that makes a Custom Combat map named "Custom map", 40 Tiles wide and 32 high, that holds nothing, and shows it.
- **Duplicate:** a neutral button that makes a Custom Combat map equal to the Combat map shown, named after it with " copy" added, and shows it.
- **Delete:** a destructive button that, after a [confirmation](../visual-design.md#dialogs), removes the Custom Combat map shown for good. The select then shows its first Combat map.
- **Name:** a field holding the name of the Custom Combat map shown. A new name applies when the field loses the focus or the Enter key is pressed. An empty name, or one another Combat map of the select has, is not taken, and the field shows the earlier name again.
- **Size:** a Width field and a Height field, each a whole number from 1 to 100, and a neutral Resize button that gives the Custom Combat map shown that size. Its north-west corner stays where it is: Tiles and Edges that no longer lie on the Combat map are dropped with what they hold, and new ones hold nothing.

# Brushes

A Brush says what a Stroke puts and where, and what there is to put is the content of the Game build, so the Brushes are made from it: a new kind of [Piece](../../mechanics/tactical-combat.md#pieces) is a new Brush, with no change to the Map editor. The Brushes stand in five groups, each under its heading, and only the group of the selected Brush shows its Brushes, each by its name beside a small picture of what it puts. One Brush is selected at a time, and the Map editor opens with the Brush of the [Wall](../../mechanics/tactical-combat.md#pieces).

| Group | Brushes | What a Stroke does |
| --- | --- | --- |
| [Edge pieces](../../mechanics/tactical-combat.md#pieces) | One for each [PieceKind](../../mechanics/tactical-combat.md#piecekind) of [Edge piece](../../mechanics/tactical-combat.md#pieces), by its `name`; Room; Erase Edge | The Brush of a kind puts that Edge piece on each Edge it covers, in place of what the Edge held. Room puts the Edge piece of the Brush of a kind that was selected last, a Wall where none was, on each Edge of the outline of the rectangle of Tiles it covers. Erase Edge removes the Edge piece of each Edge it covers. |
| [Tile objects](../../mechanics/tactical-combat.md#pieces) | One for each PieceKind of [Tile object](../../mechanics/tactical-combat.md#pieces), by its `name`; Erase Tile | The Brush of a kind puts Tile objects of that kind: one of a single Tile on each Tile the Stroke covers, and one of several Tiles once, on the Tiles the Stroke covers at its end. Each Tile object that filled a Tile it now fills goes whole, and no Tile it fills stays in a [Starting area](../../mechanics/tactical-combat.md#combat-map). A Tile object that would not lie on the Combat map with every Tile it fills is not put. Erase Tile removes each Tile object that fills a Tile it covers, and takes the Tile out of its Starting area. |
| Ground | One for each [PieceMaterial](../../mechanics/tactical-combat.md#piecematerial) that covers `ground`, by its `name`; Bare ground | Gives the ground of each Tile it covers that PieceMaterial, or none. |
| Roofs | Flat roof; Gable roof; Erase roof | Flat roof and Gable roof put a roof of that `shape` over the rectangle of Tiles the Stroke covers, in place of every roof that covered one of them. Erase roof removes each roof that covers a Tile it covers. |
| Starting areas | Starting area of the Agents' side; Starting area of the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat) | Makes each Tile it covers a Tile of that Starting area, in place of the Tile object that filled it and of the Starting area it was in. |

Under the groups stand the controls that say which of several a Brush puts, each shown only while the selected Brush has a use for it:

- **Variant:** a select of the variants of the kind of the selected Brush, by their `name`, after "Standard", the kind without a variant, at which it opens.
- **Material:** for Flat roof and Gable roof, a select of the PieceMaterials that cover `roof`, by their `name`.
- **Quarter turn:** for the Brush of a Tile object, a neutral button that turns what the Brush puts by a quarter turn clockwise, and that the Z key presses. It holds an arrow and nothing else, which points north while the Brush puts the kind unturned and turns with each press.

## Strokes

The pointer is read on the floor, so that a wall in front never hides the place behind it: the Tile under the pointer is the one whose floor the pointer is over, and the Edge under the pointer is the Edge of that Tile nearest to it. What a Stroke covers follows from the Brush:

- **Edges:** with a Brush for Edges, i.e. one of an Edge piece or Erase Edge, a Stroke covers the Edge under the pointer at the press and, after a drag, every Edge of the same straight line from that Edge to the pointer, so that one drag draws one straight wall.
- **Rectangles:** with Room, Flat roof, or Gable roof, a Stroke covers the rectangle of Tiles between the Tile under the pointer at the press and the Tile under the pointer.
- **Several Tiles:** with the Brush of a Tile object of several Tiles, a Stroke covers the Tiles that the Tile object fills, as the Brush is turned, with the Tile under the pointer at its north-west corner.
- **Tiles:** with every other Brush, e.g. that of a Tile object of a single Tile, of the ground, or of a Starting area, a Stroke covers every Tile the pointer passes over.

The Map view highlights what the selected Brush would start on, the Edge or the Tiles under the pointer, and during a Stroke everything the Stroke covers, in Danger where a Tile object would not be put. A Stroke changes the Custom Combat map when the button is released, as one change. The Escape key during a Stroke drops the Stroke, changes nothing, and leaves the screen open. A pointer that leaves the Combat map during a Stroke counts as on the Tile of the rim nearest to it.

## Erasing by click

Taking one thing away needs no change of Brush. On a Custom Combat map, a click of the secondary mouse button erases what is under the pointer, whichever Brush is selected. It erases by the first of these that finds something to erase, and changes nothing when none does:

1. **Edge nearby:** the Edge piece of the Edge under the pointer, while the pointer is at most a quarter of a Tile from that Edge.
2. **Tile:** what the Tile under the pointer holds, as the Erase Tile Brush removes it.
3. **Edge:** the Edge piece of the Edge under the pointer.

Such a click erases neither the ground nor a roof. A drag with the secondary mouse button turns the camera, as it does without the Map editor.

# Undo and redo

Drawing is trying, so a change must be cheap to take back. Each change of a Custom Combat map by a Stroke, by a click that erases, by Resize, or by a new name is one step. The Undo button, which [Ctrl](../gui.md#glossary)+Z presses, takes the last step back, and the Redo button, which Ctrl+Y presses, makes a step taken back again; a new step drops the steps taken back.

The Map editor keeps the last 100 steps of the Custom Combat map shown, and forgets them when the select shows another Combat map or the screen closes. New, Duplicate, Delete, and Import are not steps.

# Checks

A Combat map under way is broken many times before it is done, so the Map editor never refuses a change that breaks it; it shows the breakage instead. The panel lists the checks of a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps), Room to stand once for each side and One ground, and each follows every change at once:

- A check that holds reads its name and "✓" in Positive.
- A check that fails reads its name and its count in Danger, e.g. "Room to stand, Agents' side: 3 of 8 Tiles" or "One ground: 12 open Tiles cut off".

The Map view marks with a cross in Warning each Tile a failed check is about: every Tile of a Starting area that has too few, and every open Tile cut off from the largest ground, i.e. the largest set of open Tiles reached from one another.

# Export and import

A Custom Combat map becomes content as a CombatMap [GDR](../../foundation/core-concepts.md#game-build-and-content) file, so the text that leaves and enters the Map editor is exactly that file.

- **Export:** a neutral button that opens a dialog titled "Export Combat map". It holds the Combat map shown, of either kind, as the read-only text of one CombatMap GDR file, and a Copy button that copies the text. The identifier in the text is the name in lowercase, with each run of characters other than letters and digits replaced by `_`.
- **Import:** a neutral button that opens a dialog titled "Import Combat map", with an empty text field and an Import button. Import makes a Custom Combat map from the text of one CombatMap GDR file, with the name the text gives, and shows it. The Custom Combat map made need not be valid. A text that is not one CombatMap with the properties of a [CombatMap](../../mechanics/tactical-combat.md#combatmap) makes nothing, and the dialog says what is wrong with it.

# Try it

Whether a Combat map works shows only when it is fought on, so the way from drawing to fighting is one button. Try it is a neutral button that closes the Map editor, so that the [Combat panel](combat-simulator-v2.md#glossary) shows, and starts a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) of the rows of its [setup](combat-simulator-v2.md#setup) on the Combat map shown, of either kind, as the Place button of the setup does. It is disabled while a check fails.
