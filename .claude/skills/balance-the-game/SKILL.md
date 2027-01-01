---
name: balance-the-game
description: Carry out a Balance pass with the Game designer, from the request for approval until a Variant is in the game. Use when the Game designer asks to balance something, e.g. "Balance the Weapons", to tune a price, a reward, the Enemies, or any other value, to tell whether the game is balanced or a Campaign can be won, or to go on from the last Balance pass. It plays and changes nothing before the Game designer has approved a Balancing request.
---

# Balance the game

Two specifications own the rules of this work. [Balancing](../../../docs/specs/implementation/mandatory/balancing.md) says what needs approval, and [Balance Pass](../../../docs/specs/implementation/mandatory/balance-pass.md) says when the game is balanced, and through which steps and loops a Balance pass goes. Read both in full first, and let them win when this skill disagrees.

A Balance pass is done only when a Variant is in the game, so it may need this skill several times. Each time is one lap of loop 5: it begins with a Balancing request, i.e. step 1 of the [Balance pass loop](../../../docs/specs/implementation/mandatory/balance-pass.md#balance-pass-loop), and ends with a Balance report and what the Game designer decides about it, i.e. steps 7 and 8. The numbers of the sections below are those of this skill.

Where the Game designer wants only the Combat rating judged or made right, e.g. "balance the Combat rating", and everything else in the game stays as it is, the work is a [Combat rating pass](../../../docs/specs/implementation/mandatory/combat-rating-pass.md). Read that in full as well: it has its own steps, its own levels, and its own way to find the causes. Sections 2, 3, 4, and 8 below hold for it too, with `--tiers 1` as the only thing that is played. Sections 5 and 6 do not.

"Balance the Weapons" is all that the Game designer has to say. The answer to it is a Balancing request, i.e. section 2, and nothing is played before they approve it. One exact change that they name themselves, e.g. "set the price of the rifle to 40", is no Balance pass: use the `apply` skill.

Every command below runs in `game-v5-impl-web`. Start one at a time, since each keeps most of the computer busy. The beginning of its script names all of its options.

## 1. Look before you ask

Nothing in this step plays anything new, so it needs no approval.

1. Read the audit log of the last Balance pass, the first one in the [list of all](../../../docs/specs/implementation/mandatory/balance-pass.md#every-balance-pass-and-balance-report-so-far): whether it is still open, what its last Balance report suggests, what the Game designer has decided about it since, and what should go better next time. When it is still open, this work goes on with it, and otherwise a new Balance pass begins. Look through the older audit logs as well for every Variant that was rejected, and suggest none of them again without a new reason.
2. Lay the Balance targets beside what was measured last: `npm run balance:targets`. When the Game designer has named a Variant with their values, e.g. `my-prices`, add `--variant my-prices`, here and to every command that judges the values.
3. See how a Campaign goes on average with these values: `npm run balance:estimate`. The [Campaign Estimator](../../../docs/specs/design/designer-tools/campaign-estimator.md) says how far it can be trusted.
4. Find the lowest Balance tier that misses a Balance target or of which nothing is known. When the request names a part of the game, e.g. the Weapons, begin at the tier in which that part is measured.

## 2. Ask

Send the Balancing request in chat, and end the turn with it. It has [five parts](../../../docs/specs/implementation/mandatory/balancing.md#balancing-request), each in a sentence or two that need no other document to be understood:

- **The question:** what the Game designer will know afterwards.
- **The levels:** each Balance category that has to be at level 1 or 2, by its name in Balancing, and that all others stay at level 0. Ask for level 1 where you may have something to say and for level 2 where you want to try something. Level 3 is only ever offered by the Game designer.
- **The Variants:** what is varied, between which bounds, and how many Variants there are at most.
- **The runs:** which tiers are played, and how many runs of each kind that takes at most: Tactical combats, Campaigns with Tactical combats, Campaigns with Modeled odds, and Campaigns with Assumed odds. The command counts these four. [Three gates for a Variant](../../../docs/specs/implementation/mandatory/balance-pass.md#three-gates-for-a-variant) says how many each tier takes, and each Variant takes them again.
- **The time:** how long all of it takes, by what the last run of the same kind took. A run overnight is asked for by itself.

When they approve only a part, or change something, that is what holds.

## 3. Begin

From here on [the command of a Balance pass](../../../docs/specs/implementation/mandatory/balance-pass.md#the-command-of-a-balance-pass) plays everything. Start nothing beside it that plays.

1. **Write down what was approved,** and nothing else, as a YAML file in the scratchpad. `requestInText` in `scripts/pass.ts` shows its form.
2. **Begin:** `npm run balance:pass -- begin <file>`, and then `npm run balance:pass -- trial`, which shows in a minute or two how much it helps to play side by side.
3. **Create the Artifact that shows how far it is.** `npm run balance:pass` without a step prints all that belongs on it, also while a run goes on. Update it after every step.
4. **When you have to ask the Game designer something,** say so with `npm run balance:pass -- wait --why "which of the two prices"`. Otherwise their time is counted as yours.

## 4. Measure

Say before each run what you expect of it, in numbers. The command takes this with `--expect`, does not begin without it, and lays it beside what came out, e.g. `npm run balance:pass -- measure --tiers 3,4 --expect "Panic 30% after Turn 100, and 20 of 200 Campaigns won"`.

| `--tiers` | What is played | It takes |
| --- | --- | --- |
| `limits` | The [Limit cases](../../../docs/specs/implementation/mandatory/balance-pass.md#limit-cases) | Part of an hour |
| `1` | [Rating duels](../../../docs/specs/implementation/mandatory/combat-rating-evaluation.md), which judge the Attributes, the Weapons, the Armors, the Explosives, and the Combatants one against one. The Game designer looks at them on the [Combat rating viewer](../../../docs/specs/design/ui/screens/combat-rating-viewer.md). | About 10 minutes |
| `2` | An [Odds sample](../../../docs/specs/design/mechanics/odds-of-a-mission.md#glossary) of 300 teams | Half an hour |
| `3` | 12 Campaigns with Tactical combats, 150 Turns of each | Some minutes |
| `4` | An Expectations run | Some minutes |

A tier that was measured already with the same values is not played again. Then read what came of it, in this order:

1. **Signs of a defect,** with `npm run autopilot:read -- <Launch>`. A run that failed or shows one has to be understood before any number counts.
2. **The Limit cases.** What cannot be reached even there, no other value of a tier can reach. Where a Campaign without a Cheat did better than the best Limit case, look for the mistake first.
3. **The lowest tier that misses a Balance target.** Section 5 finds out why it does.

## 5. Find the causes

This takes longer than all of the runs, and most of it only reads what is kept, so it needs no further approval. Ask these questions in this order, because the answer to one can make the later ones pointless:

1. **Is what measures it right?** Lay the estimate beside what the Campaigns had, e.g. how many Agents after Turn 100. Where the two lie far apart, first correct what the estimator assumes about the Player. Otherwise you repair a healthy game.
2. **Does the Agency grow as fast as the Factions?** Take a few Turns, e.g. 50, 100, and 150. For each, lay the Combat rating that a team needs at the new Mission sites beside that of the Agents who are ready to go.
3. **Where do the money and the time of the Agents go?** Add up both by what they were spent on. Whatever lies idle is a cause of its own, e.g. money that nobody spends.
4. **Does the Basic Autopilot AI play badly?** E.g., it sends a few Agents to an Investigation while many others are idle. No value repairs that. Name it in the report, and leave it to the `improve-autopilot-ai` skill. But first make sure of three things:
   - **The rules leave it another way.** E.g., nobody can be called back from Contracting for a Mission site that Expires in the next Turn, so there the values are the cause.
   - **The other way is better.** What it leaves out may not be worth its price. E.g., whoever never buys an Armor plays well when the same money makes the team stronger elsewhere. So lay beside each other what every purchase brings for the same money.
   - **Better play would save enough.** Work out how much that is at most, e.g. at how many Expired Mission sites everybody who was not on Recovery would have been strong enough. Where it is little, the cause lies elsewhere.
5. **Do the fights go as the values promise?** Compare Agents with different equipment only within the same team and at about the same level. Between teams, everything else differs as well. `npm run autopilot:read -- <Combat> --log` tells what went on in a kept Combat.

Divide each Balance target that is missed into parts that add up to the whole, e.g. "of 42% Panic, 17 points come from Faction operation level 3". Then it shows which cause is worth repairing first. A cause without a number is a guess, and has to be called one.

Try a new way of counting on a single Combat or Campaign first, where you can see for yourself whether it is right. Doubt whatever surprises you, because most such findings are mistakes in the counting. Work it out in a second way that shares nothing with the first before you report it. And have a new agent look at the raw results, without a word of what you believe. Where it comes to the same, you are probably right, and it also finds what you have overlooked.

[Run a study](../run-a-study.md) says how a question is answered that takes new Campaigns.

## 6. Try out

Only what is at level 2 or 3, only within the approved bounds, and one change at a time. Before each, work out on paper how much it can bring at most, and leave it out when [chance alone moves the result by more](../../../docs/specs/implementation/mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share), because no run can show it then:

1. **Write the change as a [Variant](../../../docs/specs/design/foundation/variants.md#variant-file)** into the folder `variants` beside the Autopilot runs, with why it is tried. There the Game designer finds it on every simulator. A changed rule is tried in a worktree of the Implementation repo instead.
2. **Have it judged:** `npm run balance:pass -- try --variant slower-factions --for panic --expect "Panic 25% after Turn 100"`. `--for` names the Balance target that it should bring closer. The command sends it through [the three gates](../../../docs/specs/implementation/mandatory/balance-pass.md#three-gates-for-a-variant), says whether it is kept, and why.
3. **Build on what is kept:** the next Variant holds the kept change as well, and is laid beside it with `--beside slower-factions`.

A Variant that changes what equipment does, or anything else in a fight, is unknown to the Odds of a Mission. So `npm run balance:pass -- learn --variant stronger-rifles --fights 1000 --expect "…"` comes before the tiers above are tried with it, as [Foretell the winner better](../foretell-the-winner.md) explains.

Stop when one of the reasons under [When the agent stops](../../../docs/specs/implementation/mandatory/balance-pass.md#when-the-agent-stops) holds. A refusal of the command is never a reason to play something without it.

## 7. Confirm

`npm run balance:pass -- confirm --variant slower-factions --expect "…"` plays what was kept once more, with seeds that had no part in finding it and with Tactical combats. Whatever has not come through this is only a guess, e.g. every value that you suggest at level 1, and the report has to call it one.

## 8. Report

1. **End your part of the Balance pass** with `npm run balance:pass -- end`, and print its report once more. Where the time went and what was foretold stand in it already.
2. **Count every number once more** from what is kept, before the Game designer reads it: above all those that you typed, and those that compare with the Balance report before this one, which may have counted otherwise. Publish nothing before the new agent of [section 5](#5-find-the-causes) has looked at the raw results, because what it finds may change the report.
3. **Write the [audit log](../../../docs/specs/implementation/mandatory/balance-pass.md#balance-pass-audit-log)** `docs/specs/implementation/autopilot-studies/balance-pass-<yyyy-mm-dd>.md`, or go on with it when this Balance pass has one. The Balance report becomes a section of it, with the [parts of a Balance report](../../../docs/specs/implementation/mandatory/balance-report.md#parts), the Balancing request word for word, and the names of everything that was played. It shows its results by [Visuals](../../../docs/specs/governance/conventions/visual-conventions.md), as the audit log before it does, whose drawings are in `visuals/`. Every chart of the Artifact goes along into it. Note every Autopilot run and every Combat that the report names, with the reason, e.g. `npm run autopilot:note -- k3f9-7/12 "One Lieutenant dealt 247 damage"`, so that the Game designer finds them in the Recordings of the Autopilot simulator. Bring its other parts up to date too, above all the table of every Variant that was tried. Add a new one to the family's overview and to `docs/specs/word-budgets.json`, and publish it as `AGENTS.md` says.
4. **Tell the Game designer** the same in chat, in this order: the Balance targets before and after, the suggested values, what was tried and given up, three Autopilot runs to watch, and what you would do next. Put each suggestion so that they can say yes or no to it: the value of today, the new one, the reason, how sure you are, and what has to be measured again after it. They look at your Variant beside theirs on the Values screen.
5. **Let them play and decide.** With "not yet", the Balance pass stays open, and the next lap begins with section 1. With a yes, everything that they accept goes into the game through the `apply` skill. What is at level 3 you put into the game the same way without waiting, and name each such change. Only they may close a Balance pass as given up.
6. **Bring the audit log to its end:** write into it what they decided, why each Variant was rejected, in their own words where they decided, and which Variant went into the game with which commit. Do the same when they give the Balance pass up.
7. **Correct this skill** where it led you astray or left something out, so that the next lap has it easier.
8. From then on everything is at level 0 again. The next lap begins with a new request.
