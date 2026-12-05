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

What must be read off the screen is the layout: where a Combatant can pass, see, and take cover. So its Map view draws plainly, in one flat colour for each kind of Piece, looks down at a slant from outside the Combat map, and cuts down the walls that would hide a floor. A Tactical combat is set up, played by hand for both sides, and played back on that same view, which answers before a decision what it would cost and what it would leave open.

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
- **Combat:** a neutral button that opens and closes the [Combat panel](#combat-panel), and that the C key presses. It reads "Set up combat" while the Combat panel is closed and "Close combat" while it is open.
- **Legend:** a neutral button that hides and shows the legend, and that the L key presses. It reads "Hide legend" while the legend is shown, as it is when the screen opens, and "Show legend" while it is hidden. The choice lasts while the screen is open.
- **Reset view:** a neutral button that brings the Map view back to its opening view.

Under the row, at the left side of the Map view, a legend, while it is shown, names each kind of [Piece](../../mechanics/tactical-combat.md#pieces) and each [Starting area](../../mechanics/tactical-combat.md#combat-map) beside its colour.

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

- **Pan:** dragging with the primary mouse button, or with the middle one, moves the point the camera looks at over the floor, and never past the rim of the Combat map.
- **Turn:** dragging with the secondary mouse button turns the camera around the vertical line through the point it looks at, and never changes how steeply it looks down. While the Q key or the E key is held, the camera turns to the left or to the right at a steady 90° a second, and stops when the key is released; while both are held it does not turn.
- **Zoom:** the mouse wheel zooms in and out, between the whole Combat map in view and 6 Tiles across the height of the Map view.

One mouse button both moves the camera and acts on the Combat map, so a click is told from a drag by how far the pointer travels. A press of a mouse button is a click when the button is released before the pointer has been more than 4 pixels from where it was pressed. Any other press is a drag, which moves the camera once the pointer is that far and is never also a click. The Map view never opens the context menu of the browser.

## Walls cut down

A wall of a building hides the floor behind it from a camera that looks down at a slant, and the floor inside a building is what the Game designer needs to read. A Tile is indoors when every way from it to the rim of the Combat map crosses a Wall, a Wall with window, a Door, or a [Doorway](../../mechanics/tactical-combat.md#pieces). While walls are cut down, each of those four is drawn cut down to a stub 0.3 metres high while the Tile on its side away from the camera is indoors, and follows the camera as it turns. A [Half-wall](../../mechanics/tactical-combat.md#pieces) and [Sandbags](../../mechanics/tactical-combat.md#pieces) are never cut down.

# Combat panel

A Tactical combat is tried where its ground is seen, so the Combat panel stands at the right side of the Map view, and the Map view is where its [Combatants](../../mechanics/domain-model.md#combat) are placed and moved. The Combat panel shows one of four parts, after how far the Tactical combat has come: the setup, [Placement](../../mechanics/tactical-combat.md#play), the [Tactical rounds](../../mechanics/tactical-combat.md#play), or [its end](#end-and-replay).

Closing the Combat panel loses nothing: a Tactical combat under way stands as it was when the Combat panel opens again, until the screen closes. While one is under way, the Combat map select is disabled.

## Setup

Who fights is set before where they stand. The setup lists the Agents' side above the Enemies' side, each as one row per Combatant in the order of the side. A row holds a Name field, one field for each number of a [Combatant](../../mechanics/tactical-combat.md#combatants), a select of every [Tactical weapon](../../mechanics/tactical-combat.md#shots) that `session.combatSimulator.getTacticalWeapons()` returns, in that order, and a Remove button, which is disabled on the only row of a side. The fields are headed "Max" for the [effective max health](../../mechanics/agents-spec.md#combatant-attributes), "Armor" for the [effective armor](../../mechanics/agents-spec.md#combatant-attributes), "[Tactical speed](../../mechanics/tactical-combat.md#play)", "[Shooting accuracy](../../mechanics/tactical-combat.md#shots)", and "Tactical weapon", and the tooltip of a short head gives its term in full. An Add button under each side appends a row named after its side and its place, e.g. "Agent 5", with the values of the row above it. The setup opens with 4 Combatants on each side, each with an effective max health of 30, an effective armor of 0, a Tactical speed of 60, a Shooting accuracy of 60, and the first Tactical weapon. While it shows the setup, the Combat panel is wider than otherwise, so that a row stays one line.

Under the two sides stands the Seed field, which holds the [seed](../../mechanics/tactical-combat.md#tactical-log) of the Tactical combat and opens holding "1".

Place is the primary button. It has `session.combatSimulator.startTacticalCombat(setup)` start a Tactical combat of the rows on the Combat map shown, and shows Placement. While the Combat map shown is not a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps), Place is disabled and the line "This Combat map is not valid, so no Tactical combat is fought on it." stands above it in Warning. When the operation rejects the setup, its message stands there instead.

## Combatants on the Map view

A Combatant must be told from the ground and from the other side at a glance, and its [Facing](../../mechanics/tactical-combat.md#position-and-sight) must read from wherever the camera stands. Each is a figure of a few solids on its Tile: a body in the colour of the Starting area of its side, a head, and a bar at the height of its shoulders that points along its Facing. The selected Combatant stands in a ring on the floor in Accent.

- **Aiming:** the Combatant that made the last [Tactical action](../../mechanics/tactical-combat.md#play), when that was a shot, holds its bar out twice as long, and a line runs from it to its target at the height of the shoulders: in Accent for a hit, and thin and pale for a miss.
- **Fallen:** a Combatant that is not [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat) lies on the floor of its Tile, darkened, without a bar.

While the Combat panel shows Placement or the Tactical rounds, a click on the Map view acts, and a drag moves the [camera](#camera) as ever: a click of the primary mouse button selects, moves, and picks, and a click of the secondary mouse button aims the selected Combatant, as [Placement](#placement) and [Tactical rounds](#tactical-rounds) say. The pointer is read on the floor: the Tile under the pointer is the one whose floor the pointer is over. While a Combatant is selected, the Escape key deselects it and leaves the screen open.

## Placement

Placement is done by hand on the Map view, where the Starting areas are seen. The Combat panel lists the Combatants and shows the selected one as it does in the Tactical rounds, and during Placement pressing the row of any Combatant selects it.

- **Drag:** pressing the primary mouse button on a Combatant selects it, and dragging it to a Tile of the Starting area of its side on which no other Combatant stands makes the Place action there, with the Facing it has. Released anywhere else, it stays where it was. A drag that starts anywhere but on a Combatant pans the camera.
- **Face:** a click of the secondary mouse button on a Tile other than the one the selected Combatant stands on makes the Place action for it where it stands, with the Facing nearest to the direction from its Tile to that Tile.
- **Rotate left, Rotate right:** two neutral buttons, which the Left arrow key and the Right arrow key press. Each makes the Place action for the selected Combatant where it stands, with the Facing 45° to the left or to the right of the one it has.
- **Begin:** the primary button, which makes the Begin action and shows the Tactical rounds.
- **Back to setup:** a neutral button that drops the Tactical combat and shows the setup with its rows as they were.

## Tactical rounds

The Game designer plays both sides, so the Combat panel always says whose [Tactical phase](../../mechanics/tactical-combat.md#play) it is, and offers only what that side can do. From top to bottom it holds:

1. **Phase line:** the Tactical round and the side, e.g. "Tactical round 2 · Agents' side".
2. **Combatants:** every Combatant, the Agents' side first, each with its name, its [current health](../../mechanics/agents-spec.md#combatant-attributes) over its effective max health, e.g. "24 / 30", after it its current armor while it has any, e.g. "+5", and its [Time Units](../../mechanics/tactical-combat.md#play) over its [Maximum Time Units](../../mechanics/tactical-combat.md#play), e.g. "41.3 / 55.0 TU". A Combatant that is not Able to fight reads "Dead" or "[Incapacitated](../../mechanics/combat.md#combatant-condition-in-a-combat)" in place of its Time Units. Pressing a row of the side whose Tactical phase it is selects its Combatant when it is Able to fight, as a click of the primary mouse button on its figure does.
3. **Selected Combatant:** its name, its Facing, its Tactical weapon, and the Rotate left and Rotate right buttons, which the Left arrow key and the Right arrow key press. Each makes the [Rotation](../../mechanics/tactical-combat.md#rotation) by 45° to that side, reads its cost, e.g. "Rotate left (1.0 TU)", and is disabled while the Combatant has fewer Time Units.
4. **Shots:** the [shots](#shot-rows) of the selected Combatant.
5. **Readouts:** the lines of the [Path](../../mechanics/tactical-combat.md#position-and-sight) and of the outlook, which are described below.
6. **[Tactical log](../../mechanics/tactical-combat.md#play):** the [Tactical log](#log-lines) of the Tactical rounds so far.
7. **End phase:** the primary button, which the N key presses. It makes the End phase action and deselects.
8. **Retreat:** a neutral button that, after a confirmation, makes the [Retreat action](../../mechanics/tactical-combat.md#end-of-a-tactical-combat). It is disabled while the rules do not allow the action.
9. **End combat:** a neutral button that, after a confirmation, drops the Tactical combat and shows the setup.

What a decision costs and what it leaves open is shown before it is made, on the Map view and in the readouts, from `getTacticalOptions` for the selected Combatant and `getTacticalOutlook` for a Tile:

- **Reach:** each Tile on which a [Move](../../mechanics/tactical-combat.md#position-and-sight) of the selected Combatant can end is tinted, the stronger the more Time Units the Move leaves.
- **Path:** while the pointer is over such a Tile, the Path to it is drawn as a line on the floor, and a readout gives its cost and what it leaves, e.g. "Move: 13.7 TU, 41.3 TU left". A click of the primary mouse button there makes the Move.
- **Outlook:** the outlook is that of the Tile under the pointer while a Move of the selected Combatant can end there, and otherwise that of the Tile it stands on. Each side of the Tile that has cover is marked by a bar along its Edge, low for [Half cover](../../mechanics/tactical-combat.md#pieces) and high for [Full cover](../../mechanics/tactical-combat.md#pieces), and a line runs from the Tile to each Combatant of the other side in [Line of sight](../../mechanics/tactical-combat.md#position-and-sight). A readout names each of those Combatants with the cover the Tile has against it, says where the Tile lies outside its [Cone](../../mechanics/tactical-combat.md#position-and-sight), and gives the [Hit chance](../../mechanics/combat.md#combat-rounds-and-results) of each shot the selected Combatant would have at it from the Tile, from `getTacticalShots`, e.g. "Enemy 2: Half cover, outside its Cone · Standard 26.6% · Aimed 41.0%".
- **Cone:** the Cone of the selected Combatant is drawn on the floor as a wedge 120° wide and 8 Tiles long from the centre of its Tile. While the pointer is over the Tile of another Combatant, the Cone of that Combatant is drawn instead.

### Shot rows

A shot is chosen with its Hit chance and its cost in view. The Shots part lists each target of the selected Combatant, i.e. each Combatant its [shots](../../mechanics/tactical-combat.md#shots) from `getTacticalOptions` name, in the order of the other side. A row holds:

- **Target line:** the name of the target, the distance, the cover the target has against the selected Combatant, and "unseen" where the selected Combatant is an [Unseen attacker](../../mechanics/tactical-combat.md#shots), e.g. "Enemy 2 · 14 Tiles · Half cover · unseen".
- **Shot buttons:** one neutral button for each [Shot type](../../mechanics/tactical-combat.md#shots) the Tactical weapon offers, which reads the Shot type, the Hit chance, and the cost, e.g. "Standard 26.6% · 13.8 TU", and makes the shot. It is disabled while the Combatant has fewer Time Units.

A click of the primary mouse button on the figure of a target picks it: its row is outlined in Accent, and the S key and the A key make the [Standard shot](../../mechanics/tactical-combat.md#shots) and the [Aimed shot](../../mechanics/tactical-combat.md#shots) at it. While the selected Combatant has exactly one target, that one is picked. Without a target the part reads "No Combatant of the other side in Line of sight."

### Aiming by click

A Combatant is aimed where the Game designer points, without a look away to the Combat panel. A click of the secondary mouse button on a Tile acts for the selected Combatant, after what stands on the Tile:

- **Shot:** on the Tile of a Combatant of the other side that is Able to fight, it makes the Standard shot at that Combatant, or the Aimed shot while the Shift key is held.
- **Rotation:** on any other Tile but the one the selected Combatant stands on, it makes the [Rotation](../../mechanics/tactical-combat.md#rotation) to the Facing nearest to the direction from its Tile to that Tile, and nothing when the Combatant has that Facing.

Neither is made in part. When the rules reject the Tactical action, e.g. a shot without Line of sight or a Rotation that costs more Time Units than the Combatant has, nothing changes, and the message of the rejection stands among the readouts in Warning until the next Tactical action or another selection.

### Log lines

What happened stays readable while the Game designer plays on. The Tactical log part lists the [Tactical log](../../mechanics/tactical-combat.md#play) from the Begin action on, one line for each Tactical action, the latest last and in view:

| Tactical action | Line, e.g. |
| --- | --- |
| Begin, End phase | The Tactical phase that starts, as the Phase line reads: "Tactical round 2 · Enemies' side" |
| Move | "[Agent](../../mechanics/domain-model.md#agency-and-agents) 1 moves 5 Tiles (23.4 TU)" |
| Rotation | "Agent 1 faces north (2.0 TU)" |
| Standard shot, Aimed shot | "Agent 1 → [Enemy](../../mechanics/domain-model.md#combat) 2: Standard shot (13.8 TU), 26.6%, Hit (by 9.0%): armor −4, health −9", or "…, Miss (by 5.2%)"; a shot that leaves its target dead or Incapacitated ends ", Enemy 2 is dead" or ", Enemy 2 is Incapacitated" |
| Retreat | "The Agents retreat." |

The margin after "by" is the difference between the Hit chance and the [Hit roll](../../mechanics/combat.md#combat-rounds-and-results), as a percentage with one decimal place.

## End and replay

A Tactical combat that has ended is worth reading back: why a side lost shows in the order of its decisions. When the Tactical combat has ended, the Combat panel shows its end, and nothing on the Map view acts. From top to bottom it holds:

1. **Outcome line:** the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results) and the Tactical round in which it came, e.g. "Won in Tactical round 6". Under it, one line for each side gives the shots it made and the shots that hit, e.g. "Agents' side: 14 shots, 6 hits".
2. **Combatants:** as in the Tactical rounds, with no row to press.
3. **Replay:** the replay shows the Tactical combat as one Tactical action left it, from the states that `getTacticalReplay` returns: on the Map view, with the shot of that Tactical action drawn, and in the Combatants above. A position line reads which, e.g. "Tactical action 41 of 57", and "Start" before the first. It opens at the last. Four neutral buttons move it: First, Back, Forward, and Last. The Left arrow key and the Right arrow key press Back and Forward.
4. **Tactical log:** every line of the Tactical log, the Place actions among them, e.g. "Agent 1 is placed", with the line of the Tactical action shown marked in Accent. Pressing a line shows the Tactical combat as that Tactical action left it.
5. **New combat:** the primary button, which drops the Tactical combat and shows the setup with its rows as they were.

# TODOs

- TODO (later): The setup kept between [Sessions](../../foundation/core-concepts.md#campaign-and-session).
- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat simulator V2.
