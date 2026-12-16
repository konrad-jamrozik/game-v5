# Combat Map Editor

| Metadata | Value |
| --- | --- |
| Spec ID | MAPED |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Map editor of the Combat simulator V2: its Brushes and Strokes, finding, picking, and filling with a Brush, Regions and Stamps and what is done with them, undo, the checks and Measures it shows, and the Custom Combat maps it makes, with the setting that keeps them and their export and import as text. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Combat map](../../mechanics/tactical-combat.md#combat-map) is easier drawn than typed: whether a room works shows only once its walls stand. The Map editor lets the Game designer draw a Combat map on the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary) itself, so that the ground is seen from any side while it is made.

Editing is painting. The Game designer picks a Brush, which says what to put and where it stands, and presses or drags on the floor; the Map view shows what a Stroke covers before it changes anything. Every change is kept at once and can be undone, and the checks of a valid Combat map stay in view, so that a broken Combat map is noticed when it breaks.

A large change is made on a Region, a rectangle of Tiles marked on the floor, whose content is copied as a Stamp, moved, turned, mirrored, filled, cleared, or remade by the [Map generator](../../mechanics/map-generation.md#glossary), which makes whole Combat maps too.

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

A [CombatMap](../../mechanics/tactical-combat.md#combatmap) of the Game build is content, and the Map editor never changes one: what it changes is a Custom Combat map. The Combat map select of the Combat simulator V2 lists every Custom Combat map after the CombatMaps of the Game build, under the label "Custom", in the order in which they were made, each by its name.

No two Combat maps of the select have the same name. Where the name of a new Custom Combat map is taken, the Map editor adds a space and the lowest whole number from 2 that makes the name new, e.g. "Compound copy 2".

The Custom Combat maps are a [Global configuration](../../foundation/configuration.md#global-configuration) setting, so they outlast the [Session](../../foundation/core-concepts.md#campaign-and-session):

| Setting | Permitted values | Game build default | Set by |
| --- | --- | --- | --- |
| Custom Combat maps | A list of Combat maps, each with the properties of a [CombatMap](../../mechanics/tactical-combat.md#combatmap), and each with a name no other has | An empty list | Every change the Map editor makes |

# Opening the Map editor

The Map editor is a way of using the Combat simulator V2, not a screen of its own, so one button of that screen's row of controls opens it: after the button that turns [cutting walls down](combat-simulator-v2.md#walls-cut-down) off and on stands a neutral button that the M key presses. It reads "Edit map" while the Map editor is closed and "Close editor" while it is open. The Map editor stands in the place of the [Combat panel](combat-simulator-v2.md#glossary) while it is open, and the button is disabled from Place until a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is dropped, so that no Stroke changes its ground.

While the Map editor is open, its panel stands at the right side of the Map view, and on a Custom Combat map the primary mouse button on the Map view makes [Strokes](#strokes), and a click of the secondary one [erases what is under the pointer](#erasing-by-click). The camera is then panned with the middle mouse button alone, and turned as it always is. Closing the Map editor loses nothing.

From top to bottom the panel holds the [map controls](#map-controls), the [Brushes](#brushes), the [Region part](#regions) while a Region is marked, the Undo and Redo buttons, the [checks](#checks), the [Measures](#measures), the Export and Import buttons, and the [Try it](#try-it) button. While the Map editor is open, the [Help dialog](combat-simulator-v2.md#help-dialog) lists the keys and the clicks of the Map editor.

While the Combat map shown is a CombatMap of the Game build, the line "A Combat map of the Game build is not edited. Duplicate it to edit a copy." stands at the top of the panel, and every control that would change the Combat map is disabled: the Name field, the size fields, Resize, Delete, the Brushes, Undo, Redo, and every operation on a Region but Copy.

# Map controls

The map controls act on a Combat map as a whole.

- **New:** a neutral button that makes a Custom Combat map named "Custom map", 40 Tiles wide and 32 high, that holds nothing, and shows it.
- **Generate:** a neutral button that opens the [Generate dialog](#generate-dialog), in which the [Map generator](../../mechanics/map-generation.md#glossary) makes a Custom Combat map.
- **Duplicate:** a neutral button that makes a Custom Combat map equal to the Combat map shown, named after it with " copy" added, and shows it.
- **Delete:** a destructive button that, after a [confirmation](../visual-design.md#dialogs), removes the Custom Combat map shown for good. The select then shows its first Combat map.
- **Name:** a field holding the name of the Custom Combat map shown. A new name applies when the field loses the focus or the Enter key is pressed. An empty name, or one another Combat map of the select has, is not taken, and the field shows the earlier name again.
- **Size:** a Width field and a Height field, each a whole number from 1 to 120, and a neutral Resize button that gives the Custom Combat map shown that size. Its north-west corner stays where it is: Tiles and Edges that no longer lie on the Combat map are dropped with what they hold, and new ones hold nothing.

# Generate dialog

Generate opens a [dialog](../visual-design.md#dialogs) titled "Generate Combat map", in which the Map generator makes a Custom Combat map. It holds:

- **Biome:** a select of every [Biome](../../mechanics/map-generation.md#glossary) by its `name`.
- **Method:** a select of the four [Generation methods](../../mechanics/map-generation.md#generation-methods) by their names.
- **Width** and **Height:** fields of a whole number from 16 to 120 each.
- **[Map seed](../../mechanics/map-generation.md#glossary):** a field of the Map seed.
- **Drafts:** a select of 1, 4, 8, and 16, the number of [Drafts](../../mechanics/map-generation.md#map-score) the generation makes.
- **Generate:** the primary button, which starts the generation.

The dialog opens with the values of the last generation, with the Map seed after it, e.g. 13 after 12, and at the first with the first Biome by name, Mosaic, 48 by 40 Tiles, the Map seed 1, and 8 Drafts.

A large Combat map takes seconds, so the screen answers throughout a generation, and in place of the Generate button the dialog shows a bar of how far it has come, e.g. "Draft 3 of 8", and a neutral Cancel button that stops it and makes nothing. When it ends, the kept [Draft](../../mechanics/map-generation.md#glossary) becomes a new Custom Combat map named after the Biome, the [Generation method](../../mechanics/map-generation.md#glossary), and the Map seed, e.g. "Desert, Districts 12", which the Map editor shows, and the dialog closes.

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
- **Quarter turn:** for the Brush of a Tile object, a neutral button that turns what the Brush puts by a quarter turn clockwise, and that the Z key presses while no Region is marked. It holds an arrow and nothing else, which points north while the Brush puts the kind unturned and turns with each press.

## Finding a Brush

With a Brush for each kind of Piece the groups are long, so a Brush is also found by its name, taken from the Combat map, or taken again from those used last:

- **Find:** a search field above the groups. While it holds text, the groups give way to every Brush of any group whose name holds that text, whatever its case, in the order of the groups. The Slash key puts the focus in it, and the Escape key in it empties it.
- **Recent:** a row above the groups of the last 8 Brushes with which a change was made, the newest first, each with the Variant, the Material, and the Quarter turn it was used with, shown by its small picture with its name in a tooltip, and none twice. A click on one selects that Brush with those, and while the Map editor is open, the keys 1 to 8 do so in place of selecting Speeds. They are kept until the screen closes.
- **Pick:** a click of the primary mouse button with the Alt key held selects the Brush of what is under the pointer, with its variant and its quarter turns, and changes nothing: that of the Edge piece or the Tile object that a [click of the secondary mouse button](#erasing-by-click) would erase, and where there is none, that of the ground of the Tile under the pointer.

## Strokes

The pointer is read on the floor, so that a wall in front never hides the place behind it: the Tile under the pointer is the one whose floor the pointer is over, and the Edge under the pointer is the Edge of that Tile nearest to it. What a Stroke covers follows from the Brush:

- **Edges:** with a Brush for Edges, i.e. one of an Edge piece or Erase Edge, a Stroke covers the Edge under the pointer at the press and, after a drag, every Edge of the same straight line from that Edge to the pointer, so that one drag draws one straight wall.
- **Rectangles:** with Room, Flat roof, or Gable roof, a Stroke covers the rectangle of Tiles between the Tile under the pointer at the press and the Tile under the pointer.
- **Several Tiles:** with the Brush of a Tile object of several Tiles, a Stroke covers the Tiles that the Tile object fills, as the Brush is turned, with the Tile under the pointer at its north-west corner.
- **Flood fill:** with a Brush of the ground, a Stroke pressed with the [Ctrl](../gui.md#glossary) key held covers the Tile under the pointer and every Tile reached from it from neighbour to neighbour through Tiles of the same ground as it, whatever stands on their Edges.
- **Tiles:** with every other Brush, e.g. that of a Tile object of a single Tile, of the ground, or of a Starting area, a Stroke covers every Tile the pointer passes over.

The Map view highlights what the selected Brush would start on, the Edge or the Tiles under the pointer, and during a Stroke everything the Stroke covers, in Danger where a Tile object would not be put. A Stroke changes the Custom Combat map when the button is released, as one change. The Escape key during a Stroke drops the Stroke, changes nothing, and leaves the screen open. A pointer that leaves the Combat map during a Stroke counts as on the Tile of the rim nearest to it.

## Erasing by click

Taking one thing away needs no change of Brush. On a Custom Combat map, a click of the secondary mouse button erases what is under the pointer, whichever Brush is selected. It erases by the first of these that finds something to erase, and changes nothing when none does:

1. **Edge nearby:** the Edge piece of the Edge under the pointer, while the pointer is at most a quarter of a Tile from that Edge.
2. **Tile:** what the Tile under the pointer holds, as the Erase Tile Brush removes it.
3. **Edge:** the Edge piece of the Edge under the pointer.

Such a click erases neither the ground nor a roof. A drag with the secondary mouse button turns the camera, as it does without the Map editor.

# Regions

A change to many Tiles starts by marking them. On any Combat map, a drag with the primary mouse button pressed with the Shift key held marks a Region, the rectangle of Tiles between the Tile under the pointer at the press and the Tile under the pointer, and [Ctrl](../gui.md#glossary)+A marks the whole Combat map. The Map view outlines the Region in Accent. It stays marked until another is marked, the select shows another Combat map, or the Escape key unmarks it, where no Stroke and no Paste is under way.

What a Region holds is the Edge pieces of the Edges of its Tiles, its outline among them, the Tile objects and the roofs that lie wholly in it, the ground of its Tiles, and the [Starting area](../../mechanics/tactical-combat.md#combat-map) of each of them. While a Region is marked, the Region part of the panel shows its size, e.g. "12 × 8 Tiles", and "Acts on", five checkboxes, Edge pieces, Tile objects, Ground, Roofs, and Starting areas, which say which of these the operations take, put, and clear, and which are all on when the screen opens. Its operations are neutral buttons:

- **Copy:** Ctrl+C. Makes the Stamp what the Region holds, of what Acts on takes.
- **Cut:** Ctrl+X, which then does not turn the [Screen limit](../visual-design.md#glossary) on or off. Copies, then deletes.
- **Delete:** the Delete key. Of what Acts on takes, takes away the Edge pieces of the Edges of the Region, every Tile object and roof that fills or covers a Tile of it, each whole, and the ground of its Tiles, which become bare, and takes its Tiles out of their Starting areas.
- **Fill:** puts what the selected Brush puts over the Region: a Brush of an Edge piece on each Edge of its outline, as Room does; a Brush of a Tile object, turned as the Brush is, on as many places as fit wholly in the Region, in rows from its north-west corner; a Brush of the ground or of a Starting area on each of its Tiles; Flat roof and Gable roof one roof over the Region; and an Erase Brush takes away from the Region what a Stroke of it would take. It is disabled where Acts on leaves out what the Brush puts.
- **Turn:** the Z key. Turns what the Region holds by a quarter turn clockwise, keeping its north-west corner where it is, so that the Region becomes as wide as it was high; each Tile object turns with it.
- **Mirror ↔ and Mirror ↕:** mirror what the Region holds from west to east and from north to south. A Tile object is never mirrored: it stands at the mirrored place, turned to face the mirrored way, so that from west to east 1 quarter turn becomes 3 and 3 becomes 1, and from north to south 0 becomes 2 and 2 becomes 0.
- **Move:** the arrow keys move what the Region holds, and the Region with it, by 1 Tile in their direction, and by 5 with the Shift key held.
- **Regenerate:** a "Make" select of Fitting and the five [Parcel kinds](../../mechanics/map-generation.md#glossary), which opens at Fitting; a Biome select of every [Biome](../../mechanics/map-generation.md#glossary) by its `name`, which opens at the Biome of the last generation; and a Regenerate button, with which the Map generator [remakes](../../mechanics/map-generation.md#regeneration) the Region as one [Parcel](../../mechanics/map-generation.md#glossary) of the Parcel kind that Make names, or of the one it fits to the ground around where Make reads Fitting. Each press draws another [Map seed](../../mechanics/map-generation.md#glossary), so that pressing again gives another Parcel.

Turn, Mirror, and Move take what the Region holds as Cut does and put it where it goes as Paste does, and none is made where any of it would leave the Combat map. Every operation but Copy is one [step](#undo-and-redo), and the Region stays marked after each, where its Tiles now are.

## Stamps

The Stamp outlasts a change of the Combat map shown, until the screen closes, so that a part of one Combat map, e.g. a house of a CombatMap of the Game build, is put down on another. While there is a Stamp, the Region part shows Paste, a neutral button that Ctrl+V presses even while no Region is marked, and that starts a Paste: the Stamp follows the pointer, with its north-west corner on the Tile under the pointer, and the Map view shows what it would cover, in Danger where it would not lie wholly on the Combat map. Each click of the primary mouse button puts it down there, as one step, and the Escape key ends the Paste. While a Paste is under way, the Z key turns the Stamp and the Mirror buttons mirror it, as they do what a Region holds.

A Stamp put down acts on what Acts on takes: the rectangle it covers loses what Delete would take, and the Stamp's content takes its place, except that an Edge of the outline on which the Stamp has no Edge piece keeps its own, so that a Stamp of a lone house leaves the walls of a neighbour standing.

# Undo and redo

Drawing is trying, so a change must be cheap to take back. Each change of a Custom Combat map by a Stroke, by a click that erases, by an operation on a Region, by a Stamp put down, by Resize, or by a new name is one step. The Undo button, which Ctrl+Z presses, takes the last step back, and the Redo button, which Ctrl+Y presses, makes a step taken back again; a new step drops the steps taken back.

The Map editor keeps the last 100 steps of the Custom Combat map shown, and forgets them when the select shows another Combat map or the screen closes. New, Generate, Duplicate, Delete, and Import are not steps.

# Checks

A Combat map under way is broken many times before it is done, so the Map editor never refuses a change that breaks it; it shows the breakage instead. The panel lists the checks of a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps), Room to stand once for each side and One ground, and each follows every change at once:

- A check that holds reads its name and "✓" in Positive.
- A check that fails reads its name and its count in Danger, e.g. "Room to stand, Agents' side: 3 of 8 Tiles" or "One ground: 12 open Tiles cut off".

The Map view marks with a cross in Warning each Tile a failed check is about: every Tile of a Starting area that has too few, and every open Tile cut off from the largest ground, i.e. the largest set of open Tiles reached from one another.

# Measures

Whether a Combat map makes a good fight shows in part before it is fought on, so under the checks the panel shows the [Map score](../../mechanics/map-generation.md#map-score) of the Combat map shown, of either kind, with the measures it is made of, e.g. "Map score 74: Separation 52 Tiles, Lanes 3, Sheltering share 31%, Evenness 88%". They follow every change at once, and while no way leads from one Starting area to the other, they read "[Map score](../../mechanics/map-generation.md#glossary) 0: no way between the Starting areas".

# Export and import

A Custom Combat map becomes content as a CombatMap [GDR](../../foundation/core-concepts.md#game-build-and-content) file, so the text that leaves and enters the Map editor is exactly that file.

- **Export:** a neutral button that opens a dialog titled "Export Combat map". It holds the Combat map shown, of either kind, as the read-only text of one CombatMap GDR file, and a Copy button that copies the text. The identifier in the text is the name in lowercase, with each run of characters other than letters and digits replaced by `_`.
- **Import:** a neutral button that opens a dialog titled "Import Combat map", with an empty text field and an Import button. Import makes a Custom Combat map from the text of one CombatMap GDR file, with the name the text gives, and shows it. The Custom Combat map made need not be valid. A text that is not one CombatMap with the properties of a [CombatMap](../../mechanics/tactical-combat.md#combatmap) makes nothing, and the dialog says what is wrong with it.

# Try it

Whether a Combat map works shows only when it is fought on, so the way from drawing to fighting is one button. Try it is a neutral button that closes the Map editor, so that the [Combat panel](combat-simulator-v2.md#glossary) shows, and starts a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) of the rows of its [setup](combat-simulator-v2.md#setup) on the Combat map shown, of either kind, as the Place button of the setup does. It is disabled while a check fails.
