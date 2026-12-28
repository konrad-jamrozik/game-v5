# Combat

| Metadata | Value |
| --- | --- |
| Spec ID | COMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What an Enemy is, what a Combat rating estimates and why, what decides how a Combat goes and how it ends, what a Combat report and a Detached Combat are for, and what the Combat GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Two sides meet in a fight: [Agents](agents-spec.md) and [Enemies](domain-model.md#glossary). How strong a side is can be weighed beforehand by its Combat rating, one number from how good its [Combatants](domain-model.md#glossary) are at all that a fight asks of them, how much harm they bear, and what they carry and wear. So the player sees what a team is up against before they send it.

A fight is worked out in one of two ways. A [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is always a [Tactical combat](tactical-combat.md), in which place and sight decide. A Combat is the short way: nobody stands anywhere, and the two sides attack each other in rounds. It is over in a moment, so the [Combat simulator](../ui/screens/combat-simulator.md) tries teams against each other with it.

Everything about a Combat follows from one rule: fighting only wears Combatants down. Every attack, hit or miss, tires those who take part in it, and a hit takes Health, so nobody gets better while a Combat lasts, and every Combat ends.

Combat builds on [Agents](agents-spec.md): Agents says what wears a Combatant down, and Combat says what that costs them against an opponent.

# Glossary

## Combat rounds and results

What a Combat is, how it is divided, and how it ends.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Combat | A fight between Agents and Enemies in which nobody stands anywhere, made of Combat rounds of attacks. Only the [Combat simulator](../ui/screens/combat-simulator.md) has one fought. | Battle; skirmish; fight, as a name for it alone, because a Tactical combat is a fight too |
| Fighting a Combat | Producing a Combat's outputs from its inputs: from Combat start through Combat rounds to its Combat outcome and Combat report. It is [done in one way](#fighting-a-combat), whoever has the Combat fought. Its verb is "fight", e.g. "the simulator has the Combat fought". | Resolving, running, computing, evaluating, executing, or simulating a Combat. A Mission, not a Combat, is resolved. |
| Combat summary | How a Combat ended, which is known with or without its Combat report: its Combat outcome and the number of Agents who are dead when it ends. |  |
| Combat report | The [record of how one Combat went](#combat-report), attack by attack. | Battle result |
| Detached Combat | A Combat fought on [Combatants](domain-model.md#combatants) and values that [its caller supplies](#detached-combat), outside every [World state](../foundation/engine-contract.md#player-actions-and-turns), whose outputs are returned and applied to nothing. Every Combat is one. | Simulated Combat; test Combat |
| Combat setup seed | One line of text from which a Detached Combat fights again exactly the Combat it was taken from: it holds both sides as they were when that Combat began, and everything else that decides how it goes. |  |
| Combat start | The moment a Combat begins, before its first Combat round. At this moment it is settled which Combatants are able to fight, and a Combat in which one side has none ends here, after 0 Combat rounds. | Combat initialization |
| Combat round | One pass of a fight, made of the Agents' phase and then the Enemies' phase. In a Combat every Combatant able to fight attacks once in it, unless the Combat ends first. | Round, naming a pass of a Combat |
| Phase | The part of a Combat round in which the Combatants of one side act: the Agents' phase or the Enemies' phase. | Turn, naming a Phase; Side turn |
| Agents' phase | The first Phase of a Combat round, that of the Agents' side. In a Combat each [Agent](domain-model.md#agency-and-agents) of it takes one Combat turn, in the Phase order of its side. |  |
| Enemies' phase | The second Phase of a Combat round, that of the Enemies' side. In a Combat each [Enemy](domain-model.md#combatants) of it takes one Combat turn, in the Phase order of its side. |  |
| Phase order | The order in which the Combatants of one side take their Combat turns in one Phase: from the highest to the lowest effective skill. | Initiative, naming the order of Combat turns |
| Combat turn | One Combatant's part in a Phase of a Combat: they attack once if they are able to fight, and otherwise do nothing. | Turn, naming a Combatant's part in a Phase |
| Hit chance | The chance that one attack hits, shown to the player as a percentage. It is never 0% and never 100%, so that no attack is settled before it is made. |  |
| Hit roll | The number that the Combat log holds for one attack beside its hit chance, which says how narrowly the attack hit or missed: it is less than the hit chance exactly when the attack hits. |  |
| Selection weight | How strongly an attacker is drawn to one opponent able to fight; an attacker picks the opponent they attack at random, in proportion to these weights. |  |
| Combat log | The list of every attack of one Combat, in the order in which it was made, kept in its Combat report. |  |
| Armor removed | The current armor that one attack takes from its defender: as much of the damage of a hit as the armor can still absorb, and 0 on a miss. | Armor damage |
| Health removed | The [Health](attributes.md#glossary) that one attack takes from its defender: the damage of a hit that the armor did not absorb, as far as the defender has Health left, and 0 on a miss. | Damage, as a noun on its own |
| Damage dealt | The sum of the Health removed by every attack one participant made in one Combat. |  |
| Damage taken | The sum of the Health removed by every attack on one participant in one Combat, i.e. the Health they lost in it. |  |
| Combat end | The moment a Combat [stops](#combat-end) with its one Combat outcome, because one side has no Combatant able to fight or because the team retreats. Its verb is "end", e.g. "the last hit ends the Combat". | Finishing, completing, or concluding a Combat. |
| Combat outcome | How a fight ended for the Agents' side: Won, when no Enemy can fight on; Wiped, when no Agent can fight on; or Retreated, when the team withdrew. | Battle outcome; "Prevailed" for the Combat outcome Won, which is named Won like the Mission it decides. |

## Skill, damage, and armor

How good a Combatant is at a Combat, and how much their Weapon harms and their Armor protects in any fight: base X is a lasting value, effective X is base X adjusted for the situation, and current X is used up while the fight lasts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Base skill | How good a Combatant is at a Combat, as one number in place of the twelve Attributes, before their wounds and their [exhaustion](agents-spec.md#condition-of-a-combatant) lower it. No Agent and no Enemy of a [Campaign](../foundation/core-concepts.md#campaign-and-session) has one. | Skill, naming the stored value |
| Effective skill | The base skill of a Combatant as [lowered by their wounds and their exhaustion](#effective-skill), by which they attack and are attacked in a Combat. |  |
| Base weapon damage | The Health that a hit with the Weapon of a Combatant typically takes, as a whole number, before any adjustment for the situation and before the random spread. | Weapon damage, naming the stored value |
| Effective weapon damage | A Combatant's base weapon damage as adjusted for the situation, around which the damage of each of their hits is drawn. A Combat [can replace it](#ammo-in-a-combat) for an Agent whose rounds run out. |  |
| Base armor | How much of the damage of hits the Armor of a Combatant absorbs in one fight before they lose Health, as a whole number of at least zero, before any adjustment for the situation. | Armor, naming the stored value |
| Effective armor | A Combatant's base armor as adjusted for the situation: the current armor they start every fight with. |  |
| Current armor | How much more of the damage of hits the Armor of a Combatant can absorb in the fight they are in, from zero up to their effective armor. Losing it takes nothing from how well they fight. | Armor points |

## Condition and strength in a fight

Whether a Combatant still takes part in a fight, and how strong they and their side are.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Incapacitated | Alive but too weakened to take further part in the fight they are in. |  |
| Able to fight | Alive and not Incapacitated, so still attacking and still liable to be attacked. |  |
| Rating factor | How many times as high a Weapon, or one [Explosive](tactical-combat.md#explosive), makes the Combat rating of whoever has it: a multiplier above 0. |  |
| Agents' side | The Agents of one fight, or Agents rated together as if they fought one, e.g. a team previewed for deployment. | Agent team |
| Enemies' side | The Enemies of one fight, or the Enemies of a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) rated together. | Enemy team |
| Combat rating | [How much a Combatant or a side counts for](#combat-rating) in a fight, as one number. That of a Combatant follows from their Attributes, from the Health and the armor they have left, from their exhaustion, and from the rating factors of what they carry; that of a side is the sum over its Combatants able to fight. | Combat strength; combat power; effective Combat rating; base Combat rating |
| Rested Combat rating | The Combat rating a [Serving](agents-spec.md#agent-statuses) Agent would have if [Rested and unhurt](#rested-and-equipment-combat-ratings). | Max Combat rating |
| Equipment Combat rating | How much a Serving Agent's equipment [adds to their Combat rating](#rested-and-equipment-combat-ratings) above the issued kit; below 0 when they wear less. | Gear rating |

## Ammo

What an Agent's Weapon spends in a fight.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Ammo | Rounds of one [AmmoType](#ammotype), counted in whole rounds, which the Agents use up in a fight; in a Combat, one attack by an Agent with a Weapon that has an `ammo_type` [spends one round](#ammo-in-a-combat) of it. | Ammunition, naming the counted rounds |
| Fallback Weapon | The Weapon of an Agent who has no other, or whose Ammo has run out in a Combat: `fallback_weapon` of CombatParameters, e.g. a knife. |  |

# Combat GDRs

Who the [Agency](domain-model.md#agency-and-agents) fights, with what, and how a Combat and a Combat rating are tuned is content. Six [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling) hold it, while how much an attack of a Combat tires a Combatant is set by [AgentParameters](agents-spec.md#agentparameters).

## EnemyArchetype

An EnemyArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of an Enemy: it says how good an Enemy of one kind is and what they are equipped with.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind of Enemy. |
| `abbreviation` | The short name of the kind of Enemy, for places with little room: one to four lowercase letters, e.g. `init` for an Initiate. No two EnemyArchetypes share one. |
| `description` | One line on what sets the kind of Enemy apart. |
| `level` | The [Attribute level](attributes.md#glossary) of such an Enemy in each of the twelve Attributes, more than 0. |
| `terror` | Optional: how much the first sight of such an Enemy [shakes the will](tactical-strain.md#morale-damage) of an opponent to fight on: a whole number from 0 to 100, and 0 when absent. |
| `weapon` | The identifier of the Weapon the Enemy is equipped with, one that a [WeaponHandling](tactical-combat.md#weaponhandling) names. |
| `armor` | The identifier of the Armor the Enemy is equipped with. |
| `explosives` | Optional: how many of which [Explosives](tactical-combat.md#explosive) the Enemy carries: a mapping from the identifier of each to a whole number from 1 to 9. They carry none when absent. |
| `base_skill` | The base skill of such an Enemy, a whole number, which only a Combat reads. |
| `base_health` | How much Health such an Enemy has in a Combat, a whole number of at least 1. Elsewhere it follows from their `level`. |

## Weapon

A Weapon GDR gives the base weapon damage of the Combatants equipped with it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Weapon. |
| `base_weapon_damage` | The damage around which every hit with the Weapon lies, in points of Health: a whole number of at least 1. |
| `rating_factor` | The rating factor of the Weapon. It is [measured](#combat-rating) and not chosen, so whoever changes how the Weapon shoots measures it anew. |
| `shot` | How an attack with the Weapon looks and sounds to the Player, e.g. `rifle`: one of the [shots of the Combat replay](../ui/screens/combat-replay.md#shots). It changes nothing about the attack. |
| `price` | Optional: the money one of it costs. Only a Weapon with a `price` can be bought, sold, and [kept in store](equipment.md#storage). |
| `ammo_type` | The identifier of the [AmmoType](#ammotype) whose rounds an Agent with the Weapon uses up in a fight. A Weapon has it exactly when it has a `price`. |
| `unlocked_by` | Optional, only with a `price`: the [Leads](domain-model.md#leads-investigations-mission-sites-and-missions) of which any one, once completed, lets the Agency buy the Weapon. Without it, the Agency can buy the Weapon from the start. |

## Armor

An Armor GDR gives the base armor of the Combatants equipped with it. Every Combatant has exactly one Armor; one who wears none has an Armor whose `base_armor` is 0.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Armor. |
| `base_armor` | How much damage the Armor absorbs over the whole of one fight before hits reach the Health of its wearer, in points of Health: a whole number. |
| `price` | Optional: as for a Weapon. |
| `unlocked_by` | Optional, only with a `price`: as for a Weapon. |

## AmmoType

Each kind of round a Weapon spends is one GDR of Type AmmoType.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the AmmoType. |
| `price` | The money that a pack of rounds costs, as many as [EquipmentParameters](equipment.md#equipmentparameters) says: a whole number of at least 1. |

## CombatParameters

CombatParameters bundles the numbers that tune a Combat: how far damage spreads, when a Combatant stops fighting, when a team retreats, whom an Agent prefers to attack, and how a Combat [weighs its two sides](#combat-end) when the Agents consider retreating.

| Property | Meaning |
| --- | --- |
| `weapon_damage_range` | How far the damage of one hit may lie below or above the attacker's effective weapon damage, as a fraction of it, from 0 to 1. Raise it, and hits vary more. |
| `retreat_below_agent_rating_fraction` | The fraction of its Combat rating at Combat start below which a team considers retreating. Raise it, and teams give up sooner; at 0 they never do. |
| `retreat_at_enemy_to_agent_rating` | How many times as high as its own the Combat rating of the Enemies' side must be for a team that considers retreating to do so. Raise it, and teams fight on against longer odds. |
| `incapacitation_skill_fraction` | The fraction of their base skill down to which the effective skill of a Combatant may fall before they are Incapacitated, below 1. Raise it, and Combatants drop out sooner. |
| `target_preferred_hit_chance` | The hit chance at which an Agent most likes to attack, as a fraction from 0 to 1. |
| `target_base_weight` | The Selection weight of an Enemy whom an Agent would hit with exactly that chance, and on whom no part of a hit would be wasted. An Enemy counts for one less for each percentage point their hit chance lies off it, so the higher this number, the less an Agent cares. It is high enough that no Enemy able to fight is ever left out. |
| `rating_points_per_level` | How many points of base skill one Attribute level stands for, a whole number of at least 1. |
| `rating_base_health` | The Health against which a Combat weighs that of a Combatant. Raise it, and Health counts for less. |
| `rating_base_armor` | The same for effective armor. |
| `rating_base_weapon_damage` | The same for effective weapon damage. |
| `rating_team_size_exponent` | How much more a Combat counts a side for than the sum of its Combatants, from 1 to 2: at 1 it is that sum, and the higher the number, the more each further Combatant is worth. |
| `rating_exhaustion_free_points` | The exhaustion up to which a Combat counts a Combatant in full. |
| `rating_exhaustion_span` | Over how many points of exhaustion beyond that a Combatant comes to count for nothing. |
| `rating_agent_skill_gini_penalty` | The most that a team loses in a Combat because a few of its Agents fight far better than the others, as a fraction from 0 to 1. |
| `fallback_weapon` | The identifier of the Fallback Weapon: a Weapon without a `price` and without an `ammo_type`. |

## CombatRatingParameters

CombatRatingParameters bundles the values of a [Combat rating](#combat-rating) that belong to no single Weapon, [Explosive](tactical-combat.md#explosive), or Mission site. They are measured and not chosen.

| Property | Meaning |
| --- | --- |
| `base_rating` | The Combat rating of whoever is at both bases below and rested, with a Weapon of the rating factor 1 and nothing else that has one. It only sets how large all Combat ratings are. |
| `base_level` | The Attribute level at which an [Attribute](attributes.md#glossary) neither raises nor lowers a Combat rating. |
| `base_health` | The same for the Health and the armor that somebody has left, taken together. |
| `level_growth` | For each of the twelve [Attributes](attributes.md#glossary), how many times as high each further level of it makes a Combat rating: at least 1, since a better level never counts for less. |
| `exhaustion_free_points` | The exhaustion up to which a Combat rating is whole. |
| `exhaustion_span` | Over how many points of exhaustion beyond that a Combat rating falls evenly to 0. |

# Enemies

An Enemy is a Combatant like an Agent, but they belong to their Mission site alone. They come into existence with the Mission site, unhurt and rested, and as good as their kind is, by one Attribute level for all twelve Attributes. They have no [Assignment](domain-model.md#agency-and-agents), change only in the fight of their [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), and never recover or get better. When their Mission site is over, the Campaign keeps them as that fight left them, so that the player can still look them up.

# Combat rating

A Combat rating estimates how much a side counts for in a [Tactical combat](tactical-combat.md), so that the player can weigh a team against the Enemies before they send it. Two sides of the same Combat rating have about even odds. In the fight, the Agents' side weighs both sides by it too when it considers retreating.

Every Combatant has a Combat rating of their own, and a side has the sum. So an Agent adds the same to every team, whoever else is in it, and somebody dead or Incapacitated adds nothing. Agents and Enemies are rated alike, by four things:

- **Attributes:** each level of each of the twelve [Attributes](attributes.md#glossary) raises it by as much as that Attribute is worth in a fight. So Combatants who are good at different things can be compared.
- **Health and armor:** it reads how much they have left of both together. Whoever bears twice the harm counts for more, but not for twice as much, because they fight longer and not better.
- **What they carry:** the rating factor of their Weapon and that of each [Explosive](tactical-combat.md#explosive) they still have.
- **Exhaustion:** high exhaustion lowers it, because somebody close to collapsing does not fight on for long.

A Combat rating is an estimate and no promise. It takes everything for what it is worth on average over all kinds of Mission, while some Weapons are at their best on wide ground and others inside a house. It also reads the Weapon and never the Ammo. What the ground is worth to the Enemies who wait on it is counted where they are met, [with their Mission site](missions.md#deploying-agents).

A Combat, which only the [Combat simulator](../ui/screens/combat-simulator.md) fights, has Combatants without Attributes. So it weighs its sides in a way of its own, by effective skill, Health, armor, and weapon damage, and what comes of that is shown there as their Combat ratings.

**Informative rationale:** The values are measured. In the Implementation, `npm run fights:sample` fights the Tactical combats of drawn teams at every kind of Mission site, and `npm run rating:fit` finds the values by which the Combat ratings foretell best who wins. Of the forms tried, the plain sum foretold it best, and one that counted a larger side for more than its sum foretold it worse. Health and armor count by the square root of their sum, because where everybody can shoot at everybody, twice as many Combatants make up for opponents who each bear four times the harm. The measured exponent lay near one half too.

## Rested and Equipment Combat ratings

Two further Combat ratings of one Agent tell the player what rest and equipment are worth to the Agent, and nothing in a fight depends on them. The Rested Combat rating is what the Agent would have with no exhaustion and no [Health lost](agents-spec.md#condition-of-a-combatant). The Equipment Combat rating is how much what they carry and wear adds to their Combat rating over what a new Agent is issued.

# Fighting a Combat

A Combat turns two teams into a result without any choice on the way. How it goes depends only on the two sides as they are when it begins, the Ammo at hand, and chance. It is fought in the same way whoever has it fought, so that two tools that ask the same question get the same answer.

The sides take turns: in every Combat round first the Agents and then the Enemies attack, the most skilled of a side first. Every attack takes effect at once, so an Enemy who is killed in the Agents' phase no longer strikes back. The number of Combat rounds has no limit.

## Effective skill

A Combatant attacks and is attacked by their effective skill. Whoever is unhurt and whose exhaustion is within the free amount has their whole base skill. Health they have lost lowers it in proportion, and exhaustion beyond the free amount takes the same share off as it takes off the [work of an Agent](agents-spec.md#work-capacity), so a Combatant who is both hurt and worn down suffers from both at once. Enough exhaustion alone brings it to nothing.

## Target selection

Agents pick their fights. Each prefers an Enemy they are likely but not certain to hit, so that they neither waste attacks on long shots nor spend them all finishing off the weakest Enemy. And each is drawn less to an Enemy with so little Health left that much of a hit would be wasted on them, so that a hard-hitting Agent spends their damage where a stronger Enemy can absorb it. An Enemy wounded that badly has lost effective skill with their Health, so they are also the lesser threat.

Enemies have no such judgement: they spread their attacks evenly over the team. Whom an attacker picks is always a matter of chance, and it can be anyone of the other side who is able to fight.

## Attacks

Whether an attack hits is a matter of chance, weighed by the effective skill of the attacker against that of the defender: two of equal skill hit every other time, and the better one is, the more often they hit and the less often they are hit. How much a hit hurts depends on the damage of the attacker's Weapon, give or take a random spread, and not on either's skill. The defender's armor absorbs damage first, and only for so long: it wears away in the course of the fight, whole again for the next, and what it no longer absorbs costs Health.

Hit or miss, an attack tires both who makes it and who is attacked. Losing Health and tiring both lower effective skill, so whoever falls behind hits less often and is hit more.

## Ammo in a Combat

Agents fight with the rounds that their team has at hand, shared by all of them. An Agent whose rounds run out fights on with the Fallback Weapon, weaker but never helpless. Enemies never run out.

## Incapacitation condition

A Combatant stops fighting when they are too weakened to matter or too worn down to go on. They are Incapacitated once their effective skill has fallen to a small part of their base skill, or once their exhaustion has reached the limit of what anyone can bear, and they stay so until the Combat ends. Unlike a dead one they survive, and nobody attacks them any more.

# Combat end

A Combat stops the moment one side can no longer fight, and that side has lost. Where one attack takes the last Combatant out on both sides, the Agents have won.

It also stops when the Agents are losing badly enough to withdraw. A team retreats only between Combat rounds, and only when two things come together: it has lost much of the Combat rating it began with, and the Enemies' side is too strong for what is left of it. So a badly hurt team still finishes off Enemies that are worse off.

# Combat report

A Combat report is the full account of one Combat, from which every attack can be followed: how both sides stood when it began and when it ended, every attack with its hit chance and what it did, and how the Combat ratings moved. Whoever has the Combat fought receives it, and it is kept nowhere. What the fight of a Mission leaves behind is a [Tactical combat report](missions.md#tactical-combat-report) instead.

# Detached Combat

Finding out how teams, equipment, or values compare needs many Combats fought on chosen ones. So a tool can have a Detached Combat fought on Combatants it makes up or that the content holds, and with any of the GDR values that a Combat reads replaced, without touching a Campaign. The same setup always gives the same Combat.

Such a tool often asks one question many times, e.g. how often one team wins against the Enemies of one Mission site, and needs to know only how each Combat ended. Making a Combat report takes most of the time of a large Combat, so many Detached Combats can be fought in one batch that keeps only their Combat summaries.

A Detached Combat needs no Campaign, so a user interface may offer it at the [Main menu](../foundation/campaign-lifecycle.md#glossary).

## Combat setup seed

Any Combat a player has seen must be possible to fight again. So every Combat has a Combat setup seed, a line of text that a player can copy and paste, and a Detached Combat on it gives the same attacks with the same random outcomes.

## DetachedCombatTeam

Which teams of Agents are worth having ready for such a Combat is content rather than design, so each is one GDR of Type DetachedCombatTeam. The Content designer keeps one that suits the Mission sites of each [Faction operation level](factions.md#glossary), and one that suits the hardest Mission site of the [Game build](../foundation/core-concepts.md#game-build-and-content).

| Property | Meaning                                                               |
| -------- | --------------------------------------------------------------------- |
| `name`   | The display name of the team, e.g. "Level 1 team".                    |
| `agents` | The Agents of the team: a list of one or more groups of equal Agents. |

Each group of `agents` has these properties:

| Property     | Meaning                                                           |
| ------------ | ----------------------------------------------------------------- |
| `count`      | The number of Agents of the group.                                |
| `base_skill` | The base skill of each.                                           |
| `max_health` | The Health of each, who starts unhurt.                            |
| `exhaustion` | Optional: the exhaustion of each, 0 when the group leaves it out. |
| `weapon`     | The identifier of the Weapon of each.                             |
| `armor`      | The identifier of the Armor of each.                              |

# Player-visible information

A player decides whom to deploy by weighing a team against the Enemies it will meet, so nothing about Enemies is hidden: neither how strong an Enemy is and what they carry, nor how a Combat rating comes about. Only what unlocks a Weapon or an Armor stays hidden.
