# Odds of a Mission

| Metadata | Value |
| --- | --- |
| Spec ID | ODDS |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What the Odds of a Mission are, how the Odds model works them out, how it learns from Tactical combats and is tested by others, how exact the odds have to be, how they are told, how the game draws what a fight leaves behind that nobody fights, and what the OddsModel and AftermathModel GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A Combat rating says how strong a team is in general. Whether the team will win at one Mission site is another question, and the Odds of a Mission answer it. Of a hundred teams with odds of 80%, about eighty win.

Nobody can try out every team beforehand. There are far too many of them, and a single Tactical combat takes too long. So the game estimates the odds. Thousands of Tactical combats were fought in advance, each by another team that a player might have. From how they ended the Odds model has learned how much each thing counts that an Agent is, wears, or carries. With it the game tells the odds of any team at once, also of one that has never fought.

The player reads the odds while they choose a team. An Autopilot AI chooses its teams by the same odds. And where nobody fights a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), the odds decide it. What such a fight would have cost both sides, the game has learned from the same Tactical combats.

Odds of a Mission builds on [Combat](combat.md) and [Tactical Combat](tactical-combat.md).

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Odds of a Mission | How likely a team of Agents is to win at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), [as the Odds model works it out](#how-the-odds-model-works). | Win chance; win probability; success chance |
| Odds model | What the game works the Odds of a Mission out by: a [short formula](../../../derived/formulas.md#odds-of-a-mission) and its numbers, which were [found in Tactical combats](#how-the-odds-model-learns). | Win model; prediction model |
| Odds strength | For how many Standard Agents an [Agent](domain-model.md#agency-and-agents) counts [in the Odds model](#how-strong-the-team-is). That of a team is the sum over its Agents. | Team strength |
| Aftermath | What a fight [leaves behind](#aftermath): who of both sides is dead, [Incapacitated](combat.md#condition-and-strength-in-a-fight), or hurt, how [exhausted](agents-spec.md#condition-of-a-combatant) they are, and which rounds and [Explosives](tactical-combat.md#blasts) they have used. | Casualties or losses, naming all of it; toll |
| Aftermath model | What the game draws the Aftermath of a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) by that nobody fights: [a few formulas](../../../derived/formulas.md#settling-a-mission-quickly) and their numbers, which were [found in the same Tactical combats](#how-the-aftermath-model-learns) as those of the Odds model. | Loss model; casualty model |
| Modeled odds | The [Combat mode](tactical-combat.md#play) in which nobody fights: one draw against the Odds of a Mission decides whether it is Won, and the Aftermath model draws what becomes of everybody. | Settled quickly, naming the Combat mode |
| Modeled aftermath | An Aftermath that the Aftermath model [has drawn](#what-decides-how-somebody-comes-out), because nobody fought. A Mission with Modeled odds always has one. |  |
| Odds sample | Many different [Combat setups](tactical-combat.md#play), [each with another team](#which-teams-fight) and each fought once as a [Tactical combat](tactical-combat.md#combat-map), from which the Odds model and the Aftermath model learn and by which both are tested. | Training set; test set |
| Actual win rate | How often a team really wins at a Mission site: the share of its Tactical combats there that are Won. Of several teams together it is that share of all their Tactical combats. The Odds of a Mission foretell it. | Real win rate; true win rate |

# How the Odds model works

The Odds model compares two numbers: how strong the team is, and how strong a team has to be at this kind of Mission site.

## How strong the team is

Everybody in the team has an Odds strength. That of a [Standard Agent](combat.md#condition-and-strength-in-a-fight) is 1. What an Agent is, wears, and shoots with makes them so many times as strong, each by a number of its own, and their Explosives add to that:

| What is read | How it counts |
| --- | --- |
| The [Average level](attributes.md#glossary) | Twice as high a level counts for so many times. So each further level counts for less than the one before it. |
| Health and armor | They are taken together, because an Agent falls only when both are used up. Twice as much of them counts for so many times. |
| The Weapon | Each Weapon has its number. |
| Exhaustion | It counts for nothing up to a point. Beyond that, the more exhausted an Agent is, the weaker they are. |
| Explosives | The first one of a kind adds so much strength, and each further one another amount. It is the same for every Agent, because a grenade goes off in the same way whoever throws it. |

These numbers are the same for every Agent, whoever else is in the team. So the order in which the Agents are named plays no part, a team may have any size, and one more Agent never makes the odds worse. With numbers of its own for each place in a team, the model would also need far more fights to learn from.

**Formulas:** [Odds strength of the team](../../../derived/formulas.md#odds-of-a-mission--s-the-odds-strength-of-your-team), [Odds strength of an Agent](../../../derived/formulas.md#odds-of-a-mission--odds-strength-of-an-agent), [their level](../../../derived/formulas.md#odds-of-a-mission--l-for-their-attributes), [Health and armor](../../../derived/formulas.md#odds-of-a-mission--h-for-their-health-and-armor), [Weapon](../../../derived/formulas.md#odds-of-a-mission--w-for-their-weapon), [exhaustion](../../../derived/formulas.md#odds-of-a-mission--t-for-their-exhaustion), and [Explosives](../../../derived/formulas.md#odds-of-a-mission--e-for-their-explosives).

## How strong it has to be

For each kind of Mission site the model knows how much Odds strength a team needs to win there every second time. This one number stands for all that is special about the place: the [Combat map](tactical-combat.md#combat-map), how many [Enemies](domain-model.md#combatants) wait there, how good they are, and how they fight. One number is enough for that, because the same Enemies wait at every Mission site of a kind.

A second number says how fast the odds rise when a team is stronger than that. Where many fight on both sides, luck evens out, so a team that is a little stronger wins much more often. Where only a few fight, a single lucky shot may decide.

**Formula:** [odds to win](../../../derived/formulas.md#odds-of-a-mission--odds-to-win).

## What it leaves out

The Odds model is short, so that a few thousand Tactical combats are enough to learn from. It leaves out on purpose:

- **The [Combat rating](combat.md#condition-and-strength-in-a-fight):** it is kept simple, so that the player can read it, and may be wrong at a single Mission site. The model reads the same Agents by itself and weighs everything anew. So an error of the Combat rating does not become an error of the odds, wherever enough fights tell better. And whoever changes a Combat rating does not change the odds with it.
- **What suits which place:** a Weapon counts the same at every Mission site, although some are at their best on wide ground and others inside a house. So does each further Agent, although in narrow rooms only a few can shoot at once.
- **Single Attributes:** all twelve count alike, because an Agent of a [Campaign](../foundation/core-concepts.md#campaign-and-session) gets better in all of them together.
- **How the team is made up:** neither the number of its Agents, beside how strong they are, nor how much of that strength its best two hold made the odds any better. The same goes for whether the Armor suits the Weapons of the Enemies.

Something new belongs in the model only when it foretells the winner better in fights from which the model has not learned. The model does not notice by itself that two things matter only together, e.g. a Weapon for long distances and open ground. So each such pair has to be tried on its own.

# How the Odds model learns

Nobody chooses the numbers of the Odds model. They are found in the Tactical combats of an Odds sample: the model gets the numbers with which it would most likely have come to what really became of all these fights. Statistics calls this logistic regression. A neural network could find more by itself, but it would need far more fights, and nobody could tell why it is wrong where it is.

It begins with a guess of each number, e.g. for a Weapon with what its Combat rating says, and the fights move it the farther the more they tell. So a number that hardly any fight tells of stays careful. E.g., nobody goes into a fight with the [Fallback Weapon](combat.md#combat-rounds-and-results) on purpose, but whoever has no rounds left needs a number for it.

## Which teams fight

A hundred Tactical combats of one team tell much about this team and nothing about any other. So in an Odds sample nearly every Tactical combat is fought by another team. The teams are such as a player could have:

- **From several moments of a Campaign:** for [each of them](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/simulators/match-ups/moments.ts) it is assumed how good the Agents are by then and what the player can buy. Some teams are better than any player can have today, because the values of the game may change.
- **Put together in several ways:** e.g. Agents who are all alike, two very good ones among many weak ones, or a crowd with cheap Weapons. Some are drawn at random, so that the model also meets what nobody has thought of.
- **At every kind of Mission site:** all of them take turns. Most of the teams there come from the moment at which a player first meets such a Mission site, because much later ones would win nearly every time.
- **Large enough that the fight is in doubt:** a team that always wins teaches nothing. So each gets as many Agents as it needs for odds that were drawn before, from hardly any to nearly certain. How many these are is told by the Odds model as it is until then. That it may be wrong does no harm, because only the fights themselves are learned from.

## Fights to learn from and fights to test by

Whether the odds are right shows only in fights from which the model has not learned. So a part of each Odds sample is set aside for the test, by the order in which the fights are drawn and not by how they end. Its teams are drawn like all the others.

## When it has to learn anew

The numbers hold for the game in which the Tactical combats were fought. Whoever changes a Weapon, an [Enemy](domain-model.md#combatants), a Combat map, or the Tactical AI much has to have the model learn anew. For a new Weapon or a new kind of Mission site it has no number at all before that, and the game takes no such content.

The same holds for another value that is only tried out, e.g. how far a Weapon shoots. The odds know nothing of it, so by them it would make no difference. What it is worth shows only in Tactical combats.

**Informative rationale:** In the Implementation, `npm run odds:fight` draws the teams of an Odds sample and has them fight. `npm run odds:fit` finds the numbers in these fights and writes them as content. `npm run odds:compare` tells how exact the odds are in the fights that were set aside, and whether the game has changed since.

# How exact the odds are

A single [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) proves nothing about the odds. A team with odds of 80% loses every fifth time, and the odds were still right. So they are judged by many teams with about the same odds. The odds have to lie within 5 points of the Actual win rate of these teams, e.g. of the teams with odds of 80%, from 75 to 85 of a hundred win.

So two things are uncertain, and the player should not take one for the other. Odds of 80% say how risky the Mission is, however well the game knows it. The 5 points say how well it knows it. A better Odds model makes the second smaller, and the Mission stays as risky as it is.

# How the odds are told

A bare number looks exact, and people easily take 80% for certain. So the odds are told by a label first and the number beside it, e.g. "Good, about 85%". The number is rounded to 5 points, because the odds are not known more exactly. Whatever reckons with the odds takes them unrounded, e.g. an Autopilot AI, or the draw that decides a Mission that nobody fights. Nothing is told as certain either: the best odds are "over 95%" and the worst "under 5%". Whoever wants to know more is told that the number is an estimate, and how far off it usually is. The game may promise that only after a test has shown it. When a later test shows something worse, the promise has to go until the odds are right again.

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

# Aftermath

The odds tell who wins, but a fight leaves more behind than a winner. So where a Mission is decided without a fight, the game also draws its Aftermath. That has to be such as a Tactical combat of the same two sides leaves behind. If it were milder, nobody would have a Mission fought any more. If it were harsher, nobody would decide one without a fight.

## What decides how somebody comes out

First the game draws how the fight ends. The odds say how likely it is Won. A team that has not won has Retreated or is Wiped, and Wiped is the likelier the fewer Agents it has, because then only a few have to fall for it. Where somebody has settled beforehand whether the Mission is Won, only the rest is drawn.

Then everybody of both sides has a fate of their own: they are unhurt, hurt, Incapacitated, or dead. How likely each of these is depends on four things:

- **How the fight ended:** a team that has won has lost fewer Agents than one that has Retreated.
- **How strong the team is** beside the Odds strength that wins there every second time: a strong team wins with few losses, and a weak one that wins has paid for it.
- **How many Agents the team has:** a large team can win although many of its Agents have fallen, and a team of two cannot. So where a small team has won, hardly anybody of it is dead.
- **How much [Health](attributes.md#glossary) and armor somebody has** beside the others of their side: whoever has more falls less often.

The game also draws how much Health the hurt have left, how exhausted everybody is, which rounds and Explosives they have used, and who has harmed whom. Each of these has the average that it had in the Tactical combats.

**Formulas:** [chance to be Wiped](../../../derived/formulas.md#settling-a-mission-quickly--chance-that-a-lost-mission-is-wiped), [chance to be dead, Incapacitated, or hurt](../../../derived/formulas.md#settling-a-mission-quickly--chance-of-a-combatant-to-be-dead-to-be-out-of-the-fight-or-to-be-hurt), [Health left](../../../derived/formulas.md#settling-a-mission-quickly--health-left-of-whoever-is-hurt), [exhaustion from the fight](../../../derived/formulas.md#settling-a-mission-quickly--exhaustion-from-the-fight), [rounds used](../../../derived/formulas.md#settling-a-mission-quickly--rounds-that-an-agent-uses), and [Explosives used](../../../derived/formulas.md#settling-a-mission-quickly--chance-of-each-explosive-to-be-used).

## Harsh fights and mild ones

In a Tactical combat the losses come together. Once a few Agents have fallen, each of the others faces more Enemies, and a single grenade may hit five of them. So of two fights that are Won, one costs nobody and the other half of the team.

If chance decided about everybody by themselves, a large team would lose nearly the same share of its Agents every time. So the game first draws for each side how harsh the fight was for it, and this one draw counts for everybody of the side. So the losses are spread as widely as in the Tactical combats, and not only right on average.

**Formula:** [how harsh a fight was](../../../derived/formulas.md#settling-a-mission-quickly--r-for-how-harsh-the-fight-was).

## Everybody has their own luck

All chance comes from the seed, so the same teams with the same seed always leave the same behind. Everybody has draws of their own, and as many of them whatever becomes of anybody. So of two teams that differ only in one better Agent, the better one never fares worse with the same seed.

## How the Aftermath model learns

The numbers of the Aftermath model are found as those of the Odds model are, in the same Tactical combats. They are tested by the fights that were set aside, too. The Aftermath is right when as many are dead, Incapacitated, and hurt in it as in the Tactical combats, for all teams together, and also for the small and the large ones and for the weak and the strong ones by themselves.

Small errors add up over the many Missions of a Campaign. So whole Campaigns are compared, too: those in which nobody fights a Mission have to go like those in which every Mission is fought, e.g. with about as much Panic.

Whenever the Odds model [has to learn anew](#when-it-has-to-learn-anew), so does the Aftermath model.

# OddsModel

The numbers of the Odds model are one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) OddsModel, in `odds_model.yaml`, which serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. The program that finds them writes the whole file.

| Property | Meaning |
| --- | --- |
| `learned_from` | The name of the Odds sample in which the numbers were found. So whoever changes the game can have some of its fights fought again, to learn whether the numbers still hold. |
| `base_level`, `base_health` | The level in every [Attribute](attributes.md#glossary), and the [Health](attributes.md#glossary) and armor together, of the Standard Agent when the numbers were found. |
| `level` | How many times as strong twice as high a level in every Attribute makes an Agent: at least 1. |
| `health` | How many times as strong twice as much Health and armor makes an Agent: at least 1. |
| `exhaustion` | How many times as strong an Agent still is after each 10 points of [exhaustion](agents-spec.md#condition-of-a-combatant) beyond `exhaustion_free_points`: above 0 and at most 1. |
| `exhaustion_free_points` | The exhaustion up to which an Agent is as strong as a rested one. |
| `weapons` | For every Weapon that an Agent can have in a Campaign, by its identifier: how many times as strong it makes them as the Weapon of the Standard Agent does. None may count for less than the [Fallback Weapon](combat.md#ammo). |
| `explosives` | For every [Explosive](tactical-combat.md#blasts) that an Agent can have in a Campaign, by its identifier: how much Odds strength the `first` one of the kind adds, and each `further` one; both at least 0. |
| `mission_sites` | For every MissionSiteArchetype, by its identifier: `even`, the Odds strength of a team that wins there every second time, and `slope`, how fast the odds rise with more Odds strength. Raise `even`, and Missions there are harder. Raise `slope`, and luck decides less. |

# AftermathModel

The numbers of the Aftermath model are one GDR of Type AftermathModel, in `aftermath_model.yaml`, which serves the same purpose and is written by the same program.

| Property | Meaning |
| --- | --- |
| `learned_from` | As for the OddsModel, whose Odds sample it shares. |
| `wiped` | Which part of the fights that are not Won ends Wiped for a very large team, from 0 to 1. For a small team it is more. |
| `agents_won`, `agents_retreated`, `agents_wiped` | How the Agents fare in a fight that ends so, by [the properties below](#how-a-side-fares). |
| `enemies_won`, `enemies_retreated`, `enemies_wiped` | The same for the Enemies, named by how the fight ends for the Agents. |
| `health_left` | Which part of the Health that they could lose without being Incapacitated somebody has left on average who is only hurt, from 0 to 1. |
| `exhaustion` | How much [exhaustion](agents-spec.md#condition-of-a-combatant) a fight brings. `mission_sites` says it for every MissionSiteArchetype, by its identifier, of a team that wins there every second time and has won. The others say how many times as much it is: `strength` for twice the Odds strength, `lost` for a fight that is not Won, and `out` for whoever is Incapacitated. Raise `spread`, and the fights differ more in it. |
| `rounds` | How many rounds somebody shoots. `weapons` says it for every Weapon with rounds that an Agent can have in a Campaign, by its identifier, of a very large team that has won. The others say how many times as many it is: `alone` for a single Agent, and `lost` for a fight that is not Won. |
| `explosives` | How many Explosives are used: `agents`, for how many a single Agent has a use, while more Agents have a use for more; and `enemies`, which part of theirs the Enemies use, from 0 to 1. |

## How a side fares

Each of the six ways in which a side can come out of a fight has the same properties. The first three hold for a very large team that wins every second time at the Mission site. The others say by how much their odds change for other teams, and for some of their people.

| Property | Meaning |
| --- | --- |
| `hurt`, `out`, `dead` | How likely somebody is to be at least hurt, to be Incapacitated or dead, and to be dead, each from 0 to 1. A side that is beaten has only `dead`, because nobody of it is [able to fight](combat.md#condition-and-strength-in-a-fight) any more. |
| `strength` | How many times as great the odds of all three are for a team of twice the Odds strength. |
| `alone` | How many times as great they are for a single Agent. A team of a few lies in between. |
| `alone_hurt` | The same for being at least hurt, because a small team often wins with wounds but without losses. A side that is beaten has no such number. |
| `toughness` | How many times as great the odds are for somebody with twice as much Health and armor as the others of their side. |
| `harshness` | How much some fights are harsher than others, at least 0. At 0 chance decides about everybody by themselves. |

# TODOs

- TODO (decide): BD, how the game draws [who has harmed whom](#what-decides-how-somebody-comes-out) where nobody fights. Today whoever has the higher [Combat rating](combat.md#combat-rating) is the likelier to be drawn, and the Game designer wants the Combat rating out of it. Either everybody of the other side is equally likely, or whoever has the [Weapon](combat.md#weapon) that does more damage is the likelier. It changes only who is named, and nobody's fate. The agent recommends that everybody is equally likely.
