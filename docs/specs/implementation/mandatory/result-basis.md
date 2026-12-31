# Result Basis

| Metadata | Value |
| --- | --- |
| Spec ID | RBASIS |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | Which Campaign modes and which Combat modes there are when something is measured or estimated, which step of a Balance pass uses which of them and what for, and how every result says which ones it rests on. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A number about the game means little until it is known how it came about. That 70% of the Missions are Won can be what came of fights, what the odds made of them, what somebody assumed beforehand, or an average in a calculation. All four look the same in a chart.

So every result has a Result basis: five short answers that say who played, in which Combat mode the Missions were decided, and with which values. There are only a few such answers, and each has one name. Whoever knows the names sees at a glance how much a chart is worth, and whether two charts may be compared.

This document is the place to look the names up. It says first which Campaign modes there are, and then what each Combat mode leaves out. At the end it shows which step of a Balance pass uses which of them, and what for.

# Glossary

| Term | Definition |
| --- | --- |
| Result basis | How a result about the game came about, in the [five answers](#five-answers) that every chart and every report gives. |
| Campaign mode | [Who or what takes a Campaign](#campaign-modes) from [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) to Turn when a result about the game is made: an [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary), or a Player. |
| Usual losses | What a [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) costs its Agents on average, [counted in Tactical combats](#the-usual-losses): how many of a hundred are dead, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), or hurt after a Won one, and how many after a Lost one, how exhausted they are, and what they have used up. |
| Averages | The [Combat mode](../../design/mechanics/tactical-combat.md#play) of the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary), in which there is no single Mission: the usual part of all Missions [counts as Won](#averages). |

# Five answers

Two results can be compared when they agree in all of these answers but one, because then only that one can be the reason why they differ.

| Question | Possible answers |
| --- | --- |
| **[Campaign mode](#campaign-modes):** who or what played the [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session)? | An Autopilot run, the Campaign estimator, a Player, or none, where only single Combats were fought or something was computed |
| **[Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access):** which one, and by what does it choose its Missions? | The Basic Autopilot AI is the only one so far. It has changed more than once, so the answer names what matters of it. |
| **[Combat mode](#combat-modes):** what decided the Missions or the Combats? | [Tactical – Simultaneous](#tactical), [Tactical – Turn-based](#tactical), [Modeled odds](#modeled-odds), [Assumed odds](#assumed-odds), [Averages](#averages), or none, where there was no Mission and no Combat |
| **[Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight):** by which formula? | That of the [Baseline](../../design/foundation/variants.md#glossary) or that of a [Variant](../../design/foundation/variants.md#glossary), or none, where it plays no part |
| **Values:** which game was it? | The Baseline or a Variant, with the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) that played it |

# Campaign modes

Only the first Campaign mode and the last one play a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). The second one works out how it would go.

| Campaign mode | What happens | What it cannot tell |
| --- | --- | --- |
| Autopilot run | An Autopilot AI plays a whole [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) by the real rules, [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) after Turn. Only the Combat mode can differ. | How a person would play |
| Campaign estimator | Nobody plays. A calculation goes from Turn to Turn, and in each of them happens what happens on average. | What chance does, and anything about a fight |
| Player | A person plays, and decides for each [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) whether to play it, to auto-resolve it, or to settle it quickly. | What usually happens, because it is one Campaign |

# Combat modes

The Combat modes differ in how much they leave out. The first two play out everything. Each one below them leaves out more, takes less time, and tells less. The table says what is still there in each of them:

<!-- visual: matrix strong="Yes*" quiet="No*" -->

| Combat mode | The fight itself | How strong the team is | Each Agent | Each Mission | Each Turn |
| --- | --- | --- | --- | --- | --- |
| [Tactical – Simultaneous](#tactical) and [Tactical – Turn-based](#tactical) | Yes, shot by shot | Yes | Yes | Yes | Yes |
| [Modeled odds](#modeled-odds) | No, only how it ends | Yes, it makes the odds | Yes, whoever has more [Health](../../design/mechanics/attributes.md#glossary) and armor falls less often | Yes | Yes |
| [Assumed odds](#assumed-odds) | No, only how it ends | No, every team has the same odds, which somebody has assumed | In part: each has a fate, but with the same chances for all | Yes | Yes |
| [Averages](#averages) | No | In part: only whether they go | No, only how many there are and how good they are on average | No, only how many are Won | Yes, as it goes on average |

The last three are easily confused, because each of them has a percentage. With [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary) it belongs to one team at one [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), with [Assumed odds](../../design/foundation/variants.md#glossary) somebody has set it for a whole [Launch](../../design/ui/screens/autopilot-simulator.md#glossary), and with Averages it is what was usual in Campaigns that were played. In all three it holds only for the Missions to which a team goes. A Mission site to which nobody goes Expires, and is not among the Missions of which 70% are Won.

## Tactical

Nothing is left out. Everybody fights on the [Combat map](../../design/mechanics/tactical-combat.md#combat-map), [Step](../../design/mechanics/tactical-combat.md#position-and-sight) by Step and shot by shot. In Tactical – [Simultaneous](../../design/mechanics/tactical-combat.md#play) both sides act at the same time, and in Tactical – [Turn-based](../../design/mechanics/tactical-combat.md#play) one after the other.

- **Won or Lost:** as the fight ends.
- **The Agents:** whatever happens to them in the fight.
- **Where it is used:** Tactical – Simultaneous in the game, and wherever a result has to be certain. Tactical – Turn-based only on the simulators and in the tests of the Tactical AI.

## Modeled odds

The fight is left out, and everything around it stays. There is no Combat map, nobody shoots, and nobody can say what happened in the fight. But it is known which Mission it is, which Agents go, what each of them carries, and what becomes of each.

- **Won or Lost:** one draw against the odds of this team at this Mission site, which the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) works out. A stronger team has better odds, and nobody chooses them.
- **The Agents:** the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) works out the chances of each [Agent](../../design/mechanics/domain-model.md#agency-and-agents) to be dead, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), or hurt, and then draws. They depend on how the fight ended, on the strength and the size of the team, and on the Health and armor of the Agent. It also draws their [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant), and the rounds and [Explosives](../../design/mechanics/tactical-combat.md#blasts) that they used.
- **Where it is used:** in the game, where the Player [settles a Mission quickly](../../design/mechanics/missions.md#settling-a-mission-quickly), and in most Autopilot runs, because it takes no time.

## Assumed odds

The odds are an assumption here, and that is their purpose. Whoever starts the run sets them beforehand, e.g. to 70%. They follow from no team, no Weapon, and no fight, and it does not matter how likely they are in practice. So this Combat mode tests one scenario on purpose: a hypothetical Player, or a hypothetical Autopilot AI, who in the long run always wins just this share of their Missions, however they do it.

It answers "what becomes of the Campaign if somebody wins 70% of their Missions?". It never answers "how many of their Missions does somebody win?". Only the results of the Missions are assumed. The Campaign around them is a real one: an Autopilot AI plays it by the real rules, and every Mission and every Agent in it is known.

- **Won or Lost:** one draw for each Mission against the assumed odds. They are the same for a strong team and for a weak one, and at every Mission site. With odds of 70%, about 70 of 100 Missions are Won.
- **The Agents:** [what becomes of them](#what-becomes-of-the-agents) is assumed as well, and the same for everybody.
- **What it cannot tell:** whether any Player can win that many Missions with these values. That is asked of the fights.
- **Where it is used:** only in Autopilot runs, for the [Limit cases](balance-pass.md#glossary).

### What becomes of the Agents

Whoever wins 70% of their Missions may do so without a scratch or with many dead, and the Campaign goes very differently. So the whole [Aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) is assumed too. There are two assumptions, and a result says which one it has:

- **No losses:** the hypothetical Player pays nothing for any Mission, Won or Lost. All Agents come home as they went, which is the best case. They are not left out: they are still hired, sent, trained, and paid, and they grow with each Mission.
- **The Usual losses:** the hypothetical Player pays for each Mission what is usual. One draw decides for each Agent whether they are dead, Incapacitated, hurt, or unhurt, with the same chances for all. The rest is the same average for everybody.

E.g., in the Limit cases of 2026-12-29 this was assumed for each Mission:

| What is assumed | No losses | Usual losses, Won | Usual losses, Retreated | Usual losses, Wiped |
| --- | --- | --- | --- | --- |
| Chance to be dead | 0% | 6% | 41% | 72.2% |
| Chance to be Incapacitated | 0% | 5.4% | 30.1% | 27.8% |
| Chance to be hurt | 0% | 31.2% | 19.9% | 0% |
| Chance to be unhurt | 100% | 57.4% | 9% | 0% |
| Health that an Incapacitated Agent loses | – | 92% | 94.2% | 93.5% |
| Health that a hurt Agent loses | – | 38.3% | 50.3% | – |
| Exhaustion that everybody gains who lives | 0 points | 9.4 points | 8.6 points | 11.4 points |
| Rounds used | 0% | 22.8% | 23.4% | 37.7% |
| Explosives used | 0% | 29% | 30.7% | 15.2% |

Of the Lost Missions 22.2% ended Wiped, and the others Retreated. Everything after the Mission goes by the real rules again, e.g. how long an Agent needs to recover.

Two things are coarser than with Modeled odds. No Agent fares better for their level or their Armor. And everybody has a draw of their own, so there are no harsh and no mild fights, in which many or few fall together.

### The Usual losses

These numbers were not made up. They were counted in fights, and what is assumed is only that they hold for the hypothetical Player too, also for one who wins far more or far fewer Missions than was usual in these fights.

They are counted in Campaigns that were played in Tactical – Simultaneous anyway, to confirm a result: what became of all Agents in them. So the Limit cases need no fights of their own. Only when there are no such Campaigns yet does `npm run balance:limits` have some fought first. It counts the Won Missions, those that ended Retreated, and those that ended Wiped apart from each other. E.g., the numbers above come from the 248 Tactical combats of `tyie`.

## Averages

Even the single Missions are left out. The Campaign estimator plays no Campaign. It adds up averages from Turn to Turn, so it holds parts of Missions and parts of Agents, and nobody can ask it which Mission was Won.

Unlike Assumed odds, the averages are not assumed, unless the Game designer sets one otherwise. What the rules decide is worked out by formula, and what the Player does was counted in Campaigns that were played. Campaign Estimator says [how each average is obtained](../../design/ui/campaign-estimator.md#how-the-averages-are-obtained).

- **Won or Lost:** the average share of all Missions counts as Won. E.g., with a share of 90%, 20 Missions count as 18 Won and 2 Lost, and nobody knows which 2. A single Mission adds 0.9 to the Won ones and 0.1 to the Lost ones, and brings nine tenths of its money.
- **The Agents:** there are only their number, their [Average level](../../design/mechanics/attributes.md#glossary), and the average price of what they carry. The average part of those who go counts as [Killed](../../design/mechanics/agents-spec.md#agent-statuses), a smaller one in Won Missions and a larger one in Lost ones. Nobody is hurt or Incapacitated.
- **The Turns:** each has its own values, e.g. money, Agents, and Panic. So they can be drawn as lines over the Turns, which are smooth because chance has no part in them.
- **Where it is used:** only in the Campaign estimator.

## Quick combats

A [Quick combat](../../design/mechanics/quick-combat.md#glossary) is a simplified fight without a Combat map. It is out of use as a Combat mode, and is kept only so that its simulator and its replay go on working.

- **No result may rest on it:** nothing that is measured, estimated, or balanced uses a Quick combat, not even to choose which teams fight.
- **What is left of it:** its simulator, its replay, and the automated tests that keep both working.

# Usage of modes in a Balance pass

Nearly everything that measures or estimates the game belongs to a step of the [Balance pass loop](balance-pass.md#balance-pass-loop), and each has a [Campaign mode](#campaign-modes) and a [Combat mode](#combat-modes) that suit its step: the early steps leave out much and take seconds, and the late ones leave out nothing and take hours.

![Steps 1 to 7 of the Balance pass loop, one below the other at the left, with its five loops. The columns say for each Step What is made, its Campaign mode, and its Combat mode. 1. Propose, the Game designer: the estimate, on the Values screen, by the Campaign estimator with Averages. 2. Set the values, the agent, in minutes: nothing is played. 3. Estimate, the agent, in seconds: the estimate, by the Campaign estimator with Averages. 4. Check the limits, the agent, in minutes: Limit cases, whole Campaigns, each an Autopilot run with Assumed odds. 5. Fight, the agent, in hours: Match-ups, the Odds sample, and Limit cases, one side always hits. All three are single Combats in Tactical – Simultaneous. 6. Play Campaigns, in minutes to hours: many Campaigns, to search, each an Autopilot run with Modeled odds. Fewer Campaigns, to confirm, each an Autopilot run in Tactical – Simultaneous. The Usual losses, counted in these. Then comes the Balance report. 7. Play and decide, the Game designer: one Campaign, as a Player, in Tactical – Simultaneous, or Modeled odds where they settle quickly. Loop 1, Loop 2, Loop 3, and Loop 4 lead from steps 3 to 6 back to step 2, and Loop 5 leads from step 7 back to step 1.](../../../images/visuals/result-basis/usage-of-modes.svg 'Which Campaign mode and which Combat mode each step uses. Step 8 plays nothing, so it is left out. A dash means that there is none, e.g. because only single Combats are fought.')

The table says the same with the other answers of each Result basis. The formula of the Combat rating is that of the Baseline, unless a Variant changes it.

| Step | What is made | Campaign mode | Autopilot AI | Combat mode | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- | --- |
| 1 and 3 | The estimate | Campaign estimator | – | Averages | Both | To see at once what a value changes, before anything is played |
| 4 | Limit cases, whole Campaigns | Autopilot run | Basic | Assumed odds, once with no losses and once with the Usual losses | A Variant, because Assumed odds are a [Cheat](../../design/foundation/variants.md#glossary) | What the game allows at all |
| 5 | [Match-up run](../../design/ui/screens/values-screen.md#glossary) | – | – | Tactical – Simultaneous, several Combats for each team | Both | Whether one Weapon, Armor, or Explosive is better than another |
| 5 | [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) | – | – | Tactical – Simultaneous, one Combat for each team | Both | What the Odds model and the Aftermath model learn from and are tested by |
| 5 | Limit cases, one side always hits | – | – | Tactical – Simultaneous: Combats of Autopilot runs, fought again while one side always hits | A Variant, because always hitting is a Cheat | How much aim decides |
| 6 | Many Campaigns | Autopilot run | Basic | Modeled odds | Both, but no Variant that changes a fight, unless the odds were learned with it | To see how many Campaigns go, and to search among Variants |
| 6 | Fewer Campaigns | Autopilot run | Basic | Tactical – Simultaneous | Both | To confirm how a Campaign goes, and to count the Usual losses. The most certain, and the slowest. |
| 7 | One Campaign | Player | – | Tactical – Simultaneous, or Modeled odds where the Player settles a Mission quickly | A Variant | Whether the game is fun |

## Outside a Balance pass

Three kinds of result belong to no step:

| What is made | Campaign mode | Autopilot AI | Combat mode | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- |
| What-if | – | – | Tactical – Simultaneous: one Combat of an Autopilot run, fought again on many seeds | Both | Whether a Combat went as it usually would |
| [Test run](../../design/ui/screens/test-suite-screen.md#glossary) | – | – | Tactical – Simultaneous or Tactical – Turn-based: the [Tactical AI tests](../../design/ui/screens/test-suite-screen.md#glossary) | Both | Whether the Tactical AI has become better |
| [Values screen](../../design/ui/screens/values-screen.md#glossary), without a run | – | – | – | Both | What follows from a formula alone, e.g. the Combat rating of a Weapon |

# What every result says

Nobody should have to ask how a result came about, or look it up in another place, so the result says it itself:

- **Every chart** that shows something of the game has its Result basis directly below it, and before its Detailed legend. It is a table with the five answers and a row for each part of the chart that came about in another way, e.g. one for the lines and one for the bands. This holds in a study, on an Artifact, on a screen of the Implementation, and in chat.
- **Every table of results** either has its own, or says in the sentence before it which one it has.
- **The names are those of this document.** Each answer begins with one of them, and whatever has to be known beside it follows, e.g. "Assumed odds, no losses" or "Tactical – Simultaneous, 262 Combats". An answer that does not apply is "–" and is never left out.
- **The Combat mode is a link** to its section [here](#combat-modes). Whatever else is said of the result, e.g. in a caption or in a Detailed legend, only names it, e.g. "Combat mode: Modeled odds", and does not explain it again.
- **Baseline or Variant** is always said, also where everything is the Baseline.
- **Different Result bases** may stand in one chart only where a row says which part has which.

# Deterministic validation

`npm run docs:check` rejects a chart of a study without its Result basis, and one with another column, with an answer that begins with no name of this document, or with a Combat mode that does not lead to its section. So it also rejects one that rests on Quick combats. The columns and the names stand in `scripts/spec-docs/result-basis.ts`.

# TODOs

- TODO (decide): Whether four tools stop using Quick combats, as the agent recommends. They still do, although [no result may rest on them](#quick-combats): an Odds sample and a Match-up run choose with them how many Agents each team has, the [Test team](../../design/ui/screens/values-screen.md#glossary) of the Values screen fights them as soon as a value changes, and a [What-if](../../design/ui/screens/autopilot-simulator.md#glossary) can fight them beside [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map). The odds would choose the size of the teams, and a What-if would fight only Tactical combats. The Test team would show what a changed Weapon does only after minutes, because the odds know nothing of the change.
- TODO (decide): Whether the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary) and the reports of the game say "Modeled odds" where they say "Settled quickly" today, as the agent recommends. The button of the Player would stay "[Settle quickly](../../design/mechanics/missions.md#glossary)", because it says what it does. The same screens and reports still say "Dice" for [Assumed odds](#assumed-odds), e.g. "Dice in place of Combats" where a Variant is made, and would say "Assumed odds" too.
- TODO (decide): Whether the Usual losses are called "Usual aftermath", and "no losses" becomes "no aftermath", as the agent recommends. Both hold for the whole [Aftermath](../../design/mechanics/odds-of-a-mission.md#glossary), e.g. also for exhaustion, and "losses" says only a part of it.
- TODO (later): The charts on the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary), on the Values screen, and in the report of a [Balance pass](balance-pass.md#glossary) do not show their Result basis yet.
