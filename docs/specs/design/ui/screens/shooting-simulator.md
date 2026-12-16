# Shooting Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | SSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Shooting simulator screen of the graphical user interface: how it opens, the ground it builds, how it places a shooter, its target, and a Second Agent, what it shows of the Spread and of the Hit chance, its charts, its editor of the values of shooting, and its Fire mode. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How a [Weapon handling](../../mechanics/tactical-combat.md#shots) shoots is a few numbers, and whether they are right shows only at a distance and behind cover: whether a pistol is good at once and poor far off, whether a sniper rifle hits as far as a [Combatant](../../mechanics/domain-model.md#combat) sees, what Sandbags take from a shot, and whether a shot passes over one of its own side that kneels in front. The Shooting simulator is the screen on which the Game designer puts one shooter anywhere within 50 [Tiles](../../mechanics/tactical-combat.md#combat-map) of one target that never falls, sees the [Spread](../../mechanics/tactical-combat.md#shots) of its shot on the ground and through its sights, watches it narrow over the Aim, reads what that shot would hit, and changes the numbers until they are right.

Everything it shows is what a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) would do, because it is one: the screen builds its ground as a Combat map, places the [Combatants](../../mechanics/domain-model.md#combat) on it in [Placement](../../mechanics/tactical-combat.md#placement), and asks the operations of [Tactical combat in the Session API](../../mechanics/tactical-combat.md#tactical-combat-in-the-session-api) for every Spread and every [Hit chance](../../mechanics/tactical-combat.md#what-a-shot-hits). Only Fire mode lets its time pass.

# Glossary

| Term | Definition |
| --- | --- |
| Shooting simulator | The screen of the GUI on which the Game designer measures the shots of one [Combatant](../../mechanics/domain-model.md#combat) at another that stays, on ground of a few [Pieces](../../mechanics/tactical-combat.md#pieces), and tunes the values of shooting. |
| Second Agent | The Combatant of the side of the shooter that the Shooting simulator places, where the Game designer asks for it, to stand in the way of a shot. |
| Sights view | The part of the Shooting simulator that draws what the shooter sees from its [Weapon voxel](../../mechanics/tactical-combat.md#bodies) toward the [Aim point](../../mechanics/tactical-combat.md#shots), with the [Spread](../../mechanics/tactical-combat.md#shots) over it. |
| Shooting values | The [Weapon handlings](../../mechanics/tactical-combat.md#weaponhandling) and the [TacticalCombatParameters](../../mechanics/tactical-combat.md#tacticalcombatparameters) by which the Shooting simulator measures: those of the [Game build](../../foundation/core-concepts.md#game-build-and-content), with the Game designer's edits in place of the values they change. |
| Hit count | How many of the shots of one [Volley](../../mechanics/tactical-combat.md#shots) hit the Combatant shot at. |
| Volley playback | The playing of one Volley of the [Shot type](../../mechanics/tactical-combat.md#shots) on the Shooting simulator's views, from a lowered weapon, as its Spread narrows and its [Fires](../../mechanics/tactical-combat.md#shots) follow, without any time of the [Tactical combat](../../mechanics/tactical-combat.md#combat-map) passing. |

# Opening the Shooting simulator

The Shooting simulator is a tool of the Game designer, as the [Combat simulator V2](combat-simulator-v2.md#glossary) is, so the same gate hides both: the [Simulators dialog](main-menu.md#simulators) offers it while the settings Combat simulator V2 shown and [Dev mode on](../gui.md#developer-tools) are on. A test reaches it with neither: an address whose query holds `shooting-simulator`, e.g. `?shooting-simulator`, opens the game at the Shooting simulator when the [Session](../../foundation/core-concepts.md#campaign-and-session) has no [Current campaign](../../foundation/core-concepts.md#campaign-and-session).

The Shooting simulator has a [close control](../visual-design.md#close-controls). It and the Escape key show the [Main menu](../../foundation/campaign-lifecycle.md#glossary) again.

# Layout

The [Map view](combat-simulator-v2.md#map-view) of the Combat simulator V2 takes the left half of the screen and the Shooting panel the right half, so that the controls of a shot are seen without scrolling. Above both stands one row: the title "Shooting simulator", the Look button, the Grid checkbox, and the Reset view button of the [row of the Combat simulator V2](combat-simulator-v2.md#layout), the [Voxels](../../mechanics/tactical-combat.md#combat-map) checkbox, the Panel button, a "?" Help that opens a note as a [Tutorial bubble](../tutorials.md#glossary) does and tells how the Combatants are placed and turned and the Aim point set, and the close control.

The Shooting panel has three tabs, Shot, Charts, and Values. The Sights view and the readout stand above the tabs in all three, so that the shot stays in sight while its numbers change.

- **Panel:** a neutral button that the P key presses and that steps the Shooting panel between half the screen and the whole of it under the row. Over the whole, the Shooting panel lays out its tab so that the four charts, or the whole Values table, are seen at once at the [Reference window](../visual-design.md#reference-window), and the [Map view](combat-simulator-v2.md#glossary) and the Sights view shrink to small views, one above the other, at the top of a narrow column on the left, which still take every click and wheel they take at full size. Under them in that column stand the readout and the [Hit counts](#hit-counts), so that the tabs take all the rest of the screen from the row down.
- **Enlarge sights:** a neutral button on the Sights view, which swaps the places of the Sights view and the Map view, so that the shot is seen large, and swaps them back.
- **Voxels:** a checkbox, which opens off. While it is on, the Map view and the Sights view draw over each Piece the outline of every [Voxel](../../mechanics/tactical-combat.md#combat-map) of it as the [Voxel outlines](piece-catalogue.md#panel) of the [Piece catalogue](piece-catalogue.md#glossary) do, and over each Combatant the outline of every Voxel of its [body](../../mechanics/tactical-combat.md#bodies), as the rules hold it at the time shown, in its [Side colour](combat-simulator-v2.md#glossary), so that the Game designer sees what a shot meets.

# Ground

The ground is a [Combat map](../../mechanics/tactical-combat.md#combat-map) of 54 columns and 54 rows of bare floor that the screen builds and that is not content. It is drawn as a floor and nothing more: the Map view and the Sights view draw no [Starting area](../../mechanics/tactical-combat.md#combat-map) on it. The target opens on the [Tile](../../mechanics/tactical-combat.md#combat-map) with 3 Tiles between it and the north rim and 3 between it and the west rim, so that the shooter stands anywhere to its east or south: 50 Tiles in front of it, 50 Tiles to its side, and anywhere between. The Starting area of the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat) is the 9 Tiles of the 3 columns and 3 rows around the target's Tile, moved inward where the rim cuts them, and every other Tile is that of the Agents' side, so that the ground moves with the target.

Controls of the Shot tab put [Pieces](../../mechanics/tactical-combat.md#pieces) round the target, and the screen builds the Combat map again and places the [Combatants](../../mechanics/domain-model.md#combat) again after each change. A Piece that would stand past the rim is left out.

- **Sandbags:** a checkbox, which opens off, for [Sandbags](../../mechanics/tactical-combat.md#pieces) on the Tile south of the target.
- **Edge:** a select of what stands on the south [Edge](../../mechanics/tactical-combat.md#combat-map) of the target's Tile: "None", at which it opens, "[Half-wall](../../mechanics/tactical-combat.md#pieces) 1 Tile", "Half-wall 3 Tiles", on that Edge and those of the Tiles to its east and west, "[Wall](../../mechanics/tactical-combat.md#pieces) 1 Tile", and "[Wall with window](../../mechanics/tactical-combat.md#pieces)".
- **Wall to lean from:** a checkbox, which opens off, for a Wall on the south Edges of the target's Tile and of every Tile west of it, so that the target leans east past its end. While it is on, the Edge select is disabled.

# Shooter and target

The target is a Combatant of the Enemies' side, and the shooter and the Second Agent are of the Agents' side. Each has full health and no armor, and each [Attribute](../../mechanics/attributes.md#glossary) of theirs that no control sets is that of a trained soldier. The target and the Second Agent are [invincible](../../mechanics/tactical-combat.md#combatants), and none carries an [Explosive](../../mechanics/tactical-combat.md#blasts). The [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is in [Plain view](../../mechanics/tactical-detection.md#glossary), so that nothing hides the target from the shooter. The shooter starts 20 Tiles south of the target.

- **Shooter:** a click on a Tile of the Map view that the shooter may stand on places it there, facing the target, and so does dragging the shooter to it.
- **Target:** dragging the target to a Tile moves it there and builds the ground round it again, and the shooter keeps its Tile where it may still stand on it. The target's [Facing](../../mechanics/tactical-combat.md#position-and-sight) is "Toward the shooter", at which it opens, or one of the eight [Facings](../../mechanics/tactical-combat.md#position-and-sight). The Q and E keys turn it by 45° to the left and to the right.
- **Second Agent:** a checkbox, which opens off, puts the Second Agent on the ground, so that the Game designer sees and reads what one of its own side in the way takes from a shot, e.g. how far ahead of a shooter that is not Kneeling it may kneel and still be shot over. It stands next to the shooter, on the Tile toward the target, or the nearest Tile round the shooter on which it may stand, and stays there as the shooter moves, until it is dragged to another Tile, which it keeps. It stands next to the shooter again each time the checkbox is turned on, and where it may no longer stand on the Tile it was dragged to. A [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) checkbox, which opens on, is enabled while it is on the ground. It faces the target, holds the Weapon of the shooter, lowered, and changes no Spread.

The Shot tab opens with all that makes a shot, close together, so that a Weapon is chosen, fired, and played without the pointer going far: a row of the Weapon, the [Fire mode](#fire-mode) buttons, and "Clear marks"; under it the Shot type buttons; and under them the [Volley playback](#volley-playback). Under these stand two columns: the first holds the shooter's conditions, the Postures, and the Distance ring, and the second the controls of the ground and of the Second Agent, Set Spread by hand, the [Hit counts](#hit-counts), and what Fire mode observed. Each label of a condition has a tooltip that says how it changes the Spread.

- **Weapon:** a select of every Weapon that a [Weapon handling](../../mechanics/tactical-combat.md#shots) of the Game build names, by its name, which opens at the rifle.
- **[Shot type](../../mechanics/tactical-combat.md#shots):** a row of six buttons, one for each of the [Shot types](../../mechanics/tactical-combat.md#shot-types), each with an icon and its name, of which the one set is shown pressed. It opens at the [Snap shot](../../mechanics/tactical-combat.md#shots), or the first the Weapon offers. The button of a Shot type the Weapon does not offer is disabled, with a tooltip that says so, so that each button keeps its place whatever the Weapon.
- **Shooting accuracy:** the [`shooting_accuracy`](../../mechanics/attributes.md#the-twelve-attributes) of the shooter, a whole number from 40 to 800, which opens at 100.
- **Last [Step](../../mechanics/tactical-combat.md#position-and-sight):** the [Step type](../../mechanics/tactical-combat.md#position-and-sight) of the Step that took effect as the shooter's [Raise](../../mechanics/tactical-combat.md#shots) began, or "None", at which it opens.
- **Target crossing:** "Stays", at which it opens, or Steps of one Step type square to the line from the shooter. It sets only what the Spreads are measured for: the target never leaves its Tile. While it is not "Stays", the target faces across the line, to the right of the shooter, and its figure walks on the spot in the gait of that Step type, and the Facing select of the target is disabled.
- **Postures:** a [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) checkbox and a [Lean](../../mechanics/tactical-combat.md#position-and-sight) select for the shooter and for the target, each Lean offering "None" and only the directions a [Lean out](../../mechanics/tactical-combat.md#kneeling-and-lean) on that Tile would allow.
- **Distance ring:** a checkbox that tints the Tiles as far from the target as the shooter, and "Ring here", a neutral button that keeps the ring at the shooter's distance while it moves.

# Spread and Hit chance

The Spread the screen shows is that of the first [Fire](../../mechanics/tactical-combat.md#shots) of a Volley of the Shot type, as `getAimSpreads` gives it, unless "Set Spread by hand" is on: that checkbox, which opens off, enables a slider and a field of 0.1° to 50°, in steps of 0.1°, whose Spread stands in its place.

- **On the Map view:** the [Aim lines](combat-replay.md#glossary) of the [Sight part](combat-simulator-v2.md#sight), from the shooter's Weapon voxel to the Aim point and at the Spread to either side, dashed lines at half the Spread to either side, within which half the shots fall, and between the outer lines a faint fill, so that the Spread reads at 50 Tiles.
- **Sights view:** the Combat map drawn as the Map view draws it, seen from the shooter's Weapon voxel toward the Aim point and zoomed so that the target and the Spread both fit. While a Volley is played, the widest Spread of that Volley fits, so that the circle is whole at every time and the view stays still. Over it stand a circle of the Spread, a dashed circle of half of it, and a cross at the Aim point. A click in it makes the point under the pointer the Aim point, and "[Aim](../../mechanics/tactical-combat.md#shots) automatically", a neutral button, gives the Aim point back to the rules. The wheel zooms it in toward the pointer, up to 16 times, and out again to the fit, and a drag with the right mouse button moves it while it is zoomed in.
- **Readout:** under the Sights view, from `getShotPicture`: the [Hit chance](../../mechanics/combat.md#combat-rounds-and-results), the share stopped by a Piece, the share that hits the Second Agent, while it is on the ground, and the share that goes past, to the ground or the rim, each as a percentage beside a bar; the Spread in degrees; and the distance in Tiles. Where the shooter sees nothing of the target, the Hit chance reads "None" and the readout says that the shooter has no shot.

## Volley playback

A Spread read at one instant says nothing of how long it takes to reach it, so the Volley playback shows the time of a shot. "Play Volley", a neutral button that reads "Pause" while it plays, and a Speed select of 0.1×, 0.25×, 0.5×, and 1×, which opens at 0.25×, play one Volley of the Shot type from a lowered weapon, as `getVolleys` gives it: the Spreads of each [Tick](../../mechanics/tactical-combat.md#play), and each Fire at its time.

- **Time bar:** a bar of the Volley's time, in parts for its Raise, its Aim, its Fires, and its [Recover](../../mechanics/tactical-combat.md#shots), each with its length in [Time Units](../../mechanics/tactical-combat.md#play), a line at each Fire, and a mark at the time shown, which a drag along the bar moves. Over the bar stands the time shown, in Time Units and as its [Tick](../../mechanics/tactical-combat.md#play), and under it the Tick of each Fire, counted from the start of the Volley, in Accent text once the playback has reached it.
- **Views:** at each time, the Aim lines, the circles of the Sights view, and the readout show the Spread of that time, and the shooter's figure is drawn as a Tactical combat draws it at that time: raising, aiming, firing with its flash, and recovering. A Fire is heard as a Tactical combat's is.
- **End:** at the end of the Volley the playback stops at its last time, and the views show again the Spread of the first Fire once a control of the shot changes; "Play Volley" then plays the Volley again from its start.

# Charts

The Charts tab measures every Weapon at once, by the controls of the Shot tab and the ground as it stands. Its charts follow [Charts](../visual-design.md#charts), with [Ticks](../../mechanics/tactical-combat.md#play) or Tiles on the horizontal axis in place of [Turns](../../foundation/engine-contract.md#player-actions-and-turns), one [series colour](../visual-design.md#chart-series-colours) per Weapon, and a legend whose entries hide and show a Weapon. While the pointer rests on a chart, the line below it reads each Weapon's value there. Above the charts stand an Aim slider of 0 to 240 Ticks, which opens at the Aim of the Shot type, and a Distance slider of 1 to 50 Tiles, which follows the shooter.

- **Spread against the time of the Aim:** from 0 to 240 Ticks of the Aim, each Weapon's Spread of the shot, with a dot at the Aim of each single-Fire Shot type it offers and a dashed line at the Aim slider.
- **Hit chance against distance:** from 1 to 50 Tiles, each Weapon's Hit chance after the Aim of the Aim slider, with the shooter on the Tiles that lie that far from the target on the line from the target through the shooter's Tile, and a dashed line at the Distance slider. So cover bends the curves, and so does the Second Agent, which stays on its Tile: where the shooter would stand on that Tile, the chart has no value.
- **Shot after shot:** the Spread of the Weapon and Shot type of the Shot tab over 400 Ticks of `getVolleys`, from a lowered weapon, with a dot at each Fire; under it, how many Fires fall in those Ticks, the Spread and Hit chance of the first six, and the hits expected.
- **Hits expected in 400 Ticks:** a table of the Weapons by the six Shot types: the sum of the Hit chances of the shots of every Fire of `getVolleys` in 400 Ticks at the Distance slider, with one decimal, "–" where the Weapon does not offer the Shot type, and the greatest of each Weapon in bold.

# Hit counts

Where a Volley of the Shot type makes more than one shot, i.e. its Fires times the `pellets` of the Weapon handling, the Shot tab shows its Hit counts in a table with one row for each number of hits from 0 to the number of shots. Two pairs of columns give, from `getHitCounts` over the Hit chances of its shots, the [Probability](../../foundation/numbers.md#glossary) that exactly that many hit and that at least that many hit: one pair for the first Volley from a lowered weapon, and one for a Volley that aims again at once after another. Each Probability is a percentage beside a bar.

# Values

The Values tab is an editor of the Shooting values. A table holds one row for each Weapon handling, with a field for each of its properties but `weapon` and `shot_types`, which it shows as text, and `weight`, which no shot reads, and fields below it for the properties of the TacticalCombatParameters that shooting reads: `aim` and `fires` of each Shot type, `burst_interval`, `sight_range`, `reference_attribute`, `attribute_exponent`, `kneeling_aim_factor`, `kneeling_kick_factor`, `unseen_attacker_spread`, `unsteadiness_half_time`, and the `step_time` and `unsteadiness` of each Step type.

- **Edits:** a value entered that its [GDR](../../foundation/core-concepts.md#game-build-and-content) permits stands at once in every Spread, Hit chance, chart, and Fire of the screen, and the field is outlined in Accent while it differs from the Game build's. A value its GDR would not permit changes nothing, and the field shows why.
- **Reset:** a neutral button at the end of each row returns its values to those of the Game build, and "Reset all" returns every value.
- **Copy as GDR text:** a neutral button that copies `weapon_handlings.yaml` and `tactical_combat_parameters.yaml` with the Shooting values in them, each after a line naming its file, so that a value found right becomes content.

The screen opens as it was left, in every later [Session](../../foundation/core-concepts.md#campaign-and-session), by a [Global configuration](../../foundation/configuration.md#global-configuration) setting. Edits of a Weapon or a property that the Game build no longer has are dropped from it.

| Setting | Permitted values | Game build default | Set by |
| --- | --- | --- | --- |
| Shooting simulator options | The edits of the Shooting values, each a value its GDR permits, and what each control of the screen was last set to, but the Seed field | No edit, and each control as it is said to open | Every edit and every change of a control |

# Fire mode

Fire mode lets shots fly, so that what the Hit chances promise is seen against what happens. "Fire ×1", "Fire ×10", and "Fire ×100" are neutral buttons, each of which fires that many Volleys of the Shot type. A checkbox "Aim again", which opens off, makes them follow one another in one [Tactical combat](../../mechanics/tactical-combat.md#combat-map), each aiming at once after the last; while it is off, each Volley is a Tactical combat of its own from a lowered weapon. A Seed field, which opens at a seed the engine chooses, and "New seed", a neutral button, give the seed: the Volleys of one press use the seed followed by "#" and the number of the press, so that a press is fired again by its seed.

- **When it fires:** a Volley fired follows neither an Aim point set by a click, nor Set Spread by hand, nor the Last Step, nor the Target crossing, so its shots would not match the Spread shown. While any of these is set, the three buttons are disabled, with a tooltip that names each one set and how to undo it.
- **Firing:** each Tactical combat starts from the ground, the Shooting values, and the Combatants as they stand, takes Begin, turns the [Tactical AI](../../mechanics/tactical-ai.md#combatants-the-tactical-ai-decides-for) of both sides off, and gives the shooter [Shoot](../../mechanics/tactical-combat.md#play) orders of the Shot type until the Volleys are made. "Fire ×1" plays its Volley on the Map view at the speed 1×, with its shots drawn as the Combat simulator V2 draws them and heard as the [Tactical combat Sounds](../sounds.md#tactical-combat-sounds) say; the others are fired without being drawn or heard.
- **Marks:** each shot fired marks the point where it ended, on the Map view and in the Sights view, in Positive where it hit the target, in Text secondary where a Piece stopped it, and in Danger where it went past or hit the Second Agent. "Clear marks", a neutral button beside the three, removes them, and any change of the ground, the Combatants, or the Shooting values clears them too.
- **Observed:** beside the Hit counts, and for a Volley of one shot beside the Hit chance, the share of the Volleys fired that had each Hit count and at least each, against the share expected from the Hit chances that the [Tactical log](../../mechanics/tactical-combat.md#tactical-log) holds for those very Fires.

# Screenshot

The Shooting simulator as the game draws it:

![Shooting simulator Screenshot](../../../../images/screens/shooting-simulator.png)

_Captured on 2026-12-16 18:25 UTC._
