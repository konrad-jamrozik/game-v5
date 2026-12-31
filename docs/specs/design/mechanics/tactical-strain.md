# Tactical Strain

| Metadata | Value |
| --- | --- |
| Spec ID | TSTRAIN |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | Why a Tactical combat wears on a Combatant besides wounding them, what their Load, their Energy, their exhaustion, Composure damage, Morale damage, and Stun do to them, what raises and lowers each of them, and what the TacticalStrainParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A Combatant who was never out of breath, never kept their head down, and never lost heart would fight at their best until they dropped. In a [Tactical combat](tactical-combat.md) the fight wears on them in four ways, each with its own cause and its own remedy.

Energy goes with sprinting, and comes back with a moment's rest. Composure damage comes with every bullet that passes close, and goes when the fire stops, so that covering fire lets others move. Morale damage answers to what happens: wounds and fallen friends do it, and a Combatant with much of it may freeze or run. Stun knocks a Combatant out without killing them.

Under all of them, exhaustion builds up slowly over the whole fight, and makes Energy slower to come back and a nerve easier to lose.

# Glossary

## The body

What a [Combatant](domain-model.md#combatants) carries, what they have left to spend, and what knocks them out.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Load | The weight, in kilograms, of what a Combatant carries. | Relative Load; encumbrance; burden |
| Carrying capacity | The greatest Load that a Combatant carries with ease, in kilograms. | Carry weight; weight limit |
| Energy | What a Combatant has left for hard exertion right now, which rest restores. | Stamina |
| Energy capacity | The most Energy a Combatant can have. | Maximum Energy |
| Energy recovery | The Energy that a Combatant regains in each [Time Unit](tactical-combat.md#play) in which they do not sprint. | Energy regeneration |
| Stun | How much harm a Combatant has taken that dazes and does not wound, from 0 up. | Stun damage; knockout damage |

## The nerve

What presses on the mind of a Combatant, and what they do when that is too much.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Composure damage | How much the fire that comes close to a Combatant presses on them at the moment, from 0 up. | Suppression; pressure; shock |
| Ducking threshold | The Composure damage that has a Combatant [Ducking](tactical-combat.md#state-of-a-combatant). | Suppression threshold |
| Morale damage | How much what a Combatant has seen and suffered in the fight shakes their will to fight on, from 0 up. | Morale; courage; spirit; sanity |
| Nerve threshold | The Morale damage above which more of it may cost a Combatant their nerve. | Maximum Morale; Morale cap |
| Nerve check | The random outcome of whether a Combatant above their Nerve threshold loses their nerve. | Morale check; panic check |
| Freezing | What an [Unnerved](tactical-combat.md#state-of-a-combatant) Combatant does who stays where they are with their head down. | Paralysed; cowering |
| Fleeing | What an Unnerved Combatant does who runs back to where their side came from. | Routing; running away |
| Firing wildly | What an Unnerved Combatant does who shoots at the nearest opponent as fast as they can. | Berserk; raging |

# Load

What a Combatant carries may be too much for them. Their Load is their Weapon, their armor, which weighs the more the better it protects, and the [Explosives](tactical-combat.md#blasts) they have left. Up to their Carrying capacity it costs them nothing. Beyond that they go the slower, the more too much it is, so that a machine gun and heavy armor are for the strong. The [Strength](attributes.md#the-twelve-attributes) of a Combatant sets their Carrying capacity.

**Formulas:** [Load](../../../derived/formulas.md#strength--load), [Carrying capacity](../../../derived/formulas.md#strength--carrying-capacity), and [what is left of their pace](../../../derived/formulas.md#strength--what-is-left-of-their-pace).

# Energy

Nobody sprints all the time. A [Sprint step](tactical-combat.md#position-and-sight) takes Energy, and so do a throw and a [Blow](tactical-combat.md#shots), while every slower [Step](tactical-combat.md#position-and-sight) takes none. Energy comes back all the while, but for the time of a Sprint step, and in a [Turn-based](tactical-combat.md#play) [Tactical combat](tactical-combat.md#combat-map) all at once when the [Phase](combat.md#combat-rounds-and-results) of their side ends. So how far a Combatant sprints before they are out of breath follows from their [Endurance](attributes.md#the-twelve-attributes) alone, which sets both their Energy capacity and their Energy recovery, and their [Speed](attributes.md#the-twelve-attributes) only tells how soon they are there.

A Combatant with too little Energy left for another Sprint step is [Winded](tactical-combat.md#state-of-a-combatant), until they have regained a good part of what they can have. That takes everybody about as long.

Energy, the [exhaustion](agents-spec.md#condition-of-a-combatant) of a fight, Composure damage, Morale damage, and Stun are each a [Decimal quantity](../foundation/numbers.md#glossary), since all of them change little by little.

**Formulas:** [Energy capacity](../../../derived/formulas.md#endurance--energy-capacity), [Energy recovery](../../../derived/formulas.md#endurance--energy-recovery-in-each-time-unit), and [Energy taken](../../../derived/formulas.md#exhaustion--energy-taken).

# Exhaustion of a fight

What a fight takes out of a Combatant does not come back before it ends, and an [Agent](domain-model.md#agency-and-agents) takes it home with them. Their [exhaustion](agents-spec.md#condition-of-a-combatant) rises slowly as time passes, and faster with all the Energy they spend. A little of it costs nothing. More of it lowers the Energy recovery of the Combatant and does Morale damage that lasts as long as the exhaustion, and through these alone it makes a tired Combatant fight worse: no shot and no Blow is the worse for it directly. One who has too much of it drops, i.e. they are [Incapacitated](combat.md#condition-and-strength-in-a-fight) until the fight ends.

**Formulas:** [exhaustion in a Tactical combat](../../../derived/formulas.md#exhaustion--in-a-tactical-combat) and [Morale damage that it does](../../../derived/formulas.md#exhaustion--morale-damage-in-a-fight).

# Composure damage

Bullets that pass close keep a head down, whether they hit or not. Each shot of an opponent that hits a Combatant or passes near them does Composure damage, the more the closer it passes. It does as much from a pistol as from a rifle, so what counts is how many shots come close, and whoever fires fast keeps heads down best. So does each [Blast](tactical-combat.md#blasts) near the Combatant, of either side. On somebody who is [Ducking](tactical-combat.md#state-of-a-combatant) already each further shot does far less, since their head is down as it is. Composure damage fades within seconds once the fire stops, and from everybody in the same time.

The [Composure](attributes.md#the-twelve-attributes) of a Combatant sets their Ducking threshold. Until the damage comes to it, the shots of the Combatant stray the farther and their Steps take the longer, the more of it there is. From the threshold on they are Ducking, until a good part of the damage has faded. So two who shoot at one opponent keep them down while a third goes round them. Few shots are enough for that, since going round an opponent pays only where others can keep them down meanwhile, and the opponent recovers soon after the others stop.

In a Turn-based Tactical combat nobody would feel how Composure damage fades, since the fire comes in one Phase and the Combatant acts in the next. So there it does one thing only: as much as the Ducking threshold leaves the Combatant Ducking at once, which [costs them their time](tactical-combat.md#held-back). It lasts until the side of the Combatant acts again, so that whoever was kept down stays down while others go round them, and then all of it is gone.

**Formulas:** [Ducking threshold](../../../derived/formulas.md#composure--ducking-threshold), [Composure damage of a shot](../../../derived/formulas.md#composure--composure-damage-of-a-shot-of-an-opponent), [Composure damage of an explosion](../../../derived/formulas.md#composure--composure-damage-of-an-explosion), and [how it fades](../../../derived/formulas.md#composure--fading-in-each-time-unit).

# Morale damage

Morale damage answers to what happens and to nothing else: it neither grows nor fades by itself as time passes. A Combatant starts a fight without any but what their exhaustion does. Then these events change it, the first three only for a Combatant who is there to see them, where a Combatant falls when they are no longer [Able to fight](combat.md#condition-and-strength-in-a-fight):

| Event | Morale damage |
| --- | --- |
| Another Combatant of their side falls | Grows, less on a large side than on a small one |
| An opponent who is [Spotted](tactical-combat.md#position-and-sight) falls | Shrinks, less against a large side than against a small one |
| An opponent is Spotted for the first time | Grows by the `terror` of that opponent |
| The Combatant themselves is wounded | Grows, the more the greater the share of their [Health](attributes.md#glossary) they lose |

The [Willpower](attributes.md#the-twelve-attributes) of a Combatant sets their Nerve threshold, i.e. how much of all that they bear.

**Formulas:** [Morale damage](../../../derived/formulas.md#willpower--m-their-morale-damage), [when one of their side falls](../../../derived/formulas.md#willpower--somebody-of-their-side-falls), [when an opponent falls](../../../derived/formulas.md#willpower--an-opponent-falls), [of a wound](../../../derived/formulas.md#willpower--a-wound), and [Nerve threshold](../../../derived/formulas.md#willpower--nerve-threshold).

# Losing one's nerve

Above their Nerve threshold a Combatant may lose control of themselves, and the farther above it they are, the likelier that is. So whenever new Morale damage leaves them there, they make a Nerve check. One who fails it is [Unnerved](tactical-combat.md#state-of-a-combatant) for a while, and chance decides whether they are Freezing, Fleeing, or Firing wildly. A Combatant who has fled all the way back goes on to be Freezing there.

Once that time has passed the Combatant has their wits again, with their Morale damage somewhat below their Nerve threshold, so that it takes another loss to shake them once more.

**Formula:** [chance to lose their nerve](../../../derived/formulas.md#willpower--chance-to-lose-their-nerve).

# Stun

A Combatant can be put out of the fight without being wounded. The Blast of some Explosives adds to their Stun, the more the nearer it bursts and the more of the body it reaches, whatever armor the Combatant has, and so does every Blow that hits them. Stun fades slowly.

A Combatant whose Stun comes to be as great as the [Health](attributes.md#glossary) they have left is [Unconscious](tactical-combat.md#state-of-a-combatant), and they come to once their Stun has faded well below that. So a wound makes a Combatant easier to knock out, and [Toughness](attributes.md#the-twelve-attributes) makes them harder to.

**Formulas:** [Stun and how it fades](../../../derived/formulas.md#able-to-fight--stun), [when somebody is Unconscious](../../../derived/formulas.md#able-to-fight--unconscious), and [when they come to](../../../derived/formulas.md#able-to-fight--awake-again).

# TacticalStrainParameters

How hard a fight is on those who fight it is content, so that it is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalStrainParameters, in `tactical_strain_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter).

| Property | Meaning |
| --- | --- |
| `carrying_capacity` | What each [Attribute level](attributes.md#glossary) of Strength adds to the Carrying capacity, in kilograms. |
| `armor_weight` | The weight, in kilograms, of each point of [effective armor](combat.md#damage-and-armor). |
| `least_pace` | The share of their pace that a Combatant keeps however great their Load is, from 0 to 1. |
| `energy_capacity` | What each Attribute level of Endurance adds to the Energy capacity. |
| `energy_recovery` | What each Attribute level of Endurance adds to the Energy recovery. |
| `sprint_energy` | The Energy that a straight Sprint step takes. A diagonal one takes more. Raise it, and Combatants are Winded sooner. |
| `throw_energy` | The Energy that throwing an Explosive takes. |
| `blow_energy` | The Energy that a Blow takes. |
| `winded_share` | The share of their Energy capacity that a Winded Combatant regains before they have their breath back, from 0 to 1. |
| `exertion_exhaustion` | The exhaustion that each point of Energy spent adds. |
| `fight_exhaustion` | The exhaustion that each Time Unit of the fight adds, whatever the Combatant does. |
| `exhaustion_free` | The exhaustion up to which it costs nothing. |
| `recovery_loss` | The share of their Energy recovery that each point of exhaustion above `exhaustion_free` takes from a Combatant, from 0 to 1. Where they take all of it, the Combatant regains none. |
| `exhaustion_morale_damage` | The Morale damage that each such point does, for as long as the Combatant has it. |
| `collapse_exhaustion` | The exhaustion from which on a Combatant is Incapacitated. |
| `shot_composure_damage` | The Composure damage that a shot does which hits a Combatant or passes at no distance. The shots of one [Fire](tactical-combat.md#shots) of a Weapon with `pellets` share it. |
| `composure_damage_radius` | The distance, in [Tiles](tactical-combat.md#combat-map), at which a shot that passes does no Composure damage any more. It does evenly less up to there. |
| `blast_composure_damage` | The Composure damage that a Blast does to a Combatant at its [Blast point](tactical-combat.md#blasts). |
| `blast_reach` | How far the Composure damage of a Blast reaches, as a multiple of the `blast_radius` of its Explosive. Above 1 it reaches Combatants whom the Blast does not harm. |
| `ducking_threshold` | What each Attribute level of Composure adds to the Ducking threshold. |
| `ducking_composure_share` | What of the Composure damage of a shot counts for a Combatant who is Ducking already, from 0 to 1. Raise it, and steady fire keeps a head down for longer after it stops. This property and the next four count only in a [Simultaneous](tactical-combat.md#play) Tactical combat. |
| `ducking_end` | The share of their Ducking threshold down to which a Combatant goes on Ducking, less than 1. |
| `composure_fade` | How much of their Composure damage a Combatant loses in each Time Unit, in percent of their Ducking threshold. Raise it, and a head comes up sooner after the fire stops. |
| `ducking_spread` | What Composure damage as great as the Ducking threshold adds to the [Spread factor](tactical-combat.md#state-of-a-combatant), which is 1 without any. Raise it, and fire that misses spoils the aim of an opponent more. |
| `ducking_slowdown` | The same for the [Step factor](tactical-combat.md#state-of-a-combatant). Raise it, and fire that misses slows an opponent more. |
| `fall_morale_damage` | The Morale damage that the fall of a Combatant does to their side, shared among as many as it had at the start of the fight. |
| `fall_morale_damage_most` | The most Morale damage that one such fall does to one Combatant, however small their side is. |
| `win_morale_damage` | The Morale damage that the fall of an opponent takes off a side, shared among as many as the other side had at the start of the fight. |
| `win_morale_damage_most` | The most Morale damage that one such fall takes off one Combatant, however small the other side is. |
| `wound_morale_damage` | The Morale damage that the loss of all their Health would do to a Combatant. Each wound does a part of that. |
| `nerve_threshold` | What each Attribute level of Willpower adds to the Nerve threshold. Raise it, and Combatants keep their nerve longer. |
| `unnerved_time` | How long a Combatant is Unnerved, in [Ticks](tactical-combat.md#play). |
| `rally_share` | The most Morale damage with which a Combatant who was Unnerved has their wits again, as a share of their Nerve threshold, from 0 to 1. |
| `freezing_weight` | How likely Freezing is, against `fleeing_weight` and `firing_wildly_weight`. |
| `fleeing_weight` | How likely Fleeing is, against the other two. |
| `firing_wildly_weight` | How likely Firing wildly is, against the other two. At least one of the three is above 0. |
| `blow_stun` | The Stun that a Blow which hits adds. |
| `stun_fade` | The Stun that a Combatant loses in each Time Unit. |
| `waking_share` | The share of the Health they have left down to which their Stun fades before an Unconscious Combatant comes to, from 0 to 1. Lower it, and Combatants stay Unconscious longer. |

# TODOs

- TODO (later): Morale damage that an objective reached and the arrival of others of the side take off.
- TODO (later): What becomes of an Unconscious [Enemy](domain-model.md#combatants) whom the Agents leave with.
