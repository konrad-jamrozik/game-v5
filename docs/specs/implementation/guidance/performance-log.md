# Performance Log

| Metadata | Value |
| --- | --- |
| Spec ID | PERFLOG |
| Family | Guidance |
| Audience | Engine designer, Implementer |
| Owns | The record of every Performance change considered for the current Implementation and its tools, with its status, reasons, Estimated and Observed gains, and commits, so that each Applied one can be reverted. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

Each Performance investigation adds a section, the latest last, and the rows of its [Performance changes](implementation-performance.md#glossary) change only their [Performance change status](implementation-performance.md#glossary), reasons, gains, and commits afterwards. How the gains are measured and what a row records are under [Implementation Performance](implementation-performance.md#recording-a-performance-change).

Every Applied Performance change adds code that a game with far fewer Agents and Upgrades would not need. The surest way to keep Turns fast is suggested to be fewer Agents and fewer Player actions per Turn, e.g. fewer and larger Upgrades; with few enough of both, the Applied changes can be reverted to make the code simpler.

# Glossary

| Term | Definition |
| --- | --- |
| Performance Tier 1 | The [Performance changes](implementation-performance.md#glossary) of the [Autopilot](../../design/foundation/engine-contract.md#autopilot) [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) investigation that alter no specification: each [Player action](../../design/foundation/engine-contract.md#player-actions-and-turns) costs less, and every [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) plays out exactly as before. |
| Performance Tier 2 | The Performance changes of the Autopilot Turn investigation that altered specifications: a Turn needs fewer full reads of the [Current world state](../../design/foundation/engine-contract.md#player-actions-and-turns) and fewer commits. |

# Autopilot Turn investigation, 2026-11-21

The Game designer found that Turns played by the [Basic Autopilot AI](../../design/autopilot-ais/basic-autopilot-ai.md) grew slow as the [Agency](../../design/mechanics/domain-model.md#agency-and-agents) grew. Profiling showed the rules of [Advance turn](../../design/foundation/engine-contract.md#player-actions-and-turns) took about 4% of the time and the [Per-action cost](implementation-performance.md#glossary) the rest.

- **T3 thread:** Speed Up Autopilot Turn Performance, `3bcde20e-372a-4a94-93ba-2c69831310ce`, 2026-11-21 to 2026-11-22.
- **Artifacts:** [Autopilot Speed-up Plan](https://claude.ai/artifact/VFaA2KENgokxxsA68xjuFJ), with the profile of one Player action and the estimated against the observed gains of each tier; [Autopilot Turn Growth](https://claude.ai/artifact/Dp6eyvbNYzUvs15CdSTBFP), with the time per Turn up to 3,580 Agents and the share and growth of each remaining cost.
- **Benchmark:** the Autopilot benchmark of [Measuring a Performance change](implementation-performance.md#measuring-a-performance-change). The Basic Autopilot AI was rewritten during the investigation, so the estimates come from an earlier benchmark of the same seed, 130 Turns and about 1,200 Agents, which took 22.0 s.

| Measurement | Before Performance Tier 1 | Performance Tier 1 | Performance Tiers 1 and 2 |
| --- | --- | --- | --- |
| Autopilot benchmark | 17.7 s | 5.1 s | 1.9 s |
| Estimated | 22.0 s | 5.3 s, 4.2× | 2.9 s, 7.6× |
| Observed |  | 3.5×; 4.9× in its own run, 38.1 s → 7.8 s, median of three | 9.3× overall; 2.7× on top of Performance Tier 1 |

## Performance Tier 1: cheaper Player actions

Performance Tier 1 is Applied in one commit of the [Implementation repo](../mandatory/implementation-placement.md#glossary), [`173acdcae0c642b80fa605216df52e3383868308`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/173acdcae0c642b80fa605216df52e3383868308), on 2026-11-22, and changes no specification. Its changes were measured together, so each row's [Estimated gain](implementation-performance.md#glossary) is the share of the earlier benchmark's time that the cost it removes took.

| Performance change | Subsystem | Status | Estimated gain | Where | What it does |
| --- | --- | --- | --- | --- | --- |
| Cached [Agent](../../design/mechanics/domain-model.md#agency-and-agents) views | Engine views | Applied | Most of 35%, the AI's full reads | `src/engine/views/views.ts`, `agentViews` | Keeps each Agent's frozen view in a `WeakMap` keyed by the Agent object, reused while the GDRs, the health recovery rate, and the [Upgrade bonus](../../design/mechanics/economy-and-upgrades.md#glossary) are unchanged. A commit that changes an Agent replaces its object, so a stale view is never found. |
| Incremental whole-number invariant | Engine commit | Applied | Most of 24%, the invariant check | `src/kernel/values.ts`, `findNonWholeNumber` | Remembers in a `WeakSet` the frozen objects, with every object under them frozen too, whose numbers are all whole, so each commit walks only the objects it created rather than the whole [Campaign state](../../design/foundation/core-concepts.md#campaign-and-session). |
| Cheap Save size check | [Campaign saves](../../design/foundation/engine-contract.md#persisted-data) | Applied | Part of 18%, the [Current Autosave](../../design/foundation/saves.md#autosave-kinds) | `src/engine/session/core.ts`, `writeSave` | Counts the UTF-8 bytes of a [Campaign save](../../design/foundation/engine-contract.md#persisted-data) only when its text is longer than a third of the [Save size limit](../../design/foundation/saves.md#save-size-limit), since one UTF-16 code unit takes at most 3 bytes. |
| Hiring counts without drafts | Engine actions | Applied | Part of 15%, Immer | `src/engine/actions/actions.ts`, hiring | Counts [Serving](../../design/mechanics/agents-spec.md#agent-statuses) Agents on the state the action started from, through Immer's `original`, rather than through a draft for each Agent. |
| Won [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) index | Engine actions | Applied | Part of 15%, Immer | `src/engine/mechanics/conditions/conditions.ts`, `src/engine/mechanics/leads/leads.ts` | Lead discovery reads the Won Missions once for all [Leads](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), as `wonMissionIndex`, instead of once for each `mission_won` [Condition](../../design/foundation/conditions.md#glossary). |
| Sorting by an index map | Advance turn | Applied | Not estimated; a sort was quadratic in the Agents | `src/engine/turn/advance.ts`, `sortByKeyOrder` | Advance turn sorts report items by a map of the order of Agents and [Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) instead of searching the keys inside every comparison. |

Reverting Performance Tier 1 is suggested to come after reverting Performance Tier 2, because Performance Tier 2's Action results find the changed Agents through the Cached Agent views. Each row can also be reverted alone, since none changes a result. A later commit may have changed the same files, so `git revert` can conflict; the rows name the functions each change added, so a change can also be taken out by hand.

## Performance Tier 2: fewer reads and fewer commits

The Game designer chose Performance Tier 2's changes on 2026-11-22 to remove the AI's full read before every Player action. They are Applied in two commits of the [Spec repo](../mandatory/implementation-placement.md#glossary), [`851e9638a13fc232daf7ebae7cb7810f6079200a`](https://github.com/konrad-jamrozik/game-v5/commit/851e9638a13fc232daf7ebae7cb7810f6079200a) and [`ed6ee402c7ef4dfda4b3ad675829e4a83cdf06ee`](https://github.com/konrad-jamrozik/game-v5/commit/ed6ee402c7ef4dfda4b3ad675829e4a83cdf06ee), and one commit of the Implementation repo, [`92d1d9114f2cb9ec728ce7818291a079ae209afe`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/92d1d9114f2cb9ec728ce7818291a079ae209afe). Estimated together at 1.8× on top of Performance Tier 1, they were Observed at 2.7×.

| Performance change | Subsystem | Status | Specifications | Implementation | What it does |
| --- | --- | --- | --- | --- | --- |
| Action results | Engine commit | Applied | [Action results](../../design/foundation/player-api.md#action-results) in [Player API](../../design/foundation/engine-contract.md#api-surfaces); the sentence on results under API hierarchy in [Engine Contract](../../design/foundation/engine-contract.md) | `worldStateChanges` in `src/engine/views/views.ts`, wired through `src/engine/rules.ts`, `src/engine/game-rules.ts`, `src/engine/session/core.ts`, and `src/engine/player-api.ts`; `src/ai/world-state-changes.ts` applies them | Every Player action other than Advance turn returns what it changed in what the two [World state](../../design/foundation/engine-contract.md#player-actions-and-turns) queries return, so a caller keeps its query results current without querying again. |
| Batch hiring | Engine actions | Applied | [Hiring Agents](../../design/mechanics/economy-and-upgrades.md#hiring-agents) in Economy and Upgrades, with its edge cases; the History View, Agents View, Charts View, History and Turn Report, and Agents specifications, which name the action | `hireAgents` in `src/engine/actions/actions.ts`, the Hire button, the CLI, the Money flow chart, and the History View lines; Campaign saves that name the old `hireAgent` stay loadable | `hireAgent()` became `hireAgents(count)`, so filling the roster is one Player action, one commit, one invariant check, and one [Current Autosave](../../design/foundation/saves.md#autosave-kinds) instead of one for each Agent. |
| The AI reads once per step | [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) | Applied | [Information](../../design/autopilot-ais/basic-autopilot-ai.md#information) and Purchases in Basic Autopilot AI | `src/ai/basic/basic-autopilot-ai.ts` | The Basic Autopilot AI reads both World state queries at the start of each step of its Turn routine and applies the changes its Player actions return, and hires every due Agent in one `hireAgents`. |
| Whole-number arithmetic | Engine actions | Applied | None: [Exact evaluation](../../design/foundation/numbers.md#exact-evaluation) in Numbers already allows any arithmetic that gives the exact result | `floorDivSafe` in `src/kernel/rational.ts`; `effectiveSkill` and `exhaustionOf` in `src/engine/mechanics/agents/agents.ts`; `rateSideInWholeNumbers` in `src/engine/mechanics/combat/combat.ts` | [Effective skill](../../design/mechanics/agents-spec.md#combatant-attributes), [exhaustion](../../design/mechanics/agents-spec.md#combatant-attributes), and the [Combat rating](../../design/mechanics/combat.md#combatant-condition-in-a-combat) of a side are decided in ordinary whole numbers and fall back to Rational and BigInt only outside the safe-integer range. |

Batch hiring is the one change that alters play: hiring one Agent at a time let the earlier steps of the Turn routine act between hires on a larger [Roster size](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) each time, while one `hireAgents` lets them see the new Agents only once all of them are hired. With one hire per Player action instead, the same Campaign ends in the same Campaign state as before Performance Tier 2, in 4.0 s rather than 1.9 s.

Reverting Performance Tier 2 is suggested to start in the Spec repo, with `git revert` of `ed6ee40` and then `851e963`, followed by the `apply` skill, because the Implementation follows its specifications. The Whole-number arithmetic has no specification and is reverted in the Implementation alone, together with `tests/mechanics/whole-number-arithmetic.test.ts`. Reverting Action results alone, while keeping Batch hiring, is possible: the Basic Autopilot AI then reads the World state queries after every Player action again.

## Changes not applied

After Performance Tier 2, a late Turn still grows faster than the Agency. At Turn 234 with 3,580 Agents a Turn took about 750 ms, of which Action results took 44%, invariant checks 18%, and applying actions through Immer 14%, measured in Autopilot Turn Growth. The following Performance changes were found and are not applied.

| Performance change | Subsystem | Status | Reason | Estimated gain |
| --- | --- | --- | --- | --- |
| Incremental Current Autosave: a base record written at the Turn start, a load, or an undo, and one small record appended for each Player action | Campaign saves | Postponed, 2026-11-22 | Needs a change to [Saves](../../design/foundation/saves.md#autosave-kinds) and [Storage Schema](storage-schema.md) and an append operation of [Game storage](../../design/foundation/engine-contract.md#persisted-data) that a half-written record cannot corrupt; the Game designer chose the other Performance Tier 2 changes first | 18% of the earlier benchmark; 3% of a late Turn after Performance Tier 2; also every GUI Player action |
| Keep the encoded [Turn-start state](../../design/foundation/engine-contract.md#player-actions-and-turns) until the next Advance turn | Campaign saves | Proposed | A smaller step toward the Incremental Current Autosave that needs no specification change | Most of the Current Autosave's encoding, not its write |
| Batch [Upgrade](../../design/mechanics/domain-model.md#agency-and-agents) purchases, e.g. `purchaseUpgrades(upgrade, count)` | Engine actions | Proposed | About 15 Upgrade purchases per late Turn, each a Player action that multiplies every Per-action cost; needs a specification change like Batch hiring | Not estimated; the largest, as it cuts the number of Player actions |
| Action results only for the Agents an action touched, and an Upgrade purchase returning the new Upgrade bonus once instead of every Agent | Engine commit | Proposed | Action results grow as about n^2.1 with the Agents; the Upgrade bonus part needs a change to Action results | Most of 44% of a late Turn |
| Invariant checks only of the instances a commit created or changed, with the full check kept for a loaded Campaign save and for tests | Engine commit | Proposed | Every commit loops over every [Campaign instance](../../design/foundation/core-concepts.md#campaign-instances) the Campaign ever had | Most of 18% of a late Turn |
| Counting Agents without draft proxies for the [Training](../../design/mechanics/agents-spec.md#assignments) and [Transport cap](../../design/mechanics/domain-model.md#agency-and-agents) checks | Engine actions | Proposed | Hiring already counts this way | Part of 14% of a late Turn |

## Autopilot Bench change

The Autopilot Bench in `tools/autopilot-bench/` of the Spec repo had made Campaigns about 45% slower by reading the Current world state around every Player action for its Campaign log, 47 s against 32 s on 130 Turns of seed `1-1`. [`f4c6c03ff9186db39bfcc73651d66a2871880f98`](https://github.com/konrad-jamrozik/game-v5/commit/f4c6c03ff9186db39bfcc73651d66a2871880f98) narrowed the reads to the Player actions that spend money, Observed at 35 s, and [`0bbec00`](https://github.com/konrad-jamrozik/game-v5/commit/0bbec00) dropped the reads, so that the bench reads every Turn of its charts from the [History](../../design/foundation/campaign-state.md#glossary), which the engine keeps anyway. Subsystem: Tools; status: Applied.

# GUI Player action investigation, 2026-11-27

The Game designer found that equipping an Agent with a Weapon through the [Equipment picker](../../design/ui/screens/agents-view.md#equipment-picker) at Turn 244, with 132 Agents, took about 200 ms before the picker closed and 200 ms more before the [Agent details](../../design/ui/screens/agents-view.md#agent-details) showed the new Weapon.

- **T3 thread:** `Weapon Assignment UI Lag`, `f952fe7d-076d-4fae-bf73-9002119903d9`, 2026-11-27 to 2026-12-01.
- **Artifact:** [Equip Lag Fixes](https://claude.ai/artifact/FFooPmz2GUGMYzkejXdm6g), with the browser and Node timings of each applied change before and after, and its estimate against what it gave.
- **Benchmark:** the GUI action benchmark of [Measuring a Performance change](implementation-performance.md#measuring-a-performance-change), at Turn 226 with 132 Agents, in Node, on `game-v5-impl-web` at `ea0f96f`.

| Cost of one Player action | Measured in Node |
| --- | --- |
| Engine commit of `equipAgent` | About 10 ms: Lead discovery's Won Mission index about 7 ms, the invariant check about 4 ms |
| Current Autosave | 2.2 MiB of text encoded and written for every Player action, awaited before the screen updates |
| One refresh of every query the Campaign screen reads | About 35 ms: available actions 25 ms, which copies the whole World state once for each Upgrade; History 5 ms, which copies every [History entry](../../design/foundation/world-history.md#glossary); [Retired world state](../../design/foundation/campaign-state.md#glossary) 4 ms |
| Refreshes for one Player action | 3: the GUI recomputes every query when its busy state starts, after the commit, and when its busy state ends, because its query cache is also invalidated by GUI-only changes |

The first 200 ms is the refresh that runs in the same render that closes the Equipment picker; the second is the commit, the Current Autosave, and the two later refreshes. No component of the Campaign screen is memoized, so each refresh renders the whole screen, the Agent table included.

| Performance change | Subsystem | Status | Reason | Estimated gain | Observed gain |
| --- | --- | --- | --- | --- | --- |
| Engine queries cached by the engine's revision alone, with the GUI's busy state and notices in a store of their own, and each query computed only when a shown screen reads it | GUI | Applied, 2026-12-01, in [`8303023`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/8303023f2335965283c6983522ef9e5a5be37cbf) | Removes two of the three refreshes, and the queries no shown screen reads | About 70 ms of 105 ms in Node | One refresh for each Player action instead of three; on top of the available actions change, the picker closed in 26 ms instead of 51 ms and the Agent details updated in 61 ms instead of 77 ms |
| Close the Equipment picker in its own render, and start the Player action in the next frame | GUI | Applied, 2026-12-01, in [`212171f`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/212171f47fa8016cdfeffc1036aca231cce76b3c) | Meets the one-frame target for a control that closes; changes no rule, since the picker already closes when a row is chosen | The first 200 ms as perceived | None measurable on top of the other two: the picker closed in 33 ms against 26 ms, and the Agent details updated in 67 ms against 61 ms, within the spread of the rounds |
| Available actions without copies of the World state, by checks that apply no action or by a discarded Immer draft | Engine views | Applied, 2026-12-01, in [`8bb144e`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/8bb144e243b36c5b4aaa07e54328d244162b002b), with Action preview checking the same way | One copy of the whole World state for each Upgrade on every refresh | 25 ms to under 1 ms per refresh | Available actions 22.7 ms to 0.27 ms, and the Agents View's previews 509 ms to 3.6 ms, per refresh in Node; the picker closed in 51 ms instead of 410 ms and the Agent details updated in 77 ms instead of 799 ms |
| Views return frozen parts of the Campaign state instead of copies, so an unchanged view keeps its identity, with memoized rows and panels and a virtualized Agent table | Engine views, GUI | Proposed | Copies grow with the History; identity lets React skip unchanged parts | 5 ms per refresh for the History; rendering not measured | Not applied |
| Current Autosave written after the screen updates, and at most about once a second and when the page is hidden, or only at Advance turn and when the page is hidden | Campaign saves | Proposed | The GUI waits for a 2.2 MiB write; writing less often needs a change to [Saves](../../design/foundation/saves.md#autosave-kinds) | Not measured in the browser; overlaps the Incremental Current Autosave | Not applied |
| A smaller Campaign save: the Retired world state and the History in records appended once per Turn, the Enemies of Mission sites no longer in play dropped, or older History entries kept in summary | Campaign saves | Proposed | The Campaign save grows every Turn, 2.2 MiB at Turn 226; changes [Saves](../../design/foundation/saves.md) and [Storage Schema](storage-schema.md) | Not estimated | Not applied |
| Lead discovery only when Missions change, or a Won Mission index kept in the Campaign state | Engine actions | Proposed | Every Player action reads every Mission the Campaign ever had | About 7 ms per Player action | Not applied |
| Invariant checks only at Advance turn or in [Dev mode](../../design/foundation/engine-contract.md#principals-and-access) and tests | Engine commit | Proposed | An alternative to checking only the changed instances | About 4 ms per Player action | Not applied |

The three Applied changes were measured on a Campaign save of Turn 226 with 127 Agents, seed `perf-seed`, loaded into a build of each commit in headless Chromium, from choosing a row of the Equipment picker until the closed picker was painted and until the Agent details showed the new Weapon: the median of three rounds, the versions alternating within each round, each round the median of 10 equips. All three together took the closed picker from 410 ms to 33 ms and the updated Agent details from 799 ms to 67 ms. A CPU profile taken before them showed where most of the time was: the Agents View asked Action preview, for each of 110 Agents that can take orders and each of the three [Assignments](../../design/mechanics/domain-model.md#agency-and-agents), whether assigning it alone would succeed; each preview committed the action on an Immer draft with Lead discovery, and all of them ran again on each of the three refreshes, also while the Agent details hid the table. The available actions change gave Action preview its check, so it removed most of the lag. Headless Chromium without a GPU is slower than a desktop browser, and a first run before any change, on a busier machine, took 1.8 s and 3.8 s, so only the alternating rounds are compared.

# Autopilot Autosave investigation, 2026-12-01

The Game designer asked whether an [Autopilot engagement](../../design/foundation/engine-contract.md#autopilot) keeps the Campaign state in memory and writes its [Autosaves](../../design/foundation/saves.md#autosave-kinds) only when it ends. It does not, because [Saves](../../design/foundation/saves.md#autosave-kinds) requires it to write as it goes. It writes the whole Current Autosave after every Player action of the Autopilot AI and after every Advance turn. At every Advance turn it also writes an [Autopilot Autosave](../../design/foundation/saves.md#autosave-kinds) and then removes the oldest one above the [Autopilot Autosave limit](../../design/foundation/saves.md#limits), so a 100-Turn engagement with the default limit of 5 writes 100 Autopilot Autosaves and removes 95.

- **T3 thread:** Weapon Assignment UI Lag, `f952fe7d-076d-4fae-bf73-9002119903d9`, 2026-12-01.
- **Benchmark:** the Basic Autopilot AI from seed `seed-2` for 230 Turns, ending with 132 Agents, in Node, on `game-v5-impl-web` at `f494a2d`. It ran three times with the Autosaves written and three times with the Current Autosave and the Autopilot Autosaves stubbed out, alternating. Separately, headless Chromium timed IndexedDB writes of Campaign saves of three sizes, in one transaction with their header as the GUI's Game storage writes them.

| Measurement                                             | Autosaves written       | Autosaves stubbed out |
| ------------------------------------------------------- | ----------------------- | --------------------- |
| Run time in Node                                        | 9.3 s, 13.5 s, 13.8 s   | 9.3 s, 12.0 s, 12.4 s |
| Campaign saves written                                  | 1,552, about 7 per Turn | 2                     |
| Text written                                            | 1,759 MiB               | 2 MiB                 |
| Time encoding and writing to the in-memory Game storage | 0.9 to 1.3 s            | Under 0.1 s           |

| Campaign save size | One IndexedDB write in headless Chromium |
| ------------------ | ---------------------------------------- |
| 0.5 MiB            | 1.7 ms                                   |
| 1.1 MiB            | 3.1 ms                                   |
| 2.2 MiB            | 5.3 ms                                   |

The run times vary by a few seconds between rounds because the machine's load changed, so the gain in Node is read from the time spent writing rather than from the totals. In the browser, the 1,759 MiB at about 2.6 ms per MiB is about 4.6 s of IndexedDB writes on top of the encoding. Not measured: the whole Autopilot engagement in the browser, and the GUI's refresh of every query after each Player action during it, which took about 35 ms per refresh at Turn 226 in the GUI Player action investigation and may cost more than the Autosaves.

| Performance change | Subsystem | Status | Reason | Estimated gain |
| --- | --- | --- | --- | --- |
| Autosaves of an Autopilot engagement written only when it ends: the Campaign state kept in memory, and the Current Autosave and the last Autopilot Autosaves, up to the Autopilot Autosave limit, written when disengagement completes and when the page is hidden | Campaign saves | Proposed | Nearly all of the 1,552 Campaign saves are replaced or removed within the same engagement. On 2026-12-01 the Game designer decided that an Autopilot engagement needs no crash safety, i.e. a crash may lose the play since its [Engagement Autosave](../../design/foundation/saves.md#autosave-kinds). Needs a change to [Saves](../../design/foundation/saves.md#autosave-kinds), whose Current Autosave is always current | About 1 s of 9 to 14 s in Node, about 10%; in the browser about 5 to 6 s more over 230 Turns, about 40 to 50 ms per late Turn |

# Tactical combat Tick investigation, 2026-12-07

Once the rules of [Tactical Combat](../../design/mechanics/tactical-combat.md) read the [Voxels](../../design/mechanics/tactical-combat.md#combat-map) of each [Piece](../../design/mechanics/tactical-combat.md#pieces) and of each body, a fight in the [Combat simulator V2](../../design/ui/screens/combat-simulator-v2.md#glossary) stalled for up to a second on the CombatMap `town_block`. Nearly all of the time went to the [Tactical AI](../../design/mechanics/tactical-ai.md) weighing [Tiles](../../design/mechanics/tactical-combat.md#combat-map): each [Candidate Tile](../../design/mechanics/tactical-ai.md#deciding) asks for the [Hit chances](../../design/mechanics/combat.md#combat-rounds-and-results) of every opponent against it, and each Hit chance walks the Pieces along its lines. The stalls were [Ticks](../../design/mechanics/tactical-combat.md#play) in which many [Combatants](../../design/mechanics/domain-model.md#combat) decided at once, e.g. when the fight begins or a Bound starts.

- **T3 thread:** Simultaneous Real-Time [Combat](../../design/mechanics/domain-model.md#combat) Design, `df7ea1aa-b03e-45c5-92b1-45bd20f68f84`, 2026-12-07.
- **Benchmark:** the [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) benchmark of [Measuring a Performance change](implementation-performance.md#measuring-a-performance-change), in Node, with one Tick a call and with as many Ticks a call as a frame of the Combat simulator V2 takes at the Speed 1×; the versions alternating within one session, the median of three rounds. The machine's speed changed between sessions by up to half, so only runs of one session are compared.

| Measurement, `town_block`, 8 against 8                                                 | Before  | After   |
| -------------------------------------------------------------------------------------- | ------- | ------- |
| Slowest Tick, one Tick a call                                                          | 826 ms  | 47 ms   |
| Slowest frame at the Speed 1×                                                          | 564 ms  | 50 ms   |
| Mean of a [Time Unit](../../design/mechanics/tactical-combat.md#play), one Tick a call | 30.3 ms | 10.4 ms |

On `compound`, 6 against 6, the slowest Tick fell from 298 ms to 16 ms, and the mean of a Time Unit to about 3 ms. Neither [Responsiveness target](implementation-performance.md#responsiveness-targets) of a Tactical combat is met on `town_block`: what stands in the way is the number of Hit chances a decision forms, at about 58 µs each.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| [Probes of a Tactical combat](implementation-performance.md#profiling-a-tactical-combat), `npm run perf:tactical`, and the address parameter `profile` | Tools | Applied, 2026-12-07, in [`03e11a3`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/03e11a38fb1fbd80845a03080e58fd08a3d81f7d) | Shows a slow Tick as counts of the work the rules were asked for | None; no measurable cost while off |
| A sight passes over a Piece that can stop no slope still open, and ends once every slope is stopped | Tactical AI | Applied, 2026-12-07, in [`d4abf03`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d4abf0349de67f03bfcf9660324ed296cd1e4cdd) | Exact; changes no result | About 7% on `town_block` |
| The state handed out frozen and taken back with no copy and no check, where the same [Game build](../../design/foundation/core-concepts.md#game-build-and-content) issued it | Tactical combat | Applied, 2026-12-07, in [`4584efa`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/4584efa63bc7758dcb8d52a740ba73d7c7ff6f58), with `scoreTiles` weighing only the Candidate Tiles | Exact; the copy and the check took more than the Ticks on `compound` | The mean of a Tick 60% less on `compound`, 36% less on `town_block` |
| A side [decides for one Combatant at a time](../../design/mechanics/tactical-ai.md#decisions), and a Tile beyond `fine_reach_time` is [weighed on the even columns and rows only](../../design/mechanics/tactical-ai.md#candidate-tiles) | Tactical AI | Applied, 2026-12-07, in [`c1355be`](https://github.com/konrad-jamrozik/game-v5/commit/c1355be2baff09cec45e7069b17bc0c59a3f0fef) and [`fabe434`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/fabe43456714dc4060e3f6ca466594b3de83f605) | Changes the rules: the Game designer accepted later and less precise decisions for faster fights | The slowest Tick from 826 ms to 487 ms on `town_block` |
| A decision [thinks over several Ticks](../../design/mechanics/tactical-ai.md#decisions), weighing at most `tiles_per_tick` Candidate Tiles in each, at 4 | Tactical AI | Applied, 2026-12-07, in [`2a9f7f3`](https://github.com/konrad-jamrozik/game-v5/commit/2a9f7f30a04d061df870ef93232bb654edf540c0), [`742cc7d`](https://github.com/konrad-jamrozik/game-v5/commit/742cc7deac18b199660bfd56f99cb7f162c20eb6), [`160c5ed`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/160c5ed9c5a8727fdf4c5411a847a6d9946795ab), and [`ca3c21e`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/ca3c21ef5add16f9e2982eb48c70a0a91445e8b9) | Caps the work of one Tick; a decision gives its [Tactical order](../../design/mechanics/tactical-combat.md#play) 2.4 Ticks after it starts on average and at most about 51 | The slowest Tick from 356 ms to 47 ms on `town_block` |
| Fewer slices of a body for the Hit chances of the Tactical AI | Tactical AI | Rejected, 2026-12-07 | 16 slices saved 40% of a Hit chance but strayed by up to 991 thousandths at [Spreads](../../design/mechanics/tactical-combat.md#shots) under 1°, beyond the 100 that [Damage rate](../../design/mechanics/tactical-ai.md#damage-rate) allows | Not applied |
| Score only the Tiles that can matter, by an upper bound of the [Tile score](../../design/mechanics/tactical-ai.md#tile-score) | Tactical AI | Rejected, 2026-12-07 | The bound uses the greatest [Offence](../../design/mechanics/tactical-ai.md#tile-score) a Tile could have, which averaged 910 against a best Tile score of 84, so no Tile was ever left out | Not applied |
| Cheaper Hit chances on long lines of fire, e.g. a sight kept for a pair of Tiles and bodies across the decisions of a side until a Voxel column on its way breaks, or fewer opponents weighed for Exposure | Tactical AI | Proposed | What remains of a Tick on `town_block` is the Hit chances, at about 58 µs each and up to 190 µs on long lines | Not estimated |

## The large fight

The Game designer then played the HQ team against the Enemies of Defend against HQ assault, 30 against 99, on `depot`, and the fight slowed to a crawl: Exposure sums every opponent for every Candidate Tile, and 99 Combatants that each decide every 200 Ticks never caught up. The large fight joined the Tactical combat benchmark, and the medians of three interleaved rounds on a quiet machine were:

| Large fight, `depot` | Before | After |
| --- | --- | --- |
| Mean of a Time Unit | 78.1 ms | 16.3 ms |
| Slowest Time Unit | 534 ms | 210 ms |
| Frames over 50 ms in 40 s at the Speed 1× in the browser | 29 | 4 to 6, from the graphics hardware and garbage collection |

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| A Combatant [decides only when its plan no longer holds](../../design/mechanics/tactical-ai.md#decisions) and answers the rest by [Reflexes](../../design/mechanics/tactical-ai.md#reflexes), and the others of a [Fire team](../../design/mechanics/tactical-ai.md#fire-teams) weigh only Tiles near their [Team leader](../../design/mechanics/tactical-ai.md#tactician) | Tactical AI | Applied, 2026-12-07, in [`c5de406`](https://github.com/konrad-jamrozik/game-v5/commit/c5de4064b5bfe7738a1b14f9f623b4646897ac13), [`834608f`](https://github.com/konrad-jamrozik/game-v5/commit/834608f80af165eadd3742190add83dc481d1acc), and [`01d4df5`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/01d4df58edbee63d17380dd7ea09972de98f36ad) | Changes the rules: a Team leader decides as before, and another Combatant of a [Fire team](../../design/mechanics/tactical-ai.md#tactician) takes the same Tile in 87% of decisions | The mean of a Time Unit of the large fight from 78.1 ms to 43.2 ms |
| A threat map of each side: the [Damage rate](../../design/mechanics/tactical-ai.md#tile-score) of each opponent at each Tile and body, kept until what it depends on changes and read by every Combatant of the side | Tactical AI | Applied, 2026-12-07, in [`93f6e16`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/93f6e16ff454729118a46a06a53c3bd3edeba67c) | Exact; every Combatant has the same body | The mean of a Time Unit of the large fight from 43.2 ms to 16.6 ms |
| The Ticks of a running Tactical combat, the replay, and the [Exposures](../../design/mechanics/tactical-ai.md#tile-score) worked out in a Web Worker, each state sent back as its changes | GUI | Applied, 2026-12-07, in [`e2739a8`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/e2739a8c987e87808a82b22714cc535a6b75bacb) | Exact; the rules no longer hold up a frame | The 99th percentile of a frame of the large fight at 1× from 83 ms to 16.8 ms |
| A `rethink_time` of 400 instead of 200 | Tactical AI | Rejected, 2026-12-07 | The mean of a Time Unit 18% to 24% less, but no further target met, and the others of a Fire team took the same Tile in 83% of decisions against 87% | Not applied |
| Graphics compiled while the fight is paused, so that nothing is compiled on its first draw | GUI | Proposed | The graphics hardware stalls for 400 to 520 ms the first time something is drawn | Not estimated |
| A cheaper opening of the large fight, when the first decisions of all 129 Combatants fall due | Tactical AI | Proposed | Its slowest Time Unit, about 210 ms, is the opening | Not estimated |
