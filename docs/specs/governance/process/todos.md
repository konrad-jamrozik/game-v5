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

Settle the open decisions left from slimming the specifications. The 14 decisions the code cannot settle are on the page "Fourteen open specification decisions", <https://claude.ai/artifact/PDobEiPRZ1Vvh3Gr6ix6Ru>, each with a recommendation. Two changes are recommended and not yet applied:

- GDRs: say that each Faction operation level is served by at least three MissionSiteArchetypes of kind response, rather than exactly three.
- GDRs: rename the heading "GDR catalog" to "Content intent".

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

Finished when Factions specifies the mechanic with its GDR values, the Implementation follows it, and a Balancing run shows whether existential defeats near Turn 150 fall.

# Let a quick shooter pay a smaller Shot cost

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Let a Combatant who is very good at fast shooting pay less for their shots in a Turn-based Tactical combat, e.g. a Shot cost 10% smaller, and perhaps raise their weapon or aim sooner. In a Phase every Combatant has the same time, and today only their Steps take less when they are quick: a Shot cost depends on the Weapon and the Shot type alone. The Game designer postponed this because it was not clear whether there is an Attribute for it.

Open questions:

- Which Attribute makes a shot cheaper. E.g., Shooting accuracy already narrows the Firing cone and Reflexes already decide who makes a Reaction shot, so either would count twice, and a new Attribute would be the thirteenth.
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

# Make large Tactical combats faster without a screen

- Added: 2026-12-27 20:25 PST
- T3 thread: Combat V2 headless slowdown
- T3 thread ID: `ed536eb0-aa6c-49bc-984e-9a0d8bd21f85`

Make a large Tactical combat that is fought to its end without a screen, as in an Autopilot run, take far less time. The page "Large fight speed estimate", <https://claude.ai/artifact/BkhvUcWomGGmtC5n8G8XmZ>, says where the time goes, lists 15 nested loops with their place in the code, estimates what each change saves, and says what is easy to get wrong. By its estimates, the large fight of the Tactical combat benchmark takes 17 s on one core today. All of it is worked out by math: nothing was measured for it and nothing is built.

What the page proposes, in this order:

- Profile one large fight, since the shares of the Tactical AI are only estimated. The Game designer wanted no such run so far, so ask first.
- Shorten the loops that change no decision, to about 12.5 s.
- Share what a side has worked out about the Combat map, and weigh stored places in place of every Tile, to about 8 s. The places are also part of "Give the Tactical AI another design for real-time fights", so build them once for both.
- Look only briefly at most options and play only the best two ahead, to about 3.8 s.
- Use WebAssembly only if that is not enough.

The Game designer decided on 2026-12-27 that the cores of the machine go to many Autopilot runs at once, one core for each, and that no single fight is split over several cores.

Finished when the Game designer is content with how long the large fight takes without a screen, and the Tactical AI passes its Test run at least as well as before.

# Tune the Turn-based Tactical combat

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Tune the values of a Turn-based Tactical combat once the Game designer has played it on the Combat simulator. They were set so that its systems make sense together, and not so that a fight is balanced: how much harm a shot does, how much Composure damage it does, and how much Energy a Sprint step takes are the same as in a Simultaneous one. The values to look at first are `phase_time` and `reaction_lead` in `tactical_combat_parameters.yaml` and the `shot_costs` of each Weapon in `weapon_handlings.yaml`. The Tactical AI must still pass its Test run with whatever they become.

Finished when the Game designer is content with how a Turn-based Tactical combat plays, with the values in the game data.

# Balance the Campaign with Tactical combat

- Added: 2026-12-28 01:10 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Balance the whole Campaign anew, together with the Game designer, now that every Mission is a Tactical combat. This is the first [Balance pass](../../implementation/mandatory/balance-pass.md#rounds-of-a-balance-pass), and the `balance-the-game` skill carries it out. The Game designer first tries out all the tools and wants to help with the balance, so do not start it alone, and do not tune the Basic Autopilot AI before it. More tuning of the Basic Autopilot AI will hardly help, because the Factions still escalate on the clock that was balanced for the way in which Missions were fought before.

It goes in this order:

1. The Game designer sets the first values on the Values screen.
2. The formula of the Combat rating is chosen from a short list, as `.claude/skills/foretell-the-winner.md` says.
3. The Balance tiers follow one after another. The Weapons come first, because after a change to what they do, the Combat rating has to be measured again, and the Odds model has to learn anew.

How the Basic Autopilot AI fared on 2026-12-28 with Tactical combats, on average over the first 100 Turns of 12 Campaigns:

- It won 21.6 Missions and lost 1.8. Another 10.1 Mission sites Expired, because it had no Winning team for them.
- It won no Response Mission of the operation levels 3 and 4, whose Enemies have Combat ratings from 3,101 to 10,526. Its Strike team had a Combat rating of 1,600 at Turn 50, 3,200 at Turn 75, and 4,800 at Turn 100.
- Panic was at 1% at Turn 25, 7% at Turn 50, 19% at Turn 75, and 37% at Turn 100.
- Its Agents reached an Average level of 4 by Turn 75 and stayed there, because it hires many new ones.

How it fared in twelve Campaigns that were played to their end with Quick combats:

- It lost all of them by Panic, half of them by Turn 146.
- Most of the Panic came from Mission sites of the operation levels 3 and 4 that Expired. On average it won 0.8 Missions of level 3 in a Campaign, and none of level 4.
- It won a raid on an outpost in eight of the twelve, and a raid on a logistics hub in none.

What was found about the values:

- What a Weapon is worth in a fight has little to do with its price. E.g., the combat pistol for 10 money is worth more than the rifle for 30, and the laser pistol for 300 more than the laser rifle for 800.
- Next to a higher Transport cap, no Armor is worth its money for the Basic Autopilot AI, so nobody wore one by Turn 100.

How often and by which Turn the Basic Autopilot AI should win is decided since then, and so is that what costs more has to be worth more. The Balance targets say both. What closes the gap is open, e.g. a slower clock of the Factions, higher rewards, or Agents who grow faster.

Finished when every Balance target holds, or the Game designer is content without that, with the values in the game data.

# Make the Combats of the game simpler than those of the simulators

- Added: 2026-12-29 08:50 PST
- T3 thread: Simulator tooling cleanup
- T3 thread ID: `1d1f503f-7601-4bb6-b847-31a000e8c126`

Take out of the Tactical combat of a Campaign the buttons and the information that a Player does not need there. In a Campaign it has to fit the Reference window, while the simulators, which only the Game designer uses, keep everything and have a much larger window. Its screen is apart from the simulators already, so nothing of these changes with it.

The Game designer wants to look at it in the game first, at the size of the Reference window, which Ctrl+X shows for every screen. So wait for what they say, and then take out what they name.

Finished when nothing is cut off at that size, and a Player can still lead a Tactical combat and follow it.

# Let Agents grow apart from one another

- Added: 2026-12-27 02:53 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Make the growth of Agents more interesting. As the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, proposed, each Mission gives an Agent the same Attribute points in each of the twelve Attributes, so all Agents who survived as many Missions are alike. The Game designer accepted this for now. What an Agent does on a Mission could decide what they get better at, e.g. more Shooting accuracy for one who shoots, and Training could do the same.

Finished when two Agents who survived as many Missions can differ in their Attributes because of what they did.
