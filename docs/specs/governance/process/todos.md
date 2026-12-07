# TODOs

| Metadata    | Value                                                           |
| ----------- | --------------------------------------------------------------- |
| Spec ID     | TODOS                                                           |
| Family      | Process                                                         |
| Audience    | Game designer                                                   |
| Owns        | The work the Game designer has set aside for later.             |
| Conventions | [Specification Conventions](../conventions/spec-conventions.md) |

# Overview

Each topic section below is one [Set-aside task](../conventions/spec-conventions.md#set-aside-tasks): work the Game designer has set aside for later, with the T3 thread it came from.

# Settle the open decisions from slimming the specifications

- Added: 2026-11-24 22:21 PST
- T3 thread: Merging Spec and Code Repositories
- T3 thread ID: `82296efa-3238-472a-9f0e-8ceb41fe87d2`

Settle the open decisions left from slimming the specifications. The 14 decisions the code cannot settle are on the page "Fourteen open specification decisions", <https://claude.ai/artifact/PDobEiPRZ1Vvh3Gr6ix6Ru>, each with a recommendation. Three changes are recommended and not yet applied:

- Combat: state that an attacking Agent gains more combat experience from a hit than from a miss, and a defending Agent more from a miss than from a hit.
- GDRs: say that each Faction operation level is served by at least three MissionSiteArchetypes of kind response, rather than exactly three.
- GDRs: rename the heading "GDR catalog" to "Content intent".

# Settle what the Compendium View shows for Equipment

- Added: 2026-11-24 22:21 PST
- T3 thread: Merging Spec and Code Repositories
- T3 thread ID: `82296efa-3238-472a-9f0e-8ceb41fe87d2`

The Compendium View's specification describes an Ammo data sheet and the "Ammo" and "Price" rows of Weapons and the "Price" row of Armors, which the game does not draw. Either the game draws them or the specification drops them.

# Generate the Screenshots again after the Reference window redesign

- Added: 2026-11-24 22:24 PST
- T3 thread: Fit Game UI to 1408x784 Screens
- T3 thread ID: `42b665aa-ff94-40b0-8819-89662f41cb0b`

Generate the Screenshots again after the redesign that fits every screen to the Reference window of 1408 × 784. The Screenshots still show the layouts from before it, e.g. the wide Side panel. They were left alone because each was captured less than 72 hours earlier; the oldest pass that age on 2026-11-26 19:47 UTC and the newest on 2026-11-27 00:10 UTC. After that, run `npm run screens:capture` in `game-v5-impl-web`, which already captures in the Reference window, and commit the images that differ with their new capture times.

# Design a Faction suppression mechanic

- Added: 2026-11-27 07:21 PST
- T3 thread: Autopilot Full Team Share Impact
- T3 thread ID: `3261ab9d-3d64-43b7-a059-cdfe14153942`

Design and add a Faction suppression mechanic, so that a player who presses a Faction early is not overrun by its first existential operation. The Autopilot studies of 2026-11-27 found that every existential defeat came from a level 5 operation at about Turn 150, when no Agency the AI could field rated more than about 100% of its 99 Enemies.

The Game designer's design: winning an Initiative Mission against a Faction delays that Faction's next escalation of its Faction activity level, e.g. by 1 Turn for `raid_safehouse`, 3 for `raid_outpost`, 10 for `raid_logistics_hub`, and 20 for `raid_regional_stronghold`. Each further win of the same MissionSiteArchetype against the same Faction delays less, so that a player cannot suppress a Faction indefinitely.

Open questions for the specification:

- How the delay shrinks with each repeated win, e.g. halving, and whether a delay of less than one Turn rounds to none.
- Whether the delays are GDR values of each MissionSiteArchetype of kind `initiative`, as the Game designer's numbers suggest.
- What the player sees, e.g. a Faction's "escalates no sooner than Turn N", since a delay the player cannot see is not one they can plan around.
- How it interacts with the Basic Autopilot AI, which already farms Won rungs to lower Panic, and with Operation level spacing, which already keeps level 5 operations 20 Turns apart.

Finished when Factions specifies the mechanic with its GDR values, the Implementation follows it, and an Autopilot Lab run shows whether existential defeats near Turn 150 fall.

# Bring a catalogue of Pieces, its Combat maps, and a review tool into the game

- Added: 2026-12-06 21:06 PST
- T3 thread: Textured Combat Map Art Prototype
- T3 thread ID: `93413466-a574-4d12-a59a-1ba18c21e198`

Bring the look of the page "Combat Map Graphics Lab", <https://claude.ai/artifact/KfZcbv3dfnb56ZNsYbSPdC>, into the game: more kinds of Piece than the six of Tactical Combat, each with textured Voxels, Combat maps dressed with them, and a tool in which the Game designer reviews each kind alone and on small Combat maps. The plan, with a recommendation for each decision, is on the page "Art Over Voxels", <https://claude.ai/artifact/TZPkXzdaq7S5M5qUzU5MNg>. Nothing of it is built.

The Game designer decided on 2026-12-06:

- **Look:** the Combat simulator V2 draws the Combat map with the graphics of the Graphics lab: textures, roofs, and the effects and sounds of its Blasts. The textured look is the default. The flat colours of today are no longer needed.
- **Roofs:** the Map view draws roofs, hides them while walls are cut down, and has a View option that turns them off.
- **Voxels in the rules:** each Voxel of a Piece that stands stops a line, in place of the Height of its kind, e.g. a shot passes under a table and through a window between its sill and its lintel. This is done at once, not after a step that keeps the Height.
- **Pieces on several Tiles:** one Piece may fill a rectangle of Tiles, e.g. a van, and no Combatant stands on any of them.
- **Body:** the body of a Combatant becomes stored Voxels of its figure, in place of the round column.
- **Review tool:** the tool that shows the catalogue may be separate from the game, as the bench tools are.
- **3D models:** the Game designer imports them later from Tripo, <https://www.tripo3d.ai/>, whose subscription allows their use, as glTF files. None is needed before the round looks.

Still open:

- Whether the flat colours stay as a View option, because the tints of Tile scores read best on them, or are removed.
- Whether the body as stored Voxels comes in the same change as the Voxels of Pieces in the rules, since both change Line of sight, Line of fire, what a shot hits, and the Tactical AI.

The order of work the plan proposes: the kinds of Piece as content; the drawing of the Graphics lab in the Map view; the review tool; new kinds in batches; the Combat maps dressed with them; and round looks drawn over the Voxels.

Finished when the kinds of Piece are content, the Map view draws each with its look, the Game designer can review each kind in the tool, and at least one CombatMap of the Game build uses the new kinds.
