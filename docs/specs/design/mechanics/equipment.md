# Equipment

| Metadata | Value |
| --- | --- |
| Spec ID | EQUIP |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | How the Agency comes to have Weapons, Armors, and Ammo, who carries them, and what a Mission makes of them, why each works as it does, and what the EquipmentParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

What an [Agent](domain-model.md#agency-and-agents) carries into a fight is the [Agency](domain-model.md#agency-and-agents)'s own stock, not a gift of the game. The Agency keeps its Weapons, Armors, and rounds in its Storage, and each Agent wears one Weapon and one Armor taken from it. So the Player decides who gets the best of a limited stock.

Better gear is earned by fighting. An interrogation shows the Agency where to buy an Item, a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) brings the [Enemies](domain-model.md#combatants)' Weapons back as spoils, and a lost one can cost the Agents' gear.

Equipment builds on [Combat](combat.md) and [Missions](missions.md). Combat says what a Weapon and an Armor are, Missions says where they are put to use, and Equipment says how the Agency comes to have them and who carries them.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Item | A [Weapon](combat.md#weapon) or an [Armor](combat.md#armor) that has a `price`, i.e. one the [Agency](domain-model.md#agency-and-agents) can hold in Storage, buy, and sell. | Inventory item; gear piece |
| Storage | What the Agency holds and no [Agent](domain-model.md#agency-and-agents) wears: for each Item and each [AmmoType](combat.md#ammotype), a count of at least 0. | Inventory; armory |
| Fallback Armor | The Armor an Agent wears when they wear no Item Armor, `fallback_armor` of [EquipmentParameters](#equipmentparameters), e.g. a uniform. It is never an Item and cannot be taken away, and neither can the [Fallback Weapon](combat.md#ammo). |  |
| Equipped count | For one Item, the number of [Serving](agents-spec.md#agent-statuses) Agents wearing it. |  |
| Owned count | For one Item, its count in Storage plus its Equipped count; for one AmmoType, its count in Storage. |  |
| Unlocked | Whether the Agency may buy an Item or an AmmoType. |  |
| Sale value | The money selling Items brings: [a share of their `price`](#selling-items). |  |
| Ammo short | Whether Storage holds fewer rounds of an AmmoType than the Serving Agents whose Weapons use it, counting at most the [Transport cap](domain-model.md#agency-and-agents) of them, should have at hand. |  |
| Recovered Item | An Item worn by an Agent [Killed](agents-spec.md#agent-statuses) in a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), which goes back into Storage. Spoils of war are never Recovered Items. | Returned item |
| Spoils of war | The Weapons and [Ammo](combat.md#ammo) a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) adds to Storage. | Loot |

# Equipment GDRs

What an Item and a round cost, and which interrogation unlocks them, are game data, so that the Agency's stock can be rebalanced without changing a rule. The [Weapon](combat.md#weapon), [Armor](combat.md#armor), and [AmmoType](combat.md#ammotype) GDRs carry these properties, and EquipmentParameters holds the rest.

## EquipmentParameters

EquipmentParameters bundles the values that belong to no single Weapon, Armor, or AmmoType.

| Property | Meaning |
| --- | --- |
| `fallback_armor` | A reference to the Fallback Armor: an Armor with no `price`. |
| `starting_ammo` | For each AmmoType it lists, the rounds of it in the Storage of a new [Campaign](../foundation/core-concepts.md#campaign-and-session), a whole number of at least 1. An AmmoType it does not list starts at 0. |
| `sale_price_fraction` | The share of `price` that selling brings: a decimal number greater than 0 and at most 1. |
| `spoils_ammo_max` | The most rounds that one Weapon of the spoils of war brings with it: a whole number of at least 0. How many it brings is random, from none up to this. |
| `ammo_short_rounds_per_agent` | How many rounds of an AmmoType Storage should hold for each [Serving](agents-spec.md#agent-statuses) Agent whose Weapon uses it, so that it is not Ammo short: a whole number of at least 0. Raise it, and the Player is warned earlier. |

# Storage

Storage holds counts, not individual Items: two Items of one Weapon are interchangeable. A new [Campaign](../foundation/core-concepts.md#campaign-and-session) starts with some rounds and no Item, because the Agents of the initial roster wear what they come with. Every Item is either in Storage or worn by an Agent until it is sold or lost.

Nothing about the stock is hidden, because the Player decides what to equip, buy, and sell from what the Agency holds.

# Unlocked Items

The Agency can buy only what its interrogations have shown it where to get. An Item with an `unlocked_by` becomes Unlocked once any one of the [Leads](domain-model.md#leads-investigations-mission-sites-and-missions) that it lists is completed, and an Item without it is Unlocked from the start. An AmmoType becomes Unlocked with the first Weapon that uses it. What is Unlocked stays so for the rest of the [Campaign](../foundation/core-concepts.md#campaign-and-session).

The Player does not see what an interrogation will unlock: completing it is how the Player finds out.

Being Unlocked governs only buying: the Agency can equip and sell an Item it has never been able to buy, e.g. one from the spoils of war.

# Equipping Agents

Every [Serving](agents-spec.md#agent-statuses) Agent wears exactly one Weapon and one Armor, each either an Item or the Fallback Weapon or Fallback Armor. The Player may change either at any time, whatever the Agent is doing, even when they are [Deployed](agents-spec.md#assignments) already. An Item that is put on comes out of Storage, and the one it replaces goes back, so gear passes from Agent to Agent without loss.

The Fallback Weapon and the Fallback Armor never come from Storage and never run out, so that no Agent is ever without a Weapon and an Armor. The Fallback Weapon is no good for a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), though: an Agent who has nothing better is not [Capable for deployment](missions.md#glossary).

## Equipment of new and departing Agents

An Agent of the initial roster comes with the Weapon and the Armor of their [AgentArchetype](agents-spec.md#agentarchetype). A hired Agent comes with that Armor but only with the Fallback Weapon, so that the Agency arms the Agents it hires from its own Storage. When an Agent is [Dismissed](agents-spec.md#agent-statuses), every Item they wear goes into Storage.

# Buying Items

The Agency buys Unlocked Items and rounds at their `price`, as many as it can pay for, and has them in Storage at once.

# Selling Items

The Agency can sell any Item and any rounds it owns, Unlocked or not, for a share of their `price`. Selling may also take Items off the Agents who wear them, from those of the lowest [Average level](attributes.md#glossary) first, and leaves those with the Fallback Weapon or the Fallback Armor.

# Ammo short

The Agency should not send Agents on a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) with too few rounds for their Weapons, and nothing else warns the Player of it, because no [Combat rating](combat.md#condition-and-strength-in-a-fight) reads the rounds in Storage. So each AmmoType is Ammo short or not, for the Player to see. It depends on how many Agents carry a Weapon that uses it, but on no more of them than the [Transport cap](domain-model.md#agency-and-agents) lets fight at once.

# Mission equipment

A [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) settles the equipment of its team when it is resolved, so that winning pays and losing costs gear. The rounds in Storage are left as they are, whatever the team shoots.

## Mission equipment losses

What becomes of the Items worn by the Agents of the team depends on the [Combat outcome](combat.md#combat-rounds-and-results): whoever holds the field keeps the gear of the fallen.

| Combat outcome | Agents Killed in the Mission | Survivors |
| --- | --- | --- |
| Won | Their Items go into Storage as Recovered Items. | Keep their Items. |
| Retreated | Their Items are lost. | Keep their Items. |
| Wiped | Their Items are lost. | Their Items are lost, and they are left with the Fallback Weapon and the Fallback Armor. |

## Spoils of war

A Won Mission brings back what the [Enemies](domain-model.md#combatants) carried, except their Armor, which the fight has ruined. For every [Enemy](domain-model.md#combatants) of the [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), whatever became of them, the Agency gains their Weapon, if that is an Item, and a few rounds for it. So Weapons can be won, and Armor only bought.

# TODOs

- TODO (later): Armor taken as spoils of war, e.g. a chance that an Enemy's Armor survives the fight.
- TODO (later): The [Ammo](combat.md#ammo) that a Mission [uses up](#mission-equipment), that of the Enemies included.
- TODO (later): [Explosives](tactical-combat.md#explosive) that the Agents of a Mission carry.
