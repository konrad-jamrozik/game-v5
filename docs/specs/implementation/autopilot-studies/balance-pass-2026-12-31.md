# Balance Pass Audit Log, 2026-12-31

| Metadata | Value |
| --- | --- |
| Spec ID | BPSTUDY2 |
| Family | Autopilot Studies |
| Audience | Game designer, AI designer, Implementer |
| Owns | What came of the second Balance pass, and what its Balance report of 2026-12-31 measured of the game: how far it was from its Balance targets and why, what the changes since the first Balance report had brought, which further changes the agent suggests, and where the time went. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The second Balance pass has one Balance report so far, for which no value was varied. It tells where the game stands at commit `fcf40d9`, with four changes that the Game designer had decided since the first Balance report. The next change of the game makes its numbers stale.

A Campaign can be won now. The Basic Autopilot AI wins 15% of 600 Campaigns, where it had won none of 200 before. Of eleven Balance targets one is met, nine are missed, and one was not measured.

The main cause is the one that the first Balance report had named: the Factions are ahead of the Agency. Until about Turn 108 hardly any Response Mission of operation level 3 or 4 is Won, and the Mission sites that Expire there bring most of the Panic.

The agent suggests eight changes, the most important one first. None of them was played, so each suggested value is worked out on paper or guessed. Six questions wait for the Game designer.

# What came of it

**Still open.** This [Balance pass](../mandatory/balance-pass.md#glossary) waits for the Game designer, who answers [six questions](#what-is-still-open). No [Variant](../../design/foundation/variants.md#glossary) is in the game.

One repair of the [Basic Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) is in the game since commit [`fcf40d9`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/fcf40d9ea733852b36a58285e3c2a8d6285ebb73): its money no longer runs out. The repair was part of the approved request, and [its study](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#the-money-has-to-last-kept) tells what it does.

# Every Variant that was tried

None with another value, because the Game designer wanted none. Only the [Cheats](../../design/foundation/variants.md#glossary) of the [Limit cases](../mandatory/balance-pass.md#glossary) were played.

What was tried are six forms of three repairs of the Basic Autopilot AI. Each changes its code, so none can be a [Variant](../../design/foundation/variants.md#glossary). Every form played the same seeds as the game without it, with [Modeled odds](../mandatory/result-basis.md#modeled-odds) and the [Baseline](../../design/foundation/variants.md#glossary) values:

| Repair | Form | [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) | Won without it | Won with it | What became of it |
| --- | --- | --- | --- | --- | --- |
| [The money has to last](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#the-money-has-to-last-kept) | The only one | 400 | 62 | 65 | In the game |
| [Armor earlier](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#armor-earlier-rejected) | First | 200 | 35 | 25 | Rejected |
| [Armor earlier](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#armor-earlier-rejected) | Second | 200 | 35 | 23 | Rejected |
| [Armor earlier](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#armor-earlier-rejected) | Third | 200 | 35 | 26 | Rejected |
| [Less idle money](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#less-idle-money-rejected) | First | 200 | 35 | 34 | Rejected |
| [Less idle money](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#less-idle-money-rejected) | Second | 200 | 35 | 37 | Rejected |

# Why each one was rejected

Each of the five rejected forms failed at the first step, i.e. in 200 [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) with [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary):

- **Armor earlier, all three forms:** [Panic](../../design/mechanics/domain-model.md#campaign-standing) ended 130, 122, and 121 Campaigns in place of 105. The share of the Response Missions of level 2 that were Won fell from 70% to 67%. This is worth another try once Armor costs less.
- **Less idle money, first form:** the money ran out in 18 Campaigns in place of 3.
- **Less idle money, second form:** nothing became better by more than chance. No other form is worth a try, because [the idle money is only about 3%](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#why-money-lies-idle) of what the [Agency](../../design/mechanics/domain-model.md#agency-and-agents) spends.

# The Balance report of 2026-12-31

**The Campaign can be won now, but only one time in seven.** The Game designer reads this [Balance report](../mandatory/balance-pass.md#glossary) on the page [Second Balance report](https://claude.ai/artifact/9TaE8GcpbYpUS4DsjkFEZT). Three numbers sum it up, and they have the [Result basis](../mandatory/result-basis.md#glossary) of [all Balance targets](#balance-targets):

| [Balance target](../mandatory/balance-pass.md#glossary) | Wanted | Measured | In the first Balance report |
| --- | --- | --- | --- |
| [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | At least 80% | 15% | 0% |
| [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) | At most 20% | 34% | 42% |
| [Response Missions of level 3 that are Won](../mandatory/balance-pass.md#response-missions-of-level-3-that-are-won) | At least 50% | 37% | 7% |

## Method

Everything that was played is kept under a name, so each number can be counted again. "The middle" always means the median, and "level" means the [Faction operation level](../../design/mechanics/factions.md#glossary). "Now" is the game at commit `fcf40d9`, and "before" is the game of the [first Balance report](balance-pass-2026-12-29.md#the-balance-report-of-2026-12-29), `29c1aba`.

### What had changed

Four changes lie between the two Balance reports, and the Game designer had decided all of them:

- **The first Missions teach the most:** [the first five Missions of an Agent](../../../derived/formulas.md#growth--each-mission-survived) bring more [Attribute points](../../design/mechanics/attributes.md#glossary) than the later ones.
- **New Agents are better, and they differ:** they begin at an [Average level](../../design/mechanics/attributes.md#glossary) of 4 on average in place of 3, and [chance decides what each is good at](../../../derived/formulas.md#agents--how-good-a-new-agent-is).
- **Work counts from an average new [Agent](../../design/mechanics/domain-model.md#agency-and-agents):** they earn [30 money a Turn on Contracting, and 10 more for each level above](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn).
- **The money of the Basic Autopilot AI lasts,** as [the study](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#the-money-has-to-last-kept) tells.

One [Balance target](../mandatory/balance-pass.md#glossary) is measured otherwise as well: the Response Missions of level 3 are those of the first 150 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns), and no longer of the first 100. So what stands here as the number of the first Balance report was counted anew for 150 Turns.

### What was approved

The Game designer approved this [Balancing request](../mandatory/balancing.md#glossary) on 2026-12-31, and raised the time from 5 to 20 hours:

| Part | What was asked for | What was used |
| --- | --- | --- |
| Repairs | "I repair the three faults of the Basic Autopilot AI that you agreed to: Armor, idle money, and bankruptcy. Each is tried alone, in at most 3 forms, and goes into the game only if it helps by more than chance." | Three forms for Armor, two for the idle money, and one for the bankruptcy |
| Report | "Then I measure the game and write the new Balance report. I try no other Variants, and any further ideas are only written down." | No Variant |
| Campaigns | "At most 3,000 with Modeled odds, 60 with [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map), and 700 with [Assumed odds](../../design/foundation/variants.md#glossary)." | 2,052, 36, and 600. Of the first, 52 were short and are not kept: they told when [Items](../../design/mechanics/equipment.md#glossary) are unlocked, and what 100 money brings. |
| Single fights | "At most 300 Tactical combats, and only if the kept ones no longer count." | None |
| Time | "At most 5 hours, with one core left free." | 4 h, of which the computer played 2 h 21 min |
| Not included | "The [Match-ups](../../design/ui/screens/values-screen.md#glossary) of Weapons, Armors, and [Explosives](../../design/mechanics/tactical-combat.md#blasts), which take 4 to 5 hours more. The report will say 'not measured' there." | None was played. |

This is level 3 for the Basic Autopilot AI, only for the three repairs, and level 1 for every other [Balance category](../mandatory/balancing.md#glossary).

### What was played

The [Balance pass](../mandatory/balance-pass.md#glossary) itself is `b-7ofw`. What the study of the repairs played besides stands in [its own table](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#method).

| Name | What it is | Game build | Seeds |
| --- | --- | --- | --- |
| `2ipn`, `82qk` | 200 Campaigns each, of at most 400 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns), with [Modeled odds](../mandatory/result-basis.md#modeled-odds) | `2d49566`, with the same code as `fcf40d9` | `one-1` to `one-200`, `two-1` to `two-200` |
| `91e2` | 200 more of them | `fcf40d9` | `7ofw-1` to `7ofw-200` |
| `59oz`, `bova` | 12 Campaigns each, of at most 150 Turns, with 898 [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) in all | `2d49566`, `fcf40d9` | `one-1` to `one-12`, `7ofw-1` to `7ofw-12` |
| 15 [Launches](../../design/ui/screens/autopilot-simulator.md#glossary), each named beside [its result](#what-a-won-mission-costs) | The Limit cases, 40 Campaigns each, of at most 500 Turns, with [Assumed odds](../mandatory/result-basis.md#assumed-odds) | `fcf40d9` | `llv3-1` to `llv3-40` |
| `o-d4o0` | The [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) of the first Balance pass | `4882443` | `odds1` |

## How well the winner was foretold

Nothing that decides a Tactical combat has changed since the first Balance pass, so its Odds sample still counts, and so does its chart:

<!-- visual: gallery -->

| Chart | The chart of 2026-12-29 | What it shows |
| --- | --- | --- |
| Did as many win as should? | [![Two charts beside each other. The five dots of the Combat rating lie above a grey band, and those of the odds within theirs.](../../../images/visuals/balance-pass-2026-12-29/foretold-winner.svg)](balance-pass-2026-12-29.md#how-well-the-winner-was-foretold) | The Odds of a Mission are off by 2 points at most, where 5 are allowed, and the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) by 27, where 10 are allowed. |

### The odds in Campaigns

In the 24 Campaigns with Tactical combats, `59oz` and `bova`, the odds told 95.9% on average, and 96.7% of the 898 Missions were Won. In no group is the gap larger than chance explains:

| The odds told | Missions | Should be Won | Were Won | Chance may shift it by |
| ------------- | -------- | ------------- | -------- | ---------------------- |
| 70% to 80%    | 42       | 76.2%         | 69.0%    | 12.8 points            |
| 80% to 90%    | 90       | 86.4%         | 91.1%    | 7.1 points             |
| 90% to 95%    | 131      | 92.9%         | 95.4%    | 4.4 points             |
| 95% to 99%    | 200      | 97.7%         | 99.0%    | 2.1 points             |
| 99% and more  | 435      | 99.8%         | 99.8%    | 0.4 points             |

### Where the odds are less sure

What the first Balance pass had found still holds, e.g. that the odds are less sure for a single team than for many. Two weaknesses are new:

- **The strongest [Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions):** no Campaign with Tactical combats came to a regional stronghold, an HQ, or an operation of level 5, because each stopped at Turn 150. For these sites the odds rest on 137 Tactical combats of the Odds sample alone, in which no gap was larger than chance explains.
- **Tired Agents:** in [`59oz-5/49`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-5&combat=49) the odds told 99.99%, and the [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) was Lost. Three of the five Agents dropped from [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) before anybody had hurt them. For [the odds](../../../derived/formulas.md#odds-of-a-mission--odds-to-win), 10 points of it make an Agent only 2.4% weaker.

### Campaigns with Modeled odds

They still go like Campaigns with Tactical combats. The Basic Autopilot AI played both with the Baseline values, and no gap is larger than chance makes it with 24 Campaigns:

| After Turn 100, or in the first 150 Turns | 600 Campaigns with Modeled odds | 24 with Tactical combats |
| --- | --- | --- |
| Panic after Turn 100, the middle Campaign | 31% | 34% |
| Panic after Turn 100, on average | 33% | 34% |
| [Serving Agents](../../design/mechanics/agents-spec.md#agent-statuses) after Turn 100 | 65 | 62 |
| Agents on [Recovery](../../design/mechanics/agents-spec.md#assignments) after Turn 100 | 17% | 21% |
| Missions Won, first 150 Turns | 95.8% | 96.7% |
| Agents who died on a Mission, first 150 Turns | 11.8% | 11.3% |
| Response Missions of level 3 that are Won, first 150 Turns | 38% | 37% |
| Response Missions of level 4 that are Won, first 150 Turns | 6% | 10% |

## Balance targets

Panic, the Response Missions of level 3, the Campaigns won, and the fewest Missions Won came closer to their Balance targets. All Campaigns of the game as it is count here. The command `npm run balance:targets` counts only the last run of each kind. It tells 13% of the Campaigns won, 28% Panic, and 39% at level 3, so chance alone moves these numbers by several points.

![Eleven Balance targets in six groups below each other, each on a scale of its own, with the numbers of Now and Before at the right. One is met: Odds of a Mission, largest gap in points. Closest to its wanted range is the Turn of the Victory, 360 beside 250 to 350. Panic after Turn 100 fell from 42% to 34%, and Response Missions of level 3 that are Won rose from 7% to 37%. Campaigns won rose from none to 15%, where at least 80% are wanted. Nobody wears Armor after Turn 100 in most Campaigns. The last row, Victories with at most 70% of the Missions Won, has a single empty square: This one is missing.](../../../images/visuals/balance-pass-2026-12-31/targets.svg 'One Balance target is met, and the most important ones came closer. Where a dot lies on the wide bar, the Balance target is met. The diamond shows where it was in the first Balance report.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Fewest Missions Won | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 600 Campaigns | Basic, by odds of 70% | [Assumed odds](../mandatory/result-basis.md#assumed-odds) | – | Variant, only with [Cheats](../../design/foundation/variants.md#glossary), `fcf40d9` |
| Weapons | – | – | – | Baseline | Baseline, `fcf40d9` |
| Combat rating and Odds of a Mission | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 567 Combats of `o-d4o0` | Baseline | Baseline, `4882443` |
| Panic, Response Missions, and Armor worn | Autopilot run, 24 Campaigns, `59oz` and `bova` | Basic, by odds of 70% | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) | – | Baseline, `fcf40d9` |
| Campaigns won and the two rows of the Victory | Autopilot run, 600 Campaigns, `2ipn`, `82qk`, and `91e2` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `fcf40d9` |
| Diamonds, In the first Balance report | Autopilot run, 640, 12, and 200 Campaigns | Basic, as it was then | [Assumed odds](../mandatory/result-basis.md#assumed-odds), [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), and [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, of 2026-12-29, `29c1aba` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Wide grey bar, Wanted | The range in which the value should lie | [Balance targets](../mandatory/balance-pass.md#balance-targets) |
| Orange dot, Measured, missed, or blue dot, Measured, met | What came out. For Panic and for the Armor worn it is the middle one of the 24 Campaigns with Tactical combats. | Counted in what the Result basis names. The question mark after each name leads to the exact definition. |
| Diamond, In the first Balance report | The same Balance target on 2026-12-29. It is missing where the number has not changed, and where there was none. | [The first Balance report](balance-pass-2026-12-29.md#balance-targets). It said 0% for the Response Missions of level 3, because it counted 100 Turns. The diamond shows what its Campaigns `i273` give for 150. |
| White ring, [No aftermath](../../design/foundation/variants.md#glossary) | The fewest Missions Won when no Mission ever costs anybody anything | The same Limit cases, played with No aftermath |
| Thin line above a scale, How far chance may shift it | In 95 of 100 cases the truth lies within it. | [From how much was played](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share). It is missing where the command works out none. |
| Squares | One for each pair of Weapons of which one costs more. Filled means that the pair breaks the rule, and dim that it was not measured. The last row has a single square, for the one Victory that is wanted. | The values themselves |
| Axis of each row | The lowest and the highest number of its own scale. The scales differ, so a dot says something only beside its own grey bar. | – |

<!-- visual: numbers -->

| Balance target | Group | Scale | Wanted | Measured | In the first Balance report | Chance | Result | Otherwise |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Combat rating, largest gap in points](../mandatory/balance-pass.md#combat-rating-largest-gap-in-points) | Combat rating | 0 to 40 | At most 10 | 27 points | 27 points | 15 to 39 | Missed | – |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | 28 pairs | None | 5 of 28 | 5 of 28 | – | Missed | – |
| [Odds of a Mission, largest gap in points](../mandatory/balance-pass.md#odds-of-a-mission-largest-gap-in-points) | Odds of a Mission | 0 to 40 | At most 5 | 2 points | 2 points | 0 to 16 | Met | – |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | 28 pairs | None | – | – | – | Not measured | – |
| [Fewest Missions Won with which a Victory is possible](../mandatory/balance-pass.md#fewest-missions-won-with-which-a-victory-is-possible) | What a Campaign allows | 0 to 100% | At most 70% | 90% | 100% | – | Missed | 60% with No aftermath |
| [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) | First 150 Turns | 0 to 100% | At most 20% | 34% | 42% | 25% to 39% | Missed | – |
| [Response Missions of level 3 that are Won](../mandatory/balance-pass.md#response-missions-of-level-3-that-are-won) | First 150 Turns | 0 to 100% | At least 50% | 37% | 7% | 31% to 44% | Missed | – |
| [Agents who wear Armor after Turn 100](../mandatory/balance-pass.md#agents-who-wear-armor-after-turn-100) | First 150 Turns | 0 to 100% | At least 50% | 0% | 0% | – | Missed | – |
| [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | Whole Campaigns | 0 to 100% | At least 80% | 15% | 0% | 12% to 18% | Missed | – |
| [Turn of the Victory](../mandatory/balance-pass.md#turn-of-the-victory) | Whole Campaigns | 0 to 500 | 250 to 350 | 360 | – | 351 to 371 | Missed | – |
| [Victories with at most 70% of the Missions Won](../mandatory/balance-pass.md#victories-with-at-most-70-of-the-missions-won) | Whole Campaigns | 1 Victory | At least one | 0 | 0 | – | Missed | – |

What probably keeps each of them from being met:

<!-- visual: verdicts good="Met" bad="Missed" -->

| Balance target | Group | Result | Likely cause |
| --- | --- | --- | --- |
| [Combat rating, largest gap in points](../mandatory/balance-pass.md#combat-rating-largest-gap-in-points) | Combat rating | Missed | It promises even odds for equal Combat ratings, and nothing about it has changed. |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | Missed | The Combat rating weighs Weapons otherwise than Tactical combats do. |
| [Odds of a Mission, largest gap in points](../mandatory/balance-pass.md#odds-of-a-mission-largest-gap-in-points) | Odds of a Mission | Met | – |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | Not measured | No [Match-up run](../../design/ui/screens/values-screen.md#glossary) was part of the request. |
| [Fewest Missions Won with which a Victory is possible](../mandatory/balance-pass.md#fewest-missions-won-with-which-a-victory-is-possible) | What a Campaign allows | Missed | [Even a Won Mission costs a lot](#what-a-won-mission-costs): Agents who die or recover are missing at the next Mission site. |
| [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) | First 150 Turns | Missed | Mission sites of levels 3 and 4 [come up before anybody can win them](#the-factions-are-still-ahead). |
| [Response Missions of level 3 that are Won](../mandatory/balance-pass.md#response-missions-of-level-3-that-are-won) | First 150 Turns | Missed | The same: with Modeled odds 9% of those until Turn 100 are Won, and 59% of those after it. |
| [Agents who wear Armor after Turn 100](../mandatory/balance-pass.md#agents-who-wear-armor-after-turn-100) | First 150 Turns | Missed | [Armor costs too much for what it does](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#why-it-hardly-ever-buys-armor), and the Basic Autopilot AI is right not to buy it. |
| [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | Whole Campaigns | Missed | 54% are lost by Panic, and 27% by [an operation of level 5](#the-first-operation-of-level-5). |
| [Turn of the Victory](../mandatory/balance-pass.md#turn-of-the-victory) | Whole Campaigns | Missed | Close. Whoever has grown strong [only waits for research](#who-has-grown-strong-waits-for-research). |
| [Victories with at most 70% of the Missions Won](../mandatory/balance-pass.md#victories-with-at-most-70-of-the-missions-won) | Whole Campaigns | Missed | The Victory with the fewest had 91% of its Missions Won. The Basic Autopilot AI goes only where the odds are 70%, so it seldom loses one. |

None of the 21 pairs of Armor is rated in the wrong order, as before. Whether the one that costs more wins less was not measured either. [Explosives](../../design/mechanics/tactical-combat.md#blasts) have no pairs, because a Player can buy only the Frag grenade.

## Why the targets are missed

The Agency grows faster than before, but the Factions still come first. The second cause is still what a Won Mission costs. Beside them stand chance with the Factions, and the long wait for research at the end.

### The Factions are still ahead

The first Mission site of level 3 comes up at Turn 52, and the first one is Won at Turn 108. In the first Balance report there were about 80 Turns between them, and now there are 56. At level 4 there are 70, where before nobody ever Won one.

![The Combat rating of the Agency beside what the Missions of each operation level need, by Turn of the Campaign. What they need are three bands: Level 2, from Turn 27 on, Level 3, from Turn 52 on, and Level 4, from Turn 82 on. The line of the Deployable Agents enters the band of level 3 at about Turn 83 and does not reach the one of level 4. Two dots on it say First one Won at Turn 56 and First one Won at Turn 108. The same before is a thin line, less than half as high from Turn 20 on. The line of All Agents lies more than twice as high as the one of the Deployable Agents.](../../../images/visuals/balance-pass-2026-12-31/ahead-of-the-agency.svg 'Until about Turn 83 the Deployable Agents are too weak for any Mission of level 3. Each band is the Combat rating that wins every second Mission of its level, drawn from the Turn on in which the first one comes up.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Thick lines, dots, and where each band begins | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 600 Campaigns, `2ipn`, `82qk`, and `91e2` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, `fcf40d9` |
| Thin line, The same before | Autopilot run, 200 Campaigns, `i273` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, of 2026-12-29, `29c1aba` |
| Height of the bands | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), of the Odds sample `o-d4o0` | Baseline | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Thick blue line, Deployable Agents | The [Combat rating](../../../derived/formulas.md#combat-rating--combat-rating-of-a-side) of all [Deployable Agents](../../../derived/formulas.md#deployable-agent) together. Each point is the median over five Turns and over the Campaigns that still go on. | Kept at the end of each Turn of the 600 Autopilot runs |
| Thin blue line, The same before | The Deployable Agents of the first Balance report | [Its own chart](balance-pass-2026-12-29.md#the-factions-are-far-ahead-of-the-agency) |
| Grey line, All Agents | All [Serving Agents](../../design/mechanics/agents-spec.md#agent-statuses), wherever they are, rated in the same way | The same 600 Autopilot runs |
| Orange bands | The Combat rating with which every second [Response Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of a level is Won, from its weakest Mission site to its strongest | 1.35 times the Combat rating of the [Enemies](../../design/mechanics/domain-model.md#combatants) there, which the Odds sample had shown. A band is rough, because the Combat rating itself is off by up to 27 points. |
| Blue dots | When the first Response Mission of a level was Won, as the median of those Campaigns that Won one | The same 600 Autopilot runs |
| Axis below | Turn of the Campaign | 482 of the 600 Campaigns go on after Turn 150, so the right end shows only those that lasted. |
| Axis at the left | Combat rating, each step twice the one below | – |

<!-- visual: numbers -->

| Response Mission sites | First one, middle | First one Won, middle | Campaigns in which one was Won | Combat rating with which every second one is Won |
| --- | --- | --- | --- | --- |
| Operation level 2 | Turn 27 | Turn 56 | 599 of 600 | 630 to 1,530 |
| Operation level 3 | Turn 52 | Turn 108 | 556 of 600 | 2,560 to 6,180 |
| Operation level 4 | Turn 82 | Turn 152 | 299 of 600 | 10,400 to 13,100 |

<!-- visual: numbers -->

| Turn | Combat rating of all Agents | Combat rating of the Deployable Agents | Deployable Agents before |
| ---- | --------------------------- | -------------------------------------- | ------------------------ |
| 5    | 581                         | 205                                    | 57                       |
| 10   | 861                         | 317                                    | 61                       |
| 15   | 1,421                       | 402                                    | 186                      |
| 20   | 1,741                       | 676                                    | 302                      |
| 25   | 1,844                       | 724                                    | 317                      |
| 30   | 1,971                       | 658                                    | 228                      |
| 35   | 2,417                       | 801                                    | 254                      |
| 40   | 2,892                       | 904                                    | 270                      |
| 45   | 3,269                       | 1,047                                  | 304                      |
| 50   | 3,722                       | 1,161                                  | 346                      |
| 55   | 4,068                       | 1,278                                  | 409                      |
| 60   | 4,405                       | 1,479                                  | 457                      |
| 65   | 4,876                       | 1,699                                  | 498                      |
| 70   | 5,424                       | 1,863                                  | 577                      |
| 75   | 6,143                       | 2,174                                  | 665                      |
| 80   | 6,765                       | 2,389                                  | 784                      |
| 85   | 7,272                       | 2,653                                  | 944                      |
| 90   | 8,002                       | 2,923                                  | 1,165                    |
| 95   | 8,681                       | 3,268                                  | 1,292                    |
| 100  | 9,430                       | 3,769                                  | 1,423                    |
| 105  | 10,308                      | 4,102                                  | 1,551                    |
| 110  | 10,963                      | 4,531                                  | 1,660                    |
| 115  | 11,758                      | 4,797                                  | 1,747                    |
| 120  | 12,399                      | 5,207                                  | 2,141                    |
| 125  | 12,830                      | 5,324                                  | 2,311                    |
| 130  | 13,270                      | 5,392                                  | 2,611                    |
| 135  | 14,002                      | 6,100                                  | 2,654                    |
| 140  | 14,786                      | 6,575                                  | 2,905                    |
| 145  | 15,824                      | 6,807                                  | 3,068                    |
| 150  | 16,674                      | 7,127                                  | 3,422                    |

### How much stronger the Agents would have to be

The Combat rating is a rough measure, so the odds were asked as well. In Turns 51 to 75 the Deployable Agents would have to be 2.6 times as strong for a Mission of level 3, and 6.5 times for one of level 4. In the first Balance report it was 7 and 18 times.

![A grid of four rows and six columns. The rows are the Faction operation level of the Response Mission site, and the columns are the Turns in which it came up. Blue cells, where the Agents are strong enough, fill Level 1, Level 2 from Turn 51 on, and Level 3 from Turn 101 on. All others are orange, i.e. the Agents are too weak: at Level 4 up to Turn 150.](../../../images/visuals/balance-pass-2026-12-31/how-much-stronger.svg 'The Agents are strong enough for level 3 only after Turn 100, and for level 4 not even at Turn 150. Each cell says how many times as strong the Deployable Agents would have to be, and how many of these Mission sites were Won.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | Autopilot run, 600 Campaigns, `2ipn`, `82qk`, and `91e2` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `fcf40d9` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Upper number, e.g. "2.6 times" | How many times as strong the Deployable Agents would have to be, so that the odds are the 70% with which the Basic Autopilot AI sets out. It is the median over the Mission sites that came up in these Turns. | Worked back from the [Odds of a Mission](../../../derived/formulas.md#odds-of-a-mission--odds-to-win) that the strongest Deployable Agents had there. The Autopilot run keeps these odds for each Mission site. |
| Lower number, e.g. "18% Won" | How many of these Mission sites ended in a Won Mission | Counted in the same Autopilot runs |
| Colour | Blue means strong enough: Up to 0.75 times, or Up to 1. Orange means too weak: Up to 1.6, Up to 3, or More than 3. | The upper number |
| Dash | Fewer than ten Mission sites came up. | – |
| Rows | Faction operation level of the [Response Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) | – |
| Columns | Turns in which it came up | – |

<!-- visual: numbers -->

| Response Mission sites | Turns 1 to 25 | Turns 26 to 50 | Turns 51 to 75 | Turns 76 to 100 | Turns 101 to 125 | Turns 126 to 150 |
| --- | --- | --- | --- | --- | --- | --- |
| Level 1 | 0.4 times, 89% Won | 0.3 times, 88% Won | 0.2 times, 94% Won | 0.1 times, 97% Won | 0.1 times, 98% Won | 0.1 times, 97% Won |
| Level 2 | 1.7 times, 13% Won | 1.2 times, 28% Won | 0.8 times, 57% Won | 0.5 times, 79% Won | 0.3 times, 91% Won | 0.3 times, 94% Won |
| Level 3 | 5.5 times, 0% Won | 4.5 times, 0% Won | 2.6 times, 0% Won | 1.6 times, 18% Won | 0.9 times, 49% Won | 0.7 times, 70% Won |
| Level 4 | – | 9.9 times, 0% Won | 6.5 times, 0% Won | 3.7 times, 0% Won | 2.2 times, 1% Won | 1.5 times, 14% Won |

### Better play would save 1 of 39 points of Panic

The values are the cause, and not the play. Until Turn 100 the Mission sites that Expired bring 38.8 points of Panic to a Campaign. Only for 1 of these points a team was ready that would have won. For all others the Agency was too weak, or its Transport too small. These are averages over the 600 Campaigns with Modeled odds, and the lowest row that fits a Mission site counts:

| Why nobody went | Mission sites | Points of Panic | Of all |
| --- | --- | --- | --- |
| The [Transport cap](../../design/mechanics/domain-model.md#agency-and-agents) was smaller than the team that the Mission site asks for | 2.9 | 20.6 | 53% |
| There were enough Agents, but they were too weak | 3.6 | 11.9 | 31% |
| Too few Agents were Deployable | 1.4 | 5.3 | 14% |
| A team that would win went to another Mission site | 0.4 | 0.5 | 1% |
| The odds were good, but the team was smaller than one Agent for two Enemies, and the Basic Autopilot AI sends none like that | 0.3 | 0.5 | 1% |

### Where Panic comes from

Levels 1 and 2 bring 7.1 points of Panic, where it was 13.7 before. Levels 3 and 4 bring 32.7 points, and before it was 32.5. So the stronger Agents have taken away the part that they could reach, and for the rest they still come too late.

![Where the Panic after Turn 100 comes from, bar below bar. Operation levels 1 and 2 add little. Operation level 3 adds 18.5 points and Operation level 4 adds 14.2. Won Initiative Missions take 6.3 points away again, and After Turn 100 it stands at 33.5%. Wanted: at most 20%.](../../../images/visuals/balance-pass-2026-12-31/panic-by-cause.svg 'Mission sites of levels 3 and 4 bring 82% of the Panic. The average of the 24 Campaigns with Tactical combats.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | Autopilot run, 24 Campaigns, `59oz` and `bova` | Basic, by odds of 70% | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 566 Combats until Turn 100 | – | Baseline, `fcf40d9` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Orange bars | The points of [Panic](../../../derived/formulas.md#panic--panic-after-a-turn) that the Response Mission sites of one level brought until Turn 100, whether they Expired or their Mission was Lost | The average of the 24 Autopilot runs. Lost Missions brought 0.6 points of it, and Expired Mission sites the rest. |
| Blue bar | The points that Won Initiative Missions took away | The same Autopilot runs |
| Grey bar | The sum. Its average is 33.5%, and the middle Campaign stands at 34%. | The same Autopilot runs |
| Dashed line | The Balance target, at most 20% | [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) |
| Axis below | Panic, added up from cause to cause. The length of a bar is what the cause adds, and the right end is the Panic so far. | 1 point is 1% of Panic. |
| Axis at the left | The causes, and not the order of time | – |

<!-- visual: numbers -->

| What moved Panic        | Points | In the first Balance report |
| ----------------------- | ------ | --------------------------- |
| Operation level 1       | +0.8   | +2.6                        |
| Operation level 2       | +6.3   | +11.1                       |
| Operation level 3       | +18.5  | +15.8                       |
| Operation level 4       | +14.2  | +16.7                       |
| Won Initiative Missions | −6.3   | −6.0                        |
| After Turn 100          | 33.5   | 40.2                        |

### An Expired Mission site costs twice

A Response Mission site of level 2, 3, or 4 that Expires brings Panic. It also lowers the [funding](../../../derived/formulas.md#money-and-funding--funding-after-a-turn) by 10, 25, or 50 in every Turn from then on. In the 600 Campaigns with Modeled odds this takes 196 of funding away until Turn 100, which adds up to 5,500 money by then. That is 30% of what the Agency spends on Agents, [Upgrades](../../design/mechanics/domain-model.md#agency-and-agents), and Items in this time.

After Turn 100 the Campaigns that are won later have 234 of funding, and those that are lost 110. Nothing else tells the two apart so well. In 83 of 100 pairs of a won and a lost Campaign the won one has more funding. For the strength of the [Strike team](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) it is 78, and for Panic 79.

### Chance with the Factions

How many Mission sites of levels 3 and 4 come up until Turn 100 is chance, and it decides more than anything else. Nearly half of the Campaigns have so few that one in four is won. In the unluckiest three of ten it is one in seventeen. E.g., in [`bova-10`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-10) Panic stood at 80% after Turn 100, although only one Mission had been Lost.

Counted in the 600 Campaigns with Modeled odds. A Mission site of level 3 threatens 5 points of Panic, and one of level 4 threatens 10, whether it was Won or not:

| Threatened by levels 3 and 4 until Turn 100 | Campaigns | Won | Lost by Panic | Lost by an operation of level 5 | Panic after Turn 100, the middle one |
| --- | --- | --- | --- | --- | --- |
| 0 to 20 points | 98 | 23% | 28% | 44% | 15% |
| 25 to 30 points | 169 | 24% | 38% | 32% | 26% |
| 35 to 40 points | 158 | 11% | 61% | 26% | 35% |
| 45 points and more | 175 | 6% | 78% | 15% | 49% |

### The first operation of level 5

A Campaign ends when nobody stops an operation of level 5. In 296 of the same 600 Campaigns one came up, in the middle at Turn 180, and in 149 of them the first one was not stopped. The later it comes, the better the Agency is prepared:

| The first operation of level 5 comes up in | Campaigns | This Mission is Won | The Campaign is won |
| ------------------------------------------ | --------- | ------------------- | ------------------- |
| Turn 160 or before                         | 53        | 6%                  | 4%                  |
| Turns 161 to 180                           | 95        | 27%                 | 17%                 |
| Turns 181 to 200                           | 55        | 71%                 | 35%                 |
| Turns 201 to 230                           | 44        | 80%                 | 43%                 |
| Turn 231 or later                          | 49        | 90%                 | 59%                 |

E.g., [`91e2-151`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-065633-91e2-151) had 3% Panic after Turn 100 and 147 Agents by Turn 145, where most others were far worse off. Its first operation of level 5 came up at Turn 146 and ended it.

### Who has grown strong waits for research

In 158 of the same 600 Campaigns a regional stronghold was Won, in the middle at Turn 193. From then on the Agents are strong enough for every Mission site up to the Victory, and yet it takes 166 more Turns. In 87% of these Turns the Agency only waits for an [Investigation](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions).

The Basic Autopilot AI puts at most 6 Agents on each Investigation, while about 45 others are on [Standby](../../design/mechanics/agents-spec.md#assignments) or in [Training](../../design/mechanics/agents-spec.md#assignments). In the meantime 47 of the 158 Campaigns are lost, and 20 are not over at Turn 400. Here the play is the cause, and not the values.

### What the Agents do, and where the money goes

On average over the same 600 Campaigns:

- **Agents in Turns 26 to 100:** 35% are on [Contracting](../../design/mechanics/agents-spec.md#assignments), 17% on Recovery, 25% on Standby or in Training, 11% [In transit](../../design/mechanics/domain-model.md#agency-and-agents), 7% on an Investigation, and 5% on a Mission. So only about one in four could set out when a Mission site comes up.
- **Money until Turn 100:** Contracting brings 33,900, funding 11,600, and Missions 9,300. The upkeep takes 35,700, Upgrades 11,400, new Agents 3,400, [Ammo](../../design/mechanics/combat.md#ammo) 1,400, Explosives 1,000, Weapons 700, and Armor 200.
- **The Upgrades of that time:** places for Agents for 5,200, places in Transport for 3,400, and a faster recovery of [Health](../../design/mechanics/attributes.md#glossary) for 2,700.

### What a Won Mission costs

In the [Limit cases](../mandatory/balance-pass.md#limit-cases) the share of the Missions Won is set beforehand, and everything else is played as usual. With a [Modeled aftermath](../mandatory/result-basis.md#what-becomes-of-the-agents) far fewer Campaigns are won than with [No aftermath](../mandatory/result-basis.md#what-becomes-of-the-agents), because Agents who die or recover are missing at the next Mission site, which then Expires.

![The number of Campaigns won of 40, by the Share of the Missions Won. With No aftermath it rises from none at 50% over 29 of 40 at 80% to all at 100%. With a Modeled aftermath it is 1 of 40 at 80%, 5 at 90%, and 21 at 100%. The same before was a little higher with No aftermath, and about as high with a Modeled aftermath.](../../../images/visuals/balance-pass-2026-12-31/won-mission-costs.svg 'With 80% of the Missions Won, 1 of 40 Campaigns ends in Victory, and with No aftermath it would be 29. The thin lines are those of the first Balance report.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Thick lines | Autopilot run, 40 Campaigns for each dot | Basic, by odds of 70% | [Assumed odds](../mandatory/result-basis.md#assumed-odds) | – | Variant, only with [Cheats](../../design/foundation/variants.md#glossary), `fcf40d9` |
| Thin lines, The same before | Autopilot run, 40 Campaigns for each point | Basic, by 120% of the Combat rating | [Assumed odds](../mandatory/result-basis.md#assumed-odds) | Baseline, only to choose the Missions | Variant, only with Cheats, `792cb69` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue line and dots, No aftermath | How many of 40 Campaigns are won when no Mission ever costs anybody anything | For each Mission a number was drawn and compared with the share below. The strength of the team does not matter for it. |
| Orange line and dots, [Modeled aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) | The same, where each Mission costs what a Tactical combat of this very team would have cost with this end | [What becomes of the Agents](../mandatory/result-basis.md#what-becomes-of-the-agents), drawn from the 2,860 Tactical combats of the Odds sample `o-d4o0` |
| Thin lines, The same before | Both in the first Balance report | [Its own chart](balance-pass-2026-12-29.md#what-a-won-mission-costs). There a strong team lost as many Agents as a weak one. |
| Axis below | Share of the Missions Won, of those to which a team went | Set beforehand, and not measured. Mission sites to which nobody went do not count. |
| Axis at the left | Campaigns won, of 40 | Counted at the end of whole Campaigns. Chance may move a dot in the middle by about 6. |

<!-- visual: numbers -->

| Missions Won             | 50%       | 60%       | 70%        | 80%        | 90%        | 100%       |
| ------------------------ | --------- | --------- | ---------- | ---------- | ---------- | ---------- |
| No aftermath             | 0, `d715` | 5, `0j5x` | 14, `in5r` | 29, `zfls` | 37, `qquy` | 40, `0p2h` |
| Modeled aftermath        | 0, `qqen` | 0, `7won` | 0, `na04`  | 1, `8z9v`  | 5, `ghl4`  | 21, `ejnf` |
| No aftermath before      | 0         | 6         | 19         | 33         | 36         | 40         |
| Modeled aftermath before | 0         | 0         | 0          | 0          | 1          | 19         |

Even when every Mission was Won with a Modeled aftermath, only 82% of the Mission sites were, because nobody went to the others. With No aftermath it was 93%, and the Victory came at Turn 218 in place of 339.

With no Mission Won and No aftermath (`llv3`), the middle Campaign ends at Turn 121, 25 of 40 by Panic and the others by money below zero. With a Modeled aftermath (`4up9`) it ends at Turn 67, and 39 of 40 by money. With every Mission Won by a single Agent and No aftermath (`lmnw`), all 40 end in Victory, in the middle at Turn 215.

## What was tried and given up

The [study of the three repairs](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md) tells what each form did, and why. Two of its charts say most of it:

<!-- visual: gallery -->

| Chart | The chart of the study | What it shows |
| --- | --- | --- |
| How do the Campaigns end? | [![Eight bars, each divided by how the Campaigns ended](../../../images/visuals/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy/how-the-campaigns-end.svg)](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#improvements) | With more Armor, more Campaigns end by Panic. The repair of the money takes the yellow part away, and hardly any more Campaigns are won. |
| What does 100 money bring? | [![Fifteen bars from the longest to the shortest, first the rifle and last the augmented battle suit](../../../images/visuals/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy/strength-for-100-money.svg)](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#why-it-hardly-ever-buys-armor) | For the same money, more places in Transport make the Strike team stronger than any Armor does. |

- **The agent was wrong about Armor.** The first Balance report had said that the Basic Autopilot AI plays badly because it hardly ever buys Armor, and the Game designer agreed to the repair because of that. In truth Armor is too dear, and the Basic Autopilot AI is right not to buy it.
- **A third form for the idle money** was allowed. The agent did not play it, because so little could come of it.
- **Whatever else the Basic Autopilot AI does badly** was only [written down](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#noticed-out-of-scope).

## Suggested changes

None of these was played, because the Game designer wanted no other Variant. The causes are measured, and the effects are worked out on paper or guessed. The first three let the Agency keep up, and the next two are about what the Player can buy. The sixth is about how the Basic Autopilot AI plays, and the last two are about Tactical combats.

<!-- visual: cards old="Today" new="Suggested" -->

| Nr | Change | Today | Suggested | Why | What it should bring | How sure | To be measured again |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Let the Factions grow more slowly: `lasts_turns` of the [Faction activity levels](../../design/mechanics/factions.md#factionactivitylevel) from Faint to War | 20 to 30 Turns | 25 to 40 | At level 3 the first Mission site comes at Turn 52 and the first one is Won at Turn 108. At level 4 it is Turn 82 and Turn 152. No other suggestion gives the Agency that much time. | Panic after Turn 100 falls from 33% to about 18%. The first operation of level 5 comes at about Turn 235 in place of 180. Until Turn 100 there are 22 Response Mission sites in place of 24, and more of them are of levels 1 and 2. | Sure of the cause. The number is worked out on paper. | Campaigns |
| 2 | Let an Expired or Lost Response Mission cost less funding | 10, 25, and 50 at levels 2, 3, and 4 | 0, 5, and 10, with the same Panic as today | [It tells the won Campaigns from the lost ones better than anything else](#an-expired-mission-site-costs-twice), and it goes away at Mission sites where nobody could have won. So whoever has bad luck early stays poor. | Of the Response Missions of level 3, 48% are Won in place of 41%, and Panic falls by 1.2 points. Teams are up to 1.2 times as strong after Turn 100. | Sure of the cause. The numbers are guesses. | Campaigns |
| 3 | Let Agents recover faster: `health_recovery_pct_per_turn` | 2%, and 1% more with each Upgrade | 4%, and 1% more with each Upgrade | [Without an Upgrade](../../../derived/formulas.md#recovery), somebody who has lost half of their Health is away for 25 Turns. When the Basic Autopilot AI bought the Upgrade later than today, it won 23 of 200 Campaigns in place of 35, which chance alone does one time in eleven. | About a fifth more Agents could set out in the first 100 Turns. Panic falls by 2.0 points, and 45% at level 3 are Won. | Sure of the cause. The number is a guess. | Campaigns |
| 4 | Unlock the rifle and the ballistic vest one step earlier | By interrogating a Lieutenant, at about Turn 84 | By interrogating a Handler, at about Turn 38. The augmented rifle and the reinforced ballistic vest stay with the Lieutenant. | Until Turn 84 there are only two new things to buy: a padded jacket, which is not worth its price, and from about Turn 70 on Frag grenades. A rifle for 30 money makes an Agent 1.15 times as strong as a combat pistol does. | Little for the Balance targets: Panic falls by 1.2 points. It is for the Player, who gets something new in the first half of a Campaign. | Sure of the Turns. That it is more fun is an opinion. | Campaigns |
| 5 | Cut the price of Armor to a third | Padded jacket 50 money, ballistic vest 200, reinforced ballistic vest 270, Tactical armor 500, battle suit 1,200, reinforced battle suit 2,100, augmented battle suit 4,000 | 20, 70, 90, 170, 400, 700, and 1,300 | [For the same money](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md#why-it-hardly-ever-buys-armor), another place in Transport adds 2.8 times as much strength as a ballistic vest does. | At Turn 100 Armor becomes about as good a purchase as a higher Transport cap, so half of the Agents could wear some soon after. Panic hardly changes. | Sure that Armor is too dear. The prices are worked out on paper. | Campaigns, and what each purchase is worth |
| 6 | Let the Basic Autopilot AI put more Agents on research once it is strong: its [Tuning parameter](../../design/autopilot-ais/basic-autopilot-ai.md#tuning-parameters) Late research team size | 6 Agents on each Investigation | 20 | [It only waits for research](#who-has-grown-strong-waits-for-research) while about 45 Agents are idle, and 20 Agents [research 2.9 times as fast](../../../derived/formulas.md#investigations). A Player would send them. | The Victory comes at about Turn 259 in place of 360, and up to 21% of the Campaigns are won. | Sure of the cause. The same way of counting tells 18% for today, where 15% came out, so it promises a little too much. | Campaigns |
| 7 | Let the Combat rating take its numbers from the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary), for Weapons, Armor, and Explosives | [What each Item is worth](balance-pass-2026-12-29.md#what-each-item-is-worth) today | What each Item is worth by the Tactical combats, in the same table | It rates e.g. a combat pistol higher than a rifle, and the Player sees it on every Item and every Agent. | The largest gap would be 6 points in place of 27, with 2 pairs of Weapons in the wrong order in place of 5. | Sure. It was checked on paper with the 567 Tactical combats of the test. | About 500 Tactical combats, since a side goes by the Combat rating when it retreats |
| 8 | Repair three things about Tactical combats together | The laser rifle for 800 money is worse than the laser pistol for 300. Agents go on shooting at an Enemy who has moved away unseen. The odds take exhaustion too lightly. | The laser rifle gets a [Burst](../../design/mechanics/tactical-combat.md#shots) and costs 450 money. The Tactical AI gives up a place at which it has shot for a whole [Phase](../../design/mechanics/combat.md#combat-rounds-and-results) in vain. The Odds model learns from teams that set out tired. | Each of the three makes the Odds sample stale. So they are best done together, once the Balance targets for whole Campaigns are met. | Nothing for whole Campaigns that the agent could foretell. The Balance target for pairs of Weapons comes closer. | Sure of all three faults | Everything that is fought, about three hours of the computer, and then Campaigns |

### What they would bring on paper

No Campaign was played for this table. The agent took each of the 24,718 Response Mission sites of the 600 Campaigns with Modeled odds, and worked out what would have become of it, had the Agents been stronger or the Mission site come later. The suggestions about Armor and about research are left out, because they hardly change anything until Turn 150.

| What is changed | Panic after Turn 100, on average | Response Missions of level 3 that are Won |
| --- | --- | --- |
| Nothing. The Campaigns themselves gave 33% and 38%. | 33% | 41% |
| Suggestion 1, slower Factions | 18% | 44% |
| Suggestion 2, less funding lost | 31% | 48% |
| Suggestion 3, faster Recovery | 31% | 45% |
| Suggestion 4, earlier rifles | 31% | 43% |
| Suggestions 1 and 2, slower Factions and less funding lost | 17% | 51% |
| Suggestions 1 to 3, with faster Recovery as well | 15% | 56% |
| Suggestions 2 to 4, i.e. all but slower Factions | 28% | 55% |
| Agents twice as strong from the first Turn on, only to compare | 23% | 64% |

- **What counts as Won:** a Mission where the odds then reach 70% and enough Agents are Deployable, with a chance of these odds. Every other Mission site brings its points of Panic.
- **Slower Factions:** each Mission site comes 1.3 times as late, because an activity level then lasts 32.5 Turns on average in place of 25.
- **Less funding lost:** the Strike team is stronger by 5% at Turn 50, by 10% at Turn 75, by 18% at Turn 100, and by 25% at Turn 150. In the 600 Campaigns, 10% more money to spend goes with about 10% more strength, of which the agent counted two thirds.
- **Faster Recovery:** half of those on Recovery would be back, so that until Turn 100 there are 1.1 to 1.2 times as many Deployable Agents.
- **Earlier rifles:** everybody is 1.15 times as strong from Turn 45 to Turn 84.
- **How far to trust it:** it was tested once, on the Mission sites of the first Balance report with the Agents of today. It told 32% Panic where 34% came out, and 35% at level 3 where 39% did. Whether it is right when the Factions come later was never tested.

How many Campaigns would be won cannot be worked out in this way. With suggestion 1, slower Factions, the first operation of level 5 would come at about Turn 235, and [59% of the Campaigns in which it comes that late](#the-first-operation-of-level-5) are won today. So the agent guesses that half of all Campaigns would be won with it alone, and more with the next two.

### What became of the first suggestions

Of the [eleven suggestions of 2026-12-29](balance-pass-2026-12-29.md#suggested-changes), two are done, one is dropped, two are no longer needed, and six are still open:

| Suggestion of the first Balance report | What became of it |
| --- | --- |
| 1, slower Factions | Still the most important one. A smaller step is enough now, 25 to 40 Turns in place of 35 to 50, because the Agency grows faster. |
| 2, earlier rifles and ballistic vests | Suggestion 4 above. It moves the Balance targets less than the agent had thought. |
| 3, more to learn from a Mission | Done in another form, which the Game designer chose: [the first five Missions](../../../derived/formulas.md#growth--each-mission-survived) teach more. |
| 4, faster Recovery | Suggestion 3 above |
| 5, Response Mission sites that wait | Dropped. The Game designer said that a single Turn is on purpose. |
| 6, a better Basic Autopilot AI | Done as far as [it helps](#every-variant-that-was-tried) |
| 7, a Combat rating by the Tactical combats | Suggestion 7 above |
| 8, a better laser rifle | Part of suggestion 8 above |
| 9, no more shots at nobody | Part of suggestion 8 above |
| 10, a larger team at the regional stronghold | No longer needed: of 612 tries in the 600 Campaigns 518 were Won. |
| 11, more money for level 3 | No longer needed once less funding is lost. It moved the Balance targets the least. |

## What the changes since the first Balance report have brought

The Game designer had asked for a Balance report of the game with the agreed changes. They were not measured one by one, so the two charts show only what all of them have brought together.

![The number of Campaigns that are not lost yet, of 100, by the Turn of the Campaign. Now it falls from 97 at Turn 130 to half at Turn 167 and to 28 at Turn 200, and at the end 19 are left. In the first Balance report it fell to half at Turn 145 and to none at Turn 198. Wanted: 80 are won.](../../../images/visuals/balance-pass-2026-12-31/not-lost-yet.svg 'Half of the Campaigns now last until Turn 167, and before it was Turn 145. A Campaign that was won counts as not lost.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Blue, Now | Autopilot run, 600 Campaigns, `2ipn`, `82qk`, and `91e2` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `fcf40d9` |
| Grey, In the first Balance report | Autopilot run, 200 Campaigns, `i273` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, of 2026-12-29, `29c1aba` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue line, Now | How many of 100 Campaigns go on after a Turn or have been won | Counted in the 600 Autopilot runs. Of these 91 were won, and 20 were not over at Turn 400. |
| Grey line, In the first Balance report | The same with the game of that day | Its 200 Autopilot runs. None was won. |
| Dashed line, Wanted | The Balance target for [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | Decided by the Game designer |
| Axis below | Turn of the Campaign | Every Autopilot run stops after Turn 400. |
| Axis at the left | Campaigns that are not lost yet, of 100 | – |

<!-- visual: numbers -->

| Turn | Now | In the first Balance report |
| ---- | --- | --------------------------- |
| 0    | 100 | 100                         |
| 10   | 100 | 100                         |
| 20   | 100 | 100                         |
| 30   | 100 | 100                         |
| 40   | 100 | 100                         |
| 50   | 100 | 100                         |
| 60   | 100 | 100                         |
| 70   | 100 | 100                         |
| 80   | 100 | 100                         |
| 90   | 100 | 99                          |
| 100  | 100 | 99                          |
| 110  | 100 | 98                          |
| 120  | 100 | 97                          |
| 130  | 97  | 82                          |
| 140  | 89  | 60                          |
| 150  | 79  | 39                          |
| 160  | 63  | 19                          |
| 170  | 44  | 9                           |
| 180  | 35  | 4                           |
| 190  | 30  | 1                           |
| 200  | 28  | 0                           |
| 210  | 27  | 0                           |
| 220  | 25  | 0                           |
| 230  | 24  | 0                           |
| 240  | 23  | 0                           |
| 250  | 22  | 0                           |
| 260  | 22  | 0                           |
| 270  | 21  | 0                           |
| 280  | 21  | 0                           |
| 290  | 20  | 0                           |
| 300  | 20  | 0                           |
| 310  | 20  | 0                           |
| 320  | 20  | 0                           |
| 330  | 19  | 0                           |
| 340  | 19  | 0                           |
| 350  | 19  | 0                           |
| 360  | 19  | 0                           |
| 370  | 19  | 0                           |
| 380  | 19  | 0                           |
| 390  | 19  | 0                           |
| 400  | 19  | 0                           |

![Four small charts by the Turn of the Campaign, each with one line for Now and one for In the first Balance report. Panic rises to 20% at about Turn 83, and before it was Turn 72. Serving Agents are 65 after Turn 100, and before it was 40. The Combat rating of the Deployable Agents is 3,769 after Turn 100, and before it was 1,423. Money left at the end of a Turn is a little more than before. Wanted: at most 20% Panic after Turn 100.](../../../images/visuals/balance-pass-2026-12-31/course-of-a-campaign.svg 'After Turn 100 the Deployable Agents have 2.6 times the Combat rating of before, and yet Panic passes 20% only ten Turns later. The middle one of the Campaigns that still go on.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Blue, Now | Autopilot run, 600 Campaigns, `2ipn`, `82qk`, and `91e2` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, `fcf40d9` |
| Grey, In the first Balance report | Autopilot run, 200 Campaigns, `i273` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, of 2026-12-29, `29c1aba` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue lines, Now | The median of the Campaigns that still go on. A line ends where fewer than half are left. | The end of every tenth Turn of the 600 Autopilot runs |
| Grey lines, In the first Balance report | The same with the game of that day | Its 200 Autopilot runs |
| Dashed line | Wanted: at most 20% Panic after Turn 100 | [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) |
| Money left at the end of a Turn | What the Agency has not spent. Not all of it is idle, because the Basic Autopilot AI saves for its next Upgrade. | The same Autopilot runs |
| Axes | Below stands the Turn of the Campaign, and at the left what each chart shows. Each has a scale of its own. | – |

<!-- visual: numbers -->

| Turn | Panic | Panic before | Serving Agents | Serving Agents before | Combat rating of the Deployable Agents | Combat rating of the Deployable Agents before | Money left at the end of a Turn | Money left at the end of a Turn before |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 0% | 0% | 11 | 11 | 317 | 61 | 709 | 648 |
| 20 | 0% | 1% | 20 | 20 | 676 | 302 | 993 | 586 |
| 30 | 2% | 3% | 23 | 20 | 658 | 228 | 572 | 1,472 |
| 40 | 4% | 6% | 33 | 29 | 904 | 270 | 939 | 822 |
| 50 | 5.4% | 9% | 37 | 34 | 1,161 | 346 | 1,306 | 1,193 |
| 60 | 8% | 13.5% | 40 | 39 | 1,479 | 457 | 1,403 | 1,294 |
| 70 | 12.4% | 19% | 43 | 40 | 1,863 | 577 | 1,350 | 1,329 |
| 80 | 18.1% | 25.5% | 50 | 40 | 2,389 | 784 | 1,419 | 1,332 |
| 90 | 25% | 34.2% | 60 | 40 | 2,923 | 1,166 | 1,561 | 1,351 |
| 100 | 31.2% | 42.5% | 65 | 40 | 3,769 | 1,423 | 1,701 | 1,276 |
| 110 | 39% | 53.5% | 75 | 40 | 4,531 | 1,668 | 1,810 | 1,305 |
| 120 | 46% | 64% | 78 | 47 | 5,207 | 2,120 | 1,828 | 1,292 |
| 130 | 53% | 74.2% | 80 | 60 | 5,392 | 2,587 | 1,962 | 1,365 |
| 140 | 60% | 79.8% | 85 | 65 | 6,575 | 2,906 | 2,134 | 1,514 |
| 150 | 64.8% | – | 100 | – | 7,127 | – | 2,244 | – |

New Agents survive their first Missions more often, and these teach them more. So there are more Agents, and each is stronger. But the Mission sites of levels 3 and 4 come up as early as before, and so Panic has gained only about ten Turns.

## What makes no sense in the values

Every oddity that [the first Balance report](balance-pass-2026-12-29.md#what-makes-no-sense-in-the-values) names is still there. The agent looked at the values again beside the new Campaigns, and has more to say about three of them:

- **An HQ raid pays 100,000 money when nothing is left to buy.** In the middle won Campaign the Agency has 97,000 money at Turn 300 and 433,000 at the end. Sure.
- **Training is worth even less than before.** The first Mission of an Agent now teaches as much as 40 Turns of it, and from the sixth on a Mission teaches as much as 20. In Turns 26 to 100 one Agent in nine is in Training all the same, because there is nothing better to do. Sure.
- **Outposts can still be raided for ever.** The Basic Autopilot AI raids at most 5 in a Campaign, but nothing keeps a Player from living on the 4,000 money of each. Likely an exploit.

## Surprises, and what is worth watching

The agent had not expected any of these:

- **Nearly every Mission is Won, and the Campaign is lost where nobody goes.** Of the 22,522 Missions in the first 150 Turns of the 600 Campaigns with Modeled odds, 96% were Won. In the same time 14 Response Mission sites of levels 2 to 4 Expired in each Campaign.
- **One Lieutenant decides a raid on an outpost.** In the 24 Campaigns with Tactical combats 8 of 75 raids were Lost. In these, one of the 18 Enemies did 43% of the [Damage dealt](../../design/mechanics/combat.md#combat-rounds-and-results) to the Agents, and in the raids that were Won 30%.
- **Late Missions cost many lives.** Of the Agents who go on a Mission in the first 25 Turns 2% die, in Turns 76 to 100 10%, and in Turns 151 to 200 20%.
- **Armor does protect.** Within the same Tactical combat, 41 Agents with a ballistic vest died where chance alone would have had it for 52, i.e. 22% fewer. With a laser pistol it was 36% fewer, and for the more experienced half of a team 10%.
- **Another agent came to the same numbers.** It got the raw recordings and was not told what the first one believed. It also found what the first one had overlooked: [who has grown strong waits for research](#who-has-grown-strong-waits-for-research).

Three Campaigns are worth watching:

| Name | Why it is worth watching |
| --- | --- |
| [`2ipn-27`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-053204-2ipn-27) | Won after Panic had stood at 98%. At Turn 173 one more ignored Mission site would have ended it. Then the Agency outgrew the Factions and took the last HQ at Turn 374. |
| [`91e2-151`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-065633-91e2-151) | The best start, ended by one Mission. At Turn 149 a team of 60 went to stop the first operation of level 5, and 35 of them died. |
| [`bova-10`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-10) | Bad luck with the Factions, with Tactical combats. 24 Missions were Won and one was Lost, but Mission sites of levels 3 and 4 came up much more often than usual. Panic ended the Campaign at Turn 121. |

Of the 898 Missions with Tactical combats 30 were Lost. These five had the best odds, and what went wrong is a guess from their logs, which `npm run autopilot:read -- <Combat> --log` prints. In all four raids the Lieutenant could still act at the end:

| Combat | Odds | Mission site | Agents against Enemies | What probably went wrong |
| --- | --- | --- | --- | --- |
| [`59oz-5/49`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-5&combat=49) | 99.99% | Foil business extortion, Turn 146 | 5 against 9 | Exhaustion alone took three of the five out, the first after 10 [TU](../../design/mechanics/tactical-combat.md#glossary) and the last after 175. |
| [`bova-4/22`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-4&combat=22) | 97% | Raid outpost, Turn 94 | 18 against 18 | One Lieutenant dealt 247 damage and was not hurt. Nobody wore Armor, and 9 Agents died. |
| [`59oz-11/23`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-11&combat=23) | 97% | Raid outpost, Turn 114 | 17 against 18 | One Lieutenant dealt 280 damage and was not hurt, because no Agent ever shot at them. 6 Agents died. |
| [`bova-9/24`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-9&combat=24) | 94% | Raid outpost, Turn 77 | 11 against 18 | One Lieutenant dealt 354 damage and was not hurt. The Agents beat 14 of the other 17 Enemies, and 6 Agents died. |
| [`bova-5/28`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-5&combat=28) | 93% | Raid outpost, Turn 117 | 10 against 18 | One Lieutenant dealt 287 damage and lost most of their Health. 4 Agents died. |

## Where the time went

The agent worked on the three repairs and on this Balance report from 4:55 to 8:55 on 2026-12-31. The computer played for 2 h 21 min of that, on 12 threads with one core left free.

![What the agent worked on, step by step, and below it What the computer fought and played, as fifteen numbered boxes, by the Time of day on 2026-12-31, Pacific time. The first eleven boxes belong to the study of the repairs, and five of them are yellow, because their forms were dropped. The lowest row shows the Threads of the processor. Available: 30 of 32. Frame: asked for, always 12. Filled: with a job, about 11 with Modeled odds and 9 with Tactical combats.](../../../images/visuals/balance-pass-2026-12-31/time-by-step.svg 'The study of the repairs took 1 h 44 min of the computer, and 42 min 40 s of that went into forms that were dropped. The numbers in the boxes are those of the table of the numbers.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Boxes 1 to 3, before the repairs | Autopilot run, 400 and 12 Campaigns | Basic, before the repairs | [Modeled odds](../mandatory/result-basis.md#modeled-odds), and [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) in the 12 | – | Baseline, `8ae188a` |
| Boxes 4, 6, 8, 13, and 14, the game as it is | Autopilot run, 600 and 24 Campaigns | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds), and [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) in the 24 | – | Baseline, `fcf40d9` |
| Yellow boxes, dropped forms | Autopilot run, 1,000 Campaigns | Basic, in the form that the table names | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `8ae188a` |
| Box 12, kept Tactical combats | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 16 Combats | – | Baseline, `4882443` |
| Box 15, Limit cases | Autopilot run, 600 Campaigns | Basic, by odds of 70% | [Assumed odds](../mandatory/result-basis.md#assumed-odds) | – | Variant, only with [Cheats](../../design/foundation/variants.md#glossary), `fcf40d9` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Grey boxes, What the agent worked on | The steps of the work | Written down to the minute by the agent |
| Blue and yellow boxes, What the computer fought and played | Blue is for the game as it is now or was before, and for this Balance report. Yellow is for forms of the repairs that were dropped. | Recorded by the commands, and shown here to the nearest minute |
| Axis below | Time of day on 2026-12-31, Pacific time. A wide box took long. | The clock of the computer |
| Dashed line, Available: 30 of 32 | The threads that a command may ask for. The other two belong to the core that stays free for the Game designer. | A rule of the commands |
| Frame: asked for | The threads that the command started, always 12 | Set in the commands, because Tactical combats wait for the same memory |
| Filled: with a job | The threads that had a Campaign or a Tactical combat to work on, on average | Recorded by the commands |
| Axis at the left, Threads of the processor | From 0 to 32, only in the lowest row. In the upper two, the height of a box says nothing. | – |

<!-- visual: numbers -->

| Step                  | When         | What the agent worked on                                          |
| --------------------- | ------------ | ----------------------------------------------------------------- |
| Causes                | 4:55 to 5:32 | The causes of the three faults, and the first form of each repair |
| Repairs, form by form | 5:32 to 6:41 | Each form beside the game without it, and then the next one       |
| Publish               | 6:41 to 6:53 | The repair that helps into the game, after all checks             |
| Study                 | 6:53 to 7:11 | The study of the repairs, while the last runs began               |
| Counting              | 7:11 to 7:45 | What the Campaigns tell, and why the Balance targets are missed   |
| Page                  | 7:45 to 8:01 | The page for the Game designer                                    |
| Audit log             | 8:01 to 8:55 | Every number of the page counted once more, and this audit log    |

<!-- visual: numbers -->

| Nr | Name | What the computer did | When | Time | Threads asked for | Threads free | Threads with a job | Threads really got | What became of it |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `wjx6` | Before the repairs, 200 Campaigns with Modeled odds | 5:00 to 5:11 | 11 min 13 s | 12 | – | 11.5 | – | To compare with |
| 2 | `rqib` | Before the repairs, 12 Campaigns with Tactical combats | 5:11 to 5:22 | 11 min 20 s | 12 | – | 9.1 | – | To compare with |
| 3 | `pno1` | Before the repairs, 200 more with other seeds | 5:24 to 5:32 | 8 min 21 s | 12 | – | 11.1 | – | To compare with |
| 4 | `2ipn` | The money has to last, 200 Campaigns | 5:32 to 5:43 | 10 min 39 s | 12 | – | 11.5 | – | In the game |
| 5 | `2rim` | Armor, first form, 200 Campaigns | 5:43 to 5:52 | 9 min 31 s | 12 | – | 10.9 | – | Dropped |
| 6 | `82qk` | The money has to last, 200 more with other seeds | 5:52 to 6:02 | 9 min 41 s | 12 | – | 11.2 | – | In the game |
| 7 | `xzfv` | Armor, second form, 200 Campaigns | 6:02 to 6:11 | 8 min 51 s | 12 | – | 11.0 | – | Dropped |
| 8 | `59oz` | The money has to last, 12 Campaigns with Tactical combats | 6:11 to 6:21 | 10 min 3 s | 12 | – | 9.2 | – | In the game |
| 9 | `aifw` | Armor, third form, 200 Campaigns | 6:21 to 6:29 | 7 min 44 s | 12 | – | 11.0 | – | Dropped |
| 10 | `vfoj` | Idle money, first form, 200 Campaigns | 6:29 to 6:38 | 9 min 11 s | 12 | – | 11.3 | – | Dropped |
| 11 | `z2rh` | Idle money, second form, 200 Campaigns | 6:40 to 6:48 | 7 min 23 s | 12 | – | 10.9 | – | Dropped |
| 12 | – | 16 kept Tactical combats once more, to see how much it helps to play side by side | 6:53 to 6:54 | 1 min 12 s | 12 | 28.0 | 4.7 | 5.7 | In this report |
| 13 | `91e2` | The game as it is, 200 Campaigns with Modeled odds | 6:57 to 7:05 | 8 min 39 s | 12 | 25.1 | 11.1 | 11.5 | In this report |
| 14 | `bova` | The game as it is, 12 Campaigns with Tactical combats | 7:05 to 7:14 | 8 min 19 s | 12 | 27.7 | 9.2 | 10.2 | In this report |
| 15 | – | The 15 Limit cases, 600 Campaigns with Assumed odds | 7:14 to 7:33 | 19 min 10 s | 12 | 25.5 | 9.9 | 10.3 | In this report |

"Threads free" is what the other programs left. Nobody recorded it for the study. "Threads really got" holds the work that Node.js does beside the Campaigns, so it can be more than what had a job.

| Question | Answer |
| --- | --- |
| What was waited for? | Whole Campaigns with Modeled odds took 1 h 31 min, those with Tactical combats 29 min 42 s, and the Limit cases 19 min 10 s. The agent worked beside them, and it never had to wait for the Game designer. |
| What did it bring? | One repair that is in the game, two that are known not to help, and this Balance report. The five dropped forms took 42 min 40 s, i.e. 30% of the time of the computer. |
| Were the estimates wrong? | The agent had told the Game designer 5 hours, about 2 of them for the computer. How the [Campaigns came out](#what-was-foretold-and-what-came-out) it often foretold wrongly, but no run was lost by that. |
| Did the processor work hard enough? | With Modeled odds 11 of 12 threads had a job. With Tactical combats it was 9, because at the end the last long Campaigns went on alone for about 2 minutes. |
| How much did it help to work side by side? | 31.4 kept Tactical combats ended in a minute with 12 threads, and 5.5 with one, i.e. 5.7 times as many. |
| What should change next time? | To work out first what a repair can bring at most would have saved 17 minutes at the idle money. To begin with the Campaigns that take longest would have saved 6 minutes. More than 12 threads may help Campaigns with Modeled odds, because no Tactical combat waits for the memory there, but this was never measured. |

The 36 Campaigns of `rqib`, `59oz`, and `bova` had 1,342 Tactical combats, of which the middle one took 9 s. Foil business extortion took 17% of all their time and Foil VIP assassination 11%, because there a few people look for each other for a long time. These ten took the longest:

| Combat | Mission site | Agents against Enemies | Length in [TU](../../design/mechanics/tactical-combat.md#glossary) | Took |
| --- | --- | --- | --- | --- |
| [`rqib-3/43`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-3&combat=43) | Counter civilian terror, Turn 149 | 72 against 87 | 14,425 | 99 s |
| [`bova-8/31`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-8&combat=31) | Counter civilian terror, Turn 131 | 50 against 87 | 11,509 | 90 s |
| [`59oz-3/43`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-3&combat=43) | Counter civilian terror, Turn 149 | 62 against 87 | 9,773 | 76 s |
| [`bova-5/41`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-070512-bova-5&combat=41) | Counter civilian terror, Turn 149 | 56 against 87 | 9,862 | 74 s |
| [`rqib-4/15`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-4&combat=15) | Foil VIP assassination, Turn 66 | 8 against 7 | 29,077 | 71 s |
| [`rqib-8/17`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-8&combat=17) | Defend against office raid, Turn 79 | 12 against 13 | 13,037 | 68 s |
| [`59oz-1/12`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-1&combat=12) | Foil VIP assassination, Turn 56 | 9 against 7 | 25,061 | 66 s |
| [`rqib-12/20`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-12&combat=20) | Defend against office raid, Turn 96 | 10 against 13 | 12,597 | 60 s |
| [`59oz-10/21`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-10&combat=21) | Defend against office raid, Turn 79 | 12 against 13 | 11,047 | 56 s |
| [`59oz-8/15`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-061047-59oz-8&combat=15) | Defend against office raid, Turn 70 | 13 against 13 | 12,694 | 54 s |

## What was foretold, and what came out

The agent wrote down what it expected before each run. It was right about what had been measured once, and mostly wrong about what a change would do.

| What | Foretold | Came out | How good |
| --- | --- | --- | --- |
| The game before the repairs: Campaigns won, of 200 | 0 to 5 | 28 and 34 | Much too low |
| The same: Campaigns that run out of money, of 200 | About 30 | 9 and 5 | Much too high |
| The same: Response Missions of level 3 that are Won | 5 to 20% | 37% | Too low |
| The same: Turn of the Defeat | About 170 | 165 and 161 | Close |
| Armor, second form: Campaigns won, of 200 | 30 to 40 | 23 | Too high |
| Armor, third form: Campaigns won, of 200 | 30 to 40 | 26 | Too high |
| Idle money, first form: more Campaigns that run out of money, of 200 | At most 3 | 15 | Too low |
| Idle money, second form: Campaigns won, of 200 | 30 to 42 | 37 | Right |
| The game as it is: Campaigns won, of 200 | 32 | 26 | Within chance |
| The same: Turn of the Victory | 357 | 363 | Close |
| The same: lost by Panic, and by an operation of level 5, of 200 | 108 and 55 | 111 and 54 | Right |
| The same: Panic after Turn 100, with Tactical combats | 37% | 28% | Too high, but within chance |
| The same: Response Missions of level 3 that are Won, with Tactical combats | 36% | 39% | Right |
| Limit cases with No aftermath and 90, 80, 70, and 60% of the Missions Won: Campaigns won, of 40 | 40, 38, 26, and 10 | 37, 29, 14, and 5 | Too high |
| Limit cases with a Modeled aftermath and 100, 90, and 80% of the Missions Won: Campaigns won, of 40 | 12, 3, and 0 | 21, 5, and 1 | Too low |

## What the agent decided

The Game designer had left these open, and may want one of them otherwise:

| In the game | How it is now |
| --- | --- |
| Which repair is in it | Only the one that makes the money last. It wins no more Campaigns. But it does what it was made for by more than chance, and nothing became clearly worse. |
| How far the Basic Autopilot AI looks ahead at its money | 10 Turns. It is a new [Tuning parameter](../../design/autopilot-ais/basic-autopilot-ai.md#tuning-parameters), the [Money outlook](../../design/autopilot-ais/basic-autopilot-ai.md#glossary), so it can be changed on the [Values screen](../../design/ui/screens/values-screen.md). |
| When it Dismisses Agents | Only when the money does not last although everybody works who can. It begins with the weakest. These are about 3 in each Campaign. |

| In the way of working | How it was done |
| --- | --- |
| Which Campaigns count | All of the game as it is. Those of `b-7ofw` alone would tell 13% Campaigns won and 28% Panic, by chance a little too low in both. |
| Suggestions without a Variant | [A suggestion that changes only values](../mandatory/balance-report.md#suggestions) should be a Variant too. The Game designer wanted no other Variants, so each is written only when its suggestion is accepted. |
| The [Match-ups](../mandatory/balance-pass.md#glossary) of Weapons, Armor, and Explosives | None was played. They take 4 to 5 hours, and no equipment has changed since the first Balance report. |
| The Odds sample | It still counts. 16 of its Tactical combats were fought once more, and all ended as before. |

# What is still open

The Game designer answers by letter, e.g. "AH: yes, but without the lower prices of Armor". "Yes to all" means what the agent recommends in each. Nothing of this begins before the answer. Question AI, whether the Combat rating may take its numbers from the Odds model, is gone: the Game designer answered no on 2026-12-31, so suggestion 7 is dropped. What was asked since then stands in [TODOs](../../governance/process/todos.md#balance-the-campaign-with-tactical-combat).

| Letter | Question | What a yes leads to | What the agent recommends |
| --- | --- | --- | --- |
| AH | Which [suggestions](#suggested-changes) may go into the next Balancing request? | One request with all runs, about two and a half hours of the computer. Each accepted suggestion is played alone, and at last those together that helped. Nothing gets into the game without a second yes. | The first six: slower Factions, less funding lost, faster Recovery, earlier rifles, cheaper Armor, and more Agents on research. None of them changes a Tactical combat, so the Odds sample stays valid. |
| AJ | May the three things about Tactical combats wait, i.e. [suggestion 8](#suggested-changes)? | Nothing is done about them until the Balance targets for whole Campaigns are met. | Yes, because each of them makes all Tactical combats outdated from which the odds were learned. |
| AK | Shall half of the Agents still [wear Armor after Turn 100](../mandatory/balance-pass.md#agents-who-wear-armor-after-turn-100)? | The Balance target stays, and only cheaper Armor can reach it. With a no it goes, and Armor is something for the second half of a Campaign. | Yes, because Armor that nobody should buy is no choice for a Player. |
| AL | Shall some values that belong to no [Balance category](../mandatory/balancing.md#glossary) get one of their own? | "Upgrades and the start of a Campaign" becomes a Balance category, fixed like all others at first. It holds what an Upgrade does, the [Agent cap](../../design/mechanics/domain-model.md#agency-and-agents) at the start, and the first Agents with their Weapons and Armor. | Yes, because until then nobody may change these values or say anything about them. |
| AM | When does the Game designer [plant a mistake](../mandatory/balance-pass.md#how-far-the-agent-is-trusted)? | They spoil one value in secret, and a new thread has to find it. That shows how far the agent can be trusted to balance the game alone. | After the next Balance pass. Only then is it time to talk about a Balance pass overnight. |
