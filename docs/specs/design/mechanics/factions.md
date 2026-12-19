# Factions

| Metadata | Value |
| --- | --- |
| Spec ID | FACTION |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | Why and how a Faction escalates and carries out operations, what eliminates it, what the Player may not know of it, and what the Faction GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Factions are the pressure the [Agency](domain-model.md#agency-and-agents) works against: left alone, a [Faction](domain-model.md#factions) only grows more dangerous, and nothing but elimination stops it. Every Faction a [Campaign](../foundation/core-concepts.md#campaign-and-session) will ever have exists from its start.

A Faction's danger is its Faction activity level, which sets how often it acts and how severely. After a random number of Advance turns at one level the Faction moves up to the next, until it reaches a final level, and it never moves back. At random intervals it carries out a [Faction operation occurrence](domain-model.md#factions), whose Faction operation level decides how much is at stake. Each one creates a [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), the Agency's chance to stop it.

Factions builds on [Domain Model](domain-model.md): Domain Model says that Factions create Response Mission sites, and Factions says when they do and how severe each operation is.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Faction activity level | How aggressively a [Faction](domain-model.md#factions) currently acts: how often it carries out operations and how severe they are. |  |
| Faction operation level | How severe one [Faction operation occurrence](domain-model.md#factions) is; it decides the [Consequences](domain-model.md#leads-investigations-mission-sites-and-missions) of the [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) the occurrence creates. |  |

# Faction GDRs

How fast each Faction grows dangerous, and what is at stake when it acts, is content. Three [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling) describe it: a FactionArchetype for each Faction, a FactionActivityLevel for each Faction activity level, and a FactionOperationLevel for each Faction operation level.

## FactionArchetype

A FactionArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of one Faction. The Factions share the Faction activity levels and differ in how soon they leave the first one.

| Property | Meaning |
| --- | --- |
| `name` | The Faction's display name. |
| `initial_lasts_turns` | How many [Advance turns](../foundation/engine-contract.md#player-actions-and-turns) the Faction stays at the first level of a new [Campaign](../foundation/core-concepts.md#campaign-and-session): a range `[lo, hi]`, both ends included, out of which a number is drawn at random. Raise it, and the Faction stays harmless for longer. `[0, 0]` has it start at the level after the first. |

## FactionActivityLevel

The FactionActivityLevels form a chain from the one first level, at which every Faction starts, to a final level. A Faction follows it without ever coming to the same level twice.

| Property | Meaning |
| --- | --- |
| `name` | The level's display name. |
| `lasts_turns` | How many Advance turns a Faction stays at this level: a range `[lo, hi]`, both ends included, out of which a number is drawn at random. A draw of 0 has the Faction pass over the level. It is `per_faction` for the first level, for which each FactionArchetype has its own range, and `null` for a final level, at which a Faction stays for the rest of the Campaign. |
| `operation_every_turns` | How many Advance turns lie between two Faction operation occurrences of a Faction at this level: a range `[lo, hi]` out of which a number is drawn at random, at least 1, or `null` for a level without operations. Raise it, and the Faction acts less often. |
| `operation_level_weights` | How severe the operations at this level are: a map from the `level` of a FactionOperationLevel to a whole-number weight. The greater the weight of one against the others, the more often an operation has that Faction operation level. It is empty for a level without operations. |
| `next` | The FactionActivityLevel to which a Faction moves when its time at this level ends, or `null` for a final level. |

## FactionOperationLevel

A FactionOperationLevel says how severe one operation is and what is at stake at its Response Mission site. Which operation it is, a [MissionSiteArchetype](missions.md#missionsitearchetype) says.

| Property | Meaning |
| --- | --- |
| `level` | The Faction operation level as a whole number from 1 up, the higher the more severe. Other GDRs name the FactionOperationLevel by it. |
| `name` | The level's display name. |
| `on_win` | An [Effect list](../foundation/effect-lists.md#glossary): what the [Agency](domain-model.md#agency-and-agents) gains when a [Response Mission](domain-model.md#leads-investigations-mission-sites-and-missions) at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) of this level is Won. |
| `on_ignored_or_lost` | An Effect list: what it costs when a Response Mission site of this level is Expired or its [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is Lost. |
| `min_turns_between` | Optional: the fewest [Turns](../foundation/engine-contract.md#player-actions-and-turns) between two operations of this level, whichever Factions carry them out. Without it, they can follow one another at any interval. |

# Faction activity

Each Faction keeps two countdowns, one to its next Faction activity level and one to its next operation, and both are hidden from the player. Their lengths are drawn at random from the ranges of the level, so the timing differs from Campaign to Campaign. Both run on whatever [Mission sites](domain-model.md#leads-investigations-mission-sites-and-missions) the Faction still has open, so ignoring one buys no time.

## Escalation

A Faction only escalates: it moves along `next` and never to an earlier level, so waiting never makes a Faction weaker. A higher level can bring operations more often, more severe ones, or both.

## Faction operation occurrence generation

When the countdown to its next operation ends, a Faction carries out one operation. How severe it is, is drawn by the weights of the Faction activity level the Faction is at by then, so an operation in the Advance turn of an escalation already belongs to the new level. What the operation is, its [Response Mission site](missions.md#mission-site-creation) decides.

## Operation level spacing

The gravest operations are spaced out across all Factions, so that the Agency never faces two of them at once, e.g. two existential ones. Where a Faction operation level with a `min_turns_between` would come again too soon, the operation takes place all the same but at the next lower level.

# Elimination

Elimination puts a Faction out of action for the rest of the Campaign: it no longer escalates and carries out no operation. Nothing undoes it.

Only the [Effect kind](../foundation/effect-lists.md#glossary) `eliminate_faction` does it, whose value is always `true`. Game data gives such an [Effect](../foundation/effect-lists.md#glossary) to the completion of a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions), which eliminates the Faction of the Lead, or to the win of an [Initiative Mission](domain-model.md#leads-investigations-mission-sites-and-missions), which eliminates the Faction that its Mission site targets.

# Player-visible information

How dangerous a Faction has become is never shown: the player judges it from the operations the Faction carries out. So the Faction activity level, an escalation, both countdowns, and the game data behind them are hidden, even once the Faction is [Eliminated](domain-model.md#factions). What has come into the open is shown: which Factions there are, whether each is Eliminated, and the Faction operation level of every operation that has taken place.

# TODOs

- TODO (later): Faction suppression of [Faction activity](#faction-activity).
