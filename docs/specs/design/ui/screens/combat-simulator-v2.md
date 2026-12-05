# Combat Simulator V2

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM2 |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Combat simulator V2 screen of the graphical user interface: how it opens, and how its Map view draws a Combat map and is turned, zoomed, and moved. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is decided by where things stand, so it cannot be judged from a table of numbers: the Game designer has to see the ground. The Combat simulator V2 is the screen that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in three dimensions, from any side, as the place where Tactical combat is built and tried.

What must be read off the screen is the layout: where a Combatant can pass, see, and take cover. So its Map view draws plainly, in one flat colour for each kind of Piece, looks down at a slant from outside the Combat map, and cuts down the walls that would hide a floor.

It is a tool for the Game designer and it is unfinished, so it is hidden twice: behind a setting that is off, and behind Dev mode. It stands beside the [Combat simulator](combat-simulator.md), which it leaves as it is.

# Glossary

| Term | Definition |
| --- | --- |
| Combat simulator V2 | The screen of the GUI that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in the Map view, and on which the Game designer builds and tries [Tactical combat](../../mechanics/tactical-combat.md#combat-map). |
| Map view | The drawing of one Combat map in three dimensions, which the Game designer turns, zooms, and moves. |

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
- **Move:** dragging with the secondary mouse button moves the point the camera looks at over the floor, and never past the rim of the Combat map.

## Walls cut down

A wall of a building hides the floor behind it from a camera that looks down at a slant, and the floor inside a building is what the Game designer needs to read. A Tile is indoors when every way from it to the rim of the Combat map crosses a Wall, a Wall with window, a Door, or a [Doorway](../../mechanics/tactical-combat.md#pieces). While walls are cut down, each of those four is drawn cut down to a stub 0.3 metres high while the Tile on its side away from the camera is indoors, and follows the camera as it turns. A [Half-wall](../../mechanics/tactical-combat.md#pieces) and [Sandbags](../../mechanics/tactical-combat.md#pieces) are never cut down.

# TODOs

- TODO (later): Combatants on the Map view, and the controls that act for them.
- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat simulator V2.
