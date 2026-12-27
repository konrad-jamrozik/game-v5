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

# Let a quick shooter pay a smaller Shot cost

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Let a Combatant who is very good at fast shooting pay less for their shots in a Turn-based Tactical combat, e.g. a Shot cost 10% smaller, and perhaps raise their weapon or aim sooner. In a Phase every Combatant has the same time, and today only their Steps take less when they are quick: a Shot cost depends on the Weapon and the Shot type alone. The Game designer postponed this because it was not clear whether there is an Attribute for it.

Open questions:

- Which Attribute makes a shot cheaper. E.g., `shooting_accuracy` already narrows the Spread and `reflexes` already decides who makes a Reaction shot, so either would count twice, and a new Attribute would be the thirteenth.
- Whether the whole Shot cost shrinks, or only a part of it that stands for raising the weapon or for the Aim. The game data holds only the whole.

Finished when Tactical Combat says what makes a shot cheaper and the Implementation follows it.

# Give the Tactical AI another design for real-time fights

- Added: 2026-12-25 22:45 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Change the design of the Tactical AI so that it passes its whole Test run in the Simultaneous Combat mode as well. On 2026-12-25 the Game designer decided to publish it before it did, since more tuning no longer brought it nearer. The T3 thread "Tactical AI design options" proposes what to change, on the page "Smarter Tactical AI", <https://claude.ai/artifact/A5h2LmAZTPWWrZoK1DMXMi>: above all, the Tactical AI should know the rooms, Doors, and windows of a building as places, and send teams in together.

What was found while the present Tactical AI was built:

- What a Combatant foresees is about right for the next 10 Time Units. For any later time they expect far too little danger.
- They expect every opponent behind cover to lean out or to get up. Only about a quarter of them do so within the next 60 Time Units.
- They choose a Strike and a Use explosive by estimates alone, without looking ahead at what comes of it.
- Each decision looks ahead at many shots, which takes long. So in a fight of more than 26 Combatants each of them weighs much less, and the slowest Time Units of the large fight of the Tactical combat benchmark still take longer than its Responsiveness target allows.

Finished when the Tactical AI passes its whole Test run in both Combat modes and the large fight meets its Responsiveness target.

# Tune the Turn-based Tactical combat

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Tune the values of a Turn-based Tactical combat once the Game designer has played it on the Combat simulator V2. They were set so that its systems make sense together, and not so that a fight is balanced: how much harm a shot does, how much Suppression it brings, and how much Energy a Step takes are the same as in a Simultaneous one. The values to look at first are `phase_time` and `reaction_lead` in `tactical_combat_parameters.yaml` and the `shot_costs` of each Weapon in `weapon_handlings.yaml`. The Tactical AI must still pass its Test run with whatever they become.

Finished when the Game designer is content with how a Turn-based Tactical combat plays, with the values in the game data.

# Keep the Aim point the same however well the shooter shoots

- Added: 2026-12-27 02:13 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Change the game so that the Aim point no longer moves with how well the shooter shoots. Today a shot is aimed where a shot of its own Spread is likeliest to hit, so two shooters who take the same shot aim at different points of the body. The Game designer wants the Aim point to be the one for the standard Spread, i.e. the Spread the Weapon itself gives for that shot, about the middle of the body, so that a better shooter only has a narrower Spread around the same point. The page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, already shows it so, with level 5 of Shooting accuracy as the standard.

The change touches the definition of the Aim point and the section on what a shot hits in Tactical combat, and `aimOf` in the Implementation's `fire.ts`. It makes some shots hit less often, so the Tactical AI must pass its Test run again.

Finished when the Aim point of the same shot at the same target is the same for every shooter, and the Combat simulator V2 and the Shooting simulator show it so.

# Stop Energy from coming back during a Sprint step

- Added: 2026-12-27 02:18 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Change the game so that a Combatant regains no Energy while they make a Sprint step. Today their Energy recovery adds to their Energy in every Time Unit, whatever they do. How far they can Sprint before they are Winded then depends only on their Energy capacity, on what they carry, and on what a Sprint step costs, and not on their `speed`. The page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, already states it so.

The change touches Tactical strain and `strainOfTimeUnit` in the Implementation's `strain.ts`. The Tactical AI must pass its Test run again.

Finished when a Combatant regains no Energy during a Sprint step, and regains it as before during everything else.

# Let Agents grow apart from one another

- Added: 2026-12-27 02:53 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Make the growth of Agents more interesting once the new Attributes are in the game. On the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, each Mission gives an Agent the same points in each of the twelve Attributes, so all Agents who survived as many Missions are alike. The Game designer accepted this for now. What an Agent does on a Mission could decide what they get better at, e.g. more Shooting accuracy for one who shoots, and Training could do the same.

Finished when two Agents who survived as many Missions can differ in their Attributes because of what they did.
