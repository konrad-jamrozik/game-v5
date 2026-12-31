# Implementation Performance

| Metadata | Value |
| --- | --- |
| Spec ID | PERF |
| Family | Guidance |
| Audience | Engine designer, Implementer |
| Owns | Why play slows down as a Campaign grows, the responsiveness the Implementation is suggested to keep, how a Performance change is measured and recorded, and the profiling of a Tactical combat. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

Play slows down as a Campaign grows because much of the Implementation's work is repeated for every Player action, each time over the whole Campaign, while the Campaign keeps growing. Every speed-up adds code that a smaller game would not need, so each Performance change is measured before and after, and recorded with its reasons whether it is applied or not, in the [Performance Log](performance-log.md), so that a later change can build on it or revert it.

# Glossary

| Term | Definition |
| --- | --- |
| Per-action cost | Work that the engine, an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access), or the GUI does once for every [Player action](../../design/foundation/engine-contract.md#player-actions-and-turns), as opposed to once for every [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns). |
| Performance change | One change to the Implementation, the specifications, or a tool, considered in order to make play or a tool faster, recorded as one row of the Performance Log. |
| Performance investigation | One inquiry into a slowness, from its first measurement to the decision on every Performance change it found, recorded as one section of the Performance Log. |
| Subsystem | The part of the Implementation or of a tool that a Performance change alters; one of the [values a Performance Log row records](#recording-a-performance-change). |
| Performance change status | Where a Performance change stands: Proposed, Applied, Postponed, Rejected, or Reverted. |
| Estimated gain | The time a Performance change is expected to save, given before it is applied, with the measurement it is derived from. |
| Observed gain | The time a Performance change saved, measured on the same benchmark before and after it is applied. |
| Benchmark record | What one run of a benchmark saved for good: the code and the machine it ran on, every time it measured, and its profile where one was taken. |
| Machine speed | How fast the machine was during a measurement, read from a fixed calculation timed beside it: 1 where the calculation takes as long as on the Game designer's machine with nothing else to do, and 0.5 where it takes twice as long. |

# Where the time goes

A Turn's cost is roughly the number of Player actions in it times the Per-action cost. Both grow with the [Agency](../../design/mechanics/domain-model.md#agency-and-agents), so a late Turn costs about the square of the number of Agents. The rules of [Advance turn](../../design/foundation/engine-contract.md#player-actions-and-turns) themselves are a small part of it.

The [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) of the [Missions](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) are the exception. Each takes from a second to more than a minute, by the number of its [Combatants](../../design/mechanics/domain-model.md#combatants), and so longer than everything else in the Turn together. They are suggested to be fought side by side and apart from the GUI, so that the longest of them sets the wait and the screen answers meanwhile.

A Per-action cost is suggested to be proportional to what the Player action changed, never to the size of the [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). The costs that break this, found so far, are:

- **Engine commit:** the invariant check, the [Action results](../../design/foundation/player-api.md#action-results), and the [Current Autosave](../../design/foundation/saves.md#autosave-kinds), which encodes and writes the whole [Campaign save](../../design/foundation/engine-contract.md#persisted-data).
- **Engine views:** a query that copies or rebuilds the whole [Live world state](../../design/foundation/campaign-state.md#glossary), [Retired world state](../../design/foundation/campaign-state.md#glossary), or [History](../../design/foundation/campaign-state.md#glossary).
- **GUI refresh:** recomputing every query the GUI might show and rendering the whole Campaign screen again, possibly several times for one Player action.

# Responsiveness targets

The targets say when slowness is a defect rather than a cost of a large Campaign or a large fight. They are suggested on the Game designer's machine, those of a Campaign for a late Campaign, about Turn 250 with about 150 [Serving](../../design/mechanics/agents-spec.md#agent-statuses) Agents:

| Interaction | Suggested target |
| --- | --- |
| A Player action in the GUI, from the click to the updated screen | 100 ms |
| A control that closes or opens without a Player action, e.g. the [Equipment picker](../../design/ui/screens/agents-view.md#equip-table) | One frame, before any Player action it starts |
| One Turn played by the [Basic Autopilot AI](../../design/autopilot-ais/basic-autopilot-ai.md), but for the Tactical combats of its Missions | 100 ms |
| One [Tick](../../design/mechanics/tactical-combat.md#play) of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) of the Tactical combat benchmark on `compound` or `town_block`, so that a frame of the [Combat simulator](../../design/ui/screens/combat-simulator.md#glossary) at the Speed 1× is never held up | 30 ms at the slowest |
| One [Time Unit](../../design/mechanics/tactical-combat.md#play) of the large fight of the Tactical combat benchmark, so that it keeps the Speed 1× | 50 ms on average, and 100 ms at the slowest |
| A frame of the Combat simulator while a Tactical combat runs at the Speed 1×, whatever its size | 50 ms at the slowest, since the rules are worked out apart from the drawing |

A Performance investigation is suggested to end once its interaction keeps this target, or the time that the Game designer has named for it.

Only the Speed 1× must keep its pace and stay smooth. A faster Speed, e.g. 2× or 4×, may fall behind its pace and hold up a frame, so no target is set for it.

# Measuring a Performance change

A measurement compares versions rather than promising speeds, so the same benchmark runs before and after the change, on one machine, interleaved, e.g. old, new, old, new, old, new, and the median of each is kept. A machine that is busy with other work, e.g. a command that plays whole Campaigns, makes runs differ by several seconds, which interleaving exposes.

A Performance change that is meant to change no rule is suggested to be checked to end every benchmark Campaign in the same [Campaign state](../../design/foundation/core-concepts.md#campaign-and-session), e.g. by comparing a hash of the final Campaign state.

Repeated runs buy only steadier times, so each measurement is suggested to run no more than its question needs:

- **Hash check:** one run of each version, since a hash does not vary from run to run. The runs of a hash check may go side by side, since only times suffer from it.
- **Working measurement:** while a change is being made, a part of the benchmark, interleaved, e.g. the Tactical combat benchmark over its first 2 seeds, or only the fight that the change slows. One npm script plays such a fight by two versions of the code, by turns of a few Time Units.
- **Final measurement:** the whole benchmark, interleaved three times, once for the before and after that is reported or recorded in the Performance Log.

The benchmarks used so far:

| Benchmark | What it runs | Measures |
| --- | --- | --- |
| Autopilot benchmark | The Basic Autopilot AI for 130 Turns from seed `1-1` with a Reserve share of 10%, about 1,000 Agents at the end | Wall-clock time of the whole run |
| GUI action benchmark | The Basic Autopilot AI to about Turn 225, then `equipAgent` repeated on one [Agent](../../design/mechanics/domain-model.md#agency-and-agents), each followed by every query the GUI's Campaign screen reads, under a CPU profile | Time of one commit, of each query, and the functions that take it |
| Tactical combat benchmark | Tactical combats that the [Tactical AI](../../design/mechanics/tactical-ai.md) plays on both sides to their end through the [Session API](../../design/foundation/engine-contract.md#api-surfaces), with the [Attributes](../../design/mechanics/attributes.md#glossary) and the [Explosives](../../design/mechanics/tactical-combat.md#blasts) of their [Combatant archetypes](../../design/mechanics/attributes.md#glossary), over 6 seeds: the [TacticalCombatTeam](../../design/mechanics/attributes.md#tacticalcombatteam) `field_team` against `patrol_team`, 6 against 6, on the CombatMap `compound`, `recruit_team` against `cell_team`, 8 against 8, on `town_block`, and, as a large fight, `hq_garrison_team` against `hq_assault_team`, 30 against 99, on `depot` | Time of each Tick and each Time Unit: the mean, the 99th percentile, and the slowest; the [profile](#profiling-a-tactical-combat) of the slowest |

A benchmark of a Campaign is suggested to have the Tactical combats of its Missions decided at once, as a [Campaign test](../mandatory/campaign-tests.md#glossary) has them. They would otherwise take nearly all of its time, and the Tactical combat benchmark measures them apart.

A Node benchmark leaves out the browser: IndexedDB writes and React rendering are measured in the browser's performance profiler, and a Node figure is a lower bound of the browser's.

## Benchmark records

Every run of the Tactical combat benchmark, in Node or in a browser, is suggested to save a Benchmark record, so that a later question is answered without measuring again, and runs weeks apart compare.

- **Where:** outside both repositories, which would grow with every run: in the folder `performance_traces` of the game's folder in the Game designer's OneDrive, which backs it up. A measurement is never kept only in a temporary folder.
- **What it ran on:** the commit, with the changes not yet committed; the machine; its Machine speed throughout the run; and how many of its threads were busy, with every other program counted.
- **What it measured:** the time of every Tick, Time Unit, or frame rather than only their mean, the hash of every end state, and on request the [profile](#profiling-a-tactical-combat).
- **Comparing:** the same code takes twice as long at half the Machine speed, so times of runs that were not interleaved are compared as they would be at a Machine speed of 1. This leaves some of the difference, so a Final measurement is interleaved all the same.
- **Reading:** one npm script lists the Benchmark records and compares two of them, and another draws one as a page. The Performance Log names the Benchmark records that its gains come from.

# Profiling a Tactical combat

A Tactical combat slows down in bursts, e.g. a Tick in which many Combatants decide, so a mean hides what is felt, and a profiler's flame graph shows functions but not why a Tick asked for so much of them. The Implementation is suggested to count, beside the time, the work the rules were asked for, so that a slow Tick reads at once as many decisions, many [Forecasts](../../design/mechanics/tactical-ai.md#deciding), or many lines walked.

- **Probes:** named spans and counters in the engine around each part of a Tick, e.g. the decisions of the Tactical AI, the Forecasts it makes, each Hit chance it forms, each line walked over the Pieces, a [Blast](../../design/mechanics/tactical-combat.md#blasts), and the check of the state. Each span knows the span it lies in, so that the profile says what a part took by itself, and together they cover nearly the whole Tick, so that no large part of it stays unexplained. They are off unless turned on, cost no measurable time while off, and never change a result.
- **Benchmark script:** one npm script plays the Tactical combat benchmark, or one CombatMap and seed of it, and saves and prints its times. Profiling costs time of its own, so it never runs while the times are taken: on request the fights are played again with the probes on, which gives the share of each part and every span of the slowest Time Units, and once more under the sampling profiler of Node, which names the functions. The script also prints a hash of the state each Tactical combat ends in, so that a Performance change meant to change no rule is checked by equal hashes before and after. For a hash check, or for counts taken over many fights, it plays the fights side by side, one process for each up to the number of cores, and then prints no time, since such runs slow each other.
- **In the browser:** a parameter of the address turns the probes on in the Combat simulator and writes each frame slower than 50 ms to the browser console, with its time in the engine, its time in drawing, and the probes of its Ticks. Nothing of it is shown on the screen.
- **Frames in a browser:** one npm script plays a Tactical combat of one CombatMap in the Combat simulator, or its [replay](../../design/ui/screens/combat-simulator.md#end-and-replay) from a time once it has ended, in a browser drawing on the graphics card, and prints the spread of its frame times, its long tasks, and the slow frames the page writes; on request also each long stretch of the page's JavaScript with the functions it ran, and a trace that says how busy each thread of the browser was, e.g. the one that draws and the one that works the rules out, and what the graphics card did.

# Recording a Performance change

The [Performance Log](performance-log.md) keeps every Performance change considered, also those never applied, so that a later investigation does not repeat a rejected idea without its reasons. Each Performance investigation records its date in Pacific time, the T3 thread's name and ID, its Artifacts, the benchmark it used, and one row for each Performance change with:

- **Subsystem:** Engine commit, Engine actions, Advance turn, Engine views, Campaign saves, Autopilot AI, Tactical combat, Tactical AI, GUI, or Tools.
- **Performance change status**, and for every status other than Proposed, the reason and the date of the decision.
- **Estimated gain** and **Observed gain**, each as a time or as a share of the benchmark; a gain that was not measured alone is recorded as measured together with the changes it was measured with.
- **Commits:** the [Spec repo](../mandatory/implementation-placement.md#glossary) and [Implementation repo](../mandatory/implementation-placement.md#glossary) commits that applied or reverted it, and the specifications it changed.

A row is never deleted. Reverting an Applied Performance change sets its status to Reverted and adds the revert commits.
