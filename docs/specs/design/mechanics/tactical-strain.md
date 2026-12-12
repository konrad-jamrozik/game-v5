# Tactical Strain

| Metadata | Value |
| --- | --- |
| Spec ID | TSTRAIN |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What a Tactical combat does to a Combatant besides wounding it: what it carries and what that costs; its Energy and the exhaustion that exertion brings; the Suppression of incoming fire; its Morale, the Nerve check, and what it does when it loses its nerve; its Stun; and the TacticalStrainParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A Combatant that was never out of breath, never kept its head down, and never lost heart would fight at its best until it dropped. In a [Tactical combat](tactical-combat.md) the fight wears on it in four ways, each with its own cause and its own remedy.

Energy goes with running under a load, and comes back with a moment's rest. Suppression comes with every bullet that passes close, and goes when the fire stops, so that covering fire lets others move. Morale answers to what happens: wounds and fallen friends lower it, and a Combatant with little of it may freeze or run. Stun knocks it out without killing it.

Under all of them, exhaustion builds up slowly over the whole fight, and makes Energy slower to come back and Morale easier to lose.

# Glossary

## The body

What a [Combatant](domain-model.md#combat) carries, what it has left to spend, and what knocks it out.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Relative Load | How much of what it can carry with ease a Combatant carries: 1 when it carries just that much. | Encumbrance; burden |
| Energy | What a Combatant has left for hard exertion right now, which rest restores. | Stamina |
| Energy capacity | The most Energy a Combatant can have. | Maximum Energy |
| Energy recovery | The Energy that a Combatant regains in each [Time Unit](tactical-combat.md#play). | Energy regeneration |
| Stun | How much harm a Combatant has taken that dazes and does not wound, from 0 up. | Stun damage; knockout damage |

## The nerve

What presses on the mind of a Combatant, and what it does when that is too much.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Suppression | How much the fire of its opponents presses on a Combatant at the moment, from 0 to 100. | Pressure; shock |
| Morale | How willing a Combatant is to fight on, from 0 to 100. | Courage; spirit; sanity |
| Maximum Morale | The most Morale a Combatant can have now. | Morale cap |
| Nerve check | The random outcome of whether a Combatant whose Morale is low loses its nerve. | Morale check; panic check |
| Freezing | What an [Unnerved](tactical-combat.md#state-of-a-combatant) Combatant does that stays where it is with its head down. | Paralysed; cowering |
| Fleeing | What an Unnerved Combatant does that runs back to where its side came from. | Routing; running away |
| Firing wildly | What an Unnerved Combatant does that shoots at the nearest opponent as fast as it can. | Berserk; raging |

# Load

What a Combatant carries makes every exertion cost more. It carries its Weapon, its armor, and its [Explosives](tactical-combat.md#blasts): the `weight` of its [Weapon handling](tactical-combat.md#shots), `armor_weight` for each point of its [effective armor](agents-spec.md#combatant-attributes), and the `weight` of each Explosive it has left.

```text
Relative Load = Round down to hundredths(weight carried / (carrying_capacity × Attribute factor of its strength))
```

E.g., with a `carrying_capacity` of 40 and an `armor_weight` of 0.3, a Combatant with a `strength` of 100, a Weapon of 4, an effective armor of 20, and two Explosives of 0.5 carries 4 + 6 + 1 = 11 and has a Relative Load of 0.27.

# Energy

Running takes more than a Combatant gets back meanwhile, and going slowly takes less, so nobody runs all the time. At Begin a Combatant has as much Energy as its Energy capacity:

```text
Energy capacity = Round down to hundredths(energy_capacity × Attribute factor of its endurance)
Energy recovery = Round down to hundredths(energy_recovery × Attribute factor of its endurance × (1 − recovery_loss × max(0, exhaustion − exhaustion_free)))
Energy taken    = Round down to hundredths(Energy of the exertion × (1 + Relative Load))
```

- **Exertion:** a [Tactical action](tactical-combat.md#play) takes Energy when it takes effect: a straight [Step](tactical-combat.md#position-and-sight) the `cautious_energy`, the `standard_energy`, or the `sprint_energy` of its [Step type](tactical-combat.md#position-and-sight), a diagonal Step that times its `diagonal_step_time` / `step_time`, a [Release](tactical-combat.md#blasts) of a `thrown` Explosive `throw_energy`, and a [Blow](tactical-combat.md#shots) `blow_energy`. It takes no more than the Combatant has.
- **Rest:** once in each Time Unit, whatever the Combatant does, it regains its Energy recovery, up to its Energy capacity.
- **Out of breath:** a Combatant is [Winded](tactical-combat.md#state-of-a-combatant) from the [Tick](tactical-combat.md#play) in which its Energy falls below what a straight [Sprint step](tactical-combat.md#position-and-sight) would take from it until its Energy is at least that much again and at least `winded_share` × its Energy capacity.

E.g., with a `sprint_energy` of 2, an `energy_recovery` of 0.16, and a `step_time` of 26 for the Sprint step, a rested Combatant with every Attribute at 100 and a Relative Load of 0.25 loses 2.5 with each straight Sprint step and regains 0.16 in each of its 2.6 Time Units.

# Exhaustion of a fight

What a fight takes out of a Combatant does not come back before it ends. In a [Tactical combat](tactical-combat.md#combat-map) the [exhaustion](agents-spec.md#combatant-attributes) of a Combatant is a [Decimal quantity](../foundation/numbers.md#glossary) that starts at the one it was supplied with. It rises by `exertion_exhaustion` for each point of Energy taken from the Combatant, [Round down](../foundation/numbers.md#glossary) to hundredths, and by `fight_exhaustion` in each Time Unit.

Exhaustion weakens two things directly, the Energy recovery and the Maximum Morale of the Combatant, and it makes no shot and no [Blow](tactical-combat.md#shots) worse. A Combatant whose exhaustion comes to be at least `collapse_exhaustion` drops from it, i.e. it is [Incapacitated](tactical-combat.md#combatants-out-of-the-fight).

# Suppression

Bullets that pass close keep a head down, whether they hit or not. A Combatant [Able to fight](combat.md#combatant-condition-in-a-combat) gains Suppression from each shot of an opponent that passes near it and from each [Blast](tactical-combat.md#blasts) near it, of either side:

```text
Suppression of a shot  = Round down to hundredths(shot_suppression × damage of the shot × nearness / composure factor)
Suppression of a Blast = Round down to hundredths(blast_suppression × nearness / composure factor)
nearness               = 1 − distance / reach
```

- **Damage of the shot:** the [effective weapon damage](agents-spec.md#combatant-attributes) of the shooter, divided by the `pellets` of its Weapon handling where it has them.
- **Distance and reach of a shot:** the least distance, along the ground, from the middle of the [Tile](tactical-combat.md#combat-map) of the Combatant to the way of the shot from the weapon to where it ended, and a reach of `suppression_radius`. The distance to a Combatant that the shot hits is 0.
- **Distance and reach of a Blast:** the distance, along the ground, from its [Blast point](tactical-combat.md#blasts) to the middle of the Tile of the Combatant, and a reach of `blast_reach` × the `blast_radius` of the Explosive.
- **Too far:** nothing that passes or bursts beyond its reach adds Suppression.
- **Composure factor:** the [Attribute factor](tactical-combat.md#state-of-a-combatant) of the `composure` of the Combatant.

Suppression is at most 100, and it falls by `suppression_fade` in each Time Unit, down to 0. While it lasts, the Combatant shoots and goes worse:

```text
Spread factor = 1 + suppression_spread × Suppression / 100
Step factor   = 1 + suppression_slowdown × Suppression / 100
```

A Combatant is [Ducking](tactical-combat.md#state-of-a-combatant) from the Tick in which its Suppression comes to be at least `ducking_start` until its Suppression is at most `ducking_end`.

E.g., with a `shot_suppression` of 0.6 and a `suppression_radius` of 1.5, a shot with an effective weapon damage of 14 that passes 0.5 Tiles from a Combatant with a `composure` of 100 adds 0.6 × 14 × (1 − 0.5 / 1.5) = 5.60. Where the Attribute factor of its `composure` is 1.5, it adds 3.73.

# Morale

Morale answers to what happens and to nothing else: it neither grows nor falls by itself as time passes. At Begin a Combatant has its Maximum Morale:

```text
Maximum Morale = max(0, 100 − morale_loss × max(0, exhaustion − exhaustion_free))
```

It is Round down to hundredths, and Morale above it falls to it. These events change the Morale of a Combatant Able to fight that is there to see them, i.e. whose Tile would have in sight the Tile of the Combatant to which the event happens. A fall weighs less on a large side, so each shared amount is divided by the number of Combatants that the side of the one that fell had at Begin:

| Event | Who | Change of its Morale |
| --- | --- | --- |
| A Combatant ceases to be Able to fight. | The others of its side | − `fall_morale`, shared, at most `fall_morale_most` |
| A [Spotted](tactical-combat.md#position-and-sight) Combatant ceases to be Able to fight. | Its opponents | + `win_morale`, shared, at most `win_morale_most` |
| A Combatant is Spotted for the first time. | Its opponents | − its `terror` |
| A Combatant loses health. | That Combatant | − `wound_morale` × [Health removed](combat.md#combat-rounds-and-results) / its `health` |

A loss is divided by the Attribute factor of the `willpower` of the Combatant that has it. Each change is Round down to hundredths. Those of one Tick are added up first, and Morale then stays from 0 to the Maximum Morale.

E.g., with a `fall_morale` of 160 and a `fall_morale_most` of 20, each of the others of a side of 8 that sees one of them fall loses 20, one whose `willpower` has the Attribute factor 1.6 loses 12.50, and on a side of 40 each loses 4.

# Losing one's nerve

A Combatant with little Morale may lose control of itself, and the less it has, the likelier that is. After each Tick whose events, as [Morale](#morale) lists them, left a Combatant with less Morale than it had and with less than `nerve_morale`, it makes a Nerve check, unless it is Unnerved or not Able to fight. With this [Probability](../foundation/numbers.md#glossary) it loses its nerve, and otherwise nothing happens:

```text
Probability = (nerve_morale − Morale) / nerve_morale
```

One that loses its nerve is Unnerved for `unnerved_time`, and a second random outcome settles what it does: Freezing, Fleeing, or Firing wildly, with Probabilities in proportion to `freezing_weight`, `fleeing_weight`, and `firing_wildly_weight`.

- **Freezing:** it has no [Tactical order](tactical-combat.md#play) and is Ducking, whatever its Suppression.
- **Fleeing:** it has a [Go to](tactical-combat.md#play), with the Sprint step, to the Tile of the [Starting area](tactical-combat.md#combat-map) of its side to which a [Path](tactical-combat.md#position-and-sight) of the least time leads, of several the northernmost, and of those the westernmost. Once it is on a Tile of that Starting area, or where no such Path leads there, it is Freezing.
- **Firing wildly:** it has one [Shoot](tactical-combat.md#play) after another at the nearest opponent of which its side has a [Contact](tactical-combat.md#position-and-sight) and to which it has a [Line of fire](tactical-combat.md#shots), by the [Shot type](tactical-combat.md#shots) of its Weapon handling with the most [Fires](tactical-combat.md#shots), and of several the one with the shortest [Aim](tactical-combat.md#shots). While it has a Line of fire to none, it does as one that is Freezing, and is not Ducking.

Once `unnerved_time` has passed the Combatant has its wits again: it is Unnerved no more and has no Tactical order, and Morale below `rally_morale` rises to that, or to its Maximum Morale where that is less.

E.g., with a `nerve_morale` of 50, a Combatant whose Morale falls from 60 to 40 loses its nerve with the Probability 10 / 50, and one whose Morale falls on from 40 to 10 with 40 / 50.

# Stun

A Combatant can be put out of the fight without being wounded. Two things add to its Stun:

- **Blast:** one of an Explosive with a `stun` adds Round down(`stun` × (1 − distance / `blast_radius`) × [Voxels](tactical-combat.md#combat-map) reached / Voxels of its body), where the distance and the Voxels reached are those of its [harm](tactical-combat.md#blast), whatever armor the Combatant has.
- **Blow:** one that hits adds `blow_stun`.

Stun falls by `stun_fade` in each Time Unit, down to 0. A Combatant is [Unconscious](tactical-combat.md#state-of-a-combatant) from the Tick that leaves it alive with a Stun of at least its [current health](agents-spec.md#combatant-attributes). It comes to once its Stun is at most `waking_share` × its current health, no other Combatant stands on its Tile or is making a Step to it, and neither its wounds nor its exhaustion leave it [Incapacitated](combat.md#combatant-condition-in-a-combat).

E.g., with a `waking_share` of 0.5 and a `stun_fade` of 0.1, a Combatant with a current health of 20 and a Stun of 24 is Unconscious until its Stun is 10, i.e. for 140 Time Units. A wound makes it easier to knock out, since its Stun is measured against the health it has left.

# Strain in the state and the Tactical log

What a fight has done to each Combatant is part of the state. The state holds, for each Combatant, its Energy, its exhaustion, its Suppression, its Morale, and its Stun, whether it is Winded, Ducking, or Unconscious, and, while it is Unnerved, what it does and until when. Each of the five is a Decimal quantity. The [Tactical log](tactical-combat.md#play) holds, each with its time, every Nerve check with its Probability and its outcome, and each time a Combatant falls Unconscious, comes to, or is left [Incapacitated](combat.md#combatant-condition-in-a-combat) by its exhaustion.

What these rules have happen in each Time Unit happens to each Combatant that is Able to fight or Unconscious. Nothing of them changes one that is [invincible](tactical-combat.md#combatants): it has all its Energy and Morale throughout, and no Suppression and no Stun.

# TacticalStrainParameters

How hard a fight is on those who fight it is content, so that it is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalStrainParameters, in `tactical_strain_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). Each number has at most two digits after the decimal point and is at least 0, unless its row says otherwise.

| Property | Meaning | Read by |
| --- | --- | --- |
| `carrying_capacity` | The weight, in kilograms, that a Combatant with a `strength` of 100 carries with ease: more than 0. | [Load](#load) |
| `armor_weight` | The weight, in kilograms, of each point of effective armor. | [Load](#load) |
| `energy_capacity` | The Energy capacity of a Combatant with an `endurance` of 100: more than 0. | [Energy](#energy) |
| `energy_recovery` | The Energy recovery of such a Combatant that is rested. | [Energy](#energy) |
| `cautious_energy` | The Energy of a straight [Cautious step](tactical-combat.md#position-and-sight). | [Energy](#energy) |
| `standard_energy` | The Energy of a straight [Standard step](tactical-combat.md#position-and-sight), at least `cautious_energy`. | [Energy](#energy) |
| `sprint_energy` | The Energy of a straight Sprint step, at least `standard_energy`. | [Energy](#energy) |
| `throw_energy` | The Energy of a throw. | [Energy](#energy) |
| `blow_energy` | The Energy of a Blow. | [Energy](#energy) |
| `winded_share` | The share of its Energy capacity at which a Winded Combatant has its breath back, from 0 to 1. | [Energy](#energy) |
| `exertion_exhaustion` | The exhaustion that each point of Energy taken adds. | [Exhaustion of a fight](#exhaustion-of-a-fight) |
| `fight_exhaustion` | The exhaustion that each Time Unit adds. | [Exhaustion of a fight](#exhaustion-of-a-fight) |
| `exhaustion_free` | The exhaustion up to which neither Energy recovery nor Maximum Morale suffers: a whole number. | [Energy](#energy), [Morale](#morale) |
| `recovery_loss` | The share of its Energy recovery that each point of exhaustion above `exhaustion_free` takes, at most 1. Where they take all of it, the Combatant regains none. | [Energy](#energy) |
| `morale_loss` | The Maximum Morale that each such point takes. | [Morale](#morale) |
| `collapse_exhaustion` | The exhaustion from which on a Combatant is Incapacitated: a whole number of at least 1. | [Exhaustion of a fight](#exhaustion-of-a-fight) |
| `shot_suppression` | The Suppression that a shot which passes at no distance adds for each point of its damage. | [Suppression](#suppression) |
| `suppression_radius` | The distance, in Tiles, beyond which a shot adds no Suppression: more than 0. | [Suppression](#suppression) |
| `blast_suppression` | The Suppression that a Blast adds at its Blast point. | [Suppression](#suppression) |
| `blast_reach` | How many times the `blast_radius` of an Explosive the Suppression of its Blast reaches: more than 0. | [Suppression](#suppression) |
| `suppression_fade` | The Suppression that a Combatant loses in each Time Unit. | [Suppression](#suppression) |
| `suppression_spread` | How much a Suppression of 100 adds to the [Spread factor](tactical-combat.md#state-of-a-combatant). | [Suppression](#suppression) |
| `suppression_slowdown` | How much a Suppression of 100 adds to the [Step factor](tactical-combat.md#state-of-a-combatant). | [Suppression](#suppression) |
| `ducking_start` | The Suppression at which a Combatant starts Ducking: more than 0 and at most 100. | [Suppression](#suppression) |
| `ducking_end` | The Suppression at which it ceases to, less than `ducking_start`. | [Suppression](#suppression) |
| `fall_morale` | The Morale that a side loses with one of its Combatants, shared among as many as it had at Begin. | [Morale](#morale) |
| `fall_morale_most` | The most of it that one Combatant loses. | [Morale](#morale) |
| `win_morale` | The Morale that a side gains with the fall of an opponent, shared among as many as the other side had at Begin. | [Morale](#morale) |
| `win_morale_most` | The most of it that one Combatant gains. | [Morale](#morale) |
| `wound_morale` | The Morale that a Combatant would lose with all its health. | [Morale](#morale) |
| `nerve_morale` | The Morale below which a loss brings a Nerve check: more than 0 and at most 100. | [Losing one's nerve](#losing-ones-nerve) |
| `unnerved_time` | How long a Combatant is Unnerved: a whole number of Ticks of at least 1. | [Losing one's nerve](#losing-ones-nerve) |
| `rally_morale` | The least Morale with which it has its wits again, at most 100. | [Losing one's nerve](#losing-ones-nerve) |
| `freezing_weight` | How likely Freezing is against the two others: a whole number. | [Losing one's nerve](#losing-ones-nerve) |
| `fleeing_weight` | How likely Fleeing is: a whole number. | [Losing one's nerve](#losing-ones-nerve) |
| `firing_wildly_weight` | How likely Firing wildly is: a whole number. At least one of the three is above 0. | [Losing one's nerve](#losing-ones-nerve) |
| `blow_stun` | The Stun of a Blow that hits: a whole number. | [Stun](#stun) |
| `stun_fade` | The Stun that a Combatant loses in each Time Unit. | [Stun](#stun) |
| `waking_share` | The share of its current health down to which its Stun falls before an Unconscious Combatant comes to, from 0 to 1. | [Stun](#stun) |

# Tactical Strain in the Session API

Strain needs no operation to act: it builds up as the Ticks of `advanceTacticalCombat` pass. These operations of `session.combatSimulator` serve whoever starts a Tactical combat and whoever watches one:

- **`getTacticalStrainParameters()`** returns the TacticalStrainParameters of the [Game build](../foundation/core-concepts.md#game-build-and-content) with all its properties, as a Tactical combat holds them.
- **`startTacticalCombat(setup)`**: the setup may hold TacticalStrainParameters as a value with all its properties, which stand for that Tactical combat in place of those of the Game build.
- **`getTacticalStrain(state)`** returns, for each Combatant, what follows from these rules and the state does not hold: the weight it carries, its Relative Load, its Energy capacity, its Energy recovery, its Maximum Morale, its Spread factor, and its Step factor.

# TODOs

- TODO (later): Morale that an objective reached and the arrival of others of the side raise.
- TODO (later): What exhaustion and Morale a Tactical combat leaves an [Agent](domain-model.md#agency-and-agents) of a [Campaign](../foundation/core-concepts.md#campaign-and-session) with.
- TODO (later): What becomes of an Unconscious [Enemy](domain-model.md#combat) that the Agents leave with.
