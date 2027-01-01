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
| Campaign mode | [Who or what takes a Campaign](#campaign-modes) from [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) to Turn when a result about the game is made: an [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), the [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary), or a Player. |
| Combat mode – Averages | The [Combat mode](../../design/mechanics/tactical-combat.md#play) that the [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary) has: there is no single [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and the average share of all Missions [counts as Won](#averages). Beside other Combat modes it is called Averages for short. The Campaign mode goes by averages as well: the Campaign estimator works out everything else in a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) in the same way, e.g. its money. So the two always come together. |

# Five answers

Two results can be compared when they agree in all of these answers but one, because then only that one can be the reason why they differ.

| Question | Possible answers |
| --- | --- |
| **[Campaign mode](#campaign-modes):** who or what played the [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session)? | An Autopilot run, the Campaign estimator, a Player, or none, where only single Combats were fought or something was computed |
| **[Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access):** which one, and by what does it choose its Missions? | The Basic Autopilot AI is the only one so far. It has changed more than once, so the answer names what matters of it. |
| **[Combat mode](#combat-modes):** what decided the Missions or the Combats? | [Tactical – Simultaneous](#tactical), [Tactical – Turn-based](#tactical), [Modeled odds](#modeled-odds), [Assumed odds](#assumed-odds), [Averages](#averages), or none, where there was no Mission and no Combat |
| **[Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight):** by which [formula](../../../derived/formulas.md#combat-rating)? | That of the [Baseline](../../design/foundation/variants.md#glossary) or that of a [Variant](../../design/foundation/variants.md#glossary), or none, where it plays no part |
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
| [Assumed odds](#assumed-odds) | No, only how it ends | In part: it never changes the odds, but it may change what the Mission costs | Yes, as with [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary), or nothing happens to any of them | Yes | Yes |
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

It answers "what becomes of the Campaign if somebody wins 70% of their Missions?". It never answers "how many of their Missions does somebody win?". Only what comes of the Missions is assumed. The Campaign around them is a real one: an Autopilot AI plays it by the real rules, and every Mission and every Agent in it is known.

- **Won or Lost:** one draw for each Mission against the assumed odds. They are the same for a strong team and for a weak one, and at every Mission site. With odds of 70%, about 70 of 100 Missions are Won.
- **The Agents:** [what becomes of them](#what-becomes-of-the-agents) is a second assumption: either nothing, or what such a fight would have cost this very team.
- **What it cannot tell:** whether any Player can win that many Missions with these values. That is asked of the fights.
- **Where it is used:** only in Autopilot runs, for the [Limit cases](balance-pass.md#glossary).

### What becomes of the Agents

Assumed odds say only who wins. Whoever wins 70% of their Missions may do so without a scratch or with many dead, and the Campaign goes very differently. So something has to be assumed about the [Aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) too. There are two such assumptions, and a result says which one it has:

- **[No aftermath](../../design/foundation/variants.md#glossary):** the hypothetical Player pays nothing for any Mission, Won or Lost, which is the best case. The Agents are not left out: they are still hired, sent, trained, and paid, and they grow with each Mission.
- **[Modeled aftermath](../../design/mechanics/odds-of-a-mission.md#glossary):** the hypothetical Player pays for each Mission what a fight of this very team would have cost that ends in this way. So a strong team wins cheaply, and a weak one that wins has paid for it.

For the second one the Aftermath model draws everything but the winner, just as with Modeled odds:

| What a Mission leaves behind | No aftermath | Modeled aftermath |
| --- | --- | --- |
| How a Lost Mission ends | Always Retreated | Retreated or Wiped. Wiped is the likelier, the fewer Agents went. |
| Who is dead, Incapacitated, or hurt | Nobody | Drawn for each Agent, by the strength and the size of the team, and by their own Health and armor. One more draw says how harsh the fight was for all of them. |
| Health of the hurt and the Incapacitated | – | Drawn for each of them |
| Exhaustion | Nobody gains any | Drawn for the whole team, by the kind of Mission site and the strength of the team |
| Rounds and Explosives that are used | None | Drawn for each Agent, by their Weapon, the size of the team, and how many Explosives it carries |
| The [Enemies](../../design/mechanics/domain-model.md#combatants) | All are dead after a Won Mission, and nobody is hurt after a Lost one. They have used nothing. | Drawn for each Enemy, as for the Agents |

Everything after the Mission goes by the real rules again, e.g. its money and its Panic, how long an Agent needs to recover, and the Spoils of war. So a Modeled aftermath changes these too, e.g. Explosives that the Enemies have used are not among the Spoils of war.

### How right the Modeled aftermath is

Nothing in it is made up, because the Aftermath model has [learned from Tactical combats](../../design/mechanics/odds-of-a-mission.md#how-the-aftermath-model-learns). Only who wins is assumed. E.g., the 510 Missions of `tyie` and `mrpm` were fought in Tactical – Simultaneous. For the same teams, this is what became of their Agents, and what the model draws on average when it is told how each Mission ended:

| How the Mission ended, and how strong the team was | Missions | Dead, as fought | Dead, as drawn | Incapacitated, as fought | Incapacitated, as drawn | Hurt, as fought | Hurt, as drawn |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Won, more than twice as strong as needed | 23 | 0.8% | 0.9% | 2.0% | 1.1% | 10.5% | 6.7% |
| Won, up to twice as strong | 109 | 2.7% | 2.5% | 2.7% | 2.6% | 19.8% | 17.2% |
| Won, at least half as strong | 289 | 6.9% | 6.8% | 6.1% | 6.3% | 36.7% | 34.0% |
| Won, less than half as strong | 32 | 14.7% | 16.8% | 10.3% | 12.0% | 46.6% | 31.2% |
| Retreated | 49 | 42.0% | 32.7% | 28.3% | 29.3% | 19.4% | 23.8% |
| Wiped | 8 | 66.7% | 54.4% | 33.3% | 45.6% | 0% | 0% |

What is needed here is the [Odds strength](../../design/mechanics/odds-of-a-mission.md#glossary) with which a team wins at this kind of Mission site every second time.

- **Won Missions** cost about as many dead and Incapacitated Agents as the fights did, for strong teams and for weak ones.
- **Lost Missions** cost fewer dead than the fights did. There were only 57 of them, so this may be chance.
- **Where a team wins that never could,** nobody knows what it would cost, because no fight has shown it. So the Limit case in which a single Agent wins every Mission has No aftermath only.

## Averages

Even the single Missions are left out. The Campaign estimator plays no Campaign. It adds up averages from Turn to Turn, so it holds parts of Missions and parts of Agents, and nobody can ask it which Mission was Won.

Unlike Assumed odds, the averages are not assumed, unless the Game designer sets one otherwise. What the rules decide is worked out by the [formulas of each step](../../design/designer-tools/campaign-estimator.md#how-a-turn-is-worked-out), and what the Player does was [counted in Campaigns](../../design/designer-tools/campaign-estimator.md#what-the-player-does-and-how-they-fare) that were played. Campaign Estimator says [how each average is obtained](../../design/designer-tools/campaign-estimator.md#how-the-averages-are-obtained).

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

![Steps 1 to 7 of the Balance pass loop, one below the other at the left, with its five loops. The columns say for each Step What is made, its Campaign mode, and its Combat mode. 1. Propose, the Game designer: the estimate, on the Values screen, by the Campaign estimator with Averages. 2. Set the values, the agent, in minutes: nothing is played. 3. Estimate, the agent, in seconds: the estimate, by the Campaign estimator with Averages. 4. Check the limits, the agent, in minutes: Limit cases, whole Campaigns, each an Autopilot run with Assumed odds, with No aftermath or with a Modeled aftermath. 5. Fight, the agent, in hours: Rating duels, in Tactical – Simultaneous, half of them Turn-based. The Odds sample and Limit cases, one side always hits, both in Tactical – Simultaneous. All three are single Combats. 6. Play Campaigns, in minutes to hours: many Campaigns, to search, each an Autopilot run with Modeled odds. Fewer Campaigns, to confirm, each an Autopilot run in Tactical – Simultaneous. Then comes the Balance report. 7. Play and decide, the Game designer: one Campaign, as a Player, in Tactical – Simultaneous, or Modeled odds where they settle quickly. Loop 1, Loop 2, Loop 3, and Loop 4 lead from steps 3 to 6 back to step 2, and Loop 5 leads from step 7 back to step 1.](../../../images/visuals/result-basis/usage-of-modes.svg 'Which Campaign mode and which Combat mode each step uses. Step 8 plays nothing, so it is left out. A dash means that there is none, e.g. because only single Combats are fought.')

The table says the same with the other answers of each Result basis. The [formula](../../../derived/formulas.md#combat-rating) of the Combat rating is that of the Baseline, unless a Variant changes it.

| Step | What is made | Campaign mode | Autopilot AI | Combat mode | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- | --- |
| 1 and 3 | The estimate | Campaign estimator | – | Averages | Both | To see at once what a value changes, before anything is played |
| 4 | Limit cases, whole Campaigns | Autopilot run | Basic | Assumed odds, once with No aftermath and once with a Modeled aftermath | A Variant, because Assumed odds are a [Cheat](../../design/foundation/variants.md#glossary) | What the game allows at all |
| 5 | [Rating duels](combat-rating-evaluation.md#glossary) | – | – | Half Tactical – Simultaneous and half Tactical – Turn-based, one against one, both with a [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours) in place of the Tactical AI | Both | Whether whatever costs more or is rated higher wins more |
| 5 | [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) | – | – | Tactical – Simultaneous, one Combat for each team | Both | What the Odds model and the Aftermath model learn from and are tested by |
| 5 | Limit cases, one side always hits | – | – | Tactical – Simultaneous: Combats of Autopilot runs, fought again while one side always hits | A Variant, because always hitting is a Cheat | How much aim decides |
| 6 | Many Campaigns | Autopilot run | Basic | Modeled odds | Both, but no Variant that changes a fight, unless the odds were learned with it | To see how many Campaigns go, and to search among Variants |
| 6 | Fewer Campaigns | Autopilot run | Basic | Tactical – Simultaneous | Both | To confirm how a Campaign goes, and to see whether the Modeled aftermath is right. The most certain, and the slowest. |
| 7 | One Campaign | Player | – | Tactical – Simultaneous, or Modeled odds where the Player settles a Mission quickly | A Variant | Whether the game is fun |

## Outside a Balance pass

Four kinds of result belong to no step:

| What is made | Campaign mode | Autopilot AI | Combat mode | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- |
| What-if | – | – | Tactical – Simultaneous: one Combat of an Autopilot run, fought again on many seeds | Both | Whether a Combat went as it usually would |
| [Test run](../../design/ui/screens/test-suite-screen.md#glossary) | – | – | Tactical – Simultaneous or Tactical – Turn-based: the [Tactical AI tests](../../design/ui/screens/test-suite-screen.md#glossary) | Both | Whether the Tactical AI has become better |
| [Test team](../../design/ui/screens/values-screen.md#glossary) of the [Values screen](../../design/ui/screens/values-screen.md#glossary) | – | – | Tactical – Simultaneous, on request, beside the Odds of a Mission | Both | What the equipment and the level of Agents are worth at each kind of Mission site |
| [Values screen](../../design/ui/screens/values-screen.md#glossary), without a run | – | – | – | Both | What follows from [a formula](../../../derived/formulas.md) alone, e.g. the Combat rating of a Weapon |

# What every result says

Nobody should have to ask how a result came about, or look it up in another place, so the result says it itself:

- **Every chart** that shows something of the game has its Result basis directly below it, and before its Detailed legend. It is a table with the five answers and a row for each part of the chart that came about in another way, e.g. one for the lines and one for the bands. Charts that stand together and rest on the same share one below them. This holds in a study, on an Artifact, on a screen of the Implementation, and in chat.
- **Every table of results** either has its own, or says in the sentence before it which one it has.
- **The names are those of this document.** Each answer begins with one of them, and whatever has to be known beside it follows, e.g. "Assumed odds, Modeled aftermath" or "Tactical – Simultaneous, 262 Combats". An answer that does not apply is "–" and is never left out.
- **The Combat mode is a link** to its section [here](#combat-modes). Whatever else is said of the result, e.g. in a caption or in a Detailed legend, only names it, e.g. "Combat mode: Modeled odds", and does not explain it again.
- **Baseline or Variant** is always said, also where everything is the Baseline.
- **Different Result bases** may stand in one chart only where a row says which part has which.

# Deterministic validation

`npm run docs:check` rejects a chart of a study without its Result basis, and one with another column, with an answer that begins with no name of this document, or with a Combat mode that does not lead to its section. So it also rejects one that rests on Quick combats. The columns and the names stand in `scripts/spec-docs/result-basis.ts`.
