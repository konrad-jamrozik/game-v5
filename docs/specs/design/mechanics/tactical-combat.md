# Tactical Combat

| Metadata | Value |
| --- | --- |
| Spec ID | TCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Tactical combat: the Combat map it is fought on, with its Tiles, Edges, Pieces, and Starting areas; Placement, Tactical rounds, and Tactical actions; Time Units, Move, and Rotation; Line of sight, cover against a Tile, and the Cone; and the CombatMap GDRs and the TacticalCombatParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Combat](domain-model.md#combat), where a Combatant stands means nothing: every Combatant can attack every opponent. A Tactical combat gives the clash a place. It is fought on a Combat map, where the ground decides whom a Combatant can reach, what it sees, and what shields it.

A Combat map is a grid of square Tiles, and everything that shapes the ground is a Piece. A Piece stands either on the Edge between two Tiles, as a Wall does, or on a Tile, as Sandbags do. Standing on Edges keeps walls thin, and each kind of Piece says for itself what it does to movement, to sight, and to an attack that crosses it.

On that ground the two sides act one after the other. Each Combatant pays for what it does from one supply of Time Units, fresh in every Tactical round, so that going far and looking another way compete. Where it then stands and which way it faces decide what it sees and what shields it.

Tactical combat stands beside Combat and changes nothing of it. No [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is decided by one: it is being built in a tool of the Game designer, starting from the ground.

# Glossary

## Combat map

The ground of a Tactical combat and its parts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical combat | An armed clash between Agents and Enemies on a Combat map, in which where each [Combatant](domain-model.md#combat) stands decides what it can do and what protects it. | Combat V2; positional Combat |
| Combat map | The ground a Tactical combat is fought on: a rectangle of Tiles, the Pieces that stand on it, and one Starting area for each side. | Battle map; level |
| Tile | One square of a Combat map, 1 metre on a side. | Cell; square, naming a Tile |
| Edge | One side of a Tile: the line between two neighbouring Tiles, or between a Tile and the rim of the Combat map. | Boundary or border, naming an Edge |
| Starting area | The Tiles of a Combat map on which the Combatants of one side stand when a Tactical combat starts. | Spawn area; deployment zone |

## Pieces

What stands on a Combat map and shapes the ground.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Piece | Something that stands on a Combat map and acts on movement, on sight, or on an attack: an Edge piece or a Tile object. |  |
| Edge piece | A Piece that stands on an Edge and acts on what crosses that Edge. |  |
| Tile object | A Piece that stands on a Tile and fills it, so that no Combatant stands there. | Obstacle |
| Wall | An Edge piece of full height that nothing passes and nothing is seen through. |  |
| Wall with window | A Wall with an opening that a Combatant sees and attacks through but cannot pass. | Window, naming the Edge piece |
| Door | An Edge piece that a Combatant passes and that hides what is behind it. |  |
| Doorway | An opening in a line of Walls that is passed and seen through, e.g. where a Door was taken out. |  |
| Half-wall | An Edge piece 1 metre high that a Combatant sees and attacks over but cannot pass, e.g. a concrete barrier. | Low wall; barrier, naming the Edge piece |
| Sandbags | A Tile object 1 metre high that a Combatant sees and attacks over. |  |
| Full cover | The greater of the two protections a Piece gives a Combatant beside it against an attack that crosses the Piece. | High cover; heavy cover |
| Half cover | The lesser of the two protections a Piece gives a Combatant beside it against an attack that crosses the Piece. | Low cover; light cover; partial cover |

## Play

How a Tactical combat goes from its start, one decision at a time.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical action | One thing done in a Tactical combat, which takes effect at once and turns the state of the Tactical combat into its next state, e.g. a Move. |  |
| Placement | The opening part of a Tactical combat, before its first Tactical round, in which the Combatants of each side are put on Tiles of the Starting area of their side. | Deployment, naming Placement |
| Tactical round | One pass of a Tactical combat after Placement: the Tactical phase of the Agents' side, then that of the [Enemies' side](combat.md#combatant-condition-in-a-combat). | Round or Combat round, naming a Tactical round |
| Tactical phase | The part of a Tactical round in which the Combatants of one side act, in any order and each any number of times. | Agents' phase or Enemies' phase, naming a Tactical phase |
| Time Unit | The unit in which the cost of a Tactical action is counted; its abbreviation is TU. | Action point; AP |
| Maximum Time Units | The Time Units a Combatant has at the start of each Tactical phase of its side. |  |
| Tactical speed | The whole number of a Combatant that says how much it gets done in one Tactical phase: its Maximum Time Units follow from it. |  |

## Position and sight

Where a Combatant stands, where it goes, and what it sees.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Facing | The direction a Combatant looks toward: north, north-east, east, south-east, south, south-west, west, or north-west. | Heading; orientation |
| Step | The going of a Combatant from its Tile to one of the eight Tiles around it: a straight Step to a Tile that shares an Edge with it, or a diagonal Step to a Tile that shares only a corner with it. |  |
| Path | A sequence of Steps, each from the Tile that the Step before it reached. | Route |
| Move | The Tactical action by which a Combatant goes along a Path. |  |
| Rotation | The Tactical action by which a Combatant takes another Facing where it stands. | Turn, naming a Rotation |
| Open Door | A Door that a Combatant has stepped through in the Tactical combat. |  |
| Line of sight | What two Tiles have when the straight line between their centres is not blocked: a Combatant on one sees a Combatant on the other. | LOS |
| Cone | The Tiles a Combatant looks into: those in a direction at most 60° away from its Facing. | Field of view; view cone |

# Tiles and Edges

A Combat map measures the ground in Tiles, so that every distance, reach, and line on it is counted the same way. It is a rectangle `width` Tiles from west to east and `height` Tiles from north to south. A Tile is 1 metre on a side, the room one standing Combatant takes, so a distance in Tiles is a distance in metres.

Each Tile has four Edges, toward north, east, south, and west. Two neighbouring Tiles share the Edge between them, and an Edge on the rim of the Combat map belongs to one Tile. An Edge holds at most one Edge piece, and a Tile at most one Tile object.

# Pieces

A Piece is what makes one place on a Combat map differ from another. Each kind of Piece answers three questions for itself, so that a new kind, e.g. a crate, adds a row to the table below and changes no rule:

- **Movement:** whether a Combatant passes it: across the Edge of an Edge piece, or onto the Tile of a Tile object.
- **Sight:** whether a Combatant sees and attacks along a straight line that crosses it.
- **Cover:** the protection it gives a Combatant on a Tile beside it against an attack that crosses it. An Edge piece is beside the two Tiles of its Edge, and a Tile object beside the four Tiles that share an Edge with its Tile.

| Piece            | Stands on | Movement | Sight   | Cover      | Letter |
| ---------------- | --------- | -------- | ------- | ---------- | ------ |
| Wall             | Edge      | Blocked  | Blocked | Full cover | `W`    |
| Wall with window | Edge      | Blocked  | Open    | Half cover | `N`    |
| Door             | Edge      | Open     | Blocked | Full cover | `D`    |
| Doorway          | Edge      | Open     | Open    | None       | `O`    |
| Half-wall        | Edge      | Blocked  | Open    | Half cover | `H`    |
| Sandbags         | Tile      | Blocked  | Open    | Half cover | `S`    |

The Letter is the character that stands for the Piece in a [CombatMap](#combatmap). A Door stands closed on a Combat map, and its row describes it closed.

# Starting areas

Each side needs ground of its own to stand on before the first attack. A Combat map has two Starting areas, one for the [Agents' side](combat.md#combatant-condition-in-a-combat) and one for the [Enemies' side](combat.md#combatant-condition-in-a-combat). A Tile belongs to at most one Starting area, and a Tile that holds a Tile object to neither.

# Valid Combat maps

A Combat map that leaves a side nowhere to stand, or walls part of the ground off, cannot be fought on. A Tile is open when it holds no Tile object, and one open Tile is reached from another by going from open Tile to open Tile, each time to one that shares an Edge with the last, across an Edge whose Edge piece, if any, has Movement Open. A Combat map is valid when both of these hold:

- **Room to stand:** each Starting area has at least 8 Tiles.
- **One ground:** every open Tile is reached from every other open Tile.

# CombatMap

Which Combat maps a [Game build](../foundation/core-concepts.md#game-build-and-content) offers is content, so each is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatMap, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout). It serves the Display content purpose: no rule of a [Campaign](../foundation/core-concepts.md#campaign-and-session) reads it. The file draws the Combat map as text, one character for each Tile or Edge, so that the Content designer reads the layout off the file. Rows run from north to south, and the characters of a row from west to east.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combat map, e.g. "Compound". It is non-empty text. |
| `width`, `height` | The [size of the Combat map](#tiles-and-edges) in Tiles, each a whole number from 1 to 100. |
| `north_edges` | A list of `height` + 1 texts of `width` characters each. Each of the first `height` texts holds the north Edges of one row of Tiles, and the last text the south Edges of the last row. |
| `west_edges` | A list of `height` texts of `width` + 1 characters each. Each text holds the west Edges of one row of Tiles, and as its last character the east Edge of the row's last Tile. |
| `tiles` | A list of `height` texts of `width` characters each, one character for each Tile of a row. |

A character of `north_edges` or `west_edges` is `.` for an Edge with no Edge piece, or the [Letter](#pieces) of its Edge piece. A character of `tiles` is `.` for a Tile that holds nothing, the Letter of its Tile object, `A` for a Tile of the Starting area of the Agents' side, or `E` for one of the Enemies' side. Every CombatMap of a Game build is a [valid Combat map](#valid-combat-maps).

E.g., on a Combat map 3 Tiles wide and 2 high, `north_edges` of `WDW`, `...`, and `WWW` with `west_edges` of `W..W` and `W..H` draw one room with a Door in the middle of its north side and a Half-wall as the east side of its southern row.

`session.combatSimulator.getCombatMaps()` returns every CombatMap of the Game build with all its properties, in the order of their identifiers.

# Course of a Tactical combat

A Tactical combat is played one decision at a time, so that the same rules serve a hand that plays it, a replay, and an AI. At every moment it has one state: its Combat map, its Open Doors, each Combatant with its Tile, its Facing, and its Time Units, and how far it has come, i.e. Placement, or the number of the Tactical round and the side whose Tactical phase it is. A Tactical action turns that state into the next, and the next state follows from the state and the Tactical action alone. Nothing of the state is hidden from either side.

| Tactical action | When | What it does |
| --- | --- | --- |
| Place | During [Placement](#placement) | Puts one Combatant on a Tile of the Starting area of its side, with a Facing. |
| Begin | During Placement | Ends Placement and starts Tactical round 1. |
| [Move](#move) | In the Tactical phase of the side of its Combatant | Takes the Combatant along a Path, for Time Units. |
| [Rotation](#rotation) | In the Tactical phase of the side of its Combatant | Gives the Combatant another Facing, for Time Units. |
| End phase | In a Tactical phase | Ends the Tactical phase. |

A Tactical action that these rules do not allow is rejected and changes nothing.

## Combatants

A Tactical combat is fought by Combatants that whoever starts it supplies as values, as a [Detached Combat](combat.md#detached-combat) is, so that it needs no Campaign. Each Combatant has a name, the side it fights on, and a Tactical speed, a whole number from 0 to 200. Each side has at least 1 Combatant and at most as many as its Starting area has Tiles, in a fixed order. A Tile holds at most one Combatant.

## Placement

Where a side starts is its first decision, so a Tactical combat starts with Placement rather than with the Combatants already in place.

- **Start:** the Combatants of each side stand on the Tiles of the Starting area of their side, taken row by row from the north and each row from the west, in the order of the side. Each has the Facing nearest to the direction from the middle of the Starting area of its side to the middle of the other, where the middle is the mean of the centres of its Tiles, and north when the two middles are one point.
- **Place:** puts a Combatant on any Tile of the Starting area of its side on which no other Combatant stands, with any Facing. It costs nothing and may be done any number of times, for either side in any order.
- **Begin:** ends Placement. No Tactical action places a Combatant after it.

## Tactical rounds

After Placement a Tactical combat goes in Tactical rounds, counted from 1. Each has two Tactical phases, first that of the Agents' side and then that of the Enemies' side, so that a side acts with all it has before the other answers. In a Tactical phase the Combatants of its side act in any order, one Tactical action at a time: e.g. one moves, another moves, and the first moves again. Only the End phase action ends a Tactical phase; after that of the Enemies' side comes the next Tactical round.

# Time Units

What a Combatant gets done in one Tactical phase is limited by one supply, so that every Tactical action competes with every other. The Time Units of a Combatant are a [Decimal quantity](../foundation/numbers.md#glossary) that is always a whole multiple of 0.1, so they are shown with one decimal place, e.g. 55.2.

- **Maximum Time Units:** follow from Tactical speed and two values of [TacticalCombatParameters](#tacticalcombatparameters), with [Round down](../foundation/numbers.md#glossary):

  ```text
  Maximum Time Units = Round down(10 × (time_units_base + Tactical speed × time_units_per_speed)) / 10
  ```

  E.g., with a `time_units_base` of 40, a `time_units_per_speed` of 0.25, and a Tactical speed of 61, they are Round down(10 × 55.25) / 10 = 55.2.

- **Supply:** at the start of each Tactical phase of its side a Combatant has its Maximum Time Units. What it had left from the Tactical round before is lost.
- **Cost:** a Move and a Rotation each have a cost in Time Units. The Combatant must have at least the cost, and the cost is taken from its Time Units. Every other Tactical action costs nothing.

# Move

A Move takes a Combatant along a Path that whoever acts for it chooses, so that the way around a wall costs what it is long. A Move is one Tactical action: its cost is the sum of the costs of its Steps, and the Combatant is at the end of the Path at once. Each Step of the Path obeys these rules:

- **Where a Step goes:** to a Tile of the Combat map that holds no Tile object and no Combatant of the other side.
- **Straight Step:** it crosses the Edge between the two Tiles, which holds no Edge piece or one whose Movement is Open.
- **Diagonal Step:** it passes the corner that the two Tiles share. None of the Edges that meet at that corner holds an Edge piece, and neither of the two other Tiles at that corner holds a Tile object, so that no Combatant cuts the corner of a wall or slips between two Pieces.
- **Facing:** the Step gives the Combatant the Facing of the direction it goes, at no cost.
- **Doors:** a straight Step across an Edge whose Door is not an Open Door opens it. The Door is an Open Door from then until the Tactical combat ends, and an Open Door acts as a [Doorway](#pieces) in every rule: its Movement and its Sight are Open and its Cover is None.
- **Cost:** `step_cost` for a straight Step and `diagonal_step_cost` for a diagonal Step, plus `door_opening_cost` when the Step opens a Door.

A Path has at least one Step. It may pass Tiles on which Combatants of the side of the Combatant stand, and it ends on a Tile on which no other Combatant stands.

E.g., with a `step_cost` of 4 and a `diagonal_step_cost` of 5.7, a Path of 3 straight Steps and 2 diagonal Steps costs 3 × 4 + 2 × 5.7 = 23.4 Time Units, and 27.4 when one of its straight Steps opens a Door at a `door_opening_cost` of 4.

# Rotation

A Combatant looks one way, and looking another way takes time. A Rotation gives a Combatant a Facing other than the one it has. It costs `rotation_cost` for each 45° between the two Facings, counted the shorter way round, e.g. with a `rotation_cost` of 1, 1 Time Unit from north to north-east and 4 from north to south.

# Line of sight

Whether one Combatant sees another is a question about the ground between them, and it has one answer for both. Two Tiles have Line of sight when the straight line between their centres is blocked nowhere:

- **Edges:** the line is blocked where it crosses an Edge whose Edge piece has Sight Blocked.
- **Tiles:** the line is blocked where it passes over a Tile, other than the two it joins, whose Tile object has Sight Blocked.
- **Corners:** where the line passes exactly through a corner of four Tiles, it goes from one Tile to the Tile diagonally opposite, and there are two ways around the corner, one over each of the other two Tiles. A way is blocked when its Tile holds a Tile object with Sight Blocked, or when the Edge by which the way enters that Tile or the Edge by which it leaves holds an Edge piece with Sight Blocked. The line is blocked at the corner only when both ways are. E.g., the line passes the outer corner of a building, where two Walls meet and one way stays free, and it is blocked by a Wall that runs on straight through the corner.

A Combatant blocks no line. A Tile has Line of sight to itself.

# Cover

A Wall protects against what is beyond it and not against what stands beside it. So cover is counted for one Tile against another, the Tile an attack would come from, and it is counted side by side:

- **Cover of a side:** each of the four sides of a Tile has a cover: the greater of the Cover of the Edge piece on its Edge and the Cover of the Tile object on the Tile beyond that Edge, where Full cover is greater than Half cover and Half cover greater than None. A side with neither has None.
- **Beyond a side:** a Tile lies beyond the north side of another when it lies in a row further north, and likewise for the east, the south, and the west side. A Tile therefore lies beyond at most two sides of another.
- **Cover against a Tile:** the cover a Tile has against another Tile is the greatest cover among its sides that the other Tile lies beyond.

E.g., a Tile with a Half-wall on its north Edge and nothing on the others has Half cover against every Tile in a row further north, also one far to the east of it, and None against every Tile of its own row and of the rows further south.

# Cone

A Combatant does not see behind itself. Its Cone holds its own Tile and every Tile whose centre lies, seen from the centre of its own Tile, in a direction at most 60° away from its Facing, so the Cone is 120° wide. E.g., the Cone of a Combatant that faces north holds the Tile 2 rows to the north and 3 columns to the east, which lies 56.3° from north, and not the Tile 1 row to the north and 2 columns to the east, which lies 63.4° from it.

# TacticalCombatParameters

What a Tactical action costs is content, so that the pace of a Tactical combat is tuned without a change of rule. One GDR of Type TacticalCombatParameters, in `tactical_combat_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each property but `time_units_per_speed` is a number of Time Units, so a whole multiple of 0.1.

| Property | Meaning | Read by |
| --- | --- | --- |
| `time_units_base` | The Maximum Time Units of a Combatant with a Tactical speed of 0, at least 0. | [Time Units](#time-units) |
| `time_units_per_speed` | What one point of Tactical speed adds to the Maximum Time Units before rounding: a number of at least 0 with at most two digits after the decimal point. | [Time Units](#time-units) |
| `step_cost` | The cost of a straight Step, at least 0.1. | [Move](#move) |
| `diagonal_step_cost` | The cost of a diagonal Step, at least `step_cost`. | [Move](#move) |
| `door_opening_cost` | What opening a Door adds to the cost of its Step, at least 0. | [Move](#move) |
| `rotation_cost` | The cost of 45° of a Rotation, at least 0. | [Rotation](#rotation) |

# Tactical combat in the Session API

A Tactical combat reads no Campaign and changes none, so four operations of `session.combatSimulator` serve it, on the terms of a [Detached Combat without a Current campaign](combat.md#detached-combat-without-a-current-campaign). None of them keeps anything: the caller holds the state and hands it back.

- **`startTacticalCombat(setup)`** returns the state of a new Tactical combat at the start of Placement. `setup` holds a Combat map as a value with the properties of a [CombatMap](#combatmap), so that a Combat map that is not content can be fought on, and the [Combatants](#combatants) of each side in their order. It rejects a Combat map that is not valid, and Combatants that the rules for them do not allow.
- **`applyTacticalAction(state, action)`** returns the state that the Tactical action leaves, or rejects it and says why. The state holds everything the rules read, the values of TacticalCombatParameters at the start among them, so the same state and Tactical action give the same state whatever happened in between.
- **`getTacticalOptions(state, combatant)`** returns what the Combatant can do with the Time Units it has: each Tile a Move of it can end on, with a Path to it of the least cost, that cost, and the Time Units the Move leaves; and each other Facing with the cost of the Rotation to it, where the Combatant has that many. Outside the Tactical phase of its side it returns neither.
- **`getTacticalOutlook(state, side, tile)`** returns what would hold for a Combatant of `side` standing on `tile`: the cover of each of the four sides of the Tile, and each Combatant of the other side whose Tile has Line of sight to the Tile, with the cover the Tile has against the Tile of that Combatant and whether the Tile lies in the Cone of that Combatant.

Each Time Units value of these operations is held in hundredths, as every Decimal quantity is.

# TODOs

- TODO (later): Attacks in a Tactical combat, which read Line of sight, cover, and the Cone, and how a Tactical combat ends.
- TODO (later): The AI that acts for a side of a Tactical combat.
- TODO (later): Tactical combat in a Campaign.
