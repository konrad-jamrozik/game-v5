# Combat Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Combat simulator is for, why it stands apart from a Campaign, and how the teams it sets against each other come about. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

Judging how a Combat goes, or how the Combat replay draws it, should not need a Campaign played up to the Combat in question. The Combat simulator is a screen on which the Game designer puts any Agents against any Enemies, has the Combat fought, and watches it in the [Combat replay](combat-replay.md).

It is a tool for the Game designer and for testing, not part of playing the game, so it can be hidden from the [Main menu](../../foundation/campaign-lifecycle.md#glossary). It has no [Campaign](../../foundation/core-concepts.md#campaign-and-session): it reads only the [Game build](../../foundation/core-concepts.md#game-build-and-content), every Combat it fights is a [Detached Combat](../../mechanics/combat.md#combat-rounds-and-results), and nothing it does is saved but its setup, so that the Game designer finds the teams as they were left.

# Glossary

| Term | Definition |
| --- | --- |
| Combat simulator | The screen of the GUI on which the Game designer sets up two teams, has a [Detached Combat](../../mechanics/combat.md#combat-rounds-and-results) fought between them, and watches it in the [Combat replay](combat-replay.md#glossary). |

# Opening the Combat simulator

The [Simulators dialog](main-menu.md#simulators) of the [Main menu](../../foundation/campaign-lifecycle.md#glossary) offers the Combat simulator unless a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting hides it. A test, or a developer at work on the Combat simulator, must reach it without setting anything first, so an address of the game opens it directly, whatever the setting is.

# Layout

The Combat simulator has no [Campaign](../../foundation/core-concepts.md#campaign-and-session) to report on, so it has none of the regions of the [Campaign screen](campaign-screen.md). It shows the two teams, side by side so that both are seen at once, and once they have fought, the Combat replay of their [Combat](../../mechanics/domain-model.md#combat), from which the Game designer comes back to the teams as they were.

# Teams

Every value a Combat reads of a [Combatant](../../mechanics/domain-model.md#combat) can be set, so that any Combat can be tried. A Combatant is first filled from the content, and each of their values can then be changed for them alone:

- **[Agent](../../mechanics/domain-model.md#agency-and-agents):** their Weapon gives them their [effective weapon damage](../../mechanics/agents-spec.md#combatant-attributes), and their Armor their [effective armor](../../mechanics/agents-spec.md#combatant-attributes).
- **[Enemy](../../mechanics/domain-model.md#combat):** their EnemyArchetype gives them all their values, as it gives them to a new Enemy of a Campaign.

What a Combatant was filled from also decides how the Combat replay draws it. A whole side is filled at once, too: the Agents' side from a [DetachedCombatTeam](../../mechanics/combat.md#detachedcombatteam), and the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat) with the Enemies whom a new [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of one MissionSiteArchetype would have.

The setup is a Global configuration setting, so it outlasts the [Session](../../foundation/core-concepts.md#campaign-and-session).

## Combat ratings of the teams

How even a Combat is should be seen before it is fought, so that the Game designer can tune a team against a Mission site by its numbers. So the [Combat ratings](../../mechanics/combat.md#combatant-condition-in-a-combat) of both sides, and the one as a share of the other, follow every change of the teams at once and need no Combat.

# Fighting the Combat

The same teams and the same Detached seed fight the same Combat, so the Game designer sees a Combat again by fighting it again, and another seed shows the same teams fighting another way. A [Combat setup seed](../../mechanics/combat.md#combat-rounds-and-results) given in place of the seed sets both teams to its Combatants, so that the Combat it was taken from, e.g. one of a Campaign, is fought again attack for attack. [Ammo](../../mechanics/combat.md#ammo) runs out only where a Combat setup seed limits it.

# Screenshot

The Combat simulator as the game draws it:

![Combat simulator Screenshot](../../../../images/screens/combat-simulator.png)

_Captured on 2026-12-12 04:11 UTC._

# TODOs

- TODO (later): Limited [Ammo](../../mechanics/combat.md#ammo) in the Combat simulator.
- TODO (later): Changed [GDR](../../foundation/core-concepts.md#game-build-and-content) values in the Combat simulator, e.g. another `incapacitation_skill_fraction`.
