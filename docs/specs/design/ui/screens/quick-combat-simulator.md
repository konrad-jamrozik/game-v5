# Quick Combat Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Quick combat simulator is for, why it stands apart from a Campaign, how the teams it sets against each other come about, and what it tells of many fights at once. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

Judging how a Quick combat goes, or how the Quick combat replay draws it, takes two teams, a Combat map, and nothing else. The Quick combat simulator is a screen on which the Game designer puts any Agents against any Enemies, has the Quick combat fought, and watches it in the [Quick combat replay](quick-combat-replay.md). It also fights the same teams many times at once, so that the Game designer learns in a moment what a team is worth against the Enemies of a Mission.

It is a tool for the Game designer and for testing, not part of playing the game, so it can be hidden from the [Main menu](../../foundation/campaign-lifecycle.md#glossary). It has no [Campaign](../../foundation/core-concepts.md#campaign-and-session): it reads only the [Game build](../../foundation/core-concepts.md#game-build-and-content), and nothing it does is saved but its setup, so that the Game designer finds the teams as they were left.

A Quick combat only estimates how a Tactical combat goes. The Tactical combat itself is tried on the [Combat Simulator V2](combat-simulator-v2.md).

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Quick combat simulator | The screen of the GUI on which the Game designer sets up two teams, has [Quick combats](../../mechanics/quick-combat.md#glossary) fought between them, and watches one in the [Quick combat replay](quick-combat-replay.md#glossary). | Combat simulator, which does not tell it from the Combat simulator V2 |

# Opening the Quick combat simulator

The [Simulators dialog](main-menu.md#simulators) of the [Main menu](../../foundation/campaign-lifecycle.md#glossary) offers the Quick combat simulator unless a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting hides it. A test, or a developer at work on it, must reach it without setting anything first, so an address of the game opens it directly, whatever the setting is.

# Layout

The Quick combat simulator has no [Campaign](../../foundation/core-concepts.md#campaign-and-session) to report on, so it has none of the regions of the [Campaign screen](campaign-screen.md). It shows the two teams, and beside them what they fight on and what came of it. A single Quick combat is watched on the whole screen, from which the Game designer comes back to the teams as they were.

# Teams

A team should be tried in both kinds of [Combat](../../mechanics/combat.md#combat-rounds-and-results) without setting it up twice in two ways. So a side is set up as it is on the [Combat Simulator V2](combat-simulator-v2.md#setup), in rows of equal [Combatants](../../mechanics/domain-model.md#combatants): what they are, how many Missions they have survived, and what they carry and wear.

A whole side is filled at once, too: with a [TacticalCombatTeam](../../mechanics/attributes.md#tacticalcombatteam), or the [Enemies' side](../../mechanics/combat.md#condition-and-strength-in-a-fight) with the Enemies whom a new [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of one MissionSiteArchetype would have, who then fight on the [Combat map](../../mechanics/tactical-combat.md#combat-map) of that Mission site. Any other Combat map on which a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is fought can be chosen as well.

The setup is a Global configuration setting, so it outlasts the [Session](../../foundation/core-concepts.md#campaign-and-session).

## Combat ratings of the teams

How even a fight is should be seen before it is fought, so that the Game designer can tune a team against a Mission site by its numbers. So the [Combat ratings](../../mechanics/combat.md#condition-and-strength-in-a-fight) of both sides, and the one as a share of the other, follow every change of the teams at once and need no fight. That of the Enemies counts the [Ground factor](../../mechanics/missions.md#glossary) of the Combat map, as it does [where a team is chosen](missions-view.md#combat-ratings).

# Seed

The same teams with the same seed fight the same Quick combat, so the Game designer sees one again by fighting it again, and another seed shows the same teams fighting another way. A [Tactical setup seed](../../mechanics/tactical-combat.md#play) given in place of the seed sets the teams, the Combat map, and the seed to its own, so that a fight that was seen in one kind of Combat is tried in the other. Where no row can hold one of its Combatants, e.g. an Agent who has trained, the fight is fought just as the Tactical setup seed holds it.

# Odds

A single fight says little about a team, because chance has a large part in it. So the Game designer can have the same two teams fight many Quick combats at once, each with a seed of its own. What they read is how many of them ended with each [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results), and how many of each side were dead or [Incapacitated](../../mechanics/combat.md#condition-and-strength-in-a-fight) on average.

# Screenshot

The Quick combat simulator as the game draws it:

![Quick combat simulator Screenshot](../../../../images/screens/quick-combat-simulator.png)

_Captured on 2026-12-28 14:26 UTC._

# TODOs

- TODO (later): Limited [Ammo](../../mechanics/combat.md#ammo) in the Quick combat simulator, other than through a [Tactical setup seed](#seed).
- TODO (later): Changed [GDR](../../foundation/core-concepts.md#game-build-and-content) values in the Quick combat simulator, e.g. another `retreat_below_agent_rating_fraction`.
