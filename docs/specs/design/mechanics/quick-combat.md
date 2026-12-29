# Quick Combat

| Metadata | Value |
| --- | --- |
| Spec ID | QCOMBAT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What a Quick combat is for, how it goes without a Combat map, what the Odds of a Mission are, what they foretell, and how they are told, where the numbers of a Quick combat come from, and what the QuickCombatModel and QuickCombatGround GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](tactical-combat.md) follows every Step, every look, and every shot, so a large one takes minutes to work out. Whoever needs many fights cannot wait for that, e.g. the Game designer who wants to see how an Autopilot AI plays whole Campaigns. A Quick combat works the same fight out in milliseconds.

The same Combatants fight in it, with the same Attributes, Weapons, Armor, and Explosives, but nobody stands anywhere. What a Combat map means for a fight is put into a few numbers, e.g. how far apart the two sides are on it and how often each of them has cover.

So a Quick combat is an estimate. Its numbers are measured from Tactical combats, so that both kinds are won about as often and cost about as many Agents. A single one may still end unlike the Tactical combat that it stands for. Many of them together tell how likely a team is to win: the Odds of a Mission.

Quick Combat builds on Tactical Combat, [Tactical Strain](tactical-strain.md), and [Tactical AI](tactical-ai.md). They say what a shot, a Blast, a wound, or a fright does to a Combatant, and Quick Combat says how often it comes to that.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Quick combat | A [Combat](combat.md#combat-rounds-and-results) in which nobody stands anywhere: it is worked out from the [Combatants](domain-model.md#combatants) of both sides and a few numbers that stand for a [Combat map](tactical-combat.md#combat-map), one [Combat round](combat.md#combat-rounds-and-results) after another. | Abstract Combat; simple Combat; Detached Combat |
| Odds of a Mission | How likely a team of [Agents](domain-model.md#agency-and-agents) is to win at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions): the share of [200 Quick combats](#odds-of-a-mission) between this team and the [Enemies](domain-model.md#combatants) there that it wins. | Win chance; win probability; success chance |
| Actual win rate | How often a team really wins at a Mission site: the share of its [Tactical combats](tactical-combat.md#combat-map) there that are [Won](combat.md#combat-rounds-and-results). Of several teams together it is that share of all their Tactical combats. The [Combat rating](combat.md#condition-and-strength-in-a-fight) and the Odds of a Mission foretell it. | Real win rate; true win rate |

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

They hold for sides as large as the one that waits there, so a Quick combat of much larger or smaller sides is a worse estimate. On a Combat map that has no such numbers no Quick combat can be fought.

# Measured from Tactical combats

Nobody could tell by looking at a Combat map how much room it gives to a side. So the numbers are not chosen but measured, those for each Combat map and nearly all of the others. They hold for the game in which they were measured. Whoever changes the Tactical AI, a Weapon, an Explosive, or a Combat map much has to measure them anew.

**Informative rationale:** In the Implementation, `npm run match-ups:fight -- --course` fights Tactical combats of teams that a player might send, at every kind of Mission site, and writes down what happened in each Combat round. `npm run quick:fit` finds the numbers from that and writes them as content. `npm run quick:compare` fights each of those Combats again, many times as a Quick combat, and tells where the two kinds differ.

# Odds of a Mission

A [Combat rating](combat.md#combat-rating) says how strong a team is in general. It knows neither the Combat map nor who waits there, so it cannot say whether the team will win here. E.g., a team that is at its best from close up counts for much, and yet on an open field it may be shot down before it gets close. The Odds of a Mission answer that question. The Mission is fought many times as a Quick combat, each time with other luck, and the wins are counted.

- **Always 200 Quick combats:** they take a fraction of a second. So the odds follow every change to a team, and nobody has to ask for them. None are fought in advance, because hardly any team would find a close match among them, and each change to a Weapon or to a rule would make them out of date.
- **The same luck before and after a change:** the 200 Quick combats always have the same seeds. So when the odds change, that comes from what was changed, and hardly from chance.
- **The same for everybody:** whoever asks for the odds of a team at a Mission site gets the same number, e.g. the player and the Game designer.

## How exact they are

The Odds of a Mission are an estimate, for two reasons. The first is that a Quick combat is not a Tactical combat. Of 100 Quick combats a team may win up to 5 more or 5 fewer than of 100 Tactical combats at the same Mission site. The second is that only 200 of them are counted, so chance moves the share as well.

Both together, odds of 90% may be off by about 9 of 100, and odds of 50% by about 11. In 5 of 100 cases they may be off by more. That is exact enough to choose a team by. More Quick combats would not help much, because the first reason would stay.

## How they are told

A bare number looks exact, and people easily take 80% for certain. So the odds are told by a label first and the number beside it, e.g. "Good, about 87%". The range in which the real odds most likely lie is told to whoever asks for more, e.g. "Roughly 78 to 96%, estimated from 200 Quick combats".

| Odds        | Label              |
| ----------- | ------------------ |
| 95% to 100% | Excellent          |
| 90% to 94%  | Very good          |
| 85% to 89%  | Good               |
| 80% to 84%  | Somewhat risky     |
| 70% to 79%  | Risky              |
| 60% to 69%  | Very risky         |
| 50% to 59%  | Reckless           |
| 40% to 49%  | Very reckless      |
| 30% to 39%  | Extremely reckless |
| 20% to 29%  | Desperate          |
| 10% to 19%  | Very desperate     |
| 1% to 9%    | Almost hopeless    |
| 0%          | Hopeless           |

The labels are strict, because a [Campaign](../foundation/core-concepts.md#campaign-and-session) is made of many Missions. A team that wins four of five times sounds safe, but whoever always sends such teams loses every fifth Mission.

# QuickCombatModel

What holds on every Combat map is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) QuickCombatModel, in `quick_combat_model.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. The program that measures its values writes the whole file. A property with a value for `agents` and one for `enemies` holds for each side by itself, because the Agents come and the Enemies wait for them.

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

The numbers for one Combat map are one GDR of Type QuickCombatGround, in `quick_combat_grounds.yaml`, which serves the same purpose and is written by the same program.

| Property | Meaning |
| --- | --- |
| `combat_map` | The identifier of the [CombatMap](tactical-combat.md#combatmap) that it stands for. No two QuickCombatGrounds stand for the same one. |
| `people` | For how many Combatants on each side its other numbers hold: a whole number of at least 1. |
| `distance` | How far apart the sides are on average when they shoot, in Tiles. |
| `cover` | For `agents` and for `enemies`: how often somebody of that side has cover, from 0 to 1. |
| `room` | For `agents` and for `enemies`: the odds with which somebody of that side finds a place to shoot from in a Combat round, with `people` on each side. At 1 they find one every other time. |
| `first` | How often the Agents are the first side, from 0 to 1. |
| `retreat_rounds` | For how many Combat rounds Agents who retreat are under fire on average. |

# TODOs

- TODO (later): Quick combats that a clearly stronger team wins as often as it wins [Tactical combats](#measured-from-tactical-combats).
