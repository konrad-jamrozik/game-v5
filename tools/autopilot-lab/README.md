# Autopilot Lab

A command-line tool that plays many Campaigns with the Basic Autopilot AI, headless and in parallel, and prints one compact summary of them. It is built for an agent: one command, a few hundred lines of Markdown back, and the same seeds every time, so that one change can be measured against its baseline. The [Autopilot Bench](../autopilot-bench/README.md) is the same idea for a human watching a page.

A run of the Lab is a Balancing run under [Balancing](../../docs/specs/implementation/mandatory/balancing.md): an agent makes one only once the Game designer has approved a Balancing request for it, never to verify a change, and reports its results in chat, in an Artifact, or in a dated study of the [Autopilot Studies family](../../docs/specs/implementation/autopilot-studies/about-autopilot-studies.md), never in any other specification, the code, a test, or a commit message. [Run a study](#run-a-study) says how to use it; the `improve-autopilot-ai` skill in `.claude/skills/` builds on it to improve the AI.

It is not a specification and not part of any Implementation. It writes nothing to either repository; its records go to a folder outside them.

## Run it

It needs a clone of the Implementation repo `game-v5-impl-web` with its dependencies installed, by default the sibling of this repository's main local clone, also when run from a worktree. From the repository root:

```bash
npm run autopilot:lab -- --campaigns 20 --turns 400
npm run autopilot:lab -- --campaigns 20 --turns 400 --vs combatMarginPct=120,researchTeamSize=4
npm run autopilot:lab -- --campaigns 20 --turns 400 --impl-b <another game-v5-impl-web clone or worktree>
npm run autopilot:lab -- --campaigns 20 --turns 400 --quick
```

| Option | Default | Meaning |
| --- | --- | --- |
| `--campaigns` | 20 | Campaigns per variant, with the seeds `<seeds>-1` to `<seeds>-<campaigns>`. |
| `--turns` | 200 | The last Turn played; a Campaign that ends earlier stops there. |
| `--seeds` | `lab` | The seed prefix. Two runs with the same prefix play the same Campaigns. |
| `--set` | none | Tuning parameters of variant A that differ from `BASIC_AI_THRESHOLDS`, as `key=value,key=value`; may repeat. |
| `--vs` | none | What variant B changes on top of A, in the same form. Giving it, or `--impl-b`, makes the run a comparison. |
| `--impl` | the sibling clone | The Implementation clone variant A plays with, as it is on disk, uncommitted changes included. |
| `--impl-b` | `--impl` | The clone variant B plays with, e.g. a worktree with a changed AI or changed game data. |
| `--quick` | off | Every variant fights its Missions as Quick combats in place of the full Tactical combats. |
| `--quick-b` | off | Only variant B does, so that the run compares whole Campaigns by the two kinds of fight. |
| `--threads` | CPU cores less one | Worker threads, shared evenly between the variants. |
| `--out` | `autopilot-lab/<time>` in the OS temporary folder | Where the records and the summary go. |
| `--json` | off | Print `summary.json` instead of the Markdown summary. |
| `--limit` | 900 | The Run time limit in seconds, which may only be shortened. |

A Lab run stops at its Run time limit of fifteen minutes: it stops every Campaign still being played, starts no other, and summarizes only the finished ones, saying at the top how many of each variant it stopped and never started. Nearly all the time goes into the Tactical combats of the Missions, each fought in full, e.g. 1 second for one of 4 Agents against 3 Enemies and more than a minute for one of 80 against 99, so a long Campaign takes minutes on one thread. Each Campaign is played on a thread of its own, and they wait for the same memory, so more than about 12 at once hardly finish sooner.

With `--quick` each Mission is fought as a Quick combat, in milliseconds, so that a whole Campaign takes seconds, e.g. 12 Campaigns of up to 400 Turns finished in 11 seconds. A Quick combat only resembles a Tactical combat, and is lost more often where the Agents are much the stronger side. So use `--quick` to try many changes and to see whole Campaigns, and confirm a change that is kept without it. A comparison with `--quick-b` shows how far the two kinds of fight lead Campaigns apart.

To try a change of game data or of the AI's code, make it in a temporary worktree of the Implementation repo, link or install its `node_modules`, and compare with `--impl-b`. Game data in the Implementation is a copy made by its `npm run sync:spec`, so edit it in the worktree directly for an experiment and put a change that is kept into `content/` of this repository.

## What it prints

Each section has one column per variant:

- **Endings:** how many Campaigns end in Victory, in Defeat by each set of Ending reasons, in an error, or are still being played at the last Turn; the Turn of the ending; and the Loss share of the Victories, i.e. their Mission sites Expired or whose Mission is Lost among those Expired, Won, or Lost, with how many reach 20%.
- **Over time:** at Turns 10, 25, 50, 75, 100, 150, 200, and the last, the median and the 25th to 75th percentile, over the Campaigns still being played, of Panic, money, net projected income, Agents, Contracting against its cap, the share on Recovery, research points per Turn, the Strike team's Rested rating against its Strike goal, the Average level of the Agents, and Agents Killed.
- **Missions:** for each kind of Mission site, from the weakest, the Missions Won, Lost, and Expired per Campaign, the share of Campaigns with a win, and the median Turn of the first win.
- **Panic:** the Panic each Faction operation level added per Campaign by Lost and Expired Response Mission sites, and what Won Missions took away.
- **Progress and purchases:** Leads completed and discovered, and the acquisitions of each Upgrade, at the end.
- **Missions by the ratio of the Combat ratings at the start:** the fight of every Mission, by the Agents' side's Combat rating over the Enemies' at its start, in bands from below 100% to 400% and above: how many, the share Lost, and the share of the Agents sent who were dead or Incapacitated at its end. Then, per variant, the Lost Missions at the Combat margin or above, the strongest first, each with its Campaign, Turn, Mission site, ratio, sides, outcome, and the file of the records folder that holds its Tactical setup seed. The Combat simulator V2 fights the same Tactical combat again from it, and the Quick combat simulator the same Quick combat.
- **Detectors:** how many Campaigns show a pattern that points at a defect rather than at balance, with the worst seed: Contracting idle with a cap above 0, an Upgrade bought 3 or more times in one Turn, Agents with the Fallback Weapon while Storage holds Weapons, a Strike team short of its goal for 50 Turns in a row, projected income below upkeep for 10 Turns in a row, and 200 or more Player actions in one Turn.
- **Errors:** every Campaign that failed, with the start of its stack.

The records folder holds `summary.md`, `summary.json` with every Campaign's result but its Turn rows, one `<variant>-<seed>.json` per Campaign with its values at the start of every Turn, to read one seed in detail, and `seeds/` with the Tactical setup seed of each Lost Mission that the summary quotes.

## Run a study

Start only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request), and stay within its variants, runs, and time.

1. **Ask a question,** e.g. "does a larger Research team size win the safehouse sooner?", and name the measure that answers it before running, e.g. the median Turn of the first win at `raid_safehouse`.
2. **Baseline first:** run the current parameters, e.g. `npm run autopilot:lab -- --campaigns 20 --turns 400`, and keep its records folder.
3. **Change one thing** and compare on the same seeds: `--vs key=value` for Tuning parameters, or `--impl-b <worktree>` for a change of the AI's code or of game data, made in a worktree of the Implementation repo under the rules of `AGENTS.md` for worktrees, e.g. its `node_modules` linked and unlinked before removal.
4. **Read the Detectors and Errors before the averages.** A flag or an error is a defect to understand in that seed's record, `<variant>-<seed>.json`, before any balance reading counts.
5. **Judge with enough Campaigns:** compare 20 Campaigns per variant, and repeat a close comparison on a second set of seeds, e.g. `--seeds two`, before calling a difference real; look at the 25th to 75th percentiles as well as the medians. Raise `--turns` to see the late game, e.g. 400.
6. **Repeat** with the next change, keeping each run's records folder.

Keep every run within its Run time limit: size it from the time per Campaign the last run reported, e.g. fewer Campaigns or fewer Turns, split a larger experiment into several runs, or play it with `--quick` first. Run one Lab run per shell command and never two at once, since they slow each other.

When the summary lacks a value a question needs, add it to the Lab rather than guessing.

Report what was asked, the variants, the measure, and the result with its spread, e.g. "first safehouse win: T38 (T33–T45) for A against T31 (T28–T36) for B over 20 seeds". Name the Campaign setup seed of every Campaign and the Tactical setup seed of every Mission a finding quotes, so that the Game designer can play it again. Recommend values only for a Balance category that is opened for it; a GDR value or a Game designer value of a Tuning parameter changes only when the Game designer asks for it, through the `apply` skill.

## How a Campaign is played

Each Campaign is a Session of its own, made by the Implementation's `createEngine` with the Autosave limit 0, whose only Autopilot AI is the one `createBasicAutopilotAi` builds from the variant's parameters. Every Turn is one Autopilot engagement with the Autopilot limit `turnAdvancements` of 1, after which the Lab reads the Campaign through Player API and derives the Strike team with the Implementation's own `makePlan`. It wraps the AI's Player API only to count the actions it requests.

## Files

| Path          | Content                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------- |
| `lab.ts`      | The command: the variants, the worker threads, and the summary.                             |
| `worker.ts`   | Loads the engine and the AI from one Implementation clone and plays the Campaigns given it. |
| `protocol.ts` | The messages between them and what one Campaign reports.                                    |
