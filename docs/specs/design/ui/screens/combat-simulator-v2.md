# Combat Simulator V2

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM2 |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Combat simulator V2 screen of the graphical user interface: how it opens, how its Map view draws a Combat map and is turned, zoomed, and moved, and its Combat panel, in which a Tactical combat is set up, placed, and played by hand. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is decided by where things stand, so it cannot be judged from a table of numbers: the Game designer has to see the ground. The Combat simulator V2 is the screen that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in three dimensions, from any side, as the place where Tactical combat is built and tried.

What must be read off the screen is the layout: where a Combatant can pass, see, and take cover. So its Map view draws plainly, in one flat colour for each kind of Piece, looks down at a slant from outside the Combat map, and cuts down the walls that would hide a floor. A Tactical combat is set up and played on that same view, by hand for both sides, and the view answers before a decision what it would cost and what it would leave open.

It is a tool for the Game designer and it is unfinished, so it is hidden twice: behind a setting that is off, and behind Dev mode. It stands beside the [Combat simulator](combat-simulator.md), which it leaves as it is.

# Glossary

| Term | Definition |
| --- | --- |
| Combat simulator V2 | The screen of the GUI that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in the Map view, and on which the Game designer builds and tries [Tactical combat](../../mechanics/tactical-combat.md#combat-map). |
| Map view | The drawing of one Combat map in three dimensions, which the Game designer turns, zooms, and moves. |
| Combat panel | The part of the Combat simulator V2 in which the Game designer sets up a Tactical combat and plays it, one [Tactical action](../../mechanics/tactical-combat.md#play) at a time. |

# Opening the Combat simulator V2

Only the Game designer who has asked for the Combat simulator V2 sees a way to it. The [Main menu](main-menu.md) shows a Combat simulator V2 button while the [Global configuration](../../foundation/configuration.md#global-configuration) setting Combat simulator V2 shown is on and the setting [Dev mode on](../gui.md#developer-tools) is on. The button shows the Combat simulator V2 in place of the [Main menu](../../foundation/campaign-lifecycle.md#glossary).

| Setting | Permitted values | Game build default | Set by |
| --- | --- | --- | --- |
| Combat simulator V2 shown | On or off | Off | The "Show Combat simulator V2 on the Main menu" checkbox of the [developer tools](../gui.md#developer-tools), which [Dev mode](../../foundation/engine-contract.md#principals-and-access) gates. |

A test reaches the screen with neither setting: an address whose query holds `combat-simulator-v2`, e.g. `?combat-simulator-v2`, opens the game at the Combat simulator V2 when the [Session](../../foundation/core-concepts.md#campaign-and-session) has no [Current campaign](../../foundation/core-concepts.md#campaign-and-session).

The Combat simulator V2 has a [close control](../visual-design.md#close-controls). It and the Escape key show the Main menu again.

# Layout

The Combat simulator V2 gives the screen to the Map view, under one row of controls. From left to right the row holds the title "Combat simulator V2", the controls below, and the close control:

- **Combat map:** a select of every [CombatMap](../../mechanics/tactical-combat.md#combatmap) that `session.combatSimulator.getCombatMaps()` returns, in that order, each shown by its `name`. The screen opens with the first, and selecting another shows it in the [opening view](#camera).
- **Walls:** a neutral button that turns [cutting walls down](#walls-cut-down) off and on, and that the W key presses. It reads "Show all walls" while walls are cut down, as they are when the screen opens, and "Cut walls" while every wall stands at its full height.
- **Reset view:** a neutral button that brings the Map view back to its opening view.
- **Combat:** a neutral button that opens and closes the [Combat panel](#combat-panel), and that the C key presses. It reads "Set up combat" while the Combat panel is closed and "Close combat" while it is open.

Under the row, at the left side of the Map view, a legend names each kind of [Piece](../../mechanics/tactical-combat.md#pieces) and each [Starting area](../../mechanics/tactical-combat.md#combat-map) beside its colour.

[Combat Map Editor](combat-map-editor.md) states what drawing a Combat map adds to the row and to the select.

# Map view

The Map view shows the whole Combat map as a model seen from outside, so that the Game designer reads its rooms, its openings, and its cover at a glance. It is drawn by the graphics hardware. Where the browser offers no WebGL 2, the message "The Map view needs WebGL 2, which this browser does not offer." stands in its place, and the rest of the screen works.

## Drawing of the Pieces

A Piece is told from another by its shape and its colour alone, so the Map view uses no texture: every surface has the one flat colour of its kind, lit by one sun and by the sky, and the sun casts soft shadows on the floor. The floor shows the grid of [Tiles](../../mechanics/tactical-combat.md#combat-map) as thin lines, and buildings have no roof.

| What | Drawn as |
| --- | --- |
| Wall | A thin box 2.5 metres high along its [Edge](../../mechanics/tactical-combat.md#combat-map). |
| [Wall with window](../../mechanics/tactical-combat.md#pieces) | A [Wall](../../mechanics/tactical-combat.md#pieces) with an opening through it from 1 metre to 2 metres above the floor. |
| Door | A panel 2 metres high in Accent, between two posts and under a lintel that reach the height of a Wall. |
| Doorway | The posts and the lintel of a [Door](../../mechanics/tactical-combat.md#pieces), with nothing between them. |
| Half-wall | A thin box 1 metre high along its Edge. |
| Sandbags | A block 1 metre high that fills its Tile. |
| Starting area | A tint on the floor of its Tiles: one colour for the Agents' side and another for the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat). |

## Camera

The camera never distorts the ground: it draws without perspective, so that a Tile has the same size wherever it lies and distances compare across the Combat map. In the opening view it looks at the centre of the Combat map from the south-east, down along the diagonal of a cube, i.e. the isometric angle, zoomed so that the whole Combat map is in view.

- **Turn:** dragging with the primary mouse button, or with the middle one, turns the camera around the vertical line through the point it looks at, and never changes how steeply it looks down. The Q key and the E key turn it by 45° to the left and to the right.
- **Zoom:** the mouse wheel zooms in and out, between the whole Combat map in view and 6 Tiles across the height of the Map view.
- **Pan:** dragging with the secondary mouse button moves the point the camera looks at over the floor, and never past the rim of the Combat map.

## Walls cut down

A wall of a building hides the floor behind it from a camera that looks down at a slant, and the floor inside a building is what the Game designer needs to read. A Tile is indoors when every way from it to the rim of the Combat map crosses a Wall, a Wall with window, a Door, or a [Doorway](../../mechanics/tactical-combat.md#pieces). While walls are cut down, each of those four is drawn cut down to a stub 0.3 metres high while the Tile on its side away from the camera is indoors, and follows the camera as it turns. A [Half-wall](../../mechanics/tactical-combat.md#pieces) and [Sandbags](../../mechanics/tactical-combat.md#pieces) are never cut down.

# Combat panel

A Tactical combat is tried where its ground is seen, so the Combat panel stands at the right side of the Map view, and the Map view is where its [Combatants](../../mechanics/domain-model.md#combat) are placed and moved. The Combat panel shows one of three parts, after how far the Tactical combat has come: the setup, [Placement](../../mechanics/tactical-combat.md#play), or the [Tactical rounds](../../mechanics/tactical-combat.md#play).

Closing the Combat panel loses nothing: a Tactical combat under way stands as it was when the Combat panel opens again, until the screen closes. While one is under way, the Combat map select is disabled.

## Setup

Who fights is set before where they stand. The setup lists the Agents' side above the Enemies' side, each as one row per Combatant in the order of the side. A row holds a Name field, a [Tactical speed](../../mechanics/tactical-combat.md#play) field for a whole number from 0 to 200, and a Remove button, which is disabled on the only row of a side. An Add button under each side appends a row named after its side and its place, e.g. "Agent 5", with the Tactical speed of the row above it. The setup opens with 4 Combatants on each side, each with a Tactical speed of 60.

Place is the primary button. It has `session.combatSimulator.startTacticalCombat(setup)` start a Tactical combat of the rows on the Combat map shown, and shows Placement. While the Combat map shown is not a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps), Place is disabled and the line "This Combat map is not valid, so no Tactical combat is fought on it." stands above it in Warning. When the operation rejects the setup, its message stands there instead.

## Combatants on the Map view

A Combatant must be told from the ground and from the other side at a glance, and its [Facing](../../mechanics/tactical-combat.md#position-and-sight) must read from wherever the camera stands. Each is a figure of a few solids on its Tile: a body in the colour of the Starting area of its side, a head, and a bar at the height of its shoulders that points along its Facing. The selected Combatant stands in a ring on the floor in Accent.

While the Combat panel shows Placement or the Tactical rounds, the primary mouse button on the Map view selects and acts, so the camera is turned with the middle mouse button or with the Q key and the E key. The pointer is read on the floor: the Tile under the pointer is the one whose floor the pointer is over. While a Combatant is selected, the Escape key deselects it and leaves the screen open.

## Placement

Placement is done by hand on the Map view, where the Starting areas are seen. The Combat panel lists the Combatants and shows the selected one as it does in the Tactical rounds, and during Placement pressing the row of any Combatant selects it.

- **Drag:** pressing the primary mouse button on a Combatant selects it, and dragging it to a Tile of the Starting area of its side on which no other Combatant stands makes the Place action there, with the Facing it has. Released anywhere else, it stays where it was.
- **Rotate left, Rotate right:** two neutral buttons, which the Left arrow key and the Right arrow key press. Each makes the Place action for the selected Combatant where it stands, with the Facing 45° to the left or to the right of the one it has.
- **Begin:** the primary button, which makes the Begin action and shows the Tactical rounds.
- **Back to setup:** a neutral button that drops the Tactical combat and shows the setup with its rows as they were.

## Tactical rounds

The Game designer plays both sides, so the Combat panel always says whose [Tactical phase](../../mechanics/tactical-combat.md#play) it is, and offers only what that side can do. From top to bottom it holds:

1. **Phase line:** the Tactical round and the side, e.g. "Tactical round 2 · Agents' side".
2. **Combatants:** every Combatant, the Agents' side first, each with its name and its [Time Units](../../mechanics/tactical-combat.md#play) over its [Maximum Time Units](../../mechanics/tactical-combat.md#play), e.g. "41.3 / 55.0 TU". Pressing a row of the side whose Tactical phase it is selects its Combatant, as pressing the primary mouse button on its figure does.
3. **Selected Combatant:** its name, its Facing, and the Rotate left and Rotate right buttons, which the Left arrow key and the Right arrow key press. Each makes the [Rotation](../../mechanics/tactical-combat.md#rotation) by 45° to that side, reads its cost, e.g. "Rotate left (1.0 TU)", and is disabled while the Combatant has fewer Time Units.
4. **Readouts:** the lines of the [Path](../../mechanics/tactical-combat.md#position-and-sight) and of the outlook, which are described below.
5. **End phase:** the primary button, which the N key presses. It makes the End phase action and deselects.
6. **End combat:** a neutral button that, after a confirmation, drops the Tactical combat and shows the setup.

What a decision costs and what it leaves open is shown before it is made, on the Map view and in the readouts, from `getTacticalOptions` for the selected Combatant and `getTacticalOutlook` for a Tile:

- **Reach:** each Tile on which a [Move](../../mechanics/tactical-combat.md#position-and-sight) of the selected Combatant can end is tinted, the stronger the more Time Units the Move leaves.
- **Path:** while the pointer is over such a Tile, the Path to it is drawn as a line on the floor, and a readout gives its cost and what it leaves, e.g. "Move: 13.7 TU, 41.3 TU left". Pressing the primary mouse button there makes the Move.
- **Outlook:** the outlook is that of the Tile under the pointer while a Move of the selected Combatant can end there, and otherwise that of the Tile it stands on. Each side of the Tile that has cover is marked by a bar along its Edge, low for [Half cover](../../mechanics/tactical-combat.md#pieces) and high for [Full cover](../../mechanics/tactical-combat.md#pieces), and a line runs from the Tile to each Combatant of the other side in [Line of sight](../../mechanics/tactical-combat.md#position-and-sight). A readout names each of those Combatants with the cover the Tile has against it, and says where the Tile lies outside its [Cone](../../mechanics/tactical-combat.md#position-and-sight), e.g. "Enemy 2: Half cover, outside its Cone".
- **Cone:** the Cone of the selected Combatant is drawn on the floor as a wedge 120° wide and 8 Tiles long from the centre of its Tile. While the pointer is over the Tile of another Combatant, the Cone of that Combatant is drawn instead.

# TODOs

- TODO (later): The setup kept between [Sessions](../../foundation/core-concepts.md#campaign-and-session).
- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat simulator V2.
