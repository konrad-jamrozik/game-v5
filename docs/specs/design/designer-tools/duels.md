# Duels

| Metadata | Value |
| --- | --- |
| Spec ID | DUEL |
| Family | Designer Tools |
| Audience | Game designer, Implementer |
| Owns | What a Duel is, how the two Combatants of one are set up, on which ground and how it is fought, what is counted of many Duels, which Stats of the two are laid side by side, and how far the counts can be trusted. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether one Combatant is better than another shows in their Attribute levels only in part. A better shot may still lose to one who notices them first, and a tough one who carries too much may never get close. Two lists of numbers do not tell which of these counts most.

A Duel tells it the way a Mission would: the two fight a Tactical combat alone, by every rule of the game, on ground where nothing helps either of them. Many Duels with the same two show who wins how often, and how soon. Beside the counts stand the Stats of both, each worked out against the other, so that the Game designer sees why the counts come out as they do.

# Glossary

| Term | Definition |
| --- | --- |
| Duel | A [Tactical combat](../mechanics/tactical-combat.md#combat-map) of one [Combatant](../mechanics/domain-model.md#combatants) against another, on bare ground, which begins with the two the Duel distance apart. |
| Duel distance | How many [Tiles](../mechanics/tactical-combat.md#combat-map) apart the two Combatants of a Duel stand when it begins. |
| Compared Stats | The [Stats](../mechanics/attributes.md#glossary) of the two Combatants of a Duel as it begins, each worked out for that Combatant as they are set up and against the other. |

# The two Combatants

Each of the two is set up as a Combatant of a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is: from a [Combatant archetype](../mechanics/attributes.md#glossary), and from the AgentArchetype, i.e. as an average new [Agent](../mechanics/domain-model.md#agency-and-agents), with the number of Missions that they have survived since. Then any of their twelve [Attribute levels](../mechanics/attributes.md#glossary), their Weapon, their Armor, their [Explosives](../mechanics/tactical-combat.md#blasts), their [exhaustion](../mechanics/agents-spec.md#condition-of-a-combatant), and the [Health](../mechanics/attributes.md#glossary) that they have left may be set otherwise. So a Duel answers both "how does an [Agent](../mechanics/domain-model.md#agency-and-agents) with ten Missions fare against a Lieutenant?" and "what if the same Agent were tired and half hurt?".

The first fights for the Agents' side and the second for the [Enemies' side](../mechanics/combat.md#condition-and-strength-in-a-fight). Only the Agents' side can retreat, so whoever stands for an Agent stands first.

# Ground

The ground is a bare floor that the Duel builds and that is not content. It has room enough round the two that neither has to stop at its edge. Nothing on it gives cover, so that what the two are decides, and nothing of the ground does.

![The ground of a Duel, seen from above: a bare floor with an Agent at the left and an Enemy at the right, who face each other 12 Tiles apart. There are 8 Tiles of floor behind and beside each of them.](../../../images/visuals/duels/ground.svg 'The ground of a Duel with a Duel distance of 12 Tiles. Any distance from 1 to 40 Tiles can be chosen.')

The distance is set at the bottom left of the [One-on-one simulator](../ui/screens/one-on-one-simulator.md#screenshot), which opens with 12 Tiles.

The two begin on one line, the Duel distance apart, each facing the other and in the open. From there the Tactical AI plays both sides as it plays a Mission: it decides whether each moves, kneels, shoots, throws, or strikes.

# Fighting many Duels

A single Duel tells little, because chance decides each shot. So the Duels of one setup are fought many times over, in the [Combat mode](../mechanics/tactical-combat.md#play) that the Game designer chooses, each with the next seed of 1, 2, 3, and on. The same setup thus always gives the same counts, and a changed setup differs only by what was changed.

A Duel ends as a Tactical combat ends, and its [Combat outcome](../mechanics/combat.md#combat-rounds-and-results) tells who won it:

- **Won:** the first won, i.e. the second can no longer fight.
- **Wiped:** the second won.
- **Retreated:** neither won. The first retreated, or the Duel went on too long and was stopped.

Of the Duels of one setup there are counted how many each of the two won, how many neither won, and how long a Duel that one of them won took on average.

# Compared Stats

The Compared Stats are those that the rules of Tactical combat read, by the [Stats of the Attributes](../mechanics/attributes.md#stats), and they come from the Tactical combat of the first Duel at its start. Each is that of the Combatant as they are set up, i.e. with what their wounds take from their [Combat skills](../mechanics/attributes.md#glossary), with what their load leaves of their pace, and with what their exhaustion takes from their [Energy recovery](../mechanics/tactical-strain.md#the-body) and adds to their [Morale damage](../mechanics/tactical-strain.md#the-nerve).

Where a Stat sets two Combatants against each other, e.g. the Noticing distance or the Strike chance, the other is the opponent of the Duel. Without an opponent, such a Stat is stated against a trained soldier, so the same Combatant may have another [Strike chance](../mechanics/tactical-combat.md#shots) here than elsewhere.

The [Hit chance](../mechanics/combat.md#combat-rounds-and-results) of each is that of a [Snap shot](../mechanics/tactical-combat.md#shots) at the other at the Duel distance, as the Tactical combat works it out for the two where they begin.

# How far the counts can be trusted

The counts are as true as the Duels that make them, and a Duel is not a Mission. Three things limit them:

- **They are fought, not estimated.** Each Duel is a whole Tactical combat, so the counts hold as far as the rules and the Tactical AI do, and a mistake of the Tactical AI shows in them too.
- **A few Duels tell only a clear difference.** Two Combatants of whom one wins nearly always are told apart by a few Duels. Two who are close need many more, and the Game designer chooses how many.
- **Bare ground favours some Combatants.** A Mission has cover, from behind which one who is quiet and quick gets close unseen. In a Duel nobody can hide, so the counts say who is better face to face, not who is better on a Mission.
