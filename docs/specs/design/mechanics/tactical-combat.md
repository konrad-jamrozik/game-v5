# Tactical Combat

| Metadata | Value |
| --- | --- |
| Spec ID | TCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What a Tactical combat is and why it goes as it does, from the ground of its Combat map to its end and its result, and what the PieceKind, PieceMaterial, CombatMap, WeaponHandling, Explosive, and TacticalCombatParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Who wins a fight depends on where it is fought. A Tactical combat gives the clash between the two sides a place, a Combat map, where the ground decides whom a Combatant can reach, what they see, and what shields them. So a weaker side that holds the better ground may win.

A Combat map is a grid of square Tiles, and everything that shapes the ground is a Piece, which stands on the Edge between two Tiles, as a Wall does, or on a Tile, as Sandbags do. Everything a Combatant does is a Tactical action that takes time, and the two sides act at the same time or by turns, as the Combat mode says. A shot is a straight line that strays while the weapon is unsettled and hits the first thing in its way, and the Blast of an Explosive harms whom no shot reaches. Neither side sees everything: each knows of its opponents only what its Combatants have come to notice.

Every [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) that is fought is a Tactical combat. The [Tactical AI](tactical-ai.md) commands everybody whom the player does not. Tactical Combat builds on [Attributes](attributes.md), which says how good each Combatant is.

# Glossary

## Combat map

The ground of a Tactical combat and its parts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical combat | An armed clash between the Agents' side and the [Enemies' side](combat.md#condition-and-strength-in-a-fight) on a Combat map, in which where each [Combatant](domain-model.md#combatants) stands decides what they can do and what protects them. | Combat V2; positional Combat |
| Combat map | The ground a Tactical combat is fought on: a rectangle of Tiles, the Pieces that stand on it, and one Starting area for each side. | Battle map; level |
| Tile | One square of a Combat map, 1 metre on a side. | Cell; square, naming a Tile |
| Edge | One side of a Tile: the line between two neighbouring Tiles, or between a Tile and the rim of the Combat map. | Boundary or border, naming an Edge |
| Starting area | The Tiles of a Combat map on which the Combatants of one side stand when a Tactical combat starts. | Spawn area; deployment zone |
| Starting location | The Tiles of a Starting area near one Tile of it, on which the Combatants of a side start together. | Spawn point; start zone |
| Voxel | A cube whose side is one fifteenth of the side of a Tile: the unit in which a height is measured, and of which a Piece and the body of a Combatant are made. | Block; cell, naming a Voxel |
| Voxel column | All the Voxels of one Piece that stand over one another: the part of a Piece that breaks as a whole. | Segment; chunk, naming a Voxel column |

## Pieces

What stands on a Combat map and shapes the ground.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Piece | Something that stands on a Combat map and acts on movement, on sight, or on a shot: an Edge piece or a Tile object. |  |
| Edge piece | A Piece that stands on an Edge and acts on what crosses that Edge. |  |
| Tile object | A Piece that stands on one Tile, or on a rectangle of several, and fills them, so that no Combatant stands there. | Obstacle |
| Wall | An Edge piece of full height that nothing passes and nothing is seen through. |  |
| Wall with window | A Wall with an opening that a Combatant sees and attacks through but cannot pass. | Window, naming the Edge piece |
| Door | An Edge piece that a Combatant passes and that hides what is behind it. |  |
| Doorway | An opening in a line of Walls that is passed and seen through, e.g. where a Door was taken out. |  |
| Half-wall | An Edge piece half as high as a Combatant, which a Combatant sees and attacks over but cannot pass, e.g. a concrete barrier. | Low wall; barrier, naming the Edge piece |
| Sandbags | A low Tile object, a third as high as a Combatant, which a Combatant sees and attacks over. |  |

## Play

How a Tactical combat goes from its start, as its time passes.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Placement | The opening part of a Tactical combat, before its time starts, in which the Combatants of each side are put on Tiles of the Starting area of their side. | Deployment, naming Placement |
| Combat mode | How it is decided what a fight comes to, and so how much of the fight is played out. A Tactical combat plays all of it, in one of two Combat modes that differ in how the two sides share its time: Simultaneous or Turn-based. In every other Combat mode nobody fights, and e.g. a draw decides. | Game mode, naming a Combat mode |
| Simultaneous | The Combat mode of a Tactical combat in which both sides act at the same time. Where others than those of a Tactical combat are named beside it, it is called Tactical – Simultaneous. | Real-time |
| Turn-based | The Combat mode of a Tactical combat in which only one side acts at a time, in the [Phases](combat.md#combat-rounds-and-results) of one [Combat round](combat.md#combat-rounds-and-results) after another. In the same way it is called Tactical – Turn-based. |  |
| Time left | What a Combatant has not yet spent of the time that the last Phase of their side gave them. | Action points; remaining Time Units |
| Time Unit | Ten Ticks: the unit in which a time of a Tactical combat is shown where whole Time Units tell enough; its abbreviation is TU. | Action point; AP |
| Tick | The unit in which the time of a Tactical combat is counted, and its smallest span. | Frame; turn, naming a Tick |
| Tactical action | One thing a Combatant does in a Tactical combat, which takes time, e.g. a Step. |  |
| Tactical order | What a Combatant has set out to do, which they carry out as one Tactical action after another: a Go to, a Shoot, a Strike, a Reload, a Face, or a Use explosive. | Command; task |
| Go to | The Tactical order to reach one Tile. | Move, naming a Tactical order |
| Shoot | The Tactical order to shoot at one Combatant of the other side by one Shot type. | Attack, naming a Tactical order |
| Strike | The Tactical order to hit one Combatant of the other side hand to hand, on a Tile beside the striker. | Melee attack; hit, naming a Tactical order |
| Reload | The Tactical order to fill the Magazine of the weapon again. | Load, naming a Tactical order |
| Face | The Tactical order to take one Facing, to be Kneeling or not, and to have one Lean or none, with the weapon raised. | Overwatch; guard |
| Use explosive | The Tactical order to send one Explosive to one Tile. | Bomb, naming a Tactical order; throw, naming a Tactical order; grenade, naming a Tactical order |
| Tactical input | One thing that whoever plays a Tactical combat does to it from outside, e.g. giving a Combatant a Tactical order. | Player action, naming a Tactical input |
| Tactical log | The list of what happened in one Tactical combat that is worth reading back, each with the time at which it happened. | Combat log, naming a Tactical log |
| Combat setup | Who meets whom, and where, when a Tactical combat begins: a kind of [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), its [Enemies](domain-model.md#combatants), its Combat map, and a team of Agents. It holds no seed, so the same Combat setup can be fought many times and end in different ways. |  |
| Tactical setup seed | One line of text from which a Tactical combat is fought again exactly as the one it was taken from: it holds everything as it was at the start, and every Tactical input with its time. | Combat setup seed, naming a Tactical setup seed |

## Position and sight

Where a Combatant stands, where they go, and what they see.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Facing | The direction a Combatant looks toward: north, north-east, east, south-east, south, south-west, west, or north-west. | Heading; orientation |
| Step | The Tactical action by which a Combatant goes from their Tile to one of the eight Tiles around it: a straight Step to a Tile that shares an Edge with it, or a diagonal Step to a Tile that shares only a corner with it. |  |
| Step type | One of the three ways a Step is made: the Cautious step, the Standard step, or the Sprint step. | Move mode; movement mode |
| Cautious step | The slowest Step type, which a Combatant makes with their weapon raised. | Careful step; slow step |
| Standard step | The Step type of middling speed, which a Combatant makes with their weapon lowered. | Normal step; default step |
| Sprint step | The fastest Step type, which a Combatant makes with their weapon lowered. | Dash; charge |
| Standard pace | How many Tiles a Combatant goes in a Time Unit by Standard steps: the [Stat](attributes.md#glossary) that the pace of every Step type follows. | Movement speed; walking speed |
| Sprint pace | How many Tiles a Combatant goes in a Time Unit by Sprint steps: a Stat that follows their Standard pace. | Running speed; top speed |
| Path | A sequence of Steps of one Step type, each from the Tile that the Step before it reached. | Route |
| Rotation | The Tactical action by which a Combatant takes the Facing 45° to the left or to the right of the one they have. | Turn, naming a Rotation |
| Kneeling | What a Combatant is while they are down on one knee: lower and steadier than otherwise, and unable to make a Step. | Crouched; crouching; prone |
| Lean | What a Combatant has while they bend out past one Edge of their Tile, toward north, east, south, or west, so that they see and shoot past a Piece beside them. | Peek; sidestep, naming a Lean |
| Open Door | A Door that a Combatant has stepped through in the Tactical combat. |  |
| Line of sight | The Tiles a Combatant sees: those in front of the Combatant, i.e. within a wide angle around their Facing, and no farther away than their Sight range, that no Piece hides from them. | LOS; Field of view; view cone; FOV; sight line, naming Line of sight |
| Sight range | How far a Combatant sees: the greatest distance, in Tiles, at which they have a Tile in sight or a Line of fire. | View distance; vision range |
| Tile in sight | A Tile in the Line of sight of a Combatant. | Watched Tile; visible Tile; seen Tile |
| Sight line | What joins two Combatants of opposite sides when at least one of them has the Tile the other stands on in sight. | Line of sight, naming a Sight line |
| Contact | What one side knows of one Combatant of the other: on which Tile they are, how they hold themselves, and what a shot can take from them. | Sighting; last known position |
| Spotted | Of a Combatant: noticed by the other side, so that the Contact which that side has of them shows at every moment what is so. | Detected; revealed; visible, naming a Combatant |

## State of a Combatant

What tells one Combatant from another, and what a fight keeps one from doing for a while.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Spread factor | What the Firing cone of a Combatant is multiplied by for what the fight has done to the Combatant, at least 1. |  |
| Step factor | What the time of the Steps of a Combatant is multiplied by for what the fight has done to the Combatant, at least 1. |  |
| Winded | Of a Combatant: out of breath, so that they make no Sprint step. | Exhausted; tired |
| Ducking | Of a Combatant: with their head down because of the shots that pass near them, so that they neither look over or past their cover nor aim. | Suppressed, naming a Combatant; cowering |
| Lying low | Of a Combatant: Ducking and Kneeling, and so close to the ground that what they kneel behind hides nearly all of them. | Prone; hugging the ground |
| Unnerved | Of a Combatant: not in control of themselves for a while, so that nobody gives them a Tactical order. | Panicked; broken |
| Unconscious | Of a Combatant: Incapacitated by what stunned them, until they come to. | Knocked out; stunned |

## Shots

The weapon a shot is made with, the ways it is made, its parts, and where it goes.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Weapon handling | What a Tactical combat reads of one [Weapon](combat.md#weapon): one WeaponHandling [GDR](../foundation/core-concepts.md#game-build-and-content), which says how long the parts of a shot with the Weapon take, how far its shots stray, which Shot types it offers, and how soon and for how long its Magazine has to be refilled. Of a Weapon without any Shot type, e.g. a knife, it says instead what harm a Blow does. | Tactical weapon |
| Shot type | One of the six ways a Combatant shoots: the Hip shot, the Snap shot, the Aimed shot, the Scoped shot, the Burst, or the Full auto. | Fire mode |
| Hip shot | The Shot type made with the weapon at the hip and with no time spent on its Aim. | Point shot; unaimed shot; hip fire |
| Snap shot | The Shot type with a short Aim and one shot. | Standard shot; quick shot |
| Aimed shot | The Shot type with a long Aim and one shot. | Careful shot |
| Scoped shot | The Shot type with the longest Aim and one shot, made through a sight that narrows the Line of sight. | Sniper shot; sighted shot |
| Burst | The Shot type with a short Aim and a few shots in a row. | Burst fire; salvo |
| Full auto | The Shot type with a short Aim and many shots in a row. | Automatic fire; spray |
| Volley | One Aim of a Shot type and the Fires and the Recover that follow it. | Fire sequence; string of fire |
| Magazine | What a weapon shoots from until it is reloaded, counted in the Fires that it still holds, e.g. the magazine of a rifle, the belt of a machine gun, or the battery of a laser rifle. | Clip; Ammo, naming a Magazine |
| Spare rounds | The rounds that a Combatant has besides those in their Magazine, from which they refill it. One Fire uses one round. | Reserve ammo; Ammo, naming Spare rounds; spare magazine |
| Shot cost | What a Combatant spends of their Time left on one Volley of a Shot type. | Shot price |
| Reaction shot | The Volley with which a Combatant answers what an opponent does in the Phase of that opponent. | Reaction fire; overwatch shot; opportunity fire; interrupt |
| Raise | The Tactical action by which a Combatant brings their weapon up: to the hip for a Hip shot or a Refill, and before their eyes for every other shot and for a Cautious step. | Presentation; mount; aiming down the sights; bracing, naming a Raise; ready position, naming a raised or a lowered weapon |
| Aim | The Tactical action by which a Combatant settles their weapon on the Combatant they are to hit, which narrows the Spread, and which a Fire follows. | Sight picture; sight alignment |
| Handling time | How long a Combatant takes to bring their weapon to bear: the time of each Rotation, each Raise, and each Aim. | Weapon speed; ergonomics |
| Fire | The Tactical action in which a shot is made: the shot leaves the weapon and hits the first thing in its way. | Shot break; discharge |
| Recover | The Tactical action that follows the last Fire of a Shot type, by which a Combatant brings their weapon back from the recoil. | Follow-through; recoil management; recoil recovery |
| Refill | The Tactical action of a Reload, by which a Combatant puts into the Magazine what it lacks, all of it at once or one Fire after another, as the weapon asks. | Magazine change; tactical reload |
| Lower | The Tactical action by which a Combatant brings their weapon down: from before their eyes to the hip for a Hip shot or a Refill, and all the way for a Standard step, a Sprint step, and a Release. | Return to ready |
| Line of fire | What a Combatant has to another Combatant when a straight line from their own weapon reaches the body of the other with nothing in its way. | Clear shot; firing line |
| Aim point | The point a shot is aimed at: the point of what the shooter sees of the body of the Combatant they are to hit at which such a shot of a trained soldier is likeliest to hit. | Point of aim; crosshair |
| Spread | The angle, in degrees, by which a shot with a Weapon may stray to any side of the line from the Weapon to the Aim point when a trained soldier makes it, who is steady. | Dispersion; accuracy, naming a Spread |
| Firing cone | The angle by which a shot may stray in the hands of the Combatant who makes it: the Spread of the Weapon, made narrower or wider by how well they shoot and by the state they are in. | Cone of fire; accuracy, naming a Firing cone |
| Unsteadiness | What a Step leaves a Combatant with: a factor on their Firing cone, which falls back to 1 by itself. | Aim debt; movement penalty |
| Unseen attacker | A Combatant who makes a shot from a Tile that does not lie in front of the Combatant the shot is made at. | Flanker; backstabber |
| Blow | The Tactical action of a Strike, by which a Combatant hits another one beside them, or misses them. | Punch; stab |
| Strike chance | The [Probability](../foundation/numbers.md#glossary) that a Blow hits. | Hit chance, naming that of a Blow |

## Blasts

What bursts on a Combat map, and what it leaves behind.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Explosive | Something a Combatant carries besides their Weapon and sends to one Tile, where it bursts, e.g. a grenade: one Explosive GDR. | Bomb, naming an Explosive; ordnance; munition |
| Release | The Tactical action by which an Explosive leaves a Combatant: it is thrown, launched, or set down. | Throw, naming every Release; toss |
| Throw range | How far a Combatant throws, in Tiles, which makes the range of every Explosive that is thrown longer or shorter. | Throwing distance |
| Throw scatter | The random outcome by which a thrown Explosive comes down on a Tile near the one it was thrown at. | Deviation; miss, naming a Throw scatter |
| Blast | The burst of an Explosive, which breaks the Voxel columns of the Pieces around it and harms the Combatants it reaches. | Explosion; detonation |
| Blast point | The point at which an Explosive bursts. | Impact point; ground zero |
| Burning Tile | A Tile on which flames burn for a time: they harm a Combatant who stands on it, and no Combatant steps onto it from a Tile that does not burn. | Fire, naming flames; burning ground |

# Tiles and Edges

A Combat map measures the ground in Tiles, so that every distance, reach, and line on it is counted the same way. A Tile is 1 metre on a side, the room one standing Combatant takes, so a distance in Tiles is a distance in metres. Each Tile has four Edges, and two neighbouring Tiles share the Edge between them. An Edge holds at most one Edge piece, and a Tile at most one Tile object, which fills it so that no Combatant stands there.

What stands on the ground has a shape, and a shot passes over, under, or through part of it. So the ground is also measured finer and upward, in Voxels: a Tile is 15 Voxels long and 15 wide, and a height is a number of Voxels from the ground, e.g. 27 for a person 1.8 metres tall.

# Pieces

A Piece is what makes one place on a Combat map differ from another. Which kinds of Piece there are is content, so that a new kind, e.g. a crate, adds a [PieceKind](#piecekind) and changes no rule. A kind says apart from one another whether a Combatant passes a Piece, whether the Piece hides what lies behind it, and which Voxels it fills.

Those Voxels are what shields, where the [PieceMaterial](#piecematerial) they are made of stops a shot: e.g., a shot passes under a table, through a window between its sill and its lintel, and through the leaves of a hedge behind which nobody is seen.

A Piece breaks by Voxel columns, so that a [Blast](#blast) breaks part of it and leaves the rest standing. While any of it stands, it bars the way and hides what lies behind it as before, so a gap in a Wall lets a shot through and nothing else.

## What shelters

Cover shields only whoever is next to it: a Piece farther off stops shots too, until the opponent walks up to it. So a Tile shelters a Combatant against another Tile when a Piece that [shelters](#piecekind) stands beside it and between the two, unless that Piece is beside the other Tile as well. No shot depends on this. It is how ground is judged, e.g. by the [Tactical AI](tactical-ai.md).

E.g., a Tile with Sandbags on the Tile east of it shelters a Combatant against a Tile 10 columns farther east, and not against the Tile just beyond the Sandbags, which they are beside too.

# PieceKind

Each kind of Piece is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) PieceKind, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout), with the purpose of a [CombatMap](#combatmap).

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind, e.g. "Half-wall". |
| `stands_on` | `edge` for a kind of Edge piece, or `tiles` for a kind of Tile object. |
| `size` | For a kind of Tile object: how many Tiles it fills from west to east and from north to south while it is not turned, as two whole numbers, e.g. `[5, 2]`. Without it the kind fills one Tile. |
| `movement` | For a kind of Edge piece: `open` where a Combatant passes it, or `blocked`. |
| `sight` | `open` where it hides nothing that lies behind it, or `blocked`. It says nothing about shots: e.g., a window is `open` and stops a shot below its sill. |
| `shelters` | Whether a Piece of the kind counts as cover for a Combatant on a Tile beside it: `true` or `false`. It changes how ground is judged and not what a shot hits. |
| `opens_as` | For a kind of Edge piece, and only for a Door: the identifier of the kind that a Piece of this kind becomes once it is opened, which is a kind of Edge piece without `opens_as`. A kind with it is a Door whatever it is called, e.g. a roller door. The opened Piece keeps its variant where that kind has one with the same `id`. |
| `parts` | The parts that make up its Voxels, at least one. |
| `variants` | The other looks the kind comes in, e.g. a Wall of white plaster. Each has an `id`, a `name`, and `materials`, which names for some PieceMaterials of the `parts` the PieceMaterial that takes its place. A variant changes how a Piece looks and nothing else, so each PieceMaterial has the `stops_shots` of the one whose place it takes. |

The Voxels of a kind are given as parts, each a simple solid of one PieceMaterial, so that the Content designer writes a shape as it is built, e.g. a table as a top and four legs, and so that what is round is known to be round. A place in a part is three numbers `[l, y, w]` in Voxels, which need not be whole, in the frame of the kind:

- **Edge piece:** `l` runs along the Edge, from 0 at its west or north end to 15, `w` across it, from −1 on its north or west side to 1, and `y` up from the ground. So an Edge piece stands astride its Edge, 2 Voxels thick. A part may reach one Voxel past each end, so that Edge pieces that meet at a corner close it.
- **Tile object:** `l` runs from west to east, from 0 to 15 times its width, `w` from north to south, from 0 to 15 times its depth, and `y` up from the ground, while it is not turned. A part may reach out over the Tiles around it, e.g. the crown of a tree, and those Tiles stay free.

| Property of a part | Meaning |
| --- | --- |
| `shape` | `box`, `cylinder`, or `ellipsoid`. |
| `from`, `to` | Two opposite corners of the box that bounds the part, `from` with the lesser number along each of the three. A `box` fills it, and a `cylinder` and an `ellipsoid` are the largest that fit into it. |
| `axis` | For a `cylinder`: `l`, `y`, or `w`, the direction along which it runs. |
| `taper` | For a `box`, or a `cylinder` whose `axis` is `y`: two numbers from 0 to 1, the shares of its length along `l` and along `w` that it keeps at its top. It narrows evenly from its bottom to its top, toward its middle, e.g. `[1, 0]` makes a box a roof whose ridge runs along `l`, and `[0, 0]` a cylinder a cone. |
| `material` | The identifier of the [PieceMaterial](#piecematerial) of which the part is. |

Where parts overlap, a Voxel belongs to the last of them in the list.

# PieceMaterial

What a Voxel is made of says whether it stops a shot, and many kinds are made of the same, so each material is one GDR of Type PieceMaterial, all in one file, with the purpose of a CombatMap. The ground and the roofs of a CombatMap are of PieceMaterials as well.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the material, e.g. "Red brick". |
| `covers` | What is made of it: `piece` for the parts of a PieceKind, `ground` for the ground of a Tile, or `roof` for a roof, and it is used for nothing else. Without it, `piece`. |
| `stops_shots` | Whether a Voxel of it stops a shot: `true`, or `false` for what a shot passes, e.g. glass, leaves, and wire mesh. It is `false` where the PieceMaterial covers `ground` or `roof`. |
| `color` | Its colour, as `#` and six hexadecimal digits. |
| `pattern` | What its surface shows, by the name of one of the patterns in which a surface is drawn, e.g. `brick`, `planks`, or `plain`. |
| `breaks_as` | What it breaks into, which is how its rubble looks and sounds: `masonry`, `wood`, `metal`, `glass`, `foliage`, or `soft`, e.g. for sandbags. |

# Starting areas

Each side needs ground of its own to stand on before the first attack. A Combat map has two Starting areas, one for the [Agents' side](combat.md#condition-and-strength-in-a-fight) and one for the [Enemies' side](combat.md#condition-and-strength-in-a-fight), which share no Tile.

A Starting area may be far larger than a side needs, e.g. 4 Tiles deep along a whole side of the Combat map, and a side starts together. So it starts in one Starting location, which reaches farther for a larger side, so that its Combatants have room to spread out.

A Starting area may also lie in several places, e.g. in the rooms of a building and at its gate. When it has little more room than the side needs, the Starting location is all of it. So the side starts in several groups, and the other side finds the whole building held.

# Valid Combat maps

A Combat map that leaves a side nowhere to stand, or walls part of the ground off, cannot be fought on. A Tile is open when it holds no Tile object. A Combat map is valid when both of these hold:

- **Room to stand:** each Starting area has room for several Combatants, and none of its Tiles holds a Tile object.
- **One ground:** a Combatant can go from every open Tile to every other one.

# CombatMap

Which Combat maps a [Game build](../foundation/core-concepts.md#game-build-and-content) offers is content, so each is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatMap, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout). It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose, since the ground decides how a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) goes, and every one is a valid Combat map. The file draws the Edge pieces and the Starting areas as text, one character for each Edge or Tile, so that the Content designer reads the layout off the file, and it lists the Tile objects, each of which may fill several Tiles and be turned. Rows run from north to south, and the characters of a row from west to east. A Tile is named by its column `x`, counted from 0 at the west, and its row `y`, counted from 0 at the north.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combat map, e.g. "Compound". |
| `width`, `height` | How many Tiles it has from west to east and from north to south. |
| `edge_pieces` | What each character of `north_edges` and `west_edges` stands for in this file: for each character, a letter or a digit, the `kind`, the identifier of a [PieceKind](#piecekind) of Edge piece, and where the Edge piece has one, the `variant`, the `id` of a variant of that kind. |
| `north_edges` | A list of `height` + 1 texts of `width` characters each. Each of the first `height` texts holds the north Edges of one row of Tiles, and the last text the south Edges of the last row. A character is `.` for an Edge with no Edge piece, or a character of `edge_pieces`. |
| `west_edges` | A list of `height` texts of `width` + 1 characters each, with the characters of `north_edges`. Each text holds the west Edges of one row of Tiles, and as its last character the east Edge of the row's last Tile. |
| `starting_areas` | A list of `height` texts of `width` characters each, one character for each Tile of a row: `A` for a Tile of the Starting area of the Agents' side, `E` for one of the Enemies' side, and `.` for any other. |
| `objects` | The Tile objects, in any order, of which no two fill the same Tile. Each has its `kind`, the identifier of a PieceKind of Tile object, and the `x` and the `y` of the Tile at the north-west corner of the Tiles it fills. Where it is turned, it has `turns`, 1, 2, or 3: the quarter turns by which it is turned, clockwise as seen from above, so that a kind of 5 by 2 Tiles fills 2 by 5 after one. Where it has one, it has the `variant`. |
| `ground_materials` | What each character of `ground` stands for in this file: for each character, a letter or a digit, the identifier of a [PieceMaterial](#piecematerial) that covers `ground`. |
| `ground` | A list of `height` texts of `width` characters each, one character for each Tile of a row: a character of `ground_materials` for the PieceMaterial that covers the ground of the Tile, or `.` for bare ground. Without it, every Tile is bare. |
| `roofs` | The roofs, in any order, of which no two cover the same Tile. Each has its `shape`, `flat` or `gable`, the `x` and the `y` of the Tile at its north-west corner, its `width` from west to east and its `depth` from north to south in Tiles, and its `material`, the identifier of a PieceMaterial that covers `roof`. |

The ground and the roofs say how a Combat map looks and nothing else.

E.g., on a Combat map 3 Tiles wide and 2 high, with `edge_pieces` in which `W` stands for a Wall, `D` for a Door, and `H` for a Half-wall, `north_edges` of `WDW`, `...`, and `WWW` with `west_edges` of `W..W` and `W..H` draw one room with a Door in the middle of its north side and a Half-wall as the east side of its southern row. An `objects` entry with the `kind` of Sandbags, an `x` of 2, and a `y` of 1 puts Sandbags into its south-east corner.

# Course of a Tactical combat

A Tactical combat runs by itself: once it has begun, its time passes, each Combatant carries out the Tactical order they have, and nothing waits for a decision but a Phase that is played by hand. Whoever plays it steers it from outside, by Tactical inputs, so that the same rules serve a hand that plays it and a replay. After Placement, a Tactical input gives a Combatant a Tactical order or takes away the one they have, starts or cancels the retreat of the Agents' side, or ends a Phase.

Each Tactical combat passes once through Placement, then the fight, then [its end](#end-of-a-tactical-combat). Whoever plays it sees all of it, while each side of it acts only on [what it knows](#contacts). Whoever starts it may supply a Combat map and numbers of their own in place of the content, so that a value is tried before it becomes content.

## Combatants

Whoever starts a Tactical combat supplies its Combatants. For a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) they are the [Agents](domain-model.md#agency-and-agents) sent there and the [Enemies](domain-model.md#combatants) of the [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), as they are at that moment. A simulator makes its own, so that it needs no [Campaign](../foundation/core-concepts.md#campaign-and-session), and calls them Agents and Enemies too. Each side has at least one, and a Tile holds at most one who is [Able to fight](combat.md#condition-and-strength-in-a-fight). A Combatant has their [Attributes](attributes.md#the-twelve-attributes), a Weapon for which there is a Weapon handling, an Armor, the Explosives they carry, and Spare rounds, and they may come into the fight wounded or exhausted. Whoever starts the fight says how many Spare rounds each Combatant has, or that theirs never run out.

A Combatant may be made invincible, e.g. so that a shot at a target who stays is measured again and again: they are hit like any other, and nothing that happens to them wears them down.

## Wounds

A wound spoils what takes a steady hand: the less of their [Health](attributes.md#glossary) a Combatant has left, the lower the [Attribute levels](attributes.md#glossary) that their [Shooting accuracy](attributes.md#the-twelve-attributes), their Throwing accuracy, and their Melee skill count as. It takes as much from everybody, so that nobody is too good to be worn down.

**Formula:** [Attribute levels that wounds take](../../../derived/formulas.md#health--attribute-levels-that-wounds-take-in-a-tactical-combat).

## Placement

Where a side starts is its first decision, so a Tactical combat starts with Placement rather than with the fight. No time passes in it. The seed first draws where each Combatant stands, so that no two Tactical combats need start alike: the Combatants of a side stand spread out in one Starting location.

Whoever plays may then rearrange the Combatants of both sides within their Starting areas until they begin the fight.

# Time

The time of a Tactical combat is counted in Ticks from the start of the fight. Every duration is a whole number of them, and a Time Unit, which is ten, only makes a time easier to read.

Whoever starts a Tactical combat chooses one of its two Combat modes. The ground, the shots, the Blasts, and what wears on a Combatant are the same in both, and only who acts when differs. A Simultaneous one is a rush, in which nobody stops to think. A Turn-based one gives whoever plays a side, and the [Tactical AI](tactical-ai.md) as well, the time to think of all its Combatants together, against opponents who stay where they are meanwhile.

Every [Mission](missions.md#mission-resolution) is fought in the Simultaneous Combat mode. The Turn-based one can be tried on the simulators, until the Game designer has decided whether the game keeps it.

## Both sides at once

In a Simultaneous Tactical combat time is cut into spans too short for either side to gain by going first. Within such a Tick, too, nobody goes first. Whatever starts in a Tick starts by the state the Tick found, and everything that takes effect in a Tick takes effect together. E.g., two Combatants whose Fires fall in one Tick both make their shot, though each shot leaves the other shooter dead.

## Phases

A Turn-based Tactical combat is divided into Combat rounds, each of an Agents' phase and then an [Enemies' phase](combat.md#combat-rounds-and-results), and each Phase lasts until its side ends it. One Tactical order after another is carried out whole, by the state in which those before it left the fight, so a side also chooses which of its Combatants goes first. E.g., the second of two who shoot at one opponent knows whether the first has brought the opponent down.

Every Combatant has the same time in each Phase, so that none does twice as much as another. What a Combatant does takes as long as in a Simultaneous Tactical combat, so a Combatant of high [Speed](attributes.md#the-twelve-attributes) goes farther, since each of their Steps takes less. They also aim in the same way, except that time passes for the shooter alone: an Aim narrows the Spread just as fast, and a further shot at the same target starts from where the last one left the weapon. Only what a Volley costs differs. It takes its Shot cost, which stands for the Raise, the Aim, and the Recover together, so that how many shots fit into a Phase is set for each Shot type. It is the same for everybody, so [Reflexes](attributes.md#the-twelve-attributes) shorten no Handling time here and count for Reaction shots instead. To raise or lower the weapon takes nothing by itself.

A Combatant keeps their Time left until their side acts again, for Reaction shots alone. The two Phases of a Combat round stand for one span of time, so a Combatant rests once in each, when the Phase of their own side ends.

## Reaction shots

If nobody could answer in the Phase of the other side, whoever acts could walk past every weapon. So after each Tactical action by which a Combatant shows themselves or threatens, e.g. a Step or a Volley, an opponent who sees them may answer with a Reaction shot, at the Shot cost of that Volley. It comes to that only where the opponent is clearly ahead of the Combatant themselves in their Time left and their [Reflexes](attributes.md#the-twelve-attributes) together, and each opponent answers one Tactical action at most once. So those who go first in a Phase pass more safely than those who have spent most of their time, and holding time back is a choice against using it.

One who looks away, is Ducking, is Unnerved, or has an empty Magazine makes none, so a side gets past its opponents by coming from where they do not look, by keeping their heads down, or while they reload. Nobody answers a Reaction shot, nor what one does who is Ducking already.

**Formula:** [Reaction time](../../../derived/formulas.md#reflexes--reaction-time).

## What is shown of a Phase

A side of a hundred Combatants who went one after another would take minutes to watch. So whatever does not depend on each other is shown at the same time, e.g. two Combatants who walk through different rooms, and only what depends on something else waits until that has been shown. What is shown never contradicts the order in which it came about, e.g. an opponent whom the second of two shooters brings down is not seen to fall before the shot of the first, however far the first had to go for it.

# Tactical actions

Everything a Combatant does takes time, so that who is ready first matters. A Combatant Able to fight makes one Tactical action at a time, or waits. A Tactical action lasts a set time and takes effect when that time has passed. Some may be broken off, e.g. an Aim, and the time spent on them is lost, while others, e.g. a Step and a Fire, always run to their end.

The weapon of a Combatant is lowered, at the hip, or raised, and this sets being ready to shoot against everything else. A Hip shot and a Refill need it at the hip, every other shot and a Cautious step need it raised, and the faster Steps and a Release need it lowered. A Raise and a Lower both take time, and less of it where they start or end at the hip. E.g., a Combatant who stands with their weapon raised and has a Doorway in sight needs only the Aim for a shot at a Combatant who steps into the Doorway, while that Combatant needs a Raise and an Aim after a Standard step, and only the Aim after a Cautious step.

**Formulas:** [time to raise a weapon](../../../derived/formulas.md#reflexes--time-to-raise-their-weapon) and [time of a turn](../../../derived/formulas.md#reflexes--time-of-a-turn-by-45).

## Step

How fast a Combatant goes is a choice: one who hurries is across open ground sooner, and one who goes slowly keeps their weapon up and shoots more steadily afterwards. Their [Speed](attributes.md#the-twelve-attributes) sets their Standard pace, and each Step type goes at a share of it. A Door that they open lengthens a Step, and too great a [Load](tactical-strain.md#load) and [the strain of the fight](tactical-strain.md#composure-damage) slow every one.

A Step goes only to a Tile that is free, and a diagonal one only past a corner at which no Piece stands, so that no Combatant cuts the corner of a wall or slips between two Pieces.

**Formulas:** [pace](../../../derived/formulas.md#speed--pace) and [Standard pace](../../../derived/formulas.md#speed--standard-pace).

## Kneeling and Lean

A Combatant makes themselves small, or reaches past what shields them, and both take time and hold them to their Tile: one who is Kneeling or has a Lean starts no Step until they have stood up and leaned back. A Kneeling one shows less of themselves to the other side, settles their weapon faster, and takes up the recoil better. A Lean goes out across one Edge of the Combatant's Tile, where no Piece is in its way, and has them see and shoot past what stands beside them. A Combatant may have both at once.

# Bodies

A shot is stopped by what stands in its way and hits what it reaches, so a Combatant has a body with a shape, and a weapon at one place of it. The body is the Voxels that the figure by which the Combatant is drawn fills, without the weapon itself. So what is seen of a Combatant is what a shot hits, and a shot passes between their legs, past their head, and between their arm and their side as it would.

The body follows from the Facing of the Combatant, from whether they are Kneeling and have a Lean, from their Weapon and how high they hold it, and from their Armor: one with more [effective armor](combat.md#damage-and-armor) wears more, so that they are the easier to hit. Kneeling makes them low enough for Sandbags to hide half of them. Beside a Piece that a Kneeling Combatant would otherwise not see over, e.g. a Half-wall, they kneel up, i.e. they rise just far enough to look over that Piece. One who is Lying low is the lowest of all.

The Weapon voxel is the Voxel from which a Combatant sees their target and from which their shots leave. It stands over the middle of the Combatant's Tile, nearer the ground while they are Kneeling, and with a Lean over the next Tile. A Hip shot leaves from a Weapon voxel of its own, which is as low as the hip and goes less far out with a Lean.

# Line of sight

A Combatant sees what lies in front of them and is not hidden from them. They do not see behind themselves, and looking another way takes one Rotation after another.

Nor does a Combatant see far, so that a fight is joined at the distances at which shots are made and not across a whole Combat map. The sharper their [Perception](attributes.md#the-twelve-attributes), the farther their Sight range reaches, so that a sniper may shoot at those who cannot shoot back.

Whether a Tile is hidden is a question about the ground alone: a Piece hides what lies behind it where its kind says so, and a Combatant hides nothing. Of two Combatants one may have the other in sight without being seen by them, e.g. because the other is turned away.

# Line of fire

Whether a shot can reach a Combatant is a question about bodies and not about Tiles: a shooter who leans past a corner reaches what the Tile they stand on does not see, and a target who kneels behind Sandbags shows half of themselves. A Combatant has a Line of fire when a straight line from their Weapon voxel reaches some part of the body of the other before anything stops it. The Voxels of a Piece stop it where their PieceMaterial does, and so does the body of any other Combatant Able to fight, of either side.

A Line of fire reaches no farther than the Sight range of the Combatant who has it, so that nobody aims at what lies past their sight. It runs one way: e.g., a Combatant who leans past a corner may see the side of a Combatant whose own Weapon voxel sees nothing of the first.

# Contacts

Each side acts on what it knows, and it knows of its opponents only what its Combatants have [noticed or heard](tactical-detection.md). The Combatants of a side tell each other at once what they notice, so a Contact belongs to the whole side, which has at most one of each opponent.

While a Combatant is Spotted, the Contact of them shows at every moment what is so. Once they are Spotted no more, their Contact keeps what it showed last, until the Contact ends or the Combatant is noticed again. What lasts throughout a fight is known with it, e.g. their Weapon.

Whatever a side decides, aims at, or expects of its opponents rests on its Contacts alone, and a Combatant of whom it has none changes nothing in it. The shot itself hits what truly stands in its way.

E.g., a Combatant runs behind a house and is out of sight from their second Step on. The other side goes on with a Contact of them on the first Tile behind the house, where they were seen to go, while the Combatant is already at the far end of it.

# Shots

A shot is how one Combatant harms another, and it is made in parts, so that a Combatant whose weapon is already up shoots long before one who must bring it up first. A Raise brings the weapon up, an Aim settles it on one target, one or more Fires make the shots, and a Recover follows the last of them, before the Combatant does anything else.

A Combatant aims only at a target in front of them of whom their side has a [Contact](#contacts) and to whom they have a [Line of fire](#line-of-fire). They turn with the target while they aim, and an Aim that loses the target is broken off.

## Shot types

A Shot type trades time for a narrower Spread, or one Aim for several shots. They differ in how long the Aim lasts and how many Fires follow it, and the Hip shot also in where it is made from. The Aim is measured by how fast the Weapon settles, so a Shot type takes longer with an unwieldy Weapon than with a handy one. A Weapon handling names the Shot types its Weapon offers.

A Hip shot is the soonest made of all, since the weapon comes up only to the hip and no time goes into an Aim. It pays for that twice. An Aim made before it gains nothing for it, and it leaves lower than every other shot, so that cover which the shooter looks over may stop it. E.g., a Combatant who kneels behind a Half-wall may make a Snap shot, an Aimed shot, or a Burst over it, but no Hip shot, since the Half-wall stands before their hip.

**Formulas:** [time of an Aim](../../../derived/formulas.md#reflexes--time-of-an-aim) and [length of an Aim](../../../derived/formulas.md#shooting-accuracy--n-the-length-of-the-aim).

## Magazine

Nobody shoots without end. Each Fire takes one from the Magazine, a Volley stops with the last one that the Magazine holds, and a Combatant whose Magazine is empty makes no shot before they have refilled it. So Combatants who are to keep an opponent Ducking have to take turns, and whoever reloads where opponents see them pays for it.

A Refill takes as long as a trained soldier needs for it under fire, by the scale of the other Tactical actions. With a rifle that is most of a Phase, so that whoever reloads hardly shoots in the same one. A Refill fills the whole Magazine, except that a shotgun is loaded shell by shell, so that each of its Refills adds one Fire. A Refill that is broken off is not lost: the next one goes on from where it stopped, unless the Combatant has made a Fire in between. So what does not fit into one Phase goes on in the next.

Keeping one's head down keeps nobody from reloading. A Combatant with an empty Magazine who is given a Shoot reloads first.

A Refill takes what it puts into the Magazine out of the Spare rounds. Whoever has none of them left and an empty Magazine makes no shot any more in this fight, and only Strikes and Explosives remain to them. An [Agent](domain-model.md#agency-and-agents) on a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) has [the rounds that the Agency can give them](equipment.md#rounds-for-a-mission). Nobody else ever runs out, since nobody but the [Agency](domain-model.md#agency-and-agents) keeps a stock of rounds. No side knows how full the Magazines of its opponents are, or how many Spare rounds they have left.

## Spread

A weapon that has just come to bear strays far, and one that has rested on its target hardly at all. Nothing but an Aim narrows the Spread, fast at first and then ever more slowly, toward the best of the Weapon. Nothing but a Fire widens it, by the recoil of the Weapon. So a second shot at the same target starts from where the first left the weapon. A shot at another target starts anew.

The Spread belongs to the Weapon and to how it is held, and not to who holds it. In the hands of a Kneeling shooter it settles faster, and the recoil widens it less. Where the target crosses the view of the shooter, the Aim follows them and narrows it more slowly.

**Formula:** [Spread after an Aim](../../../derived/formulas.md#shooting-accuracy--s-the-spread-of-their-weapon-after-an-aim).

## Firing cone

How far a shot strays is the Firing cone in the Tick of its Fire. It is a multiple of the Spread, so that a good shooter gains by every Shot type and with every Weapon, and nobody is so good that they need not aim:

| What | The Firing cone |
| --- | --- |
| A higher [Shooting accuracy](attributes.md#the-twelve-attributes) of the shooter | Narrower |
| A Step that the shooter has just made | Wider, by its [Unsteadiness](#unsteadiness) |
| [The strain of the fight](tactical-strain.md#composure-damage) on the shooter | Wider, by their Spread factor |
| The shooter is an Unseen attacker | Narrower |
| The target is not Spotted | Wider |

To shoot straight and to shoot soon are two things. Shooting accuracy makes no shot sooner, and [Reflexes](attributes.md#the-twelve-attributes), which shorten the Handling time, make none straighter.

**Formula:** [Firing cone](../../../derived/formulas.md#shooting-accuracy--firing-cone).

## Unsteadiness

A Combatant who has just run shoots worse, and they steady by themselves, so that none has to aim at nothing in order to shoot well later. A Step leaves an Unsteadiness, the greater the faster its Step type, and it fades at the same pace whatever the Combatant does meanwhile.

**Formula:** [Unsteadiness](../../../derived/formulas.md#shooting-accuracy--u-the-unsteadiness-that-a-step-leaves).

## What a shot hits

A shot is a straight line, and it hits the first thing in its way, whoever that is: a Piece, the ground, or the body of any Combatant Able to fight, of either side. Where the Spread is wide, the Aim point lies where most of the body is, e.g. at the chest, rather than at the middle of a figure seen with its arms and legs apart. It is the same whoever shoots, so that a better shooter hits more often because their shots stray less and for no other reason. By chance a shot strays from the line to the Aim point, to any side and at most by the Firing cone, and more often a little than far.

The [Hit chance](combat.md#combat-rounds-and-results) of a shot is the [Probability](../foundation/numbers.md#glossary) that it hits its target. Nothing is rolled against it: it follows from the Aim point, the Firing cone, and what stands in the way, and it tells whoever plays, and the [Tactical AI](tactical-ai.md), what a shot is worth.

A Weapon may throw several shots with each Fire, e.g. a shotgun. Each of them strays by itself and they share the damage of the Weapon, so that near its target most of them hit and far from it few do. Neither an Aim nor a good shooter brings them closer together than the Weapon throws them.

E.g., a shot at a target who kneels behind Sandbags is aimed at the half that shows over them. One that strays low ends in the Sandbags. One that strays high or wide flies on, and hits a Combatant who stands behind the target in its way.

## Effects of a shot

A hit takes [armor first and Health only once the armor is gone](combat.md#damage). A shot also does [Composure damage](tactical-strain.md#composure-damage) to the opponents it passes or hits.

**Formulas:** [damage of a hit](../../../derived/formulas.md#damage--damage-of-a-hit) and [Composure damage of a shot](../../../derived/formulas.md#composure--composure-damage-of-a-shot-of-an-opponent).

## Combatants out of the fight

A Combatant can be out of a fight that they live through. They are [Incapacitated](combat.md#condition-and-strength-in-a-fight) when their wounds leave them too small a share of their [Health](attributes.md#glossary), when they [drop from exhaustion](tactical-strain.md#exhaustion-of-a-fight), or while they are Unconscious, which is the only one of the three that they recover from before the Tactical combat ends.

A Combatant who is dead or Incapacitated drops their Tactical order and what they were doing, and they are neither a target nor in the way of a shot. They hold their Tile no longer, so that no fallen Combatant closes a Doorway.

**Formula:** [who is Able to fight](../../../derived/formulas.md#able-to-fight).

# Strikes

Beside an opponent a weapon is as good as a club, and who fights better hand to hand wins. A Strike reaches an opponent on a Tile to which the striker could step, and it is made by a Blow. The Strike chance rises with the [Melee skill](attributes.md#the-twelve-attributes) of the striker and falls with that of the target, and only the difference between the two counts. A target who does not face the striker is hit for certain, since nobody wards off what they do not see coming.

A Blow does the same harm with every Weapon that is made for shooting. A Weapon without any Shot type, e.g. a knife, is made for Blows, so that its Blows do harm of their own. Every Blow also [stuns](tactical-strain.md#stun) its target.

**Formulas:** [Strike chance](../../../derived/formulas.md#melee-skill--strike-chance), [damage of a Blow](../../../derived/formulas.md#melee-skill--damage-of-a-blow-that-hits), and [Stun of a Blow](../../../derived/formulas.md#melee-skill--stun-of-a-blow-that-hits).

# Blasts

A shot reaches only what a straight line reaches, and it leaves the ground as it was. An Explosive does neither: it harms a Combatant behind what shields them, and it takes that shield away. A Combatant sends an Explosive to a Tile by a Release, and the Explosive bursts there in a Blast. Where a thrown Explosive comes down is the only random outcome of it all.

## Release

How an Explosive gets to where it bursts is its `delivery`, and each of the three asks something else of the ground:

| `delivery` | How it gets there |
| --- | --- |
| `thrown` | In an arc high over every Piece, so the Tile need not be in sight of the Combatant, e.g. it is thrown over a Wall into the yard beyond it. The [Strength](attributes.md#the-twelve-attributes) of the Combatant sets their Throw range. |
| `launched` | Straight from the weapon, so it bursts at the first thing in its way, a Piece or the body of another Combatant, and otherwise on the ground of the Tile. It goes as far whoever sends it. |
| `set` | Not at all: it bursts on the Tile on which the Combatant stood. |

Nobody throws exactly, so a thrown Explosive has a Throw scatter: the farther it is thrown, the farther off it may come down, and the higher the [Throwing accuracy](attributes.md#the-twelve-attributes) of the Combatant, the nearer it stays.

Once released, an Explosive is under way: it flies, its fuse burns, and nothing moves it, stops it, or sets it off sooner, whatever becomes of the Combatant who sent it. In a Phase a Combatant makes at most one Release, and the Explosive bursts before anybody does anything else, so that nobody runs away from it.

**Formulas:** [Throw range](../../../derived/formulas.md#strength--throw-range), [how far they throw an Explosive](../../../derived/formulas.md#strength--how-far-they-throw-an-explosive), and [how far a throw strays](../../../derived/formulas.md#throwing-accuracy--throw-scatter).

## Blast

A Blast acts on everything near its Blast point, and near is measured along the ground, so a Blast breaks a Wall from the ground to its top. First it breaks the Voxel columns around it, and a Piece of which most are broken falls. Then it harms each Combatant Able to fight near enough, of either side, the more the nearer they are and the more of their body the Blast reaches past the Pieces that still stand. So a Wall that a Blast brings down shields nobody from it, while a Half-wall that stands takes much of the harm away.

Some Explosives [stun](tactical-strain.md#stun) as well, and the Blast of some leaves Burning Tiles.

**Formulas:** [damage of an Explosive](../../../derived/formulas.md#damage--damage-of-an-explosive), [Stun of an Explosive](../../../derived/formulas.md#damage--stun-of-an-explosive), and [Composure damage of an explosion](../../../derived/formulas.md#composure--composure-damage-of-an-explosion).

## Burning Tiles

Flames close ground for a time, which neither a shot nor a Blast does. They spread from the Blast point over the Tiles around it, and stop where a wall would stop them. A Combatant on a Burning Tile is harmed again and again until they leave. They get out through the flames, while none walks into them, since a Step goes to a Burning Tile only from a Burning Tile. In a Turn-based Tactical combat flames burn for whole Phases, so that each side finds the same ground closed for as long, e.g. with 2 Combat rounds those of an Agents' phase burn through that Phase, the Enemies' phase after it, and one more of each. A Door that stands closed beside flames burns through.

# Tactical orders

A Combatant is told what to achieve and not each thing to do: a Tactical order names an end, and the Combatant makes the Tactical actions that lead there, one after another. E.g., a Combatant given a Shoot turns toward the target and raises their weapon first where they need to, and one given a Go to looks for the fastest Path anew before each Step.

A Combatant has at most one Tactical order, and one who has none waits. A new one takes the place of the one they have. A Tactical order ends when it is carried out, and also when it can be carried out no more, e.g. a Shoot whose target goes behind a Wall.

# Held back

A fight can keep a Combatant from what they would otherwise do, for a while and in four ways, by [what they have gone through](tactical-strain.md):

- **Winded:** they make Standard steps where they were to make Sprint steps.
- **Ducking:** they keep as low as they can behind their cover and do not aim, though they still go where they are told to and reload. Their Shoot or Face goes on once they are Ducking no more. While they are Lying low hardly a shot over their cover hits them, so whoever wants to hit them has to come round. The Combatant looks up now and then, so their opponents still see them and aim at them as at any other who is Kneeling. In a Turn-based Tactical combat they pay with their time instead: the moment the fire of their opponents has them Ducking, in whichever Phase that is, the Combatant gets down where they are and loses their Time left, so that they neither go on nor make a Reaction shot. In the next Phase of their side they have only a part of their time, all of which they use as they like, and they go on Ducking until they do something else with it than reload.
- **Unnerved:** they drop their Tactical order and take none. What they do instead is their own.
- **Unconscious:** they are [out of the fight](#combatants-out-of-the-fight) until they come to on the Tile on which they lie, Kneeling, with their weapon lowered and no Tactical order.

# End of a Tactical combat

A Tactical combat ends the moment one side can no longer fight, when the Agents have left the ground, or when it has gone on too long. Its [Combat outcome](combat.md#combat-rounds-and-results), which is final, is one of three:

- **Won:** no [Enemy](domain-model.md#combatants) is Able to fight.
- **Wiped:** no [Agent](domain-model.md#agency-and-agents) is Able to fight.
- **Retreated:** the Agents' side is retreating and all its Combatants Able to fight are back in its Starting area, so the Agents retreat from where they came in. It is also the Combat outcome of a Tactical combat that has run out of time.

# Result of a Tactical combat

What a Tactical combat came to is told apart from how it went, so that a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is settled by it without anybody watching. The result holds the Combat outcome and how long the fight took. Of each Combatant it holds how much of their Health and their armor, which of their Explosives, and how many of their rounds they have left, how worn down they are, whether they are Able to fight, Incapacitated, or dead, and how much harm they did and took. Of one who is dead it also tells who killed them: an opponent, one of their own side, or nobody where flames did it.

The Health they have lost and their [exhaustion](agents-spec.md#condition-of-a-combatant) stay with those who live. Whatever else [wore on them](tactical-strain.md) ends with the fight, so that everybody starts the next one afresh.

# Tactical log

What happened is kept with the Tactical combat, so that it is read back and played again. The Tactical log holds what is worth reading back, and its seed, a short text like a [Campaign seed](../foundation/determinism-and-randomness.md#campaign-seed), decides every random outcome: the same start, the same seed, and the same Tactical inputs at the same times give the same Tactical combat, to the Tick.

So a Tactical combat that somebody has seen can be handed on as one line of text, its Tactical setup seed. A Tactical combat is steered while it goes on, so the text also tells who did what and when. It stays short enough for a link in the largest fight too. Another [Game build](../foundation/core-concepts.md#game-build-and-content) may have other rules and make another fight of it, so the text names the Game build it was made in. Where it was tried with other values than those of the game, the text holds these as well.

# WeaponHandling

How a Weapon handles in a Tactical combat is content of its own, apart from the damage and the price that the [Weapon](combat.md#weapon) itself has, so that either is tuned without the other. Each Weapon handling is one GDR of Type WeaponHandling, in `weapon_handlings.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Every time is in Ticks, and those of the Handling time are what a trained soldier takes, i.e. a Combatant whose [Level factor](attributes.md#glossary) is 1.

A Weapon handling with `shot_types` has every property below that is not optional. One without them is that of a Weapon made for Blows alone, and it has only `weapon`, `raise`, `lower`, `weight`, and, where its Blows do harm of their own, `blow_damage`.

| Property | Meaning |
| --- | --- |
| `weapon` | A reference to the [Weapon](combat.md#weapon) it describes. No two Weapon handlings name the same one. |
| `raise` | How long a Raise of the Weapon lasts. |
| `lower` | How long a Lower of the Weapon lasts. |
| `recover` | How long a Recover with the Weapon lasts, after the last Fire of each Volley. |
| `start_spread` | The Spread, in degrees, from which an Aim starts while the Weapon is not yet settled on the target. Raise it, and shots made in haste stray farther. |
| `best_spread` | The Spread, in degrees, below which no Aim brings the Weapon: at most `start_spread`. Raise it, and even careful shots stray. |
| `aim_half_time` | How long an Aim takes to halve the part of the Spread above `best_spread`. Raise it, and the Weapon settles more slowly, and the Aim of every Shot type but the Hip shot lasts longer. |
| `kick` | By how many degrees a Fire widens the Spread. Raise it, and the later shots of a Burst or a Full auto stray farther. |
| `tracking` | How well the Weapon follows a target who crosses the view: how fast, in degrees for each Time Unit, the target crosses when an Aim narrows the Spread at half its pace. Raise it, and the Weapon follows faster targets. |
| `range` | The distance, in Tiles, within which the [Tactical AI](tactical-ai.md) brings the Weapon to bear. It limits no shot. |
| `shot_types` | The Shot types the Weapon offers: a list of at least one of `hip_shot`, `snap_shot`, `aimed_shot`, `scoped_shot`, `burst`, and `full_auto`. Without it, the Weapon offers none. |
| `shot_costs` | Optional: the Shot cost of a Volley of each of the `shot_types`, in their order. Raise one, and fewer such Volleys fit into a Phase. Without it, a Volley costs what its Aim, its Fires, and its Recover last. |
| `magazine` | How many Fires a full Magazine of the Weapon holds. Lower it, and whoever shoots a lot reloads more often. |
| `refill_time` | How long a Refill of the Weapon lasts. Raise it, and nobody shoots for longer when a Magazine is empty. |
| `refill_fires` | Optional: how many Fires one Refill adds to the Magazine, for a Weapon that is loaded piece by piece. Without it, a Refill fills the whole Magazine. |
| `weight` | What the Weapon weighs with what goes with it, in kilograms. |
| `blow_damage` | Optional: what a Blow with the Weapon does in place of the `blow_damage` of [TacticalCombatParameters](#tacticalcombatparameters). |
| `pellets` | Optional: how many shots one Fire of the Weapon makes, which share its damage, at least 2. Without it, a Fire makes one. |
| `pellet_spread` | Present exactly when `pellets` is: the least Firing cone, in degrees, of each of those shots, however long the Aim and whoever shoots. |

# Explosive

Which Explosives a Game build has, and how far each reaches, is content, so that one is tuned or added without a change of rule. Each Explosive is one GDR of Type Explosive, in `explosives.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Every time is in Ticks.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Explosive, e.g. "Frag grenade". |
| `delivery` | How it gets to its Blast point: `thrown`, `launched`, or `set`. |
| `range` | Present exactly when `delivery` is not `set`: the greatest distance, in Tiles, at which it is sent to a Tile. For a `thrown` one it is that of a trained soldier, and it is as much longer or shorter for another Combatant as their Throw range is. |
| `release_time` | How long its Release lasts. |
| `flight_time` | Present exactly when `delivery` is not `set`: how long it flies for each Tile of its way. |
| `fuse` | The time from the end of its flight to its Blast. |
| `breach_radius` | The distance, in Tiles, within which its Blast breaks Voxel columns. |
| `blast_radius` | The distance, in Tiles, within which its Blast harms Combatants. The harm falls evenly to nothing at that distance. |
| `damage` | The damage of its Blast, before any armor, to a Combatant at the Blast point whose whole body it reaches. |
| `stun` | Optional: how much its Blast [stuns](tactical-strain.md#stun) a Combatant at the Blast point whose whole body it reaches, whatever their armor. |
| `weight` | What it weighs, in kilograms. |
| `price` | Optional: the money one of it costs. Only an Explosive with a `price` can be bought, sold, and [kept in store](equipment.md#storage). |
| `unlocked_by` | Optional, only with a `price`: as for a [Weapon](combat.md#weapon). |
| `burn_radius` | Optional: the distance, in Tiles, within which its Blast leaves flames. |
| `burn_time` | Present exactly when `burn_radius` is: how long those Tiles burn in a Simultaneous Tactical combat. |
| `blast` | How its flight and its Blast look and sound to whoever watches the Tactical combat, and nothing else: `frag`, `incendiary`, `rocket`, `charge`, or `flash`. |
| `combat_rating` | The [Combat rating](combat.md#condition-and-strength-in-a-fight) of one such Explosive, measured like that of a [Weapon](combat.md#weapon). |

# TacticalCombatParameters

What an [Attribute level](attributes.md#glossary) comes to, how long a Tactical action lasts, what widens and narrows a Spread and a Firing cone whatever the Weapon, and what flames do is content, so that the pace of a Tactical combat is tuned without a change of rule. One GDR of Type TacticalCombatParameters, in `tactical_combat_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Every time is in Ticks.

| Property | Meaning |
| --- | --- |
| `exact_level` | The Attribute level of a trained soldier, whose [Level factor](attributes.md#glossary) is 1, so that every Spread, Throw scatter, and Handling time of the content holds for them as it is. |
| `low_level_penalty` | What each Attribute level below `exact_level` adds to the Level factor. Raise it, and beginners are slower and their shots stray farther. |
| `health_per_level` | The [Health](attributes.md#glossary) that each Attribute level of Toughness brings. |
| `wound_levels` | How many Attribute levels the loss of all their Health would take off the Shooting accuracy, the Throwing accuracy, and the Melee skill of a Combatant. Each wound takes a part of that. |
| `standard_pace` | The Standard pace of a Combatant whose Speed is 0. |
| `standard_pace_per_level` | What each Attribute level of Speed adds to it. |
| `throw_range` | The Throw range of a Combatant whose Strength is 0. |
| `throw_range_per_level` | What each Attribute level of Strength adds to it. |
| `strike_growth` | How many times as good at a Blow, and at warding one off, each Attribute level of Melee skill makes a Combatant: at least 1. Raise it, and the better of two hits more often. |
| `sight_range` | The Sight range, in Tiles, of a Combatant whose Perception is 0. |
| `sight_range_per_level` | What each Attribute level of Perception adds to it. |
| `cautious_step` | How fast a Combatant goes by Cautious steps and how much one unsteadies. |
| `standard_step` | The same of a Standard step, by which a Combatant goes at least as fast. |
| `sprint_step` | The same of a Sprint step, by which a Combatant goes at least as fast as by a Standard step. |
| `door_opening_time` | What opening a Door adds to the time of the Step. |
| `rotation_time` | How long a Rotation lasts, i.e. turning by 45°. |
| `kneel_time` | How long a Combatant takes to come to be Kneeling. |
| `stand_up_time` | How long a Kneeling Combatant takes to stand up. |
| `lean_time` | How long a Combatant takes to lean out, and to lean back. |
| `hip_raise_share` | The share of a whole Raise that brings a lowered weapon to the hip, from 0 to 1. Raise it, and a Hip shot comes later from a lowered weapon and sooner from a raised one. |
| `hip_shot` | How long the Hip shot is aimed and how many shots it makes. |
| `snap_shot` | The same of the Snap shot. |
| `aimed_shot` | The same of the Aimed shot. |
| `scoped_shot` | The same of the Scoped shot. |
| `burst` | The same of the Burst. |
| `full_auto` | The same of the Full auto. |
| `burst_interval` | The time between two Fires of one Volley. Raise it, and a Burst and a Full auto last longer. |
| `scoped_sight_angle` | How far, in degrees to either side of the direction to their target, a shooter sees during the Aim of a Scoped shot, which is no farther than they see otherwise. |
| `incapacitated_health_share` | The share of their Health down to which wounds leave a Combatant Incapacitated. At 0 wounds only kill. |
| `kneeling_aim_factor` | How many times as fast the Aim of a Kneeling shooter narrows the Spread, at least 1. |
| `kneeling_kick_factor` | The share of the `kick` of their Weapon that widens the Spread of a Kneeling shooter, from 0 to 1. |
| `unseen_attacker_spread` | What the Firing cone of the shot of an Unseen attacker is multiplied by, at most 1. Lower it, and a shot from behind hits more often. |
| `unspotted_spread` | What the Firing cone of a shot at a target who is not Spotted is multiplied by, at least 1. |
| `unsteadiness_half_time` | The time in which half of what a Step left of Unsteadiness fades. Raise it, and a Combatant who has just run takes longer to steady. |
| `blow_time` | How long a Blow lasts. |
| `blow_damage` | What stands for the [effective weapon damage](combat.md#damage-and-armor) of the striker in a Blow that hits, with every Weapon whose Weapon handling gives no `blow_damage` of its own. |
| `throw_scatter` | How far at the most, in Tiles for each Tile of the distance thrown, an Explosive that a trained soldier throws comes down from where it is thrown. |
| `burn_interval` | The time from one burn of a Combatant on a Burning Tile to the next. Raise it, and flames do less harm. |
| `burn_damage` | The damage of one burn, before any armor. |
| `door_burn_time` | How long a Tile burns before a closed Door on one of its Edges burns through. |
| `phase_time` | How much time each Combatant has in a Phase. Raise it, and everybody goes farther and shoots more often before the other side acts. |
| `burn_rounds` | For how many [Combat rounds](combat.md#combat-rounds-and-results) flames burn in a Turn-based Tactical combat, with the Phase in which they start as the first Phase of them. |
| `ducking_time_share` | The share of `phase_time` that a Combatant who was Ducking has in the next Phase of their side, from 0 to 1. Lower it, and covering fire takes more from whoever it is aimed at. |
| `reaction_lead` | How many times the Time left of the Combatant who acts an opponent must have to answer them with a Reaction shot, each weighed by their Reflexes: at least 1. Raise it, and whoever acts gets further before anybody answers. |
| `time_limit` | The time at which a Tactical combat ends whatever its state. Each Phase counts for its `phase_time`. |

Each of `cautious_step`, `standard_step`, and `sprint_step` has these properties:

| Property       | Meaning                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------ |
| `pace`         | How fast a Combatant goes by Steps of the Step type, as a multiple of their Standard pace. |
| `unsteadiness` | The Unsteadiness that a Step of the Step type leaves. At 1 it leaves none.                 |

Each of `hip_shot`, `snap_shot`, `aimed_shot`, `scoped_shot`, `burst`, and `full_auto` has these properties:

| Property | Meaning |
| --- | --- |
| `aim` | How long the Aim of the Shot type lasts, as a multiple of the `aim_half_time` of the Weapon handling. At 0 the weapon is fired at once. |
| `fires` | How many Fires follow that Aim. |

# TODOs

- TODO (later): A Combatant who lies prone.
- TODO (later): A shot that goes through a Piece or a body, and a Voxel column that a shot breaks, e.g. the shot of a rail gun.
- TODO (later): The look of a kind of Piece as a 3D model that the Game designer imports from Tripo as a glTF file, drawn over its Voxels.
