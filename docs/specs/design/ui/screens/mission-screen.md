# Mission Screen

| Metadata | Value |
| --- | --- |
| Spec ID | MSCR |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Mission screen is for, what of the Combat simulator it has and what it leaves out, and what it tells the Player of the Enemies. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Player fights a [Mission](../../mechanics/missions.md#playing-a-mission) on the Mission screen, or watches there how one went. The screen has the same marks and the same orders as the [Combat Simulator](combat-simulator.md), on which the Game designer tries a [Tactical combat](../../mechanics/tactical-combat.md#combat-map), so that what is learned on one screen holds on the other. What differs follows from who is there and what for: the Player fights one Tactical combat, and it counts.

Both screens are made of the same parts, e.g. the [Map view](combat-simulator.md#glossary), and yet the Mission screen is a screen of its own. So it can become simpler without taking anything from the Game designer, and a change to a simulator does not change the game.

# Glossary

| Term | Definition |
| --- | --- |
| Mission screen | The screen of the GUI, over the [Campaign screen](campaign-screen.md), on which the Player plays or watches the [Tactical combat](../../mechanics/tactical-combat.md#combat-map) of one [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). |

# What differs from the Combat simulator

The Mission screen leaves out what a Player has no use for, and adds nothing of its own:

- **Nothing to set up:** the [Campaign](../../foundation/core-concepts.md#campaign-and-session) has decided who fights, where they start, and in which [Combat mode](../../mechanics/tactical-combat.md#play). The Player looks at the ground and begins the fight, which stands still until they let it go on.
- **No second try:** the fight is not begun again on this screen, and no other seed is offered. Whether a Mission can be [redone](../../mechanics/missions.md#redoing-a-mission) is decided outside of it.
- **One side to lead:** the Player leads the Agents alone. [Orders by pointer](combat-simulator.md#orders-by-pointer) are on from the start, because the Player came to give them.
- **Fewer controls:** what serves the building of Tactical combat is left out, e.g. the outlines of the Voxels and the steps of several Ticks. The marks that tell what the Tactical AI has in mind are there and off at first, because they help only somebody who wants to know more. How the Player looks at a fight is kept apart from how the Game designer does, in a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting of its own.
- **Less room:** the Mission screen has to fit the [Reference window](../visual-design.md#glossary), and the [Combat simulator](combat-simulator.md#glossary) does not. So it [may be simpler](../visual-design.md#fights-in-the-game), with fewer buttons and less information.

# What the Player knows

The [Enemies](../../mechanics/domain-model.md#combatants) act on what they know, so the fight is fair only while the Player knows no more than their Agents. So the [Map view](combat-simulator.md#glossary), the [Combat panel](combat-simulator.md#glossary), the [Combatant menu](combat-simulator.md#glossary), and the [Tactical log](../../mechanics/tactical-combat.md#play) all tell what the Agents' side knows. During [Placement](../../mechanics/tactical-combat.md#play) neither an [Enemy](../../mechanics/domain-model.md#combatants) nor their [Starting area](../../mechanics/tactical-combat.md#combat-map) shows. How many Enemies there are is told, because the [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has told it already. Whether the Enemies have noticed an [Agent](../../mechanics/domain-model.md#agency-and-agents) is not told, because no Agent could say.

Once the fight has ended, everything shows, and so it does whenever a Mission is watched. By then nothing is left to decide, and the Player learns what they could not see.

# Leaving it

A Player who leaves a fight that is under way [loses it](../../mechanics/missions.md#playing-a-mission), so the screen asks them first. One that has ended leads back to where the Player came from, with what came of it.

# Screenshot

The Mission screen before the fight begins, as the game draws it:

![Mission screen Screenshot](../../../../images/screens/mission-screen.png)

_Captured on 2026-12-28 04:57 UTC._
