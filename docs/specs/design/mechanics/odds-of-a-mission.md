# Odds of a Mission

| Metadata | Value |
| --- | --- |
| Spec ID | ODDS |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What the Odds of a Mission are, how the Odds model works them out, how it learns from Tactical combats and is tested by others, how exact the odds have to be, how they are told, and what the OddsModel GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A Combat rating says how strong a team is in general. Whether the team will win at one Mission site is another question, and the Odds of a Mission answer it. Of a hundred teams with odds of 80%, about eighty win.

Nobody can try out every team beforehand. There are far too many of them, and a single Tactical combat takes too long. So the game estimates the odds. Thousands of Tactical combats were fought in advance, each by another team that a player might have. From how they ended the Odds model has learned how much each thing counts that an Agent is, wears, or carries. With it the game tells the odds of any team at once, also of one that has never fought.

The player reads the odds while they choose a team. An Autopilot AI chooses its teams by the same odds.

Odds of a Mission builds on [Combat](combat.md) and [Tactical Combat](tactical-combat.md).

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Odds of a Mission | How likely a team of Agents is to win at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), [as the Odds model works it out](#how-the-odds-model-works). | Win chance; win probability; success chance |
| Odds model | What the game works the Odds of a Mission out by: a short formula and its numbers, which were [found in Tactical combats](#how-the-odds-model-learns). | Win model; prediction model |
| Odds strength | For how many Standard Agents an [Agent](domain-model.md#agency-and-agents) counts [in the Odds model](#how-strong-the-team-is). That of a team is the sum over its Agents. | Team strength |
| Odds sample | Many [Tactical combats](tactical-combat.md#combat-map), [each fought by another team](#which-teams-fight), from which the Odds model learns and by which it is tested. | Training set; test set |
| Actual win rate | How often a team really wins at a Mission site: the share of its Tactical combats there that are Won. Of several teams together it is that share of all their Tactical combats. The [Combat rating](combat.md#condition-and-strength-in-a-fight) and the Odds of a Mission foretell it. | Real win rate; true win rate |

# How the Odds model works

The Odds model compares two numbers: how strong the team is, and how strong a team has to be at this kind of Mission site.

## How strong the team is

Everybody in the team has an Odds strength. That of a [Standard Agent](combat.md#condition-and-strength-in-a-fight) is 1. Each thing that the model reads of an Agent makes them so many times as strong, by a number of its own:

| What is read | How it counts |
| --- | --- |
| The [Average level](attributes.md#glossary) | Each level more counts for the same number of times. |
| Health and armor | They are taken together, because an Agent falls only when both are used up. Twice as much of them counts for so many times. |
| The Weapon | Each Weapon has its number. |
| Explosives | The first one of a kind has its number, and each further one another. |
| Exhaustion | It counts for nothing up to a point. Beyond that, the more exhausted an Agent is, the weaker they are. |

These numbers are the same for every Agent, whoever else is in the team. So the order in which the Agents are named plays no part, a team may have any size, and one more Agent never makes the odds worse. With numbers of its own for each place in a team, the model would also need far more fights to learn from.

## How strong it has to be

For each kind of Mission site the model knows how much Odds strength a team needs to win there every second time. This one number stands for all that is special about the place: the [Combat map](tactical-combat.md#combat-map), how many Enemies wait there, how good they are, and how they fight.

A second number says how fast the odds rise when a team is stronger than that. Where many fight on both sides, luck evens out, so a team that is a little stronger wins much more often. Where only a few fight, a single lucky shot may decide.

## What it leaves out

The Odds model is short, so that a few thousand Tactical combats are enough to learn from. It leaves out on purpose:

- **The Combat rating:** it is kept simple, so that the player can read it, and may be wrong at a single Mission site. The model reads the same Agents by itself and weighs everything anew. So an error of the Combat rating never becomes an error of the odds.
- **What suits which place:** a Weapon counts the same at every Mission site, although some are at their best on wide ground and others inside a house.
- **Single Attributes:** all twelve count alike, because an Agent of a [Campaign](../foundation/core-concepts.md#campaign-and-session) gets better in all of them together.

# How the Odds model learns

Nobody chooses the numbers of the Odds model. They are found in the Tactical combats of an Odds sample: the model gets the numbers with which it would most likely have come to what really became of all these fights. Statistics calls this logistic regression.

## Which teams fight

A hundred Tactical combats of one team tell much about this team and nothing about any other. So in an Odds sample nearly every Tactical combat is fought by another team. The teams are such as a player could have:

- **From several moments of a Campaign:** for each of them it is estimated how good the Agents are by then and what the player can buy. Some teams are better than any player can have today, because the values of the game may change.
- **Put together in several ways:** e.g. Agents who are all alike, two very good ones among many weak ones, or a crowd with cheap Weapons. Some are drawn at random, so that the model also meets what nobody has thought of.
- **At every kind of Mission site:** all of them take turns.
- **Large enough that the fight is in doubt:** a team that always wins teaches nothing. So each gets as many Agents as it needs for odds that were drawn before, from hardly any to nearly certain.

## Fights to learn from and fights to test by

Whether the odds are right shows only in fights from which the model has not learned. So a part of each Odds sample is set aside for the test, by the order in which the fights are drawn and not by how they end. Its teams are drawn like all the others.

## When it has to learn anew

The numbers hold for the game in which the Tactical combats were fought. Whoever changes a Weapon, an [Enemy](domain-model.md#combatants), a Combat map, or the Tactical AI much has to have the model learn anew. For a new Weapon or a new kind of Mission site it has no number at all before that, and the game takes no such content.

**Informative rationale:** In the Implementation, `npm run odds:fight` draws the teams of an Odds sample and has them fight. `npm run odds:fit` finds the numbers in these fights and writes them as content. `npm run odds:compare` tells how exact the odds are in the fights that were set aside, and whether the game has changed since.

# How exact the odds are

A single [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) proves nothing about the odds. A team with odds of 80% loses every fifth time, and the odds were still right. So they are judged by many teams with about the same odds. The odds have to lie within 5 points of the Actual win rate of these teams, e.g. of the teams with odds of 80%, from 75 to 85 of a hundred win.

So two things are uncertain, and the player should not take one for the other. Odds of 80% say how risky the Mission is, however well the game knows it. The 5 points say how well it knows it. A better Odds model makes the second smaller, and the Mission stays as risky as it is.

# How the odds are told

A bare number looks exact, and people easily take 80% for certain. So the odds are told by a label first and the number beside it, e.g. "Good, about 85%". The number is rounded to 5 points, because the odds are not known more exactly. Nothing is told as certain either: the best odds are "over 95%" and the worst "under 5%". Whoever wants to know more is told that the number is an estimate, and how far off it usually is.

| Odds as they are told | Label              |
| --------------------- | ------------------ |
| 95% and over 95%      | Excellent          |
| 90%                   | Very good          |
| 85%                   | Good               |
| 80%                   | Somewhat risky     |
| 70% and 75%           | Risky              |
| 60% and 65%           | Very risky         |
| 50% and 55%           | Reckless           |
| 40% and 45%           | Very reckless      |
| 30% and 35%           | Extremely reckless |
| 20% and 25%           | Desperate          |
| 10% and 15%           | Very desperate     |
| 5%                    | Almost hopeless    |
| Under 5%              | Hopeless           |

The labels are strict, because a [Campaign](../foundation/core-concepts.md#campaign-and-session) is made of many Missions. A team that wins four of five times sounds safe, but whoever always sends such teams loses every fifth Mission.

# OddsModel

The numbers of the Odds model are one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) OddsModel, in `odds_model.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. The program that finds them writes the whole file.

| Property | Meaning |
| --- | --- |
| `learned_from` | The name of the Odds sample in which the numbers were found. So whoever changes the game can have some of its fights fought again, to learn whether the numbers still hold. |
| `base_level`, `base_health` | The level in every [Attribute](attributes.md#glossary), and the [Health](attributes.md#glossary) and armor together, of the Standard Agent when the numbers were found. |
| `level` | How many times as strong each level above `base_level` makes an Agent: at least 1. |
| `health` | How many times as strong twice as much Health and armor makes an Agent: at least 1. |
| `exhaustion` | How many times as strong an Agent still is after each 10 points of [exhaustion](agents-spec.md#condition-of-a-combatant) beyond `exhaustion_free_points`: above 0 and at most 1. |
| `exhaustion_free_points` | The exhaustion up to which an Agent is as strong as a rested one. |
| `weapons` | For every Weapon that an Agent can have in a Campaign, by its identifier: how many times as strong it makes them as the Weapon of the Standard Agent does. |
| `explosives` | For every [Explosive](tactical-combat.md#blasts) that an Agent can have in a Campaign, by its identifier: how many times as strong the `first` one of the kind makes them, and each `further` one; both at least 1. |
| `mission_sites` | For every MissionSiteArchetype, by its identifier: `even`, the Odds strength of a team that wins there every second time, and `slope`, how fast the odds rise with more Odds strength. Raise `even`, and Missions there are harder. Raise `slope`, and luck decides less. |
