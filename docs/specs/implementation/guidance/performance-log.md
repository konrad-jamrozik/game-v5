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
| Whole-number arithmetic | Engine actions | Applied | None: [Exact evaluation](../../design/foundation/numbers.md#exact-evaluation) in Numbers already allows any arithmetic that gives the exact result | `floorDivSafe` in `src/kernel/rational.ts`; `effectiveSkill` and `exhaustionOf` in `src/engine/mechanics/agents/agents.ts`; `rateSideInWholeNumbers` in `src/engine/mechanics/combat/combat.ts` | [Effective skill](../../design/mechanics/combat.md#skill-damage-and-armor), [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant), and the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) of a side are decided in ordinary whole numbers and fall back to Rational and BigInt only outside the safe-integer range. |

Batch hiring is the one change that alters play: hiring one Agent at a time let the earlier steps of the Turn routine act between hires on a larger [Roster size](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) each time, while one `hireAgents` lets them see the new Agents only once all of them are hired. With one hire per Player action instead, the same Campaign ends in the same Campaign state as before Performance Tier 2, in 4.0 s rather than 1.9 s.

Reverting Performance Tier 2 is suggested to start in the Spec repo, with `git revert` of `ed6ee40` and then `851e963`, followed by the `apply` skill, because the Implementation follows its specifications. The Whole-number arithmetic has no specification and is reverted in the Implementation alone, together with `tests/mechanics/whole-number-arithmetic.test.ts`. Reverting Action results alone, while keeping Batch hiring, is possible: the Basic Autopilot AI then reads the World state queries after every Player action again.

## Changes not applied

After Performance Tier 2, a late Turn still grows faster than the Agency. At Turn 234 with 3,580 Agents a Turn took about 750 ms, of which Action results took 44%, invariant checks 18%, and applying actions through Immer 14%, measured in [Autopilot Turn Growth](https://claude.ai/artifact/Dp6eyvbNYzUvs15CdSTBFP). The following Performance changes were found and are not applied.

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

The Game designer found that equipping an Agent with a Weapon through the [Equipment picker](../../design/ui/screens/agents-view.md#equip-table) at Turn 244, with 132 Agents, took about 200 ms before the picker closed and 200 ms more before the [Agent details](../../design/ui/screens/agents-view.md#agent-details) showed the new Weapon.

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

The three Applied changes were measured on a Campaign save of Turn 226 with 127 Agents, seed `perf-seed`, loaded into a build of each commit in headless Chromium, from choosing a row of the Equipment picker until the closed picker was painted and until the Agent details showed the new Weapon: the median of three rounds, the versions alternating within each round, each round the median of 10 equips. All three together took the closed picker from 410 ms to 33 ms and the updated Agent details from 799 ms to 67 ms. A CPU profile taken before them showed where most of the time was: the Agents View asked Action preview, for each of 110 Agents who can take orders and each of the three [Assignments](../../design/mechanics/domain-model.md#agency-and-agents), whether assigning them alone would succeed; each preview committed the action on an Immer draft with Lead discovery, and all of them ran again on each of the three refreshes, also while the Agent details hid the table. The available actions change gave Action preview its check, so it removed most of the lag. Headless Chromium without a GPU is slower than a desktop browser, and a first run before any change, on a busier machine, took 1.8 s and 3.8 s, so only the alternating rounds are compared.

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

Once the rules of [Tactical Combat](../../design/mechanics/tactical-combat.md) read the [Voxels](../../design/mechanics/tactical-combat.md#combat-map) of each [Piece](../../design/mechanics/tactical-combat.md#pieces) and of each body, a fight in the [Combat simulator V2](../../design/ui/screens/combat-simulator-v2.md#glossary) stalled for up to a second. Nearly all of the time went to the Tactical AI of that time, on which [Tile scores](#tile-scores-removed-2026-12-23) says more. The changes below are those that outlived it.

- **T3 thread:** Simultaneous Real-Time Combat Design, `df7ea1aa-b03e-45c5-92b1-45bd20f68f84`, 2026-12-07 to 2026-12-08.
- **Benchmark:** the [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) benchmark of [Measuring a Performance change](implementation-performance.md#measuring-a-performance-change), in Node, the versions interleaved, the median of three rounds.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| [Probes of a Tactical combat](implementation-performance.md#profiling-a-tactical-combat), `npm run perf:tactical`, and the address parameter `profile` | Tools | Applied, 2026-12-07, in [`03e11a3`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/03e11a38fb1fbd80845a03080e58fd08a3d81f7d) | Shows a slow [Tick](../../design/mechanics/tactical-combat.md#play) as counts of the work the rules were asked for | None; no measurable cost while off |
| A sight passes over a Piece that can stop no slope still open, and ends once every slope is stopped | Tactical AI | Applied, 2026-12-07, in [`d4abf03`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d4abf0349de67f03bfcf9660324ed296cd1e4cdd) | Exact; changes no result | About 7% on `town_block` |
| The state handed out frozen and taken back with no copy and no check, where the same [Game build](../../design/foundation/core-concepts.md#game-build-and-content) issued it | Tactical combat | Applied, 2026-12-07, in [`4584efa`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/4584efa63bc7758dcb8d52a740ba73d7c7ff6f58) | Exact; the copy and the check took more than the Ticks on `compound` | The mean of a Tick 60% less on `compound`, 36% less on `town_block` |
| The Ticks of a running Tactical combat, the replay, and the [Exposures](../../design/mechanics/tactical-ai.md#harm) worked out in a Web Worker, each state sent back as its changes | GUI | Applied, 2026-12-07, in [`e2739a8`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/e2739a8c987e87808a82b22714cc535a6b75bacb) | Exact; the rules no longer hold up a frame | The 99th percentile of a frame of the large fight at 1× from 83 ms to 16.8 ms |
| Graphics compiled while the fight is paused, so that nothing is compiled on its first draw | GUI | Proposed | The graphics hardware stalls for 400 to 520 ms the first time something is drawn | Not estimated |
| Measure only as much as the question needs: one run for a hash check, a part of the benchmark while working, and the whole benchmark three times only for the final before and after | Tools | Applied, 2026-12-08, in the Spec repo commit [`2a56e9c`](https://github.com/konrad-jamrozik/game-v5/commit/2a56e9c49d8ab1d41bbb96b224ae61ee7b92d401) | Four comparisons of one change took about 75 minutes of benchmarking | Estimated: from about 75 minutes to 15 or 20 |
| The benchmark script plays the fights side by side, one process for each up to the number of cores, for a hash check or for counts, and prints no time | Tools | Applied, 2026-12-07, in [`d3494e5`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d3494e580f9bc3d0805457376bded9cd4561cb44), with one worker thread for each fight | One run takes about 2 minutes, of which the large fight takes three quarters | Estimated: a run in a few seconds. Observed: a hash check of the whole benchmark in 34 s, bound by the slowest fight of the large fight |
| [Estimated Hit chances](../../design/mechanics/tactical-ai.md#estimated-hit-chance) for every [Damage rate](../../design/mechanics/tactical-ai.md#harm): an [Open Hit chance](../../design/mechanics/tactical-ai.md#harm) table for each body and each of 32 directions, with 4 widths for each doubling of the width, and a [Cover table](../../design/mechanics/tactical-ai.md#harm) entry for each [Tile](../../design/mechanics/tactical-combat.md#combat-map), body, and direction, formed the first time it is read and kept for every ground in which the Pieces beside the Tile stand as they did; the rows of sight kept for every ground in which Sight is Blocked in the same places | Tactical AI | Applied, 2026-12-08, in [`73b7908`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/73b7908fd1c6b0371f68f187850c5129ea2964b3), following the Spec repo commit [`a693e48`](https://github.com/konrad-jamrozik/game-v5/commit/a693e48411d89e7943a1b16ea9bcfb651bb26298) | Changes the rules: a Damage rate walks no line, and only a shot value reads the [Hit chance](../../design/mechanics/combat.md#combat-rounds-and-results). Over the Damage rates of the decisions of 6 seeds of each fight, the [Estimated Hit chance](../../design/mechanics/tactical-ai.md#harm) lies a mean of 108 thousandths from the Hit chance by lines, most of it from the Pieces between the two Tiles, which it leaves out, and from a narrow [Spread](../../design/mechanics/tactical-combat.md#shots), which hits the part of a body that shows nearly every time; a decision settles on another Tile in 10.5% of decisions | Estimated: up to the 29.8% that forming Hit chances took, and more of the weighing that they made slow. Observed: on the large fight a [Time Unit](../../design/mechanics/tactical-combat.md#play) from 18.2 ms to 11.1 ms on average, from 90 ms to 42 ms at the 99th percentile, and from 220 ms to 74 to 81 ms at the slowest |
| The clear weapon of the [Estimated Hit chance](../../design/mechanics/tactical-ai.md#estimated-hit-chance): for each Tile and each of the 32 directions, the stances whose Weapon voxel stands at one of the cover heights, kept in the Cover table row of the Tile beside its shown shares and formed the first time it is read | Tactical AI | Applied, 2026-12-08, in [`5201702`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/5201702e0620957ad920aba4b645f793fae37f64), following the Spec repo commit [`ac74b72`](https://github.com/konrad-jamrozik/game-v5/commit/ac74b724a723a74ca87e577ae71dfe9b83b74efb) | Changes the rules, so it is a design decision: a shooter whose own cover stands in front of their weapon deals nothing past it. It reads the cover heights at the Weapon voxel rather than the greatest top of a Piece beside the Tile, as the Spec repo commit [`85356a8`](https://github.com/konrad-jamrozik/game-v5/commit/85356a8a9acf59a1f79916fafa6b42e72ffda4dc) first had it, since such a top counts the lintel of a [Wall with window](../../design/mechanics/tactical-combat.md#pieces) or a [Doorway](../../design/mechanics/tactical-combat.md#pieces), and the roof of a car, as cover at every height below it. Over the Damage rates of the decisions of 6 seeds of each fight, the Estimated Hit chance lies a mean of 101 thousandths from the Hit chance by lines, against 107 before and 134 with the greatest top; the Pieces beside the shooter cause 1% of that error, against 13% before; and a decision settles on another Tile than by Hit chances by lines in 10.4% of decisions, against 10.5% | Observed cost: none measurable. On the large fight, 3 seeds at the Speed 1× in 6 interleaved rounds, a Time Unit took a median of 13.0 ms on average against 13.8 ms, and 146 ms at the slowest against 158 ms, the fights taking another course after the change |
| The decisions that fall due in one Tick made in parallel in Web Workers, each reading the same state, their [Tactical orders](../../design/mechanics/tactical-combat.md#play) taken in a fixed order | Tactical AI | Proposed | Exact; scales with the cores of the machine | Not estimated |
| The walking of lines and the Hit chances written in a language compiled to WebAssembly, e.g. Rust | Tactical AI | Proposed | Exact where its arithmetic matches; most of the speed of native code for the part that takes the time | Estimated: 1.5 to 3 times faster for that part |
| The Implementation moved to a native game engine, e.g. Unreal Engine | Tactical AI | Rejected, 2026-12-08 | Native code is about 1.5 to 3 times faster here, while the rules would have to be written anew, the game would no longer run in the browser, and the same seed would need care to give the same fight on every machine | Not applied |

# Replay frame investigation, 2026-12-10

The Game designer found the [replay](../../design/ui/screens/combat-simulator-v2.md#end-and-replay) of a Tactical combat in the Combat simulator V2 slower than the fight itself, and jerky at the Speed 1×. At each frame the page asks its Web Worker for the state at the time of the slider and takes back the changes of that state. Two causes held frames up. The Worker takes the replay on from a state it kept, which the engine checks and so copies whole, so its answers carried the state the fight began in, the [Combat map](../../design/mechanics/tactical-combat.md#combat-map), and at times the whole [Tactical log](../../design/mechanics/tactical-combat.md#play), though nothing in them had changed. And the page's check of each answer makes about 200 values anew, e.g. its Combatants, and the engine kept each of them in the set of values it keeps as frozen, which it hands back with no copy; that set grew so fast that adding to it held a frame up for 20 to 60 ms every few seconds.

- **T3 thread:** Tactical AI, Balance, and Performance, `6e4c3161-72f7-45f1-96c5-905b76f05356`, 2026-12-10.
- **Benchmark:** [Frames in a browser](implementation-performance.md#profiling-a-tactical-combat) on `large_100_suburb`, the fight the Combat simulator V2 opens with, played to its end at the Speed 4×, then its replay from 3,000 Time Units on for 30 s at the Speed 1×, with each long stretch of the page's JavaScript recorded; one run of each, interleaved. In Node, what 300 answers of the replay from 1,500 Time Units on carried, of the HQ team against the Enemies of Defend against HQ assault on `large_100_suburb`.

| Replay of `large_100_suburb` for 30 s at the Speed 1× | Before | Answers by content | Also a state kept as frozen as a whole |
| --- | --- | --- | --- |
| Stretches of the page's JavaScript of 30 ms or more | 7, the longest 54 ms | 4, the longest 63 ms | 0 |
| Time spent freezing values | 594 ms | 497 ms | 163 ms |
| Time Units played in a second | 10.0 | 10.0 | 10.0 |

Frames over 33 ms varied from 0 to 10 from run to run of the same code, so the stretches of the page's JavaScript are the measure.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| The Worker answers the replay by content: a field of the state, or an entry of the Tactical log, crosses only where it holds otherwise than in the state the page has | GUI | Applied, 2026-12-10, in [`b3e6159`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/b3e6159b806f482b2a9190c1732d16f826cc2084) | Exact; of the 300 answers in Node, the state the fight began in crossed in 101, the Combat map in 77, and the whole Tactical log in 17, and none of them crosses since | Stretches of 30 ms or more from 7 to 4, and the time spent freezing values from 594 ms to 497 ms |
| A state the engine hands out kept as frozen as a whole, not each value within it, and so too the state the screen makes for the [Blast](../../design/mechanics/tactical-combat.md#blasts) of a set [Explosive](../../design/mechanics/tactical-combat.md#blasts) at each Tile pointed at | Tactical combat | Applied, 2026-12-10, in [`b3e6159`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/b3e6159b806f482b2a9190c1732d16f826cc2084) | Exact; a value within a state that is handed back on its own is now copied, e.g. the Combat map of the state that Restart combat of the [Tactics simulator](../../design/ui/screens/tactics-simulator.md) starts from | Stretches of 30 ms or more from 4 to 0, and the time spent freezing values from 497 ms to 163 ms |
| Frames in a browser measures the replay from a time, prints the Time Units played in a second, asks for the graphics card of high performance, and fails where the fight stops before its end | Tools | Applied, 2026-12-10, in [`b3e6159`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/b3e6159b806f482b2a9190c1732d16f826cc2084), with [Frames in a browser](implementation-performance.md#profiling-a-tactical-combat) | Measures the replay as the Game designer plays it | None |

# Large fight Time Unit investigation, 2026-12-10

The large fight took up to 338 ms for a Time Unit, against the 100 ms of its [Responsiveness target](implementation-performance.md#responsiveness-targets). Its slowest Ticks were those after each [Blast](../../design/mechanics/tactical-combat.md#blasts), which drops the list of the Tiles that a Tile would have in [sight](../../design/mechanics/tactical-combat.md#position-and-sight) for every Tile within the sight range of where Sight is Blocked otherwise. In the middle of a fight that is nearly every Tile a [Combatant](../../design/mechanics/domain-model.md#combatants) stands on, so one Tick worked out up to 129 lists, at about 0.93 ms each.

- **T3 thread:** Tactical AI, Balance, and Performance, `6e4c3161-72f7-45f1-96c5-905b76f05356`, 2026-12-10.
- **Benchmark:** the Tactical combat benchmark, three rounds, interleaved with the version before, the median of each kept; the probes of the slowest Ticks, and of each Time Unit of the large fight added up; a hash check of all 18 fights after each change. The checks of every line worked out when a ground is built came last, and were measured on `compound` and `town_block` alone, three rounds interleaved.

| Large fight, 6 seeds           | Before   | After    |
| ------------------------------ | -------- | -------- |
| Mean of a Time Unit            | 33.6 ms  | 28.8 ms  |
| 99th percentile of a Time Unit | 119.9 ms | 90.7 ms  |
| Slowest Time Unit              | 337.6 ms | 152.7 ms |
| Slowest Tick                   | 170.2 ms | 66.2 ms  |

On `compound` and `town_block` the slowest Tick fell from 24.5 ms to 18.9 ms and from 37.4 ms to 24.0 ms. Part of these gains came from a change to [Tile scores](#tile-scores-removed-2026-12-23), which is gone.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| A [Line of sight](../../design/mechanics/tactical-combat.md#position-and-sight) read from the checks of its line, kept for each offset within the sight range, against one array of where Sight is Blocked, rather than the line walked anew through a function for each Piece | Tactical combat | Applied, 2026-12-10, in [`d517834`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d517834c64f5e554471afc870a6d1fde1cd8c985) | Exact; the walk of the line is still the one implementation of the rule, and gives the checks | The Tiles one Tile would have in sight from 0.93 ms to 0.43 ms, with the probes on |
| After a Blast, the Tiles a Tile would have in sight worked out from its list before, walking only the lines that cross the rectangle of where Sight is Blocked otherwise, since every Tile a line reads is one it passes over | Tactical AI | Applied, 2026-12-10, in [`d517834`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d517834c64f5e554471afc870a6d1fde1cd8c985) | Exact; over 2 seeds of the large fight a Blast dropped 8,903 of the 8,986 lists worked out | Such a list from about 0.5 ms to 0.07 to 0.16 ms, and the slowest Tick but the first from 165 ms to 51 ms, with the probes on |
| The checks of every line worked out when the first ground of a width and sight range is built, which Begin does, rather than when each is first read | Tactical combat | Applied, 2026-12-10, in [`d517834`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/d517834c64f5e554471afc870a6d1fde1cd8c985) | Exact; worked out as they were read, they took about 7 ms of the first Tick of the first fight | The slowest Tick of `compound`, the first Tick of its first fight, from 33.6 ms to 18.9 ms |

# Use explosive investigation, 2026-12-12

Since its Combatants come from [TacticalCombatTeams](../../design/mechanics/attributes.md#tacticalcombatteam), the large fight has three Grenadiers, each with a rocket that reaches 40 Tiles, and its slowest Time Unit rose to 192 ms, against the 100 ms of its [Responsiveness target](implementation-performance.md#responsiveness-targets). A [decision](../../design/mechanics/tactical-ai.md#decisions) weighs a [Use explosive](../../design/mechanics/tactical-combat.md#play) at the Tile of each opponent and at the Tiles beside it, and for every one of them it worked out which [Voxel columns](../../design/mechanics/tactical-combat.md#combat-map) the [Blast](../../design/mechanics/tactical-combat.md#blasts) would break, since its harm, its flames, and the cover it would bring down all follow from that. This took 104 ms of the 107 ms of the slowest Tick.

- **T3 thread:** Tactical Combat v2 Improvement Ideas, `7ce6e3e9-5c54-4a0c-ad76-690efdd546c7`, 2026-12-12.
- **Benchmark:** the large fight of the Tactical combat benchmark over its first 2 seeds, three runs of each version, interleaved, the median of each kept; a hash check of all 18 fights.

| Large fight, 2 seeds           | Before   | After   |
| ------------------------------ | -------- | ------- |
| Mean of a Time Unit            | 18.3 ms  | 17.8 ms |
| 99th percentile of a Time Unit | 41.2 ms  | 36.7 ms |
| Slowest Time Unit              | 192.1 ms | 62.1 ms |
| Slowest Tick                   | 118.3 ms | 27.5 ms |

Over all 6 seeds the large fight now takes 65.9 ms for its slowest Time Unit, and the slowest Tick is 19.1 ms on `compound` and 14.9 ms on `town_block`, so the benchmark meets each of its Responsiveness targets.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| The Use explosives weighed from the one that could be worth the most down, by an upper bound of the [Blast value](../../design/mechanics/tactical-ai.md#tactical-order-of-a-decision) that reads no Voxel, until none that is left could be worth as much as the best so far | Tactical AI | Applied, 2026-12-12, in [`6389b15`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/6389b15f3fd8e723881e8a268eaa7b478281c13e) | Exact; the bound counts every opponent near enough to the [Blast point](../../design/mechanics/tactical-combat.md#blasts) as if no Piece stood between them, and the cover of an opponent only where a Piece beside their Tile may break | The slowest Time Unit of the large fight from 192.1 ms to 62.1 ms, and its slowest Tick from 118.3 ms to 27.5 ms |

# Line of fire and PoV view investigation, 2026-12-12

Since a Combatant who goes forward stops where they can shoot, more of the large fight is spent in shooting, and the mean of its Time Units rose from 35.0 ms to 44.1 ms. A fifth of the fight went into one question: a Combatant [Firing wildly](../../design/mechanics/tactical-strain.md#the-nerve) asks in every Tick for their [Line of fire](../../design/mechanics/tactical-combat.md#shots) to each opponent whom their side knows of. A Line of fire was kept only until any body moved, which one of 129 Combatants does in most Ticks, so the rules looked at the same [Walls](../../design/mechanics/tactical-combat.md#pieces) over and over.

The [PoV view](../../design/ui/screens/combat-simulator-v2.md#pov-view) draws the fight a second time, and while it was open up to 6 frames in 45 s took more than 50 ms, the slowest 283 ms, waiting for the graphics card. A trace of it showed two causes in the drawing. A shader is made ready only once something is drawn with it, e.g. the figure of the first [Contact](../../design/mechanics/tactical-combat.md#position-and-sight). And the small pictures of names, symbols, and the [Spread](../../design/mechanics/tactical-combat.md#shots) were drawn on canvases held by the graphics card, from which a new one took up to 128 ms to reach its texture.

A third cause is not in the drawing, and showed with the [PoV view](../../design/ui/screens/combat-simulator-v2.md#glossary) closed too. The browser closes its sound output some seconds after the last [Sound](../../design/ui/sounds.md#glossary), and a game opened at the address of the Combat simulator V2 [plays no music](../../design/ui/music.md#playback) that would keep it open. So the Sound of the first [Fire](../../design/mechanics/tactical-combat.md#shots) had to open it again, which took about 0.3 s, once 2.3 s, and held up frames for up to 133 ms just after the first Fire and the first [Release](../../design/mechanics/tactical-combat.md#blasts).

- **T3 thread:** Tactical Combat v2 Improvement Ideas, `7ce6e3e9-5c54-4a0c-ad76-690efdd546c7`, 2026-12-12.
- **Benchmark:** the large fight over its first 2 seeds, three runs of each version, interleaved, the median of each kept, and a hash check of all 18 fights. The machine ran at about half the speed of the investigation above, so these times compare with each other only. Frames in a browser on `large_100_suburb` at the Speed 1×: three runs of 45 s before any change, then 15 runs of 34 s or more of each later version, interleaved, one of them at the Speed 0.5×; in 10 of the last 15 the measurement itself played the silence. A pause that comes once or twice in a fight shows only in that many runs: the first three runs with the changes of the drawing had none.

| Large fight, 2 seeds           | Before the Firing positions | With them | With the Performance change too |
| ------------------------------ | --------------------------- | --------- | ------------------------------- |
| Mean of a Time Unit            | 35.0 ms                     | 44.1 ms   | 35.4 ms                         |
| 99th percentile of a Time Unit | 80.4 ms                     | 104.7 ms  | 78.4 ms                         |
| Slowest Time Unit              | 105.9 ms                    | 151.3 ms  | 147.6 ms                        |
| Slowest Tick                   | 44.6 ms                     | 67.8 ms   | 66.2 ms                         |

The slowest Time Unit of the same code varied from 103.5 ms to 191.2 ms, so the mean and the 99th percentile are the measure.

| PoV view open | Before | With the changes of the drawing | With the sound output kept open too |
| --- | --- | --- | --- |
| Runs with a frame over 40 ms | 3 of 3 | 10 of 15 | 0 of 15 |
| Slowest frame | 283 ms | 117 ms | At most 40 ms |
| Latest of the first 5 Sounds of a run | Not measured | 251 to 2,316 ms late | 29 to 69 ms late |

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| The pairs of a shooter and a body between which the ground alone leaves no Line of fire kept for each state of the ground | Tactical combat | Applied, 2026-12-12, in [`aa0862d`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/aa0862d3cb444bc90c13b365a3a85c27508e591d) | Exact; the ground changes only as a [Door](../../design/mechanics/tactical-combat.md#pieces) opens or a Voxel column breaks | The mean of a Time Unit of the large fight from 44.1 ms to 35.4 ms |
| The scene of the [Map view](../../design/ui/screens/combat-simulator-v2.md#glossary), as it opens, draws once, onto one point, also what is still empty, e.g. the glow of the shots, and what it otherwise makes when first needed, e.g. the figure of a [Contact](../../design/mechanics/tactical-combat.md#position-and-sight) | GUI | Applied, 2026-12-12, in [`aa0862d`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/aa0862d3cb444bc90c13b365a3a85c27508e591d) | It already drew what it hid, but a mesh of no solids had no shader made ready | The frames that waited 70 to 133 ms in drawing, gone |
| The pictures of names, symbols, and the Spread drawn on canvases in memory | GUI | Applied, 2026-12-12, in [`aa0862d`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/aa0862d3cb444bc90c13b365a3a85c27508e591d) | The first of them took 81 ms to reach its texture from the graphics card, and 6 ms from memory | The frames that waited for such a picture, gone |
| Silence played over and over while a Tactical combat or its replay runs, which keeps the sound output of the browser open | GUI | Applied, 2026-12-12, in [`f509ad2`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/f509ad26c444e57a1ed65a447f04b77c6c5ca522) | Only then, since a sound output that is always open could keep the computer from going to sleep | The runs with a frame over 40 ms from 10 of 15 to none, and the first Sounds at most 69 ms late in place of up to 2.3 s |
| The Spread and the Hit chance beside the selected Combatant written into one texture, as wide as their widest text | GUI | Applied, 2026-12-12, in [`52e97fa`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/52e97fa61484ec2d4236792409b1d56e3362dfcc) | Each new text made a new texture, in an [Aim](../../design/mechanics/tactical-combat.md#shots) nearly every frame | None: 6 of 23 runs had a frame over 40 ms before, and 7 of 23 after |
| A figure that is hit drawn together with its flash, in place of a mesh for each step of the flash | GUI | Rejected, 2026-12-12 | Those meshes held up no frame, and the flash would be weaker where two surfaces of a figure overlap | None: 3 of 8 runs had a frame over 40 ms before, and 2 of 8 after. Not applied |
| The lights of the shots never wholly dark, so that their number never changes | GUI | Rejected, 2026-12-12 | The first light of a shot held up no frame | None: 3 of 12 runs had a frame over 40 ms before, and 5 of 12 after. Not applied |
| The bodies in front of a Line of fire chosen by their distance from it before any is looked at | Tactical combat | Proposed | Finding which part of its width each of them covers took 5.4% of the large fight | Not estimated |

# Benchmark record investigation, 2026-12-16

The Game designer asked where the time of a fight in the Combat simulator V2 goes. The times and profiles of the investigations above had been kept only in temporary files, most of which were gone, and 11% of the large fight lay in no probe. So the runs of the benchmarks now save [Benchmark records](implementation-performance.md#benchmark-records), and this is the first of them. No rule changed: all 18 fights ended in the same states.

- **T3 thread:** Combat Simulator v2 Performance Review, `209f4381-1175-4041-ba19-9e849afdd053`, 2026-12-16.
- **Artifacts:** [Combat simulator V2 profile](https://claude.ai/artifact/Bh9681trGMibXVCKES3oqY), the [Benchmark record](implementation-performance.md#glossary) drawn as a page. [Combat simulator V2 before and after](https://claude.ai/artifact/7mvKhrXLMd1BQLGfHrFEGp), the changes below measured against it.
- **Benchmark:** the whole Tactical combat benchmark in three rounds with its profile, `2026-12-16-0811-tactical-18a45ea`, at a [Machine speed](implementation-performance.md#glossary) of 0.95. Frames in a browser on `large_100_suburb` at the Speed 1×: the fight for 78 s and its replay for 61 s, `2026-12-16-0820-browser-18a45ea` and `2026-12-16-0821-browser-18a45ea`, and each traced for 15 s, `2026-12-16-0823-browser-18a45ea` and `2026-12-16-0824-browser-18a45ea`. After the changes below, the same runs again: `2026-12-16-1026-tactical-b8df070`, at a Machine speed of 0.97, `2026-12-16-1036-browser-b8df070` and `2026-12-16-1038-browser-b8df070`, and traced `2026-12-16-1034-browser-b8df070` and `2026-12-16-1035-browser-b8df070`.

Every [Responsiveness target](implementation-performance.md#responsiveness-targets) of a Tactical combat is met while the machine has little else to do:

| Measured                                | Result  | Target |
| --------------------------------------- | ------- | ------ |
| Mean of a Time Unit of the large fight  | 14.3 ms | 50 ms  |
| Slowest Time Unit of the large fight    | 47.7 ms | 100 ms |
| Slowest Tick on `compound`              | 13.3 ms | 30 ms  |
| Slowest Tick on `town_block`            | 11.6 ms | 30 ms  |
| Slowest frame, the fight and the replay | 16.8 ms | 50 ms  |

A busy machine is what misses them. The large fight on the seed 1 took 16.9 ms a Time Unit in this run, and 49.7 ms a quarter of an hour earlier, while other programs kept 16 of the 32 threads of the machine busy; its slowest Time Unit then took 475 ms.

In the browser, the page is busy 43% of the time during the fight, and the Worker, which works the rules out, 10%.

The changes below, and fewer Tiles weighed by [Tile scores](#tile-scores-removed-2026-12-23), then halved the large fight. The mean times are worked out for a Machine speed of 1, the slowest are as measured.

| Measured                             | Before  | After   |
| ------------------------------------ | ------- | ------- |
| Mean of a Time Unit, `compound`      | 1.15 ms | 0.59 ms |
| Mean of a Time Unit, `town_block`    | 2.36 ms | 0.93 ms |
| Mean of a Time Unit, the large fight | 13.6 ms | 6.9 ms  |
| Slowest Time Unit of the large fight | 47.7 ms | 29.5 ms |
| Slowest Tick on `compound`           | 13.3 ms | 12.6 ms |
| Slowest Tick on `town_block`         | 11.6 ms | 3.5 ms  |

In the browser, the two runs of the fight had no late frame. Of four runs of the replay, one had none, two had one, of 34 and 50 ms, and one had six, the longest 400 ms, each at another moment and with under 1 ms of rules in those that the page wrote down. A change that worked out fewer Lines of fire would now gain the most: they take 1.9 ms of a Time Unit of the large fight, more than any other part.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| Benchmark records, with probes that know the span each lies in, a Machine speed, `npm run perf:runs`, and `npm run perf:report` | Tools | Applied, 2026-12-16, in [`200c801`](https://github.com/konrad-jamrozik/game-v5/commit/200c801d361073871895b39985805db746a5ee8e), [`18a45ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/18a45eaded46261da946e330681cbb5acca82243), and [`0e91b8d`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/0e91b8dbd723ee5789681b9182e5b142df58ca99) | A later question is answered without measuring again | None; 0.2% of the large fight lies in no probe, in place of 11% |
| The Worker keeps its working state from one Tick to the next, in place of reading it from the state and making a new state unchangeable in each | Tactical combat | Applied, 2026-12-16, in [`9eb6ed0`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/9eb6ed00ec01ebb92644894786949bef0c747d8a) | Exact; only what a Tick changed is written into the state it hands out | The mean of a Time Unit 17% less on the large fight, 20% less on `town_block`, and 40% less on `compound` |
| The searches for ways and [Paths](../../design/mechanics/tactical-combat.md#position-and-sight) worked out only as far as a decision asks | Tactical AI | Applied, 2026-12-16, in [`33d6032`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/33d60327041610a1499f63322f04e123df5ca984) | Exact; a search stops once every Tile asked for has its answer, so no limit on the area was needed | With the change above, 27% to 34% less on the large fight, 37% to 42% on `town_block`, and 44% on `compound` |
| Sight changes looked for only where a Combatant or the Combat map changed | Tactical combat | Applied, 2026-12-16, in [`fe36f12`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/fe36f125b1553baae35a8e42826ca7832c7892ce) | Exact | From 0.74 ms to 0.08 ms of a Time Unit of the large fight |
| The [Open Hit chance](../../design/mechanics/tactical-ai.md#estimated-hit-chance) tables formed a few at a time while the Combatants are placed | Tactical AI | Applied, 2026-12-16, in [`b8df070`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/b8df070ea70c114a2d9c7d081259cb073172e4eb) | Exact; once a decision ended in one Tick, the first Tick of the first fight formed several | The slowest Tick on `compound` from 35.3 ms to 12.6 ms |
| The Combat map of a state from the Worker not checked again where it equals the one checked last | GUI | Applied, 2026-12-16, in [`fe36f12`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/fe36f125b1553baae35a8e42826ca7832c7892ce) | Exact | From 6% of the work of the page to none; the page as a whole not measurably less busy |
| The height of the Map view kept until the window changes, in place of asked of the browser for every symbol | GUI | Applied, 2026-12-16, in [`fe36f12`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/fe36f125b1553baae35a8e42826ca7832c7892ce) | Exact | From 4% of the work of the page in the fight and 7% in the replay to none; the page as a whole not measurably less busy |
| Two states compared by going through their properties with `for…in` | Tactical combat | Rejected, 2026-12-16 | Six times slower than by the lists of their keys | Not applied |

# Plans investigation, 2026-12-20

The Game designer asked for a Tactical AI that thinks ahead for a whole [Fire team](../../design/mechanics/tactical-ai.md#tactician), by [Plans](../../design/mechanics/tactical-ai.md#plan), beside the [Tile scores](#tile-scores-removed-2026-12-23) of that time, and whether the largest fights became slower or faster with it. Its first form held up the game: a Tick took up to 101 ms on `town_block`, and a Time Unit of the large fight up to 401 ms. The changes below brought it within every target.

- **T3 thread:** Squad AI [Flanking](../../design/mechanics/tactical-ai.md#deciding) and Player Commands, `52798d9b-753d-4257-a0e6-929f28d55f00`, 2026-12-20.
- **Benchmark:** the whole Tactical combat benchmark, three runs of each version, interleaved, on the fast cores of the machine alone, which ran at a Machine speed of 0.59 to 0.90. `2026-12-20-0332-tactical-0c87285-changed`, `2026-12-20-0335-tactical-0c87285-changed`, and `2026-12-20-0338-tactical-0c87285-changed`. Every Tick counts with the median of its three times.

| Measured                             | Plans   | Target |
| ------------------------------------ | ------- | ------ |
| Mean of a Time Unit, `compound`      | 1.11 ms | None   |
| Mean of a Time Unit, `town_block`    | 1.25 ms | None   |
| Mean of a Time Unit, the large fight | 13.0 ms | 50 ms  |
| The same for a Machine speed of 1    | 8.9 ms  | None   |
| Slowest Time Unit of the large fight | 96.5 ms | 100 ms |
| Slowest Tick on `compound`           | 27.5 ms | 30 ms  |
| Slowest Tick on `town_block`         | 29.1 ms | 30 ms  |

The work comes in bursts, whenever a [Tactician](../../design/mechanics/tactical-ai.md#tactician) weighs new Plans, which is what makes the slowest Ticks. In single runs on the slowed machine, the slowest Time Unit of the large fight took 106 to 131 ms.

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| What is kept for each Tile, i.e. its Cover table and how far it lies open, handed on when a Piece breaks or a Door opens | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Exact; only the Tiles near the change are worked out again. Working out all of them took 39% of the time of the ten slowest Plans | The slowest Tick on `town_block` from 75.9 ms to 29.3 ms, and the mean of its Time Unit from 1.56 ms to 1.10 ms |
| Whether an opponent is [Masked](../../design/mechanics/tactical-ai.md#harm) no more looked for only where they moved, or one who stood in the way of a shot at them did | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Exact | From 29% of the large fight to 1% |
| What one place sees of another kept until a Piece near the line between them changes, and what each Plan weighed came to kept as well | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Exact | With the two changes above, the mean of a Time Unit of the large fight from 17.2 ms to 12.4 ms |
| Two places looked at by a [Forecast](../../design/mechanics/tactical-ai.md#deciding) only where a Tile of one has a Tile of the other in sight | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Changes the rules a little: 88% of the looks had no such Tiles, and 98% of those saw nothing | Measured together with the next change |
| A Combatant who goes round another one in their way comes back to the way they had, in place of searching the whole Combat map for a new one | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Changes the rules: it was so for half of the [Steps](../../design/mechanics/tactical-combat.md#position-and-sight) of the large fight | With the change above, the mean of a Time Unit of the large fight from 12.4 ms to 10.2 ms |
| One Plan of a side made every third Tick, and those of the two sides in different Ticks | Tactical AI | Applied, 2026-12-20, in [`a6043ea`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a6043ea2e969fe80ec5aa2e3f6127ebda4a08a56) | Changes the rules: the Fire teams of a side that all want a new Plan get it over several Ticks | The slowest Time Unit of the large fight from 133.9 ms to 74.8 ms, at a Machine speed of 0.9 |

# Tile scores, removed 2026-12-23

Before [Plans](../../design/mechanics/tactical-ai.md#plan) the Tactical AI was Tile scores, in which each [Combatant](../../design/mechanics/domain-model.md#combatants) picked its own Tile. It was kept beside Plans for a while, and then removed because it was slower and fought worse. This note is all that is left of it, so that nobody builds it again. The last Implementation commit that has it is [`22b057a`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/22b057a6b80e759aeb480727c791c6701cfce0c6).

**How it worked.** At least every 200 Ticks, each Combatant took the 8 most promising Tiles in their reach by a cheap first score, and gave each of them a full score: the harm the Combatant would do from there, less the harm they would take there and on the way, less the time to get there, more for getting nearer to the opponents, for cover, and for a wide view. The Combatant went to the best one if that beat their present Tile clearly, and between two such decisions they answered what happened by quick checks. The [Tactician](../../design/mechanics/tactical-ai.md#tactician) planned nothing: it only had the halves of a side go forward in turn, and sent a group that got nowhere round an opponent.

**How it was slower.** The harm that a Combatant would take on a Tile is a sum over all opponents, and it was worked out for each Tile weighed, for each Combatant, again and again. So the work grew with the product of the two sides, while Plans weigh a few places for a whole Fire team against the nearest few opponents. Both were measured side by side on 2026-12-20, by the medians of three interleaved runs, in the [Benchmark records](implementation-performance.md#glossary) `2026-12-20-0331-tactical-0c87285`, `2026-12-20-0334-tactical-0c87285`, and `2026-12-20-0337-tactical-0c87285` for Tile scores and those of the [Plans investigation](#plans-investigation-2026-12-20) for Plans. The large fight is 30 against 99 on `depot`:

| Measured                                                                    | Tile scores | Plans   |
| --------------------------------------------------------------------------- | ----------- | ------- |
| Mean of a Time Unit, the large fight                                        | 31.1 ms     | 13.0 ms |
| The same for a [Machine speed](implementation-performance.md#glossary) of 1 | 26.6 ms     | 8.9 ms  |
| Mean of a Time Unit, `town_block`, 8 against 8                              | 1.85 ms     | 1.25 ms |
| Mean of a Time Unit, `compound`, 6 against 6                                | 1.41 ms     | 1.11 ms |
| Memory kept by the large fight                                              | 210 MB      | 84 MB   |
| Slowest Time Unit of the large fight                                        | 95.7 ms     | 96.5 ms |
| Slowest Tick on `compound`                                                  | 34.3 ms     | 27.5 ms |
| Slowest Tick on `town_block`                                                | 9.1 ms      | 29.1 ms |
| Work for the whole large fight                                              | 10.6 s      | 12.3 s  |

It was not slower in everything: Plans work in bursts, so their slowest Tick on `town_block` is longer, and their fights last longer, so a whole fight takes more work.

**What it took to get that far.** Its first form took up to 826 ms for a Tick on `town_block`, and a mean of 78.1 ms for a Time Unit of the large fight.

| Tried | Outcome |
| --- | --- |
| The harm of each opponent at each Tile kept and shared by a whole side | The mean of a Time Unit of the large fight from 43.2 ms to 16.6 ms |
| [Estimated Hit chances](../../design/mechanics/tactical-ai.md#estimated-hit-chance), which walk no line, in place of true ones | From 18.2 ms to 11.1 ms, and the slowest Time Unit from 220 ms to about 80 ms; Plans still use them |
| Full scores for only 8 Tiles in place of 43, picked by the cheap first score | With other changes, the mean of a Time Unit halved; the same Tile chosen in 91% to 96% of decisions |
| Tiles left out by an upper bound of their score | Rejected: at most 13% to 18% less time before the cost of the bound |
| Only Tiles behind cover weighed | Rejected: the same Tile chosen in only 67% to 80% of decisions |
| A decision every 400 Ticks in place of 200 | Rejected: 18% to 24% less time, but no further target met |
| Fewer slices of a body for each Hit chance | Rejected: 40% less time for each, but wrong by up to 99 percentage points for an accurate shooter |

**How it fought worse.** Nobody thought for the others, so the Combatants came into view one by one. The Game designer saw them run through a [Doorway](../../design/mechanics/tactical-combat.md#pieces) into the fire of whoever watched it, go to and fro between two Tiles, and hardly ever get round an opponent. More terms in the score, each with a value of its own to tune, did not cure that: what a Tile is worth depends on who else goes where, and no score of one Tile tells it.

# One Tactical AI for both Combat modes, 2026-12-26

The first form of [Plans](../../design/mechanics/tactical-ai.md#plan), whose speed is under [Plans investigation](#plans-investigation-2026-12-20), decided for the Combatants of a [Simultaneous](../../design/mechanics/tactical-combat.md#play) [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) until 2026-12-26. Then the layers of command of the [Turn-based](../../design/mechanics/tactical-combat.md#play) one took its place, so that both [Combat modes](../../design/mechanics/tactical-combat.md#play) have one Tactical AI. This section says why, so that nobody builds the first form again, and what it cost in speed. The last Implementation commit with the first form is [`5ae5f5c`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/5ae5f5c9ea320a6bbd23caddecb07b0e778ef0f0).

- **T3 thread:** Turn-based vs real-time AI, `e507a598-b2c6-440c-add3-4ea6fde69552`, 2026-12-24 to 2026-12-26.
- **Benchmark:** the whole Tactical combat benchmark in one round for each form, one after the other. The first form is `2026-12-25-2359-tactical-5ae5f5c`, at a [Machine speed](implementation-performance.md#glossary) of 0.36 to 0.62, and the present one `2026-12-25-2352-tactical-5ae5f5c-changed`, at 0.43 to 0.55. The gains below are ratios of two versions that played by turns in one process.

**How the first form worked.** The [Tactician](../../design/mechanics/tactical-ai.md#tactician) picked a few places for each Combatant of a Fire team, made several Plans from them, and played each Plan ahead for the whole Fire team in one [Forecast](../../design/mechanics/tactical-ai.md#deciding). The best Plan told each Combatant where to go, by which way, and when. Until there was another Plan, a Combatant did by themselves only what could not wait, e.g. shoot at whoever came into view.

**How it fought worse.** Nobody but the Tactician could think of something better to do, and it knew only the few places that it had picked. So whoever had nothing to do in a Plan stayed behind cover, and the Game designer saw half of the Enemies of a large fight crouch and do nothing. Nor did anybody look past a corner before they went on, or wait a moment longer for an opponent to be [Ducking](../../design/mechanics/tactical-combat.md#state-of-a-combatant). Now each Combatant weighs every Tile that they reach soon and plays the likeliest of what they may do ahead.

**What it costs.** There is far more to work out, since each Combatant now does it for themselves. A fight of 22 Combatants still keeps the [Speed](../../design/ui/screens/combat-simulator-v2.md#glossary) 1×, but at the Speed 4× it goes at about half of it, where the first form kept that too. In a fight of more than 26 Combatants each of them weighs less, so that it keeps its pace as well. The large fight of 30 against 99 goes at 8 to 10 Time Units a second in the browser, of the 10 that the Speed 1× asks for, and at about 6 for a few seconds where it is thickest. The drawing stays smooth, since the rules are worked out apart from it.

| Measured | First form | Now | [Target](implementation-performance.md#responsiveness-targets) |
| --- | --- | --- | --- |
| Mean of a Time Unit, the large fight | 37.3 ms | 85.1 ms |  |
| The same for a Machine speed of 1 | 13.3 ms | 39.8 ms | 50 ms |
| Slowest Time Unit of the large fight | 458 ms | 316 ms | 100 ms |
| Mean of a Time Unit, `town_block`, 8 against 8 | 3.50 ms | 18.8 ms |  |
| Mean of a Time Unit, `compound`, 6 against 6 | 2.66 ms | 10.1 ms |  |
| Slowest Tick on `town_block` | 104 ms | 130 ms | 30 ms |
| Slowest Tick on `compound` | 72.9 ms | 66.2 ms | 30 ms |

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| In a Simultaneous Tactical combat that begins with more than 26 Combatants each of them weighs less: only the 5 nearest opponents, fewer places and shots, and no ground that nobody has looked at. They go by the way that their [Team leader](../../design/mechanics/tactical-ai.md#tactician) found, and another [Job](../../design/mechanics/tactical-ai.md#plan) waits until they have done what they settled to do. One of them decides in each Tick in place of two | Tactical AI | Applied, 2026-12-26, in [`a62940e`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a62940e3c49b0ab7e830e7d4797b7e5739558944) | Changes what Combatants decide, in such a fight alone. No [Tactical AI test](../mandatory/tactical-ai-tests.md) has more than 26 Combatants. Without it the large fight goes at less than half the Speed 1× | 77% less time for a Time Unit of the large fight, and 69% less for its slowest. 75% less for a fight of 20 against 20 on `town_block` |
| In a Forecast, whoever sees nobody looks again only once somebody has moved or holds themselves in another way, and what they then find is kept | Tactical AI | Applied, 2026-12-26, in [`a62940e`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a62940e3c49b0ab7e830e7d4797b7e5739558944) | Exact. Before, they looked again at every Time Unit of the Forecast | A fight of the [Tactical AI tests](../../design/ui/screens/test-suite-screen.md#glossary) takes about 30% less time |
| Only a body near enough to the line of a shot is asked whether it stands in the way; what a Tile has in sight is kept for each state of the ground; and the lists by which what comes into view on a way is worked out are used again | Tactical AI | Applied, 2026-12-26, in [`a62940e`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/a62940e3c49b0ab7e830e7d4797b7e5739558944) | Exact | 5% less time on `compound`, 9% less on `town_block` |
| A decision in only every second Tick of the large fight | Tactical AI | Rejected, 2026-12-25 | A third of the Combatants then stood about and waited for their decision | A third less time |
| Everybody as they would be in a Forecast, held in plain objects of one shape | Tactical AI | Rejected, 2026-12-25 | No faster | Not applied |

# New PieceKinds investigation, 2026-12-27

The 21 CombatMaps of one place each brought 179 new PieceKinds, some of them very large, e.g. a cooling tower of 12 by 12 Tiles. The Game build had 172 PieceKinds before and has 351 now. Whatever was done for all of them at once became slow:

- Before the [Main menu](../../design/foundation/campaign-lifecycle.md#glossary) showed, the page formed the Voxels of every PieceKind, and so did each Web Worker, only to make sure that none is empty. This took nearly 0.5 s, where it had taken 0.1 s.
- Before the [Piece catalogue](../../design/ui/screens/piece-catalogue.md#glossary) showed, the page drew the small picture of every PieceKind from its Voxels, and before the [Brushes](../../design/ui/screens/combat-map-editor.md#glossary) of the [Tile objects](../../design/mechanics/tactical-combat.md#pieces) showed, that of every Tile object. For all PieceKinds this took 3.6 s.

How it was measured:

- **T3 thread:** Attribute and combat redesign, `560977c0-fe1a-4087-8a3f-21f059983ba4`, in its subagent Maps: a Combat map for each of the 21 Missions, 2026-12-27.
- **Benchmark:** each version opened in a browser by turns, from the address or the click until the screen or the panel shows, the two screens 9 times and the two panels 5 times, the median kept. A check of 76 fights of the Tactical AI tests, those on the [Normal maps](../../design/ui/screens/test-suite-screen.md#glossary) among them: all went the same.
- **What disturbs it:** with its power scheme "Balanced", Windows parks up to 28 of the 32 logical cores of this machine for minutes, even while threads wait for one. The two panels were measured in such a time, in which everything takes about 1.6 times as long. The browser tests then run into their time limits, 2 to 7 of the 81 in a run, also without the new PieceKinds. With three of them at a time they pass.

| What is opened              | Before the new PieceKinds | With them | With the Performance changes too |
| --------------------------- | ------------------------- | --------- | -------------------------------- |
| Main menu                   | 0.77 s                    | 1.55 s    | 0.75 s                           |
| Combat simulator V2         | 0.80 s                    | 1.68 s    | 0.79 s                           |
| Piece catalogue             | 1.29 s                    | 6.80 s    | 0.08 s                           |
| Brushes of the Tile objects | 1.33 s                    | 6.82 s    | 1.02 s                           |

| Performance change | Subsystem | Status | Reason | Observed gain |
| --- | --- | --- | --- | --- |
| The Voxels of a PieceKind formed when they are first asked for, e.g. as a Combat map that holds it is shown. Whether it has a Voxel is seen at the middle of its parts | Tactical combat | Applied, 2026-12-27, in [`18fb8e3`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/18fb8e36ec9a680180b43882aa6221b1c3f3775e) | Exact; a Combat map holds few of the PieceKinds, and the largest take the longest to form | The Main menu shows after 0.75 s in place of 1.55 s |
| The small picture of a PieceKind drawn once it first comes into view | GUI | Applied, 2026-12-27, in [`dfce4e1`](https://github.com/konrad-jamrozik/game-v5-impl-web/commit/dfce4e1d89096df5be6ad9c08b2bb2ad06189ba4) | Exact; a list shows few of its PieceKinds at a time | The Piece catalogue opens after 0.08 s in place of 6.80 s |
| Several Voxels side by side drawn as one in the small picture of a large PieceKind, where they fit into one pixel | GUI | Rejected, 2026-12-27 | 17 pictures changed, and thin parts were lost, e.g. the legs of a pylon | The largest picture drawn in a third of the time. Not applied |
