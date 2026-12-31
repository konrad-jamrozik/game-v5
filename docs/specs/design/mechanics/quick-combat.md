# Quick Combat

| Metadata | Value |
| --- | --- |
| Spec ID | QCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What a Quick combat is for, how it goes without a Combat map, where the numbers of a Quick combat come from, and what the QuickCombatModel and QuickCombatGround GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](tactical-combat.md) follows every Step, every look, and every shot, and shows it on its Combat map. A Quick combat works the same fight out by a few numbers alone, and shows it as a flat picture, from which it is easily seen who attacks whom.

The same Combatants fight in it, with the same Attributes, Weapons, Armor, and Explosives, but nobody stands anywhere. What a Combat map means for a fight is put into a few numbers, e.g. how far apart the two sides are on it and how often each of them has cover.

So a Quick combat is only an estimate, and nothing rests on one. No [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) of a [Campaign](../foundation/core-concepts.md#campaign-and-session) is fought as one, and no tool uses one to compute anything. It is only fought on a simulator of its own, and watched there.

Quick Combat builds on Tactical Combat, [Tactical Strain](tactical-strain.md), and [Tactical AI](tactical-ai.md). They say what a shot, a Blast, a wound, or a fright does to a Combatant, and Quick Combat says how often it comes to that.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Quick combat | A [Combat](combat.md#combat-rounds-and-results) in which nobody stands anywhere: it is worked out from the [Combatants](domain-model.md#combatants) of both sides and a few numbers that stand for a [Combat map](tactical-combat.md#combat-map), one [Combat round](combat.md#combat-rounds-and-results) after another. | Abstract Combat; simple Combat; Detached Combat |

# Why it is kept

Quick Combat is kept for its simulator and its replay, which show a fight in two dimensions, and automated tests keep both working. It is not developed any further. Nothing is computed by Quick combats, because the [Odds of a Mission](odds-of-a-mission.md#glossary) foretell the winner better, and what the odds do not know only a [Tactical combat](tactical-combat.md#combat-map) tells.

# Course of a Quick combat

A Quick combat stands for a [Tactical combat](tactical-combat.md#combat-map), so it starts from the same [Tactical setup seed](tactical-combat.md#play) and comes to the same kind of [result](tactical-combat.md#result-of-a-tactical-combat). Whatever has a Tactical combat fought can have a Quick combat fought in its place. The same start with the same seed always gives the same Quick combat.

In every Combat round one side has its [Phase](combat.md#combat-rounds-and-results) and then the other. Chance decides as the fight begins which side is first, and it stays first to the end. In a Phase each Combatant of the side does one thing at most, one after another, and each takes effect at once. So whoever falls in the first Phase does nothing in the second. Whoever is [Ducking](tactical-combat.md#state-of-a-combatant), [Unnerved](tactical-combat.md#state-of-a-combatant), or no longer [Able to fight](combat.md#condition-and-strength-in-a-fight) does nothing either.

## How the sides meet

At first the sides are far apart, and only a few of each are in the fight, because on a Combat map too nobody meets all their opponents at once. Over the first Combat rounds the sides come closer and the others join in.

## Who can shoot

At any moment of a Tactical combat most Combatants cannot shoot, because a wall hides their opponents or because their own people are in the way. So in a Quick combat a Combatant needs a place to shoot from in each Combat round, and chance decides whether they find one. They find one more often:

- on ground that gives their side more room,
- when more opponents are Able to fight, since one of many is soon in sight,
- when fewer of their own side crowd that room,
- with better Perception and Reflexes, a higher [Average level](attributes.md#glossary), and a handier Weapon.

## What they do

Whoever finds a place shoots at one opponent, and keeps to that one until they fall. Then chance picks another. Those who shoot often draw more fire, because they show themselves, and those of high Stealth draw less. The [Hit chance](combat.md#combat-rounds-and-results) falls with the distance and with the [Firing cone](tactical-combat.md#shots) of the shooter, and cover or Ducking takes away most of what is left.

Whoever carries an [Explosive](tactical-combat.md#blasts) uses it before they shoot, as often as the [Explosive tokens](tactical-ai.md#explosive-tokens) of their side allow. Its [Blast](tactical-combat.md#blasts) may reach others besides the one it was meant for. Whoever has nothing to shoot with, or no round left, has to come up to an opponent to strike, and seldom does.

## What it does to them

What a hit, a Blast, or a [Blow](tactical-combat.md#shots) takes from somebody follows the rules and the values of a Tactical combat. So do [Composure damage](tactical-strain.md#the-nerve), [Morale damage](tactical-strain.md#the-nerve), [Stun](tactical-strain.md#the-body), and wounds, and what each of them keeps somebody from doing. Only who sees a comrade fall is not known, so everybody of the side feels a part of it. Each Combat round also costs everybody some [exhaustion](agents-spec.md#condition-of-a-combatant).

A Quick combat [ends as every Combat does](combat.md#combat-end). Agents who retreat are under fire for some Combat rounds more, as long as the way out takes on that Combat map.

# Numbers for a Combat map

The ground decides much of a Tactical combat. A side that waits in its rooms is hard to get at, while on open ground everybody shoots at everybody. A Quick combat keeps what the ground means on average, in a few numbers for each Combat map on which a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) is fought:

- how far apart the sides are when they shoot,
- how often each side has cover,
- how much room each side has to shoot from,
- how often the Agents shoot first,
- how long a retreat takes.

They hold for sides as large as the one that waits there, so a Quick combat of much larger or smaller sides is a worse estimate. On a Combat map that has no such numbers no Quick combat can be fought. The game refuses content in which the Combat map of a Mission lacks them, or in which a Weapon with which somebody can shoot lacks its own. So whoever adds one of these has to give it numbers, e.g. those of the most similar one.

# Measured from Tactical combats

Nobody could tell by looking at a Combat map how much room it gives to a side. So the numbers were not chosen but measured, those for each Combat map and nearly all of the others.

They hold for the game in which they were measured, and they are not measured anew when the game changes. So the more the game changes, the less a Quick combat resembles a Tactical one. That does no harm, because nothing rests on it. It has always been less decisive than a Tactical combat: a weak team wins too often in it, and a strong team loses too often.

# QuickCombatModel

What holds on every Combat map is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) QuickCombatModel, in `quick_combat_model.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. A property with a value for `agents` and one for `enemies` holds for each side by itself, because the Agents come and the [Enemies](domain-model.md#combatants) wait for them.

| Property | Meaning |
| --- | --- |
| `cover_share` | The share of a Hit chance that cover or Ducking leaves, from 0 to 1. Raise it, and cover protects less. |
| `distance_spread` | How far the distance of one attack may lie below or above that of its Combat round, as a share of it, from 0 to 1. |
| `meeting_distance` | How much closer the sides come while they meet, as a share of the `distance` of the ground. |
| `meeting_rounds` | How many Combat rounds the sides take to meet. |
| `vanguard` | How many of a side are in the fight when it begins. |
| `crowding_exponent` | For `agents` and for `enemies`: how strongly a crowded side gets in its own way. At 0 its size does not count, and at 1 twice as many Combatants have half the odds of a place to shoot from. |
| `opponents_exponent` | For `agents` and for `enemies`: how strongly more opponents make a place to shoot from easier to find, on the same scale. |
| `reflexes_exponent` | How strongly the [Level factor](attributes.md#glossary) of their Reflexes counts for finding a place to shoot from. At 0 it does not count. |
| `boldness` | For `agents` and for `enemies`: what each level of a Combatant's Average level adds to their odds of finding a place to shoot from, as a logarithm. Raise it, and a side of good Combatants gains on one of many. |
| `alertness` | The same for each level of Perception. Each level of Stealth takes as much off the fire that a Combatant draws. |
| `drawn_fire_exponent` | How strongly those who shoot often draw more fire. At 0 everybody draws the same. |
| `pressure` | What the Composure damage of a shot is multiplied by. Raise it, and more Combatants are Ducking. |
| `witness_share` | The share of the Morale damage of a fall, or of the first sight of a terrible [Enemy](domain-model.md#combatants), that everybody of a side takes, from 0 to 1. |
| `explosive_use` | How often whoever carries an Explosive uses it in a Combat round in which their side has an [Explosive token](tactical-ai.md#tactician), from 0 to 1. |
| `blast_neighbours` | For `agents` and for `enemies`: how many others of that side a Blast with a radius of 1 [Tile](tactical-combat.md#combat-map) reaches besides its target on average. A wider Blast reaches more, by its area. |
| `blast_least`, `blast_most` | The least and the largest share of the harm of a Blast that somebody takes whom it reaches, each from 0 to 1. |
| `burns` | How often flames burn somebody on average whom a Blast that leaves flames reaches. |
| `strike_reach` | How often somebody who can only strike comes up to an opponent in a Combat round, from 0 to 1. |
| `blows` | How many Blows they then make. |
| `exhaustion` | The exhaustion that one Combat round costs everybody who is Able to fight. |
| `luck` | How much chance alone may help or hurt a side for a whole fight, as the largest logarithm of a factor on its odds. Raise it, and the weaker side wins more often. |
| `weapons` | For every Weapon with which somebody can shoot, by its identifier: `often`, by which their odds of finding a place to shoot from are multiplied; `fires`, how many [Fires](tactical-combat.md#shots) they make in a Combat round in which they shoot; and `spread`, the [Spread](tactical-combat.md#shots) of such a Fire, in degrees. |

# QuickCombatGround

The numbers for one Combat map are one GDR of Type QuickCombatGround, in `quick_combat_grounds.yaml`, which serves the same purpose.

| Property | Meaning |
| --- | --- |
| `combat_map` | The identifier of the [CombatMap](tactical-combat.md#combatmap) that it stands for. No two QuickCombatGrounds stand for the same one. |
| `people` | For how many Combatants on each side its other numbers hold: a whole number of at least 1. |
| `distance` | How far apart the sides are on average when they shoot, in Tiles. |
| `cover` | For `agents` and for `enemies`: how often somebody of that side has cover, from 0 to 1. |
| `room` | For `agents` and for `enemies`: the odds with which somebody of that side finds a place to shoot from in a Combat round, with `people` on each side. At 1 they find one every other time. |
| `first` | How often the Agents are the first side, from 0 to 1. |
| `retreat_rounds` | For how many Combat rounds Agents who retreat are under fire on average. |
