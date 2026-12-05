# Tactical Combat

| Metadata | Value |
| --- | --- |
| Spec ID | TCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Tactical combat: the Combat map it is fought on, with its Tiles, Boundaries, Pieces, and Starting areas, and the CombatMap GDRs. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Combat](domain-model.md#combat), where a Combatant stands means nothing: every Combatant can attack every opponent. A Tactical combat gives the clash a place. It is fought on a Combat map, where the ground decides whom a Combatant can reach, what it sees, and what shields it.

A Combat map is a grid of square Tiles, and everything that shapes the ground is a Piece. A Piece stands either on the Boundary between two Tiles, as a Wall does, or on a Tile, as Sandbags do. Standing on Boundaries keeps walls thin, so that a room one Tile wide is still a room, and each kind of Piece says for itself what it does to movement, to sight, and to an attack that crosses it.

Tactical combat stands beside Combat and changes nothing of it. No [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is decided by one: it is being built in a tool of the Game designer, starting from the ground.

# Glossary

## Combat map

The ground of a Tactical combat and its parts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical combat | An armed clash between Agents and Enemies on a Combat map, in which where each [Combatant](domain-model.md#combat) stands decides what it can do and what protects it. | Combat V2; positional Combat |
| Combat map | The ground a Tactical combat is fought on: a rectangle of Tiles, the Pieces that stand on it, and one Starting area for each side. | Battle map; level |
| Tile | One square of a Combat map, 1 metre on a side. | Cell; square, naming a Tile |
| Boundary | One side of a Tile: the line between two neighbouring Tiles, or between a Tile and the rim of the Combat map. | Edge, naming a Boundary |
| Starting area | The Tiles of a Combat map on which the Combatants of one side stand when a Tactical combat starts. | Spawn area; deployment zone |

## Pieces

What stands on a Combat map and shapes the ground.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Piece | Something that stands on a Combat map and acts on movement, on sight, or on an attack: a Boundary piece or a Tile object. |  |
| Boundary piece | A Piece that stands on a Boundary and acts on what crosses that Boundary. |  |
| Tile object | A Piece that stands on a Tile and fills it, so that no Combatant stands there. | Obstacle |
| Wall | A Boundary piece of full height that nothing passes and nothing is seen through. |  |
| Wall with window | A Wall with an opening that a Combatant sees and attacks through but cannot pass. | Window, naming the Boundary piece |
| Door | A Boundary piece that a Combatant passes and that hides what is behind it. |  |
| Doorway | An opening in a line of Walls that is passed and seen through, e.g. where a Door was taken out. |  |
| Half-wall | A Boundary piece 1 metre high that a Combatant sees and attacks over but cannot pass, e.g. a concrete barrier. | Low wall; barrier, naming the Boundary piece |
| Sandbags | A Tile object 1 metre high that a Combatant sees and attacks over. |  |
| Full cover | The greater of the two protections a Piece gives a Combatant beside it against an attack that crosses the Piece. | High cover; heavy cover |
| Half cover | The lesser of the two protections a Piece gives a Combatant beside it against an attack that crosses the Piece. | Low cover; light cover; partial cover |

# Tiles and Boundaries

A Combat map measures the ground in Tiles, so that every distance, reach, and line on it is counted the same way. It is a rectangle `width` Tiles from west to east and `height` Tiles from north to south. A Tile is 1 metre on a side, the room one standing Combatant takes, so a distance in Tiles is a distance in metres.

Each Tile has four Boundaries, toward north, east, south, and west. Two neighbouring Tiles share the Boundary between them, and a Boundary on the rim of the Combat map belongs to one Tile. A Boundary holds at most one Boundary piece, and a Tile at most one Tile object.

# Pieces

A Piece is what makes one place on a Combat map differ from another. Each kind of Piece answers three questions for itself, so that a new kind, e.g. a crate, adds a row to the table below and changes no rule:

- **Movement:** whether a Combatant passes it: across the Boundary of a Boundary piece, or onto the Tile of a Tile object.
- **Sight:** whether a Combatant sees and attacks along a straight line that crosses it.
- **Cover:** the protection it gives a Combatant on a Tile beside it against an attack that crosses it. A Boundary piece is beside the two Tiles of its Boundary, and a Tile object beside the four Tiles that share a Boundary with its Tile.

| Piece            | Stands on | Movement | Sight   | Cover      | Letter |
| ---------------- | --------- | -------- | ------- | ---------- | ------ |
| Wall             | Boundary  | Blocked  | Blocked | Full cover | `W`    |
| Wall with window | Boundary  | Blocked  | Open    | Half cover | `N`    |
| Door             | Boundary  | Open     | Blocked | Full cover | `D`    |
| Doorway          | Boundary  | Open     | Open    | None       | `O`    |
| Half-wall        | Boundary  | Blocked  | Open    | Half cover | `H`    |
| Sandbags         | Tile      | Blocked  | Open    | Half cover | `S`    |

The Letter is the character that stands for the Piece in a [CombatMap](#combatmap). A Door stands closed on a Combat map, and its row describes it closed.

# Starting areas

Each side needs ground of its own to stand on before the first attack. A Combat map has two Starting areas, one for the [Agents' side](combat.md#combatant-condition-in-a-combat) and one for the [Enemies' side](combat.md#combatant-condition-in-a-combat). A Tile belongs to at most one Starting area, and a Tile that holds a Tile object to neither.

# Valid Combat maps

A Combat map that leaves a side nowhere to stand, or walls part of the ground off, cannot be fought on. A Tile is open when it holds no Tile object, and one open Tile is reached from another by steps, each from an open Tile to an open Tile that shares a Boundary with it, across a Boundary whose Boundary piece, if any, has Movement Open. A Combat map is valid when both of these hold:

- **Room to stand:** each Starting area has at least 8 Tiles.
- **One ground:** every open Tile is reached from every other open Tile.

# CombatMap

Which Combat maps a [Game build](../foundation/core-concepts.md#game-build-and-content) offers is content, so each is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatMap, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout). It serves the Display content purpose: no rule of a [Campaign](../foundation/core-concepts.md#campaign-and-session) reads it. The file draws the Combat map as text, one character for each Tile or Boundary, so that the Content designer reads the layout off the file. Rows run from north to south, and the characters of a row from west to east.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combat map, e.g. "Compound". It is non-empty text. |
| `width`, `height` | The [size of the Combat map](#tiles-and-boundaries) in Tiles, each a whole number from 1 to 100. |
| `north_boundaries` | A list of `height` + 1 texts of `width` characters each. Each of the first `height` texts holds the north Boundaries of one row of Tiles, and the last text the south Boundaries of the last row. |
| `west_boundaries` | A list of `height` texts of `width` + 1 characters each. Each text holds the west Boundaries of one row of Tiles, and as its last character the east Boundary of the row's last Tile. |
| `tiles` | A list of `height` texts of `width` characters each, one character for each Tile of a row. |

A character of `north_boundaries` or `west_boundaries` is `.` for a Boundary with no Boundary piece, or the [Letter](#pieces) of its Boundary piece. A character of `tiles` is `.` for a Tile that holds nothing, the Letter of its Tile object, `A` for a Tile of the Starting area of the Agents' side, or `E` for one of the Enemies' side. Every CombatMap of a Game build is a [valid Combat map](#valid-combat-maps).

E.g., on a Combat map 3 Tiles wide and 2 high, `north_boundaries` of `WDW`, `...`, and `WWW` with `west_boundaries` of `W..W` and `W..H` draw one room with a Door in the middle of its north side and a Half-wall as the east side of its southern row.

`session.combatSimulator.getCombatMaps()` returns every CombatMap of the Game build with all its properties, in the order of their identifiers.

# TODOs

- TODO (later): Combatants on a Combat map, and how they move and turn.
- TODO (later): Lines of sight, and the rules by which [Full cover and Half cover](#glossary) protect a Combatant.
- TODO (later): Attacks in a Tactical combat, and how it ends.
- TODO (later): A Door that opens during a Tactical combat.
- TODO (later): The AI that acts for a side of a Tactical combat.
- TODO (later): Tactical combat in a Campaign.
