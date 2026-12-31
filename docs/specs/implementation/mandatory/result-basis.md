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

So every result has a Result basis: six short answers that say who played, how the Missions were decided, and with which values. There are only a few such answers, and each has one name. Whoever knows the names sees at a glance how much a chart is worth, and whether two charts may be compared.

This document is the place to look the names up. The first two tables say what the ways to play a Campaign and the Combat resolutions are. The third one says which of them go together, and what for.

# Glossary

| Term | Definition |
| --- | --- |
| Result basis | How a result about the game came about, in the [six answers](#six-answers) that every chart and every report gives. |
| Combat resolution | What [decides how a Mission or a single Combat ends](#combat-resolution): [Tactical combats](#tactical-combats), [Settled quickly](#settled-quickly), [Mission dice](#mission-dice), an [Assumed share](#assumed-share), or [Quick combats](#quick-combats). |
| Settled quickly | The Combat resolution in which nobody fights, and [one draw against the Odds of a Mission](#settled-quickly) decides each [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). |
| Assumed share | The part of its Missions that the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary) [counts as Won](#assumed-share), because somebody assumed it. |

# Six answers

Two results can be compared when they agree in all of these answers but one, because then only that one can be the reason why they differ.

| Question | Possible answers |
| --- | --- |
| **Campaigns:** who or what played them? | [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary), the Campaign estimator, a Player, or none, where only single Combats were fought or something was computed |
| **[Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access):** which one, and by what does it choose its Missions? | The Basic Autopilot AI is the only one so far. It has changed more than once, so the answer names what matters of it. |
| **[Combat resolution](#combat-resolution):** what decided the Missions or the Combats? | [Tactical combats](#tactical-combats), [Settled quickly](#settled-quickly), [Mission dice](#mission-dice), an [Assumed share](#assumed-share), or [Quick combats](#quick-combats) |
| **Tactical AI:** in which [Combat mode](../../design/mechanics/tactical-combat.md#play) did it fight? | Simultaneous or [Turn-based](../../design/mechanics/tactical-combat.md#play), or none, where nobody fought |
| **[Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight):** by which formula? | That of the [Baseline](../../design/foundation/variants.md#glossary) or that of a [Variant](../../design/foundation/variants.md#glossary), or none, where it plays no part |
| **Values:** which game was it? | The Baseline or a Variant, with the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) that played it |

# How a Campaign is played

Only the first way and the last one play a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). The second one works out how it would go.

| Way | What happens | What it cannot tell |
| --- | --- | --- |
| Autopilot run | An Autopilot AI plays a whole [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) by the real rules, [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) after Turn. Only the Combat resolution can differ. | How a person would play |
| Campaign estimator | Nobody plays. A calculation goes from Turn to Turn, and in each of them happens what happens on average. | What chance does, and anything about a fight |
| Player | A person plays, and decides for each [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) whether to play it, to auto-resolve it, or to settle it quickly. | What usually happens, because it is one Campaign |

# Combat resolution

There are five Combat resolutions, and they differ most in what they know of the two sides. The first three can all decide the Missions of a real Campaign, and everything else in that Campaign goes by the same rules.

<!-- visual: matrix strong="Yes*" quiet="No*" -->

| Combat resolution | Somebody fights | Knows how strong the team is | Knows the Mission site | Has chance in it | Losses fit the team |
| --- | --- | --- | --- | --- | --- |
| [Tactical combats](#tactical-combats) | Yes | Yes | Yes | Yes | Yes |
| [Settled quickly](#settled-quickly) | No | Yes, by the odds | Yes, by the odds | Yes | Yes, by the [Aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) |
| [Mission dice](#mission-dice) | No | No | No | Yes | No, the same for all |
| [Assumed share](#assumed-share) | No | Only whether they go | Only whether they go | No | No, the same for all |
| [Quick combats](#quick-combats) | Without a [Combat map](../../design/mechanics/tactical-combat.md#combat-map) | Yes | Only a few numbers | Yes | Yes |

Three of them are easily confused, because each of them has a percentage. With Settled quickly it belongs to one team at one [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), with [Mission dice](../../design/foundation/variants.md#glossary) it is set for a whole [Launch](../../design/ui/screens/autopilot-simulator.md#glossary), and with an Assumed share it is a number in a calculation. In all three it holds only for the Missions to which a team goes. A Mission site to which nobody goes Expires, and is not among the Missions of which 70% are Won.

## Tactical combats

Everybody fights on the [Combat map](../../design/mechanics/tactical-combat.md#combat-map), shot by shot.

- **Won or Lost:** as the fight ends.
- **The Agents:** whatever happens to them in the fight.
- **Where it is used:** in the game, and wherever a result has to be certain.

## Settled quickly

Nobody fights. One draw against the Odds of a Mission decides, as when a Player [settles a Mission quickly](../../design/mechanics/missions.md#settling-a-mission-quickly).

- **Won or Lost:** the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) works out the odds for this team at this [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). A stronger team has better odds, and nobody chooses them.
- **The Agents:** the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) draws for this team who is dead, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), or hurt and how badly, their [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant), and the rounds and [Explosives](../../design/mechanics/tactical-combat.md#blasts) used.
- **Where it is used:** in the game, where the Player asks for it, and in most Autopilot runs, because it takes no time.

## Mission dice

Nobody fights. One draw against a share that was set beforehand decides. It answers "what if a Player won 70% of their Missions?".

- **Won or Lost:** the share is the same for every team and at every Mission site.
- **The Agents:** nothing at all, or the usual losses, which were counted in [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map). Then each [Agent](../../design/mechanics/domain-model.md#agency-and-agents) has the same chance to be dead, Incapacitated, or hurt, whatever their level and their Armor.
- **Where it is used:** only in Autopilot runs, for the [Limit cases](balance-pass.md#glossary).

## Assumed share

Nobody fights, and nothing is drawn. The Campaign estimator counts the same part of every Mission as Won.

- **Won or Lost:** e.g. nine tenths of each Mission count as Won, and the rest as Lost.
- **The Agents:** an assumed part of those who went counts as [Killed](../../design/mechanics/agents-spec.md#agent-statuses). Nobody is hurt or Incapacitated.
- **Where it is used:** only in the Campaign estimator.

## Quick combats

A simplified fight without a Combat map goes on for one [Combat round](../../design/mechanics/combat.md#combat-rounds-and-results) after another.

- **Won or Lost:** as that fight ends.
- **The Agents:** whatever happens to them in it.
- **Where it is used:** in no Campaign, but only in simulators, e.g. to choose the teams of an Odds sample.

# Which ways go together

Whatever measures or estimates the game has one of the following Result bases. The formula of the Combat rating is that of the Baseline, unless a Variant changes it.

| What is made | Campaigns | Autopilot AI | Combat resolution | Tactical AI | Baseline or Variant | What it is for |
| --- | --- | --- | --- | --- | --- | --- |
| Autopilot runs with Tactical combats | Autopilot runs | Basic | Tactical combats | Simultaneous | Both | To confirm how a Campaign goes. The most certain, and the slowest. |
| Autopilot runs, settled quickly | Autopilot runs | Basic | Settled quickly | – | Both, but no Variant that changes a fight, unless the odds were learned with it | To see how many Campaigns go, and to search among Variants |
| Limit cases, whole Campaigns | Autopilot runs | Basic | Mission dice, once without losses and once with the usual ones | – | A Variant, because Mission dice are a [Cheat](../../design/foundation/variants.md#glossary) | What the game allows at all |
| Limit cases, single Combats | – | – | Tactical combats of Autopilot runs, fought again while one side always hits | Simultaneous | A Variant, because always hitting is a Cheat | How much aim decides |
| Campaign estimator | Campaign estimator | – | Assumed share | – | Both | To see at once what a value changes, before anything is played |
| [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) | – | – | Tactical combats, one for each team | Simultaneous | Both | What the Odds model and the Aftermath model learn from and are tested by |
| [Match-up run](../../design/ui/screens/values-screen.md#glossary) | – | – | Tactical combats, several for each team, after [Quick combats](../../design/mechanics/quick-combat.md#glossary) that choose the teams | Simultaneous | Both | Whether one Weapon, Armor, or Explosive is better than another |
| What-if | – | – | One Combat of an Autopilot run, fought again on many seeds | Simultaneous, or none in Quick combats | Both | Whether a Combat went as it usually would |
| [Test run](../../design/ui/screens/test-suite-screen.md#glossary) | – | – | [Tactical AI tests](../../design/ui/screens/test-suite-screen.md#glossary) | Simultaneous or Turn-based | Both | Whether the Tactical AI has become better |
| [Values screen](../../design/ui/screens/values-screen.md#glossary), without a run | – | – | – | – | Both | What follows from a formula alone, e.g. the Combat rating of a Weapon |

# What every result says

Nobody should have to ask how a result came about, or look it up in another place, so the result says it itself:

- **Every chart** that shows something of the game has its Result basis directly below it, and before its Detailed legend. It is a table with the six answers and a row for each part of the chart that came about in another way, e.g. one for the lines and one for the bands. This holds in a study, on an Artifact, on a screen of the Implementation, and in chat.
- **Every table of results** either has its own, or says in the sentence before it which one it has.
- **The names are those of this document.** Each answer begins with one of them, and whatever has to be known beside it follows, e.g. "Mission dice, no losses". An answer that does not apply is "–" and is never left out.
- **The Combat resolution is a link** to its section [here](#combat-resolution). Whatever else is said of the result, e.g. in a caption or in a Detailed legend, only names it, e.g. "Combat resolution: Settled quickly", and does not explain it again.
- **Baseline or Variant** is always said, also where everything is the Baseline.
- **Different Result bases** may stand in one chart only where a row says which part has which.

# Deterministic validation

`npm run docs:check` rejects a chart of a study without its Result basis, and one with another column, with an answer that begins with no name of this document, or with a Combat resolution that does not lead to its section. The columns and the names stand in `scripts/spec-docs/result-basis.ts`.

# TODOs

- TODO (later): The charts on the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary), on the Values screen, and in the report of a [Balance pass](balance-pass.md#glossary) do not show their Result basis yet.
