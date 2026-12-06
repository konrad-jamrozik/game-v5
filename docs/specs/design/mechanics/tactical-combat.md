# Tactical Combat

| Metadata | Value |
| --- | --- |
| Spec ID | TCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Tactical combat: the Combat map it is fought on, with its Tiles, Edges, Pieces, and Starting areas; Placement; its time in Ticks and Time Units; the Tactical actions that take time, the Tactical orders that string them together, and the Tactical inputs that steer it; Line of sight, cover against a Tile, the Cone, and what a Combatant watches; the parts of a shot, the Hit chance of a shot, and what a shot does; how a Tactical combat ends; the Tactical log; and the CombatMap GDRs, the WeaponHandling GDRs, and the TacticalCombatParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Combat](domain-model.md#combat), where a Combatant stands means nothing: every Combatant can attack every opponent. A Tactical combat gives the clash a place. It is fought on a Combat map, where the ground decides whom a Combatant can reach, what it sees, and what shields it.

A Combat map is a grid of square Tiles, and everything that shapes the ground is a Piece, which stands on the Edge between two Tiles, as a Wall does, or on a Tile, as Sandbags do. On that ground both sides act at the same time. Everything a Combatant does is a Tactical action that takes time, counted in Ticks, so that going somewhere, looking another way, and bringing a weapon to bear compete for the same moments, and the Combatant whose weapon is ready first makes the first shot.

Tactical combat stands beside Combat: its Combatants have the values of a Combat, and a hit means the same in both, but no [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is decided by one. It is being built in a tool of the Game designer.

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
| Starting location | The Tiles of a Starting area near one Tile of it, on which the Combatants of a side start together. | Spawn point; start zone |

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
| Full cover | The greater of the two protections a Piece gives against a shot that crosses the Piece. | High cover; heavy cover |
| Half cover | The lesser of the two protections a Piece gives against a shot that crosses the Piece. | Low cover; light cover; partial cover |

## Play

How a Tactical combat goes from its start, as its time passes.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Placement | The opening part of a Tactical combat, before its time starts, in which the Combatants of each side are put on Tiles of the Starting area of their side. | Deployment, naming Placement |
| Time Unit | Ten Ticks: the unit in which a time of a Tactical combat is shown where whole Time Units tell enough; its abbreviation is TU. | Action point; AP |
| Tick | The unit in which the time of a Tactical combat is counted, and its smallest span. | Frame; turn, naming a Tick |
| Tactical action | One thing a Combatant does in a Tactical combat, which takes time, e.g. a Step. |  |
| Tactical order | What a Combatant has set out to do, which it carries out as one Tactical action after another: a Go to, a Shoot, or a Face. | Command; task |
| Go to | The Tactical order to reach one Tile. | Move, naming a Tactical order |
| Shoot | The Tactical order to make one shot at one Combatant of the other side. | Attack, naming a Tactical order |
| Face | The Tactical order to take one Facing and stand there with the weapon raised. | Overwatch; guard |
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
| Moving | What a Combatant is while it makes a Step and for a short time after: its shots hit less often, and it is harder to hit. | Running; in motion |
| Open Door | A Door that a Combatant has stepped through in the Tactical combat. |  |
| Line of sight | What two Tiles have when the straight line between their centres is not blocked: a Combatant on one sees a Combatant on the other. | LOS; sight line, naming Line of sight |
| Cone | The Tiles a Combatant looks into: those in a direction at most 60° away from its Facing. | Field of view; view cone |
| Watched Tile | A Tile that a Combatant watches: one that lies in its Cone and has Line of sight to the Tile it stands on. | Visible Tile; seen Tile |
| Sight line | What joins two Combatants of opposite sides when at least one of them watches the Tile the other stands on. | Line of sight, naming a Sight line |

## Shots

The weapon a shot is made with, the two ways it is made, and its parts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Weapon handling | What a Tactical combat reads of one [Weapon](domain-model.md#combat): one WeaponHandling [GDR](../foundation/core-concepts.md#game-build-and-content), which says how long the parts of a shot with the Weapon take, how accurate its shots are, and how far they reach. | Tactical weapon |
| Shot type | One of the two ways a shot is made: the Standard shot or the Aimed shot. | Fire mode |
| Standard shot | The Shot type whose Aim takes less time and that hits less often. | Snap shot; quick shot |
| Aimed shot | The Shot type whose Aim takes more time and that hits more often. | Careful shot |
| Raise | The Tactical action by which a Combatant brings its lowered weapon up, as an Aim and a Cautious step need it. | Presentation; mount; ready position, naming a raised or a lowered weapon |
| Aim | The Tactical action by which a Combatant settles its raised weapon on the Combatant it is to hit, and which a Fire follows. | Sight picture; sight alignment |
| Fire | The Tactical action in which a shot is made: it lasts one Tick, and the shot hits or misses in it. | Shot break; discharge |
| Recover | The Tactical action that follows every Fire, by which a Combatant brings its weapon back from the recoil. | Follow-through; recoil management; recoil recovery |
| Lower | The Tactical action by which a Combatant brings its raised weapon down, as a Standard step and a Sprint step need it. | Return to ready |
| Unseen attacker | A Combatant that makes a shot from a Tile outside the Cone of the Combatant the shot is made at. | Flanker; backstabber |

# Tiles and Edges

A Combat map measures the ground in Tiles, so that every distance, reach, and line on it is counted the same way. It is a rectangle `width` Tiles from west to east and `height` Tiles from north to south. A Tile is 1 metre on a side, the room one standing Combatant takes, so a distance in Tiles is a distance in metres.

Each Tile has four Edges, toward north, east, south, and west. Two neighbouring Tiles share the Edge between them, and an Edge on the rim of the Combat map belongs to one Tile. An Edge holds at most one Edge piece, and a Tile at most one Tile object.

# Pieces

A Piece is what makes one place on a Combat map differ from another. Each kind of Piece answers three questions for itself, so that a new kind, e.g. a crate, adds a row to the table below and changes no rule:

- **Movement:** whether a Combatant passes it: across the Edge of an Edge piece, or onto the Tile of a Tile object.
- **Sight:** whether a Combatant sees and attacks along a straight line that crosses it.
- **Cover:** the protection it gives against a shot that crosses it, which is greater for a target beside it and none against a shooter beside it. An Edge piece is beside the two Tiles of its Edge, and a Tile object beside the four Tiles that share an Edge with its Tile.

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

A Starting area may be far larger than a side needs, e.g. 4 Tiles deep along a whole side of the Combat map, and a side starts together, so it starts in a Starting location. The Starting location around a Tile of a Starting area is every Tile of that Starting area at most 6 columns and at most 6 rows away from it. A side needs room to spread out, so where those are fewer than 4 Tiles for each Combatant of the side, it reaches further, by the least whole number of columns and rows at which they are not, and no further than the whole Starting area. E.g., a side of 20 Combatants in a Starting area 4 Tiles deep starts along at least 20 Tiles of its length.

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

A Tactical combat runs by itself: once it has begun, its time passes, each Combatant carries out the Tactical order it has, and nothing waits for a decision. Whoever plays it steers it from outside, by [Tactical inputs](#tactical-inputs), so that the same rules serve a hand that plays it and a replay.

At every moment it has one state: its Combat map, its Open Doors, its [time](#time), each Combatant with its Tile, its Facing, whether its weapon is raised, its Tactical order, the Tactical action it is making with the time that has passed of it, and [what a shot can take from it](#combatants), its seed, each Tactical input made after Placement with its time, its Tactical log, and how far it has come, i.e. Placement, the fight, or [its end](#end-of-a-tactical-combat). Nothing of the state is hidden from either side.

## Combatants

A Tactical combat is fought by Combatants that whoever starts it supplies as values, as a [Detached Combat](combat.md#detached-combat) is, so that it needs no Campaign, and they are the values a [Combat](domain-model.md#combat) reads, so that the same teams fight either. Each side has at least 1 Combatant and at most as many as its Starting area has Tiles, in a fixed order. A Tile holds at most one Combatant [Able to fight](combat.md#combatant-condition-in-a-combat). Each Combatant has:

- **A name and a side:** the side is the Agents' side or the Enemies' side.
- **The values of a Combat:** those of an [explicit entry of a Detached Combat](combat.md#detached-combat). Its [current armor](agents-spec.md#combatant-attributes) at the start is its [effective armor](agents-spec.md#combatant-attributes).
- **A Weapon:** by its identifier, and only one that a [Weapon handling](#weaponhandling) names, e.g. not a knife that none names.

The [effective skill](agents-spec.md#effective-skill) of a Combatant is formed from its values as they stand in the Tick that reads it.

## Placement

Where a side starts is its first decision, so a Tactical combat starts with Placement rather than with the Combatants already in place. No time passes in Placement, which starts with every Combatant on a Tile and takes two Tactical inputs, Place and Begin.

- **Start:** the seed draws where each side starts, so that no two Tactical combats need start alike. First each side, the Agents' side before the Enemies' side, comes to have one Starting location: the one around a Tile that is a random outcome whose possible values are the Tiles of its Starting area nearest to its middle, each with the same [Probability](../foundation/numbers.md#glossary), so that no side starts in a corner of a long Starting area. The middle of some Tiles is the mean of their centres, and the nearest Tiles are the nearest half of the Tiles of the Starting area, with every Tile as near as the farthest of that half. Then the Combatants are put down one after another, the Agents' side first and each side in its order. The Tile of each is a random outcome whose possible values are the Tiles of the Starting location of its side that leave it wide room, i.e. those from which every Combatant already put down stands more than 2 columns or more than 2 rows away, each with the same Probability, so that a side starts spread out. When no Tile leaves it wide room, they are those that leave it room, i.e. those on which no Combatant stands and around which none stands on any of the eight Tiles, and when none does, the Tiles on which no Combatant stands. Each has the Facing nearest to the direction from the middle of the Starting location of its side to the middle of that of the other side, and north when the two middles are one point.
- **Place:** puts a Combatant on any Tile of the Starting area of its side on which no other Combatant stands, with any Facing. It may be made any number of times, for either side in any order.
- **Begin:** ends Placement and starts the fight at the time 0. Every Combatant then has its weapon lowered and no Tactical order.

# Time

Both sides act at once, so time is cut into spans too short for either side to gain by going first. The time of a Tactical combat is counted in Ticks from the Begin input, as a whole number, e.g. 552. Time passes one Tick at a time, and every duration of these rules and of the content is a whole number of Ticks, so no time has a fraction. A Time Unit is 10 Ticks: a time is shown in whole Time Units, rounded down, where that tells enough, e.g. 552 Ticks as 55 TU, and in Ticks where it does not.

- **One state for all:** whatever starts in a Tick starts by the state the Tick found, e.g. a Combatant starts an Aim at a target whose Tile it sees as the Tick begins, though a Step of the target takes effect in that Tick and takes it out of sight.
- **Effects together:** everything that takes effect in a Tick takes effect together, e.g. two Combatants whose Fires fall in one Tick both make their shot, though each shot leaves the other shooter dead.
- **One Tile, several Steps:** where several Combatants would start a Step to the same Tile in the same Tick, one of them starts it, and the others start no Tactical action in that Tick. Each such Tile of each Tick has one random outcome, the Step winner, whose possible values are those Combatants, each with the same [Probability](../foundation/numbers.md#glossary).

# Tactical actions

Everything a Combatant does takes time, so that who is ready first matters. A Combatant Able to fight makes one Tactical action at a time, or waits. A Tactical action lasts a set time and takes effect when that time has passed, and the Combatant may start another in the same Tick.

The weapon of a Combatant is raised or lowered, and which it is decides what the Combatant can start. A Tactical action that is broken off ends at once and takes no effect, and the time spent on it is lost.

| Tactical action | Lasts | Its weapon | Broken off |
| --- | --- | --- | --- |
| Step | The [time of the Step](#step) | Raised for a Cautious step, and lowered for any other | Never |
| Rotation | `rotation_time` | Raised or lowered | Never |
| Raise | The `raise` of its Weapon handling | Lowered, and raised when it takes effect | In any Tick |
| Aim | The [time of the Aim](#shots) | Raised | In any Tick |
| Fire | One Tick | Raised | Never |
| Recover | The `recover` of its Weapon handling | Raised | Never |
| Lower | The `lower` of its Weapon handling | Raised, and lowered when it takes effect | In any Tick |

## Step

A Step takes a Combatant to a Tile beside its own, and the ground and the other Combatants decide whether it can be made. How fast it goes is a choice: a Combatant that hurries is across open ground sooner, and one that goes slowly keeps its weapon up.

- **Step type:** a Step is made by one of the three Step types, which sets its time and how the Combatant holds its weapon throughout it: raised for a Cautious step, and lowered for a Standard step and a Sprint step.
- **Where a Step goes:** to a Tile of the Combat map that holds no Tile object, on which no Combatant Able to fight stands, and to which no other Combatant is making a Step.
- **Straight Step:** it crosses the Edge between the two Tiles, which holds no Edge piece or one whose Movement is Open.
- **Diagonal Step:** it passes the corner that the two Tiles share. None of the Edges that meet at that corner holds an Edge piece, and neither of the two other Tiles at that corner holds a Tile object, so that no Combatant cuts the corner of a wall or slips between two Pieces.
- **Facing:** from the start of the Step the Combatant has the Facing of the direction it goes.
- **Where it stands:** until the Step takes effect the Combatant stands on the Tile it leaves, in every rule, e.g. for Line of sight. From then on it stands on the Tile it went to.
- **Doors:** a straight Step across an Edge whose Door is not an Open Door opens it. The Door is an Open Door once `door_opening_time` of the Step has passed, until the Tactical combat ends, and an Open Door acts as a [Doorway](#pieces) in every rule: its Movement and its Sight are Open and its Cover is None.
- **Time:** the `step_time` of its Step type for a straight Step and its `diagonal_step_time` for a diagonal Step, plus `door_opening_time` when the Step opens a Door.
- **Moving:** a Combatant is Moving from the Tick in which it starts a Step until `settle_time` after the Step takes effect.

A Path has at least one Step, all of one Step type, each of which these rules allow as the Combatants stand, and its time is the sum of the times of its Steps. A Path may also enter a Tile that a Combatant is leaving by a Step, and a Combatant whose next Step goes to such a Tile waits until that Step has taken effect, so that one Combatant follows another through a passage one Tile wide. E.g., with a `step_time` of 40 and a `diagonal_step_time` of 57 for the Standard step, a Path of 3 straight and 2 diagonal Standard steps takes 3 × 40 + 2 × 57 = 234 Ticks, and 274 when one of its straight Steps opens a Door at a `door_opening_time` of 40.

## Rotation

A Combatant looks one way, and looking another way takes time. A Rotation gives a Combatant the Facing 45° to the left or to the right of the one it has, so turning further takes one Rotation after another, e.g. with a `rotation_time` of 10, 40 Ticks from north to south.

# Line of sight

Whether one Combatant sees another is a question about the ground between them, and it has one answer for both. Two Tiles have Line of sight when the straight line between their centres is blocked nowhere:

- **Edges:** the line is blocked where it crosses an Edge whose Edge piece has Sight Blocked.
- **Tiles:** the line is blocked where it passes over a Tile, other than the two it joins, whose Tile object has Sight Blocked.
- **Corners:** where the line passes exactly through a corner of four Tiles, it goes from one Tile to the Tile diagonally opposite, and there are two ways around the corner, one over each of the other two Tiles. A way is blocked when its Tile holds a Tile object with Sight Blocked, or when the Edge by which the way enters that Tile or the Edge by which it leaves holds an Edge piece with Sight Blocked. The line is blocked at the corner only when both ways are. E.g., the line passes the outer corner of a building, where two Walls meet and one way stays free, and it is blocked by a Wall that runs on straight through the corner.

A Combatant blocks no line. A Tile has Line of sight to itself.

# Cover

A Piece protects against a shot that crosses it: more where the target stands at it, and not at all where the shooter does, who shoots over it. So cover is counted for one Tile against another, the Tile a shot would come from, along the straight line between their centres, which is the line of [Line of sight](#line-of-sight). The cover is a share of the [Hit chance](combat.md#combat-rounds-and-results) that the shot loses, from 0 to 1:

- **Cover value:** a Piece with Half cover has the cover value `half_cover`, one with Full cover `full_cover`, and one with None 0.
- **Pieces on the line:** the Edge piece of each Edge that the line crosses, and the Tile object of each Tile that it passes over, other than the two Tiles it joins.
- **Beside the shooter:** a Piece on the line that is beside the Tile the shot would come from counts 0.
- **Beside the target:** any other Piece on the line that is beside the Tile itself counts [Round down](../foundation/numbers.md#glossary) to hundredths(its cover value × `adjacent_cover_factor`), and at most 1.
- **Elsewhere:** every other Piece on the line counts its cover value.
- **Corners:** where the line passes exactly through a corner of four Tiles, each of the two ways around the corner counts the greatest of what its Tile object and the Edge pieces on its two Edges count, and the corner counts the lesser of the two ways, because the shot takes the more open one.
- **Cover against a Tile:** the cover a Tile has against another Tile is the greatest of what the Pieces and the corners on the line count, and 0 where there is none.
- **Cover of a side:** each of the four sides of a Tile has a Cover: the greater of the Cover of the Edge piece on its Edge and the Cover of the Tile object on the Tile beyond that Edge, where Full cover is greater than Half cover and Half cover greater than None. It says which Pieces are beside the Tile, and no shot reads it.

The line is the same both ways, and the cover is not: a Piece beside one of the two Tiles shields whoever stands there and not the other.

E.g., with a `half_cover` of 0.3 and an `adjacent_cover_factor` of 1.5, take a shot along one row from a Tile to the Tile 10 columns east of it. [Sandbags](#pieces) on the Tile west of the target give it a cover of 0.45. Sandbags on the Tile east of the shooter give it 0. Sandbags halfway give it 0.3, and Sandbags both halfway and west of the target give it 0.45, the greater of the two.

# Cone

A Combatant does not see behind itself. Its Cone holds its own Tile and every Tile whose centre lies, seen from the centre of its own Tile, in a direction at most 60° away from its Facing, so the Cone is 120° wide. E.g., the Cone of a Combatant that faces north holds the Tile 2 rows to the north and 3 columns to the east, which lies 56.3° from north, and not the Tile 1 row to the north and 2 columns to the east, which lies 63.4° from it.

What a Combatant looks at is what lies in its Cone and is not hidden from it. A Combatant Able to fight watches each Tile that lies in its Cone and has Line of sight to the Tile it stands on, and each such Tile is a Watched Tile of it. It watches another Combatant when it watches the Tile on which that Combatant stands. A Sight line joins two Combatants of opposite sides, both Able to fight, when at least one of them watches the other.

E.g., two Combatants that stand in Line of sight, each in the Cone of the other, watch each other. When a Rotation of one takes the other out of its Cone, only the other still watches, and the Sight line between them stays.

# Shots

A shot is how one Combatant harms another, and it is made in parts, so that a Combatant whose weapon is already up makes its shot long before one that must bring it up first. A Combatant makes a shot with its Weapon at one Combatant of the other side, its target, by one of the two Shot types: the Standard shot, or the Aimed shot, which only some Weapon handlings offer. The shot itself is the Fire, and the other parts lead up to it and away from it:

- **Raise:** brings the weapon up. It lasts the `raise` of the Weapon handling.
- **Aim:** settles the weapon on the target, for one Shot type. It starts only while the target is Able to fight and the shooter [watches](#cone) it. It lasts the `aim` of the Shot type, or its `aim_again` when the last Aim the shooter completed was at the same target and its weapon has been raised ever since. In every Tick of it the shooter has the Facing nearest to the direction from its Tile to the Tile of the target. It is broken off in the Tick in which the target is not Able to fight or the two Tiles have no Line of sight.
- **Fire:** follows a completed Aim at once. In its one Tick the shot hits or misses by its [Hit chance](#hit-chance-of-a-shot), and a hit [takes armor and health](#effects-of-a-shot) from the target.
- **Recover:** follows every Fire, and lasts the `recover` of the Weapon handling.
- **Lower:** brings the weapon down. It lasts the `lower` of the Weapon handling.

E.g., with a `raise` of 30, an `aim` of 40, an `aim_again` of 20, and a `recover` of 20, a Combatant that starts with its weapon lowered makes its first Standard shot in the Tick that ends at the time 71, and each further one at the same target 41 Ticks after the last.

## Hit chance of a shot

How likely a shot hits is how well the shooter fights against its target, as in a Combat, times how accurate its Weapon is in the Shot type, less what distance takes and what shields the target. The [Hit chance](combat.md#combat-rounds-and-results) of a shot is a whole number of thousandths, as that of an attack of a Combat is, formed from how both Combatants stand in the Tick of the Fire. It is formed in percentage points, evaluated exactly, and rounded once, with [Round down](../foundation/numbers.md#glossary):

```text
skill      = 100 × A² / (A² + D²)
base       = skill × accuracy / 100
ranged     = base − distance_penalty × max(0, distance − range)
hit chance = min(999, max(1, Round down(10 × ranged × cover factor × unseen factor × shooter factor × target factor)))
```

- **Skill:** A is the [effective skill](agents-spec.md#combatant-attributes) of the shooter and D that of the target, as in the [hit outcome](combat.md#hit-outcome) of an attack.
- **Accuracy and range:** `accuracy` and `range` are those of the Shot type in the Weapon handling of the Weapon of the shooter.
- **Distance:** the distance between the centres of the two Tiles, in Tiles, rounded down: the greatest whole number whose square is at most Δx² + Δy², where the two Tiles lie Δx columns and Δy rows apart. E.g., Tiles 3 columns and 4 rows apart are at a distance of 5, and Tiles 1 column and 1 row apart at a distance of 1.
- **Cover factor:** 1 − the cover the Tile of the target has [against the Tile](#cover) of the shooter.
- **Unseen factor:** `unseen_attacker_factor` where the shooter is an Unseen attacker, and 1 otherwise.
- **Shooter factor:** `moving_shooter_factor` where the shooter is [Moving](#step), and 1 otherwise.
- **Target factor:** `moving_target_factor` where the target is Moving, and 1 otherwise.

No shot is refused for its distance: beyond its `range` a shot loses `distance_penalty` percentage points for each Tile, down to the least Hit chance.

E.g., a shooter with an effective skill of 120 makes a shot with an `accuracy` of 75 and a `range` of 20 at a target with an effective skill of 80 that is 24 Tiles away, has a cover of 0.3 against it, does not look its way, and is Moving. With a `distance_penalty` of 2, an `unseen_attacker_factor` of 1.2, and a `moving_target_factor` of 0.7, `skill` is 100 × 14400 / 20800 = 69.23…, `base` is 51.92…, `ranged` is 51.92… − 2 × 4 = 43.92…, and the Hit chance is Round down(10 × 43.92… × 0.7 × 1.2 × 0.7) = Round down(258.26…) = 258, i.e. 25.8%.

## Effects of a shot

A shot is resolved as an attack of a [Combat](domain-model.md#combat) is, so that a hit means the same in both. One Fire applies these effects, in this order:

1. **Hit outcome:** the shot has the [hit outcome](combat.md#hit-outcome) of an attack with its Hit chance, and with it a [Hit roll](combat.md#combat-rounds-and-results).
2. **Damage outcome:** a shot that hits has the [damage outcome](combat.md#damage-outcome) of an attack with the [effective weapon damage](agents-spec.md#combatant-attributes) of the shooter and the `weapon_damage_range` of [CombatParameters](combat.md#combatparameters).
3. **Armor and health:** on a hit, the current armor of the target falls by the [Armor removed](combat.md#combat-rounds-and-results), and its [current health](agents-spec.md#combatant-attributes) by the [Health removed](combat.md#combat-rounds-and-results). A miss changes neither.
4. **Evaluation:** the target is dead when its current health is 0. Otherwise it is [Incapacitated](combat.md#combatant-condition-in-a-combat) when it meets the [Incapacitation condition](combat.md#incapacitation-condition).

A shot changes nothing else: it adds no [exhaustion](agents-spec.md#combatant-attributes), gives no [Experience](agents-spec.md#growth), and spends no [Ammo](combat.md#ammo).

E.g., a target with current health 12 and current armor 4 that is hit with the damage outcome 13 is left with current armor 0 and current health 3.

## Combatants out of the fight

A Combatant that is dead or Incapacitated is not Able to fight, and stays so until the Tactical combat ends. The Tactical action it was making ends without taking effect, it has no Tactical order, and it is the target of no shot. It stays on the Tile it stood on and holds it no longer: every rule treats that Tile as one on which no Combatant stands, so that no fallen Combatant closes a Doorway.

# Tactical orders

A Combatant is told what to achieve and not each thing to do: a Tactical order names an end, and the Combatant makes the Tactical actions that lead there, one after another. A Combatant has at most one Tactical order, and one that has none waits. A Tactical order ends when it is carried out or when it fails.

| Tactical order | Names | The Combatant makes | Ends | Fails |
| --- | --- | --- | --- | --- |
| Go to | A Tile and a Step type | A Raise when its weapon is lowered and the Step type is the Cautious step, or a Lower when its weapon is raised and the Step type is another, then the Steps of a Path of that Step type and of the least time from its Tile to that Tile, which is found again before each Step. | When it stands on the Tile. | When no Path leads to the Tile. |
| Shoot | A target and a Shot type that its Weapon handling offers | Rotations the shorter way round until the Tile of the target lies in its Cone, a Raise when its weapon is lowered, then the Aim, the Fire, and the Recover. | After the Recover. | When the Aim cannot start, or is broken off. |
| Face | A Facing | Rotations the shorter way round until it has the Facing, then a Raise when its weapon is lowered. | When it has the Facing and its weapon is raised. | Never. |

A Combatant that is given a Tactical order drops the one it has. The Tactical action it is making goes on where the new Tactical order would have it start that same Tactical action, e.g. a Raise under way when it is given a Shoot. Otherwise it is broken off where that is allowed, and takes effect first where it is not; a Fire is still followed by its Recover.

E.g., a Combatant that stands with its weapon raised and has a Doorway in its Cone needs only the Aim for a shot at a Combatant that steps into the Doorway, while that Combatant needs a Raise and an Aim after a Standard step, and only the Aim after a Cautious step.

# Tactical inputs

A Tactical combat is steered from outside, and what was done to it is kept, so that it is played again from its start. A Tactical input is made on a state, between two Ticks, by whoever plays the Tactical combat, for either side. One that the rules do not allow is rejected and changes nothing. Besides [Place and Begin](#placement), which are made only during Placement, the Tactical inputs are made only in the fight:

- **Order:** gives one Combatant Able to fight a Tactical order, or takes from it the one it has.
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

- **Fires:** every Fire, with its shooter, its target, its Shot type, its Hit chance, its Hit roll, its hit outcome, its damage outcome, the Armor removed, the Health removed, and whether it left the target dead or Incapacitated.
- **Tactical inputs:** every Tactical input from Begin on.
- **The end:** the Combat outcome.

A Tactical combat is also played again from its state:

- **Seed:** whoever starts a Tactical combat supplies its seed, text that is a permitted [Campaign seed](../foundation/determinism-and-randomness.md#campaign-seed). Every random outcome of the Tactical combat derives from the seed alone, with the distribution its rule states.
- **Played again:** the state at the start of Placement follows from every later state, which holds the Combat map, the parameter values, and each Combatant as it was supplied. Making again from that start the Tactical inputs the state holds, each at its time, gives each state the Tactical combat went through, and last the state itself.

# WeaponHandling

How a Weapon handles in a Tactical combat is content of its own, apart from what a Combat reads of the Weapon, so that either is tuned without the other. Each Weapon handling is one GDR of Type WeaponHandling, in `weapon_handlings.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. No two name the same Weapon. Each time is a whole number of Ticks, at least 1 and at most 10,000.

| Property | Meaning | Read by |
| --- | --- | --- |
| `weapon` | A reference to the [Weapon](combat.md#weapon) it describes. | [Combatants](#combatants) |
| `raise` | How long a Raise of the Weapon lasts. | [Shots](#shots) |
| `lower` | How long a Lower of the Weapon lasts. | [Shots](#shots) |
| `recover` | How long a Recover with the Weapon lasts. | [Shots](#shots) |
| `standard_shot` | The Standard shot with the Weapon. | [Shots](#shots) |
| `aimed_shot` | Optional: the Aimed shot with the Weapon. A Weapon whose Weapon handling has none makes no Aimed shot. | [Shots](#shots) |

Each of `standard_shot` and `aimed_shot` has these properties:

| Property    | Meaning                                                                                 |
| ----------- | --------------------------------------------------------------------------------------- |
| `aim`       | How long an Aim for the Shot type lasts.                                                |
| `aim_again` | How long it lasts at the target of the last completed Aim, at most `aim`.               |
| `accuracy`  | How accurate the Weapon is in this Shot type, in percent: a whole number from 1 to 500. |
| `range`     | The distance in Tiles up to which the shot loses nothing: a whole number of at least 1. |

# TacticalCombatParameters

How long a Tactical action lasts, and how much distance, cover, and movement take from a shot, is content, so that the pace of a Tactical combat is tuned without a change of rule. One GDR of Type TacticalCombatParameters, in `tactical_combat_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each property that is a time is a whole number of Ticks, and each of them but `time_limit` is at most 10,000; each other property has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `cautious_step` | The Cautious step. | [Step](#step) |
| `standard_step` | The Standard step. | [Step](#step) |
| `sprint_step` | The Sprint step. | [Step](#step) |
| `door_opening_time` | What opening a Door adds to the time of its Step, at least 0. | [Step](#step) |
| `rotation_time` | The time of a Rotation, at least 1. | [Tactical actions](#tactical-actions) |
| `settle_time` | How long after a Step a Combatant is still Moving, at least 0. | [Step](#step) |
| `distance_penalty` | The percentage points a shot loses for each Tile of distance beyond its `range`, at least 0. | [Hit chance of a shot](#hit-chance-of-a-shot) |
| `half_cover` | The cover value of a Piece with Half cover: the share of its Hit chance that a shot which crosses it loses, from 0 to 1. | [Cover](#cover) |
| `full_cover` | The cover value of a Piece with Full cover, from `half_cover` to 1. | [Cover](#cover) |
| `adjacent_cover_factor` | What the cover value of a Piece beside the target is multiplied by, at least 1. | [Cover](#cover) |
| `unseen_attacker_factor` | What the shot of an Unseen attacker gains, at least 1. | [Hit chance of a shot](#hit-chance-of-a-shot) |
| `moving_shooter_factor` | What a shot keeps of its Hit chance when its shooter is Moving, from 0 to 1. | [Hit chance of a shot](#hit-chance-of-a-shot) |
| `moving_target_factor` | What a shot keeps of its Hit chance when its target is Moving, from 0 to 1. | [Hit chance of a shot](#hit-chance-of-a-shot) |
| `time_limit` | The time at which a Tactical combat ends whatever its state, at least 1. | [End of a Tactical combat](#end-of-a-tactical-combat) |

Each of `cautious_step`, `standard_step`, and `sprint_step` has these properties:

| Property             | Meaning                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `step_time`          | The time of a straight Step of the Step type, at least 1.               |
| `diagonal_step_time` | The time of a diagonal Step of the Step type, at least its `step_time`. |

Each time of the Standard step is at most that of the Cautious step and at least that of the Sprint step.

# Tactical combat in the Session API

A Tactical combat reads no Campaign and changes none, so operations of `session.combatSimulator` serve it, on the terms of a [Detached Combat without a Current campaign](combat.md#detached-combat-without-a-current-campaign). None of them keeps anything: the caller holds the state and hands it back.

- **`getWeaponHandlings()`** returns every [WeaponHandling](#weaponhandling) of the Game build with all its properties, in their authored order.
- **`startTacticalCombat(setup)`** returns the state of a new Tactical combat at the start of Placement. `setup` holds a Combat map as a value with the properties of a [CombatMap](#combatmap), so that a Combat map that is not content can be fought on, the [Combatants](#combatants) of each side in their order, and the [seed](#tactical-log). It rejects a Combat map that is not valid, Combatants that the rules for them do not allow, and a seed that is not permitted.
- **`applyTacticalInput(state, input)`** returns the state that the Tactical input leaves, or rejects it and says why.
- **`advanceTacticalCombat(state, ticks)`** returns the state after that many Ticks have passed, or the state at the end of the Tactical combat when it ends first. The same state and number of Ticks give the same state, whatever happened in between.
- **`getTacticalPath(state, combatant, tile, stepType)`** returns the Path of the least time that a Go to of the Combatant to `tile` with the Step type would start along, with its time, or that none leads there.
- **`getTacticalShots(state, combatant, tile)`** returns each shot the Combatant would have from `tile`: for each Combatant of the other side that is Able to fight and whose Tile has Line of sight to `tile`, and each Shot type its Weapon handling offers, the time of its Aim, its Hit chance with both Combatants as they stand but the shooter on `tile`, the distance, the cover of the target against `tile`, whether the shooter would be an Unseen attacker, and the least and the greatest damage outcome of a hit.
- **`getTacticalOutlook(state, side, tile)`** returns what would hold for a Combatant of `side` standing on `tile`: the cover of each of the four sides of the Tile, and each Combatant of the other side that is Able to fight and whose Tile has Line of sight to the Tile, with the cover the Tile has against the Tile of that Combatant and whether the Tile lies in the Cone of that Combatant.
- **`getWatchedTiles(state, who)`** returns the Watched Tiles of `who`, which is one Combatant or one side: every Tile that the Combatant watches, or that at least one Combatant of the side watches, each with the number of them that watch it.
- **`getSightLines(state, combatant)`** returns the Sight lines of the Combatant: each Combatant of the other side that one joins it to, with whether the Combatant alone watches, that one alone watches, or each watches the other.
- **`getTacticalStateAt(state, time)`** returns the state the Tactical combat had at `time`, a time from 0 to the time of `state`, [played again](#tactical-log) from its start.

Each time of these operations is a whole number of Ticks.

# TODOs

- TODO (later): What becomes of an Incapacitated Agent when the Agents retreat.
- TODO (later): An attack with a Weapon that has no Weapon handling, on a Combatant that stands on a Tile beside the attacker.
- TODO (later): Exhaustion that a Tactical combat adds, and Ammo that its shots spend.
- TODO (later): A Combatant that crouches.
- TODO (later): Tactical combat in a Campaign.
