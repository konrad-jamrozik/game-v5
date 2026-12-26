# Tactical Strain

| Metadata | Value |
| --- | --- |
| Spec ID | TSTRAIN |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Why a Tactical combat wears on a Combatant besides wounding them, what their load, their Energy, their exhaustion, Suppression, Morale, and Stun do to them, what raises and lowers each of them, and what the TacticalStrainParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A Combatant who was never out of breath, never kept their head down, and never lost heart would fight at their best until they dropped. In a [Tactical combat](tactical-combat.md) the fight wears on them in four ways, each with its own cause and its own remedy.

Energy goes with running under a load, and comes back with a moment's rest. Suppression comes with every bullet that passes close, and goes when the fire stops, so that covering fire lets others move. Morale answers to what happens: wounds and fallen friends lower it, and a Combatant with little of it may freeze or run. Stun knocks a Combatant out without killing them.

Under all of them, exhaustion builds up slowly over the whole fight, and makes Energy slower to come back and Morale easier to lose.

# Glossary

## The body

What a [Combatant](domain-model.md#combat) carries, what they have left to spend, and what knocks them out.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Relative Load | How much of what they can carry with ease a Combatant carries: 1 when they carry just that much. | Encumbrance; burden |
| Energy | What a Combatant has left for hard exertion right now, which rest restores. | Stamina |
| Energy capacity | The most Energy a Combatant can have. | Maximum Energy |
| Energy recovery | The Energy that a Combatant regains in each [Time Unit](tactical-combat.md#play). | Energy regeneration |
| Stun | How much harm a Combatant has taken that dazes and does not wound, from 0 up. | Stun damage; knockout damage |

## The nerve

What presses on the mind of a Combatant, and what they do when that is too much.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Suppression | How much the fire of their opponents presses on a Combatant at the moment, from 0 to 100. | Pressure; shock |
| Morale | How willing a Combatant is to fight on, from 0 to 100. | Courage; spirit; sanity |
| Maximum Morale | The most Morale a Combatant can have now. | Morale cap |
| Nerve check | The random outcome of whether a Combatant whose Morale is low loses their nerve. | Morale check; panic check |
| Freezing | What an [Unnerved](tactical-combat.md#state-of-a-combatant) Combatant does who stays where they are with their head down. | Paralysed; cowering |
| Fleeing | What an Unnerved Combatant does who runs back to where their side came from. | Routing; running away |
| Firing wildly | What an Unnerved Combatant does who shoots at the nearest opponent as fast as they can. | Berserk; raging |

# Load

What a Combatant carries makes every exertion cost more. They carry their Weapon, their armor, which weighs the more the better it protects, and the [Explosives](tactical-combat.md#blasts) they have left. A Combatant of high `strength` carries more with ease, so the same things give them a smaller Relative Load.

# Energy

Running takes more than a Combatant gets back meanwhile, and going slowly takes less, so nobody runs all the time. Every [Step](tactical-combat.md#position-and-sight) takes Energy, the more the faster its [Step type](tactical-combat.md#position-and-sight), and so do a throw and a [Blow](tactical-combat.md#shots), each the more the greater the Relative Load. Energy comes back all the while, whatever the Combatant does, and in a [Turn-based](tactical-combat.md#play) [Tactical combat](tactical-combat.md#combat-map) all at once when the [Phase](combat.md#combat-rounds-and-results) of their side ends. A high `endurance` gives a Combatant both more of it and a faster Energy recovery.

A Combatant with too little Energy left for another [Sprint step](tactical-combat.md#position-and-sight) is [Winded](tactical-combat.md#state-of-a-combatant), until they have regained a good part of what they can have.

Energy, the [exhaustion](agents-spec.md#combatant-attributes) of a fight, Suppression, Morale, and Stun are each a [Decimal quantity](../foundation/numbers.md#glossary), since all of them change little by little.

# Exhaustion of a fight

What a fight takes out of a Combatant does not come back before it ends. Their [exhaustion](agents-spec.md#combatant-attributes) rises slowly as time passes, and faster with all the Energy they spend. A little of it costs nothing. More of it lowers both the Energy recovery and the Maximum Morale of the Combatant, and through these alone it makes a tired Combatant fight worse: no shot and no Blow is the worse for it directly. One who has too much of it drops, i.e. they are [Incapacitated](combat.md#combatant-condition-in-a-combat) until the fight ends.

# Suppression

Bullets that pass close keep a head down, whether they hit or not. Each shot of an opponent that passes near a Combatant adds to their Suppression, the more the closer it passes and the more harm it would do. So does each [Blast](tactical-combat.md#blasts) near them, of either side. A high `composure` makes all of that count for less. On somebody who is [Ducking](tactical-combat.md#state-of-a-combatant) already each further shot tells far less, since their head is down as it is. Suppression fades within seconds once the fire stops.

While it lasts, the shots of the Combatant stray farther and their Steps take longer. Much of it leaves the Combatant [Ducking](tactical-combat.md#state-of-a-combatant), until most of it has faded, so two who shoot at one opponent keep them down while a third goes round them. Few shots are enough for that, since going round an opponent pays only where others can keep them down meanwhile, and the opponent recovers soon after the others stop.

In a Turn-based Tactical combat nobody would feel how Suppression fades, since the fire comes in one Phase and the Combatant acts in the next. So there it does one thing only: enough of it leaves the Combatant Ducking at once, which [costs them their time](tactical-combat.md#held-back). It lasts until the side of the Combatant acts again, so that whoever was kept down stays down while others go round them, and then all of it is gone.

# Morale

Morale answers to what happens and to nothing else: it neither grows nor falls by itself as time passes. A Combatant starts a fight with all the Morale they can have, and their exhaustion lowers how much that is. Then these events change it, the first three only for a Combatant who is there to see them, where a Combatant falls when they are no longer [Able to fight](combat.md#combatant-condition-in-a-combat):

| Event | Morale |
| --- | --- |
| Another Combatant of their side falls | Falls, less on a large side than on a small one |
| An opponent who is [Spotted](tactical-combat.md#position-and-sight) falls | Rises, less against a large side than against a small one |
| An opponent is Spotted for the first time | Falls by the `terror` of that opponent |
| The Combatant themselves is wounded | Falls, the more the greater the share of their `health` they lose |

A high `willpower` makes every loss smaller.

# Losing one's nerve

A Combatant with little Morale may lose control of themselves, and the less they have, the likelier that is. So whenever they lose Morale and little is left, they make a Nerve check. One who fails it is [Unnerved](tactical-combat.md#state-of-a-combatant) for a while, and chance decides whether they are Freezing, Fleeing, or Firing wildly. A Combatant who has fled all the way back goes on to be Freezing there.

Once that time has passed the Combatant has their wits again, and at least a little Morale to go on with.

# Stun

A Combatant can be put out of the fight without being wounded. The Blast of some Explosives adds to their Stun, the more the nearer it bursts and the more of the body it reaches, whatever armor the Combatant has, and so does every Blow that hits them. Stun fades slowly.

A Combatant whose Stun comes to be as great as their [current health](agents-spec.md#combatant-attributes) is [Unconscious](tactical-combat.md#state-of-a-combatant), and they come to once their Stun has faded well below that. So a wound makes a Combatant easier to knock out, since their Stun is measured against the health they have left.

# TacticalStrainParameters

How hard a fight is on those who fight it is content, so that it is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalStrainParameters, in `tactical_strain_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). Where a number depends on an [Attribute](attributes.md#glossary) of the Combatant, it is given for one whose [Attribute factor](tactical-combat.md#state-of-a-combatant) is 1.

| Property | Meaning |
| --- | --- |
| `carrying_capacity` | The weight, in kilograms, that a Combatant carries with ease, i.e. with a Relative Load of 1. A higher `strength` raises it. |
| `armor_weight` | The weight, in kilograms, of each point of [effective armor](agents-spec.md#combatant-attributes). |
| `energy_capacity` | The Energy capacity of a Combatant. A higher `endurance` raises it. |
| `energy_recovery` | The Energy recovery of a rested Combatant, i.e. how much Energy they regain in each [Time Unit](tactical-combat.md#play). A higher `endurance` raises it. |
| `cautious_energy` | The Energy that a straight [Cautious step](tactical-combat.md#position-and-sight) takes from a Combatant who carries nothing. A diagonal one takes more. |
| `standard_energy` | The same for a [Standard step](tactical-combat.md#position-and-sight), at least `cautious_energy`. |
| `sprint_energy` | The same for a Sprint step, at least `standard_energy`. Raise it, and Combatants are Winded sooner. |
| `throw_energy` | The Energy that throwing an Explosive takes from a Combatant who carries nothing. |
| `blow_energy` | The same for a Blow. |
| `winded_share` | The share of their Energy capacity that a Winded Combatant regains before they have their breath back, from 0 to 1. |
| `exertion_exhaustion` | The exhaustion that each point of Energy spent adds. |
| `fight_exhaustion` | The exhaustion that each Time Unit of the fight adds, whatever the Combatant does. |
| `exhaustion_free` | The exhaustion up to which neither Energy recovery nor Maximum Morale suffers. |
| `recovery_loss` | The share of their Energy recovery that each point of exhaustion above `exhaustion_free` takes from a Combatant, from 0 to 1. Where they take all of it, the Combatant regains none. |
| `morale_loss` | The Maximum Morale that each such point takes. |
| `collapse_exhaustion` | The exhaustion from which on a Combatant is Incapacitated. |
| `shot_suppression` | The Suppression that a shot which passes at no distance adds for each point of damage it would do. |
| `suppression_radius` | The distance, in [Tiles](tactical-combat.md#combat-map), at which a shot that passes adds no Suppression any more. It adds evenly less up to there. |
| `blast_suppression` | The Suppression that a Blast adds to a Combatant at its [Blast point](tactical-combat.md#blasts). |
| `blast_reach` | How far the Suppression of a Blast reaches, as a multiple of the `blast_radius` of its Explosive. Above 1 it reaches Combatants whom the Blast does not harm. |
| `ducking_suppression` | What of the Suppression that a shot adds counts for a Combatant who is Ducking already, from 0 to 1. Raise it, and steady fire keeps a head down for longer after it stops. This property, the next three, and `ducking_end` count only in a [Simultaneous](tactical-combat.md#play) Tactical combat. |
| `suppression_fade` | The Suppression that a Combatant loses in each Time Unit. Raise it, and a head comes up sooner after the fire stops. |
| `suppression_spread` | How much a Suppression of 100 adds to the [Spread factor](tactical-combat.md#state-of-a-combatant), which is 1 without any. Raise it, and fire that misses spoils the aim of an opponent more. |
| `suppression_slowdown` | How much a Suppression of 100 adds to the [Step factor](tactical-combat.md#state-of-a-combatant), which is 1 without any. Raise it, and fire that misses slows an opponent more. |
| `ducking_start` | The Suppression at which a Combatant starts Ducking, at most 100. |
| `ducking_end` | The Suppression down to which a Combatant goes on Ducking, less than `ducking_start`. |
| `fall_morale` | The Morale that a side loses with each of its Combatants who falls, shared among as many as it had at the start of the fight. |
| `fall_morale_most` | The most Morale that one Combatant loses by one such fall, however small their side is. |
| `win_morale` | The Morale that a side gains with each opponent who falls, shared among as many as the other side had at the start of the fight. |
| `win_morale_most` | The most Morale that one Combatant gains by one such fall, however small the other side is. |
| `wound_morale` | The Morale that a Combatant would lose by losing all their `health`. They lose a part of that with each wound. |
| `nerve_morale` | The Morale below which a loss of Morale brings a Nerve check, at most 100. Raise it, and Combatants lose their nerve sooner and more often. |
| `unnerved_time` | How long a Combatant is Unnerved, in [Ticks](tactical-combat.md#play). |
| `rally_morale` | The least Morale with which a Combatant who was Unnerved has their wits again, as far as their Maximum Morale allows. |
| `freezing_weight` | How likely Freezing is, against `fleeing_weight` and `firing_wildly_weight`. |
| `fleeing_weight` | How likely Fleeing is, against the other two. |
| `firing_wildly_weight` | How likely Firing wildly is, against the other two. At least one of the three is above 0. |
| `blow_stun` | The Stun that a Blow which hits adds. |
| `stun_fade` | The Stun that a Combatant loses in each Time Unit. |
| `waking_share` | The share of their current health down to which their Stun fades before an Unconscious Combatant comes to, from 0 to 1. Lower it, and Combatants stay Unconscious longer. |

# TODOs

- TODO (later): Morale that an objective reached and the arrival of others of the side raise.
- TODO (later): What exhaustion and Morale a [Tactical combat](tactical-combat.md#combat-map) leaves an [Agent](domain-model.md#agency-and-agents) of a [Campaign](../foundation/core-concepts.md#campaign-and-session) with.
- TODO (later): What becomes of an Unconscious [Enemy](domain-model.md#combat) whom the Agents leave with.
