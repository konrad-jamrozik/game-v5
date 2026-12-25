# Combat

| Metadata | Value |
| --- | --- |
| Spec ID | COMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What an Enemy is, what decides how a Combat goes and how it ends, what a Combat rating estimates and why, what a Combat report and a Detached Combat are for, and what the Combat GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Combat](domain-model.md#combat) is where preparation is tested. The player decides which [Agents](agents-spec.md) to deploy to a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) and then has no further say: the Agents and the [Enemies](domain-model.md#glossary) there fight automatically, and the whole Combat is fought within one Advance turn.

Everything about a Combat follows from one rule: fighting only wears [Combatants](domain-model.md#combat) down. Every attack, hit or miss, tires those who take part in it, and a hit removes what the defender's armor does not absorb from their health, so effective skill can only fall while a Combat lasts. A Combatant without health is dead, and one who has grown too weak or too tired stops fighting. Whoever is more skilled hits more often, and whoever is better equipped hurts more and is hurt less. The Combat goes on until no Enemy can fight on, no [Agent](domain-model.md#agency-and-agents) can, or the Agents retreat, and because everyone keeps tiring, every Combat ends.

Combat builds on [Agents](agents-spec.md): Agents says what makes a Combatant strong, and Combat says how that strength is spent against an opponent.

![How a Combat fits between a Mission and the Turn report: deploying Agents to a Mission site creates a Deployed Mission; in the Mission resolution step its Combat is fought from Combat start through Combat rounds, each attack appended to the Combat log, until it ends with one Combat outcome; the Combat produces exactly one Combat report, which is part of the Turn report and reduced in a History entry, and the Combat outcome decides whether the Mission is Won or Lost](../../../images/diagrams/combat-terms.svg)

# Glossary

## Combat rounds and results

How a [Combat](domain-model.md#combat) is divided, and how it ends.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Fighting a Combat | Producing a Combat's outputs from its inputs: from Combat start through Combat rounds to its Combat outcome and [Combat report](domain-model.md#combat). It is [done in one way](#fighting-a-combat), whoever has the Combat fought. Its verb is "fight", e.g. "the Mission resolution step has the Combat fought". | Resolving, running, computing, evaluating, executing, or simulating a Combat. A Mission, not a Combat, is resolved. |
| Combat summary | How a Combat ended, which is known with or without its Combat report: its Combat outcome and the number of Agents who are dead when it ends. |  |
| Detached Combat | A Combat fought on [Combatants](domain-model.md#combat) and values that [its caller supplies](#detached-combat), outside every [World state](../foundation/engine-contract.md#player-actions-and-turns), whose outputs are returned and applied to nothing. | Simulated Combat; test Combat |
| Combat setup seed | One line of text from which a Detached Combat fights again exactly the Combat it was taken from: it holds both sides as they were when that Combat began, and everything else that decides how it goes. |  |
| Combat start | The moment a Combat begins, before its first Combat round. At this moment it is settled which Combatants are able to fight, and a Combat in which one side has none ends here, after 0 Combat rounds. | Combat initialization |
| Combat round | One pass of a fight, made of the Agents' phase and then the Enemies' phase. In a Combat every [Combatant](domain-model.md#combat) able to fight attacks once in it, unless the Combat ends first. | Round, naming a pass of a Combat |
| Phase | The part of a Combat round in which the Combatants of one side act: the Agents' phase or the Enemies' phase. | Turn, naming a Phase; Side turn |
| Agents' phase | The first Phase of a Combat round, that of the Agents' side. In a Combat each [Agent](domain-model.md#agency-and-agents) of it takes one Combat turn, in the Phase order of its side. |  |
| Enemies' phase | The second Phase of a Combat round, that of the Enemies' side. In a Combat each [Enemy](domain-model.md#combat) of it takes one Combat turn, in the Phase order of its side. |  |
| Phase order | The order in which the Combatants of one side take their Combat turns in one Phase: from the highest to the lowest [effective skill](agents-spec.md#combatant-attributes). | Initiative, naming the order of Combat turns |
| Combat turn | One Combatant's part in a Phase of a Combat: they attack once if they are able to fight, and otherwise do nothing. | Turn, naming a Combatant's part in a Phase |
| Hit chance | The chance that one attack hits, shown to the player as a percentage. It is never 0% and never 100%, so that no attack is settled before it is made. |  |
| Hit roll | The number that the Combat log holds for one attack beside its hit chance, which says how narrowly the attack hit or missed: it is less than the hit chance exactly when the attack hits. |  |
| Selection weight | How strongly an attacker is drawn to one opponent able to fight; an attacker picks the opponent they attack at random, in proportion to these weights. |  |
| Combat log | The list of every attack of one Combat, in the order in which it was made, kept in its [Combat report](domain-model.md#combat). |  |
| Armor removed | The [current armor](agents-spec.md#combatant-attributes) that one attack takes from its defender: as much of the damage of a hit as the armor can still absorb, and 0 on a miss. | Armor damage |
| Health removed | The [current health](agents-spec.md#combatant-attributes) that one attack takes from its defender: the damage of a hit that the armor did not absorb, as far as the defender has health left, and 0 on a miss. | Damage, as a noun on its own |
| Damage dealt | The sum of the health removed by every attack one participant made in one Combat. |  |
| Damage taken | The sum of the health removed by every attack on one participant in one Combat. It is equivalent to the participant's [health lost](agents-spec.md#combatant-attributes): the current health they lost in that Combat. |  |
| Combat end | The moment a Combat [stops](#combat-end) with its one Combat outcome, because one side has no Combatant able to fight or because the team retreats. Its verb is "end", e.g. "the last hit ends the Combat". | Finishing, completing, or concluding a Combat. |
| Combat outcome | How a Combat ended for the [Agency](domain-model.md#agency-and-agents)'s team: Won, when no Enemy can fight on; Wiped, when no Agent can fight on; or Retreated, when the team withdrew. | Battle outcome; "Prevailed" for the Combat outcome Won, which is named Won like the Mission it decides. |

## Combatant condition in a Combat

Whether a Combatant still takes part in a Combat, and how strong they and their side are.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Incapacitated | Alive but too weakened to take further part in the current Combat. |  |
| Able to fight | Alive and not Incapacitated, so still attacking and still liable to be attacked. |  |
| Base Combat rating | How strong a Combatant or a side is by effective skill alone: the [effective skill](agents-spec.md#combatant-attributes) of one Combatant, or the sum of the effective skill of a side's Combatants able to fight. |  |
| Rating factor | How much a Combatant's [effective weapon damage](agents-spec.md#combatant-attributes), [effective max health](agents-spec.md#combatant-attributes), and [effective armor](agents-spec.md#combatant-attributes) raise or lower their Combat rating against their effective skill: a multiplier above 0, each of the three weighed against a rating base of its own, that is 1 for a Combatant at the rating bases with no armor. |  |
| Exhaustion factor | How much a Combatant's [exhaustion](agents-spec.md#combatant-attributes), once it is high, lowers their Combat rating, over and above what it takes from their effective skill: a multiplier from 0 to 1. |  |
| Team size factor | How much the number of a side's Combatants able to fight raises its Combat rating above the sum of what each of them adds. |  |
| Agents' side | The Agents of one Combat, or Agents rated together as if they fought one, e.g. a team previewed for deployment. | Agent team |
| Enemies' side | The Enemies of one Combat, or the Enemies of a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) rated together. | Enemy team |
| Skill evenness factor | How much uneven skill lowers the Combat rating of an Agents' side: a multiplier from 0 to 1 that is 1 where all its Agents able to fight have the same effective skill, and the smaller the more of the skill a few of them hold. |  |
| Team Combat rating adjustment | What the Combat rating of a side multiplies the sum of what its Combatants add by: the team size factor for an Enemies' side, and the team size factor times the skill evenness factor for an Agents' side. | Team CR adjustment |
| Combat rating | How strong a Combatant or a side is in a Combat, as one number: what each Combatant able to fight adds by their effective skill, their rating factor, and their exhaustion factor, summed and then changed by the Team Combat rating adjustment of the side. | Combat strength; combat power; effective Combat rating |
| Rested Combat rating | The Combat rating a [Serving](agents-spec.md#agent-statuses) Agent would have if [Rested and unhurt](#rested-and-equipment-combat-ratings). | Max Combat rating |
| Equipment Combat rating | How much a Serving Agent's equipment [adds to their Combat rating](#rested-and-equipment-combat-ratings) above the issued kit; below 0 when they wear less. | Gear rating |

## Ammo

What an Agent's Weapon spends in a Combat.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Ammo | Rounds of one [AmmoType](#ammotype), counted in whole rounds; one Agent attack with a Weapon that has an `ammo_type` [spends one round](#ammo-in-a-combat) of it. | Ammunition, naming the counted rounds |
| Fallback Weapon | The Weapon an Agent fights with when they have no other or their Ammo has run out in a Combat: `fallback_weapon` of CombatParameters, e.g. a knife. |  |

# Combat GDRs

Who the Agency fights, with what, and how a Combat is tuned is content. Five [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling) hold it, while how much an attack tires a Combatant and teaches an Agent is set by [AgentParameters](agents-spec.md#agentparameters).

## EnemyArchetype

An EnemyArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of an Enemy: it says how strong a new Enemy of one kind is and what they are equipped with.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind of Enemy. |
| `abbreviation` | The short name of the kind of Enemy, for places with little room: one to four lowercase letters, e.g. `init` for an Initiate. No two EnemyArchetypes share one. |
| `base_skill` | The [base skill](agents-spec.md#combatant-attributes) of a new Enemy, a whole number. |
| `base_health` | The [base health](agents-spec.md#combatant-attributes) of a new Enemy, in health points, a whole number. |
| `weapon` | The identifier of the Weapon the Enemy is equipped with. |
| `armor` | The identifier of the Armor the Enemy is equipped with. |

## Weapon

A Weapon GDR gives the [base weapon damage](agents-spec.md#combatant-attributes) of the Combatants equipped with it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Weapon. |
| `base_weapon_damage` | The damage, in health points, around which every hit with the Weapon lies: a whole number of at least 1. |
| `shot` | How an attack with the Weapon looks and sounds to the Player, e.g. `rifle`: one of the [shots of the Combat replay](../ui/screens/combat-replay.md#shots). It changes nothing about the attack. |
| `price` | Optional: the money one of it costs. Only a Weapon with a `price` can be bought, sold, and [kept in store](equipment.md#storage). |
| `ammo_type` | The identifier of the [AmmoType](#ammotype) that one Agent attack with the Weapon spends a round of. A Weapon has it exactly when it has a `price`. |
| `unlocked_by` | Optional, only with a `price`: the [Leads](domain-model.md#leads-investigations-mission-sites-and-missions) of which any one, once completed, lets the Agency buy the Weapon. Without it, the Agency can buy the Weapon from the start. |

## Armor

An Armor GDR gives the [base armor](agents-spec.md#combatant-attributes) of the Combatants equipped with it. Every Combatant has exactly one Armor; one who wears none has an Armor whose `base_armor` is 0.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Armor. |
| `base_armor` | How much damage the Armor absorbs over the whole of one Combat before hits reach the health of its wearer, in health points: a whole number. |
| `price` | Optional: as for a Weapon. |
| `unlocked_by` | Optional, only with a `price`: as for a Weapon. |

## AmmoType

Each kind of round a Weapon spends is one GDR of Type AmmoType.

| Property | Meaning                                                  |
| -------- | -------------------------------------------------------- |
| `name`   | The display name of the AmmoType.                        |
| `price`  | The money one round costs: a whole number of at least 1. |

## CombatParameters

CombatParameters bundles the numbers that tune a Combat: how far damage spreads, when a Combatant stops fighting, when a team retreats, whom an Agent prefers to attack, and how a Combat rating weighs a Combatant.

| Property | Meaning |
| --- | --- |
| `weapon_damage_range` | How far the damage of one hit may lie below or above the attacker's effective weapon damage, as a fraction of it, from 0 to 1. Raise it, and hits vary more. |
| `retreat_below_agent_rating_fraction` | The fraction of its Combat rating at Combat start below which a team considers retreating. Raise it, and teams give up sooner; at 0 they never do. |
| `retreat_at_enemy_to_agent_rating` | How many times as high as its own the Combat rating of the Enemies' side must be for a team that considers retreating to do so. Raise it, and teams fight on against longer odds. |
| `incapacitation_skill_fraction` | The fraction of their base skill down to which the effective skill of a Combatant may fall before they are Incapacitated, below 1. Raise it, and Combatants drop out sooner. |
| `target_preferred_hit_chance` | The hit chance at which an Agent most likes to attack, as a fraction from 0 to 1. |
| `target_base_weight` | The Selection weight of an Enemy whom an Agent would hit with exactly that chance, and on whom no part of a hit would be wasted. An Enemy counts for one less for each percentage point their hit chance lies off it, so the higher this number, the less an Agent cares. It is high enough that no Enemy able to fight is ever left out. |
| `rating_base_health` | The effective max health against which that of a Combatant is weighed in their rating factor. Raise it, and health counts for less. |
| `rating_base_armor` | The same for effective armor. |
| `rating_base_weapon_damage` | The same for effective weapon damage. |
| `rating_team_size_exponent` | How much more a side is rated than the sum of its Combatants, from 1 to 2: 1 rates it as that sum, and the higher the number, the more each further Combatant is worth. |
| `rating_exhaustion_free_points` | The exhaustion up to which the exhaustion factor takes nothing off a Combat rating. |
| `rating_exhaustion_span` | Over how many points of exhaustion beyond that the exhaustion factor falls evenly to 0. |
| `rating_agent_skill_gini_penalty` | The most that uneven skill can take off the Combat rating of an Agents' side, as a fraction from 0 to 1. At 0 an Agents' side is rated like an Enemies' side. |
| `fallback_weapon` | The identifier of the Fallback Weapon: a Weapon without a `price` and without an `ammo_type`. |

# Enemies

An Enemy is a Combatant like an Agent, but they belong to their [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) alone. They come into existence with the Mission site, unhurt and rested, have no [Assignment](domain-model.md#agency-and-agents), change only through the attacks of a Combat, and never recover. When their Mission site is over, the [Campaign](../foundation/core-concepts.md#campaign-and-session) keeps them as the Combat left them, so that a Combat report can still show them.

# Fighting a Combat

A Combat turns a deployment into a result without any choice from the player. How it goes depends only on the two sides as they are when it begins, the Ammo at hand, and chance, and on nothing else in the Campaign. It is fought in the same way whoever has it fought, so that what a balancing tool measures is exactly what play produces.

The sides take turns: in every Combat round first the Agents and then the Enemies attack, the most skilled of a side first. Every attack takes effect at once, so an Enemy who is killed in the Agents' phase no longer strikes back. The number of Combat rounds has no limit.

## Target selection

Agents pick their fights. Each prefers an Enemy they are likely but not certain to hit, so that they neither waste attacks on long shots nor spend them all finishing off the weakest Enemy. And each is drawn less to an Enemy with so little health left that much of a hit would be wasted on them, so that a hard-hitting Agent spends their damage where a stronger Enemy can absorb it. An Enemy wounded that badly has lost effective skill with their health, so they are also the lesser threat.

Enemies have no such judgement: they spread their attacks evenly over the team. Whom an attacker picks is always a matter of chance, and it can be anyone of the other side who is able to fight.

## Attacks

Whether an attack hits is a matter of chance, weighed by the effective skill of the attacker against that of the defender: two of equal skill hit every other time, and the better one is, the more often they hit and the less often they are hit. How much a hit hurts depends on the damage of the attacker's Weapon, give or take a random spread, and not on either's skill. The defender's armor absorbs damage first, and only for so long: it wears away in the course of the Combat, whole again for the next, and what it no longer absorbs costs health.

Hit or miss, an attack tires both who makes it and who is attacked. Losing health and tiring both lower effective skill, so whoever falls behind hits less often and is hit more.

## Ammo in a Combat

Agents fight with the rounds that the Agency has at hand, shared by the whole team. An Agent whose rounds run out fights on with the Fallback Weapon, weaker but never helpless. Enemies never run out.

## Combat experience

What their attacks, and those made at them, teach an Agent counts only once the Agent has [lived through the Mission](agents-spec.md#mission-growth), so it does not strengthen the Agent in the Combat that taught it.

## Incapacitation condition

A Combatant stops fighting when they are too weakened to matter or too worn down to go on. They are Incapacitated once their effective skill has fallen to a small part of their base skill, or once their exhaustion has reached the limit of what anyone can bear, and they stay so until the Combat ends. Unlike a dead one they survive, and nobody attacks them any more.

# Combat end

A Combat stops the moment one side can no longer fight, and that side has lost. Where one attack takes the last Combatant out on both sides, the Agents have won.

It also stops when the Agents are losing badly enough to withdraw. A team retreats only between Combat rounds, and only when two things come together: it has lost much of the Combat rating it began with, and the Enemies' side is too strong for what is left of it. So a badly hurt team still finishes off Enemies that are worse off.

The Combat outcome changes no Combatant by itself. It decides whether the [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is Won or Lost.

# Combat rating

A Combat rating estimates how strong a team is, so that the player and the Agents' retreat can weigh it against the Enemies. Effective skill carries most of that strength, and five things change it:

- **Equipment and health:** the rating factor raises it for a Combatant who hits harder, has more max health, and has more armor.
- **Exhaustion:** the exhaustion factor cuts it down once a Combatant is close to stopping, because a nearly spent Combatant fights on for only a few more attacks. This counts exhaustion a second time, by design, after it has already lowered effective skill.
- **Numbers:** the team size factor rates a side of more Combatants higher than the sum of what each adds, because more Combatants share the opponents' attacks.
- **Evenness:** the skill evenness factor rates a team carried by a few skilled Agents lower, because every Agent dies to the same harm whatever their skill, so such a team loses most of its strength with its first few dead. E.g., four equally skilled Agents rate higher than one expert with three beginners, even when their skill adds up to the same.
- **Who can fight:** a Combatant who is dead or Incapacitated counts for nothing.

Agents and Enemies are rated alike, Combatant by Combatant; only the skill evenness factor is for an Agents' side alone. Wherever one side is weighed against another, it is the Combat rating that counts, never the base Combat rating.

A Combat rating reads the Weapon, never the Ammo. Outside a Combat that is the Weapon the Agent is equipped with, whatever rounds the Agency has at hand, so whether the Agents have the rounds for their Weapons is for the player to keep track of. Within a Combat, an Agent who has run out is rated with the Fallback Weapon they then fight with.

**Informative rationale:** How a Combat rating weighs a Combatant was chosen with the Combat Rating Bench in `tools/combat-rating-bench/`, so that teams sized to one share of a Mission site's Combat rating win at a consistent rate whatever their skill and [Upgrades](domain-model.md#agency-and-agents). Adding armor point for point to max health rated armored teams less consistently than weighing it against a base of its own, and giving each point of health, armor, and weapon damage a bonus of its own rated single kinds of Upgrade less consistently. The rating bases stand for an Agent without Upgrades, whose rating is their effective skill. Agent teams with few Upgrades still lose more often than better-equipped teams of the same Combat rating.

## Rested and Equipment Combat ratings

Two further Combat ratings of one Agent tell the player what rest and equipment are worth to the Agent, and nothing in a Combat depends on them. The Rested Combat rating is what the Agent would have with no exhaustion and no health lost. The Equipment Combat rating is how much their own Weapon and Armor add to their Combat rating over those that a new Agent is issued.

# Combat report

A Combat report is the full account of one Combat, from which the player can follow every attack: how both sides stood when it began and when it ended, every attack with its hit chance and what it did, and how the Combat ratings moved. It is kept in full in the [Turn report](../foundation/campaign-state.md#glossary) of the [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) that fought the Combat. For the rest of the [Campaign](../foundation/core-concepts.md#campaign-and-session) the [History](../foundation/campaign-state.md#glossary) keeps only how the Combat began and ended.

# Detached Combat

Balancing a Combat needs many Combats fought on chosen teams and chosen GDR values, and its results are worth something only if they are exactly what a Campaign would produce. So a tool can have a Detached Combat fought on any Agents and Enemies, real or made up, and with any of the GDR values that a Combat reads replaced, without touching a Campaign. The same setup always gives the same Combat.

Such a tool often asks one question many times, e.g. how often one team wins at one Mission site, and needs to know only how each Combat ended. Making a Combat report takes most of the time of a large Combat, so many Detached Combats can be fought in one batch that keeps only their Combat summaries.

A Detached Combat on made-up Combatants needs no Campaign at all, so a user interface may offer it at the [Main menu](../foundation/campaign-lifecycle.md#glossary), e.g. to try teams against each other.

## Combat setup seed

Any Combat a player has seen, e.g. a Mission Lost with a team well above the Enemies' Combat rating, must be possible to fight again alone, without playing the Campaign up to it. So every Combat has a Combat setup seed, a line of text that a player can copy and paste, and a Detached Combat on it gives the same attacks with the same random outcomes. Only a Combat whose random outcomes a developer overrode cannot be fought again exactly. The player learns the Combat setup seed only once the Combat has been fought, since it would otherwise tell how the Combat will go.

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
| `max_health` | The effective max health of each, who starts at full health.      |
| `exhaustion` | Optional: the exhaustion of each, 0 when the group leaves it out. |
| `weapon`     | The identifier of the Weapon of each.                             |
| `armor`      | The identifier of the Armor of each.                              |

# Player-visible information

A player decides whom to deploy by weighing a team against the Enemies it will meet, so nothing about Enemies or Combats is hidden: neither how strong an Enemy is, nor how a Combat rating comes about, nor how a Combat went. Only what unlocks a Weapon or an Armor stays hidden.

# TODOs

- TODO (later): Morale.
