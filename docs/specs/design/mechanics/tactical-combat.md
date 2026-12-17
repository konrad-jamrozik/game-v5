# Tactical Combat

| Metadata | Value |
| --- | --- |
| Spec ID | TCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Tactical combat: the Combat map it is fought on, with its Tiles, Edges, Pieces, and Starting areas; Placement; its time in Ticks and Time Units; the Tactical actions that take time, the Tactical orders that string them together, and the Tactical inputs that steer it; Voxels, the body of a Combatant, Kneeling, and the Lean; Line of sight, i.e. what a Combatant has in sight; Line of fire; what a side knows of its opponents, i.e. its Contacts; what an Attribute of a Combatant counts for; the parts of a shot, the Shot types, the Spread, Unsteadiness, the Aim point, what a shot hits, its Hit chance, and what it does; the Strike; Explosives, the Release, the Throw scatter, the Blast, the Voxel columns it breaks, the harm it does, and Burning Tiles; what being Winded, Ducking, Unnerved, or Unconscious keeps a Combatant from; when one is Incapacitated; how a Tactical combat ends; the Tactical log; and the PieceKind GDRs, the PieceMaterial GDRs, the CombatMap GDRs, the WeaponHandling GDRs, the Explosive GDRs, and the TacticalCombatParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Combat](domain-model.md#combat), where a Combatant stands means nothing: every Combatant can attack every opponent. A Tactical combat gives the clash a place, a Combat map, where the ground decides whom a Combatant can reach, what it sees, and what shields it.

A Combat map is a grid of square Tiles, and everything that shapes the ground is a Piece, which stands on the Edge between two Tiles, as a Wall does, or on a Tile, as Sandbags do. On it both sides act at the same time. Everything a Combatant does is a Tactical action that takes time, so that whoever is ready first shoots first. A shot is a straight line that strays while the weapon is unsettled and hits the first thing in its way, and the Blast of an Explosive harms whom no shot reaches. Neither side sees everything: each knows of its opponents only what its Combatants have come to notice.

Tactical combat stands beside Combat, and decides no [Mission](domain-model.md#leads-investigations-mission-sites-and-missions). A hit means the same in both, but its Combatants are its own, each with twelve [Attributes](attributes.md) in place of one skill. It is being built in a tool of the Game designer.

# Glossary

## Combat map

The ground of a Tactical combat and its parts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical combat | An armed clash between the Agents' side and the [Enemies' side](combat.md#combatant-condition-in-a-combat) on a Combat map, in which where each [Combatant](domain-model.md#combat) stands decides what it can do and what protects it. | Combat V2; positional Combat |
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
| Time Unit | Ten Ticks: the unit in which a time of a Tactical combat is shown where whole Time Units tell enough; its abbreviation is TU. | Action point; AP |
| Tick | The unit in which the time of a Tactical combat is counted, and its smallest span. | Frame; turn, naming a Tick |
| Tactical action | One thing a Combatant does in a Tactical combat, which takes time, e.g. a Step. |  |
| Tactical order | What a Combatant has set out to do, which it carries out as one Tactical action after another: a Go to, a Shoot, a Strike, a Face, or a Use explosive. | Command; task |
| Go to | The Tactical order to reach one Tile. | Move, naming a Tactical order |
| Shoot | The Tactical order to shoot at one Combatant of the other side by one Shot type. | Attack, naming a Tactical order |
| Strike | The Tactical order to hit one Combatant of the other side hand to hand, on a Tile beside the striker. | Melee attack; hit, naming a Tactical order |
| Face | The Tactical order to take one Facing, to be Kneeling or not, and to have one Lean or none, with the weapon raised. | Overwatch; guard |
| Use explosive | The Tactical order to send one Explosive to one Tile. | Bomb, naming a Tactical order; throw, naming a Tactical order; grenade, naming a Tactical order |
| Tactical input | One thing that whoever plays a Tactical combat does to it from outside, e.g. giving a Combatant a Tactical order. | Player action, naming a Tactical input |
| Tactical log | The list of what happened in one Tactical combat that is worth reading back, each with the time at which it happened. | Combat log, naming a Tactical log |

## Position and sight

Where a Combatant stands, where it goes, and what it sees.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Facing | The direction a Combatant looks toward: north, north-east, east, south-east, south, south-west, west, or north-west. | Heading; orientation |
| Step | The Tactical action by which a Combatant goes from its Tile to one of the eight Tiles around it: a straight Step to a Tile that shares an Edge with it, or a diagonal Step to a Tile that shares only a corner with it. |  |
| Step type | One of the three ways a Step is made: the Cautious step, the Standard step, or the Sprint step. | Move mode; movement mode |
| Cautious step | The slowest Step type, which a Combatant makes with its weapon raised. | Careful step; slow step |
| Standard step | The Step type of middling speed, which a Combatant makes with its weapon lowered. | Normal step; default step |
| Sprint step | The fastest Step type, which a Combatant makes with its weapon lowered. | Dash; charge |
| Path | A sequence of Steps of one Step type, each from the Tile that the Step before it reached. | Route |
| Rotation | The Tactical action by which a Combatant takes the Facing 45° to the left or to the right of the one it has. | Turn, naming a Rotation |
| Kneeling | What a Combatant is while it is down on one knee: lower and steadier than otherwise, and unable to make a Step. | Crouched; crouching; prone |
| Lean | What a Combatant has while it bends out past one Edge of its Tile, toward north, east, south, or west, so that it sees and shoots past a Piece beside it. | Peek; sidestep, naming a Lean |
| Open Door | A Door that a Combatant has stepped through in the Tactical combat. |  |
| Line of sight | The Tiles a Combatant sees: those in front of it, at most 60° to either side of its Facing and no farther away than its Sight range, that no Piece hides from it. | LOS; Field of view; view cone; FOV; sight line, naming Line of sight |
| Sight range | How far a Combatant sees: the greatest distance, in Tiles, at which it has a Tile in sight or a Line of fire. | View distance; vision range |
| Tile in sight | A Tile in the Line of sight of a Combatant. | Watched Tile; visible Tile; seen Tile |
| Sight line | What joins two Combatants of opposite sides when at least one of them has the Tile the other stands on in sight. | Line of sight, naming a Sight line |
| Contact | What one side knows of one Combatant of the other: on which Tile it is, how it holds itself, and what a shot can take from it. | Sighting; last known position |
| Spotted | Of a Combatant: noticed by the other side, so that the Contact which that side has of it shows at every moment what is so. | Detected; revealed; visible, naming a Combatant |

## State of a Combatant

What tells one Combatant from another, and what a fight keeps one from doing for a while.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Attribute factor | What one [Attribute](attributes.md#glossary) of a Combatant counts for in a Tactical combat: 1 for an Attribute of `reference_attribute`, and the more the higher the Attribute. | Skill factor; Attribute modifier |
| Spread factor | What the Spread of the shots of a Combatant is multiplied by for what the fight has done to it, at least 1. |  |
| Step factor | What the time of the Steps of a Combatant is multiplied by for what the fight has done to it, at least 1. |  |
| Winded | Of a Combatant: out of breath, so that it makes no Sprint step. | Exhausted; tired |
| Ducking | Of a Combatant: with its head down because of the shots that pass near it, so that it neither looks over or past its cover nor aims. | Suppressed, naming a Combatant; cowering |
| Unnerved | Of a Combatant: not in control of itself for a while, so that nobody gives it a Tactical order. | Panicked; broken |
| Unconscious | Of a Combatant: Incapacitated by what stunned it, until it comes to. | Knocked out; stunned |

## Shots

The weapon a shot is made with, the ways it is made, its parts, and where it goes.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Weapon handling | What a Tactical combat reads of one [Weapon](domain-model.md#combat): one WeaponHandling [GDR](../foundation/core-concepts.md#game-build-and-content), which says how long the parts of a shot with the Weapon take, how far its shots stray, and which Shot types it offers. | Tactical weapon |
| Shot type | One of the six ways a Combatant shoots: the Hip shot, the Snap shot, the Aimed shot, the Scoped shot, the Burst, or the Full auto. | Fire mode |
| Hip shot | The Shot type with no time spent on its Aim: the weapon is fired as it comes to bear. | Point shot; unaimed shot |
| Snap shot | The Shot type with a short Aim and one shot. | Standard shot; quick shot |
| Aimed shot | The Shot type with a long Aim and one shot. | Careful shot |
| Scoped shot | The Shot type with the longest Aim and one shot, made through a sight that narrows the Line of sight. | Sniper shot; sighted shot |
| Burst | The Shot type with a short Aim and a few shots in a row. | Burst fire; salvo |
| Full auto | The Shot type with a short Aim and many shots in a row. | Automatic fire; spray |
| Volley | One Aim of a Shot type and the Fires and the Recover that follow it. | Fire sequence; string of fire |
| Raise | The Tactical action by which a Combatant brings its lowered weapon up, as an Aim and a Cautious step need it. | Presentation; mount; ready position, naming a raised or a lowered weapon |
| Aim | The Tactical action by which a Combatant settles its raised weapon on the Combatant it is to hit, which narrows the Spread, and which a Fire follows. | Sight picture; sight alignment |
| Fire | The Tactical action in which a shot is made: the shot leaves the weapon and hits the first thing in its way. | Shot break; discharge |
| Recover | The Tactical action that follows the last Fire of a Shot type, by which a Combatant brings its weapon back from the recoil. | Follow-through; recoil management; recoil recovery |
| Lower | The Tactical action by which a Combatant brings its raised weapon down, as a Standard step and a Sprint step need it. | Return to ready |
| Line of fire | What a Combatant has to another Combatant when a straight line from its weapon reaches the body of the other with nothing in its way. | Clear shot; firing line |
| Aim point | The point a shot is aimed at: the point of what the shooter sees of the body of the Combatant it is to hit at which a shot of its Spread is likeliest to hit. | Point of aim; crosshair |
| Spread | The angle, in degrees, by which a shot may stray to any side of the line from the weapon to the Aim point. | Dispersion; accuracy, naming a Spread; cone of fire |
| Unsteadiness | What a Step leaves a Combatant with: a factor on the Spread of its shots, which falls back to 1 by itself. | Aim debt; movement penalty |
| Unseen attacker | A Combatant that makes a shot from a Tile that does not lie in front of the Combatant the shot is made at. | Flanker; backstabber |
| Blow | The Tactical action of a Strike, by which a Combatant hits another one beside it, or misses it. | Punch; stab |
| Strike chance | The [Probability](../foundation/numbers.md#glossary) that a Blow hits. | Hit chance, naming that of a Blow |

## Blasts

What bursts on a Combat map, and what it leaves behind.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Explosive | Something a Combatant carries besides its Weapon and sends to one Tile, where it bursts, e.g. a grenade: one Explosive GDR. | Bomb, naming an Explosive; ordnance; munition |
| Release | The Tactical action by which an Explosive leaves a Combatant: it is thrown, launched, or set down. | Throw, naming every Release; toss |
| Throw scatter | The random outcome by which a thrown Explosive comes down on a Tile near the one it was thrown at. | Deviation; miss, naming a Throw scatter |
| Blast | The burst of an Explosive, which breaks the Voxel columns of the Pieces around it and harms the Combatants it reaches. | Explosion; detonation |
| Blast point | The point at which an Explosive bursts. | Impact point; ground zero |
| Burning Tile | A Tile on which flames burn for a time: they harm a Combatant that stands on it, and no Combatant steps onto it from a Tile that does not burn. | Fire, naming flames; burning ground |

# Tiles and Edges

A Combat map measures the ground in Tiles, so that every distance, reach, and line on it is counted the same way. It is a rectangle `width` Tiles from west to east and `height` Tiles from north to south. A Tile is 1 metre on a side, the room one standing Combatant takes, so a distance in Tiles is a distance in metres. The distance between two Tiles is the distance between their centres, in Tiles, rounded down: the greatest whole number whose square is at most Δx² + Δy², where the two Tiles lie Δx columns and Δy rows apart. E.g., Tiles 3 columns and 4 rows apart are at a distance of 5, and Tiles 1 column and 1 row apart at a distance of 1.

What stands on the ground has a shape, and a shot passes over, under, or through part of it, so the ground is also measured finer and upward, in Voxels. A Tile is 15 Voxels long and 15 wide, so a Voxel is a cube of 6⅔ centimetres, and a height is a number of Voxels from the ground, e.g. 27 for a person 1.8 metres tall.

Each Tile has four Edges, toward north, east, south, and west. Two neighbouring Tiles share the Edge between them, and an Edge on the rim of the Combat map belongs to one Tile. An Edge holds at most one Edge piece, and a Tile at most one Tile object: the one that fills it.

# Pieces

A Piece is what makes one place on a Combat map differ from another. Which kinds of Piece there are is content: each is one [PieceKind](#piecekind), so that a new kind, e.g. a crate, adds a GDR and changes no rule. A kind says where a Piece of it stands, which Voxels it fills, and how it acts on movement and on sight:

- **Stands on:** an Edge, for an Edge piece, or Tiles, for a Tile object, which fills one Tile or a rectangle of several, e.g. 2 by 5 for a van. A Tile holds the Tile object that fills it, and no Combatant stands on it.
- **Movement:** whether a Combatant passes an Edge piece, across its Edge.
- **Sight:** whether the Piece [hides](#line-of-sight) what lies behind it.
- **Voxels:** the Voxels that the Piece fills, each of one [PieceMaterial](#piecematerial), which says whether the Voxel [stops a shot](#line-of-fire). So the shape of a Piece is what shields: a shot passes under a table, through a window between its sill and its lintel, and through the leaves of a hedge.

A Piece is beside a Tile when it stands at it: an Edge piece is beside the two Tiles of its Edge, and a Tile object beside each Tile that shares an Edge with a Tile it fills. The top of a Piece is the height of its highest standing Voxel that stops a shot, and 0 where it has none.

The [Glossary](#pieces) names the kinds of which these rules and their examples speak, e.g. the Half-wall, and a Game build has more. A Piece of a kind that names what it `opens_as` is a Door, whatever its kind is called, e.g. a roller door, and it stands closed on a Combat map.

Where the Voxels of a Piece stand follows from what it stands on:

- **Edge piece:** astride its Edge, in the two rows of Voxels along it, one in each Tile of the Edge, so it is 2 Voxels thick. It may reach 1 Voxel past each end of its Edge, so that Edge pieces that meet at a corner close it.
- **Tile object:** over the Tiles it fills, turned by the quarter turns its [CombatMap](#combatmap) gives it. Its Voxels may reach out over the Tiles around them, e.g. the crown of a tree, and those Tiles stay free.

A Piece breaks by Voxel columns, so that a [Blast](#blast) breaks part of it and leaves the rest standing: all the Voxels of a Piece that stand over one another break together. While any of its Voxel columns stands, a Piece has the Movement and the Sight of its kind and fills its Tiles, so a gap in a Wall lets a shot through and nothing else.

## What shelters

Cover shields only whoever is next to it: a Piece further off stops shots too, until the opponent walks up to it. A Tile shelters a Combatant against another Tile when a Piece [beside](#pieces) it stands between the two: one whose kind [`shelters`](#piecekind), which is not beside the other Tile, and which the straight line between the centres of the two Tiles meets, i.e. the line crosses its Edge or passes over its Tile. Where that line passes exactly through a corner of four Tiles, each of the [two ways around the corner](#line-of-sight) must hold such a Piece.

E.g., a Tile with Sandbags on the Tile east of it shelters a Combatant against a Tile 10 columns further east, and not against the Tile just beyond the Sandbags, which they are beside too.

# PieceKind

Each kind of Piece is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) PieceKind, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout), with the purpose of a [CombatMap](#combatmap).

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind, e.g. "Half-wall". It is non-empty text. |
| `stands_on` | `edge` for a kind of Edge piece, or `tiles` for a kind of Tile object. |
| `size` | For a kind of Tile object: how many Tiles it fills from west to east and from north to south while it is not turned, as two whole numbers from 1 to 12, e.g. `[5, 2]`. Without it the kind fills one Tile. |
| `movement` | For a kind of Edge piece: `open` where a Combatant passes it, or `blocked`. |
| `sight` | `open` where it hides nothing, or `blocked`. |
| `shelters` | Whether a Piece of the kind [shelters](#what-shelters) a Combatant on a Tile beside it: `true` or `false`. |
| `opens_as` | For a kind of Edge piece, and only for a Door: the identifier of the kind that a Piece of this kind is [once it is opened](#step), which is a kind of Edge piece without `opens_as`. The opened Piece keeps its variant where that kind has one with the same `id`. |
| `parts` | The parts that make up its Voxels, at least one. |
| `variants` | The other looks the kind comes in, e.g. a Wall of white plaster. Each has an `id`, a `name`, and `materials`, which names for some PieceMaterials of the `parts` the PieceMaterial that takes its place. A variant changes how a Piece looks and nothing else: each PieceMaterial has the `stops_shots` of the one whose place it takes. |

The Voxels of a kind are given as parts, each a simple solid of one PieceMaterial, so that the Content designer writes a shape as it is built, e.g. a table as a top and four legs, and so that what is round is known to be round. A place in a part is three numbers `[l, y, w]` in Voxels, which need not be whole, in the frame of the kind:

- **Edge piece:** `l` runs along the Edge, from 0 at its west or north end to 15, `w` across it, from −1 on its north or west side to 1, and `y` up from the ground. A part lies within −1 to 16 along `l`.
- **Tile object:** `l` runs from west to east, from 0 to 15 times its width, `w` from north to south, from 0 to 15 times its depth, and `y` up from the ground, while it is not turned. A part lies at most 30 Voxels outside its Tiles.

| Property of a part | Meaning |
| --- | --- |
| `shape` | `box`, `cylinder`, or `ellipsoid`. |
| `from`, `to` | Two opposite corners of the box that bounds the part, `from` with the lesser number along each of the three. A `box` fills it, and a `cylinder` and an `ellipsoid` are the largest that fit into it. No part reaches higher than 120 Voxels. |
| `axis` | For a `cylinder`: `l`, `y`, or `w`, the direction along which it runs. |
| `taper` | For a `box`, or a `cylinder` whose `axis` is `y`: two numbers from 0 to 1, the shares of its length along `l` and along `w` that it keeps at its top. It narrows evenly from its bottom to its top, toward its middle, e.g. `[1, 0]` makes a box a roof whose ridge runs along `l`, and `[0, 0]` a cylinder a cone. |
| `material` | The identifier of the [PieceMaterial](#piecematerial) of which the part is. |

A Voxel belongs to a part when its middle lies in the part, and where parts overlap, to the last of them in the list. Every kind has at least one Voxel.

`session.combatSimulator.getPieceKinds()` returns every PieceKind of the [Game build](../foundation/core-concepts.md#game-build-and-content) with all its properties, in the order of their identifiers, and `getPieceVoxels(kind)` the Voxels of one, each with its place in the frame of the kind and its PieceMaterial, so that whoever draws a Piece forms no Voxel again.

# PieceMaterial

What a Voxel is made of says whether it stops a shot, and many kinds are made of the same, so each material is one GDR of Type PieceMaterial, all in one file, with the purpose of a CombatMap. The ground and the roofs of a CombatMap are of PieceMaterials as well.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the material, e.g. "Red brick". It is non-empty text. |
| `covers` | What is made of it: `piece` for the parts of a PieceKind, `ground` for the ground of a Tile, or `roof` for a roof. Without it, `piece`. A part names only a PieceMaterial that covers `piece`, the `ground_materials` of a CombatMap only ones that cover `ground`, and a roof only one that covers `roof`. |
| `stops_shots` | Whether a Voxel of it [stops a shot](#line-of-fire): `true`, or `false` for what a shot passes, e.g. glass, leaves, and wire mesh. It is `false` where the PieceMaterial covers `ground` or `roof`. |
| `color` | Its colour, as `#` and six hexadecimal digits. |
| `pattern` | What its surface shows: `plain`, `brick`, `plaster`, `concrete`, `corrugated`, `metal`, `wood`, `planks`, `crate`, `sandbag`, `fabric`, `leaves`, `needles`, `flowers`, `bark`, `soil`, `glass`, `window`, `wire_mesh`, `door`, `roller_door`, `shelving`, `screen`, `hazard_stripes`, `grass`, `asphalt`, `paving`, `dirt`, `gravel`, `floorboards`, `floor_tiles`, `roof_tiles`, `sand`, `cobbles`, `carpet`, `adobe`, `stone`, `ashlar`, `rock`, `straw`, `awning`, `rust`, `camouflage`, `fronds`, `cactus`, `water`, or `books`. |
| `breaks_as` | What it breaks into, which is how its rubble looks and sounds: `masonry`, `wood`, `metal`, `glass`, `foliage`, or `soft`, e.g. for sandbags. |

`session.combatSimulator.getPieceMaterials()` returns every PieceMaterial of the Game build with all its properties, in their authored order.

# Starting areas

Each side needs ground of its own to stand on before the first attack. A Combat map has two Starting areas, one for the [Agents' side](combat.md#combatant-condition-in-a-combat) and one for the [Enemies' side](combat.md#combatant-condition-in-a-combat). A Tile belongs to at most one Starting area, and a Tile that holds a Tile object to neither.

A Starting area may be far larger than a side needs, e.g. 4 Tiles deep along a whole side of the Combat map, and a side starts together, so it starts in a Starting location. The Starting location around a Tile of a Starting area is every Tile of that Starting area at most 6 columns and at most 6 rows away from it. A side needs room to spread out, so where those are fewer than 4 Tiles for each Combatant of the side, it reaches further, by the least whole number of columns and rows at which they are not, and no further than the whole Starting area. E.g., a side of 20 Combatants in a Starting area 4 Tiles deep starts along at least 20 Tiles of its length.

# Valid Combat maps

A Combat map that leaves a side nowhere to stand, or walls part of the ground off, cannot be fought on. A Tile is open when it holds no Tile object, and one open Tile is reached from another by going from open Tile to open Tile, each time to one that shares an Edge with the last, across an Edge whose Edge piece, if any, has Movement Open. A Combat map is valid when both of these hold:

- **Room to stand:** each Starting area has at least 8 Tiles.
- **One ground:** every open Tile is reached from every other open Tile.

# CombatMap

Which Combat maps a [Game build](../foundation/core-concepts.md#game-build-and-content) offers is content, so each is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatMap, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout). It serves the Display content purpose: no rule of a [Campaign](../foundation/core-concepts.md#campaign-and-session) reads it. The file draws the Edge pieces and the Starting areas as text, one character for each Edge or Tile, so that the Content designer reads the layout off the file, and it lists the Tile objects, each of which may fill several Tiles and be turned. Rows run from north to south, and the characters of a row from west to east. A Tile is named by its column `x`, counted from 0 at the west, and its row `y`, counted from 0 at the north.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combat map, e.g. "Compound". It is non-empty text. |
| `width`, `height` | The [size of the Combat map](#tiles-and-edges) in Tiles, each a whole number from 1 to 120. |
| `edge_pieces` | What each character of `north_edges` and `west_edges` stands for in this file: for each character, a letter or a digit, the `kind`, the identifier of a [PieceKind](#piecekind) of Edge piece, and where the Edge piece has one, the `variant`, the `id` of a variant of that kind. |
| `north_edges` | A list of `height` + 1 texts of `width` characters each. Each of the first `height` texts holds the north Edges of one row of Tiles, and the last text the south Edges of the last row. A character is `.` for an Edge with no Edge piece, or a character of `edge_pieces`. |
| `west_edges` | A list of `height` texts of `width` + 1 characters each, with the characters of `north_edges`. Each text holds the west Edges of one row of Tiles, and as its last character the east Edge of the row's last Tile. |
| `starting_areas` | A list of `height` texts of `width` characters each, one character for each Tile of a row: `A` for a Tile of the Starting area of the Agents' side, `E` for one of the Enemies' side, and `.` for any other. |
| `objects` | The Tile objects, in any order. Each has its `kind`, the identifier of a PieceKind of Tile object, and the `x` and the `y` of the Tile at the north-west corner of the Tiles it fills. Where it is turned, it has `turns`, 1, 2, or 3: the quarter turns by which it is turned, clockwise as seen from above, so that a kind of 5 by 2 Tiles fills 2 by 5 after one. Where it has one, it has the `variant`. |
| `ground_materials` | What each character of `ground` stands for in this file: for each character, a letter or a digit, the identifier of a [PieceMaterial](#piecematerial). |
| `ground` | A list of `height` texts of `width` characters each, one character for each Tile of a row: a character of `ground_materials` for the PieceMaterial that covers the ground of the Tile, or `.` for bare ground. Without it, every Tile is bare. |
| `roofs` | The roofs, in any order. Each has its `shape`, `flat` or `gable`, the `x` and the `y` of the Tile at its north-west corner, its `width` from west to east and its `depth` from north to south in Tiles, and its `material`, the identifier of a PieceMaterial. |

Every Tile object lies on the Combat map with every Tile it fills, and no two fill the same Tile. Every roof lies on the Combat map with every Tile it covers, and no two cover the same Tile. The ground and the roofs say how a Combat map looks and nothing else: no rule of a Tactical combat reads them. Every CombatMap of a Game build is a [valid Combat map](#valid-combat-maps).

E.g., on a Combat map 3 Tiles wide and 2 high, with `edge_pieces` in which `W` stands for a Wall, `D` for a Door, and `H` for a Half-wall, `north_edges` of `WDW`, `...`, and `WWW` with `west_edges` of `W..W` and `W..H` draw one room with a Door in the middle of its north side and a Half-wall as the east side of its southern row. An `objects` entry with the `kind` of Sandbags, an `x` of 2, and a `y` of 1 puts Sandbags into its south-east corner.

`session.combatSimulator.getCombatMaps()` returns every CombatMap of the Game build with all its properties, in the order of their identifiers.

# Course of a Tactical combat

A Tactical combat runs by itself: once it has begun, its time passes, each Combatant carries out the Tactical order it has, and nothing waits for a decision. Whoever plays it steers it from outside, by [Tactical inputs](#tactical-inputs), so that the same rules serve a hand that plays it and a replay.

At every moment it has one state: its Combat map, its Open Doors, the broken Voxel columns of its Pieces, its [Burning Tiles](#burning-tiles) with the time at which each started to burn and the time until which it burns, each [Explosive under way](#release) with the Combatant that sent it, its Blast point, and the time at which it bursts, its [time](#time), each Combatant with its Tile, its Facing, whether it is Kneeling, its Lean, whether its weapon is raised, the target on which its weapon is [settled](#spread) with its Spread, the Step type of its last Step with the time at which that Step took effect, its Tactical order, the Tactical action it is making with the time that has passed of it and, for an Aim, the [Spread of a shot](#spread) in the Tick in which it started, the Explosives it carries, [what a shot can take from it](#combatants), and what the other side [knows of it](#contacts), its seed, each Tactical input made after Placement with its time, its Tactical log, and how far it has come, i.e. Placement, the fight, or [its end](#end-of-a-tactical-combat). Whoever plays a Tactical combat sees the whole state, and each side of it acts only on [what it knows](#contacts).

## Combatants

A Tactical combat is fought by Combatants that whoever starts it supplies as values, so that it needs no [Campaign](../foundation/core-concepts.md#campaign-and-session). They are Combatants of its own, and nothing of them comes from an [Agent](domain-model.md#agency-and-agents) or an [Enemy](domain-model.md#combat) of a Campaign. These rules still call a Combatant of the Agents' side an Agent, and one of the Enemies' side an Enemy. Each side has at least 1 Combatant and at most as many as its Starting area has Tiles, in a fixed order. A Tile holds at most one Combatant [Able to fight](combat.md#combatant-condition-in-a-combat). Each Combatant has:

- **A name and a side:** the side is the Agents' side or the Enemies' side.
- **Attributes:** its twelve [Attributes](attributes.md#the-twelve-attributes) and its `terror`, e.g. those of a [Combatant archetype](attributes.md#glossary). Its `health` is always supplied. Each other Attribute that is not supplied is 100, and a `terror` that is not is 0.
- **A Weapon:** by its identifier, and only one that a [Weapon handling](#weaponhandling) names, e.g. not a knife that none names. Its [effective weapon damage](agents-spec.md#combatant-attributes) is the `base_weapon_damage` of the [Weapon](combat.md#weapon), unless another is supplied.
- **An Armor:** by its identifier. Its [effective armor](agents-spec.md#combatant-attributes) is the `base_armor` of the [Armor](combat.md#armor), unless another is supplied. Its [current armor](agents-spec.md#combatant-attributes) at the start is its effective armor.
- **[Current health](agents-spec.md#combatant-attributes) and [exhaustion](agents-spec.md#combatant-attributes):** its [current health](agents-spec.md#combatant-attributes) is its `health` and its [exhaustion](agents-spec.md#combatant-attributes) is 0, unless others are supplied, e.g. for a Combatant that comes into the fight wounded.
- **Explosives:** how many of each [Explosive](#explosive) it carries, a whole number from 0 to 9 for each, and none of one that is not named.
- **Invincible:** whether it is invincible, which it is only where whoever starts the Tactical combat says so, e.g. so that a shot at a target that stays is measured again and again. The [effects of a shot](#effects-of-a-shot), of a [Blow](#strikes), of a [Blast](#blast), and of a [burn](#burning-tiles) leave its current armor and [current health](agents-spec.md#combatant-attributes) as they are, so it is never dead or [Incapacitated](#combatants-out-of-the-fight). It is still hit, and the Tactical log still holds the damage outcome of each hit, with no [Armor removed](combat.md#combat-rounds-and-results) and no [Health removed](combat.md#combat-rounds-and-results).

## Attribute factors

Attributes lie far apart, e.g. the `willpower` of a recruit and that of a fanatic, so what a rule reads of one is not the Attribute itself but its Attribute factor, which keeps one high Attribute from deciding every fight:

```text
Attribute factor = Round down to hundredths((Attribute / reference_attribute) ^ attribute_exponent)
```

It is at least 0.01. A wound spoils what takes a steady hand: in the Attribute factor of a `shooting_accuracy`, a `throwing_accuracy`, and a `melee_skill`, the Attribute counts times the current health of the Combatant divided by its `health`.

E.g., at a `reference_attribute` of 100 and an `attribute_exponent` of 0.5, an Attribute of 400 has the Attribute factor 2, one of 120 the Attribute factor 1.09, and one of 25 the Attribute factor 0.5. A Combatant with a `melee_skill` of 100 that is left with a quarter of its health strikes with an Attribute factor of 0.5.

## Placement

Where a side starts is its first decision, so a Tactical combat starts with Placement rather than with the Combatants already in place. No time passes in Placement, which starts with every Combatant on a Tile and takes two Tactical inputs, Place and Begin.

- **Start:** the seed draws where each side starts, so that no two Tactical combats need start alike. First each side, the Agents' side before the Enemies' side, comes to have one Starting location: the one around a Tile that is a random outcome whose possible values are the Tiles of its Starting area nearest to its middle, each with the same [Probability](../foundation/numbers.md#glossary), so that no side starts in a corner of a long Starting area. The middle of some Tiles is the mean of their centres, and the nearest Tiles are the nearest half of the Tiles of the Starting area, with every Tile as near as the farthest of that half. Then the Combatants are put down one after another, the Agents' side first and each side in its order. The Tile of each is a random outcome whose possible values are the Tiles of the Starting location of its side that leave it wide room, i.e. those from which every Combatant already put down stands more than 2 columns or more than 2 rows away, each with the same Probability, so that a side starts spread out. When no Tile leaves it wide room, they are those that leave it room, i.e. those on which no Combatant stands and around which none stands on any of the eight Tiles, and when none does, the Tiles on which no Combatant stands. Each has the Facing nearest to the direction from the middle of the Starting location of its side to the middle of that of the other side, and north when the two middles are one point.
- **Place:** puts a Combatant on any Tile of the Starting area of its side on which no other Combatant stands, with any Facing, Kneeling or not, and with no Lean or a Lean that a [Lean out](#kneeling-and-lean) on that Tile would give it. It may be made any number of times, for either side in any order.
- **Begin:** ends Placement and starts the fight at the time 0. Every Combatant then has its weapon lowered and no Tactical order, and is Kneeling and has the Lean as it was placed.

# Time

Both sides act at once, so time is cut into spans too short for either side to gain by going first. The time of a Tactical combat is counted in Ticks from the Begin input, as a whole number, e.g. 552. Time passes one Tick at a time, and every duration of these rules and of the content is a whole number of Ticks, so no time has a fraction. A Time Unit is 10 Ticks: a time is shown in whole Time Units, rounded down, where that tells enough, e.g. 552 Ticks as 55 TU, and in Ticks where it does not.

- **One state for all:** whatever starts in a Tick starts by the state the Tick found, e.g. a Combatant starts an Aim at a target whose Tile it sees as the Tick begins, though a Step of the target takes effect in that Tick and takes it out of sight.
- **Effects together:** everything that takes effect in a Tick takes effect together, e.g. two Combatants whose Fires fall in one Tick both make their shot, though each shot leaves the other shooter dead.
- **One Tile, several Steps:** where several Combatants would start a Step to the same Tile in the same Tick, one of them starts it, and the others start no Tactical action in that Tick. Each such Tile of each Tick has one random outcome, the Step winner, whose possible values are those Combatants, each with the same [Probability](../foundation/numbers.md#glossary).
- **Once in each Time Unit:** what a rule has happen once in each Time Unit happens after each Tick that ends at a time that is a multiple of 10, by the state that the Tick left.

# Tactical actions

Everything a Combatant does takes time, so that who is ready first matters. A Combatant Able to fight makes one Tactical action at a time, or waits. A Tactical action lasts a set time and takes effect when that time has passed, and the Combatant may start another in the same Tick.

The weapon of a Combatant is raised or lowered, and which it is decides what the Combatant can start. A Tactical action that is broken off ends at once and takes no effect, and the time spent on it is lost.

| Tactical action | Lasts | Its weapon | Broken off |
| --- | --- | --- | --- |
| Step | The [time of the Step](#step) | Raised for a Cautious step, and lowered for any other | Never |
| Rotation | `rotation_time` | Raised or lowered | Never |
| Kneel | `kneel_time` | Raised or lowered | In any Tick |
| Stand up | `stand_up_time` | Raised or lowered | In any Tick |
| Lean out, Lean back | `lean_time` | Raised or lowered | In any Tick |
| Raise | The `raise` of its Weapon handling | Lowered, and raised when it takes effect | In any Tick |
| Aim | The [time of the Aim](#shot-types) | Raised | In any Tick |
| Fire | The [time of the Fire](#shot-types) | Raised | Never |
| Recover | The `recover` of its Weapon handling | Raised | Never |
| Lower | The `lower` of its Weapon handling | Raised, and lowered when it takes effect | In any Tick |
| Blow | `blow_time` | Raised or lowered | Never |
| Release | The `release_time` of its [Explosive](#release) | Lowered | In any Tick |

## Step

A Step takes a Combatant to a Tile beside its own, and the ground and the other Combatants decide whether it can be made. How fast it goes is a choice: a Combatant that hurries is across open ground sooner, and one that goes slowly keeps its weapon up.

- **Step type:** a Step is made by one of the three Step types, which sets its time and how the Combatant holds its weapon throughout it: raised for a Cautious step, and lowered for a Standard step and a Sprint step.
- **Where a Step goes:** to a Tile of the Combat map that holds no Tile object, on which no Combatant Able to fight stands, to which no other Combatant is making a Step, and that [flames do not close](#burning-tiles) to it.
- **Straight Step:** it crosses the Edge between the two Tiles, which holds no Edge piece or one whose Movement is Open.
- **Diagonal Step:** it passes the corner that the two Tiles share. None of the Edges that meet at that corner holds an Edge piece, and neither of the two other Tiles at that corner holds a Tile object, so that no Combatant cuts the corner of a wall or slips between two Pieces.
- **Facing:** from the start of the Step the Combatant has the Facing of the direction it goes.
- **Where it stands:** until the Step takes effect the Combatant stands on the Tile it leaves, in every rule, e.g. for Line of sight. From then on it stands on the Tile it went to.
- **Doors:** a straight Step across an Edge whose Door is not an Open Door opens it. The Door is an Open Door once `door_opening_time` of the Step has passed, until the Tactical combat ends, and an Open Door is in every rule a Piece of the kind that its kind [`opens_as`](#piecekind), e.g. a [Doorway](#pieces): it has the Movement, the Sight, and the Voxels of that kind, less the Voxel columns that are broken.
- **Time:** the `step_time` of its Step type for a straight Step and its `diagonal_step_time` for a diagonal Step, times the Step factor of the Combatant and divided by the [Attribute factor](#attribute-factors) of its `speed`, [Round up](../foundation/numbers.md#glossary), plus `door_opening_time` when the Step opens a Door. The Step factor is 1 unless [the strain of the fight](tactical-strain.md) raises it.
- **Afterwards:** a Step leaves the Combatant with an [Unsteadiness](#unsteadiness), the greater the faster its Step type, and its weapon [settled](#spread) on no target.

A Path has at least one Step, all of one Step type, each of which these rules allow as the Combatants [known to the side](#contacts) of the one that goes stand, and its time is the sum of the times of its Steps. A Path may also enter a Tile that a Combatant is leaving by a Step, and a Combatant whose next Step goes to such a Tile waits until that Step has taken effect, so that one Combatant follows another through a passage one Tile wide. E.g., with a `step_time` of 40 and a `diagonal_step_time` of 57 for the Standard step, a Path of 3 straight and 2 diagonal Standard steps takes a Combatant with a `speed` of 100 the time 3 × 40 + 2 × 57 = 234 Ticks, and 274 when one of its straight Steps opens a Door at a `door_opening_time` of 40. Where the Attribute factor of its `speed` is 1.25, it takes 3 × 32 + 2 × 46 = 188.

## Rotation

A Combatant looks one way, and looking another way takes time. A Rotation gives a Combatant the Facing 45° to the left or to the right of the one it has, so turning further takes one Rotation after another, e.g. with a `rotation_time` of 10, 40 Ticks from north to south.

## Kneeling and Lean

A Combatant makes itself small, or reaches past what shields it, and both take time and hold it to its Tile. Either [changes its body](#bodies).

- **Kneel and Stand up:** a Kneel leaves the Combatant Kneeling, and a Stand up ends that.
- **Lean out and Lean back:** a Lean out gives the Combatant a Lean toward north, east, south, or west, i.e. across one Edge of its Tile and toward the Tile beyond it. That Edge holds no Edge piece or one whose Movement and Sight are both Open, e.g. a Doorway, and that Tile is a Tile of the Combat map that holds no Tile object. A Lean back takes the Lean away. A Combatant has at most one Lean, and may be Kneeling with it.
- **No Step:** a Combatant that is Kneeling or has a Lean starts no Step.

# Bodies

A shot is stopped by what stands in its way and hits what it reaches, so a Combatant has a body with a shape, and a weapon at one place of it. The body is the Voxels that the figure by which the Combatant is drawn fills as it stands still on the middle of its Tile, without the weapon itself. So what is seen of a Combatant is what a shot hits, and a shot passes between its legs, past its head, and between its arm and its side as it would. A height is counted from the ground.

- **Bodies of a Game build:** a Game build holds one body for each way a Combatant holds itself and for each figure it can be. It holds itself with one of the 8 Facings, standing, Kneeling, or kneeling up, and with no Lean or with one of the four. Its figure follows from what it wears, its Weapon, and whether its weapon is raised.
- **What it wears:** this follows from its [effective armor](agents-spec.md#combatant-attributes) and lasts throughout the fight, whatever its current armor. Below 20 it wears plain clothes and has a bare head, from 20 a vest and a helmet, from 40 also plates on its limbs, and from 60 also a closed helmet. Each adds to its body, so that a Combatant with more effective armor is the easier to hit.
- **Its weapon:** the Weapon sets where the arms are, in one of three ways by its `shot`: as with a pistol, as with a submachine gun, or as with a long weapon, which is every other. The body changes when a Raise or a Lower takes effect, e.g. an arm that holds a lowered pistol hangs at the side of the Combatant, and a raised pistol brings both arms in front of its chest. A Combatant known by a [Contact](#contacts) that is not Spotted counts as having its weapon lowered.
- **Height:** with no Lean, a standing body with a helmet is 27 Voxels high, a Kneeling one 17, so that Sandbags hide half of it, and one that kneels up 20. One with a bare head may be a Voxel lower. A body with a Lean is as high as the figure that leans, which bends, e.g. 26 Voxels standing.
- **Kneeling up:** a Kneeling Combatant kneels up beside a Piece that it would otherwise not see over: while some Piece beside its Tile has a Voxel column of which the 12th Voxel from the ground stands and stops a shot, and the 15th does not, e.g. beside a Half-wall, or under the sill of a Wall with window.
- **Weapon voxel:** the Voxel from which a Combatant sees its target and from which its shots leave. It stands over the middle of its Tile and is the 22nd Voxel from the ground for a standing body, the 12th for a Kneeling one, and the 15th for one that kneels up.
- **Lean:** a body with a Lean bends out across the Edge of its Lean, and its Weapon voxel stands 10 Voxels from the middle of its Tile toward the direction of the Lean, i.e. over the next Tile, and 4 Voxels toward the front: of the two directions square to the Lean, the one nearer to the Facing, and neither when the Facing lies along the Lean or against it. E.g., the Weapon voxel of a Combatant that leans east and faces north-east stands over the Tile to the east, in the third column of its Voxels from the west, 4 Voxels north of the middle row.

The bodies of two Combatants may share Voxels, e.g. where one leans over the Tile on which another stands. A body in which the Weapon voxel of another Combatant lies stops no line from that Weapon voxel, and none of those lines reaches it, so that a Combatant whose weapon reaches into another neither shoots into it nor has a Line of fire to it.

# Line of sight

A Combatant sees what lies in front of it and is not hidden from it. Those Tiles are its Line of sight, and each of them is a Tile in sight of it.

A Combatant does not see behind itself. A Tile lies in front of a Combatant when it is the Tile the Combatant stands on, or when its centre lies, seen from the centre of that Tile, in a direction at most 60° away from the Facing of the Combatant, so that it sees 120° wide. E.g., in front of a Combatant with the Facing north lies the Tile 2 rows to the north and 3 columns to the east, which lies 56.3° from north, and not the Tile 1 row to the north and 2 columns to the east, which lies 63.4° from it. A sight shows little beside the target: during the Aim of a Scoped shot only the Tile of the shooter and the Tiles in a direction at most `scoped_sight_angle` away from the direction to the Tile of its target lie in front of it.

Nor does a Combatant see far, so that a fight is joined at the distances at which shots are made and not across a whole Combat map. How far it sees is its Sight range, which a trained eye extends and no eye shortens:

```text
Sight range = Round down(sight_range × max(1, perception factor))
```

The perception factor is the [Attribute factor](#attribute-factors) of its `perception`. A Tile at a distance of more than its Sight range from the Tile a Combatant stands on is in sight of it nowhere, whatever lies between. E.g., with a `sight_range` of 30, a Combatant with a `perception` of 100 has in sight across open ground the Tile 30 columns east of it, and neither the Tile 31 columns east nor the Tile 22 columns east and 22 rows south, which lies at a distance of 31. One with a `perception` of 260, whose Attribute factor is 1.61, sees 48 Tiles far.

A Combatant looks from the Tile it stands on and, while it has a Lean, also from the Tile toward which it leans. A Tile is hidden from it when the straight line from the centre of each Tile it looks from to the centre of that Tile is blocked somewhere. Whether a line is blocked is a question about the ground alone:

- **Edges:** the line is blocked where it crosses an Edge whose Edge piece has Sight Blocked.
- **Tiles:** the line is blocked where it passes over a Tile, other than the two it joins, whose Tile object has Sight Blocked.
- **Corners:** where the line passes exactly through a corner of four Tiles, it goes from one Tile to the Tile diagonally opposite, and there are two ways around the corner, one over each of the other two Tiles. A way is blocked when its Tile holds a Tile object with Sight Blocked, or when the Edge by which the way enters that Tile or the Edge by which it leaves holds an Edge piece with Sight Blocked. The line is blocked at the corner only when both ways are. E.g., the line passes the outer corner of a building, where two Walls meet and one way stays free, and it is blocked by a Wall that runs on straight through the corner.

A Combatant blocks no line, and the line from a Tile to itself is blocked nowhere.

A Combatant Able to fight has in sight each Tile that lies in front of it, at a distance of at most its Sight range from the Tile it stands on, and is not hidden from it. It has another Combatant in sight when it has in sight the Tile on which that Combatant stands, or the Tile toward which that Combatant leans. A Sight line joins two Combatants of opposite sides, both Able to fight, when at least one of them has the other in sight.

Where no Combatant stands, or where its Facing does not matter, the rules ask what a Tile would have in sight. One Tile would have another in sight for a Combatant when the two lie at a distance of at most the Sight range of that Combatant and the straight line between their centres is blocked nowhere, i.e. when that Combatant, standing on the one with no Lean and turned toward the other, would have it in sight. The Combatant is the one for which the rule weighs the Tile, and otherwise the one that stands on it; where a rule names neither, e.g. for a Throw scatter, the Sight range is `sight_range`. Between two Combatants it holds both ways up to the smaller of their Sight ranges, and past that only for the one that sees farther, so that a sniper shoots at those who cannot shoot back.

E.g., two Combatants turned toward each other across open ground have each other in sight. When a Rotation of one turns it away from the other, only the other still has it in sight, and the Sight line between them stays. A Combatant that stands behind the corner of a Wall and leans past it has the Tiles along the Wall in sight, and a Combatant on one of them turned toward it has it in sight.

# Line of fire

Whether a shot can reach a Combatant is a question about bodies and not about Tiles: a shooter that leans past a corner reaches what the Tile it stands on does not see, and a target that kneels behind Sandbags shows half of itself. A Combatant has a Line of fire to another Combatant when the Tile of the other lies at a distance of at most its own Sight range from its own Tile, so that nobody aims at what lies past its sight, and some straight line from the middle of its Weapon voxel reaches the body of the other before anything stops it. What stops such a line stops a shot:

- **Pieces:** each Voxel of a Piece that stands, i.e. whose Voxel column is not broken, and whose [PieceMaterial](#piecematerial) has `stops_shots`. A line that meets no such Voxel passes the Piece, e.g. under a table or through the glass of a window.
- **Bodies:** the body of every other Combatant Able to fight, of either side. The body of the Combatant itself stops none of its lines.
- **Ground:** the ground.

What a shooter sees of its target is the part of the body of the target that such lines reach. A Line of fire runs one way: e.g., a Combatant that leans past a corner may see the side of a Combatant whose own Weapon voxel sees nothing of it.

# Contacts

Each side acts on what it knows, and it knows of its opponents only what its Combatants have noticed. What one side knows of one Combatant of the other is its Contact of that Combatant. The Combatants of a side tell each other at once what they notice, so a Contact belongs to the whole side. [Tactical Detection](tactical-detection.md) says when a Combatant is Spotted, and when a Contact begins and ends.

- **What it shows:** the Tile on which the Combatant stands, its Facing, whether it is Kneeling, its Lean, whether it is Ducking, its current health, and its current armor, each as the side knows it. What lasts throughout a fight is known with it, e.g. its Weapon and its `health`.
- **Spotted:** the Contact of a Combatant that is Spotted shows at every moment what is so. When the Combatant ceases to be Spotted, its Contact keeps what it showed last, on the Tile on which the Combatant stood then, or on the one to which it was making a Step.
- **What a side acts on:** a Shoot and a Strike name only a Combatant of which the side of the one that is to carry it out has a Contact. Until a shot is made, every rule that speaks of its target, of the body of its target, or of the bodies in its way means, of the other side, the Contacts alone, e.g. for a Line of fire and for a Hit chance. The shot itself hits what truly stands in its way.
- **What is not known:** a Combatant of which a side has no Contact changes nothing that the side or its Combatants decide, aim at, or plan. A Step to the Tile on which it stands does not start, and the Combatant that would make it waits.

E.g., a Combatant runs behind a house and is out of sight from its second Step on. The other side goes on with a Contact of it on the first Tile behind the house, where it was seen to go, while the Combatant is already at the far end of it.

# Shots

A shot is how one Combatant harms another, and it is made in parts, so that a Combatant whose weapon is already up shoots long before one that must bring it up first. A Combatant shoots with its Weapon at one Combatant of the other side, its target, by one of the [Shot types](#shot-types) that its Weapon handling offers. Each shot is made by a Fire, and the other parts lead up to it and away from it:

- **Raise:** brings the weapon up. It lasts the `raise` of the Weapon handling.
- **Aim:** settles the weapon on the target, which [narrows its Spread](#spread). It starts only while the side of the shooter has a [Contact](#contacts) of the target, the Tile of the target lies [in front](#line-of-sight) of the shooter, and the shooter has a [Line of fire](#line-of-fire) to the target. It lasts the time its Shot type gives it, and an Aim that lasts no time takes effect in the Tick in which it starts. In every Tick of it, and of the Fires that follow it, the shooter has the Facing nearest to the direction from its Tile to the Tile of the target. It is broken off in the Tick in which the side of the shooter has no Contact of the target or the shooter has no Line of fire to it.
- **Fire:** the first Fire follows a completed Aim at once, and each further Fire of the Shot type follows the one before it. Each makes [one shot](#what-a-shot-hits), or several with a Weapon handling that has `pellets`.
- **Recover:** follows the last Fire, and lasts the `recover` of the Weapon handling.
- **Lower:** brings the weapon down. It lasts the `lower` of the Weapon handling.

E.g., with a `raise` of 30, an Aim of 30 Ticks, and a `recover` of 20, a Combatant that starts with its weapon lowered makes its first shot in the Tick that ends at the time 61, and each further one at the same target 51 Ticks after the last.

## Shot types

A Shot type trades time for a narrower Spread, or one Aim for several shots. The six differ in two numbers only, which the [TacticalCombatParameters](#tacticalcombatparameters) hold for each, and a Weapon handling names the Shot types its Weapon offers.

- **Time of the Aim:** the `aim` of the Shot type × the `aim_half_time` of the Weapon handling.
- **Fires:** the `fires` of the Shot type. The first lasts one Tick, and each further one `burst_interval`.
- **A Fire with nothing to shoot at:** a Fire makes no shot, and no further Fire follows it, when the side of its shooter has no Contact of its target or its shooter has no Line of fire to its target, by the state the Tick of the Fire found. A [Held Fire](tactical-ai.md#held-fire) is such a Fire too.

E.g., with an `aim` of 1 and a `fires` of 3 for the Burst, an `aim_half_time` of 30, and a `burst_interval` of 3, the three shots of a Burst are made in the Ticks that end 31, 34, and 37 Ticks after its Aim started.

## Spread

How far a shot strays is the Spread of the weapon in the Tick of its Fire: a weapon that has just come to bear strays far, and one that has rested on its target hardly at all. The Spread is an angle in degrees, at least 0. The Spread, the [Unsteadiness](#unsteadiness), the Aim point, and what follows from them measure the ground and not an amount of the game, so they are no [Decimal quantities](../foundation/numbers.md#glossary): each is a floating-point number that no rule rounds.

A weapon is settled on at most one target, with one Spread, and it stays so only while its Combatant keeps still: it is settled no more once the Combatant starts a Step, a Kneel, a Stand up, a Lean out, a Lean back, or a Lower.

```text
start  = start_spread / accuracy
best   = best_spread / accuracy
pace   = accuracy × kneeling factor / (1 + crossing / tracking)
spread = best + (spread − best) × 0.5 ^ (pace / aim_half_time)
```

- **Where an Aim starts:** an Aim at the target on which the weapon is settled starts from the Spread the weapon has, and at most from `start`. Every other Aim settles the weapon on its target with a Spread of `start`.
- **Narrowing:** each Tick of an Aim gives the weapon the `spread` of the last line, so the part of its Spread above `best` halves in each `aim_half_time` at a `pace` of 1.
- **Accuracy:** the [Attribute factor](#attribute-factors) of the `shooting_accuracy` of the shooter, so that one with twice the Attribute factor strays half as far and settles twice as fast.
- **Kneeling factor:** `kneeling_aim_factor` for a Kneeling shooter, and 1 otherwise.
- **Crossing:** how fast the target crosses the view of the shooter, in degrees for each Time Unit: 0 while the target makes no Step, and otherwise the angle, seen from the centre of the Tile of the shooter, between the centres of the Tile that the target leaves and the Tile it goes to, divided by the time of the Step in Time Units. `tracking` is that of the Weapon handling, so a target that crosses at `tracking` halves the pace.
- **Kick:** each Fire, once its shot is made, widens the Spread of the weapon by the `kick` of the Weapon handling, times `kneeling_kick_factor` for a Kneeling shooter, and at most to `start`.
- **Spread of a shot:** the Spread of the weapon, times the Unsteadiness of the shooter, times its Spread factor, times `unseen_attacker_spread` where the shooter is an Unseen attacker, times `unspotted_spread` where the target is not Spotted, and at least the `pellet_spread` of a Weapon handling that has one. The Spread factor is 1 unless [the strain of the fight](tactical-strain.md) raises it.

Nothing but an Aim narrows the Spread of a weapon, and nothing but a Fire widens it. So a second shot at the same target starts from where the first left the weapon, and a shot at another target starts anew.

E.g., a shooter with an accuracy of 1 has a Weapon handling with a `start_spread` of 14, a `best_spread` of 1.5, and an `aim_half_time` of 30. An Aim of 30 Ticks at a target that makes no Step brings the Spread from 14 to 1.5 + 12.5 × 0.5 = 7.75, and one of 90 Ticks to 1.5 + 12.5 × 0.125 = 3.06…. For a Kneeling shooter, at a `kneeling_aim_factor` of 1.5, the Aim of 30 Ticks brings it to 1.5 + 12.5 × 0.5 ^ 1.5 = 5.91…. For a shooter with an accuracy of 2, `start` is 7 and `best` is 0.75, and the Aim of 30 Ticks brings its Spread to 0.75 + 6.25 × 0.5 ^ 2 = 2.31….

## Unsteadiness

A Combatant that has just run shoots worse, and it steadies by itself, so that none has to aim at nothing in order to shoot well later. The Unsteadiness of a Combatant is a factor of at least 1 on the Spread of its shots:

```text
Unsteadiness = 1 + (unsteadiness − 1) × 0.5 ^ (time since the Step / unsteadiness_half_time)
```

`unsteadiness` is that of the Step type of the last Step the Combatant made, and the time is counted in Ticks from the Tick in which that Step took effect, and is 0 while the Step is under way. A Combatant that has made no Step has an Unsteadiness of 1.

E.g., with an `unsteadiness` of 2 for the Sprint step and an `unsteadiness_half_time` of 30, a Combatant has an Unsteadiness of 2 as its Sprint step takes effect, of 1.5 after 30 Ticks, and of 1.25 after 60, whatever it does meanwhile.

## What a shot hits

A shot is a straight line, and it hits the first thing in its way, whoever that is. A Fire makes its shot by the state its Tick found:

1. **Aim point:** the shot is aimed at the Aim point, which a shooter chooses as well as it can: of the middle of [what the shooter sees of its target](#line-of-fire) and the middle of each Voxel of the target it sees, each as it appears from its Weapon voxel, the one at which a shot with the [Spread of the shot](#spread) has the greatest [Hit chance](combat.md#combat-rounds-and-results), and of those with the same Hit chance, the one that appears nearest to that middle. So a wide Spread is aimed where most of the body is, e.g. at the chest rather than at the middle of a figure seen with its arms and legs apart, and the Aim point moves as an Aim narrows the Spread.
2. **Direction:** the shot leaves the middle of the Weapon voxel along the line to the Aim point, turned aside by a random outcome. With a [Probability](../foundation/numbers.md#glossary) of 1/2 it lies at most half the [Spread of the shot](#spread) away from that line, and otherwise more than half of it and at most the whole, and within either every direction is as likely as any other. So half of all shots go into the middle quarter of what the Spread allows.
3. **What it hits:** the shot ends at the first thing that [stops its line](#line-of-fire): the body of a Combatant, which it hits, a Piece, or the ground. It hits any Combatant Able to fight but the shooter, of either side. A shot that nothing stops ends at the rim of the Combat map.
4. **Effects:** a Combatant that is hit takes the [effects of a shot](#effects-of-a-shot).

The [Hit chance](combat.md#combat-rounds-and-results) of a shot is the Probability that the shot hits its target, as [Round down](../foundation/numbers.md#glossary) to thousandths gives it, from 0 to 1000. Nothing is rolled against it: it follows from the Aim point, the Spread of the shot, and what stands in the way, and it tells whoever plays, and the [Tactical AI](tactical-ai.md), what a shot is worth.

A Weapon that throws several shots at once, e.g. a shotgun, has a Weapon handling with `pellets`. Each of its Fires makes that many shots at the one Aim point, each a shot of its own with its own random direction, so that near its target most of them hit and far from it few do. No Aim brings them closer together than the weapon throws them, which is what the `pellet_spread` in the [Spread of a shot](#spread) says. They share the damage of the Weapon: each has the effects of a shot with the [effective weapon damage](agents-spec.md#combatant-attributes) of the shooter divided by `pellets`, and where that leaves no whole number from `lo` to `hi`, its [damage outcome](combat.md#damage-outcome) is `lo`.

E.g., a shot at a target that kneels behind Sandbags is aimed at the middle of the half that shows over them. One that strays low ends in the Sandbags. One that strays high or wide flies on, and hits a Combatant that stands behind the target in its way.

## Effects of a shot

A hit does what a hit of an attack of a [Combat](domain-model.md#combat) does, so that it means the same in both. A shot that hits a Combatant applies these effects to it, in this order:

1. **Damage outcome:** the shot has the [damage outcome](combat.md#damage-outcome) of an attack with the [effective weapon damage](agents-spec.md#combatant-attributes) of the shooter and the `weapon_damage_range` of [CombatParameters](combat.md#combatparameters).
2. **Armor and health:** the current armor of the Combatant falls by the [Armor removed](combat.md#combat-rounds-and-results), and its [current health](agents-spec.md#combatant-attributes) by the [Health removed](combat.md#combat-rounds-and-results).
3. **Evaluation:** the Combatant is dead when its current health is 0. Otherwise it is [Incapacitated](combat.md#combatant-condition-in-a-combat) when that is [too little to fight on](#combatants-out-of-the-fight).

A shot gives no [Experience](agents-spec.md#growth) and spends no [Ammo](combat.md#ammo). What it does to the nerve of those it passes or hits is [the strain of the fight](tactical-strain.md#suppression).

E.g., a Combatant with current health 12 and current armor 4 that is hit with the damage outcome 13 is left with current armor 0 and current health 3.

## Combatants out of the fight

A Combatant can be out of a fight that it lives through. One that is alive is [Incapacitated](combat.md#combatant-condition-in-a-combat) when at least one of these holds, whatever the [Incapacitation condition](combat.md#incapacitation-condition) of a Combat says:

- **Wounds:** its current health is at most `incapacitated_health_share` × its `health`, e.g. at most 3 of 30 at an `incapacitated_health_share` of 0.1.
- **Exhaustion:** it has [dropped from exhaustion](tactical-strain.md#exhaustion-of-a-fight).
- **[Stun](tactical-strain.md#stun):** it is [Unconscious](#held-back).

A Combatant that is dead or Incapacitated is not Able to fight, and stays so until the Tactical combat ends, unless it is only [Unconscious](#held-back). The Tactical action it was making ends without taking effect, it has no Tactical order, it is the target of no shot, and it has no body, so that no shot hits it and none is stopped by it. It stays on the Tile it stood on and holds it no longer: every rule treats that Tile as one on which no Combatant stands, so that no fallen Combatant closes a Doorway.

# Strikes

Beside an opponent a weapon is as good as a club, and who fights better hand to hand wins. A Strike reaches a Combatant of the other side on one of the eight Tiles around the striker to which a Step of the striker that opens no Door could go if nobody stood there. It is made by a Blow, which starts only while the target is there and its Tile lies [in front](#line-of-sight) of the striker, and which hits nobody when the target is no longer there as it takes effect.

A Blow hits with its Strike chance, which is a random outcome of its own:

```text
Strike chance = Round down to thousandths(strike_chance × Attribute factor of the striker's melee_skill / Attribute factor of the target's melee_skill)
```

It is at least `least_strike_chance` and at most `greatest_strike_chance`. It is 1 where the Tile of the striker does not lie in front of the target, since nobody wards off what they do not see coming.

A Blow that hits has the [effects of a shot](#effects-of-a-shot) with an effective weapon damage of `blow_damage`, whatever the Weapon of the striker, and [stuns](tactical-strain.md#stun) its target.

E.g., with a `strike_chance` of 0.5, a striker whose `melee_skill` has the Attribute factor 1.2 hits a target facing it whose own has the Attribute factor 1 with the Strike chance 0.6, and from behind for certain.

# Blasts

A shot reaches only what a straight line reaches, and it leaves the ground as it was. An Explosive does neither: it harms a Combatant behind what shields it, and it takes that shield away. A Combatant sends an Explosive to a Tile by a Release, the Explosive bursts there in a Blast, and the Blast breaks Voxel columns, harms Combatants, and may leave flames. Where a thrown Explosive comes down is the only random outcome of it all.

## Release

How an Explosive gets to where it bursts is its `delivery`, and each of the three asks something else of the ground. A Release starts only while the Combatant carries the Explosive, its weapon is lowered, the Tile it sends the Explosive to lies [in front](#line-of-sight) of it, and that Tile is as the `delivery` asks:

| `delivery` | The Tile | The Blast point |
| --- | --- | --- |
| `thrown` | A Tile of the Combat map that holds no Tile object, at a distance of at most `range` × the [Attribute factor](#attribute-factors) of its `strength`, Round down, from the Tile of the Combatant. It flies in an arc high over every Piece, so the Tile need not be [in sight](#line-of-sight) of the Combatant, e.g. it is thrown over a Wall into the yard beyond it. | The middle of the Tile on which it comes down, on the ground. |
| `launched` | Another Tile of the Combat map, at a distance of at most `range` from the Tile of the Combatant. | Where the first thing stops the straight line from the middle of the Weapon voxel of the Combatant to the middle of the Tile on the ground: a Voxel of a Piece or the body of another Combatant, as either [stops a shot](#line-of-fire), and otherwise the ground at the end of that line. |
| `set` | The Tile the Combatant stands on. | The middle of the Tile, on the ground. |

Nobody throws exactly, so the Tile on which a thrown Explosive comes down is a random outcome, the Throw scatter. Every point that lies, as seen from above, at most this far from the middle of the Tile it is thrown at is as likely as any other:

```text
reach of the Throw scatter = throw_scatter × distance thrown / Attribute factor of throwing_accuracy
```

The distance thrown is that between the Tile of the Combatant and the Tile it throws at. The Explosive comes down on the Tile over which the point lies. Where that Tile holds a Tile object or is none of the Combat map, or where the Tile it is thrown at would not have it [in sight](#line-of-sight), the Explosive strikes something on its way and comes down on the Tile it is thrown at. E.g., with a `throw_scatter` of 0.1, an Explosive that a Combatant with a `throwing_accuracy` of 100 throws 10 Tiles comes down at most 1 Tile from the middle of the Tile it is thrown at, i.e. on that Tile or on one beside it.

A Release lasts the `release_time` of the Explosive. When it takes effect, the Combatant carries one fewer of the Explosive, and the Explosive is under way: its Blast point is settled, by the state that Tick found, and nothing moves it, stops it, or sets it off sooner, whatever becomes of the Combatant that sent it. It bursts once its flight and its `fuse` have passed:

```text
time from the Release to the Blast = Round down(flight_time × distance flown) + fuse
```

The distance flown is the distance along the ground, in Tiles and not rounded, from the middle of the Weapon voxel of the Combatant to the Blast point, and a `set` Explosive flies no time. E.g., a Combatant throws an Explosive with a `flight_time` of 8 and a `fuse` of 60 at the Tile 5 columns east of its own: the Explosive lands 40 Ticks after the Release took effect, and bursts 100 Ticks after it.

## Blast

A Blast acts on everything near its Blast point, and near is measured along the ground: a distance of a Blast is the distance between two points as seen from above, in Tiles and not rounded, whatever their heights. So a Blast breaks a Wall from the ground to its top. It takes effect in the Tick in which its Explosive bursts, after the Fires of that Tick, in these steps, and where several Explosives burst in one Tick, each step is made for all of them before the next:

1. **Breaking:** every Voxel column whose middle lies at most `breach_radius` from the Blast point breaks. Then each Piece of which more than half of the Voxel columns are broken, by this Blast or by earlier ones, falls: its other Voxel columns break too. A Piece of which no Voxel column stands is on the Combat map no more, so its Edge holds no Edge piece, or its Tile no Tile object.
2. **Harm:** each Combatant Able to fight, of either side, the middle of whose body lies less than `blast_radius` from the Blast point is harmed, the more the nearer it is and the more of it the Blast reaches:

   ```text
   damage outcome = Round down(damage × (1 − distance / blast_radius) × Voxels reached / Voxels of its body)
   ```

   A Voxel of its body is reached when no Voxel of a Piece [stops](#line-of-fire) the straight line from the Blast point to the middle of that Voxel, with the Pieces as the first step left them. No body stops such a line, and a Blast point inside a body reaches all of it. A damage outcome above 0 has the Armor and health and the Evaluation of the [effects of a shot](#effects-of-a-shot).

3. **Flames:** the Blast of an Explosive with a `burn_radius` leaves [Burning Tiles](#burning-tiles).

E.g., an Explosive with a `breach_radius` of 1.15 that bursts in the middle of a Tile breaks every Voxel column of the four Edge pieces of that Tile, the farthest of which is at most 0.76 away. It also breaks more than half of the Voxel columns of a Wall that runs out from a corner of that Tile, which therefore falls. With a `damage` of 40 and a `blast_radius` of 3.5, a Combatant that stands 2 Tiles to the east in the open takes Round down(40 × (1 − 2 / 3.5)) = 17. Behind a Half-wall on the west Edge of its Tile it takes less, since the Blast point lies low: where the Half-wall hides 190 of the 315 Voxels of its body, it takes Round down(40 × (1 − 2 / 3.5) × 125 / 315) = 6.

## Burning Tiles

Flames close ground for a time, which neither a shot nor a Blast does. A Tile burns when its centre lies at most `burn_radius` from the Blast point and the flames reach it. They start on the Tile of the Blast point, i.e. the Tile over which that point lies, or, for a point on an Edge or on a Tile object, the Tile over which the Explosive came to it. From there they go from one such Tile to the next that shares an Edge with it, and stop where a wall would: they cross only an Edge that holds no Edge piece or one whose Sight is Open, and they enter no Tile that holds a Tile object, with the Pieces as the first step of the Blast left them. Each Tile so reached is a Burning Tile from that Tick until `burn_time` later, and one that burns already burns until the later of its two ends.

- **Burns:** in each Tick whose time is a multiple of `burn_interval`, after the Blasts of that Tick, each Combatant Able to fight that stands on a Burning Tile takes a damage outcome of `burn_damage`, with the Armor and health and the Evaluation of the effects of a shot.
- **Steps:** a Step goes to a Burning Tile only from a Burning Tile, so that a Combatant caught in flames gets out through them, and none walks in.
- **Doors:** a Door that is no Open Door, on an Edge of a Tile that has burned for `door_burn_time`, burns through: all its Voxel columns break.

# Tactical orders

A Combatant is told what to achieve and not each thing to do: a Tactical order names an end, and the Combatant makes the Tactical actions that lead there, one after another. A Combatant has at most one Tactical order, and one that has none waits. A Tactical order ends when it is carried out or when it fails.

| Tactical order | Names | The Combatant makes | Ends | Fails |
| --- | --- | --- | --- | --- |
| Go to | A Tile and a Step type | A Lean back when it has a Lean, a Stand up when it is Kneeling, a Raise when its weapon is lowered and the Step type is the Cautious step, or a Lower when its weapon is raised and the Step type is another, then the Steps of a Path of that Step type and of the least time from its Tile to that Tile, which is found again before each Step. | When it stands on the Tile. | When no Path leads to the Tile. |
| Shoot | A target and a Shot type that its Weapon handling offers | Rotations the shorter way round until the Tile of the target lies in front of it, a Raise when its weapon is lowered, then the Aim, the Fires, and the Recover. It stays Kneeling or not, and keeps its Lean, as it is. | After the Recover. | When the Aim cannot start, or is broken off. |
| Strike | A target | Rotations the shorter way round until the Tile of the target lies in front of it, then the [Blow](#strikes). Its body and its weapon stay as they are. | After the Blow. | When the Blow cannot start. |
| Face | A Facing, whether to be Kneeling, and a Lean or none | A Lean back when it has a Lean other than the one named, a Kneel or a Stand up when it is not as named, Rotations the shorter way round until it has the Facing, a Raise when its weapon is lowered, then a Lean out when a Lean is named that it has not. | When it is as named and its weapon is raised. | When the rules do not allow the Lean out. |
| Use explosive | An Explosive it carries and a Tile | Rotations the shorter way round until the Tile lies in front of it, a Lower when its weapon is raised, then the [Release](#release). Its body stays as it is. | When the Release has taken effect. | When the Release cannot start. |

A Combatant that is given a Tactical order drops the one it has. The Tactical action it is making goes on where the new Tactical order would have it start that same Tactical action, e.g. a Raise under way when it is given a Shoot. Otherwise it is broken off where that is allowed, and takes effect first where it is not; a Fire is still followed by its Recover.

E.g., a Combatant that stands with its weapon raised and has a Doorway in sight needs only the Aim for a shot at a Combatant that steps into the Doorway, while that Combatant needs a Raise and an Aim after a Standard step, and only the Aim after a Cautious step.

# Held back

A fight can keep a Combatant from what it would otherwise do, for a while and in four ways. [Tactical Strain](tactical-strain.md) says when each starts and ends:

- **Winded:** where its Go to names the Sprint step, the Combatant makes Standard steps.
- **Ducking:** the Combatant does not [kneel up](#bodies). It starts no Aim, no Lean out, and, but for a Go to, no Stand up, and one of these that it is making is broken off when its Ducking starts. While it has no Go to, it makes a Lean back when it has a Lean and a Kneel when it is not Kneeling before anything else. A Shoot or a Face that waits for one of these does not fail, and goes on once the Combatant is Ducking no more.
- **Unnerved:** the Combatant drops its Tactical order and takes none, neither from a Tactical input nor from the [Tactical AI](tactical-ai.md). What it does instead is its own.
- **Unconscious:** the Combatant is Incapacitated, so it is [out of the fight](#combatants-out-of-the-fight) until it comes to. It is then Able to fight again on the Tile on which it lies, Kneeling, with its weapon lowered, no Lean, and no Tactical order.

E.g., a Combatant that kneels up behind a Half-wall to shoot and comes to be Ducking is 17 Voxels high instead of 20 from then on, so that less of it shows over the Half-wall, and it shoots at nobody.

# Tactical inputs

A Tactical combat is steered from outside, and what was done to it is kept, so that it is played again from its start. A Tactical input is made on a state, between two Ticks, by whoever plays the Tactical combat, for either side. One that the rules do not allow is rejected and changes nothing. Besides [Place and Begin](#placement), which are made only during Placement, the Tactical inputs are made only in the fight:

- **Order:** gives one Combatant that is Able to fight and not Unnerved a Tactical order, or takes from it the one it has.
- **Start retreat:** starts the [retreat of the Agents' side](#end-of-a-tactical-combat).
- **Cancel retreat:** ends it.

# End of a Tactical combat

A Tactical combat ends the moment one side can no longer fight, when the Agents have left the ground, or when it has gone on too long. After each Tick these checks are made in this order, and the first that holds ends it with its [Combat outcome](combat.md#combat-rounds-and-results), which is final:

1. **Won:** no [Enemy](domain-model.md#combat) is Able to fight.
2. **Wiped:** no [Agent](domain-model.md#agency-and-agents) is Able to fight.
3. **Retreated:** the Agents' side is retreating, and every Agent Able to fight stands on a Tile of the Starting area of the Agents' side and makes no Step, so the Agents retreat from where they came in.
4. **Out of time:** the time of the Tactical combat is `time_limit`. The Combat outcome is Retreated.

The Agents' side is retreating from the Tick in which its retreat starts until a Cancel retreat input ends it. After its end a Tactical combat takes no Tactical input, and no time passes in it.

# Tactical log

What happened is kept with the state, so that a Tactical combat is read back from its state alone. The Tactical log holds these, each with its time and in the order in which they happened:

- **Fires:** every Fire, with its shooter, its target, the Tile on which the side of its shooter took the target to stand, and its Shot type. One that made a shot also has the Spread and the Hit chance of the shot and, for each shot it made, the point at which that shot ended and what it hit there: its target, another Combatant, a Piece, the ground, or nothing. Where a shot hit a Combatant, it has the damage outcome, the Armor removed, the Health removed, and whether that wound left the Combatant dead or Incapacitated.
- **Blows:** every Blow, with its striker, its target, and its Strike chance, or that the target was no longer there. Where it hit, it has what a Fire has for a Combatant that its shot hit, and how much it [stunned](tactical-strain.md#stun) that Combatant.
- **Releases:** every Release that took effect, with its Combatant, its Explosive, the Tile the Explosive was sent to, and the Tile on which a thrown one comes down.
- **Blasts:** every Blast, with its Explosive, the Combatant that sent it, its Blast point, each Piece of which it broke a Voxel column, with whether that Piece fell, each Combatant it harmed or stunned, with what a Fire has for a Combatant that its shot hit and how much it stunned that Combatant, and how many Tiles it set burning.
- **Burns:** every burn of a Combatant on a Burning Tile, with the Armor removed, the Health removed, and whether it left that Combatant dead or Incapacitated.
- **Tactical inputs:** every Tactical input from Begin on.
- **The end:** the Combat outcome.

A Tactical combat is also played again from its state:

- **Seed:** whoever starts a Tactical combat supplies its seed, text that is a permitted [Campaign seed](../foundation/determinism-and-randomness.md#campaign-seed). Every random outcome of the Tactical combat derives from the seed alone, with the distribution its rule states.
- **Played again:** the state at the start of Placement follows from every later state, which holds the Combat map, the parameter values, and each Combatant as it was supplied. Making again from that start the Tactical inputs the state holds, each at its time, gives each state the Tactical combat went through, and last the state itself.

# WeaponHandling

How a Weapon handles in a Tactical combat is content of its own, apart from what a Combat reads of the Weapon, so that either is tuned without the other. Each Weapon handling is one GDR of Type WeaponHandling, in `weapon_handlings.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. No two name the same Weapon. Each time is a whole number of Ticks, at least 1 and at most 10,000, and each other number has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `weapon` | A reference to the [Weapon](combat.md#weapon) it describes. | [Combatants](#combatants) |
| `raise` | How long a Raise of the Weapon lasts. | [Shots](#shots) |
| `lower` | How long a Lower of the Weapon lasts. | [Shots](#shots) |
| `recover` | How long a Recover with the Weapon lasts. | [Shots](#shots) |
| `start_spread` | The Spread, in degrees, of the Weapon when it is not settled, for a shooter whose `shooting_accuracy` is `reference_attribute`: more than 0 and at most 90. | [Spread](#spread) |
| `best_spread` | The Spread, in degrees, below which no Aim of such a shooter brings the Weapon: more than 0 and at most `start_spread`. | [Spread](#spread) |
| `aim_half_time` | The time of an Aim in which the part of the Spread above the best halves, at a pace of 1. | [Spread](#spread), [Shot types](#shot-types) |
| `kick` | The degrees by which a Fire widens the Spread, at least 0. | [Spread](#spread) |
| `tracking` | How well the Weapon follows a target that crosses the view: the crossing, in degrees for each Time Unit, at which an Aim narrows the Spread at half its pace. More than 0. | [Spread](#spread) |
| `range` | The distance, in Tiles, within which the [Tactical AI](tactical-ai.md) brings the Weapon to bear: a whole number of at least 1. No rule of a shot reads it, and the Tactical AI brings no Weapon to bear past the Sight range of the Combatant that has it. | [Tactical AI](tactical-ai.md#pull) |
| `shot_types` | The Shot types the Weapon offers: a list of at least one of `hip_shot`, `snap_shot`, `aimed_shot`, `scoped_shot`, `burst`, and `full_auto`, each at most once. | [Shot types](#shot-types) |
| `weight` | What the Weapon weighs with what goes with it, in kilograms, at least 0. | [Load](tactical-strain.md#load) |
| `pellets` | Optional: how many shots one Fire of the Weapon makes: a whole number from 2 to 30. A Weapon whose Weapon handling has none makes one. | [What a shot hits](#what-a-shot-hits) |
| `pellet_spread` | Present exactly when `pellets` is: the least Spread, in degrees, of each of those shots, more than 0 and at most 90. | [Spread](#spread) |

# Explosive

Which Explosives a Game build has, and how far each reaches, is content, so that one is tuned or added without a change of rule. Each Explosive is one GDR of Type Explosive, in `explosives.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each time is a whole number of Ticks, at least 0 and at most 10,000, and each other number has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `name` | The display name of the Explosive, e.g. "Frag grenade". It is non-empty text. | No rule |
| `delivery` | How it gets to its Blast point: `thrown`, `launched`, or `set`. | [Release](#release) |
| `range` | Present exactly when `delivery` is not `set`: the greatest distance, in Tiles, of the Tile it is sent to, a whole number from 1 to 100. | [Release](#release) |
| `release_time` | How long its Release lasts, at least 1. | [Release](#release) |
| `flight_time` | Present exactly when `delivery` is not `set`: the time it flies for each Tile of the distance flown. | [Release](#release) |
| `fuse` | The time from the end of its flight to its Blast. | [Release](#release) |
| `breach_radius` | The distance, in Tiles, within which its Blast breaks Voxel columns, from 0 to 20. | [Blast](#blast) |
| `blast_radius` | The distance, in Tiles, within which its Blast harms Combatants: more than 0 and at most 20. | [Blast](#blast) |
| `damage` | The damage outcome of its Blast for a Combatant at the Blast point that it reaches whole: a whole number from 0 to 1,000. | [Blast](#blast) |
| `stun` | Optional: how much its Blast stuns a Combatant at the Blast point that it reaches whole: a whole number from 1 to 1,000. | [Stun](tactical-strain.md#stun) |
| `weight` | What it weighs, in kilograms, at least 0. | [Load](tactical-strain.md#load) |
| `burn_radius` | Optional: the distance, in Tiles, within which its Blast leaves flames, more than 0 and at most 20. | [Burning Tiles](#burning-tiles) |
| `burn_time` | Present exactly when `burn_radius` is: how long those Tiles burn, at least 1. | [Burning Tiles](#burning-tiles) |
| `blast` | How its flight and its Blast look and sound to whoever watches the Tactical combat: `frag`, `incendiary`, `rocket`, `charge`, or `flash`. | No rule |

# TacticalCombatParameters

How long a Tactical action lasts, what widens and narrows a Spread whatever the Weapon, and what flames do is content, so that the pace of a Tactical combat is tuned without a change of rule. One GDR of Type TacticalCombatParameters, in `tactical_combat_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each property that is a time is a whole number of Ticks, and each of them but `time_limit` is at most 10,000; each other property has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `cautious_step` | The Cautious step. | [Step](#step) |
| `standard_step` | The Standard step. | [Step](#step) |
| `sprint_step` | The Sprint step. | [Step](#step) |
| `door_opening_time` | What opening a Door adds to the time of its Step, at least 0. | [Step](#step) |
| `rotation_time` | The time of a Rotation, at least 1. | [Tactical actions](#tactical-actions) |
| `kneel_time` | The time of a Kneel, at least 1. | [Kneeling and Lean](#kneeling-and-lean) |
| `stand_up_time` | The time of a Stand up, at least 1. | [Kneeling and Lean](#kneeling-and-lean) |
| `lean_time` | The time of a Lean out and of a Lean back, at least 1. | [Kneeling and Lean](#kneeling-and-lean) |
| `hip_shot` | The Hip shot. | [Shot types](#shot-types) |
| `snap_shot` | The Snap shot. | [Shot types](#shot-types) |
| `aimed_shot` | The Aimed shot. | [Shot types](#shot-types) |
| `scoped_shot` | The Scoped shot. | [Shot types](#shot-types) |
| `burst` | The Burst. | [Shot types](#shot-types) |
| `full_auto` | The Full auto. | [Shot types](#shot-types) |
| `burst_interval` | The time of each Fire of a Shot type after its first, at least 1. | [Shot types](#shot-types) |
| `scoped_sight_angle` | The degrees to either side of the direction to its target in which Tiles lie in front of a shooter during the Aim of a Scoped shot: more than 0 and at most 60. | [Line of sight](#line-of-sight) |
| `sight_range` | The Sight range, in Tiles, of a Combatant whose `perception` is at most `reference_attribute`: a whole number of at least 1. | [Line of sight](#line-of-sight), [Line of fire](#line-of-fire) |
| `reference_attribute` | The Attribute whose Attribute factor is 1, so that every number of the content holds as it is authored: a whole number of at least 1. | [Attribute factors](#attribute-factors) |
| `attribute_exponent` | The power to which an Attribute over the `reference_attribute` is raised to give its Attribute factor: more than 0 and at most 1. | [Attribute factors](#attribute-factors) |
| `incapacitated_health_share` | The share of its `health` at or below which the current health of a Combatant leaves it Incapacitated: at least 0 and less than 1. | [Combatants out of the fight](#combatants-out-of-the-fight) |
| `kneeling_aim_factor` | What the pace of the Aim of a Kneeling shooter is multiplied by, at least 1. | [Spread](#spread) |
| `kneeling_kick_factor` | What the `kick` of the Fire of a Kneeling shooter is multiplied by, from 0 to 1. | [Spread](#spread) |
| `unseen_attacker_spread` | What the Spread of the shot of an Unseen attacker is multiplied by: more than 0 and at most 1. | [Spread](#spread) |
| `unspotted_spread` | What the Spread of a shot at a target that is not Spotted is multiplied by, at least 1. | [Spread](#spread) |
| `unsteadiness_half_time` | The time in which the part of an Unsteadiness above 1 halves, at least 1. | [Unsteadiness](#unsteadiness) |
| `blow_time` | The time of a Blow, at least 1. | [Strikes](#strikes) |
| `blow_damage` | What a Blow that hits has as its effective weapon damage: a whole number of at least 0. | [Strikes](#strikes) |
| `strike_chance` | The Strike chance of a Combatant against one that fights hand to hand as well as it does, from 0 to 1. | [Strikes](#strikes) |
| `least_strike_chance` | The least Strike chance, from 0 to `strike_chance`. | [Strikes](#strikes) |
| `greatest_strike_chance` | The greatest Strike chance, from `strike_chance` to 1. | [Strikes](#strikes) |
| `throw_scatter` | How far, in Tiles for each Tile of the distance thrown, a thrown Explosive comes down from where it is thrown at the most, from 0 to 1. | [Release](#release) |
| `burn_interval` | The time from one burn of a Combatant on a Burning Tile to the next, at least 1. | [Burning Tiles](#burning-tiles) |
| `burn_damage` | The damage outcome of a burn: a whole number of at least 0. | [Burning Tiles](#burning-tiles) |
| `door_burn_time` | How long a Tile burns before a Door on one of its Edges burns through, at least 1. | [Burning Tiles](#burning-tiles) |
| `time_limit` | The time at which a Tactical combat ends whatever its state, at least 1. | [End of a Tactical combat](#end-of-a-tactical-combat) |

Each of `cautious_step`, `standard_step`, and `sprint_step` has these properties:

| Property             | Meaning                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `step_time`          | The time of a straight Step of the Step type, at least 1.               |
| `diagonal_step_time` | The time of a diagonal Step of the Step type, at least its `step_time`. |
| `unsteadiness`       | The Unsteadiness that a Step of the Step type leaves, at least 1.       |

Each time of the Standard step is at most that of the Cautious step and at least that of the Sprint step.

Each of `hip_shot`, `snap_shot`, `aimed_shot`, `scoped_shot`, `burst`, and `full_auto` has these properties:

| Property | Meaning |
| --- | --- |
| `aim` | How long the Aim of the Shot type lasts, in `aim_half_time`s of the Weapon handling: a whole number from 0 to 20. |
| `fires` | How many Fires follow that Aim: a whole number from 1 to 50. |

# Tactical combat in the Session API

A Tactical combat reads no Campaign and changes none, so operations of `session.combatSimulator` serve it, on the terms of a [Detached Combat without a Current campaign](combat.md#detached-combat-without-a-current-campaign). None of them keeps anything: the caller holds the state and hands it back.

- **`getWeaponHandlings()`** returns every [WeaponHandling](#weaponhandling) of the Game build with all its properties, in their authored order.
- **`getExplosives()`** returns every [Explosive](#explosive) of the Game build with all its properties, in their authored order.
- **`getCombatantArchetypes()`** returns every [CombatantArchetype](attributes.md#combatantarchetype) of the Game build with all its properties, in their authored order, for whoever supplies the Combatants of a Tactical combat.
- **`getTacticalCombatTeams()`** returns every [TacticalCombatTeam](attributes.md#tacticalcombatteam) of the Game build with all its properties, in their authored order.
- **`getTacticalCombatParameters()`** returns the [TacticalCombatParameters](#tacticalcombatparameters) of the Game build with all its properties.
- **`startTacticalCombat(setup)`** returns the state of a new Tactical combat at the start of Placement. `setup` holds a Combat map as a value with the properties of a [CombatMap](#combatmap), so that a Combat map that is not content can be fought on, the [Combatants](#combatants) of each side in their order, and the [seed](#tactical-log). It may also hold Weapon handlings, each as a value with the properties of a WeaponHandling, and TacticalCombatParameters as a value with all its properties, which stand for that Tactical combat in place of those of the Game build, so that a value is tried before it becomes content. It rejects a Combat map that is not valid, Combatants that the rules for them do not allow, a seed that is not permitted, and a value that its GDR would not permit.
- **`applyTacticalInput(state, input)`** returns the state that the Tactical input leaves, or rejects it and says why.
- **`advanceTacticalCombat(state, ticks)`** returns the state after that many Ticks have passed, or the state at the end of the Tactical combat when it ends first. The same state and number of Ticks give the same state, whatever happened in between.
- **`getTacticalPath(state, combatant, tile, stepType)`** returns the Path of the least time that a Go to of the Combatant to `tile` with the Step type would start along, with its time, or that none leads there.
- **`getTacticalShots(state, combatant, tile)`** returns each shot the Combatant would have from `tile`, with both Combatants as they are but the shooter on `tile`: for each Combatant of the other side of which its side has a [Contact](#contacts) and to which it would have a Line of fire, and each Shot type its Weapon handling offers, the time of its Aim, the Spread and the Hit chance of each of its Fires, the distance, whether the shooter would be an Unseen attacker, and the least and the greatest damage outcome of a hit. The Spreads are those of an Aim that starts in this Tick at a target that makes no Step, with the weapon settled as it is where `tile` is the Tile of the Combatant, and settled on no target with an Unsteadiness of 1 elsewhere.
- **`getTacticalOutlook(state, combatant, tile)`** returns what would hold for the Combatant on `tile`, with its body as it is: for each of the four sides of the Tile, the greater of the [top](#pieces) of the Edge piece on its Edge and the top of the Tile object on the Tile beyond it, and whether the rules allow a Lean out across it; and each Combatant of the other side that is Able to fight and would have a Line of fire to it, with the share of its body that one would see and whether the Tile lies in front of that one.
- **`getTacticalBodies(state)`** returns, for each Combatant, what follows from its body by the rules and the state does not hold: whether it kneels up, or would while Kneeling on its Tile, how high its body is, its Unsteadiness in this Tick, and, from the start of an Aim to the end of the Recover after it, the Spread that a Fire would give a shot in this Tick and the Aim point of such a shot. During an Aim it also returns the Spread that a Fire would have given a shot in the Tick in which the Aim started, and the one that the first Fire will give its shot, were the target to make no Step and nothing else that the Spread depends on to change until then. So whoever shows a Tactical combat draws a body and an Aim by the rules and forms none of them again.
- **`getBodyVoxels(facing, kneeling, kneelsUp, lean, figure)`** returns the Voxels of the [body](#bodies) of a Combatant with that Facing that stands, is Kneeling, or kneels up, with that Lean or none, and whose `figure` says what it wears, in which of the three ways it holds its weapon, and whether the weapon is raised: each Voxel by its place from the middle of the Tile of the Combatant, and the Weapon voxel of that body.
- **`getPieceBreaking(combatMap, broken, point, breachRadius)`** returns what the first step of a [Blast](#blast) with that `breach_radius` at `point` would do on a Combat map that is handed in as a value with the properties of a CombatMap, with the Voxel columns of its Pieces that are broken already: each Piece of which Voxel columns would break, with those Voxel columns and whether the Piece would fall. So a Piece is broken by the rules where no Tactical combat runs.
- **`getTacticalBlast(state, combatant, explosive, tile)`** returns what a Use explosive of the Combatant with the Explosive at `tile` would bring, were its Release to take effect in this Tick, the Explosive to come down on `tile` itself, and to burst in it. It says whether the rules would let that Release start once the Combatant has turned toward `tile` and lowered its weapon, and why not where they would not. Where they would, it returns the Blast point, the time from the Release to the Blast, each Piece of which Voxel columns would break, with those Voxel columns and whether the Piece would fall, each Combatant Able to fight that would be harmed or stunned, with its damage outcome and how much it would be stunned, and the Tiles that would burn.
- **`getSightTiles(state, who)`** returns the Line of sight of `who`, which is one Combatant or one side: every Tile in sight of the Combatant, or of at least one Combatant of the side, each with the number of them that have it in sight and the greatest [Detection chance](tactical-detection.md#detection-chance) that one of these has there for a Combatant with a `stealth` of 100 that makes a Standard step in the open.
- **`getSightLines(state, combatant)`** returns the Sight lines of the Combatant: each Combatant of the other side that one joins it to, with whether only the Combatant has the other in sight, only that one has it in sight, or each has the other in sight.
- **`getTacticalStateAt(state, time)`** returns the state the Tactical combat had at `time`, a time from 0 to the time of `state`, [played again](#tactical-log) from its start.
- **`getShotPicture(state, shooter, target, spreads, aimPoint)`** returns where shots of the Combatant `shooter` at the Combatant `target` would end, with the shooter as it is, turned toward the target as an Aim turns it, and the Combatants of the other side as its side [knows them](#contacts). It rejects a target of which that side has no Contact. It returns, for each Spread of a shot in `spreads`, the Aim point, which is `aimPoint` where one is given, a point of the Combat map, and otherwise the [Aim point](#what-a-shot-hits) of the rules for a shot of that Spread, and the [Probability](../foundation/numbers.md#glossary), Round down to thousandths, that a shot ends at the target, which is its Hit chance, at another Combatant, at a Piece, and at the ground or at the rim of the Combat map. Where no `aimPoint` is given and the shooter sees nothing of the target, it says so instead.
- **`getAimSpreads(handling, parameters, shooter, ticks)`** returns the Spread of the shot that a Fire would make after each Tick of an Aim, from 0 to `ticks` Ticks, and the time of the Raise before the Aim. `handling` is a value with the properties of a WeaponHandling, and `parameters` one with those of TacticalCombatParameters. `shooter` gives the `shooting_accuracy` of an unhurt shooter whose weapon is lowered and settled on no target, whether it is Kneeling, and the Step type of a Step that took effect as its Raise began, or none; a shooter whose Step was a Cautious step has its weapon raised and makes no Raise. It also gives the Steps of the target: none, or Steps of one Step type square to the line from the shooter at a distance in Tiles, whose crossing is the angle between the centres of two Tiles side by side at that distance divided by the time of the Step in Time Units.
- **`getVolleys(handling, parameters, shooter, shotType, span, lowered)`** returns what the shooter of `getAimSpreads` makes with the Shot type in `span` Ticks at a target that stays: its Raise, then Volleys one after another, each an Aim, its Fires, and its Recover. Each Volley after the first aims at the same target from the Spread the one before it left, or, where `lowered` is true, follows a Lower and a Raise and aims from a weapon settled on no target. It returns the Spread of the weapon times the Unsteadiness of the shooter in each Tick, and each Fire with its time, its Volley, and the Spread of its shot, leaving out a Fire that would fall after `span`.
- **`getHitCounts(hitChances)`** returns, for shots that each hit or miss apart from the others, each with its Hit chance, e.g. the shots of one Volley at a target that stays, the Probability that exactly k of them hit and that at least k of them hit, for each k from 0 to their number.

Each time of these operations is a whole number of Ticks. During [Placement](#placement) neither side has noticed anything yet, so there an operation that reads what a side knows reads every Combatant as it is.

# TODOs

- TODO (later): What becomes of an Incapacitated Agent when the Agents retreat.
- TODO (later): A Combatant whose Weapon has no Weapon handling, e.g. one armed with a knife alone, and a Blow that is as good as its Weapon.
- TODO (later): Ammo that the shots of a Tactical combat spend.
- TODO (later): A Combatant that lies prone.
- TODO (later): A shot that goes through a Piece or a body, and a Voxel column that a shot breaks, e.g. the shot of a rail gun.
- TODO (later): Tactical combat in a Campaign.
- TODO (later): The look of a kind of Piece as a 3D model that the Game designer imports from Tripo as a glTF file, drawn over its Voxels.
