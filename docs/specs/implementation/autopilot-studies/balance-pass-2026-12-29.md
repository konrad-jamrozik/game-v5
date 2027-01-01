# Balance Pass Audit Log, 2026-12-29

| Metadata | Value |
| --- | --- |
| Spec ID | BPSTUDY1 |
| Family | Autopilot Studies |
| Audience | Game designer, AI designer, Implementer |
| Owns | What came of the first Balance pass, which is given up, and what its Balance report of 2026-12-29 measured of the game with unchanged values: how far it was from its Balance targets and why, how well the Combat rating and the Odds of a Mission foretold the winner, which changes the agent suggests, and where the time went. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The first Balance pass has a single Balance report, for which the agent only measured. No value was varied, so it tells where the game stood on 2026-12-29. The Game designer has given this Balance pass up, and the next one begins with its Balance report. Its numbers go stale with the next change of the game.

The Odds of a Mission kept their promise: they were off by 2 points at most, where 5 are allowed. The Combat rating was off by up to 27, where 10 are allowed. Eight of the eleven Balance targets that the Game designer had named were missed, and the Basic Autopilot AI won none of 200 Campaigns.

The main cause is that the Factions grow faster than the Agency. The first Response Mission sites of operation levels 2 and 3 came 60 to 80 Turns before the first one of that level was Won, and nearly all Panic comes from sites that Expired.

The agent suggests eleven changes, the most important one first. Each number in them is a guess, because no Variant was played. What is still open stands at the end.

# What came of it

**Given up.** The Game designer closed this [Balance pass](../mandatory/balance-pass.md#glossary) on 2026-12-30, because it had only measured. No [Variant](../../design/foundation/variants.md#glossary) went into the game, so the values of the game are the same after it as before.

# Every Variant that was tried

None. Only the [Cheats](../../design/foundation/variants.md#glossary) of the [Limit cases](../mandatory/balance-pass.md#glossary) were played, and they are no suggestions for the game.

# Why each one was rejected

There was nothing to reject. [What the agent tried for the Odds model](#what-was-tried-and-given-up) was no change of the game.

# The Balance report of 2026-12-29

It is the only [Balance report](../mandatory/balance-pass.md#glossary) of this Balance pass.

## Method

Everything was measured with the values of the day and kept, so each number below can be read again by the name of its run. The Game designer read the same results first on the page [First balance report](https://claude.ai/artifact/WrPDtj61i5b9fA7nPqyPkr).

### What was approved

The Balancing request that the Game designer approved on 2026-12-29:

| Part | What was asked for |
| --- | --- |
| The question | Does the odds model work? How far is the game from each target, and why? |
| The levels | Level 1 for every [Balance category](../mandatory/balancing.md#glossary): comment on everything, try out nothing, change nothing. Changes that you have decided already are made: less equipment, no Ground factor, and the odds and the quick settling for the [Autopilot](../../design/foundation/engine-contract.md#autopilot). |
| The Variants | None with another value. Only the cheats of the [Limit cases](../mandatory/balance-pass.md#glossary), e.g. Assumed odds. |
| The runs | About 2,900 [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) in steps 7 and 8. The Limit cases in step 5. In steps 10 and 12, 12 [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) with Tactical combats and 200 with [Modeled odds](../mandatory/result-basis.md#modeled-odds). |
| The time | 30 hours from the start of step 1, for everything, i.e. building and runs, with one core left free |

Every run stayed within it. One thing was done that the request had not named: 116 Tactical combats that had been kept were fought once more, some up to five times, about 480 in all. They had the same seeds and the same ends, and only served to see what each shot hit.

### What was played

The [Balance pass](../mandatory/balance-pass.md#glossary) itself is `b-pjh8`. The [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) and the Limit cases were played before it, on the same day. "The middle" is always the median of the Campaigns.

| Name | What it is | Game build | Seeds |
| --- | --- | --- | --- |
| `o-d4o0` | The [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary): 2,860 Tactical combats, each of another team, 2,293 to learn from and 567 to test by | `4882443` | `odds1` |
| `tyie` | 12 Campaigns of 100 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) with 248 Tactical combats, each fought again with Agents who always hit and with [Enemies](../../design/mechanics/domain-model.md#combatants) who always hit | `792cb69` | `plan5-1` to `plan5-12` |
| 16 [Launches](../../design/ui/screens/autopilot-simulator.md#glossary), each named beside [its result](#what-a-won-mission-costs) | The Limit cases, 40 Campaigns each, with [Assumed odds](../../design/foundation/variants.md#glossary) | `792cb69` | `plan5-1` to `plan5-40` |
| `mrpm` | 12 Campaigns of 100 Turns with 262 Tactical combats | `29c1aba` | `pjh8-1` to `pjh8-12` |
| `i273` | 200 Campaigns of at most 400 Turns with [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary) | `29c1aba` | `pjh8-1` to `pjh8-200` |

## Balance targets

Nothing was changed, so there is one measurement and no comparison.

![Twelve Balance targets in six groups below each other, each on a scale of its own. Fewest Missions Won with which a Victory is possible: wanted at most 70%, and it is 100%, or 60% without any losses. Weapons that cost more and win less: 28 empty squares, because nothing was measured. Weapons that cost more and are not rated higher: 5 of 28 squares are filled. Armor that costs more and is not rated higher: none of 21. Combat rating, largest gap in points: wanted at most 10, and it is 27. Odds of a Mission, largest gap in points: wanted at most 5, and it is 2. Panic after Turn 100: wanted at most 20%, and it is 42%. Response Missions of level 3 that are Won: wanted at least 50%, and it is 0%. Agents who wear Armor after Turn 100: wanted at least 50%, and it is 0%. Campaigns won: wanted at least 80%, and it is 0%. Turn of the Victory: wanted 250 to 350, and nothing was measured. Victories with at most 70% of the Missions Won: one is wanted, and there is none. This one is missing.](../../../images/visuals/balance-pass-2026-12-29/targets.svg 'Most Balance targets are missed by far. Each row has a scale of its own. A dot on the wide bar is where it should be, and a filled square is one pair too many.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Fewest Missions Won | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 640 Campaigns | Basic, by 120% of the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) | [Assumed odds](../mandatory/result-basis.md#assumed-odds) | – | Variant, only with [Cheats](../../design/foundation/variants.md#glossary), `792cb69` |
| Weapons and Armor | – | – | – | Baseline | Baseline, `4882443` |
| Combat rating and Odds of a Mission | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 567 Combats of `o-d4o0` | Baseline | Baseline, `4882443` |
| Panic, Response Missions, and Armor worn | Autopilot run, 12 Campaigns, `mrpm` | Basic, by odds of 70% | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) | – | Baseline, `29c1aba` |
| Campaigns won and the two rows of the Victory | Autopilot run, 200 Campaigns, `i273` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `29c1aba` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Wide grey bar, Wanted | Where the value should lie | Decided by the Game designer, or proposed to them, as [Balance targets](../mandatory/balance-pass.md#balance-targets) says |
| Orange or blue dot, Measured | What came out: orange where the [Balance target](../mandatory/balance-pass.md#glossary) is missed, blue where it is met. For [Panic](../../design/mechanics/domain-model.md#campaign-standing) and for the Armor worn, it is the middle one of 12 Campaigns. | Counted in what the [Result basis](../mandatory/result-basis.md#glossary) names |
| White ring, Without any losses | The fewest Missions Won when nothing ever happens to the Agents | Counted in the same Limit cases, played without losses |
| Thin line above a scale, How far chance may shift it | The true value lies within it in 95 of 100 cases | [Computed](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) from how many Combats or Campaigns were played. It is missing where the command works out none. |
| Squares | One for each pair in which one costs more than the other. A filled one breaks the rule, and a dim one was not measured. The last row has a single square for the one Victory that is wanted, and it is empty because there was none. | Read from the values themselves, without any Combat |
| Question mark after a name | It leads to the exact definition of the Balance target: which Campaigns or Combats, in which step and in which modes, and how the number comes about | [How each Balance target is measured](../mandatory/balance-pass.md#how-each-balance-target-is-measured) |
| Axis of each row | From the lowest to the highest number under it. The scales differ from row to row, so only the place of a dot beside its own grey bar can be compared. | – |

<!-- visual: numbers -->

| Balance target | Group | Scale | Wanted | Measured | Chance | Result | Otherwise |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Combat rating, largest gap in points](../mandatory/balance-pass.md#combat-rating-largest-gap-in-points) | Combat rating | 0 to 40 | At most 10 | 27 points | 15 to 39 | Missed | – |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | 28 pairs | None | 5 of 28 | – | Missed | – |
| [Armor that costs more and is not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | 21 pairs | None | 0 of 21 | – | Met | – |
| [Odds of a Mission, largest gap in points](../mandatory/balance-pass.md#odds-of-a-mission-largest-gap-in-points) | Odds of a Mission | 0 to 40 | At most 5 | 2 points | 0 to 16 | Met | – |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | 28 pairs | None | – | – | Not measured | – |
| [Fewest Missions Won with which a Victory is possible](../mandatory/balance-pass.md#fewest-missions-won-with-which-a-victory-is-possible) | What a Campaign allows | 0 to 100% | At most 70% | 100% | – | Missed | 60% without any losses |
| [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) | First 150 Turns | 0 to 100% | At most 20% | 42% | 24% to 53% | Missed | – |
| [Response Missions of level 3 that are Won](../mandatory/balance-pass.md#response-missions-of-level-3-that-are-won) | First 150 Turns | 0 to 100% | At least 50% | 0% | 0% to 6% | Missed | – |
| [Agents who wear Armor after Turn 100](../mandatory/balance-pass.md#agents-who-wear-armor-after-turn-100) | First 150 Turns | 0 to 100% | At least 50% | 0% | – | Missed | – |
| [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | Whole Campaigns | 0 to 100% | At least 80% | 0% | 0% to 1% | Missed | – |
| [Turn of the Victory](../mandatory/balance-pass.md#turn-of-the-victory) | Whole Campaigns | 0 to 500 | 250 to 350 | – | – | Not measured | – |
| [Victories with at most 70% of the Missions Won](../mandatory/balance-pass.md#victories-with-at-most-70-of-the-missions-won) | Whole Campaigns | 1 Victory | At least one | 0 | – | Missed | – |

The same with the likely causes:

<!-- visual: verdicts good="Met" bad="Missed" -->

| Balance target | Group | Wanted | Measured | Result | Likely cause |
| --- | --- | --- | --- | --- | --- |
| [Combat rating, largest gap in points](../mandatory/balance-pass.md#combat-rating-largest-gap-in-points) | Combat rating | At most 10 points | 27 points (15 to 39) | Missed | It rates pistols and several Frag grenades too high, and it promises even odds for equal Combat ratings. |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | None | 5 of 28 | Missed | The combat pistol is rated too high, and the three laser Weapons are rated in the wrong order. |
| [Armor that costs more and is not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | None | 0 of 21 | Met | – |
| [Odds of a Mission, largest gap in points](../mandatory/balance-pass.md#odds-of-a-mission-largest-gap-in-points) | Odds of a Mission | At most 5 points | 2 points (0 to 16) | Met | The command calls it open, because chance could still hide a larger gap in one of the ranges. |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | None | – | Not measured | No [Match-up run](../../design/ui/screens/values-screen.md#glossary) was approved. For certain, the laser rifle is worse than the laser pistol. |
| [Fewest Missions Won with which a Victory is possible](../mandatory/balance-pass.md#fewest-missions-won-with-which-a-victory-is-possible) | What a Campaign allows | At most 70% | 100% with the usual losses, 60% without any | Missed | What a Won [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) costs |
| [Panic after Turn 100](../mandatory/balance-pass.md#panic-after-turn-100) | First 150 Turns | At most 20% | 42% (24% to 53%) | Missed | [Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of operation levels 3 and 4 that nobody could win yet |
| [Response Missions of level 3 that are Won](../mandatory/balance-pass.md#response-missions-of-level-3-that-are-won) | First 150 Turns | At least 50% | 0 of 38 | Missed | The Deployable Agents had 31% of the Combat rating of the Enemies there. |
| [Agents who wear Armor after Turn 100](../mandatory/balance-pass.md#agents-who-wear-armor-after-turn-100) | First 150 Turns | At least 50% | Nobody in 10 of 12 Campaigns | Missed | Ballistic vests unlock at about Turn 100, and the Basic Autopilot AI buys Armor last. |
| [Campaigns won](../mandatory/balance-pass.md#campaigns-won) | Whole Campaigns | At least 80% | 0 of 200 | Missed | Panic ended 169, money below zero 25, and an operation of level 5 ended 12; six had two of these reasons. |
| [Turn of the Victory](../mandatory/balance-pass.md#turn-of-the-victory) | Whole Campaigns | 250 to 350 | – | Not measured | There was no Victory. |
| [Victories with at most 70% of the Missions Won](../mandatory/balance-pass.md#victories-with-at-most-70-of-the-missions-won) | Whole Campaigns | At least one | None | Missed | There was no Victory. |

The targets for [Explosives](../../design/mechanics/tactical-combat.md#blasts) cannot fail any more, because only the Frag grenade can still be bought.

## Why the targets are missed

Most of the missed [Balance targets](../mandatory/balance-pass.md#glossary) have one cause in common: a dangerous Mission site comes long before anybody can win there. What a Won Mission costs is the second one.

### The Factions are far ahead of the Agency

In the 200 Campaigns of `i273`, the first Mission site of an operation level came 60 to 80 Turns before the first one of that level was Won, and nobody ever won one of level 4.

![The Combat rating of the Agency beside what the Missions of each operation level need, by Turn: level 2, from Turn 27 on, with the first one Won at Turn 91, level 3, from Turn 50 on, with the first one Won at Turn 131, and level 4, from Turn 79 on, which lies above even all Agents together. The Deployable Agents have less than half of the Combat rating of all Agents.](../../../images/visuals/balance-pass-2026-12-29/ahead-of-the-agency.svg 'Every operation level comes long before the Agency can answer it. A band shows with which Combat rating a team wins every second Mission of that level, and it begins where the first Mission site comes up. The lines show the median of 200 Campaigns, with the Combat mode Modeled odds. Each step of the scale is twice the one below it.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Both lines, the dots, and where each band begins | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 200 Campaigns, `i273` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | Baseline | Baseline, `29c1aba` |
| Height of the bands | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), of the Odds sample `o-d4o0` | Baseline | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue line, Deployable Agents | The Combat rating of all Agents who are Deployable at the end of a Turn, rated as one side. Each point is the median over the Campaigns still going on and over the five Turns up to it. | 200 whole [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary), `i273`, by the Basic Autopilot AI. [Combat mode](../mandatory/result-basis.md#combat-modes): [Modeled odds](../mandatory/result-basis.md#modeled-odds). |
| Grey line, all Agents | The same for all Agents, also those who are away, e.g. on Contracting or Recovery. | The same 200 Autopilot runs |
| Orange bands | With which Combat rating a team wins every second [Response Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of that operation level, from the weakest to the strongest Mission site. A band begins at the median Turn in which the first one comes up. | Height: computed, as 1.35 times the Combat rating of the Enemies there. The 1.35 comes from the Tactical combats of the Odds sample, `o-d4o0`. Beginning: the same 200 Autopilot runs. |
| Blue dots | The median Turn of the first such Mission that was Won, counting only the Campaigns that Won one: 179 of 200 at level 2, and 78 at level 3. | The same 200 Autopilot runs |
| Axis below | Turn of the Campaign, from 0 to 150 | All 200 Campaigns go on until Turn 80, 194 until Turn 120, and 84 until Turn 150. So the right end shows only those that lasted. |
| Axis at the left | Combat rating, each step twice the one below | [The formula](../../../derived/formulas.md#combat-rating) of the game. It foretells the winner wrongly by up to 27 points, so the bands are rough. |
| How far to trust it | The lines come close to Campaigns that are really fought. There the Deployable Agents had 392 at Turn 50 and 1,206 at Turn 100, beside 346 and 1,423 here. | 12 Autopilot runs of 100 Turns, `mrpm`, with all 262 Tactical combats fought |

<!-- visual: numbers -->

| Response Mission sites | First one, middle | First one Won, middle | Campaigns in which one was Won | Combat rating with which every second one is Won |
| --- | --- | --- | --- | --- |
| Operation level 2 | Turn 27 | Turn 91 | 179 of 200 | 630 to 1,530 |
| Operation level 3 | Turn 50 | Turn 131 | 78 of 200 | 2,560 to 6,180 |
| Operation level 4 | Turn 79 | Never | 0 of 200 | 10,400 to 13,100 |

<!-- visual: numbers -->

| Turn | Combat rating of all Agents | Combat rating of the Deployable Agents |
| ---- | --------------------------- | -------------------------------------- |
| 5    | 341                         | 57                                     |
| 10   | 481                         | 61                                     |
| 15   | 632                         | 186                                    |
| 20   | 947                         | 302                                    |
| 25   | 1,018                       | 317                                    |
| 30   | 1,045                       | 228                                    |
| 35   | 1,148                       | 254                                    |
| 40   | 1,350                       | 270                                    |
| 45   | 1,571                       | 304                                    |
| 50   | 1,725                       | 346                                    |
| 55   | 1,898                       | 409                                    |
| 60   | 2,076                       | 457                                    |
| 65   | 2,212                       | 498                                    |
| 70   | 2,328                       | 577                                    |
| 75   | 2,445                       | 665                                    |
| 80   | 2,597                       | 784                                    |
| 85   | 2,761                       | 944                                    |
| 90   | 2,902                       | 1,165                                  |
| 95   | 3,135                       | 1,292                                  |
| 100  | 3,456                       | 1,423                                  |
| 105  | 3,864                       | 1,551                                  |
| 110  | 4,195                       | 1,660                                  |
| 115  | 4,508                       | 1,747                                  |
| 120  | 4,828                       | 2,141                                  |
| 125  | 5,158                       | 2,311                                  |
| 130  | 5,539                       | 2,611                                  |
| 135  | 6,018                       | 2,654                                  |
| 140  | 6,310                       | 2,905                                  |
| 145  | 6,763                       | 3,068                                  |
| 150  | 7,311                       | 3,422                                  |

### Where Panic comes from

On average the 12 Campaigns with Tactical combats stood at 40.2% after Turn 100. Lost Missions brought only 0.9 points of it, and the rest came from sites that Expired.

![Where the Panic after Turn 100 comes from, bar after bar. The four operation levels raise it, Won Initiative Missions lower it a little, and it ends at 40.2%. Wanted: at most 20%.](../../../images/visuals/balance-pass-2026-12-29/panic-by-cause.svg 'Operation levels 3 and 4 alone bring more than 32 points of Panic. The average of 12 Campaigns whose Tactical combats were all fought. Each bar begins where the one above it ends.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | Autopilot run, 12 Campaigns, `mrpm` | Basic, by odds of 70% | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 262 Combats | – | Baseline, `29c1aba` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Orange bars | How many points of [Panic](../../design/mechanics/domain-model.md#campaign-standing) the [Response Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of one operation level brought until Turn 100, whether they Expired or their Mission was Lost | 12 whole Autopilot runs of 100 Turns, `mrpm`, by the Basic Autopilot AI, with all 262 Tactical combats fought. Each bar is the average of the 12. |
| Blue bar | How many points Won Initiative Missions took away again | The same 12 Autopilot runs |
| Grey bar | The sum, i.e. the Panic after Turn 100: 40.2% on average. The median of the 12 is 42%. | The same 12 Autopilot runs |
| Dashed line | The Balance target: at most 20% | Decided by the Game designer |
| Axis below | Panic, added up from cause to cause. A bar begins where the one above it ends, so its length is what it adds, and its right end is the Panic so far. | Points and percent are the same here: 1 point is 1% of Panic. |
| Axis at the left | The causes, in the order in which they are added up. It is not the order of time. | – |

<!-- visual: numbers -->

| What moved Panic        | Points |
| ----------------------- | ------ |
| Operation level 1       | +2.6   |
| Operation level 2       | +11.1  |
| Operation level 3       | +15.8  |
| Operation level 4       | +16.7  |
| Won Initiative Missions | −6.0   |
| After Turn 100          | 40.2   |

Better play alone would save little. If everybody who was not on [Recovery](../../design/mechanics/agents-spec.md#assignments) could have gone at once, they would have had 1.5 times the Combat rating of the Enemies at all 28 Expired sites of level 1, at 29 of the 63 of level 2, at 2 of the 38 of level 3, and at none of the 20 of level 4. That is 8 points at most. With the [Transport cap](../../design/mechanics/domain-model.md#agency-and-agents) as it was, it is 4.

### Too few Agents are Deployable, and they are too weak

The Basic Autopilot AI sends only about a quarter of its Agents on each Mission. Four things hold it back:

- **A [Response Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of operation levels 1 to 4 lasts one Turn.** Calling an [Agent](../../design/mechanics/domain-model.md#agency-and-agents) back from [Contracting](../../design/mechanics/agents-spec.md#assignments) takes one Turn too, so whoever is not Deployable at that moment cannot help.
- **From Turn 76 to 100,** 36% of the Agents are on Contracting, 18% on Recovery, 16% on [Standby](../../design/mechanics/agents-spec.md#assignments), 11% in [Training](../../design/mechanics/agents-spec.md#assignments), 9% [In transit](../../design/mechanics/domain-model.md#agency-and-agents), 5% on an [Investigation](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and 5% on a Mission.
- **Money until Turn 100:** 46,000 come in, of which Contracting brings 33,000. Upkeep takes 31,500, [Upgrades](../../design/mechanics/domain-model.md#agency-and-agents) 10,100, hiring 2,800, and [Items](../../design/mechanics/equipment.md#glossary) 900. The Basic Autopilot AI leaves 1,200 to 1,500 idle all the time.
- **Losses:** 11% of those who go on a Mission die. The [Average level](../../design/mechanics/attributes.md#glossary) of the middle Agent stays at 3.6 from Turn 50 to Turn 150.

The [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary) with the values of today and other assumptions about the Player tells the [Panic](../../design/mechanics/domain-model.md#campaign-standing) after Turn 100 and the end:

<!-- visual: verdicts good="*Victory*" bad="*Defeat*" -->

| Agents on each Mission         | Teams as strong as today | A third stronger         | Twice as strong          |
| ------------------------------ | ------------------------ | ------------------------ | ------------------------ |
| 25%, as the Basic Autopilot AI | 42%, Defeat at Turn 155  | 35%, Victory at Turn 365 | 27%, Victory at Turn 334 |
| 30%                            | 36%, Defeat at Turn 174  | 30%, Victory at Turn 346 | 23%, Victory at Turn 325 |
| 35%                            | 31%, Victory at Turn 366 | 27%, Victory at Turn 338 | 20%, Victory at Turn 320 |

It is a little too kind, because the 200 Campaigns ended at Turn 146.

### What a Won Mission costs

In the Limit cases the odds were assumed, so only the losses and the share of the Missions Won differed. The share holds for the Missions on which the Basic Autopilot AI sent a team. It still left Mission sites alone, and those Expired: that is how Panic ended 21 of the 40 Campaigns in which every Mission was Won with the usual losses.

![The number of Campaigns won of 40, by the share of the Missions Won. When nobody is hurt, it rises from none at 50% over 19 of 40 at 70% to all at 100%. With the usual losses, it stays near none up to 90% and reaches 19 of 40 at 100%.](../../../images/visuals/balance-pass-2026-12-29/won-mission-costs.svg 'With the usual losses, even a Player who wins every Mission wins only half of the Campaigns. Each dot stands for 40 Campaigns, with the Combat mode Assumed odds.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Blue, nobody is hurt | Autopilot run, 40 Campaigns for each dot | Basic, by 120% of the Combat rating | [Assumed odds](../mandatory/result-basis.md#assumed-odds), no losses | Baseline, only to choose the Missions | Variant, only with this [Cheat](../../design/foundation/variants.md#glossary), `792cb69` |
| Orange, usual losses | Autopilot run, 40 Campaigns for each dot | Basic, by 120% of the Combat rating | [Assumed odds](../mandatory/result-basis.md#assumed-odds), with the usual losses | Baseline, only to choose the Missions | Variant, only with this Cheat, `792cb69` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue line and dots, nobody is hurt | How many of 40 Campaigns end in Victory when no Mission costs anybody anything | Counted at the end of whole Campaigns. For each Mission one number was drawn and compared with the share below, e.g. 70%. The share is the same for a strong team and for a weak one, and at every Mission site. |
| Orange line and dots, usual losses | The same with the [usual losses](#what-the-usual-losses-were). In a Won Mission each Agent has a chance of 6% to be dead, 5.4% to be [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), and 31.2% to be hurt. In a Lost one that ends Retreated it is 41%, 30.1%, and 19.9%. In one that ends Wiped, as 22.2% of the Lost ones do, it is 72.2% to be dead, and everybody else is Incapacitated. | Drawn for each Agent, with no regard to their level or their Armor. Exhaustion, rounds, and Explosives go down by the usual amounts too. All of it was counted in the 248 Tactical combats of 12 Autopilot runs before, `tyie`. |
| Axis below | Share of the Missions Won, of those on which a team went | Set beforehand, and not measured. A Mission site to which nobody went is not among them. It Expires and brings Panic. |
| Axis at the left | Campaigns won, of 40 | Counted. Chance alone may move a dot in the middle by about 6 Campaigns. |
| How far to trust it | It shows what the game allows, and not how it goes. Even at 100%, sites still Expired, and Panic ended 21 of the 40 Campaigns with the usual losses. | Another [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access), or a person who goes to more Mission sites, could win more often. The later runs, e.g. `i273`, go by the odds and not by the Combat rating. |

<!-- visual: numbers -->

| Missions Won | 50% | 60% | 70% | 80% | 90% | 100% |
| --- | --- | --- | --- | --- | --- | --- |
| Nobody is hurt | 0, `hw5k` | 6, `x06a` | 19, `976v` | 33, `yyh1` | 36, `047n` | 40, `6pip` |
| [Usual losses](#what-the-usual-losses-were): in a Won Mission 6% dead, 5.4% [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight), 31% hurt | 0, `2brc` | 0, `2u2a` | 0, `1na6` | 0, `ybfr` | 1, `y39n` | 19, `zsmg` |

Assumed odds hurt a strong team as much as a weak one, and a Tactical combat does not. Of a team that wins with at least twice the Combat rating of the Enemies 2.7% die, and of a weaker one that wins 8.5%. So the truth lies between the two lines.

With no Mission Won, money falls below zero at Turn 64 (`9mre`), and with the usual losses at Turn 83 (`1bmo`). With every Mission Won by a single Agent, all 40 Campaigns end in Victory (`sfy4`, and `lb40` with the usual losses).

#### What the usual losses were

They were one average for everybody, counted in the 248 Tactical combats of `tyie`. This was assumed for each Mission of these Limit cases:

| What was assumed | Nobody is hurt | Usual losses, Won | Usual losses, Retreated | Usual losses, Wiped |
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

Since 2026-12-30 the [Modeled aftermath](../mandatory/result-basis.md#what-becomes-of-the-agents) has taken their place. It tells a strong team from a weak one, so the next Limit cases will come out otherwise, also with the same values.

## How well the winner was foretold

A fifth of the Odds sample was set aside for this test, so the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) has never seen these Tactical combats.

![Two charts beside each other, with how often the Agents should win at the left and how often they did below. In each, a grey band around a dashed diagonal shows what its Balance target allows. Above the diagonal a dot says: Promises too much. Below it: Promises too little. All five dots of the Combat rating lie above its band: Off by 27.1 points at most, where 10 are allowed. All five of the Odds of a Mission lie within theirs: Off by 2.1 points at most, where 5 are allowed.](../../../images/visuals/balance-pass-2026-12-29/foretold-winner.svg 'The odds keep their promise, and the Combat rating promises too much. Each dot stands for the teams that should win about equally often. Within the grey band the Balance target is met.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Blue, Odds of a Mission | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 567 Combats of `o-d4o0` | – | Baseline, `4882443` |
| Orange, Combat rating | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), the same 567 Combats | Baseline | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, Odds of a Mission | Teams that should win about equally often by the odds, in five groups from 0% to 100%, and how often they did win | 567 Tactical combats of the Odds sample, `o-d4o0`, all really fought, each by another team. The Odds model learned from 2,293 others and had never seen these. |
| Orange dots, Combat rating | The same teams, put into five groups by what the Combat rating foretells | The same 567 Tactical combats. How likely a team should win is [computed](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth--combats-that-the-side-should-win) from its share of the Combat rating of the Enemies, with even odds when both are equal. |
| Thin lines | How far chance may shift a dot: in 95 of 100 cases, the truth lies within them | [Computed](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) from the number of Tactical combats in the group, 37 to 242 |
| Dashed line | As many win as should | It is where every dot of a perfect forecast would lie. Above it, more was promised than came true, and below it less. |
| Grey band | What is allowed: 10 points above and below the dashed line for the Combat rating, and 5 for the Odds of a Mission | The [Balance targets of tier 2](../mandatory/balance-pass.md#balance-targets) |
| Number at a dot | By how many points the group is off | Should win minus did win, before both are rounded. The largest one counts for the Balance target. |
| Axis at the left | Should win, of 100 teams | The average forecast of the group |
| Axis below | Did win, of 100 teams | Counted in the Tactical combats |

<!-- visual: numbers -->

| Foretold by       | Should win | Did win | Off by      | Chance may shift it by | Tactical combats |
| ----------------- | ---------- | ------- | ----------- | ---------------------- | ---------------- |
| Odds of a Mission | 7%         | 6%      | 1.2 points  | ±4 points              | 156              |
| Odds of a Mission | 30%        | 29%     | 1.6 points  | ±10 points             | 80               |
| Odds of a Mission | 50%        | 53%     | 2.1 points  | ±11 points             | 80               |
| Odds of a Mission | 71%        | 69%     | 1.4 points  | ±10 points             | 72               |
| Odds of a Mission | 93%        | 93%     | 0.8 points  | ±4 points              | 179              |
| Combat rating     | 11%        | 0%      | 11.3 points | ±7 points              | 37               |
| Combat rating     | 30%        | 9%      | 21.6 points | ±7 points              | 70               |
| Combat rating     | 51%        | 23%     | 27.1 points | ±9 points              | 81               |
| Combat rating     | 70%        | 53%     | 16.9 points | ±8 points              | 137              |
| Combat rating     | 92%        | 80%     | 12.3 points | ±5 points              | 242              |

| In the 567 Tactical combats of the test             | Odds of a Mission | Combat rating | 200 Quick combats |
| --------------------------------------------------- | ----------------- | ------------- | ----------------- |
| Off on average, where chance alone makes 2.7 points | 1.3 points        | 16.6 points   | 2.4 points        |
| Off at most                                         | 2.1 points        | 27.1 points   | 4.3 points        |
| Winners named                                       | 82%               | 71%           | 75%               |
| Log loss                                            | 0.382             | 0.588         | 0.503             |

- **In Campaigns:** in the 262 Missions of `mrpm` the odds told 87.7% on average, and 88.5% were Won.
- **For a single team:** the odds are within 5 points for 76% of the teams, and within 10 for 93%. From 20% to 80% only every second team is within 5.
- **Where the odds are off beyond chance:** only at Counter civilian terror, where they told 23% and 10% of 29 were Won. Weapons for long distances win up to 6 points more often on open ground than told, and less often on close ground.
- **Where the Combat rating is off:** at equal Combat ratings the Agents won 26% of 427 Tactical combats. They need 1.3 times that of the Enemies. It is worst for teams with many Frag grenades, which should have won 95% and won 50%.
- **What helped the odds:** the Average level as a power, [Health](../../design/mechanics/attributes.md#glossary) and armor together, the Weapon, [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) above 30 points, and a fixed amount for each Explosive.
- **Half of the Tactical combats** give a log loss of 0.395 in place of 0.382.

If the Combat rating took all its numbers from the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary), with even odds at 1.39 times the Combat rating of the Enemies, its largest gap in the same test would be 6 points, and it would name 80% of the winners.

### Campaigns with Modeled odds

A Campaign with Modeled odds goes much like one with Tactical combats, in about an eightieth of the time for each Turn.

| After Turn 100, on average  | 12 Campaigns with Tactical combats | 200 with Modeled odds |
| --------------------------- | ---------------------------------- | --------------------- |
| Panic                       | 40.2%                              | 42.4%                 |
| Missions Won, Lost, Expired | 19.3, 2.5, 12.5                    | 17.5, 2.3, 14.0       |
| Agents                      | 48.8                               | 45.6                  |

One fault is known: in a Won Mission at Foil business extortion 1.4 to 1.8% of the Agents die in a Tactical combat, and 8% with Modeled odds.

## Suggested changes

The causes are measured, and every suggested number is a guess. Suggestions 2 to 4 take their effect on Panic from the estimator above.

<!-- visual: cards old="Today" new="Suggested" -->

| Nr | Change | Today | Suggested | Why | How sure | To be measured again |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | The Factions grow more slowly: `lasts_turns` of the [Faction activity levels](../../design/mechanics/factions.md#glossary) from Faint to War | 20 to 30 Turns | 35 to 50 | The first site of level 3 would come at about Turn 68, of level 4 at Turn 115, and of level 5 at Turn 290 in place of 189. Panic after Turn 100 would be about 15 to 20%. | Sure of the cause | Campaigns |
| 2 | Rifles and ballistic vests unlock one step earlier | By interrogating a Lieutenant, at about Turn 100 | By interrogating a Handler, at about Turn 50 | Both together make an Agent about twice as strong for 230 money. | Fairly sure; only helps after 6 | Campaigns |
| 3 | A Mission teaches more: `mission_points` | 200 | 400 | An Agent goes on about two Missions in 100 Turns, and a Recruit needs both for one level. | Fairly sure | Campaigns, later the Odds sample |
| 4 | Agents recover faster: `health_recovery_pct_per_turn` | 2% | 4% | Nearly a quarter of the Agents are on Recovery from Turn 26 to 75. The Basic Autopilot AI spends 4,750 of 10,125 money for Upgrades on it. | Sure of the cause | Campaigns |
| 5 | Response Mission sites of operation levels 1 to 4 wait: `expires_in_turns` | 1 Turn | 3 | The 41% of the Agents on Contracting or an Investigation could help. It is worth about 4 points of Panic, and 7 with 8 more places in the Transport cap. | Sure of the cause; it may be on purpose | Campaigns |
| 6 | The Basic Autopilot AI, before everything else in time | Buys Armor last, leaves money idle, can go bankrupt | A study of these three faults | Six [Balance targets](../mandatory/balance-pass.md#glossary) are measured by it. | Sure | Campaigns |
| 7 | The Combat rating takes its numbers from the Tactical combats | See the table of the Items | The numbers of the Odds model | Its largest gap falls from 27 to 6 points, and 2 instead of 5 pairs of Weapons stay in the wrong order. | Sure of the direction, each number within a tenth | About 500 Tactical combats, because a side also considers retreating by it |
| 8 | The laser rifle | 800 money, no [Burst](../../design/mechanics/tactical-combat.md#shots) | A Burst like that of the rifle, 450 money | The laser pistol for 300 is better. | Sure that it is too weak | Its Tactical combats, the Odds model, Campaigns |
| 9 | The Tactical AI stops shooting at somebody who has gone | 28% of the shots of the Agents | Whoever has shot at a place for a whole [Phase](../../design/mechanics/combat.md#combat-rounds-and-results) without a hit thinks less of it | 16% of the hits that the [Hit chances](../../design/mechanics/combat.md#combat-rounds-and-results) add up to never come. | Sure | Everything that is fought, so together with 8 |
| 10 | [Team limit](../../design/mechanics/missions.md#glossary) of the regional stronghold | 40 | 60 | Its Enemies have 3.2 times the Combat rating of those at the logistics hub, which has the same Team limit. | Sure that the step is steep | About 140 Tactical combats, Campaigns |
| 11 | Reward for a [Response Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of operation level 3 | 600 money | 1,000 | For each 1,000 of the Enemies' Combat rating it pays 131 to 317, level 4 pays 308 to 391. | Sure of the numbers | Campaigns |

## What each Item is worth

The Combat rating of a [Standard Agent](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) with each Item, today and as it would have to be by the Tactical combats:

![The Combat rating of a Standard Agent with each Item, today and by the Tactical combats. By the Tactical combats, the basic pistol, the combat pistol, and each further Frag grenade are worth less than today, the rifle as much, and everything else more.](../../../images/visuals/balance-pass-2026-12-29/worth-of-each-item.svg 'The Combat rating puts the first two pistols too high and all good equipment too low. Today is computed by the formula, and the other value comes from 2,293 Tactical combats.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Orange, today | – | – | – | Baseline | Baseline, of 2026-12-29 |
| Blue, by the Tactical combats | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 2,293 Combats of `o-d4o0` | Baseline, only as the scale | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Orange dots, today | The Combat rating of a Standard Agent with this one Item, by [the formula](../../../derived/formulas.md#combat-rating) and the values of 2026-12-29 | Computed. Nothing was played for it. |
| Blue dots, by the Tactical combats | The Combat rating that the Standard Agent would need for the Item to count as much as it did in the fights. The rifle is set to 100. | Taken from the numbers of the Odds model, which learned them from 2,293 Tactical combats of the Odds sample, `o-d4o0`. No Item was tried alone. |
| Range in brackets, in the numbers | How uncertain a blue dot is: in about two of three cases, the truth lies within it | One standard error of the Odds model. Armor has its range only through Health, so it is less sure than it looks. |
| Axis below | Combat rating of a Standard Agent with the Item. The scale begins at 50 and not at 0. | – |
| Axis at the left | The Items by their kind, each with its price in money | The values of 2026-12-29 |

<!-- visual: numbers -->

| Item                      | Kind      | Price | Today | By the Tactical combats |
| ------------------------- | --------- | ----- | ----- | ----------------------- |
| Basic pistol              | Weapon    | 6     | 85    | 65 (57 to 74)           |
| Combat pistol             | Weapon    | 10    | 105   | 75 (69 to 82)           |
| Rifle                     | Weapon    | 30    | 100   | 100                     |
| Augmented rifle           | Weapon    | 80    | 110   | 146 (134 to 159)        |
| Machine gun               | Weapon    | 140   | 110   | 142 (127 to 158)        |
| Laser pistol              | Weapon    | 300   | 145   | 253 (230 to 278)        |
| Laser rifle               | Weapon    | 800   | 135   | 202 (182 to 223)        |
| Augmented laser rifle     | Weapon    | 1,000 | 125   | 272 (243 to 305)        |
| Padded jacket             | Armor     | 50    | 105   | 114                     |
| Ballistic vest            | Armor     | 200   | 118   | 160                     |
| Reinforced ballistic vest | Armor     | 270   | 122   | 177                     |
| Tactical armor            | Armor     | 500   | 134   | 228                     |
| Battle suit               | Armor     | 1,200 | 141   | 265                     |
| Reinforced battle suit    | Armor     | 2,100 | 148   | 303                     |
| Augmented battle suit     | Armor     | 4,000 | 161   | 383                     |
| First Frag grenade        | Explosive | 10    | 130   | 148                     |
| Each further one          | Explosive | 10    | 130   | 114                     |

- **The rifle beats the combat pistol.** In 89 Tactical combats with both in one team, the [Damage dealt](../../design/mechanics/combat.md#combat-rounds-and-results) in each [Combat round](../../design/mechanics/combat.md#combat-rounds-and-results) in which its owner could act was 2.97 with a rifle and 2.07 with a combat pistol. Near the Enemies the rifle is 12% ahead, and far from them 74%. It is not the aiming, because only 3% of its shots are [Aimed shots](../../design/mechanics/tactical-combat.md#shots), but the Burst, to which 90% of them belong. So only the Combat rating of the combat pistol is wrong.
- **The laser rifle is too weak.** In 27 Tactical combats with both in one team, it was 10.7 beside 12.9 for the laser pistol.

## What makes no sense in the values

What is among the suggested changes is not named again. "Purpose" marks what may be meant so.

- **Frag grenades:** four for 40 money make the Combat rating 2.9 times as high, and the best Armor for 4,000 money 1.6 times.
- **Training:** one Mission brings as much as 20 Turns of it. The Upgrade [Training gain](../../design/mechanics/agents-spec.md#growth) for 1,000 money brings each of 10 Agents half a Mission more in 50 Turns.
- **Panic:** a Won Response Mission never lowers it. Purpose.
- **Outposts** can be raided for ever, for 4,000 money each, and 4 Agents of level 5 find the next one in about 3 Turns. Likely an exploit.
- **Operations of level 5:** a single one that is Lost or Expires ends the Campaign. One has come in half of all Campaigns by Turn 189.
- **Turns 1 to 20** have one Mission site at Turn 3 and no other before Turn 11. Purpose.
- **Exhaustion** lowers the Combat rating only above 70 points, but it counts in a Tactical combat from 30 on.
- **Upgrades** keep their price for ever, while the income grows.
- **An HQ raid** pays 100,000 money, when there is hardly anything left to buy.
- **Commanders and Cult leaders** carry no Explosive, and High commanders carry two. Purpose.

## What was tried and given up

None of these was a change of the game.

- **For the Odds model:** the number of Agents, the two best Agents, Armor against the damage of the Enemies, armor apart from Health, a slope of its own for each Mission site, a start from the [Quick combats](../../design/mechanics/quick-combat.md#glossary), and how clearly a Combat was won. None made it foretell better.
- **For quick settling:** numbers of its own for each Mission site would need twice as many Tactical combats.
- **A first Odds sample** was stopped after 23 to 35 Tactical combats, because its Agents had set out with other numbers of rounds than in a Campaign.

## What was foretold, and what came out

The agent wrote down each of these numbers before its run.

| What | Foretold | Came out |
| --- | --- | --- |
| Panic after Turn 100, with Tactical combats and with Modeled odds | 40%, 41% | 42%, 43% |
| Missions Won by Turn 100, with Tactical combats and with Modeled odds | 19, 19 | 19.3, 17.5 |
| Turn of the Defeat | 152 | 146 |
| Share Won of the Tactical combats | 84% | 88.5% |
| Every Mission Won without losses: Campaigns won | 95% | 100% |
| Every Mission Won with the usual losses: Campaigns won | 90% | 48% |
| 90% of the Missions Won with the usual losses: Campaigns won | 50% | 3% |
| 70% of the Missions Won without losses: Campaigns won | 25% | 48% |
| No Mission Won | Panic at Turn 126 | Money below zero at Turn 64 |
| Agents dead in the Tactical combats of `tyie` | 4% | 11% |
| Enemies who always hit: Tactical combats that the Agents win | 60% | 9% |
| Rifle beside combat pistol | Equal | The rifle is better |
| Time for the Odds sample, the Limit cases, and the Campaigns | 2 h, 20 min, 16 min | 3 h, 32 min, 8 min |

The agent foretold well how the game goes as it is, and badly how it goes under other conditions. Above all, it thought too little of losses. So the causes above are to be trusted more than the sizes of the suggested changes.

The Campaign estimator had said that every Campaign is won, at Turn 256. It had assumed 60% of the Agents on each Mission and few losses. Since then it begins with what the Basic Autopilot AI does.

## Surprises, and what is worth watching

The agent had expected none of the following:

- **28% of the shots of the Agents** go at an [Enemy](../../design/mechanics/domain-model.md#combatants) who has knelt, Ducked, or gone since anybody saw them. Of these 3% hit, where the Hit chance says 15%. The Hit chance is computed rightly, but for an Enemy as they were before.
- **Aim decides nearly everything.** Agents who always hit win every Tactical combat of `tyie`, and against Enemies who always hit they win 9%.
- **The Basic Autopilot AI goes bankrupt** in 25 of 200 Campaigns, because after a Lost [Initiative Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) it neither dismisses anybody nor fills its places on Contracting.

![The Hit chance of the shots of the Agents and how many did hit, by what the Enemy has done since anybody saw them. At an Enemy in sight, and at one who is still as they were, both are about equal. At an Enemy who has knelt or Ducked, and at one who has gone, far fewer hit than the Hit chance says.](../../../images/visuals/balance-pass-2026-12-29/promised-hits.svg 'The Hit chance is right, unless the Enemy has moved unseen. The Agents fired these 17,235 shots in 89 Tactical combats.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 89 Combats of `o-d4o0`, fought once more | – | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Orange dots, Hit chance | The average Hit chance of these shots. The game works it out just before each shot: of all lines that the shot may take within its [Firing cone](../../design/mechanics/tactical-combat.md#shots), the share that meets a part of the Enemy that can be seen, [Voxel](../../design/mechanics/tactical-combat.md#combat-map) by Voxel. | Computed by the game for each of 17,235 shots. It is computed for the Enemy as the side of the Agents last saw or heard them, because the side knows nothing newer. |
| Blue dots, Did hit | The share of the same shots that hit this Enemy. Nothing is rolled against the Hit chance. Chance draws one line within the same Firing cone, and the shot hits the first thing that truly stands in its way. | Counted in 89 Tactical combats of the Odds sample, in which one team had both rifles and combat pistols. They were fought once more with the same seeds and the same ends, to see each shot. |
| Gap between two dots | What the Agents did not know. In the two lower rows the Enemy has knelt, Ducked, or gone unseen, so the Hit chance is right for a body that is no longer there. | In the two upper rows the Agents knew how the Enemy stood. There the gap is no larger than chance makes it, so the computation itself is right. |
| What the Tactical AI makes of it | It weighs a shot by this Hit chance. At an Enemy whom nobody sees it counts only 35% of it, because they may have moved. The chart shows the Hit chance before that cut. | The 35% is a value of the Tactical AI. In the three lower rows together, a little more than a third of the expected hits came, so on average the 35% is about right. |
| Axis below | Shots that hit, of 100 at such an Enemy | Hits and misses of all distances together |
| Axis at the left | What the Enemy has done since the side of the Agents last saw or heard them, with the share of all shots that went at such an Enemy | Compared at each shot: how the Enemy truly was, and how that side took them to be |

<!-- visual: numbers -->

| The Enemy           | Share of the shots | Hit chance | Did hit |
| ------------------- | ------------------ | ---------- | ------- |
| In sight            | 62%                | 25.5%      | 25.1%   |
| Still as they were  | 10%                | 10.3%      | 10%     |
| Has knelt or Ducked | 18%                | 17.7%      | 4.3%    |
| Has gone            | 10%                | 9.6%       | 1.4%    |

These Campaigns and Combats are worth watching:

| Name         | Why it is worth watching                                                                   |
| ------------ | ------------------------------------------------------------------------------------------ |
| `mrpm-8`     | The best of the 12 Campaigns with Tactical combats: 67 Agents and 20% Panic after Turn 100 |
| `mrpm-9`     | The worst one: 34 Agents and 64% Panic, 14 sites Expired                                   |
| `i273-5`     | Bankrupt at Turn 124: of 33 Agents 12 are on Recovery and 7 on Contracting                 |
| `mrpm-9/9`   | Lost with odds of 86%: one Handler deals 227 damage, and all eight Agents together 154     |
| `mrpm-10/16` | Lost with odds of 97%: four of six Agents die at a safehouse                               |

## Where the time went

The computer fought and played for 4 h 10 min, on 12 threads with one core left free.

![What the agent worked on, step by step, and what the computer fought and played, by the time of day. The 1,801 and the 1,059 Tactical combats of the Odds sample ran for three hours beside steps 9, 10, and 8. Below that stand the threads of the processor. Available: 30 of 32. Frame: asked for, always 12 where it was recorded. Blue: with a job, 11.9 of 12 in the Odds sample.](../../../images/visuals/balance-pass-2026-12-29/time-by-step.svg 'Three hours of Tactical combats ran while the agent went on building. The hours are Pacific time on 2026-12-29. The wider a bar, the longer it took, and the numbers in the upper row are the steps of the plan. The lowest row shows how much of the processor was available, how much of it was asked for, and how much had a job.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Limit cases, 13:06 | Autopilot run, 640 and 12 Campaigns | Basic, by 120% of the Combat rating | [Assumed odds](../mandatory/result-basis.md#assumed-odds), and [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) in the 12 | – | Variant, only with Cheats, and the [Baseline](../../design/foundation/variants.md#glossary) in the 12, `792cb69` |
| Odds sample, 13:51 to 16:53 | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 2,860 Combats, `o-d4o0` | – | Baseline, `4882443` |
| Campaigns, 17:53 | Autopilot run, 200 and 12 Campaigns, `i273` and `mrpm` | Basic, by odds of 70% | [Modeled odds](../mandatory/result-basis.md#modeled-odds), and [Tactical – Simultaneous](../mandatory/result-basis.md#tactical) in the 12 | – | Baseline, `29c1aba` |
| Fights watched again, 18:31 | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 116 Combats of `o-d4o0` | – | Baseline, `4882443` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Grey boxes | What the agent worked on, with the numbers of the steps of the plan | Written down by the agent at the beginning and the end of each step, to the minute |
| Blue boxes | What the computer fought and played | Measured by the commands themselves |
| Axis below | Time of day on 2026-12-29, Pacific time. The wider a box, the longer it took. | The clock of the computer |
| Dashed line, Available | The 30 of 32 threads that a command may ask for. One core, i.e. two threads, stays free for the Game designer. | A rule of the commands |
| Frame, asked for | How many threads the command started. It asks for 12, because Tactical combats wait for the same memory: 30 at once took hardly less time than 12. | Set in the commands. "?" stands where nobody recorded how many had a job. For the Tactical combats watched again, nobody recorded what was asked for either, and the frame is drawn at 12 all the same. |
| Blue in the frame, with a job | How many threads had a Tactical combat or a Campaign to work on, on average | Measured by the commands. A thread with a job may still wait, for the memory or for other programs, so this is not how much of the processor it got. |
| Axis at the left, Threads of the processor | Only in the lowest row, from 0 to 32 | The number of threads that the processor has |
| Up and down | All rows ran at the same time. In the upper two, the height of a box says nothing. | – |

<!-- visual: numbers -->

| Step | When           | What the agent worked on                                                        |
| ---- | -------------- | ------------------------------------------------------------------------------- |
| 1–2  | 12:05 to 12:12 | The way of working into the specifications                                      |
| 3    | 12:12 to 12:33 | Less equipment                                                                  |
| 4    | 12:33 to 13:05 | The Campaign estimator                                                          |
| 5–6  | 13:05 to 13:45 | Review of the values, the Limit cases, and the command that has the teams fight |
| 7, 9 | 13:45 to 15:01 | The first Tactical combats, and the odds in the game                            |
| 10   | 15:02 to 16:38 | Settling a Mission quickly                                                      |
| 8    | 16:38 to 16:57 | The last form of the Odds model, and its test                                   |
| 10   | 16:57 to 17:09 | Publishing steps 9 and 10                                                       |
| 11   | 17:10 to 17:52 | The command of a Balance pass                                                   |
| 12   | 17:52 to 18:30 | Measuring the game, and finding the causes                                      |
| 13   | 18:30 to 18:59 | The combat pistol and the rifle                                                 |
| 14   | 18:59 to 19:31 | Every decision into the specifications                                          |
| 15   | 19:31 to 20:25 | The report                                                                      |

<!-- visual: numbers -->

| What the computer did | When | Time | Threads asked for | Threads with a job |
| --- | --- | --- | --- | --- |
| Limit cases | 13:06 to 13:38 | 32 min | 12 | ? |
| Drawing the teams of the Odds sample by Quick combats | 13:45 to 13:51 | 6 min 31 s | 12 | ? |
| 1,801 Tactical combats of the Odds sample | 13:51 to 15:42 | 1 h 51 min | 12 | 11.9 |
| 1,059 Tactical combats of the Odds sample | 15:45 to 16:53 | 1 h 8 min | 12 | 11.9 |
| 200 Campaigns with Modeled odds | 17:53 to 17:55 | 1 min 34 s | 12 | 11.7 |
| 12 Campaigns with Tactical combats | 17:55 to 18:01 | 6 min 12 s | 12 | 9.7 |
| Kept Tactical combats fought once more to see each shot | 18:31 to 18:54 | 23 min | ? | ? |

How much of the processor the threads really got was not recorded on that day. So it was measured afterwards, on 2026-12-30, with 24 Tactical combats of the Odds sample that were fought once more. The command asked for 12 threads. The other programs left 30.5 of 32 free, and it got 13.8, i.e. all that it had asked for and a little for the work that Node.js does beside it. A Balance pass records this for every run from now on.

What the time brought, and what should change next time:

| Question | Answer |
| --- | --- |
| What was waited for? | About half an hour in all, for the Campaigns and for the kept Tactical combats. The Odds sample was fought while the next steps were built. The ten slowest Tactical combats took 203 to 235 s, nine of them at Defend against HQ assault and one at Foil bioweapon release, with 49 to 64 Agents. The middle one took 30 s. Of the 37 minutes of `b-pjh8` itself, 27 were the agent's own work, above all the search for the causes. |
| What did it bring? | The Odds model, the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary), the Limit cases, and this measurement. No [Variant](../../design/foundation/variants.md#glossary) was played, so none was dropped. |
| Were the estimates wrong? | The Campaign estimator was, as said above. It cost no run, because it was corrected afterwards. |
| Did the processor work hard enough? | Yes for the Odds sample: 11.9 of 12 threads had a job, and 16 Tactical combats ended in a minute. A Campaign with Tactical combats cannot be split, so some threads were idle for 1 min 11 s at the end. The other 18 available threads were not asked for, because they would hardly have helped. |
| How much did it help to work side by side? | 31.1 Tactical combats ended in a minute with 12 threads and 5.3 with one, so 5.8 times as many. |
| What should change next time? | A command that lays out the causes saves up to 27 minutes of the agent's own work. Half as many Tactical combats for a first look after a change of a Weapon save 1 h 30 min. A new way of counting that is first checked on one Tactical combat saves 20 min. |

# What is still open

No Variant was tried, so all [suggested changes](#suggested-changes) went on to the next Balance pass. [What became of each](balance-pass-2026-12-31.md#what-became-of-the-first-suggestions) stands in its audit log. This was the plan until then:

1. **The Game designer chooses** which suggestions may be tried and gives the [Permission levels](../mandatory/balancing.md#glossary). Suggestion 5 is dropped: on 2026-12-31 the Game designer said that a single Turn is on purpose. Suggestions 1 to 4 need level 2 for the clock of the Factions, Recovery and research, and [Attribute points](../../design/mechanics/attributes.md#glossary), and suggestion 6 needs it for the Basic Autopilot AI.
2. **The agent would begin with the Basic Autopilot AI,** in a study of its own, because the values would otherwise be tuned to a Player who makes its mistakes. On 2026-12-28 the Game designer had wanted it to wait until the game is balanced, so this is for them to decide.
3. **Suggestions 1 to 4 are tried each alone,** then the best ones together. They change no Tactical combat, so the Odds sample stays valid, and 200 Campaigns with Modeled odds take 1.5 minutes. At the end 12 Campaigns with Tactical combats check the result.
4. **Suggestion 7** needs about 500 Tactical combats and no Campaign.
5. **Suggestions 8 and 9 come last and together,** because each makes the Odds sample stale.

Two rules of the Balance passes themselves were open as well. The first is decided since then, and the second is [asked again](balance-pass-2026-12-31.md#what-is-still-open):

- **The Balance target for Response Missions of operation level 3** counts the first 100 Turns. With suggestion 1 the first of them would come at about Turn 68, so the agent would count until Turn 150.
- **Some values belong to no Balance category,** so nobody may change them: what an Upgrade does, the [Agent cap](../../design/mechanics/domain-model.md#agency-and-agents) at the start, and with how many Agents and with which level, Weapon, and Armor a Campaign starts. The agent suggests a category of their own.
