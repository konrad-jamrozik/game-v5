# Combat

| Metadata | Value |
| --- | --- |
| Spec ID | COMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What a Combat is, whichever of its two kinds is fought, what an Enemy is, what a Combat rating estimates and why, what damage does, how a Combat ends, and what the Combat GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Two sides meet in a fight: [Agents](agents-spec.md) and [Enemies](domain-model.md#glossary). How strong a side is can be weighed beforehand by its Combat rating, one number from how good its [Combatants](domain-model.md#glossary) are at all that a fight asks of them, how much harm they bear, and what they carry and wear. So the player sees what a team is up against before they send it.

Such a fight is a Combat, and there are two kinds of it. In a [Tactical combat](tactical-combat.md) place and sight decide, and it is the one that the player sees and plays. A [Quick combat](quick-combat.md) works the same fight out by numbers alone, and is only fought on a simulator of its own. Both use the same Weapons, Armor, and Enemies, a hit does the same in both, and both end for the same reasons.

Combat builds on [Agents](agents-spec.md): Agents says what wears a Combatant down, and Combat says how much less they count for in a fight then.

# Glossary

## Combat rounds and results

What a Combat is, how it is divided, and how it ends.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Combat | A fight of the Agents' side against the Enemies' side: a [Tactical combat](tactical-combat.md) or a [Quick combat](quick-combat.md). Its verb is "fight", e.g. "the simulator has the Combat fought". | Battle; skirmish; resolving, running, or simulating a Combat. A Mission, not a Combat, is resolved. |
| Combat start | The moment a Combat begins, before its first Combat round. | Combat initialization |
| Combat round | One pass of a Combat, made of one Phase of each side. | Round, naming a pass of a Combat |
| Phase | The part of a Combat round in which the [Combatants](domain-model.md#combatants) of one side act: the Agents' phase or the Enemies' phase. | Turn, naming a Phase; Side turn |
| Agents' phase | The Phase in which the Agents' side acts. |  |
| Enemies' phase | The Phase in which the Enemies' side acts. |  |
| Hit chance | The chance that one shot hits the Combatant at whom it is made, shown to the player as a percentage. |  |
| Armor removed | The current armor that one hit takes from whoever is hit: as much of its damage as the armor can still absorb. | Armor damage |
| Health removed | The [Health](attributes.md#glossary) that one hit takes from whoever is hit: the damage that the armor did not absorb, as far as they have Health left. | Damage, as a noun on its own |
| Damage dealt | The sum of the Health removed that one Combatant took from their opponents in one Combat. |  |
| Damage taken | The sum of the Health removed from one Combatant in one Combat, i.e. the Health they lost in it. |  |
| Combat end | The moment a Combat [stops](#combat-end) with its one Combat outcome. Its verb is "end", e.g. "the last hit ends the Combat". | Finishing, completing, or concluding a Combat. |
| Combat outcome | How a Combat ended for the Agents' side: Won, when no [Enemy](domain-model.md#combatants) can fight on; Wiped, when no [Agent](domain-model.md#agency-and-agents) can fight on; or Retreated, when the team withdrew. | Battle outcome; "Prevailed" for the Combat outcome Won, which is named Won like the Mission it decides. |

## Damage and armor

How much a Weapon harms and an Armor protects: base X is a lasting value, effective X is base X adjusted for the situation, and current X is used up while the fight lasts.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Base weapon damage | The Health that a hit with the Weapon of a Combatant typically takes, as a whole number, before any adjustment for the situation and before the random spread. | Weapon damage, naming the stored value |
| Effective weapon damage | A Combatant's base weapon damage as adjusted for the situation, around which the damage of each of their hits is drawn. |  |
| Base armor | How much of the damage of hits the Armor of a Combatant absorbs in one fight before they lose Health, as a whole number of at least zero, before any adjustment for the situation. | Armor, naming the stored value |
| Effective armor | A Combatant's base armor as adjusted for the situation: the current armor they start every fight with. |  |
| Current armor | How much more of the damage of hits the Armor of a Combatant can absorb in the fight they are in, from zero up to their effective armor. Losing it takes nothing from how well they fight. | Armor points |

## Condition and strength in a fight

Whether a Combatant still takes part in a fight, and how strong they and their side are.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Incapacitated | Alive but too weakened to take further part in the fight they are in. |  |
| Able to fight | Alive and not Incapacitated, so still attacking and still liable to be attacked. |  |
| Agents' side | The Agents of one fight, or Agents rated together as if they fought one, e.g. a team previewed for deployment. | Agent team |
| Enemies' side | The Enemies of one fight, or the Enemies of a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) rated together. | Enemy team |
| Combat rating | [How much a Combatant or a side counts for](#combat-rating) in a fight, as one number. That of a Combatant follows from their Attributes, from the Health and the armor they have left, from their [exhaustion](agents-spec.md#condition-of-a-combatant), and from what they carry; that of a side is the sum over its Combatants able to fight. | Combat strength; combat power; effective Combat rating; base Combat rating |
| Standard Agent | The Agent by whom equipment is rated: rested, at `base_level` in every [Attribute](attributes.md#glossary) and at `base_health` of the [CombatRatingParameters](#combatratingparameters), without an armor or an [Explosive](tactical-combat.md#explosive), and with a Weapon of the Combat rating `base_rating`, which is therefore theirs too. |  |
| Combat rating of a Weapon | The Combat rating that the Standard Agent has [with this Weapon](#combat-rating) in place of their own. That of an [Explosive](tactical-combat.md#explosive) is likewise theirs when they carry one of these too, and that of an Armor is theirs when they wear it. | Rating factor |
| Rested Combat rating | The Combat rating a [Serving](agents-spec.md#agent-statuses) Agent would have if [Rested and unhurt](#rested-and-equipment-combat-ratings). | Max Combat rating |
| Equipment Combat rating | How much a Serving Agent's equipment [adds to their Combat rating](#rested-and-equipment-combat-ratings) above the issued kit; below 0 when they wear less. | Gear rating |

## Ammo

What an Agent's Weapon spends in a fight, and what they have without one.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Ammo | Rounds of one [AmmoType](#ammotype), counted in whole rounds, which the Agents use up in a fight. | Ammunition, naming the counted rounds |
| Fallback Weapon | The Weapon of an Agent who has no other: `fallback_weapon` of CombatParameters, e.g. a knife. |  |

# Combat GDRs

Who the [Agency](domain-model.md#agency-and-agents) fights, with what, and how a Combat and a Combat rating are tuned is content. Six [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling) hold it.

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

## Weapon

A Weapon GDR gives the base weapon damage of the Combatants equipped with it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Weapon. |
| `base_weapon_damage` | The damage around which every hit with the Weapon lies, in points of Health: a whole number of at least 1. |
| `combat_rating` | The Combat rating of the Weapon, more than 0. It is [measured](#combat-rating) and not chosen, so whoever changes how the Weapon shoots measures it anew. |
| `shot` | How an attack with the Weapon looks and sounds to the Player, e.g. `rifle`: one of the [shots of the Quick combat replay](../ui/screens/quick-combat-replay.md#shots). It changes nothing about the attack. |
| `price` | Optional: the money one of it costs. Only a Weapon with a `price` can be bought, sold, and [kept in store](equipment.md#storage). |
| `ammo_type` | The identifier of the [AmmoType](#ammotype) whose rounds an Agent with the Weapon uses up in a fight. A Weapon has it exactly when it has a `price`. |
| `unlocked_by` | Optional, only with a `price`: the [Leads](domain-model.md#leads-investigations-mission-sites-and-missions) of which any one, once completed, lets the Agency buy the Weapon. Without it, the Agency can buy the Weapon from the start, and where it lists none, never. |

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

CombatParameters bundles the numbers that both kinds of Combat share: how far damage spreads, when a team retreats, and what an Agent has who has no other Weapon.

| Property | Meaning |
| --- | --- |
| `weapon_damage_range` | How far the damage of one hit may lie below or above the attacker's effective weapon damage, as a fraction of it, from 0 to 1. Raise it, and hits vary more. |
| `retreat_below_agent_rating_fraction` | The fraction of its Combat rating at Combat start below which a team considers retreating. Raise it, and teams give up sooner; at 0 they never do. |
| `retreat_at_enemy_to_agent_rating` | How many times as high as its own the Combat rating of the Enemies' side must be for a team that considers retreating to do so. Raise it, and teams fight on against longer odds. |
| `fallback_weapon` | The identifier of the Fallback Weapon: a Weapon without a `price` and without an `ammo_type`. |

## CombatRatingParameters

CombatRatingParameters bundles the values of a [Combat rating](#combat-rating) that belong to no single Weapon, [Explosive](tactical-combat.md#explosive), or Mission site, and says how a Combat rating is put together. The values are measured and not chosen.

| Property | Meaning |
| --- | --- |
| `base_rating` | The Combat rating of the Standard Agent. It sets how large all Combat ratings are, and that of each Weapon and each [Explosive](tactical-combat.md#explosive) is measured against it. |
| `base_level` | The Attribute level at which an [Attribute](attributes.md#glossary) neither raises nor lowers a Combat rating. |
| `base_health` | The same for the Health and the armor that somebody has left, taken together. |
| `level_growth` | For each of the twelve [Attributes](attributes.md#glossary), how many times as high the first level of it above `base_level` makes a Combat rating: at least 1, since a better level never counts for less. |
| `level_form` | How [several levels count together](#how-the-parts-are-put-together): `multiply` or `add`. |
| `item_form` | The same for the things that somebody carries, i.e. their Weapon and each [Explosive](tactical-combat.md#explosive). |
| `exhaustion_free_points` | The exhaustion up to which a Combat rating is whole. |
| `exhaustion_span` | Over how many points of exhaustion beyond that a Combat rating falls evenly to 0. |

# Enemies

An Enemy is a Combatant like an Agent, but they belong to their Mission site alone. They come into existence with the Mission site, unhurt and rested, and as good as their kind is, by one Attribute level for all twelve Attributes. They have no [Assignment](domain-model.md#agency-and-agents), change only in the fight of their [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), and never recover or get better. When their Mission site is over, the [Campaign](../foundation/core-concepts.md#campaign-and-session) keeps them as that fight left them, so that the player can still look them up.

# Combat rating

A Combat rating estimates how much a side counts for in a [Tactical combat](tactical-combat.md), so that the player can compare Agents, what they carry, and whole teams. In the fight, the Agents' side weighs both sides by it when it considers retreating.

Every Combatant has a Combat rating of their own, and a side has the sum. So an Agent adds the same to every team, whoever else is in it, and somebody dead or Incapacitated adds nothing. Agents and Enemies are rated alike, by four things:

- **Attributes:** each level of each of the twelve [Attributes](attributes.md#glossary) raises it by as much as that Attribute is worth in a fight. So Combatants who are good at different things can be compared.
- **Health and armor:** it reads how much they have left of both together. Whoever bears twice the harm counts for more, but not for twice as much, because they fight longer and not better.
- **What they carry:** the Combat rating of their Weapon and that of each [Explosive](tactical-combat.md#explosive) they still have.
- **Exhaustion:** high exhaustion lowers it, because somebody close to collapsing does not fight on for long.

A Combat rating is a rough estimate and no promise. It is put together by nothing but plain arithmetic, powers, and roots, so that the player can read how it comes about. It takes everything for what it is worth on average over all kinds of Mission, while some Weapons are at their best on wide ground and others inside a house. It reads the Weapon and never the Ammo. And it knows nothing of the place: Enemies who wait in rooms that they know are harder to beat than the same Enemies on a street, and yet their Combat rating is the same.

**Informative rationale:** The values are measured. In the Implementation, `npm run match-ups:fight` fights the Tactical combats of teams that a player might send, at every kind of Mission site. `npm run rating:compare` tells how well the Combat ratings foretell who wins them, and `npm run rating:fit` finds the values that foretell it best. The audit log of 2026-12-29 shows [how well they foretold it that day](../../implementation/autopilot-studies/balance-pass-2026-12-29.md#how-well-the-winner-was-foretold). Of the forms tried, the plain sum foretold it best, and one that counted a larger side for more than its sum foretold it worse. Health and armor count by the square root of their sum, because where everybody can shoot at everybody, twice as many Combatants make up for opponents who each bear four times the harm, which is known as Lanchester's square law. The measured exponent lay near one half too. In narrow rooms only a few can shoot at once, so numbers are worth less there, and a Combat rating cannot know that.

**Formulas:** [Combat rating of a Combatant](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) and [Combat rating of a side](../../../derived/formulas.md#combat-rating--combat-rating-of-a-side).

## What a higher Combat rating is worth

A Combat rating is like the points that a unit costs in a tabletop wargame, e.g. in Warhammer 40,000. It is one simple number, which has to be right on average, over all the Missions that a player might really start, and not in every Combat. The higher the Combat rating of a side is as a share of that of the other side, the more often it [should win on average](#what-a-higher-combat-rating-is-worth--combats-that-the-side-should-win):

| Share of the other side's Combat rating | Combats that the side should win |
| --------------------------------------- | -------------------------------- |
| 50%                                     | 6%                               |
| 80%                                     | 29%                              |
| 100%                                    | 50%                              |
| 120%                                    | 67%                              |
| 150%                                    | 84%                              |
| 200%                                    | 94%                              |

| What | Formula |
| --- | --- |
| Combats that the side should win | = S⁴ ÷ (1 + S⁴), where S is its Combat rating ÷ that of the other side. The numbers of the Combat rating are found so that this comes true as nearly as possible. |

At a single kind of Mission site it may be far otherwise. E.g., a team that is only as strong as Enemies who wait in rooms that they know will mostly lose. So equal Combat ratings do not mean even odds.

Twice the Combat rating so means clearly stronger in general. [Whether this team will win here](odds-of-a-mission.md) is another question. If the Combat rating answered it too, the same team would count for something else at each Mission site, and nobody could tell why.

## How the parts are put together

Whether a better Weapon helps a good Combatant more than a bad one is a question about fights, and only fights can answer it. So the content chooses between two forms, once for the levels of the [Attributes](attributes.md#glossary) and once for what somebody carries:

- **Multiplying:** each level, or each thing that they carry, makes a Combat rating so many times as high. So a better Weapon adds more points to a good Combatant than to a bad one, and each further level adds more points than the one before.
- **Adding:** each level, or each thing that they carry, adds the same number of points, whoever has it. That is easier to read.

Whichever is chosen, nobody counts for less than nothing. Health, armor, and exhaustion always multiply, because they say how long somebody stays in the fight, and what they can do counts only for as long.

The player should be able to read [the formula](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant). So its numbers should be round, e.g. 1.25 and never 1.2875, and its parts few. Something is added to it only where that clearly helps to foretell who wins. A simple one that foretells it a little worse is better than an exact one that nobody understands.

## Rested and Equipment Combat ratings

Two further Combat ratings of one Agent tell the player what rest and equipment are worth to the Agent, and nothing in a fight depends on them. The Rested Combat rating is what the Agent would have with no exhaustion and no [Health lost](agents-spec.md#condition-of-a-combatant). The Equipment Combat rating is how much what they carry and wear adds to their Combat rating over what a new Agent is issued.

# Damage

Armor buys time. Whoever is hit loses armor first and Health only once the armor is gone, and every hit wears it away. So it protects well at first and not at all in the end, and it is whole again for the next fight.

How much a hit hurts depends on the Weapon of the attacker, give or take a random spread, and never on how good the attacker is or on how good their target is. Who shoots better hits more often, and not harder.

**Formulas:** [damage of a hit](../../../derived/formulas.md#damage--damage-of-a-hit), [armor removed](../../../derived/formulas.md#damage--armor-removed), and [Health removed](../../../derived/formulas.md#damage--health-removed).

# Combat end

A Combat stops the moment one side can no longer fight, and that side has lost. Where the last Combatants of both sides fall together, the Agents have won.

It also stops when the Agents are losing badly enough to withdraw. A team retreats only when two things come together: it has lost much of the Combat rating it began with, and the Enemies' side is too strong for what is left of it. So a badly hurt team still finishes off Enemies that are worse off.

**Formulas:** [when a team retreats](../../../derived/formulas.md#retreat--the-team-retreats-when-both-hold) and [who is Able to fight](../../../derived/formulas.md#able-to-fight).

# Player-visible information

A player decides whom to deploy by weighing a team against the Enemies it will meet, so nothing about Enemies is hidden: neither how strong an Enemy is and what they carry, nor how a Combat rating comes about. Only what unlocks a Weapon or an Armor stays hidden.
