---
name: balance-the-game
description: Carry out a Balance pass with the Game designer, from the request for approval to the report. Use when the Game designer asks to balance something, e.g. "Balance the Weapons", to tune a price, a reward, the Enemies, or any other value, to tell whether the game is balanced or a Campaign can be won, or to go on from the last Balance pass. It plays and changes nothing before the Game designer has approved a Balancing request.
---

# Balance the game

Two specifications own the rules of this work. [Balancing](../../../docs/specs/implementation/mandatory/balancing.md) says what needs approval, and [Balance Pass](../../../docs/specs/implementation/mandatory/balance-pass.md) says when the game is balanced, through which five stages the values pass, and how a Balance pass goes. Read both in full first, and let them win when this skill disagrees.

"Balance the Weapons" is all that the Game designer has to say. The answer to it is a Balancing request, i.e. step 2, and nothing is played before they approve it. One exact change that they name themselves, e.g. "set the price of the rifle to 40", is no Balance pass: use the `apply` skill.

Every command below runs in `game-v5-impl-web`. Start one at a time, since each keeps most of the computer busy. The beginning of its script names all of its options.

## 1. Look before you ask

Nothing in this step plays anything new, so it needs no approval.

1. Read the study of the last Balance pass, the newest `balance-pass-*.md` in `docs/specs/implementation/autopilot-studies/`. While there is none, read the task "Balance the Campaign with Tactical combat" in [TODOs](../../../docs/specs/governance/process/todos.md).
2. Lay the Balance targets beside what was measured last: `npm run balance:targets`. When the Game designer has named a Variant with their values, e.g. `my-prices`, add `--variant my-prices`, here and to every command below.
3. See how a Campaign goes on average with these values: `npm run balance:estimate`. The [Campaign Estimator](../../../docs/specs/design/ui/campaign-estimator.md) says how far it can be trusted.
4. Find the lowest Balance tier that misses a Balance target or of which nothing is known. When the request names a part of the game, e.g. the Weapons, begin at the tier in which that part is measured.

## 2. Ask

Send the Balancing request in chat, and end the turn with it. It has [five parts](../../../docs/specs/implementation/mandatory/balancing.md#balancing-request), each in a sentence or two that need no other document to be understood:

- **The question:** what the Game designer will know afterwards.
- **The levels:** each Balance category that has to be at level 1 or 2, by its name in Balancing, and that all others stay at level 0. Ask for level 1 where you may have something to say and for level 2 where you want to try something. Level 3 is only ever offered by the Game designer.
- **The Variants:** what is varied, between which bounds, and how many Variants there are at most.
- **The runs:** which tiers are played, with how many Combats or Campaigns.
- **The time:** how long all of it takes, by what the last run of the same kind took. A run overnight is asked for by itself.

When they approve only a part, or change something, that is what holds.

## 3. Measure

Before each run write down what you expect of it, in numbers, e.g. "about 3 of 12 Campaigns end in Victory". It goes into the report beside what came out.

Then play what the approval names, e.g. `npm run balance:targets -- --play limits,3,4 --minutes 40`. It plays the Limit cases and the tiers one after another, and then lays all Balance targets beside what came of it:

| `--play` | What is played | It takes |
| --- | --- | --- |
| `limits` | The [Limit cases](../../../docs/specs/implementation/mandatory/balance-pass.md#limit-cases) | Part of an hour |
| `1` | [Match-ups](../../../docs/specs/implementation/mandatory/balance-pass.md#match-ups) in which the Weapons, the Armors, and the Explosives change | Some hours |
| `2` | An [Odds sample](../../../docs/specs/design/mechanics/odds-of-a-mission.md#glossary) of 300 teams | Half an hour |
| `3` | 12 Campaigns with Tactical combats, 100 Turns of each | Some minutes |
| `4` | An Expectations run | Some minutes |

Then read what came of it, in this order:

1. **Signs of a defect,** with `npm run autopilot:read -- <Launch>`. A run that failed or shows one has to be understood before any number counts.
2. **The Limit cases.** What cannot be reached even there, no other value of a tier can reach. Where a Campaign without a Cheat did better than the best Limit case, look for the mistake first.
3. **The lowest tier that misses a Balance target,** and why it does, e.g. from which Faction operation level most of the Panic comes. [Run a study](../run-a-study.md) says how such a question is answered.

## 4. Try out

Only what is at level 2 or 3, only within the approved bounds, and one change at a time:

1. **Write the change as a [Variant](../../../docs/specs/design/foundation/variants.md#variant-file)** into the folder `variants` beside the Autopilot runs, with why it is tried. There the Game designer finds it on every simulator. A changed rule is tried in a worktree of the Implementation repo instead.
2. **Say beforehand** which Balance target it should bring closer, and by how much.
3. **Send it through [the three gates](../../../docs/specs/implementation/mandatory/balance-pass.md#three-gates-for-a-variant),** so that a bad Variant costs seconds or minutes and not hours.
4. **Measure what is left:** the tier that it concerns, and every tier above, with the same `--seed` as the game as it is, e.g. `npm run balance:targets -- --play 3,4 --variant lasers-cost-more --seed one`. For tier 1 name no seed. Then whatever still counts of the last Match-up run is taken over, and only what the change concerns is fought.
5. **Keep it** only when it brings that Balance target closer by more than chance explains, and misses no other one that was met. The next change is then made on top of it.

After a change to what equipment does, the winners have to be [foretold anew](../foretell-the-winner.md) before the tiers above are played, because the Combat rating and the Odds of a Mission were measured with the old equipment. Until then the commands refuse to have Missions settled quickly with such a Variant.

Stop when one of the reasons under [When the agent stops](../../../docs/specs/implementation/mandatory/balance-pass.md#when-the-agent-stops) holds.

## 5. Confirm

Play the kept Variant and the game as it is once more on a seed that had no part in finding it, e.g. `--seed two`. Then play a few whole Campaigns of both with Tactical combats, as far as that is approved, e.g. `npm run autopilot:run -- --why "Balance pass: confirmed" --combats tactical --runs 12 --minutes 480 --variant lasers-cost-more`. Suggest nothing that has been judged without Tactical combats.

## 6. Report

1. **Write the study** `docs/specs/implementation/autopilot-studies/balance-pass-<yyyy-mm-dd>.md`, with the parts of [the report](../../../docs/specs/implementation/mandatory/balance-pass.md#the-report) as its sections, the Balancing request word for word, and the names of everything that was played. Add it to the family's overview and to `docs/specs/word-budgets.json`, and publish it as `AGENTS.md` says.
2. **Tell the Game designer** the same in chat, in this order: the Balance targets before and after, the suggested values, what was tried and given up, three Autopilot runs to watch, and what you would do next. They look at your Variant beside theirs on the Values screen.
3. **Let them decide.** What they accept goes into the game through the `apply` skill. What is at level 3 you put into the game the same way without waiting, and name each such change.
4. From then on everything is at level 0 again. The next round begins with a new request.
