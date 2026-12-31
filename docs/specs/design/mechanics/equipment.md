# Equipment

| Metadata | Value |
| --- | --- |
| Spec ID | EQUIP |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | How the Agency comes to have Weapons, Armors, Explosives, and Ammo, who carries them, and what a Mission makes of them, why each works as it does, and what the EquipmentParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

What an [Agent](domain-model.md#agency-and-agents) carries into a fight is the [Agency](domain-model.md#agency-and-agents)'s own stock, not a gift of the game. The Agency keeps its Weapons, Armors, Explosives, and rounds in its Storage. Each Agent wears one Weapon and one Armor taken from it, and carries a few Explosives. So the Player decides who gets the best of a limited stock.

Better gear is earned by fighting. An interrogation shows the Agency where to buy an Item, and a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) brings the [Enemies](domain-model.md#combatants)' Weapons and Explosives back as spoils. Fighting costs gear as well: what a fight uses up is gone, and a lost Mission can cost the Agents all they had on them.

Equipment builds on [Combat](combat.md), [Tactical Combat](tactical-combat.md), and [Missions](missions.md). Combat says what a Weapon and an Armor are. Tactical Combat says what an Explosive is and how rounds are shot, and Missions says where all of it is put to use. Equipment says how the Agency comes to have it and who carries it.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Item | A [Weapon](combat.md#weapon), an [Armor](combat.md#armor), or an [Explosive](tactical-combat.md#blasts) that has a `price`, i.e. one the [Agency](domain-model.md#agency-and-agents) can hold in Storage, buy, and sell. | Inventory item; gear piece |
| Storage | What the Agency holds and no [Agent](domain-model.md#agency-and-agents) has on them: for each Item and each [AmmoType](combat.md#ammotype), a count of at least 0. | Inventory; armory |
| Fallback Armor | The Armor an Agent wears when they wear no Item Armor, `fallback_armor` of [EquipmentParameters](#equipmentparameters), e.g. a uniform. It is never an Item and cannot be taken away, and neither can the [Fallback Weapon](combat.md#ammo). |  |
| Equipped count | For one Item, how many of it the [Serving](agents-spec.md#agent-statuses) Agents have on them. |  |
| Owned count | For one Item, its count in Storage plus its Equipped count; for one AmmoType, its count in Storage. |  |
| Unlocked | Whether the Agency may buy an Item or an AmmoType. |  |
| Sale value | The money that selling Items and rounds brings: [a share of their `price`](#selling-items). |  |
| Ammo short | Whether Storage holds fewer rounds of an AmmoType than the Serving Agents whose Weapons use it, counting at most the [Transport cap](domain-model.md#agency-and-agents) of them, should have at hand. |  |
| Recovered Item | An Item that an Agent [Killed](agents-spec.md#agent-statuses) in a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) had on them, which goes back into Storage. Spoils of war are never Recovered Items. | Returned item |
| Spoils of war | The Weapons, the Explosives, and the [Ammo](combat.md#ammo) that a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) adds to Storage out of what its [Enemies](domain-model.md#combatants) carried. | Loot |
| Restocking | What the survivors of a Mission do once it is resolved: they take from Storage as many Explosives as they have used in it. | Resupply; refill, naming that of Explosives |

# Equipment GDRs

What an Item and a round cost, and which interrogation unlocks them, are game data, so that the Agency's stock can be rebalanced without changing a rule. The [Weapon](combat.md#weapon), [Armor](combat.md#armor), [Explosive](tactical-combat.md#explosive), and [AmmoType](combat.md#ammotype) GDRs carry these properties, and EquipmentParameters holds the rest.

## EquipmentParameters

EquipmentParameters bundles the values that belong to no single Weapon, Armor, Explosive, or AmmoType.

| Property | Meaning |
| --- | --- |
| `fallback_armor` | A reference to the Fallback Armor: an Armor with no `price`. |
| `starting_ammo` | For each AmmoType it lists, the rounds of it in the Storage of a new [Campaign](../foundation/core-concepts.md#campaign-and-session), a whole number of at least 1. An AmmoType it does not list starts at 0. |
| `ammo_pack_rounds` | How many rounds the `price` of an AmmoType pays for: a whole number of at least 1. Raise it, and every round costs less. |
| `magazines_carried` | How many full [Magazines](tactical-combat.md#shots) of rounds an Agent takes along to a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) at the most, the one in their Weapon among them: a whole number of at least 1. Raise it, and an Agent can [shoot](tactical-combat.md#play) for longer. |
| `explosives_per_agent` | How many Explosives an Agent carries at the most, of all kinds together: a whole number from 0 to 9. |
| `sale_price_fraction` | The share of `price` that selling brings: a decimal number greater than 0 and at most 1. |
| `spoils_ammo_max` | The most rounds that one Weapon of the spoils of war brings with it: a whole number of at least 0. How many it brings is random, from none up to this. |
| `ammo_short_magazines_per_agent` | How many full [Magazines](tactical-combat.md#shots) of rounds Storage should hold for each [Serving](agents-spec.md#agent-statuses) Agent whose Weapon uses an AmmoType, so that it is not Ammo short: a whole number of at least 0. Raise it, and the Player is warned earlier. |

# Storage

Storage holds counts, not individual Items: two Items of one Weapon are interchangeable. A new [Campaign](../foundation/core-concepts.md#campaign-and-session) starts with some rounds and no Item, because the Agents of the initial roster wear what they come with. Every Item is either in Storage or on an Agent until it is sold, used up, or lost.

Nothing about the stock is hidden, because the Player decides what to equip, buy, and sell from what the Agency holds.

# Unlocked Items

The Agency can buy only what its interrogations have shown it where to get. An Item with an `unlocked_by` becomes Unlocked once any one of the [Leads](domain-model.md#leads-investigations-mission-sites-and-missions) that it lists is completed, and an Item without it is Unlocked from the start. An Item whose `unlocked_by` lists no Lead is never Unlocked, so that the game data can hold Items that no Campaign has. Every further kind of equipment in a Campaign takes many [Tactical combats](tactical-combat.md#combat-map) to find out what it is worth. So a Campaign has only a few kinds, and the others wait in the simulators. An AmmoType becomes Unlocked with the first Weapon that uses it. What is Unlocked stays so for the rest of the [Campaign](../foundation/core-concepts.md#campaign-and-session).

The Player does not see what an interrogation will unlock: completing it is how the Player finds out.

Being Unlocked governs only buying: the Agency can equip and sell an Item it has never been able to buy, e.g. one from the spoils of war.

# Equipping Agents

Every [Serving](agents-spec.md#agent-statuses) Agent wears exactly one Weapon and one Armor, each either an Item or the Fallback Weapon or Fallback Armor. Besides, they carry a few Explosives of any kinds, or none. The Player may change all of this at any time, whatever the Agent is doing, even when they are [Deployed](agents-spec.md#assignments) already. An Item that an Agent is given comes out of Storage, and one that is taken off them goes back, so gear passes from Agent to Agent without loss.

The Fallback Weapon and the Fallback Armor never come from Storage and never run out, so that no Agent is ever without a Weapon and an Armor. The Fallback Weapon is a poor one for a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), though: whoever has nothing else must reach an opponent before they can harm them.

## Equipment of new and departing Agents

An Agent of the initial roster comes with the Weapon and the Armor of their [AgentArchetype](agents-spec.md#agentarchetype). A hired Agent comes with that Armor but only with the Fallback Weapon, so that the Agency arms the Agents it hires from its own Storage. When an Agent is [Dismissed](agents-spec.md#agent-statuses), every Item they have on them goes into Storage.

# Buying Items

The Agency buys Unlocked Items and rounds at their `price`, as many as it can pay for, and has them in Storage at once. The `price` of an AmmoType pays for several rounds together, because one round is worth less than the least amount of money there is.

What costs more has to be worth more. Of two Weapons, a team must win more often with the one that has the higher `price`, on average over all the Missions that a player might start, and that one must have the higher [Combat rating](combat.md#condition-and-strength-in-a-fight). The same holds for Armors and for [Explosives](tactical-combat.md#blasts). In a single Combat the cheaper one may still be the better one, e.g. where it suits the ground.

**Formula:** [price of rounds](../../../derived/formulas.md#equipment-and-storage--price-of-rounds).

# Selling Items

The Agency can sell any Item and any rounds it owns, Unlocked or not, for a share of their `price`. Selling may also take Items off the Agents who have them, from those of the lowest [Average level](attributes.md#glossary) first. Whoever gives up their Weapon or their Armor in this way is left with the Fallback Weapon or the Fallback Armor.

**Formula:** [what a sale brings](../../../derived/formulas.md#equipment-and-storage--selling).

# Ammo short

The Agency should not send Agents on a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) with too few rounds for their Weapons, and their [Combat rating](combat.md#condition-and-strength-in-a-fight) gives no warning of it, because it does not read the rounds in Storage. So each AmmoType is Ammo short or not, for the Player to see. It depends on how large the [Magazines](tactical-combat.md#shots) of the Weapons that use it are and on how many Agents have such a Weapon, but on no more of them than the [Transport cap](domain-model.md#agency-and-agents) lets fight at once.

**Formula:** [when there are too few rounds](../../../derived/formulas.md#equipment-and-storage--too-few-rounds).

# Mission equipment

A [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) settles the equipment of its team when it is resolved, so that winning pays, losing costs gear, and every fight costs what was used up in it.

## Rounds for a Mission

Nobody has to hand out rounds: they stay in Storage until they are shot, and each Agent sets out with as many as the Agency can give them. All [Deployed](agents-spec.md#assignments) Agents whose Weapons use the same AmmoType share its rounds evenly, whichever Mission each of them goes to, so that no team goes short because another one was deployed before it. Nobody takes along more than a few [Magazines](tactical-combat.md#shots), so that whoever wastes their rounds can run out of them, however many the Agency holds.

**Formulas:** [rounds that an Agent takes along](../../../derived/formulas.md#equipment-and-storage--rounds-an-agent-takes-along) and [their share of the rounds in Storage](../../../derived/formulas.md#equipment-and-storage--their-share).

## Rounds and Explosives used up

What a fight uses up is gone, whatever the [Combat outcome](combat.md#combat-rounds-and-results). Storage loses exactly the rounds that the Agents have shot, and each Agent the Explosives that they have used.

## Mission equipment losses

What becomes of the Items that the Agents of the team still have on them depends on the [Combat outcome](combat.md#combat-rounds-and-results): whoever holds the field keeps the gear of the fallen.

| Combat outcome | Agents Killed in the Mission | Survivors |
| --- | --- | --- |
| Won | Their Items go into Storage as Recovered Items. | Keep their Items. |
| Retreated | Their Items are lost. | Keep their Items. |
| Wiped | Their Items are lost. | Their Items are lost, and they are left with the Fallback Weapon and the Fallback Armor. |

## Spoils of war

A Won Mission brings back what the [Enemies](domain-model.md#combatants) carried, except their Armor, which the fight has ruined. For every [Enemy](domain-model.md#combatants) of the [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), whatever became of them, the Agency gains their Weapon, if that is an Item, a few rounds for it, and the Explosives that they have not used. So Weapons and Explosives can be won, and Armor only bought.

**Formula:** [what a Won Mission brings](../../../derived/formulas.md#equipment-and-storage--spoils-of-war).

## Restocking

The Player equips an Agent once and not anew after every Mission. So Restocking gives each survivor, unless their team was Wiped, the same Explosives again that they have used, as far as Storage holds them.

# TODOs

- TODO (later): Armor taken as spoils of war, e.g. a chance that an Enemy's Armor survives the fight.
