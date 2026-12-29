# Quick Combat Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | QSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Quick combat simulator is for, why it stands apart from a Campaign, what it shares with the rest of the Combat simulator, how the teams it sets against each other come about, and what it tells of many Quick combats of the same teams. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

Judging how a Quick combat goes, or how the Quick combat replay draws it, takes two teams, a Combat map, and nothing else. The Quick combat simulator is the part of the [Combat Simulator](combat-simulator.md) on which the Game designer puts any Agents against any Enemies, has the Quick combat fought, and watches it in the [Quick combat replay](quick-combat-replay.md). It also fights the same teams many times at once, so that the Game designer learns in a moment what a team is worth against the Enemies of a Mission.

It is a tool for the Game designer and for testing, not part of playing the game. It has no [Campaign](../../foundation/core-concepts.md#campaign-and-session): it reads only the [Game build](../../foundation/core-concepts.md#game-build-and-content), and nothing it does is saved but its setup, so that the Game designer finds the teams as they were left.

A Quick combat only estimates how a Tactical combat goes. So the same teams can be set to fight a Tactical combat at any time, on the rest of the Combat simulator.

# Glossary

| Term | Definition |
| --- | --- |
| Quick combat simulator | The part of the [Combat simulator](combat-simulator.md#glossary) on which the Game designer sets up two teams, has [Quick combats](../../mechanics/quick-combat.md#glossary) fought between them, and watches one in the [Quick combat replay](quick-combat-replay.md#glossary). |

# Opening the Quick combat simulator

The Game designer switches the [Combat simulator](combat-simulator.md#both-kinds-of-combat) to Quick combats, and it opens with the kind of Combat that it was left with. A test, or a developer at work on it, must reach it without setting anything first, so an address of the game opens it directly.

# Layout

The Quick combat simulator has no [Campaign](../../foundation/core-concepts.md#campaign-and-session) to report on, so it has none of the regions of the [Campaign screen](campaign-screen.md). It shows the two teams, and beside them what they fight on and what came of it. A single Quick combat is watched on the whole screen, from which the Game designer comes back to the teams as they were.

# Teams

The teams are those of the [Combat simulator](combat-simulator.md#both-kinds-of-combat), whichever kind of Combat they were set up for. So a side is set up [in the same way](combat-simulator.md#setup), in rows of equal [Combatants](../../mechanics/domain-model.md#combatants): what they are, how many Missions they have survived, and what they carry and wear.

A whole side is filled at once, too: with a [TacticalCombatTeam](../../mechanics/attributes.md#tacticalcombatteam), or the [Enemies' side](../../mechanics/combat.md#condition-and-strength-in-a-fight) with the Enemies whom a new [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of one MissionSiteArchetype would have, who then fight on the [Combat map](../../mechanics/tactical-combat.md#combat-map) of that Mission site. Any other Combat map on which a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is fought can be chosen as well. Only those have the numbers that a Quick combat reads of its ground, so where the [Tactical combats](../../mechanics/tactical-combat.md#combat-map) are tried on another Combat map, the Quick combats take one of these instead.

The setup is among the [view options](combat-simulator.md#view-options) of the Combat simulator, so it outlasts the [Session](../../foundation/core-concepts.md#campaign-and-session).

## Combat ratings of the teams

How even a fight is should be seen before it is fought, so that the Game designer can tune a team against a Mission site by its numbers. So the [Combat ratings](../../mechanics/combat.md#condition-and-strength-in-a-fight) of both sides, and the one as a share of the other, follow every change of the teams at once and need no fight.

# Seed

The same teams with the same seed fight the same Quick combat, so the Game designer sees one again by fighting it again, and another seed shows the same teams fighting another way. A [Tactical setup seed](../../mechanics/tactical-combat.md#play) given in place of the seed sets the teams, the Combat map, and the seed to its own, so that a fight that was seen in one kind of Combat is tried in the other. Where no row can hold one of its Combatants, e.g. an Agent who has trained, or where it was fought with another [Variant](../../foundation/variants.md#glossary) than the one that is tried, the fight is fought just as the Tactical setup seed holds it.

# How likely the teams are to win

Two estimates stand beside the Combat ratings and follow every change of the teams as well:

- **[Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary):** they are the better estimate, but there are none for every fight. They tell only of Agents with what an [Agent](../../mechanics/domain-model.md#agency-and-agents) can have in a Campaign, against the Enemies of a Mission site and on its Combat map.
- **[Quick win rate](../../mechanics/quick-combat.md#glossary):** it is known for any two teams. The Quick combats from which it comes tell more than how many of them are won. So the Game designer also reads how many ended with each [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results), and how many of each side were dead or [Incapacitated](../../mechanics/combat.md#condition-and-strength-in-a-fight) on average.

The seed of the setup has no part in either. It decides only how the one Quick combat goes that the Game designer watches.

# Screenshot

The Quick combat simulator as the game draws it:

![Quick combat simulator Screenshot](../../../../images/screens/quick-combat-simulator.png)

_Captured on 2026-12-28 14:26 UTC._

# TODOs

- TODO (later): Limited [Ammo](../../mechanics/combat.md#ammo) in the Quick combat simulator, other than through a [Tactical setup seed](#seed).
