# Balance Report

| Metadata | Value |
| --- | --- |
| Spec ID | BREP |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | What the agent reports to the Game designer in a Balance pass: the parts of the report and their order, its charts, how its suggestions are written, and in which forms it is kept. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

In a Balance pass the agent plays for hours, and the Game designer has a few minutes to learn what came of it. So its report begins with the verdict, goes on to the causes and to what the agent would change, and ends with the questions that only the Game designer can answer. Whoever stops reading early has still read what matters most.

Every report has the same parts in the same order. So the Game designer finds everything again where it was the last time, and can lay two reports beside each other to see what a change has done.

> **The Balance reports so far:** [all of them, the newest first](balance-pass.md#every-balance-pass-and-balance-report-so-far)

[Balance Pass](balance-pass.md) says how the results come about, and [Result Basis](result-basis.md) how each of them says what it rests on.

# Parts

A [Balance report](balance-pass.md#glossary) must have these parts in this order. A part of which there is nothing to say stays, and says so in one sentence, because a missing part looks like a forgotten one.

![Thirteen parts from top to bottom. For each stand the columns Part, What it answers, and Charts. The verdict: What came out, in one sentence and three numbers? The odds and the Combat rating: Was the winner foretold rightly? Its chart is Odds. The Balance targets: Which ones hold, and which are missed? Its chart is Targets. Why they are missed: Which causes, and how much does each count? Its charts are Clock, Panic, and Limit. Planned: what was tried: What did each Variant change? Its charts are The same, for each Variant. What the agent would change: What today, what instead, and why? The question of this pass: What did the Game designer want to know? Its chart is Items. What makes no sense: Which values contradict each other? Surprises: What was unexpected, and what is worth watching? Its chart is Shots. What was run: Where did the time and the processor go? Its chart is Time. What was foretold: How far can the agent be trusted? What to decide next: Which questions wait for an answer? What the agent decided: What did nobody ask the Game designer?](../../../images/visuals/balance-report/parts.svg 'A Balance report from top to bottom. The part in the orange frame is where the Game designer decides.')

| Part | What stands there |
| --- | --- |
| The verdict | A title that says what came out, not what was done, e.g. "The odds are right. The [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) is not balanced yet." Below it a sentence on what the reader should do, the date, what was changed, the three numbers that matter most, each with its [Balance target](balance-pass.md#glossary), and a list of the parts |
| The odds and the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) | The chart of the odds beside a small table of how far they are off, and what the [Rating duels](combat-rating-evaluation.md) say of the Combat rating, for each distance and with and without cover. The name of the run leads to the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md), where the Game designer looks at each fight behind it. Then where the odds are less sure, what helped them and what did not, and whether Campaigns with [Modeled odds](result-basis.md#modeled-odds) go like those that are fought |
| The Balance targets | One table in [six groups](#groups-of-the-balance-targets), each under its name and how many of its Balance targets are met: what is measured, what the Game designer wants, what it is, whether it is met, missed, or not measured, and the likely cause. The chart of the targets shows each row on a scale of its own, on the page within the table |
| Why they are missed | The causes, the largest first. Each has a number that says how much of the miss it explains, and a chart or a table that shows it. What the [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary) had said stands beside what came out |
| What was tried | One table of all Variants, then [a part for each](#variants-that-were-tried), and at last whatever else was tried and given up |
| What the agent would change | The [suggestions](#suggestions), the most important one first. They may concern the values, the [Combat setups](balance-pass.md#combat-setups), the [formulas](../../../derived/formulas.md), and the AIs. |
| The question of this pass | The answer to what the Game designer had asked in the Balancing request, e.g. whether the rifle is worth more than the combat pistol. It has the chart that suits the question. |
| What makes no sense | A table of oddities in the values, also where no Balance target shows them, each with how sure the agent is |
| Surprises | What the agent had not expected, and a table of links to a few Combats and to three [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary), each with the reason why it is worth watching. The agent must also write each reason into the notes of the [Recordings](../../design/ui/screens/autopilot-simulator.md#recordings), with `npm run autopilot:note`. |
| What was run | The chart of the time, the [six questions](#where-the-time-went) about it, the ten slowest Combats, and what was approved beside what was used |
| What was foretold | Each prediction that was written down before a run, beside what came out, and whether it was close or wrong |
| What to decide next | One question for each decision, with a letter, what a yes leads to, and what the agent recommends. An example of a whole answer stands above them. |
| What the agent decided | What was left open and the agent settled alone, so that the Game designer can object. It is a table for the game and one for the way of working. |

# Charts

Each chart must have the same frame, so that a reader has to learn it only once. From top to bottom, as e.g. [the chart of the odds](../autopilot-studies/balance-pass-2026-12-29.md#how-well-the-winner-was-foretold) shows it:

1. A title that states the finding, e.g. "The odds keep their promise. The Combat rating promises too much."
2. One or two sentences on how to read it.
3. The chart itself, with the name of each axis. Pointing at a mark shows its exact number.
4. Its [Result basis](result-basis.md#what-every-result-says), always in sight.
5. Its [Detailed legend](../../governance/conventions/visual-conventions.md#detailed-legend) and its numbers, both closed at first.

The first five charts and the last one belong to every Balance report. The other two depend on what the [Balance pass](balance-pass.md#glossary) was asked and on what it found. Each must look like its example, which is the real chart of the [first Balance report](../autopilot-studies/balance-pass-2026-12-29.md#the-balance-report-of-2026-12-29) and leads to it in full size, with its [Result basis](result-basis.md#glossary), its Detailed legend, and its numbers.

<!-- visual: gallery -->

| Chart | Example | What it shows | Axis below | Axis at the left | Where else it is to stand |
| --- | --- | --- | --- | --- | --- |
| Odds | [![Two charts beside each other, each with five dots and a grey band around a dashed diagonal](../../../images/visuals/balance-pass-2026-12-29/foretold-winner.svg)](../autopilot-studies/balance-pass-2026-12-29.md#how-well-the-winner-was-foretold) | How often teams should win and how often they did, with how far chance may shift each dot. The chart of the Combat rating beside it is no longer drawn, since [nothing is promised by it any more](balance-pass.md#former-balance-targets). A grey band shows how far off the Balance target lets them be. What promises too much lies above the line. | Did win, of 100 teams | Should win, of 100 teams | The tab of the Combat rating |
| Targets | [![Twelve rows in six groups, each row with a scale, a wide grey bar, and a dot](../../../images/visuals/balance-pass-2026-12-29/targets.svg)](../autopilot-studies/balance-pass-2026-12-29.md#balance-targets) | For each Balance target, what is wanted as a bar and what was measured as a dot, with how far chance may shift it. What is counted, e.g. pairs of Weapons, is a row of squares. The question mark after each name leads to [the exact definition of that Balance target](balance-pass.md#how-each-balance-target-is-measured). | The scale of each row | The Balance targets | Beside each target, on the tab where it is worked out |
| Clock | [![Two rising lines below three bands that begin one after another](../../../images/visuals/balance-pass-2026-12-29/ahead-of-the-agency.svg)](../autopilot-studies/balance-pass-2026-12-29.md#the-factions-are-far-ahead-of-the-agency) | The Combat rating of the [Agency](../../design/mechanics/domain-model.md#agency-and-agents) beside what the Missions of each operation level need, and when the first of each level was Won | Turn | Combat rating, each step twice the one below | The tab of a whole Campaign |
| Panic | [![Bars that begin where the one above them ends, and a dashed line](../../../images/visuals/balance-pass-2026-12-29/panic-by-cause.svg)](../autopilot-studies/balance-pass-2026-12-29.md#where-panic-comes-from) | Which cause adds how much to [Panic](../../design/mechanics/domain-model.md#campaign-standing) after [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) 100, and what takes some of it away | Panic, added up from cause to cause | The causes | The tab of a whole Campaign |
| Limit | [![Two rising lines, one far above the other](../../../images/visuals/balance-pass-2026-12-29/won-mission-costs.svg)](../autopilot-studies/balance-pass-2026-12-29.md#what-a-won-mission-costs) | How many Campaigns can still be won with which share of the Missions Won, with a [Modeled aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) and with [No aftermath](../../design/foundation/variants.md#glossary) | Missions Won | Campaigns won | The tab of a whole Campaign |
| Items | [![Rows with two dots each, joined by a line](../../../images/visuals/balance-pass-2026-12-29/worth-of-each-item.svg)](../autopilot-studies/balance-pass-2026-12-29.md#what-each-item-is-worth) | What each Weapon, Armor, and [Explosive](../../design/mechanics/tactical-combat.md#blasts) adds to a team, today and by the [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) | Combat rating | The [Items](../../design/mechanics/equipment.md#glossary) | The tab of the Combat rating |
| Shots | [![Four rows with two dots each, joined by a line](../../../images/visuals/balance-pass-2026-12-29/promised-hits.svg)](../autopilot-studies/balance-pass-2026-12-29.md#surprises-and-what-is-worth-watching) | How often shots should hit and how often they did, by what the target did before | Shots that hit, of 100 | The situations | None |
| Time | [![Three rows of boxes above a scale of hours](../../../images/visuals/balance-pass-2026-12-29/time-by-step.svg)](../autopilot-studies/balance-pass-2026-12-29.md#where-the-time-went) | What the agent worked on, what the computer played, and how many threads of the processor it asked for and used | Time of day | Threads, in the lowest row | None |

## Groups of the Balance targets

The table and the chart of the Balance targets must be grouped by what a Balance target judges, in this order. So the Game designer sees at once whether a number of the game is wrong or the game itself. The [Balance tiers](balance-pass.md#balance-targets) say in which order the work goes, and stay as they are.

| Group | Balance targets | What a miss says |
| --- | --- | --- |
| Combat rating | [Items that are rated higher and do not win more](balance-pass.md#items-that-are-rated-higher-and-do-not-win-more), [Combatants who are rated higher and do not win more](balance-pass.md#combatants-who-are-rated-higher-and-do-not-win-more), and [Items that cost more and are not rated higher](balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | The Combat rating misleads the player |
| Odds of a Mission | [Their largest gap](balance-pass.md#odds-of-a-mission-largest-gap-in-points) | The odds mislead the player and the Autopilot AIs |
| Prices of Weapons and Armor | [Items that cost more and win less](balance-pass.md#items-that-cost-more-and-win-less) | Whoever pays more does not get more |
| What a Campaign allows | [Fewest Missions Won with which a Victory is possible](balance-pass.md#fewest-missions-won-with-which-a-victory-is-possible) | Whoever loses some Missions can no longer win the Campaign |
| First 150 Turns | [Panic after Turn 100](balance-pass.md#panic-after-turn-100), [Response Missions of level 3 that are Won](balance-pass.md#response-missions-of-level-3-that-are-won), and [Agents who wear Armor after Turn 100](balance-pass.md#agents-who-wear-armor-after-turn-100) | The game goes wrong early, or the Basic Autopilot AI plays badly |
| Whole Campaigns | [Campaigns won](balance-pass.md#campaigns-won), [Turn of the Victory](balance-pass.md#turn-of-the-victory), and [Victories with at most 70% of the Missions Won](balance-pass.md#victories-with-at-most-70-of-the-missions-won) | The game goes wrong as a whole, or the Basic Autopilot AI plays badly |

## Where the charts are to stand in the game

"Where else it is to stand" names the tab of the [Values screen](../../design/ui/screens/values-screen.md#layout) on which the chart is to stand once a Balance report can be opened there. The charts go where their values are, and not all on a tab of their own, because the Game designer wants to see what a changed value does to them.

# Suggestions

A suggestion must be so exact that the Game designer can answer it with yes or no, and that somebody else could carry it out. Each is a card with a number and a name:

- **Today and suggested:** the exact values beside each other, not only a direction such as "cheaper".
- **How sure the agent is:** tried and confirmed, measured but not tried, or a guess.
- **Why:** the cause it removes, with the number that shows it.
- **What it should bring:** the expected effect on each Balance target that it moves, also where it makes one worse.
- **What has to be measured again:** e.g. every Tactical combat, when a Weapon changes.

A suggestion that changes only values must also be a [Variant](../../design/foundation/variants.md#glossary), so that the Game designer can open it and go on from it. One that changes code, e.g. a repair of the Basic Autopilot AI, says that it cannot be one.

The Campaign estimator does not work out everything on which a suggestion may depend, e.g. how long Recovery takes. Such a suggestion may bring along an assumption for the estimator, e.g. how many more Agents are Deployable. Wherever its effect is shown, the assumption must stand beside it and be called one.

# Variants that were tried

Whoever compares Variants wants all of them in one place first. So this part begins with a table that has a row for each: who proposed it, for which Balance target, the target before and after, how far it got through the [three gates](balance-pass.md#three-gates-for-a-variant), and whether it was kept.

Then each Variant has a part of its own:

- its values beside those of today
- what the Campaign estimator said beside what came out
- its effect on every other Balance target
- the charts Clock, Panic, and Limit, with the Variant beside the game

The Variants of the Game designer and those of the agent must look the same, and only the column of who proposed them tells them apart. So a bad idea is dropped because of its numbers, whoever had it.

# Where the time went

The next lap becomes faster only when it is known what the last one waited for. The commands must record all of this while they play, so that the agent need not remember or guess anything.

The chart of the time reads like the output of a profiler: the wider a bar, the longer it took. What went into Variants that were dropped has a colour of its own.

![The whole Balance pass took 8 h: Tactical combats 5 h 25 min, Campaigns 1 h, the agent 40 min, and waiting 55 min. In the Tactical combats, Variant 1 took 2 h 10 min and was dropped, i.e. 2 h 10 min, dropped, with a small sample of 50 min and a full sample of 1 h 20 min. Variant 2 took a small sample of 50 min dropped. Variant 3 took 2 h 25 min, kept, with a small sample of 50 min and a full sample of 1 h 35 min, and its Campaigns 1 h kept.](../../../images/visuals/balance-report/time-spent.svg 'E.g. a Balance pass of 8 hours, with invented numbers. 3 hours went into Variants that were dropped, which are the bright bars.')

A row below the bars shows the processor. Each run has a frame as high as the number of threads that it asked for, filled as far as they had a job, beneath a line at the number that is available. What was not recorded is marked as such, and never left out.

Below the chart, a table must answer six questions:

| Question | What is shown |
| --- | --- |
| What was waited for? | The time in Tactical combats, in Campaigns, in finding numbers, in the agent's own work, in waiting for the Game designer, and in runs that failed and had to be repeated, and the ten slowest Combats |
| What did it bring? | Each Variant with its time, how far it got, which Balance target it moved and by how much, and why it was kept or dropped. The share of the time that went into dropped ones. |
| Were the estimates wrong? | What the Campaign estimator, the Combat rating, the Odds of a Mission, and the agent foretold, beside what came out. Whichever was far off is named, with the time that was lost by it. |
| Did the processor work hard enough? | The [numbers of threads](#the-processor) for each kind of run, how many Combats ended in a minute, and how long most threads stood idle while the last large Combat went on |
| How much did it help to work side by side? | The Combats in a minute with all threads beside those with a single one, measured in a short trial. How long each Combat took would mislead, because each takes longer when many run at once. |
| What should change next time? | At most three suggestions, each with the time that it would have saved |

## The processor

Whether a run was slow because it asked for too little or because it did not get what it asked for calls for two different repairs. So the report must give five numbers for each kind of run, as averages over its length:

| Number of threads | What it tells |
| --- | --- |
| Available | How many a command may ask for: all that the computer has but one core, which stays free for the Game designer |
| Asked for | How many the command started. Where it is less than what is available, the report says why. |
| Free | How many the other programs left. Where this is less than what was asked for, they were in the way. |
| With a job | How many had something to play. Where this is less than what was asked for, the work could not be divided any further. |
| Really got | How much of the processor the command used. Where this is far less than the threads with a job, they were waiting for something. |

E.g., when a command asks for 10 threads, all 10 have a job, and it gets 3 because other programs left no more, the report shows 10, 3, 10, and 3.

# Forms of the report

The results are data, and the page is built from them. Otherwise each page would be written by hand, and no two would be alike.

- **The data** is kept under the name of its Balance pass, beside [whatever else was played](../../design/ui/tactical-recordings.md#folder). It holds every number, chart, and suggestion, and the texts that the agent wrote.
- **The page** is an Artifact that a command builds from the data, and it is what the Game designer reads. While the Balance pass goes on, the agent must keep it up to date as far as the results are known, so that the Game designer can see how far it is and stop it early.
- **The [audit log](balance-pass.md#balance-pass-audit-log)** of the Balance pass holds the same with the same charts, as a section of its own, and the next lap must begin by reading it. The [report of 2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md#the-balance-report-of-2026-12-29) is the example for all later ones.
- **On the [Values screen](../../design/ui/screens/values-screen.md#glossary)** the Game designer opens the same data. Each chart says there whether it was measured or is estimated for the values on the screen, and since when the game has changed.

# TODOs

- TODO (later): The data of the report and the command that builds the page, in [Forms of the report](#forms-of-the-report). Until then, the agent writes both by hand.
- TODO (later): Suggestions as Variants, in [Suggestions](#suggestions).
- TODO (later): A Balance report that opens on the Values screen, in [Charts](#charts) and in [Forms of the report](#forms-of-the-report).
- TODO (later): The part for each Variant, in [Variants that were tried](#variants-that-were-tried).
