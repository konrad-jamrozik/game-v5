# Result Basis

| Metadata | Value |
| --- | --- |
| Spec ID | RBASIS |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | Which ways there are to play a Campaign and to decide a Mission when something is measured or estimated, which of them go together, what each is used for, and how every result says which ones it rests on. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A number about the game means little until it is known how it came about. That 70% of the Missions are Won can be what came of fights, what the odds made of them, what somebody set beforehand, or what was assumed in a calculation. All four look the same in a chart.

So every result has a Result basis: five short answers that say who played, in which Combat mode the Missions were decided, and with which values. There are only a few such answers, and each has one name. Whoever knows the names sees at a glance how much a chart is worth, and whether two charts may be compared.

This document is the place to look the names up. It says first which ways there are to play a Campaign, and then what each Combat mode leaves out. The last table says which of them go together, and what for.

# Glossary

| Term | Definition |
| --- | --- |
| Result basis | How a result about the game came about, in the [five answers](#five-answers) that every chart and every report gives. |
| Usual losses | What a [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) costs its Agents on average, [counted in Tactical combats](#the-usual-losses): how many of a hundred are dead, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), or hurt after a Won one, and how many after a Lost one. |
| Assumed share | The [Combat mode](../../design/mechanics/tactical-combat.md#play) of the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary), which [counts the same part of all Missions as Won](#assumed-share), because somebody assumed it. |

# Five answers

Two results can be compared when they agree in all of these answers but one, because then only that one can be the reason why they differ.

| Question | Possible answers |
| --- | --- |
| **Campaigns:** who or what played them? | [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary), the Campaign estimator, a Player, or none, where only single Combats were fought or something was computed |
| **[Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access):** which one, and by what does it choose its Missions? | The Basic Autopilot AI is the only one so far. It has changed more than once, so the answer names what matters of it. |
| **[Combat mode](#combat-modes):** what decided the Missions or the Combats? | [Tactical – Simultaneous](#tactical), [Tactical – Turn-based](#tactical), [Modeled odds](#modeled-odds), [Mission dice](#mission-dice), an [Assumed share](#assumed-share), or none, where there was no Mission and no Combat |
| **[Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight):** by which formula? | That of the [Baseline](../../design/foundation/variants.md#glossary) or that of a [Variant](../../design/foundation/variants.md#glossary), or none, where it plays no part |
| **Values:** which game was it? | The Baseline or a Variant, with the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) that played it |

# How a Campaign is played

Only the first way and the last one play a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). The second one works out how it would go.

| Way | What happens | What it cannot tell |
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
| [Mission dice](#mission-dice) | No, only how it ends | No, every team wins as often | In part: each has a fate, but with the same chances for all | Yes | Yes |
| [Assumed share](#assumed-share) | No | In part: only whether they go | No, only how many there are and how good they are on average | No, only how many are Won | Yes, as it goes on average |

The last three are easily confused, because each of them has a percentage. With [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary) it belongs to one team at one [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), with [Mission dice](../../design/foundation/variants.md#glossary) it is set for a whole [Launch](../../design/ui/screens/autopilot-simulator.md#glossary), and with an Assumed share it is a number in a calculation. In all three it holds only for the Missions to which a team goes. A Mission site to which nobody goes Expires, and is not among the Missions of which 70% are Won.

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

## Mission dice

The fight is left out, and so is how strong the team is. The Campaign is a real one all the same: an Autopilot AI plays it, and every Mission and every Agent in it is known. It answers "what if a Player won 70% of their Missions?".

- **Won or Lost:** one draw for each Mission against a share that was set beforehand. It is the same for every team and at every Mission site.
- **The Agents:** there are two ways, and a result says which one it has:
  - **No losses:** all Agents come home as they went. They are not left out: they are still hired, sent, trained, and paid, and they grow with each Mission. Only the fight does nothing to them.
  - **The Usual losses:** one draw decides for each Agent whether they are dead, Incapacitated, hurt, or unhurt.
- **Where it is used:** only in Autopilot runs, for the [Limit cases](balance-pass.md#glossary).

### The Usual losses

The chances of an Agent with Mission dice come from no model. They are plain averages. Before the Limit cases are played, `npm run balance:limits` has some Campaigns fought in Tactical – Simultaneous, and counts what became of all Agents in them. It counts the Won Missions apart from the Lost ones, and among the Lost ones those that ended Retreated apart from those that ended Wiped. E.g., in the 248 Tactical combats of `tyie` it counted these:

| How the Mission ends | Dead  | Incapacitated | Hurt  | Unhurt |
| -------------------- | ----- | ------------- | ----- | ------ |
| Won                  | 6%    | 5.4%          | 31.2% | 57.4%  |
| Lost, Retreated      | 41%   | 30.1%         | 19.9% | 9%     |
| Lost, Wiped          | 72.2% | 27.8%         | 0%    | 0%     |

So after a Won Mission each Agent of the team is dead with a chance of 6%, whatever their level and their Armor. Exhaustion, and the rounds and Explosives used, are such averages too. This is where Mission dice are coarser than Modeled odds, in which every Agent has chances of their own.

## Assumed share

Even the single Missions are left out. The Campaign estimator plays no Campaign. It adds up averages from Turn to Turn, so it holds parts of Missions and parts of Agents, and nobody can ask it which Mission was Won.

- **Won or Lost:** a share of all Missions counts as Won. E.g., with a share of 90%, 20 Missions count as 18 Won and 2 Lost, and nobody knows which 2. A single Mission adds 0.9 to the Won ones and 0.1 to the Lost ones, and brings nine tenths of its money.
- **The Agents:** there are only their number, their [Average level](../../design/mechanics/attributes.md#glossary), and the average price of what they carry. An assumed part of those who go counts as [Killed](../../design/mechanics/agents-spec.md#agent-statuses), a smaller one in Won Missions and a larger one in Lost ones. Nobody is hurt or Incapacitated.
- **The Turns:** each has its own values, e.g. money, Agents, and Panic. So they can be drawn as lines over the Turns, which are smooth because chance has no part in them.
- **Where it is used:** only in the Campaign estimator.

## Quick combats

A [Quick combat](../../design/mechanics/quick-combat.md#glossary) is a simplified fight without a Combat map. It is out of use as a Combat mode, and is kept only so that its simulator and its replay go on working.

- **No result may rest on it:** nothing that is measured, estimated, or balanced uses a Quick combat, not even to choose which teams fight.
- **What is left of it:** its simulator, its replay, and the automated tests that keep both working.

# Which ways go together

Whatever measures or estimates the game has one of the following Result bases. The formula of the Combat rating is that of the Baseline, unless a Variant changes it.

| What is made | Campaigns | Autopilot AI | Combat mode | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- |
| Autopilot runs with [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) | Autopilot runs | Basic | Tactical – Simultaneous | Both | To confirm how a Campaign goes. The most certain, and the slowest. |
| Autopilot runs with Modeled odds | Autopilot runs | Basic | Modeled odds | Both, but no Variant that changes a fight, unless the odds were learned with it | To see how many Campaigns go, and to search among Variants |
| Limit cases, whole Campaigns | Autopilot runs | Basic | Mission dice, once with no losses and once with the Usual losses | A Variant, because Mission dice are a [Cheat](../../design/foundation/variants.md#glossary) | What the game allows at all |
| Limit cases, single Combats | – | – | Tactical – Simultaneous: Combats of Autopilot runs, fought again while one side always hits | A Variant, because always hitting is a Cheat | How much aim decides |
| Campaign estimator | Campaign estimator | – | Assumed share | Both | To see at once what a value changes, before anything is played |
| [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) | – | – | Tactical – Simultaneous, one Combat for each team | Both | What the Odds model and the Aftermath model learn from and are tested by |
| [Match-up run](../../design/ui/screens/values-screen.md#glossary) | – | – | Tactical – Simultaneous, several Combats for each team | Both | Whether one Weapon, Armor, or Explosive is better than another |
| What-if | – | – | Tactical – Simultaneous: one Combat of an Autopilot run, fought again on many seeds | Both | Whether a Combat went as it usually would |
| [Test run](../../design/ui/screens/test-suite-screen.md#glossary) | – | – | Tactical – Simultaneous or Tactical – Turn-based: the [Tactical AI tests](../../design/ui/screens/test-suite-screen.md#glossary) | Both | Whether the Tactical AI has become better |
| [Values screen](../../design/ui/screens/values-screen.md#glossary), without a run | – | – | – | Both | What follows from a formula alone, e.g. the Combat rating of a Weapon |

# What every result says

Nobody should have to ask how a result came about, or look it up in another place, so the result says it itself:

- **Every chart** that shows something of the game has its Result basis directly below it, and before its Detailed legend. It is a table with the five answers and a row for each part of the chart that came about in another way, e.g. one for the lines and one for the bands. This holds in a study, on an Artifact, on a screen of the Implementation, and in chat.
- **Every table of results** either has its own, or says in the sentence before it which one it has.
- **The names are those of this document.** Each answer begins with one of them, and whatever has to be known beside it follows, e.g. "Mission dice, no losses" or "Tactical – Simultaneous, 262 Combats". An answer that does not apply is "–" and is never left out.
- **The Combat mode is a link** to its section [here](#combat-modes). Whatever else is said of the result, e.g. in a caption or in a Detailed legend, only names it, e.g. "Combat mode: Modeled odds", and does not explain it again.
- **Baseline or Variant** is always said, also where everything is the Baseline.
- **Different Result bases** may stand in one chart only where a row says which part has which.

# Deterministic validation

`npm run docs:check` rejects a chart of a study without its Result basis, and one with another column, with an answer that begins with no name of this document, or with a Combat mode that does not lead to its section. So it also rejects one that rests on Quick combats. The columns and the names stand in `scripts/spec-docs/result-basis.ts`.

# TODOs

- TODO (decide): Whether four tools stop using Quick combats, as the agent recommends. They still do, although [no result may rest on them](#quick-combats): an Odds sample and a Match-up run choose with them how many Agents each team has, the [Test team](../../design/ui/screens/values-screen.md#glossary) of the Values screen fights them as soon as a value changes, and a [What-if](../../design/ui/screens/autopilot-simulator.md#glossary) can fight them beside Tactical combats. The odds would choose the size of the teams, and a What-if would fight only Tactical combats. The Test team would show what a changed Weapon does only after minutes, because the odds know nothing of the change.
- TODO (decide): Whether the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary) and the reports of the game say "Modeled odds" where they say "Settled quickly" today, as the agent recommends. The button of the Player would stay "[Settle quickly](../../design/mechanics/missions.md#glossary)", because it says what it does.
- TODO (later): The charts on the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary), on the Values screen, and in the report of a [Balance pass](balance-pass.md#glossary) do not show their Result basis yet.
