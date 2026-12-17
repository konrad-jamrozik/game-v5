# Combat Simulator V2

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM2 |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Combat simulator V2 screen of the graphical user interface: how it opens, how its Map view draws a Combat map and is turned, zoomed, and moved, and its Combat panel, in which a Tactical combat is set up, placed, run, and steered. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is decided by where things stand, so it cannot be judged from a table of numbers: the Game designer has to see the ground. The Combat simulator V2 is the screen that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in three dimensions, from any side, as the place where Tactical combat is built and tried.

What must be read off the screen is the layout: where a Combatant can pass, see, and take cover. So its Map view draws each Piece as what it is, e.g. a wall of brick, looks down at a slant from outside the Combat map, and cuts down the walls that would hide a floor. A Tactical combat is set up, fought by both sides at once while the Game designer looks on and steers, and played back on that same view, which also shows what a Combatant sees and why it goes where it goes.

It is a tool for the Game designer and it is unfinished, so it is hidden twice: behind a setting that is off, and behind Dev mode. It stands beside the [Combat simulator](combat-simulator.md), which it leaves as it is.

# Glossary

| Term | Definition |
| --- | --- |
| Combat simulator V2 | The screen of the GUI that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in the Map view, and on which the Game designer builds and tries [Tactical combat](../../mechanics/tactical-combat.md#combat-map). |
| Map view | The drawing of one Combat map in three dimensions, which the Game designer turns, zooms, and moves. |
| Crown | A part of a [Tile object](../../mechanics/tactical-combat.md#pieces) whose PieceMaterial, as the variant of its [Piece](../../mechanics/tactical-combat.md#pieces) puts it in place, stops no shot, and that reaches out over the [Tiles](../../mechanics/tactical-combat.md#combat-map) around those the Tile object fills, e.g. the leaves of a tree, which stand over the trunk that stops a shot. |
| Side colour | The colour by which the Map view and the Combat panel tell what belongs to one side, e.g. the clothes of its Combatants: one for the Agents' side and another for the Enemies' side. |
| Combat panel | The part of the Combat simulator V2 in which the Game designer sets up a Tactical combat, lets it run, and steers it by [Tactical inputs](../../mechanics/tactical-combat.md#play). |
| Selection | The [Combatants](../../mechanics/domain-model.md#combat) of one side that are selected together and are given an [order by pointer](#orders-by-pointer) together; one of them is the selected Combatant, which the Selected Combatant part shows. |
| PoV view | The drawing of the Tactical combat from the point of view of the selected Combatant, [over its weapon](#pov-view), with the [Spread](../../mechanics/tactical-combat.md#shots) of the shot it aims. |
| Help dialog | The dialog that explains the screen in words and [in pictures](#help-dialog). The "?" of the [row of controls](#layout) opens the whole of it, and a [View switch](#help-of-one-view-switch) what belongs to that one. |
| Combatant menu | The menu that a click of the secondary mouse button on a Combatant [opens](#pov-view). |

# Opening the Combat simulator V2

Only the Game designer who has asked for the Combat simulator V2 sees a way to it. The [Simulators dialog](main-menu.md#simulators) of the [Main menu](../../foundation/campaign-lifecycle.md#glossary) offers the Combat simulator V2 while the [Global configuration](../../foundation/configuration.md#global-configuration) setting Combat simulator V2 shown is on and the setting [Dev mode on](../gui.md#developer-tools) is on. Its button shows the Combat simulator V2 in place of the [Main menu](../../foundation/campaign-lifecycle.md#glossary).

| Setting | Permitted values | Game build default | Set by |
| --- | --- | --- | --- |
| Combat simulator V2 shown | On or off | Off | The "Show Combat simulator V2 on the Main menu" checkbox of the [developer tools](../gui.md#developer-tools), which [Dev mode](../../foundation/engine-contract.md#principals-and-access) gates. |

A test reaches the screen with neither setting: an address whose query holds `combat-simulator-v2`, e.g. `?combat-simulator-v2`, opens the game at the Combat simulator V2 when the [Session](../../foundation/core-concepts.md#campaign-and-session) has no [Current campaign](../../foundation/core-concepts.md#campaign-and-session).

The Combat simulator V2 has a [close control](../visual-design.md#close-controls), which shows the Main menu again. The Escape key never does, since it empties the Selection and the Player may press it once too often.

# Layout

The Combat simulator V2 gives the screen to the Map view, under one row of controls. The row is two lines high, and its controls stand in stacks of two, so that it takes little of the height. From left to right the row holds the title "Combat simulator V2", the controls below, and the close control:

- **Combat map:** a select of every [CombatMap](../../mechanics/tactical-combat.md#combatmap) that `session.combatSimulator.getCombatMaps()` returns, in that order, each shown by its `name`. The screen opens with the Combat map it showed last, or with the first where it has shown none or that one is no longer offered, and selecting another shows it in the [opening view](#camera).
- **Walls:** a neutral button that turns [cutting walls down](#walls-cut-down) off and on, and that the W key presses. It reads "Show all walls" while walls are cut down, as they are when the screen opens, and "Cut walls" while every wall stands at its full height.
- **Look:** a neutral button that steps the Map view through its [three looks](#drawing-of-the-pieces), textured, flat colours, and mono colours, and that the F key presses. It reads the name of the look a press brings: "Flat colours" while the look is textured, as it is when the screen opens, "Mono colours" while it is flat colours, and "Textures" while it is mono colours.
- **Roofs:** a neutral button that hides and shows the [roofs](#drawing-of-the-pieces), and that the R key presses. It reads "Hide roofs" while roofs are shown, as they are when the screen opens, and "Show roofs" while they are hidden. It is disabled, with a tooltip that says why, while the Map view draws no roof either way: in the flat colours look and the mono colours look, and while walls are cut down.
- **Crowns:** a neutral button that hides and shows the [Crowns](#drawing-of-the-pieces), apart from the roofs, and that the Y key presses. It reads "Hide crowns" while Crowns are shown, as they are when the screen opens, and "Show crowns" while they are hidden.
- **Voxels:** a "[Voxels](../../mechanics/tactical-combat.md#combat-map)" checkbox, which opens off. While it is on, the Map view and the [PoV view](#pov-view) draw the outline of every [Voxel](../../mechanics/tactical-combat.md#combat-map) of each Piece and of each Combatant as the [Voxels checkbox of the Shooting simulator](shooting-simulator.md#layout) has them drawn, so that what a shot meets is seen in a fight too. A Combatant has an outline where the view shows it on its own Tile and it is [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat), since a shot passes over any other, and during a [Step](../../mechanics/tactical-combat.md#position-and-sight) the outline stays on the Tile that it leaves, where the rules hold its body until the Step takes effect.
- **Grid:** a "Grid" checkbox, on when the screen opens, whose tooltip reads "Show the grid of [Tiles](../../mechanics/tactical-combat.md#combat-map) on the floor". While it is off, the Map view draws no line of the [grid of Tiles](#drawing-of-the-pieces), so that the ground is seen as it looks.
- **[Screen limit](../visual-design.md#glossary):** the "Min res" checkbox, whose tooltip reads "Limit the screen to the minimal resolution, 1,408 × 784", and which sets the [Screen limit](../visual-design.md#screen-limit), so that the Game designer tries the screen at the size of the [Reference window](../visual-design.md#reference-window) without leaving it.
- **Reset view:** a neutral button that brings the Map view back to its opening view.
- **Run controls:** beside the title, shown while the [Combat panel](#combat-panel) shows the fight or its end, so that a fight is run whatever the Combat panel shows:
  - the Time line, under the title: the time of the Tactical combat in whole [Time Units](../../mechanics/tactical-combat.md#play), rounded down, e.g. "123 TU", followed by "Retreating" while the Agents' side is retreating, and at the end the time of the replay over the time of the end, both to the [Tick](../../mechanics/tactical-combat.md#play), e.g. "123.4/412.7 TU";
  - Play, the primary button, which reads Pause while the Tactical combat runs or its replay plays, and which the Space key presses;
  - a Speed select of 0.1×, 0.25×, 0.5×, 1×, 2×, and 4×, which opens at 1×. The keys 1 to 6 select these Speeds in that order and let a paused Tactical combat or replay run, and the Backquote key pauses it;
  - in the fight, "+1 TU", a neutral button that the Period key presses and that lets 1 [Time Unit](../../mechanics/tactical-combat.md#play) pass in a paused Tactical combat;
  - at the end, ten neutral buttons that read "−100 TU", "−10 TU", "−1 TU", "−5 [Ticks](../../mechanics/tactical-combat.md#play)", "−1 Tick", "+1 Tick", "+5 Ticks", "+1 TU", "+10 TU", and "+100 TU", each of which moves the slider of the [replay](#end-and-replay) by that many Time Units or [Ticks](../../mechanics/tactical-combat.md#play), no further than its start or its end, so that what takes less than a Time Unit, e.g. the flight of a round, is seen;
  - "Restart combat", a neutral button that shows the Tactical combat again as it stood right after Begin, paused at the time 0, with the same Combat map, [Combatants](../../mechanics/domain-model.md#combat), [Tiles](../../mechanics/tactical-combat.md#combat-map), and seed, so that the same fight is watched or steered again. Every Tactical input made since Begin is lost;
  - "Restart with new seed", a neutral button that does the same but with another seed, a whole number drawn at random, which the Seed field then holds, so that the same Combatants fight from the same Tiles and it goes otherwise. The tooltip of each of the two buttons names the seed in force.
- **View switches:** shown with the Run controls, toward the right end of the second line, before the Panel button, so that what the Map view shows is switched while the Combat panel is hidden. Small buttons each hold one symbol and nothing else. The first, "Show all", turns all the others on, or, while all of them are on, all of them off, and is outlined in Accent while all are on; its tooltip says which a press does. Each of the others presses what the Combat panel holds: the [Tile scores](../../mechanics/tactical-ai.md#tile-score) checkbox, the [Contacts](../../mechanics/tactical-combat.md#position-and-sight) checkbox of [what each side knows](#what-each-side-knows), the [Line of sight](../../mechanics/tactical-combat.md#position-and-sight) select, the [Sight lines](../../mechanics/tactical-combat.md#position-and-sight) checkbox, the [Aim lines](#sight) checkbox, the [Spread](../../mechanics/tactical-combat.md#shots) cone checkbox, the [PoV](#pov-view) checkbox, the [Task](../../mechanics/tactical-ai.md#deciding) symbols checkbox, the [Exposure](../../mechanics/tactical-ai.md#tile-score) symbols checkbox, the Health bars checkbox, the Strain bars checkbox, the Names checkbox, the [Go to](../../mechanics/tactical-combat.md#play) marks checkbox, and the Combatant outlines checkbox. The button of a select steps through its options; "Show all" sets a select that is at Off to the option after it, leaves one at any other option as it is, and turns a select off by setting it to Off. The button of the Tile scores, pressed itself or by "Show all", also sets their select to Tile score when it turns them on, so that the whole of the Tile score is what shows first. Each button but "Show all" is outlined in Accent while its checkbox is on, or while its select is not at its first option, and its tooltip names what it switches, what that is set to, and its key. A click on any of the buttons with the Alt key held presses nothing and opens [its help](#help-of-one-view-switch) in place of that: the tooltip of each button ends by saying so, and while the Alt key is held the pointer over a button is that of help.
- **Panel:** at the right end of the second line, just above the right side of the Combat panel, a neutral button that steps the Combat panel through wide, narrow, and hidden, and that the P key presses. It reads "Panel" and an arrow for what a press does: "›" where it makes the Combat panel narrow, "»" where it hides it, and "«" where it shows it wide again. The Combat panel opens wide.
- **Help:** at the right end of the row, beside the close control and never on a line of its own, a "?" that looks like a [Tutorial bubble](../tutorials.md#glossary) and opens the [Help dialog](#help-dialog).

Under the row, at the left side of the Map view, stands a legend. Its heading "Legend" is a button with an arrow, which the L key presses: it collapses the legend to its heading and expands it again, and the legend opens expanded. Expanded, it names each kind of [Piece](../../mechanics/tactical-combat.md#pieces) that stands on the Combat map shown and each [Starting area](../../mechanics/tactical-combat.md#combat-map), each beside its colour, which for a kind is that of most of its [Voxels](../../mechanics/tactical-combat.md#combat-map). While the [Sight part](#sight) shades the [Line of sight](../../mechanics/tactical-combat.md#position-and-sight) of a side, the legend also shows the four steps of that shade, and while it draws [Sight lines](../../mechanics/tactical-combat.md#position-and-sight), their three looks. While the [Symbols part](#symbols) shows the symbols of the [Tasks](../../mechanics/tactical-ai.md#deciding), the legend names each and each symbol that stands in the place of one, and while it shows the [Exposure](../../mechanics/tactical-ai.md#tile-score) symbols, the legend shows that symbol at the severities 0%, 50%, and 100%. While the Strain bars checkbox is on, the legend names each Strain bar beside its colour, while the Contacts checkbox is on, the mark of a Contact, while the Combatant outlines checkbox is on, the outline of each side beside its colour, and while the Voxels checkbox is on, the outline of a Voxel that stops a shot and that of one that does not. Once a [Blast](../../mechanics/tactical-combat.md#blasts) has burst in the Tactical combat shown, the legend also names what it leaves, each beside its colour: "[Burning Tile](../../mechanics/tactical-combat.md#blasts)", "Scorched floor", and "Soot on a broken Piece".

At the bottom right corner of the Map view stands the [Music control](../music.md#music-control-on-the-map-view).

[Combat Map Editor](combat-map-editor.md) states what drawing a Combat map adds to the row and to the select, and [Piece Catalogue](piece-catalogue.md) what reviewing the kinds of Piece adds to the row.

## Help dialog

A mark on the Map view is recognized by its look, so the Help dialog shows each mark as the Map view draws it, with what it tells beside it, rather than describe its look in words. That takes more room than a note has, so the Help dialog covers almost the whole screen, centred over a Scrim, with a 2 px top edge of Tutorial gold, as that of the [Tutorial intro](../tutorials.md#tutorial-intro). It has a [close control](../visual-design.md#close-controls) and no buttons. The close control, the Escape key, and a click on the Scrim each close it, and no other key reaches the screen while it is open. A Tactical combat or a replay that runs is paused as it opens, since nobody sees it.

It has two parts side by side, each of which scrolls on its own:

- **Pointer and keys,** the narrower one at the left: how a [Combatant](../../mechanics/domain-model.md#combat) is placed and told what to do with the pointer, what the [PoV view](#pov-view) shows, what each side knows, what a fight does to a Combatant besides wounding it, and the keys of the screen, so that no part of the Combat panel spends a line on them.
- **Symbols and marks,** at the right: an entry for each of the marks below, with its pictures, its name, what it tells, and what shows it, under a heading for each group. What shows it is the symbol, the name, and the key of its [View switch](#layout), or, for a mark that has none, its control and key, or that it is always shown, so that nobody who sees a mark here has to search for its control.

| Group | Entries |
| --- | --- |
| Around a Combatant | The [Combatant outlines](#symbols). |
| Marks on the floor | The [Tile scores](#tile-scores), the mark of a [Contact](#what-each-side-knows), the shade of the [Line of sight](#sight), the [Go to](../../mechanics/tactical-combat.md#play) marks, and the rings of the Selection. |
| Lines from a Combatant | The [Sight lines](#sight), the [Aim lines](#sight), and the Spread cone. |
| Symbols over a Combatant | Each [Task](../../mechanics/tactical-ai.md#deciding) symbol, the colours of a Task symbol, each symbol that stands in its place, and the [Exposure](../../mechanics/tactical-ai.md#tile-score) symbol. |
| Under a Combatant | The Health bar, each Strain bar, and the name. |
| Over a corner of the Map view | The [PoV view](#pov-view). |
| Above the Map view | The line that tells the [Stance](../../mechanics/tactical-ai.md#deciding) of each side. |

A picture follows these rules:

- **Same look:** a mark has the shape, the colour, and the dashes that the Map view gives it, on a piece of floor with its Tiles, and a mark that belongs to a Combatant stands over, on, or under the figure of one.
- **Every colour:** where a mark has several colours, e.g. the two Side colours of the mark of a Contact, there is a picture in each, and under it what that colour tells.
- **Every value:** where a symbol or a bar changes its colour with a value, it is shown at 5 values evenly spaced from the least to the greatest, each with the value at which it looks so, e.g. the Exposure symbol at the severities 0%, 25%, 50%, 75%, and 100%.

### Help of one View switch

The question what a mark means comes up over one mark, and the whole Help dialog is much to search for the answer. So a click on a [View switch](#layout) with the Alt key held opens the Help dialog for that one alone, and on "Show all" the whole of it.

The Help dialog of one View switch is headed by the symbol, the name, and the key of the View switch, and is only as large as what it holds needs. It holds in one column the entries that the View switch shows and whatever of Pointer and keys tells of the same, e.g. what each side knows for the Contacts. Two of them also answer why a Combatant does what it does, by the values of the [TacticalAiParameters](../../mechanics/tactical-ai.md#tacticalaiparameters) in force:

- **Tile scores:** how a Combatant comes from all the Tiles in its reach to its few [Candidate Tiles](../../mechanics/tactical-ai.md#candidate-tiles), and from those to the Choice, with nothing left to chance; why a Tile of a great [Tile score](../../mechanics/tactical-ai.md#tile-score) may be no [Candidate Tile](../../mechanics/tactical-ai.md#deciding), and that its tint is then made for the screen alone; the Tile score of one Tile as the sum of its terms, with the [bars](#tile-scores) of that Tile; and what the note of the Tile scores part says.
- **Task symbols:** when a Combatant has each [Task](../../mechanics/tactical-ai.md#stance-and-task), and when it stops in a [Firing position](../../mechanics/tactical-ai.md#firing-positions).

## View options

How the Game designer looks at a fight seldom changes, so the screen opens as it was last left, in every later [Session](../../foundation/core-concepts.md#campaign-and-session). The [Global configuration](../../foundation/configuration.md#global-configuration) setting Combat simulator V2 view options holds what each of these controls was last set to:

- the Combat map shown;
- whether [walls are cut down](#walls-cut-down), the look of the Map view, whether roofs are shown, whether Crowns are shown, the Voxels checkbox, the Grid checkbox, and whether the legend is expanded;
- what the Panel button was last set to, and the Speed;
- the checkbox and the select of the [Tile scores](#tile-scores), and the Orders by pointer checkbox;
- the Show select, the Contacts checkbox, the Line of sight select, the Sight lines checkbox, the [Aim lines](combat-replay.md#glossary) checkbox, the Spread cone checkbox, and the PoV checkbox of the [Sight part](#sight), and whether the [PoV view](#pov-view) is enlarged and whether it shows the [Aim](../../mechanics/tactical-combat.md#shots) circles;
- the checkboxes of the [Symbols part](#symbols);
- the two teams of the [setup](#setup), from the first change to a row on, the values changed on its [Combatant archetypes tab](#combatant-archetypes), what the Seed field holds, and the [Plain view](../../mechanics/tactical-detection.md#glossary) checkbox;
- whether the [Tactical log part](#log-lines) is expanded.

No control of the screen that says how a fight is set up or looked at is left out of it. Teams that name a [Combatant archetype](../../mechanics/attributes.md#glossary), a Weapon, an Armor, or an [Explosive](../../mechanics/tactical-combat.md#blasts) the [Game build](../../foundation/core-concepts.md#game-build-and-content) no longer has are dropped for the teams the setup opens with, and so is each changed value of a Combatant archetype that it no longer has.

Its [Game build default](../../foundation/engine-contract.md#persisted-data) is what each control is said to open at, e.g. the Speed 1×.

# Map view

The Map view shows the whole Combat map as a model seen from outside, so that the Game designer reads its rooms, its openings, and its cover at a glance. It is drawn by the graphics hardware. Where the browser offers no WebGL 2, the message "The Map view needs WebGL 2, which this browser does not offer." stands in its place, and the rest of the screen works.

## Drawing of the Pieces

The Game designer judges a fight by its ground, and reads the ground soonest where it looks like what it is, yet must also see exactly what the rules read, and what the screen marks on the ground. So the Map view has three looks, and the Look button steps through them:

- **Textured:** each [Piece](../../mechanics/tactical-combat.md#pieces) is drawn in the shapes of the parts of its [PieceKind](../../mechanics/tactical-combat.md#piecekind), a `box` with flat sides and a `cylinder` and an `ellipsoid` round, so that nothing round is drawn in steps, e.g. the wheel of a car, a barrel, or the crown of a tree. Each part shows the `pattern` of its [PieceMaterial](../../mechanics/tactical-combat.md#piecematerial) in its `color`, e.g. courses of red brick. The ground of each [Tile](../../mechanics/tactical-combat.md#combat-map) shows the PieceMaterial that the `ground` of the [CombatMap](../../mechanics/tactical-combat.md#combatmap) gives it, which blends into the ground beside it, and buildings have roofs.
- **Flat colours:** each Piece is drawn as the [Voxels](../../mechanics/tactical-combat.md#combat-map) that `getPieceVoxels` returns for its kind, each in the plain `color` of its PieceMaterial, and the ground of a Tile in the plain `color` of its own, with no pattern and no roof. So the Game designer compares what is drawn with what stops a shot.
- **Mono colours:** each Piece is drawn in the shapes of the textured look, all in Mono piece, and the ground of every Tile in Mono ground, with no pattern and no roof. Only the light of the sun tells one side of a Piece from another. So nothing on the ground competes with what the screen marks on it, e.g. the [Line of sight](#sight) shade, the [Tile scores](#tile-scores), and the [Go to marks](#symbols), and the figures stand out in their Side colours.

In every look the variant of a Piece puts its PieceMaterials in place, a PieceMaterial whose `pattern` is `glass`, `window`, or `wire_mesh` is seen through, bare ground is a plain floor, one sun and the sky light the Combat map, the sun casts soft shadows on the floor, and the floor shows the grid of Tiles as thin lines while the [Grid](#layout) checkbox is on.

| What | Drawn as |
| --- | --- |
| Roof | A `flat` roof is a slab over its Tiles with a low rim, and a `gable` roof two slopes that meet in a ridge along its longer side. Each lies on top of the walls under it, in the `pattern` and the `color` of its PieceMaterial. A roof is drawn in the textured look, while roofs are shown and [walls are not cut down](#walls-cut-down). |
| Crown | Drawn in every look while Crowns are shown. While they are hidden, neither it nor its shadow is drawn, and the rest of its Piece stands as it is, e.g. the whole trunk of a tree, so that the floor and the Combatants under the trees are seen. |
| [Open Door](../../mechanics/tactical-combat.md#position-and-sight) | The Voxels of the kind it is once opened, and its leaf swung open against the [Edge piece](../../mechanics/tactical-combat.md#pieces) beside it. |
| Starting area | Diagonal stripes on the floor of its Tiles, in a grey slightly tinted with the Side colour of its side, so that it is taken for no tint of [Tile scores](#tile-scores): one for the Agents' side and another for the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat). |

The Map view draws the rules to scale: a Voxel is a cube of one fifteenth of a metre, a figure is as high as the 27 Voxels of a standing [body](../../mechanics/tactical-combat.md#bodies), and a shot ends at the point at which the rules end it. So a shot is seen to pass what it passes, e.g. under a table, and to end on what it hits.

A Piece is drawn only where its [Voxel columns](../../mechanics/tactical-combat.md#combat-map) stand. Where some are broken, its shape is cut along those that stand, in flat faces darkened by soot, so that a gap is seen to be a gap, and a Piece that fell is gone. A roof breaks with what is under it: what lies of it within the `breach_radius` of a [Blast](../../mechanics/tactical-combat.md#blasts) is drawn no more. What a Blast broke lies on the floor as rubble, which looks like the PieceMaterial it was, and the floor around the [Blast point](../../mechanics/tactical-combat.md#blasts) is scorched. Rubble and scorch stay until the Tactical combat is dropped, and act on nothing.

## Camera

The camera never distorts the ground: it draws without perspective, so that a Tile has the same size wherever it lies and distances compare across the Combat map. In the opening view it looks at the centre of the Combat map from the south-east, down along the diagonal of a cube, i.e. the isometric angle, zoomed so that the whole Combat map is in view.

- **Pan:** dragging with the middle mouse button, or with the primary one where that draws no [Selection box](#orders-by-pointer), moves the point the camera looks at over the floor, and never past the rim of the Combat map.
- **Turn:** dragging with the secondary mouse button turns the camera around the vertical line through the point it looks at, and never changes how steeply it looks down. While the Q key or the E key is held, the camera turns to the left or to the right at a steady 90° a second, and stops when the key is released; while both are held it does not turn.
- **Zoom:** the mouse wheel zooms in and out, between the whole Combat map in view and 6 Tiles across the height of the Map view.

One mouse button both moves the camera and acts on the Combat map, so a click is told from a drag by how far the pointer travels. A press of a mouse button is a click when the button is released before the pointer has been more than 4 pixels from where it was pressed. Any other press is a drag, which moves the camera once the pointer is that far and is never also a click. The Map view never opens the context menu of the browser.

## Walls cut down

A wall of a building hides the floor behind it from a camera that looks down at a slant, and the floor inside a building is what the Game designer needs to read. A Tile is indoors when every way from it to the rim of the Combat map crosses an Edge piece whose [top](../../mechanics/tactical-combat.md#pieces) is higher than a standing body, e.g. a Wall, a Door, or a [Doorway](../../mechanics/tactical-combat.md#pieces) with its lintel. While walls are cut down, each such Edge piece is drawn cut down to a stub 0.3 metres high while the Tile on its side away from the camera is indoors, and follows the camera as it turns. No other Piece is ever cut down, e.g. a [Half-wall](../../mechanics/tactical-combat.md#pieces) or [Sandbags](../../mechanics/tactical-combat.md#pieces). What is indoors follows the Pieces as they stand, so a room that a Blast opens to the rim is indoors no more. While walls are cut down, no roof is drawn.

# Combat panel

A Tactical combat is tried where its ground is seen, so the Combat panel stands at the right side of the Map view, and the Map view is where its [Combatants](../../mechanics/domain-model.md#combat) are placed, followed, and told what to do. The Combat panel shows one of four parts, after how far the Tactical combat has come: the setup, [Placement](../../mechanics/tactical-combat.md#play), [the fight](#fight), or [its end](#end-and-replay).

The Combat panel shows whenever the [Map editor](combat-map-editor.md) is closed. From Place until a Tactical combat is dropped, the Combat map select is disabled.

The Combat panel takes much of a small window from the Map view, so the Panel button makes it narrow or hides it. A narrow Combat panel is half as wide, in the fight and at the end. Each row of its Combatants part then holds only the name and the health of its Combatant, its [Task](../../mechanics/tactical-ai.md#deciding) or what stands in the place of it, "[Winded](../../mechanics/tactical-combat.md#state-of-a-combatant)", and "[Pathfinder](../../mechanics/tactical-ai.md#tactician)", and every other line wraps where it does not fit. A hidden Combat panel gives its whole width to the Map view, whatever part it would show.

## Setup

Who fights is set before where they stand. The setup has two tabs at its top: Teams, at which it opens, says who fights, and [Combatant archetypes](#combatant-archetypes) what each kind of Combatant is good at. While it shows the setup the Combat panel is wider than otherwise, so that a row of either stays one line.

The Teams tab holds the Agents' side above the Enemies' side, each with a count of its Combatants, a select of teams, one row for each Combatant in the order of the side, and an Add button. A row is the same on both sides, and opens with all that its [Combatant archetype](../../mechanics/attributes.md#glossary) has:

- **Combatant archetype:** a select of every one that `session.combatSimulator.getCombatantArchetypes()` returns, by its `name`, in two groups: those whose `side` is that of the row, and then the others, so that any two kinds can be set against each other. Its tooltip is the `description` of the one selected. Selecting one fills the whole row again.
- **Weapon and Armor:** a select of every Weapon that a WeaponHandling of `session.combatSimulator.getWeaponHandlings()` names, and one of every Armor.
- **[Current health](../../mechanics/agents-spec.md#combatant-attributes) and [exhaustion](../../mechanics/agents-spec.md#combatant-attributes):** a number field for each, the current health over the `health` of the Combatant archetype, at which it opens, and the exhaustion opening at 0.
- **Explosives:** a number field for each Explosive that `session.combatSimulator.getExplosives()` returns, in that order: how many of it the Combatant carries, a whole number from 0 to 9.
- **Remove:** a button that takes the row away.

A select or a field whose value is not the one that the Combatant archetype gives is outlined in Accent. Add appends a copy of the last row of the side, or, on an empty side, a row of the first Combatant archetype made for it.

The select of teams offers the [TacticalCombatTeams](../../mechanics/attributes.md#tacticalcombatteam) of its side that `session.combatSimulator.getTacticalCombatTeams()` returns, each by its `name`. Selecting one replaces every row of the side with its Combatants. The setup opens with the first team of each side whose Combatants number at most the Tiles of the Starting area of that side on the Combat map shown.

A Combatant is named after its Combatant archetype and its place among all of that Combatant archetype, those of the Agents' side first, e.g. "Marksman 2".

Under either tab stands the Seed field, which holds the [seed](../../mechanics/tactical-combat.md#tactical-log) of the Tactical combat and opens holding "1". The seed decides where the Combatants start and how the fight goes, so that one seed gives one fight. When a Tactical combat is dropped, a Seed field that holds a whole number holds the next one, e.g. "2" after "1", so that the next Tactical combat starts from other Tiles and goes otherwise.

Beside it stands a "Plain view" checkbox, which opens off and whose tooltip reads "Nothing is hidden from either side: each knows throughout where every Combatant of the other is". While it is on, Place starts the Tactical combat in [Plain view](../../mechanics/tactical-detection.md#glossary).

Place is the primary button. It has `session.combatSimulator.startTacticalCombat(setup)` start a Tactical combat of the rows on the Combat map shown, each Combatant with the Attributes that the [Combatant archetypes tab](#combatant-archetypes) holds for its kind, and shows Placement. While the Combat map shown is not a [valid Combat map](../../mechanics/tactical-combat.md#valid-combat-maps), Place is disabled and the line "This Combat map is not valid, so no Tactical combat is fought on it." stands above it in Warning. When the operation rejects the setup, its message stands there instead.

### Combatant archetypes

What a kind of Combatant is good at is tried for all of that kind at once, so that the Game designer tunes a Combatant archetype and not one Combatant. The Combatant archetypes tab is a table with one row for each [Combatant archetype](../../mechanics/attributes.md#glossary), those made for the Agents' side first, and one column for each [Attribute](../../mechanics/attributes.md#glossary) and for the `terror`. A column is headed by a short form of its Attribute, whose tooltip names the Attribute and says what it tells of a Combatant. The tooltip of the name of a row gives the `description` of its Combatant archetype and what that carries.

- **Edits:** a field takes only a value that a [CombatantArchetype](../../mechanics/attributes.md#combatantarchetype) permits, and it is outlined in Accent while its value is not that of the Game build.
- **Back to the Game build:** Reset, a neutral button in each row, gives that Combatant archetype its values of the Game build back, and "Reset all" gives them back to all.
- **Copy as [GDR](../../foundation/core-concepts.md#game-build-and-content) text:** a neutral button that copies `combatant_archetypes.yaml` with the changed values in it, so that a Combatant archetype found right becomes content. A line beside it says how many values are changed.

The values stand for each Tactical combat that is started from then on, and not for one under way.

## Combatants on the Map view

A Combatant must be told from the ground and from the other side at a glance, and its [Facing](../../mechanics/tactical-combat.md#position-and-sight) must read from wherever the camera stands. Each is the figure of a person on its Tile, with a head, a torso, arms, legs, and boots, clothed in the Side colour of its side, and it holds its weapon in its hands. What it wears and holds is read off the figure:

- **Armor:** the more [effective armor](../../mechanics/agents-spec.md#combatant-attributes) a Combatant has, the more the figure wears: plain clothes and a bare head, then a vest and a helmet, then plates on its limbs, and at the most a closed helmet.
- **Weapon shape:** the weapon has the shape of its kind, by the `shot` of its Weapon, e.g. a pistol, a rifle with a sight, a machine gun, or a laser rifle, whose lens glows in the colour of its beam.

Each Combatant of the Selection stands in a ring on the floor in Accent, and the selected Combatant in a thicker one.

The [bodies](../../mechanics/tactical-combat.md#bodies) of the rules are made from this figure, so that a shot hits what is seen. The Implementation's script `npm run bodies:generate` makes them: for each way a Combatant holds itself and each figure it can be, the Voxels whose middle lies in that figure as it stands still in that way, without the weapon. The Implementation keeps what the script makes, and a test of it fails while the two differ.

What a Combatant does is seen on its figure, so that the fight is read off the Map view:

- **Step and [Rotation](../../mechanics/tactical-combat.md#position-and-sight):** a figure goes from the Tile it leaves to the Tile it goes to over the time of its [Step](../../mechanics/tactical-combat.md#position-and-sight), and turns over the time of its Rotation. Its gait tells its [Step type](../../mechanics/tactical-combat.md#position-and-sight). At a [Cautious step](../../mechanics/tactical-combat.md#position-and-sight) it walks with its knees bent and its weapon raised and level, its upper body still. At a [Standard step](../../mechanics/tactical-combat.md#position-and-sight) it jogs, leaning forward, with both feet off the floor between paces. At a [Sprint step](../../mechanics/tactical-combat.md#position-and-sight) it runs, leaning far forward with its arms pumping, a long weapon in one hand. Its legs follow the ground it has covered since it stood, e.g. one pace to a Tile at a Standard step, so a pace need not end with a Step.
- **Weapon:** while the weapon is lowered the figure holds it low, a long one across its body and a short one at its side. While it is raised the figure holds it level at the height of its shoulders, pointing along its Facing, a long one against its shoulder and a short one in both hands ahead of it. It swings up over a [Raise](../../mechanics/tactical-combat.md#shots) and down over a [Lower](../../mechanics/tactical-combat.md#shots).
- **Kneeling and [Lean](../../mechanics/tactical-combat.md#position-and-sight):** a [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) figure is down on one knee, higher where it [kneels up](../../mechanics/tactical-combat.md#bodies), and goes down over its Kneel and comes up over its Stand up. A figure with a [Lean](../../mechanics/tactical-combat.md#position-and-sight) bends its upper body and its weapon out past the [Edge](../../mechanics/tactical-combat.md#combat-map) it leans across, over its Lean out, and comes back over its Lean back.
- **Aim:** while [Aim lines](#sight) are on, a faint line runs from the weapon to the [Aim point](../../mechanics/tactical-combat.md#shots) over the [Aim](../../mechanics/tactical-combat.md#shots), with two fainter lines beside it that open from the weapon by the [Spread](../../mechanics/tactical-combat.md#shots) of the weapon to either side, so that they are seen to close as the Aim narrows it.
- **Fire:** the weapon flashes at its muzzle and lights the floor around it for a moment, and the shot crosses at once to the point at which it ends: a round with a streak for a kinetic shot and a beam for an energy shot, the two kinds that the [shots of the Combat replay](combat-replay.md#shots) tell apart by the `shot` of the Weapon, in the colours they have there. A shot that hits a Combatant ends at it, throws sparks from it, and shakes it. One that a Piece or the ground stops ends there in a small puff of dust, and one that nothing stops flies on to the rim of the Combat map. A [Fire](../../mechanics/tactical-combat.md#shots) of several shots shows each of them. The faint line a round leaves behind is gone within 1 Time Unit. A hit that takes armor or health also makes the Combatant it hit flash: its whole figure turns toward one colour, white where the hit took only armor and Health flash where it took health, and fades back over 8 Time Units. The flash is the stronger the greater the share the hit took of the armor, or of the health, that the target had before it, e.g. a hit that takes all its armor turns it full white, and one that takes a tenth of its armor only faintly.
- **Recover:** the weapon kicks back at the [Fire](../../mechanics/tactical-combat.md#shots) and comes forward again over the [Recover](../../mechanics/tactical-combat.md#shots).
- **Release:** over its [Release](../../mechanics/tactical-combat.md#blasts) the figure does what the `delivery` of the Explosive says: it throws with one arm, it lifts a tube to its shoulder and launches from it, or it goes down and sets the Explosive on the floor.
- **[Blow](../../mechanics/tactical-combat.md#shots):** the figure turns to the Combatant it strikes, draws its weapon back, thrusts it ahead as the Blow takes effect, and comes back within 3 Time Units. A Blow that takes armor or health makes the Combatant it hits flash as a shot does.
- **Fallen:** a Combatant that ceases to be [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat) goes limp and falls as a person would, so that no two lie alike. Its fall starts at the moment it is seen to be struck: one that a shot fells stands until the round that is drawn reaches it. What left it so throws it: a shot or a Blow pushes it away from the Combatant that made it, and a Blast away from its Blast point, the harder the more health it took or the more [Stun](../../mechanics/tactical-strain.md#the-body) it added, and it topples the way it is pushed, e.g. onto its back when shot from in front. Its joints bend only as far as a person's do, and its legs stay nearly straight, so that they lie together and are never splayed or folded under it. It drops, tumbles, and slides over the floor until it comes to rest, perhaps on another Tile, and it does not pass through a Piece that stands. It lies there darkened, and its weapon falls from its hands and lies where it lands. One that comes to is up on one knee on its Tile again. Where the body comes to rest acts on nothing, and its fall follows from the time, so that the slider of the replay, a pause, and every Speed show the same fall at the same moment.

What a shot and a Blast sound like is said by the [Tactical combat Sounds](../sounds.md#tactical-combat-sounds).

While the Combat panel shows Placement or the fight, a click on the Map view acts, as [Placement](#placement) and [Orders by pointer](#orders-by-pointer) say, and a drag moves the [camera](#camera), but where it draws a [Selection box](#orders-by-pointer). In the fight and at its end, a click of the secondary mouse button on a Combatant opens its [Combatant menu](#pov-view). The pointer is read on the floor: the Tile under the pointer is the one whose floor the pointer is over. The figure of a Combatant counts as its Tile: while the pointer is over the figure of a Combatant Able to fight, the Tile under the pointer is the Tile of that Combatant, also where the figure is seen over the floor of another Tile, and where figures stand behind each other, it is the Tile of the one nearest to the camera. While a Combatant is selected, the Escape key empties the Selection and leaves the screen open.

## Blasts on the Map view

A Blast changes the ground, so it must be seen to: where it burst, how far it reached, and what it left. The Map view shows each Explosive from its Release to its Blast, the Blast, and the flames it leaves, by the `blast` of the Explosive:

| `blast` | Under way | Blast |
| --- | --- | --- |
| `frag` | A small dark ball that flies in an arc, hops once where it lands, and lies there. | A white flash, a short fireball that turns to grey smoke, many sparks, and dust that rolls out over the floor. |
| `incendiary` | A small can that flies in an arc. | A low burst of orange flame that spreads flat over the floor, with embers, little smoke, and no dust. |
| `rocket` | A rocket that flies straight along its line, with a flame at its tail and a trail of smoke. | A larger fireball under a rising column of flame and smoke, with sparks, dust, and embers. |
| `charge` | A pack that flies in an arc and lies on the floor with a light that blinks, the faster the nearer its Blast. | The largest fireball, under a tall column of flame and thick smoke, with two rings on the floor and a flash over the whole Map view. |
| `flash` | A slim, pale can that flies in an arc. | A wide white flash without a fireball, over the whole Map view, with sparks, two rings on the floor, and white smoke. |

- **Size:** the fireball of a Blast is as wide as its `breach_radius`, and a ring runs out over the floor from the Blast point to its `blast_radius`, so that what it broke and whom it reached are read off its size. A `flash` breaks nothing, so its size, its light, and its shake go by its `blast_radius` instead, and it leaves no soot.
- **Light and shake:** a Blast lights the Pieces and the figures around it for a moment, and shakes the camera, the more the greater its `breach_radius`. The camera stays still while the system asks for reduced motion.
- **Breaking:** the Voxel columns that a Blast breaks, and what it breaks of a roof, fly from the Blast point as chunks that look like their PieceMaterial, fall, tumble, and come to lie as rubble. The Voxel columns that stand just beyond its `breach_radius` are darkened by soot, the more the nearer they are.
- **Glass:** glass does not outlast a Blast near it. Every Voxel within the `blast_radius` whose PieceMaterial has the `breaks_as` of `glass` shatters into specks and is drawn no more, which changes nothing for the rules.
- **Harm:** a Blast or a burn that takes armor or health makes the figure flash as a hit does.
- **Flames:** flames stand over each [Burning Tile](../../mechanics/tactical-combat.md#blasts), with smoke and embers rising from them and a light that flickers on what is near. They die down over the last 15 Time Units for which the Tile burns, and the floor stays scorched.

At the end of a Tactical combat the Map view shows the Pieces, the rubble, the scorch, the Explosives under way, and the flames as they stood at the time of the slider.

## Placement

Placement is done by hand on the Map view, where the Starting areas are seen, and opens with each Combatant on the Tile that the seed drew for it. The Combat panel lists the Combatants and shows the selected one with its Attributes, and pressing the row of a Combatant selects it.

- **Drag:** pressing the primary mouse button on a Combatant selects it, and dragging it to a Tile of the Starting area of its side on which no other Combatant stands makes the Place input there, with the Facing it has. Released anywhere else, it stays where it was. A drag that starts anywhere but on a Combatant pans the camera.
- **Click:** a click of the primary mouse button on a Combatant selects it, and on any other Tile it makes the Place input there for the selected Combatant, with the Facing it has. A Place input the rules reject, e.g. one outside the Starting area of its side, shows its message.
- **Turn:** a click of the secondary mouse button on a Tile other than the one the selected Combatant stands on makes the Place input for it where it stands, with the Facing nearest to the direction from its Tile to that Tile.
- **Rotate left, Rotate right:** two neutral buttons, which the Left arrow key and the Right arrow key press. Each makes the Place input for the selected Combatant where it stands, with the Facing 45° to the left or to the right of the one it has.
- **Randomize:** a neutral button that drops the Tactical combat and starts one of the same rows with the next seed, as Place does, so that the seed draws other Tiles for both sides. What was placed by hand is lost.
- **Begin:** the primary button, which makes the Begin input and shows the fight.
- **Back to setup:** a neutral button that drops the Tactical combat and shows the setup with its rows as they were.

## Fight

A Tactical combat runs by itself, so the Game designer lets it run, stops it where something is worth a look, and steers it, with the Run controls of the [row of controls](#layout). The fight opens paused at the time 0. While it runs, 10 [Time Units](../../mechanics/tactical-combat.md#play) pass in a second at the Speed 1×, and in proportion at another Speed. Where the rules cannot be worked out that fast, e.g. in a fight of a hundred Combatants, the fight runs slower than its Speed, and the screen still answers at once, e.g. the camera turns smoothly and a button responds in the next frame. From top to bottom the Combat panel holds:

1. **Sides:** one line for each side, with an "AI plays this side" checkbox, which makes the Set Tactical AI input, and five neutral buttons, AI, [Advance](../../mechanics/tactical-ai.md#deciding), [Flank](../../mechanics/tactical-ai.md#deciding), [Hold position](../../mechanics/tactical-ai.md#deciding), and [Fall back](../../mechanics/tactical-ai.md#deciding), which make the Set [Stance](../../mechanics/tactical-ai.md#deciding) input for every Combatant of the side, AI leaving their Stances to the Tactical AI. The button of the Stance that every Combatant of the side Able to fight has is marked, and AI is marked while the Stance of each of them is left to the Tactical AI, so that the line shows the Stance that the Tactical AI chose. After them the line reads how many [Explosive tokens](../../mechanics/tactical-ai.md#explosive-tokens) the side holds of those it held at Begin, e.g. "Explosive tokens 2 / 4". The line of the Agents' side also has Retreat, which makes the Start retreat input. While the Agents' side is retreating it reads Cancel retreat and makes the Cancel retreat input. The part has a heading, "Sides", which is a button with an arrow that folds the part away and shows it again, as the heading of a side does under Combatants. It opens shown, and the view options hold whether it is folded away.
2. **Combatants:** every Combatant, the Agents' side first, each with its name, its [current health](../../mechanics/agents-spec.md#combatant-attributes) over its [`health`](../../mechanics/attributes.md#the-twelve-attributes), e.g. "24 / 30", after it its current armor while it has any, e.g. "+5", what it does, e.g. "Aims at Soldier 2" or "Waits", its Stance, followed by "set" where a Set Stance input gave it, and its [Task](../../mechanics/tactical-ai.md#deciding), e.g. "[Overwatching](../../mechanics/tactical-ai.md#deciding)", in Accent for a [Bounding](../../mechanics/tactical-ai.md#deciding) Combatant that has not made its move of the [Bound](../../mechanics/tactical-ai.md#tactician), as [Bounding overwatch](../../mechanics/tactical-ai.md#bounding-overwatch) says. In place of the Task stands "[Ducking](../../mechanics/tactical-combat.md#state-of-a-combatant)", in Warning, or what the Combatant does while it is [Unnerved](../../mechanics/tactical-combat.md#state-of-a-combatant), e.g. "[Fleeing](../../mechanics/tactical-strain.md#the-nerve)", in Danger. "[Winded](../../mechanics/tactical-combat.md#state-of-a-combatant)" marks one that is, and "[Pathfinder](../../mechanics/tactical-ai.md#tactician)" the Pathfinder of its side. A Combatant that is not Able to fight reads "Dead", "[Unconscious](../../mechanics/tactical-combat.md#state-of-a-combatant)", or "[Incapacitated](../../mechanics/combat.md#combatant-condition-in-a-combat)" in place of all of these. Pressing a row selects its Combatant, and pressing it with the Shift key held adds it to the Selection or takes it out, as a click of the primary mouse button on its figure does, and a click of the secondary one on it opens its [Combatant menu](#pov-view). The heading of each side is a button with an arrow that folds the rows of the side away and shows them again, so that a long list leaves room for what stands under it. Folded, the heading also reads how many Combatants of the side are Able to fight, e.g. "Agents' side · 5 of 6 Able to fight". Both sides open with their rows shown, and the view options hold which are folded.
3. **Selected Combatant:** its name, its Weapon, whether its weapon is raised or lowered, "Kneeling" while it is, its Lean, e.g. "Lean east", the Spread of its weapon while that is settled on a target and its [Unsteadiness](../../mechanics/tactical-combat.md#shots) while that is above 1, e.g. "Spread 7.8° · [Unsteadiness](../../mechanics/tactical-combat.md#shots) ×1.25", and its [Tactical order](../../mechanics/tactical-combat.md#play), e.g. "Go to (12, 7), Standard step", followed by "by hand" where an Order input gave it, and by the Use explosive that a [set by pointer](#orders-by-pointer) waits to give, with the `name` of its Explosive after "then". While the Selection holds more Combatants, a line says how many, e.g. "4 more selected". Under them stand the same five Stance buttons for the Combatants of the Selection, with the one in force marked where they all have it, and Cancel order, a neutral button that makes, for each of them, the Order input that takes its Tactical order from it. Three more neutral buttons, Cautious step, Standard step, and Sprint step, set the Step type that a Go to by pointer names. The one in force is marked, and it is the Standard step when the screen opens. A row of neutral buttons, one for each [Shot type](../../mechanics/tactical-combat.md#shots) that the [Weapon handling](../../mechanics/tactical-combat.md#shots) of the Combatant offers, sets the Shot type that a [Shoot](../../mechanics/tactical-combat.md#play) by pointer names. The one in force is marked, and it is the [Snap shot](../../mechanics/tactical-combat.md#shots) when the screen opens and whenever the Weapon handling of the selected Combatant does not offer the one marked. The last button of that row, [Strike](../../mechanics/tactical-combat.md#play), is marked in place of the Shot type in force once it is pressed, until a Shot type is, so that the same click gives a Strike. Five more neutral buttons change the body of the Combatant, each by the Order input that gives it the [Face](../../mechanics/tactical-combat.md#play) with its Facing and the rest of its body as they are, or as the Face names them that an Order input gave it and that it has not carried out yet, so that a Kneel and a Lean pressed one after the other both hold: Kneel, which reads Stand up and is marked while the Combatant is Kneeling, and Lean north, Lean east, Lean south, and Lean west, of which the one of the Lean it has is marked and takes that Lean away. A Lean button is disabled where `getTacticalOutlook` says that the rules allow no Lean out that way from the Tile of the Combatant. A last row of neutral buttons, one for each Explosive the Combatant carries, reads the `name` of the Explosive and how many of it the Combatant carries, e.g. "Frag grenade ×2". Each marks its Explosive for a [Use explosive](../../mechanics/tactical-combat.md#play) [by pointer](#orders-by-pointer), and pressing it again, or the Escape key, takes the mark away before it deselects anything. The part has a heading, "Selected Combatant", that folds it away in the same way, the Orders by pointer checkbox with it. Folded, the heading also reads the name of the selected Combatant, e.g. "Selected Combatant · Regular 3".
4. **Strain and Attributes:** what the fight has done to the selected Combatant besides wounding it, and what it is good at, from the state and `getTacticalStrain`. Four bars, filled and coloured as the [Strain bars](#symbols) are but shown at every value, read its [Energy](../../mechanics/tactical-strain.md#the-body) over its [Energy capacity](../../mechanics/tactical-strain.md#the-body), e.g. "61.5 / 100", its [Morale](../../mechanics/tactical-strain.md#the-nerve) over its [Maximum Morale](../../mechanics/tactical-strain.md#the-nerve), its [Suppression](../../mechanics/tactical-strain.md#the-nerve), and its [Stun](../../mechanics/tactical-strain.md#the-body) over its current health. Under them stand its [Relative Load](../../mechanics/tactical-strain.md#the-body), its [exhaustion](../../mechanics/agents-spec.md#combatant-attributes), its [Spread factor](../../mechanics/tactical-combat.md#state-of-a-combatant), its [Step factor](../../mechanics/tactical-combat.md#state-of-a-combatant), its `terror` where that is above 0, and its twelve Attributes, each with a tooltip that says what it is. A last line reads what the other side knows of it, e.g. "Spotted by the Enemies' side", "Contact of the Enemies' side: heard at (12, 7), 14 TU ago", or "The Enemies' side has no Contact of it". The part folds away as the Selected Combatant part does.
5. **[Tile scores](../../mechanics/tactical-ai.md#tile-score):** the checkbox, the select, and the readout of the [Tile scores](#tile-scores).
6. **Sight:** the selects and the checkboxes of the [Sight part](#sight).
7. **Symbols:** the checkboxes of the [Symbols part](#symbols).
8. **Readouts:** the lines of the [Path](../../mechanics/tactical-combat.md#position-and-sight) and of the outlook, which [Orders by pointer](#orders-by-pointer) describes.
9. **[Tactical log](../../mechanics/tactical-combat.md#play):** the [lines of the Tactical log](#log-lines) of the fight so far.
10. **End combat:** a neutral button that, after a confirmation, drops the Tactical combat and shows the setup.

A Tile is named by its column and its row, counted from 1 from the west and from the north, e.g. "(12, 7)".

### Orders by pointer

A Combatant of either side is told what to do where the Game designer points, whether the Tactical combat runs or is paused. Whoever only watches a fight must not take a Combatant over by a stray click, so the Selected Combatant part holds an "Orders by pointer" checkbox, which opens off. While it is off, a click on the Map view only selects or opens a [Combatant menu](#pov-view), and no Path is shown for the Tile under the pointer. While it is on, a click on the Map view acts after its button and what stands on the Tile under the pointer:

- **Select:** a click of the primary mouse button on the figure of a Combatant makes the Selection that Combatant alone. With the Shift key held, it adds a Combatant of the side of the Selection to it, or takes it out where it is in it, and the Combatant it adds becomes the selected Combatant.
- **Selection box:** while the checkbox is on, a drag with the primary mouse button draws a box on the Map view from where it was pressed to the pointer, as a thin outline in Accent over a faint Accent fill. When the button is released, the Selection becomes the Combatants Able to fight whose figures stand in the box, of the Agents' side where any of them do and of the Enemies' side otherwise, and the selected Combatant is the one of them nearest to where the drag was pressed. With the Shift key held, those of the side of the Selection join it instead. A box that holds no such Combatant leaves the Selection as it was.
- **[Go to](../../mechanics/tactical-combat.md#play):** a click of the primary mouse button on any other Tile sends the Selection there, so that it gathers around that Tile: it makes, for each Combatant of the Selection, the Order input that gives it the Go to one Tile, with the Step type marked in the Selected Combatant part. The Tiles are that Tile and the Tiles nearest to it, in order of their distance from it, each one on which no Combatant Able to fight stands but one of the Selection, and to which `getTacticalPath` returns a Path for a Combatant of the Selection, as many as there are Combatants. They are handed out one pair at a time, the pair of a Combatant and a Tile with a Path between them and the least distance between them first. E.g., a Selection of 3 sent to the middle of a yard goes to that Tile and two Tiles beside it, and the Combatant nearest to the yard takes the Tile nearest to it.
- **Shoot or Strike:** a click of the secondary mouse button on the Tile of a Combatant of the other side that is Able to fight makes, for each Combatant of the Selection, the Order input that gives it the [Shoot](../../mechanics/tactical-combat.md#play) at it, with the Shot type marked in the Selected Combatant part, or the Strike at it while Strike is marked there.
- **Face:** a click of the secondary mouse button on a Tile on which no Combatant Able to fight stands makes, for each Combatant of the Selection, the Order input that gives it the [Face](../../mechanics/tactical-combat.md#play) with the Facing nearest to the direction from its Tile to that Tile, and with its body as it is.
- **Use explosive:** while an Explosive is marked in the Selected Combatant part, a click of the primary mouse button on any Tile makes the Order input that gives the selected Combatant the Use explosive with that Explosive at that Tile, and takes the mark away. It does so whether or not the Orders by pointer checkbox is on, and such a click neither selects nor gives a Go to.
- **Set:** an Explosive whose `delivery` is `set` is set on the [Tile the Combatant stands on](../../mechanics/tactical-combat.md#release), so a click for it on another Tile first makes the Order input that gives the selected Combatant the Go to that Tile, with the marked Step type, and the screen makes the Order input of the Use explosive while the Combatant makes the last Step of that Go to, so that no decision of the Tactical AI sends it on before the Release starts. Another Order input for that Combatant, or a Step that takes it off that Tile, drops that Use explosive.

Each of these is one Tactical input for each Combatant it names. When the rules reject one, e.g. a Shoot at a Combatant of which the side of the Selection has no [Contact](../../mechanics/tactical-combat.md#position-and-sight), nothing changes for that Combatant, and the message of the rejection stands among the readouts in Warning until the next Tactical input or another selection.

What an order would bring is shown before it is given, on the Map view and in the readouts:

- **Path:** while the pointer is over a Tile to which `getTacticalPath` returns a Path for the selected Combatant and the marked Step type, that Path is drawn as a line on the floor, and a readout gives its time in [Ticks](../../mechanics/tactical-combat.md#play), e.g. "Go to: 137 Ticks".
- **Order:** the Tile that the Go to of each Combatant of the Selection names is marked on the floor in Accent, as a [Go to mark](#symbols) is.
- **Outlook:** the outlook, from `getTacticalOutlook`, is that of the selected Combatant on the Tile under the pointer, and on the Tile it stands on while the pointer is over none. Each side of the Tile on which a Piece stands that [stops a shot](../../mechanics/tactical-combat.md#pieces) is marked by a bar along its Edge, as high as the [top](../../mechanics/tactical-combat.md#pieces) of that Piece, and no higher than a standing body. While the selected Combatant is Able to fight, a readout names each Combatant of the other side that would have a [Line of fire](../../mechanics/tactical-combat.md#shots) to it on the Tile, or to which it would have one from the Tile. A line gives the share of the body of the selected Combatant that the other would see, in percent, says "not facing it" where the Tile does not lie [in front](../../mechanics/tactical-combat.md#line-of-sight) of the other, and gives the [Hit chance](../../mechanics/combat.md#combat-rounds-and-results) of each shot the selected Combatant would have at it from the Tile, from `getTacticalShots`, for a Shot type of several Fires that of its first and of its last, e.g. "Soldier 2: sees 45% of Regular 1, not facing it · Hip 12.4% · Snap 26.6% · Aimed 41.0% · Burst 26.6% to 9.1%". Those shots are at what the side of the selected Combatant knows, so before them the line of a Combatant that is not [Spotted](../../mechanics/tactical-combat.md#position-and-sight) reads where its Contact shows it, e.g. "Contact at (12, 7)", or "no Contact", after which no shot follows. A heading over the readout names that side and the Tile, e.g. "Enemies' side with a Line of fire at Tile (12, 30)", and its tooltip says what a line holds.
- **Blast:** while an Explosive is marked, the Map view shows what `getTacticalBlast` returns for the selected Combatant, that Explosive, and the Tile under the pointer, for an Explosive whose `delivery` is `set` as though the Combatant stood on that Tile. A ring on the floor around the Blast point marks the `breach_radius` in Accent, and a thinner one the `blast_radius` in Danger. Each Voxel column that would break is tinted in Danger, and each Tile that would burn in Warning. A readout names the Explosive and the Tile, and says what the Blast would do, e.g. "Frag grenade at (12, 7): 3 Pieces fall, 2 more break · Soldier 2 −28, Stun +7 · Regular 3 −6 · 9 Tiles burn", each part only where the Blast would do it, each number the damage outcome of that Combatant or the Stun it would gain, and "no harm" where it would do none of them. Where the rules would not let the Explosive be sent there, the readout says why, in Warning, and the Map view shows no ring.

### Tile scores

Why a Combatant goes where it goes is read off the ground: the Tile score of each Tile in its reach is shown as a tint, the whole of it or one of its terms, also on the Tiles it does not weigh. The Tile scores part holds a "Tile scores" checkbox, which the H key presses and which opens off, a "Whole Combat map" checkbox, which opens off and has `getTileScores` return every Tile to which a Path of the Combatant leads rather than only the Tiles in its reach, and a select of what is shown: Tile score, [Offence](../../mechanics/tactical-ai.md#tile-score), [Exposure](../../mechanics/tactical-ai.md#tile-score), [Travel](../../mechanics/tactical-ai.md#tile-score), [Pull](../../mechanics/tactical-ai.md#tile-score), [Spacing](../../mechanics/tactical-ai.md#tile-score), or [Shelter](../../mechanics/tactical-ai.md#tile-score).

While the checkbox is on and the selected Combatant is Able to fight, the Map view shows what `getTileScores` returns for it, and follows the fight as it runs:

- **Tint:** each Tile returned, i.e. each [Candidate Tile](../../mechanics/tactical-ai.md#deciding) and each other Tile in reach, is tinted by the value selected, in Positive where the value adds to the Tile score and in Danger where it takes from it, the stronger the greater the value is beside the greatest among the Tiles returned. A value of 0 has no tint.
- **Candidate Tiles:** where some Tile returned is no Candidate Tile, each Candidate Tile is framed in Text, thinner and fainter than the outline of the Choice, so that the Tiles the Combatant weighs are told from the rest.
- **Choice:** the Tile that a decision would have the Combatant keep or take is outlined on the floor in Text.
- **Bounding:** a line says why the Combatant weighs the Tiles it does, with their number: "Bounding: 4 Candidate Tiles" for one that has not made its move of the Bound, whose frames therefore show where it may stop, "Keeps its Tile to shoot" for one in a [Firing position](../../mechanics/tactical-ai.md#deciding), and "Keeps its Tile until the Bound ends" for any other that keeps its Tile. One that keeps its Tile has no other Candidate Tile unless it stands in the open within reach of cover or [behind its own side](../../mechanics/tactical-ai.md#candidate-tiles). For any other Combatant it reads e.g. "9 Candidate Tiles".
- **Readout:** a line gives the Tile score of one Tile returned with every term, e.g. "Tile score 1.02 = Offence 1.10 − Caution 1.20 × Exposure 0.33 − Travel 0.12 + Pull 0.30 − Spacing 0.06 + Shelter 0.00 + 0.5 × Field of fire 0.40". It is the Tile under the pointer, and the Tile of the Choice while the pointer is over none. For a Tile that is no Candidate Tile the line starts with "No Candidate Tile · ".
- **Bars:** under the readout, one row each for the Tile score, Offence, Exposure, [Caution](../../mechanics/tactical-ai.md#tile-score), [Risk](../../mechanics/tactical-ai.md#tile-score), Travel, Pull, Spacing, Shelter, and [Field of fire](../../mechanics/tactical-ai.md#tile-score) of the same Tile, in that order. A row holds the name, a value, and a horizontal bar. The value of Risk, of Travel, and of Spacing is what it takes from the Tile score, so it is shown below 0, e.g. "Risk −0.39", the value of Field of fire is what it adds to the Tile score, i.e. `field_of_fire_weight` × Field of fire, and the Tile score is the sum of the values of Offence, Risk, Travel, Pull, Spacing, Shelter, and Field of fire. Every bar starts in its middle: it runs to the right for a value above 0 and to the left for a value below 0, and it is empty at 0. The name and the value of a row show, as a tooltip, what the row is and how its value came to be on that Tile, e.g. "Here: Caution 0.70 × Exposure 1.08 = 0.75" for Risk. A "?" at the right end of the first line of the part opens a note, as a [Tutorial bubble](../tutorials.md#glossary) does, that says how the Tile score, the [Damage rate](../../mechanics/tactical-ai.md#tile-score), and each term is computed, and what Exposure assumes: that every opponent of which the side has a Contact and that has a Line of fire shoots without pause, and that each shot counts by its Hit chance.

  | Row | How far the bar runs | Colour |
  | --- | --- | --- |
  | Tile score, Offence, Risk, Travel, Pull, Spacing, Shelter | By the share that the magnitude of the value is of the greatest magnitude that any of these has on any Tile returned for the Combatant, so that these bars are compared with one another. | Positive to the right, Danger to the left. |
  | Exposure | By the same share. | Text secondary, since it adds nothing to the Tile score itself: it is a factor of Risk. |
  | Caution | By the share that the Caution is of the greatest Caution that the [TacticalAiParameters](../../mechanics/tactical-ai.md#tacticalaiparameters) allow, i.e. `caution` × (1 + `wounded_caution`) × (1 + `suppressed_caution`) × the greatest Task factor. | Text secondary, as a factor of Risk. |

  E.g., where the greatest magnitude on any Tile returned is an Offence of 1.10, a Tile score of −0.55 fills half of the left half of its bar in Danger, and a Risk of −0.39 fills 35% of the left half of its bar.

### Sight

Whom a Combatant can aim at, and who can aim at it, starts with who has whom in sight, so the Sight part shows it on the ground. Under the controls of [what each side knows](#what-each-side-knows) it holds a "Line of sight" select, which opens at Selected Combatant and whose options the V key steps through, a "Sight lines" checkbox, which the G key presses and which opens on, and an "Aim lines" checkbox, which the A key presses and which opens on. All three follow the fight as it runs.

The select says whose [Line of sight](../../mechanics/tactical-combat.md#line-of-sight) the Map view shades, from `getSightTiles`, so that only the Tiles in sight are shaded: what lies behind a Combatant, and what a Piece hides from it, have no shade. The shade is in Sight, over whatever else the floor shows, and it must stand out on every floor of the [textured look](#drawing-of-the-pieces), so a black line runs along each Edge between a shaded Tile and one that is not. The shade looks the same whatever else the Map view shows, so that the tint of the Tile scores is read through it.

| Option | Tiles shaded |
| --- | --- |
| Off | None. |
| Selected Combatant | Each [Tile in sight](../../mechanics/tactical-combat.md#position-and-sight) of the selected Combatant, the more opaque the greater its [Detection chance](../../mechanics/tactical-detection.md#detection-chance) there for a Combatant with a `stealth` of 100 that makes a Standard step in the open: from 12% opacity at a chance of 0% evenly to 50% at 100%, so that the shade shows how far and how wide it notices others. While the pointer is over the Tile of another Combatant, the Line of sight of that Combatant is shaded in place of it. |
| Agents' side, Enemies' side | Each Tile in sight of a Combatant of that side, the more opaque the more of them have it in sight: 40% for one, 50% for two, 60% for three, and 70% for four or more. |

While the Sight lines checkbox is on, each Sight line of the selected Combatant, from `getSightLines`, is drawn as a line at the height of the shoulders between the two Combatants, in one of three looks that tell who has whom in sight:

| Who has whom in sight              | Line                          |
| ---------------------------------- | ----------------------------- |
| Each has the other in sight        | A thick line in Text.         |
| Only the selected Combatant has it | A thin line in Positive.      |
| Only the other Combatant has it    | A thin dashed line in Danger. |

While the Aim lines checkbox is off, the Map view draws no line of an [Aim](#combatants-on-the-map-view), e.g. where the lines of many Combatants hide what they do.

How wide the next shot of a Combatant may go decides whether it is worth making, so the Sight part also holds a "Spread cone" checkbox, which the S key presses and which opens off. While it is on, and while the [PoV view](#pov-view) is open, the Map view draws the Spread cone of the selected Combatant as the [Shooting simulator](shooting-simulator.md#spread-and-hit-chance) draws it on its Map view: from its Weapon voxel to an Aim point, lines at the Spread to either side, dashed lines at half of it, and a faint fill between, in Accent. Beside its figure stand the Spread in degrees and the Hit chance of the shot. The cone is that of a shot at one Combatant of the other side that is [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat):

- **Aiming:** from the start of an Aim of the selected Combatant to the end of the [Recover](../../mechanics/tactical-combat.md#shots) after it, the Combatant it aims at, the Aim point of that Aim, and the Spread that a Fire would give a shot in this Tick, from `getTacticalBodies`.
- **Not aiming:** otherwise the Combatant under the pointer, or else the one its Shoot order names, or else the nearest one to which it has a [Line of fire](../../mechanics/tactical-combat.md#what-a-shot-hits), with the Spread and the Hit chance of the first Fire of the Shot type in force in the Selected Combatant part, from `getTacticalShots` on its own Tile. Where it has no Line of fire to that Combatant, no cone is drawn.

### PoV view

How good a shot is shows best from behind the weapon: how much of its target stands out of cover, and how much of that its Spread covers. So the PoV view draws the Tactical combat in perspective from the Weapon voxel of the selected Combatant, in the look of the Map view, with every wall at its full height, every roof shown, and the figure of that Combatant left out. It follows the fight and its replay as the Map view does. It stands in the bottom right corner of the Map view, where "Enlarge" has it cover the Map view and "Reduce" puts it back, and it has a close control.

Two ways open it, and since it shows the selected Combatant, selecting another one shows that one:

- **PoV checkbox:** after the Spread cone checkbox the Sight part holds a "PoV" checkbox, which the Z key presses and which opens off.
- **Combatant menu:** a click of the secondary mouse button on the figure of a Combatant Able to fight, or on the row of any Combatant, opens a menu at the pointer, headed by the name of the Combatant. Its entry "PoV" selects that Combatant and opens the PoV view, and reads "Close PoV" while the PoV view shows that one. The menu closes when its entry is pressed, on the Escape key, which then does nothing else, and on a press anywhere else. On the figure of an opponent of the Selection, such a click [gives an order](#orders-by-pointer) in place of opening the menu while the Orders by pointer checkbox is on.

What it shows tells how the shot comes to be:

- **Aiming:** from the start of an Aim to the end of the Recover after it, the PoV view looks at the Aim point. Over it stand the circles and the cross of the [Sights view](shooting-simulator.md#spread-and-hit-chance), at the Spread that a Fire would give a shot in this Tick, so that they narrow as the Combatant aims and widen with each Fire. It then shows 20° from its top edge to its bottom edge, whatever the distance, so that the circles of two Combatants compare.
- **Not aiming:** otherwise it looks the way the figure is turned, level, and shows 60° from its top edge to its bottom edge, with no circle. It comes round from one look to the next in a moment, and never jumps.
- **Readout:** the first line of its head reads the name of the Combatant, what it does, as its row in the Combat panel does, and while it aims, the Spread in degrees and the Hit chance of the shot, as the Spread cone reads them, e.g. "Aims at Soldier 2 2.4° · 26.1%".
- **Progress of the shot:** the second line of its head reads the [Shot type](../../mechanics/tactical-combat.md#shots), and how far the shot has come: during the Aim how much of its time has passed and how much is left, each in [Ticks](../../mechanics/tactical-combat.md#play) and as a share, e.g. "Aimed shot · 7 of 10 Ticks, 70% · 3 left, 30%", over a bar that fills with the share that has passed, and during a Fire which of its Fires it makes, e.g. "[Burst](../../mechanics/tactical-combat.md#shots) · Fire 2 of 3". The line keeps its place while there is nothing to read in it, so that the picture never moves.
- **Aim circles:** how much the Aim has gained, and how much is still to come, says whether a Shot type is worth its time. So "Aim circles", a neutral button in the bottom left corner of the picture, opens off and is outlined in Accent while it is on. While it is on, two more circles stand around the Aim point during an Aim: that of the Spread as the Aim started, and that of the Spread that the first Fire will have, were the target to make no Step until then. Each of the three is labelled with what it is and its Spread in degrees, e.g. "Start 8.1°", "Now 4.3°", and "Fire 2.0°".
- **Zoom:** the mouse wheel over it zooms it in, up to 8 times, and out again.
- **The other side:** it shows each opponent as the side of the Combatant knows it, as [What each side knows](#what-each-side-knows) states, whatever the Show select says, since the Combatant acts on nothing else.

Where it has nothing to show, it says why in place of the picture: while no Combatant is selected, while the one selected is not Able to fight, and while the Map view shows only what one side knows and the Combatant is an opponent of that side.

### What each side knows

Each side acts on its [Contacts](../../mechanics/tactical-combat.md#contacts) and not on where its opponents are, so a fight is understood only where both are seen. At its top the Sight part holds a "Show" select, whose options the I key steps through, and a "Contacts" checkbox, which the U key presses and which opens on. Both act on the Map view alone, in the fight and in its replay: during Placement it shows everything, and the Combat panel always does.

| Option of Show | Combatants on the Map view |
| --- | --- |
| Everything, at which it opens | Each as it is. |
| What the Agents' side knows, What the Enemies' side knows | Each of that side as it is. Of the other side, each that is Spotted as it is, and each that is not as the Contact of it shows it, half see-through and with its weapon lowered. One of which the side has no Contact is not shown while it is Able to fight. |

A side sees what an opponent does and not what it is about to do. So while the Map view shows what one side knows, it shows of an opponent no Exposure symbol, no Strain bars, no Go to mark, no Line of sight, and of the symbols over its head only that of Ducking, while it is Spotted. Where an opponent is the selected Combatant, all that is shown for the selected Combatant alone is left out too, e.g. its Sight lines and its Tile scores. Shots and Blasts are drawn whoever made them. The pointer finds each Combatant where the Map view shows it.

While the Contacts checkbox is on, a question mark in the Side colour of its Combatant, turned to the camera and seen through walls, marks each Contact of a Combatant that is not Spotted. While everything is shown, it stands over the Tile that the Contact shows, in a thin ring on the floor, and a dashed line on the floor leads from there to where the Combatant is. While what one side knows is shown, it stands over the figure of the Contact.

### Symbols

What each Combatant is about stands in the Combat panel, but a fight is watched on the Map view, so the Map view tells it too, in symbols. The Symbols part holds a "Task symbols" checkbox, which the T key presses, an "Exposure symbols" checkbox, which the X key presses, a "Health bars" checkbox, which the B key presses, a "Strain bars" checkbox, which the D key presses, a "Names" checkbox, which the N key presses, a "Go to marks" checkbox, which the O key presses, and a "Combatant outlines" checkbox, which the 0 key presses. They open on, but for the Names checkbox, which opens off. All of them follow the fight as it runs, and of a Combatant that is not Able to fight they show nothing but its name and, while it is Unconscious, the symbol of that and the bar of its Stun. What a shot takes shows in them only once the round that is drawn reaches the Combatant, so one that it fells keeps its symbols, bars, and outline until then.

While the Health bars checkbox is on, a thin bar stands under the figure of each Combatant, turned to the camera and seen through walls, so that the harm a Combatant has taken is read off the Map view. It is filled from the left by the share that its current health is of its `health`, in the colour that share has on the [Danger scale](../visual-design.md#danger-scale), with the share it falls short of as the severity and Positive as the neutral end. Over it, a thinner bar in white is filled by the share that its [current armor](../../mechanics/agents-spec.md#combatant-attributes) is of its armor; a Combatant whose armor is 0 has none.

A fight wears on a Combatant in more ways than its health tells. While the Strain bars checkbox is on, thin bars of the same kind stand below the Health bar, each only while it tells something:

| Strain bar | Shown while | Filled by the share that | Colour |
| --- | --- | --- | --- |
| Energy | It is below 90% of the Energy capacity, or the Combatant is Winded. | The Energy is of the Energy capacity. | Beam, and Danger while the Combatant is Winded. |
| Morale | It is below the [Maximum Morale](../../mechanics/tactical-strain.md#the-nerve). | The [Morale](../../mechanics/tactical-strain.md#the-nerve) is of 100. | Text. |
| Suppression | It is above 0. | The [Suppression](../../mechanics/tactical-strain.md#the-nerve) is of 100. | Warning. |
| Stun | It is above 0. | The Stun is of the current health. | Accent. |

The name of a Combatant stands under its figure, below its bars where it has any, on a dark ground, turned to the camera and seen through walls, so that who is who is read off the Map view. Whatever the Names checkbox says, that holds for the selected Combatant, for the Combatant whose Tile the pointer is over, and for each Combatant that a [pressed line](#log-lines) of the Tactical log names. While the Names checkbox is on, it holds for every Combatant Able to fight too.

While the Task symbols checkbox is on, the symbol of its [Task](../../mechanics/tactical-ai.md#deciding) stands over the head of each Combatant, on a dark disc, turned to the camera and seen through walls. The colour of the symbol tells what the Combatant does with its weapon: Text while its weapon is lowered, Warning while its weapon is raised and it attacks no one, and Accent while it shoots or strikes, i.e. over its Aim, its Fire, its Recover, and its Blow. The symbol of a Bounding Combatant that has made its move of the Bound is at half its opacity, since that Combatant keeps its Tile until the Bound ends. The legend and the Help dialog show the symbol in each of these looks and say what each tells.

| Task                                                    | Symbol                                 |
| ------------------------------------------------------- | -------------------------------------- |
| Advancing                                               | An arrow.                              |
| Bounding                                                | Two chevrons.                          |
| Overwatching                                            | An eye.                                |
| Flanking                                                | An arrow that bends round to one side. |
| Holding                                                 | A shield.                              |
| [Falling back](../../mechanics/tactical-ai.md#deciding) | An arrow that points back.             |

What [holds a Combatant back](../../mechanics/tactical-combat.md#held-back) says more of it than its Task, so another symbol stands in the place of that of its Task while it is Ducking, Unnerved, or Unconscious. One that is Unnerved has the symbol of what it does:

| What holds it back                                            | Symbol                                 | Colour  |
| ------------------------------------------------------------- | -------------------------------------- | ------- |
| Ducking                                                       | An arrowhead pressed down onto a line. | Warning |
| [Freezing](../../mechanics/tactical-strain.md#the-nerve)      | A snowflake.                           | Danger  |
| Fleeing                                                       | Two chevrons that point back.          | Danger  |
| [Firing wildly](../../mechanics/tactical-strain.md#the-nerve) | Strokes to every side.                 | Danger  |
| Unconscious                                                   | Two letters Z.                         | Text    |

While the Exposure symbols checkbox is on, a triangle stands beside the place of the Task symbol for the [Exposure](../../mechanics/tactical-ai.md#tile-score) of each Combatant on the Tile it stands on, from `getExposures`. Its severity is the share of the current health of the Combatant that the Exposure would take in 20 Time Units, at most 100%:

```text
Severity = Exposure × 20 / current health
```

The triangle has the colour of that severity on the [Danger scale](../visual-design.md#danger-scale), and its opacity runs from 40% at a severity of 0% to 100% at a severity of 100%. A Combatant with an Exposure of 0 has none. E.g., a Combatant with a current health of 24 and an Exposure of 0.60 has a severity of 50%, so its triangle is in Accent text at an opacity of 70%.

While the Go to marks checkbox is on, the Tile that the [Go to](../../mechanics/tactical-combat.md#play) of each Combatant names is marked on the floor in the Side colour of its side, fully opaque and outlined in black, so that it stands out on every floor of the textured look. The Path from the Combatant to that Tile, from `getTacticalPath`, is a thin line on the floor in the same colour. The mark of the Go to of each Combatant of the Selection stays in Accent, as [Orders by pointer](#orders-by-pointer) says.

With the whole Combat map in view a figure is small, and a tree or a wall may hide it or look much like its clothes. So while the Combatant outlines checkbox is on, a bright outline runs around the figure and the weapon of each Combatant Able to fight, in Agents' outline for the Agents' side and in Enemies' outline for the Enemies' side, two [colours](../visual-design.md#colours) that nothing else on the Map view has. The outline is as wide on the screen at every zoom, has a thin black rim, and is seen through walls, roofs, and trees, where it alone shows the figure. The figure that stands for a [Contact](#what-each-side-knows) has one too. The [PoV view](#pov-view) draws none, since it shows what its Combatant could see.

What a side as a whole is commanded to do stands in one line above the Map view, in the fight and at its end, the Agents' side at the left and the Enemies' side at the right. For each side it holds, from left to right:

- **Side:** the name of the side, in its Side colour.
- **Stance:** the symbol and the name of the [Stance](../../mechanics/tactical-ai.md#deciding) that every Combatant of the side Able to fight has, e.g. the arrow and "Advance", followed by "AI" while the Stance of each of them is left to the Tactical AI. The symbol of Advance is that of [Advancing](../../mechanics/tactical-ai.md#deciding), the symbol of Flank that of [Flanking](../../mechanics/tactical-ai.md#deciding), the symbol of Hold position that of [Holding](../../mechanics/tactical-ai.md#deciding), and the symbol of Fall back that of Falling back. Where their Stances differ it reads "Mixed Stances", without a symbol.
- **[Bounding overwatch](../../mechanics/tactical-ai.md#bounding-overwatch):** once the side is in [Bounding overwatch](../../mechanics/tactical-ai.md#tactician), the symbol of Bounding and the half of the [Fire teams](../../mechanics/tactical-ai.md#tactician) that makes the Bound, "Odd Fire teams" or "Even Fire teams".
- **Retreating:** for the Agents' side, "Retreating" in Warning while it is retreating.

A side with no Combatant Able to fight reads its name alone.

### Log lines

What happened stays readable while the fight goes on. The Tactical log part lists the Tactical log from the Begin input on, one line for each entry, the latest first and in view. The head of the part holds a button, "Expand", with which the Tactical log part takes the whole height of the Combat panel and the other parts are hidden; it then reads "Collapse" and brings them back. Each line opens with its time in Ticks, e.g. "552 ·", and goes on:

| Entry | Line, e.g. |
| --- | --- |
| Begin input | "The fight begins" |
| Fire | "Regular 1 → Soldier 2: Snap shot, Spread 7.8°, 26.6%, hits: armor −4, health −9"; "…, hits Soldier 5: armor −2, health −5" where the shot hit another Combatant; "…, stopped by a [Half-wall](../../mechanics/tactical-combat.md#pieces)", "…, into the ground", or "…, flies past" where it hit none; and "…, no shot" for a Fire that made none. A Fire of several shots counts them, e.g. "…, 26.6%, 3 of 8 hit: armor −4, health −9", and adds each other Combatant hit, e.g. "; 1 hits Soldier 5: health −3". A Fire that leaves the Combatant it hit dead or Incapacitated ends ", Soldier 2 is dead" or ", Soldier 2 is Incapacitated" |
| Blow | "Regular 1 → Soldier 2: Strike, 60.0%, hits: health −12, Stun +25", "…, 60.0%, misses", or "…: Strike, finds nobody there" where the target was gone. It ends as a Fire does where it leaves the Combatant dead or Incapacitated |
| Release | "Regular 1 throws a Frag grenade at (12, 7)", "Regular 1 launches a Rocket at (12, 7)", or, for an Explosive whose `delivery` is `set`, "Regular 1 sets", by the `delivery` of the Explosive |
| Blast | "Frag grenade of Regular 1 bursts at (12, 7): 3 Pieces fall, 2 more break; Soldier 2: armor −4, health −19, Stun +5; Regular 3: health −6, Regular 3 is Incapacitated; 9 Tiles burn", each part only where the Blast did it, and ": no harm" where it did none of them. The Tile is the one over which the Blast point lies |
| Burn | "Soldier 2 burns: armor −2, health −2", and it ends as a Fire does where it leaves the Combatant dead or Incapacitated |
| A new Contact | "Regular 3 notices Soldier 2 at (12, 7), 40%", with the [Detection chance](../../mechanics/tactical-detection.md#detection-chance), where a [Detection roll](../../mechanics/tactical-detection.md#glossary) brought it; otherwise "The Agents' side sees Soldier 2 at (12, 7)" or "… hears …" |
| [Nerve check](../../mechanics/tactical-strain.md#the-nerve) | "Regular 3 loses its nerve, 24.0%: Fleeing", or "Regular 3 keeps its nerve, 24.0%" |
| A Combatant that falls Unconscious, comes to, or is left Incapacitated by its exhaustion | "Soldier 2 falls Unconscious", "Soldier 2 comes to", or "Regular 1 drops from exhaustion" |
| Order input | "Regular 1 is ordered: Go to (12, 7), Sprint step", "…: Shoot at Soldier 2, [Aimed shot](../../mechanics/tactical-combat.md#shots)", "…: Strike at Soldier 2", "…: Face north, Kneeling, Lean east", "…: Use explosive (12, 7) with a Frag grenade", or "…: no order" |
| Set Stance input | "Regular 1 is set to Hold position", "The Enemies' side is set to Fall back", or "Regular 1 is left to the AI" |
| Set Tactical AI input | "The AI of the Enemies' side is turned off", or "… on" |
| A [Task](../../mechanics/tactical-ai.md#deciding) that changed to or from [Falling back](../../mechanics/tactical-ai.md#deciding) | "Regular 3 takes the Task Falling back" |
| Start of the retreat | "The Agents retreat" |
| Cancel retreat input | "The Agents fight on" |
| The end | The [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results), e.g. "Won" |

The Spread is that of the shot, in degrees with one decimal place, and the percentage after it its Hit chance. The percentage of a Blow is its [Strike chance](../../mechanics/tactical-combat.md#shots), and that of a Nerve check the [Probability](../../foundation/numbers.md#glossary) with which the Combatant loses its nerve.

A line has the colour of what it tells, as seen from the Agents' side:

| Line | Colour |
| --- | --- |
| A Fire or a Blow that hit an [Agent](../../mechanics/domain-model.md#agency-and-agents), a Blast or a burn that harmed one, and an Agent that loses its nerve, falls Unconscious, or drops from exhaustion | Danger |
| The same of Enemies alone | Positive |
| A Fire or a Blow that hit no Combatant, a Blast that harmed none, and a Nerve check after which the Combatant keeps its nerve | Text secondary |
| The end | Positive for Won, and Danger otherwise |
| Every other line | Text |

Pressing a line that names a Combatant marks each Combatant it names on the Map view, e.g. the shooter and the target of a Fire: four corners of a frame in Accent stand around its figure, turned to the camera and seen through walls, and pulse, and its [name](#symbols) stands under it. The pressed line is outlined in Accent. The marks stay until that line is pressed again or another line is pressed.

## End and replay

A Tactical combat that has ended is worth watching again: why a side lost shows in how the fight went. When the Tactical combat has ended, the Combat panel shows its end, and no click on the Map view gives a Tactical order. The end does not cut the fight off: when the Tactical combat ends while it runs, and when the replay comes to the end, the Map view plays on for 10 Time Units at the Speed, so that what the last Fire brought is seen, e.g. a Combatant collapsing, and then stops. From top to bottom the Combat panel holds:

1. **Outcome line:** the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results) and the time at which it came, in whole Time Units, rounded down, e.g. "Won after 412 TU". Under it, one line for each side gives the shots it made and the shots that hit, e.g. "Agents' side: 14 shots, 6 hits".
2. **Replay:** a slider over the time from 0 to the end, whose time the Time line of the Run controls reads. The Map view and the Combatants below show the Tactical combat as it stood at the time of the slider, from the state that `getTacticalStateAt` returns. Play moves the slider on as the time of the fight passed, with all that is [seen on the figures](#combatants-on-the-map-view), and stops at the end. The replay opens at the end, and the Left arrow key and the Right arrow key move the slider by 1 Time Unit, as the "−1 TU" and "+1 TU" buttons of the [Run controls](#layout) do.
3. **Combatants:** as in the fight. Selecting one shows its outlook at the time of the slider.
4. **Strain and Attributes, Tile scores, Sight, and Symbols:** the Strain and Attributes part, the [Tile scores](#tile-scores) part, the [Sight part](#sight), and the [Symbols part](#symbols) of the fight, which show the Combatants and the two sides at the time of the slider.
5. **Tactical log:** every line of the Tactical log, so that it reads as it stood at the time of the slider: the last line at or before that time has an Accent bar at its left and is kept in view, and the lines after that time, which stand above it, are at 40% opacity. Pressing a line also moves the slider to its time.
6. **New combat:** the primary button, which drops the Tactical combat and shows the setup with its rows as they were.

# TODOs

- TODO (later): Making a new Combatant archetype in the setup, and not only changing one of the Game build.
- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat simulator V2.
