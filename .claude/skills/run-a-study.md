# Run a study

How well an Autopilot AI plays, and how balanced the game is, shows only in many Campaigns. Two commands in the Implementation repo `game-v5-impl-web` play them and sum them up: `npm run autopilot:run` and `npm run autopilot:read`. They do what the [Autopilot simulator](../../docs/specs/design/ui/screens/autopilot-simulator.md) of the game does, and the Game designer finds there whatever they played. The beginning of `scripts/autopilot-run.ts` and of `scripts/autopilot-read.ts` names every option.

This file says how a question is answered with them. It is not a skill: `AGENTS.md`, the `balance-the-game` skill, and the `improve-autopilot-ai` skill lead here.

Start only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request), and stay within its Variants, its runs, and its time.

## Steps

1. **Ask a question,** e.g. "does a larger Research team size win the safehouse sooner?". Name the measure that answers it before anything is played, e.g. the Turn of the first win at the safehouse. Whoever looks for a measure afterwards always finds one that chance has moved.
2. **Play the game as it is first,** e.g. `npm run autopilot:run -- --why "Research team size: the game as it is" --runs 200 --seed one`. At its end the command names the Launch, e.g. `k3f9`, and `npm run autopilot:read -- k3f9` sums it up.
3. **Change one thing** and play it on the same seed. Another value goes into a [Variant file](../../docs/specs/design/foundation/variants.md#variant-file), which `--variant <file>` names. Another rule, or another way in which the Autopilot AI plays, is changed in a worktree of the Implementation repo, and the same command is run there. `AGENTS.md` says what becomes of the linked `node_modules` before such a worktree is removed.
4. **Lay the two beside each other,** the game as it is first, e.g. `npm run autopilot:read -- k3f9 m2x1`. Each number of the second one that differs by more than chance explains has a mark.
5. **Read the signs of a defect before everything else.** An Autopilot run that failed or shows a sign has to be understood before any other number counts, e.g. with `npm run autopilot:read -- k3f9-7 --turns`.
6. **Judge with enough Campaigns.** Among so many numbers chance alone marks a few. So play the pair again on another seed, e.g. `--seed two`, before you call a difference real, and look at the range of the middle half as well as at the middle.
7. **Repeat** with the next change. A change that is kept becomes what the next one is compared with.

## Settle quickly to search, fight to confirm

Where every Mission is [settled quickly](../../docs/specs/design/mechanics/missions.md#settling-a-mission-quickly), a whole Campaign takes seconds, so each idea is tried on 200 Campaigns. The commands do this unless they are told otherwise. But what comes of it is only an estimate. So what helped is then played with `--combats tactical`, 12 Campaigns each, and nothing goes into the game that has been judged without Tactical combats.

A Variant that changes what happens in a fight, e.g. the damage of a Weapon, cannot be tried this way, because the odds know nothing of it. The command refuses it, and it needs `--combats tactical` from the beginning.

Each Tactical combat is fought in full, which takes about a second for a small one and more than a minute for a large one. So a Campaign with Tactical combats takes minutes, and its late Turns take most of them. Where the question allows it, end the Campaigns early, e.g. with `--turns 100`.

A command stops after 15 minutes, or after those that `--minutes` gives it. It keeps what it played until then, but its summary leaves out the runs that it had to stop. So take the time that a run needs from the last command of the same kind, and ask for fewer runs rather than for more than fit. Start one command at a time, since a second one waits for the first.

## Report

Say what was asked, what was played, the measure, and its result with its range, e.g. "first win at the safehouse: Turn 38 (33–45) in `k3f9` against Turn 31 (28–36) in `m2x1`, 200 Campaigns each". Name the Launches, and the Autopilot runs and Combats behind every finding, e.g. `k3f9-7/12`, because the Game designer finds each of them by its name. Name three that are worth watching: a typical one, the worst one, and the strangest one.

Suggest values only for a Balance category that is opened for it. [Results](../../docs/specs/implementation/mandatory/balancing.md#results) says where a report may go.

When the summary lacks a number that a question needs, add it to the summary itself, `src/simulators/runs/summary.ts`, so that the Game designer sees it as well.
