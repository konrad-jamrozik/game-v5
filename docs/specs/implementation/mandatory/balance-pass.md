# Balance Pass

| Metadata | Value |
| --- | --- |
| Spec ID | BPASS |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | When the game is balanced, through which steps the Game designer and an agent bring it there, by which Combats and Campaigns that is measured, who chooses the Combat setups, how the agent itself is checked, and what a Balance pass keeps in its audit log. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

Balancing goes from cheap to expensive. Changing a value takes a second, and working out what follows from it a few more. Fighting with it takes hours, and only a person can tell whether the game is fun. So the values pass through steps, from the cheapest to the most expensive one, and the next step begins only when the one before it looks right. Otherwise hours of fights would be spent on values that an estimate shows to be wrong at once.

The Game designer says when the game is balanced: they set a Balance target for each thing that counts, from the price of a single Weapon up to how many Campaigns are won. In a Balance pass the Game designer proposes, an agent tries it out alone and brings a Balance report, and the Game designer decides. This goes round until a Variant convinces them. The Balance pass is done only when that Variant is in the game, and its audit log keeps everything that was tried.

> **The Balance reports so far:** [every Balance pass and its audit log](#every-balance-pass-and-balance-report-so-far)

[Balancing](balancing.md) says what an agent may do to the balance of the game at all.

# Glossary

| Term | Definition |
| --- | --- |
| Balance target | What the game has to reach in one [measure of how it plays](#balance-targets), as the Game designer has set it, e.g. how many Campaigns are won. |
| Balance tier | One of the four groups into which the Balance targets are sorted. Each builds on those before it, from a single Weapon up to a whole [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). |
| Balance pass | The work on the balance of the game from the first proposal of the Game designer until a [Variant](../../design/foundation/variants.md#glossary) goes into the game. It may take several Balance reports. There is a [list of every Balance pass so far](#every-balance-pass-and-balance-report-so-far). |
| Balance pass loop | The [eight steps](#balance-pass-loop) of a Balance pass, with the five loops that lead back from a later step to an earlier one. One way through them that ends in a loop is a lap of that loop, e.g. a loop 4 lap. |
| Balance report | What the agent brings the Game designer when it is done with the approved Variants: the results, their causes, and its suggestions, in the [same parts](balance-report.md#parts) every time. It ends the part of the agent, and not the Balance pass. There is a [list of every Balance report so far](#every-balance-pass-and-balance-report-so-far). |
| Balance pass audit log | The specification that keeps everything of one Balance pass, also [what was rejected and why](#balance-pass-audit-log). There is a [list of every audit log so far](#every-balance-pass-and-balance-report-so-far). |
| Limit case | The game played as far as it can go in one direction, so that it shows [what is possible at all](#limit-cases), e.g. a Campaign in which every Mission is Won. |
| Match-up | A few [Combat setups](../../design/mechanics/tactical-combat.md#play) that are alike but for one thing, e.g. the Weapon of everybody in the team. Each is fought again and again, so that it shows [what this one thing is worth](#match-ups). |
| Match-up run | The Combats of many Match-ups that were fought at once by one command and are kept together under one name. |

# Balance pass loop

The Game designer is needed twice: they propose at the beginning, and they play and decide at the end. In between the agent works alone. Whatever looks wrong leads back to the values, because they are changed in one place only, and from there the later steps are gone through again.

> **The same loop in detail:** [what is simulated in each step, in which Campaign mode and which Combat mode](result-basis.md#usage-of-modes-in-a-balance-pass)
>
> **Where only the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) is in question, and the rest of the game stays as it is:** [a shorter Balance pass with steps of its own](combat-rating-pass.md#steps)

![Eight steps from top to bottom. 1. Propose, by the Game designer: they look at the last Balance report, try values, and approve what the agent may change and play. What goes to the agent, alone from here on, is the approved Balancing request: Variants, Combat setups, Permission levels, and time. 2. Set the values, in minutes, of the next Variant, within the approved levels. The game itself stays as it is. It hands on the updated values. 3. Estimate, in seconds: do the Agents grow as fast as the Enemies? It is worked out, and nothing is played. It hands on what a Player has by each Turn. 4. Check the limits, in minutes: could a Player who wins e.g. 70% of the Missions win the Campaign at all? It hands on the updated Combat setups to fight. 5. Fight, in hours: what is not worth its price? Is the Combat rating right, and are the Odds of a Mission? It hands on the updated Combat rating formula, Odds and Aftermath models. 6. Play Campaigns, in minutes to hours: the Basic Autopilot AI plays many Campaigns. Why do they miss a Balance target? It hands on the Campaign results: every Balance target holds, or the time is over. The Balance report follows, with the results of each Variant, and suggested updates of values, Combat setups, formulas, and AIs. 7. Play and decide, by the Game designer: is it fun? No number can tell that. Which Variant, Combat setups, and changes of the AIs are right? Yes, the loop ends. Final decision: the chosen Variant and updates. 8. Finish, by the agent, in minutes: everything that was approved goes into the game, and the audit log is written. With the updated game, and the audit log: Balance pass done. Five loops lead back. Loop 1, from step 3 to step 2: Agents or money grow too slowly or too fast. Loop 2, from step 4 to step 2: too few or too many Campaigns can be won. Loop 3, from step 5 to step 2: a Weapon or an Enemy is too strong or too weak. Loop 4, from step 6 to step 2: the Campaigns miss a Balance target. Loop 5, from step 7 to step 1. Not yet: updated Variants, Combat setups, or AIs. A correction leads from step 6 to steps 3 and 4: what a Player really had, and really lost.](../../../images/visuals/balance-pass/balance-pass-loop.svg 'From the last Balance report to an updated game. An orange frame means that the Game designer does it. Blue lines are the five loops, and a white arrow says what one step hands to the next.')

This table says what is done in each step. What is simulated in it is shown in [the same loop in detail](result-basis.md#usage-of-modes-in-a-balance-pass).

| Step | Who | What they do | It goes on when |
| --- | --- | --- | --- |
| 1. Propose | The Game designer | Look at the [newest Balance report](#every-balance-pass-and-balance-report-so-far), try values on the [Values screen](../../design/ui/screens/values-screen.md#glossary), and keep what is worth trying as Variants. Say how the game should grow, e.g. which level an average Agent has by Turn 50. Answer the [Balancing request](balancing.md#balancing-request) in which the agent sums all of this up. | The Balancing request is approved |
| 2. Set the values | The agent | Takes the next Variant, one change at a time. It is one of the Game designer or, where the approval allows it, one of the agent. Before the first one, the game is measured as it is, as far as that is not known yet. | The command of a Balance pass finds nothing in the Variant that was not approved |
| 3. Estimate | The agent | Works out with the [Campaign estimator](../../design/designer-tools/campaign-estimator.md) what a Player has by each [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns), and lays the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) of such a team beside that of the [Enemies](../../design/mechanics/domain-model.md#combatants). This takes seconds and plays nothing. | The growth has the shape that the Game designer wants |
| 4. Check the limits | The agent | Has the Basic Autopilot AI play the [Limit cases](#limit-cases) with [Assumed odds](../../design/foundation/variants.md#glossary), once with [No aftermath and once with a Modeled aftermath](result-basis.md#what-becomes-of-the-agents). Draws the [Combat setups](#combat-setups) anew where a Player would now have other teams. | The Limit cases allow what the Balance targets ask for |
| 5. Fight | The agent | Has [Rating duels](combat-rating-evaluation.md) and an [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary) fought, names what is not worth its price or is rated wrongly, and finds numbers with which the [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md#glossary) foretell the winner better. Where something about fights has changed, also has the [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) fought in which [one side always hits](#limit-cases). | The Balance targets of tiers 1 and 2 hold |
| 6. Play Campaigns | The agent | Has the Basic Autopilot AI play many Campaigns, and finds out why they miss a Balance target. What helped is confirmed on seeds that had no part in finding it, and with Tactical combats. These also show whether the [Modeled aftermath](../../design/mechanics/odds-of-a-mission.md#glossary) of step 4 was right. | The Balance targets of tiers 3 and 4 hold, or [the agent has to stop](#when-the-agent-stops) for another reason |
| 7. Play and decide | The Game designer | Read the [Balance report](balance-report.md#parts), play a Campaign themselves, watch three that the agent names, and answer each suggestion with yes or no | They say yes to a Variant. With "not yet", loop 5 leads back to step 1. |
| 8. Finish | The agent | Puts everything that was approved into the game by the `apply` skill, and completes the [audit log](#balance-pass-audit-log) | Both are published, and the Balance pass is done |

`npm run balance:estimate` in the [Implementation repo](implementation-placement.md#glossary) prints the estimate of step 3 at once. It plays nothing, so it needs no approval.

- **What a lap costs:** loops 1 to 4 cost only time of the computer, so the agent goes round them as often as it has to and never waits for the Game designer. Loop 5 costs the time of the Game designer. Each of its laps has its own approval and its own Balance report.
- **What the Game designer may decide in step 7:** more than which Variant is right. They may also change which [Combat setups](../../design/mechanics/tactical-combat.md#play) are fought, and they may want the Basic Autopilot AI or the Tactical AI changed.
- **An AI changes between two laps of loop 5, not within one:** when the Game designer wants an AI changed, that is done first, by its own procedure. Then the next lap begins, and the game is measured again.
- **Where there is no Balance report yet,** nobody proposes a Variant. The agent only measures the game as it is, and its Balance report is the one with which the next lap begins.

E.g., a Balance pass that takes three Balance reports could go like this:

1. **Cheaper Armor and slower Factions:** cheaper Armor changes too little. Slower Factions help, but the Campaigns are still lost to Panic. The Game designer says "not yet" and goes on from the slower Factions.
2. **Even slower Factions and a better rifle:** the rifle is too good for its price. The agent slows the Factions once more, and every Balance target holds. The Game designer plays it, and the start feels too slow, so they say "not yet" again.
3. **Factions that are slower only later on:** at first there is too much money, so the agent lowers it. Every Balance target holds, the Game designer plays it, and it is fun. They say yes, and this Variant goes into the game.

## How a Balance pass ends

A Balance pass is always in one of three states:

- **Done:** a Variant that the Game designer has approved is in the game, with every other update that they approved, e.g. of [a formula](../../../derived/formulas.md) or of an AI, and the audit log says so. A Balance report alone never ends a Balance pass, however good its results are.
- **Given up:** the Game designer, and nobody else, may close a Balance pass that has changed nothing in the game. Its audit log then says when and why. It does not count as done, but it no longer waits for anybody either.
- **Still open:** everything else, also when nobody has worked on it for weeks.

## How the loops stay short

A loop that leads back from a late step costs hours. Four rules keep the laps few:

- **Rough first, exact last:** the first laps look for large mistakes, with few Combats. The many Combats that exact numbers need are fought only once the equipment and the Enemies no longer change.
- **One kind of change in each lap:** otherwise nobody knows what has helped.
- **Values first, formulas second:** a wrong value is common. The formula [of the Combat rating](../../../derived/formulas.md#combat-rating) or [of the Odds of a Mission](../../../derived/formulas.md#odds-of-a-mission) is changed only where it is wrong although the values are settled.
- **The cheapest question first:** where a Campaign cannot be won often enough even with good [Assumed odds](../../design/foundation/variants.md#glossary), the values are wrong, and no fight is needed to see that. Where it can, the fights and the Basic Autopilot AI are looked at.

## What is changed in which loop

Each loop shows other mistakes, so the values that repair them differ too. Loops 1 and 2 are about what an [Agency](../../design/mechanics/domain-model.md#agency-and-agents) has by each Turn and whom it meets then, loop 3 about what decides a single [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and loop 4 about what decides a whole Campaign. This says which [Balance categories](balancing.md#balance-categories) the Game designer would open to an agent that goes round one of the loops alone:

<!-- visual: matrix strong="Yes" quiet="No" -->

| Balance category | Loops 1 and 2, after the estimate and the limits | Loop 3, after the fights | Loop 4, after the Campaigns |
| --- | --- | --- | --- |
| Prices | Yes | Yes | Yes |
| Money | Yes | No | Yes |
| [Attribute points](../../design/mechanics/attributes.md#glossary) | Yes | No | Yes |
| The clock of the Factions | Yes | No | Yes |
| Panic | Yes | No | Yes |
| Recovery and research | Yes | No | Yes |
| The number of Enemies | Yes | Yes | No |
| The Enemies themselves | Yes | Yes | No |
| What equipment does | No | Yes | No |
| [Combat maps](../../design/mechanics/tactical-combat.md#combat-map) and [Team limits](../../design/mechanics/missions.md#glossary) | No | Yes | No |
| The [formula](../../../derived/formulas.md#combat-rating) of the Combat rating | No | Yes | No |
| The Odds of a Mission | No | Yes | No |
| The Basic Autopilot AI | No | No | Yes |
| How a Combat works | Better not | Better not | Better not |
| The Tactical AI | Better not | Better not | Better not |
| The logic of [Quick combat](../../design/mechanics/quick-combat.md#glossary) | No | No | No |

How a Combat works and the Tactical AI are best left alone, because every change to them makes all [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) worthless that were fought before. No Campaign uses the logic of Quick combat.

## What has to be gone through again

Not every change leads through all steps again. A Combat or a Campaign tells only of the game in which it was played, so what was changed decides which of them still count:

<!-- visual: matrix strong="Again|Again, all of it" quiet="Stays*" -->

| What is changed | 3. Estimate | 4. Check the limits | 5. Fight | 6. Play Campaigns |
| --- | --- | --- | --- | --- |
| Prices, money, [Attribute points](../../design/mechanics/attributes.md#glossary), [Panic](../../design/mechanics/domain-model.md#campaign-standing), recovery and research, or the clock of the Factions | Again | Again | Stays, as long as a Player still has such teams | Again |
| What equipment does | Stays | Stays, until the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) has learned anew | Again, wherever somebody has it | Again |
| How a Combat works, or the Tactical AI | Stays | Stays, until the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) has learned anew | Again, all of it | Again |
| The Enemies or the [Combat map](../../design/mechanics/tactical-combat.md#combat-map) of one kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) | Again, for the Enemies | Again | Again, only there | Again |
| What one kind of [Enemy](../../design/mechanics/domain-model.md#combatants) is like | Again | Again | Again, wherever they appear | Again |
| The [formula](../../../derived/formulas.md#combat-rating) of the Combat rating | Only the comparison with the Enemies | Stays | The same [Rating duels](combat-rating-evaluation.md#glossary) serve again, and [new ones confirm the result](combat-rating-pass.md#how-another-formula-is-tried) | Stays |
| The Basic Autopilot AI | Stays | Again | Stays | Again |

So how long a lap takes depends on what may be changed. One that changes only prices and [the formula](../../../derived/formulas.md#combat-rating) of the Combat rating is cheap, because most Tactical combats serve again. One that changes what equipment does is expensive. That should therefore be settled early, while prices and rewards can move until the end.

The teams that fight follow from how fast Agents grow. So when that has changed much, the teams for each moment of a Campaign are [chosen anew](#which-match-ups-count) before anything is fought.

Whatever shows [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) that would now go otherwise must say that they no longer count. [A changed formula](../../../derived/formulas.md#combat-rating) of the Combat rating leaves them all as they are, because no fight depends on it. So formulas may be compared, and the chosen one checked, on the old ones.

## Whether the game is wrong, or what measures it

What measures the game can be wrong too. So when a step looks bad, the agent must first find out whether its tools are right. Otherwise it would repair a healthy game.

| What may be wrong | What shows it | What has to be done again |
| --- | --- | --- |
| What a Player is estimated to have | It lies far from what a Player had in real Campaigns, e.g. in the number of Agents | Step 3, and step 5 only where the teams change much |
| The Aftermath model | What it draws lies far from [what the same teams lose when they fight](result-basis.md#how-right-the-modeled-aftermath-is) | Learning and testing, then steps 4 and 6 |
| The choice of the teams that fight | The winner is foretold badly in Campaigns, and well once some of these Combats have been learned from | [Learning and testing](#learning-and-testing), then step 6 |
| The Odds of a Mission | They stay wrong, also after learning from such Combats | Learning and testing, then step 6 |
| The Basic Autopilot AI | The Limit cases allow a Victory and the winner is foretold well, but it still loses, e.g. because it buys badly | Steps 4 and 6 |
| The Tactical AI | Somebody acts foolishly in a fight that was watched. A [Tactical AI test](../../design/ui/screens/test-suite-screen.md#glossary) comes first, then the change. | All of step 5, then step 6 |
| A Balance target | A Limit case shows that it cannot be met, or it is met and the game is no fun. That it is missed is no reason. | Nothing, but only the Game designer changes one |

# Combat setups

What is learned from Combats depends on which Combats are fought. So it has to be clear who chooses the [Combat setups](../../design/mechanics/tactical-combat.md#play), and by which rules. Today only the team of Agents is chosen, because each kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) always has the same Enemies and the same [Combat map](../../design/mechanics/tactical-combat.md#combat-map):

| Part of a Combat setup | Today | What may change later |
| --- | --- | --- |
| Kind of Mission site | Every kind takes its turn | New kinds |
| Enemies | Always the same for a kind of Mission site | Several groups for one kind |
| Combat map | Always the same for a kind of Mission site | Several maps for one kind |
| Team of Agents | Chosen: how many go, their levels, their equipment, and their [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) | As today |

## By which rules they are chosen

The rules stand where the Combats are described for which they are made:

- **For an [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary),** [Which teams fight](../../design/mechanics/odds-of-a-mission.md#which-teams-fight) says how its many different teams are drawn.
- **For [Match-ups](#glossary),** [Which Match-ups count](#which-match-ups-count) says how their teams are built, and what is changed in them.
- **For both,** [Whether they were the right Combats](#whether-they-were-the-right-combats) says how a wrong choice is noticed and repaired.

## Who changes them

The rules belong to the Game designer alone. Whoever chooses what is fought can make any number look good, so the agent, whose work the Combats judge, must not change the rules by itself:

| When | Who | What they may do |
| --- | --- | --- |
| 4. Check the limits | The agent | Draw the teams anew by the rules, because other values give a Player other teams. It changes no rule. |
| Balance report | The agent | Suggest a change of the rules, with the reason, e.g. "teams with two kinds of Weapon are foretold badly, so there should be more of them" |
| 7. Play and decide | The Game designer | Accept a suggestion, or say what else is to be fought. It holds from the next lap on, and the audit log keeps it. |

# Balance targets

The game is balanced when every Balance target holds and the Game designer likes to play it. Only the Game designer sets a Balance target or changes it. The Balance targets are sorted into Balance tiers, because each tier builds on the ones before it: a Weapon changes every Combat, and the Combats change every Campaign. What the [Limit cases](#limit-cases) allow comes before all of them, since no tier can reach what is not possible at all.

> **How they stand:** each Balance report shows it in [the chart of the targets](balance-report.md#charts), e.g. [that of 2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md#balance-targets)

| Balance tier | What is measured, and how exactly | Balance target | Why |
| --- | --- | --- | --- |
| Before them: the Limit cases | [Fewest Missions Won with which a Victory is possible](#fewest-missions-won-with-which-a-victory-is-possible) | At most 70% | Every Player loses some Missions, and must still be able to win |
| 1. Weapons and Armor | [Items that cost more and win less](#items-that-cost-more-and-win-less) | None | Whoever pays more has to get more |
| 1. Weapons and Armor | [Items that cost more and are not rated higher](#items-that-cost-more-and-are-not-rated-higher) | None | A Player compares equipment by its Combat rating |
| 1. Weapons and Armor | [Items that are rated higher and do not win more](#items-that-are-rated-higher-and-do-not-win-more) | None | The Combat rating must not mislead whoever compares equipment |
| 1. Weapons and Armor | [Combatants who are rated higher and do not win more](#combatants-who-are-rated-higher-and-do-not-win-more) | None of the five groups | The Combat rating must not mislead whoever compares Agents and Enemies |
| 2. Single Missions | [Odds of a Mission, largest gap in points](#odds-of-a-mission-largest-gap-in-points) | At most 5, [as they promise](../../design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are) | They decide whether a team is sent |
| 3. The first 150 Turns | [Panic after Turn 100](#panic-after-turn-100) | At most 20% | Later Turns bring more of it, so there has to be room left |
| 3. The first 150 Turns | [Response Missions of level 3 that are Won](#response-missions-of-level-3-that-are-won) | At least half | They are the first that cost much Panic when nobody comes |
| 3. The first 150 Turns | [Agents who wear Armor after Turn 100](#agents-who-wear-armor-after-turn-100) | At least half | There has to be money for more than Weapons |
| 4. Whole Campaigns | [Campaigns won](#campaigns-won) | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand | The Basic Autopilot AI plays as a sound player would |
| 4. Whole Campaigns | [Turn of the Victory](#turn-of-the-victory) | From 250 to 350 | Long enough to build an [Agency](../../design/mechanics/domain-model.md#agency-and-agents) up, and short enough to be played to its end |
| 4. Whole Campaigns | [Victories with at most 70% of the Missions Won](#victories-with-at-most-70-of-the-missions-won) | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand | What the Limit cases allow has to happen in play too |

**Decided or proposed:** the Game designer has decided on the Balance targets of the Limit cases and of tier 2, and on those that the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary) demand. The others were proposed to them and hold for a start. So where one of these looks wrong, the agent should say so. The number of tier 2 was meant for the first Balance pass, and the Game designer looks at it again after it. The Combat rating of a team has [no Balance target any more](#former-balance-targets).

`npm run balance:targets` in the [Implementation repo](implementation-placement.md#glossary) lays each Balance target beside what was measured last with the same values. It also says when the values or the rules have changed so much that the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) has to learn anew. It plays nothing by itself but a few of the kept Tactical combats, to see whether they still end as they did, so it needs no approval. With `--play` it plays the tiers that are named before it tells of them, and then it is a [Balancing run](balancing.md#glossary).

## How each Balance target is measured

Whoever reads "Campaigns won: 0%" has to know which Campaigns these were, and who won or lost them. So each Balance target has its exact definition here. In [the chart of a Balance report](balance-report.md#charts) the question mark after its name leads to it. These rules hold for all of them:

- **The same values:** only what was played with the values that are asked about counts, i.e. with the game as it is or with the Variant that is tried. Except in the Limit cases, nothing that was played with a [Cheat](../../design/foundation/variants.md#glossary) counts.
- **How much is played:** the definitions name the full sample, which decides. A [smaller one](#three-gates-for-a-variant) only sorts out Variants that are clearly worse. What a report really had stands [below its chart](result-basis.md#what-every-result-says).
- **One value for many Campaigns:** the one that stands in the middle counts. A Campaign that ended earlier counts with how it stood at its end.
- **All of them or none:** when the time was up before every Campaign had ended, none of them counts, because the longest are missing.
- **Chance:** a Balance target is met, or missed, only where chance does not explain it. Otherwise it is open, and more has to be played.
- **The worst of many:** where the worst counts, e.g. of all Match-ups, chance explains more than for a single number. Of 45 numbers that are all right, the worst nearly always looks wrong.

The code that works them out is in [`targets.ts`](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/scripts/targets.ts), and what is played for them is set in [`target-lines.ts`](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/scripts/target-lines.ts).

### Fewest Missions Won with which a Victory is possible

In the [Limit cases](#limit-cases) nobody fights, and it is assumed which share of its Missions a Campaign wins. This is the lowest such share with which at least 10 of 100 Campaigns still end in Victory.

| Question | Answer |
| --- | --- |
| What is played | 40 Campaigns for each share of the Missions Won: 100%, 90%, 80%, 70%, 60%, 50%, and 0%. Each is played until it ends, or for 500 Turns. |
| Step of the loop | [4. Check the limits](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary) |
| [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). It does not know what is assumed. |
| [Combat mode](result-basis.md#combat-modes) | [Assumed odds](result-basis.md#assumed-odds), with a [Modeled aftermath](result-basis.md#what-becomes-of-the-agents) |
| Values | A Variant, because Assumed odds are a [Cheat](../../design/foundation/variants.md#glossary). Everything else is the game as it is, or the Variant that is tried. |
| How the number comes about | For each share, the Campaigns that end in Victory are counted. Of the shares with at least 10% of them, the lowest counts. There may be none. |
| What is not counted | The share is one of the Missions to which a team goes. A [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) to which nobody goes Expires and is not part of it. The same cases with [No aftermath](result-basis.md#what-becomes-of-the-agents) do not count either. A chart may show them beside it. |
| How far chance may move it | As for [Campaigns won](#campaigns-won), for each share |
| Played by | `npm run balance:targets -- --play limits` |

### Items that cost more and win less

Two [Items](../../design/mechanics/equipment.md#glossary) of one kind that a Player can buy, and of which one costs more, are a pair. This is the number of pairs of which the one that costs more does not win more than half of the fights of one against one, in which nothing else differs.

| Question | Answer |
| --- | --- |
| What is played | The [Rating duels for equipment](combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-equipment), which take about a minute |
| Which Items | The Weapons that shoot, the Armors, and the [Explosives](../../design/mechanics/tactical-combat.md#blasts), each kind by itself and with a number of its own |
| Step of the loop | [5. Fight](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | None. They are single Combats. |
| Autopilot AI | None, and no Tactical AI either. Both [Combatants](../../design/mechanics/domain-model.md#combatants) follow a [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours). |
| [Combat mode](result-basis.md#combat-modes) | Half [Tactical – Simultaneous](result-basis.md#tactical) and half Tactical – [Turn-based](../../design/mechanics/tactical-combat.md#play) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | All [Rating duels](combat-rating-evaluation.md#glossary) of a pair [count together](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/simulators/rating-duels/comparing.ts). Neither of the two having won counts as half a win for each. |
| How far chance may move it | [By the formula for a share](#how-many-runs--how-far-chance-moves-a-share), for each pair, and further than that because the worst of many counts. Only pairs that would stand out even as the worst of all pairs of their kind are certain. The others may be chance. |
| Played by | `npm run balance:targets -- --play 1` |

### Items that cost more and are not rated higher

Two Items of one kind of which one costs more should have different Combat ratings too. This is the number of such pairs of which the one that costs more does not have the higher Combat rating. Nothing is played for it.

| Question | Answer |
| --- | --- |
| What is played | Nothing. It is read from the values. |
| Which Items | The same as for the pairs [that win less](#items-that-cost-more-and-win-less) |
| Step of the loop | [5. Fight](#balance-pass-loop), but it is known as soon as a value is changed |
| [Campaign mode](result-basis.md#campaign-modes) | None |
| Autopilot AI | None |
| [Combat mode](result-basis.md#combat-modes) | None |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | The [Combat rating](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) of the same [Agent](../../design/mechanics/domain-model.md#agency-and-agents) is worked out with each Item of the pair |
| How far chance may move it | Not at all |
| Played by | Nothing. `npm run balance:targets` prints it at once. |

### Items that are rated higher and do not win more

Two Items of one kind with different Combat ratings are a pair. This is the number of pairs of which the one that is rated higher does not win more than half of the fights of one against one, in which nothing else differs.

| Question | Answer |
| --- | --- |
| What is played | The [Rating duels for equipment](combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-equipment) |
| Which Items | The same as for the pairs [that win less](#items-that-cost-more-and-win-less) |
| Step of the loop | [5. Fight](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | None. They are single Combats. |
| Autopilot AI | None, and no Tactical AI either. Both [Combatants](../../design/mechanics/domain-model.md#combatants) follow a [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours). |
| [Combat mode](result-basis.md#combat-modes) | Half [Tactical – Simultaneous](result-basis.md#tactical) and half Tactical – [Turn-based](../../design/mechanics/tactical-combat.md#play) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | The same as for the pairs [that win less](#items-that-cost-more-and-win-less), with the Combat rating in place of the price |
| How far chance may move it | The same as for the pairs [that win less](#items-that-cost-more-and-win-less) |
| Played by | `npm run balance:targets -- --play 1` |

### Combatants who are rated higher and do not win more

Pairs of different Combatants fight one against one. They are sorted by how many times the higher Combat rating is the lower one, and divided into five groups of equal size. This is the number of groups that are out of order: the one rated higher wins at most half, which only the lowest group may do, or the group does not win more often than the one below it.

| Question | Answer |
| --- | --- |
| What is played | The [Rating duels for a Combatant](combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-a-combatant), with at least 200 pairs, after [the check that every Attribute matters](combat-rating-evaluation.md#the-check-that-every-attribute-matters) |
| Step of the loop | [5. Fight](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | None. They are single Combats. |
| Autopilot AI | None, and no Tactical AI either. Both Combatants follow a [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours). |
| [Combat mode](result-basis.md#combat-modes) | Half [Tactical – Simultaneous](result-basis.md#tactical) and half Tactical – Turn-based |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | In each group, the wins of all those who are rated higher count together. Each of the six groups of Rating duels counts the same. |
| How far chance may move it | [By the formula for a share](#how-many-runs--how-far-chance-moves-a-share), for each group |
| Played by | `npm run balance:targets -- --play 1` |

### Odds of a Mission, largest gap in points

The [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md#glossary) foretell how many of 100 teams win. This is how many more, or how many fewer, really win their Tactical combat, in the group of teams for which the odds are off the most.

| Question | Answer |
| --- | --- |
| What is played | 300 teams of an [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary), with one Combat for each. The [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) must not have [learned from them](#learning-and-testing). 300 show what is badly wrong. To show that all is right takes some thousands. |
| Step of the loop | [5. Fight](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | None. They are single Combats. |
| Autopilot AI | None. The teams are [drawn](../../design/mechanics/odds-of-a-mission.md#which-teams-fight). |
| [Combat mode](result-basis.md#combat-modes) | [Tactical – Simultaneous](result-basis.md#tactical). The Combats are really fought. The odds only foretell them. |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | [The formula of the odds](../../../derived/formulas.md#odds-of-a-mission--odds-to-win) says how often each team should win. By this, the teams are sorted into five groups: up to 20 wins of 100, up to 40, up to 60, up to 80, and up to 100. In each group, what was foretold on average is laid beside how many of the teams won. The largest of the five gaps counts, whether too much or too little was foretold. |
| How far chance may move it | [By the formula for a share](#how-many-runs--how-far-chance-moves-a-share), for each group, and further than that because the worst of five counts |
| Played by | `npm run balance:targets -- --play 2` |

### Panic after Turn 100

The Basic Autopilot AI plays 12 Campaigns, and every Mission in them is a Tactical combat. This is the [Panic](../../design/mechanics/domain-model.md#campaign-standing) at the end of Turn 100 in the middle one of them.

| Question | Answer |
| --- | --- |
| What is played | 12 Campaigns, for 150 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) each, because [another target](#response-missions-of-level-3-that-are-won) needs that many. This takes some minutes. |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). |
| [Combat mode](result-basis.md#combat-modes) | [Tactical – Simultaneous](result-basis.md#tactical) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | The 12 values of Panic are sorted, and the middle counts. A Campaign that Panic has ended before Turn 100 counts with the Panic at its end. |
| How far chance may move it | From the third lowest to the third highest value |
| Played by | `npm run balance:targets -- --play 3` |

### Response Missions of level 3 that are Won

The [operations](../../design/mechanics/factions.md#glossary) of the Factions have levels, and level 3 is the first that costs much Panic when nobody comes. This is the share of the [Response Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of that level whose [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won, in the first 150 Turns of 12 Campaigns with Tactical combats. The first of these Mission sites comes only at about Turn 50, so fewer Turns would leave little to judge by.

| Question | Answer |
| --- | --- |
| What is played | The same 12 Campaigns as for [Panic after Turn 100](#panic-after-turn-100) |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). |
| [Combat mode](result-basis.md#combat-modes) | [Tactical – Simultaneous](result-basis.md#tactical) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | = [Response Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of [Faction operation level](../../design/mechanics/factions.md#glossary) 3 whose Mission is Won ÷ all of them that are over, of all 12 Campaigns together |
| What is not counted | A Mission site that is still open after Turn 150. One to which nobody went Expires, and counts as not Won. |
| How far chance may move it | [By the formula for a share](#how-many-runs--how-far-chance-moves-a-share) |
| Played by | `npm run balance:targets -- --play 3` |

### Agents who wear Armor after Turn 100

This is the share of the [Serving Agents](../../design/mechanics/agents-spec.md#agent-statuses) who wear more than the [Fallback Armor](../../design/mechanics/equipment.md#glossary) at the end of Turn 100, in the middle one of 12 Campaigns with Tactical combats.

| Question | Answer |
| --- | --- |
| What is played | The same 12 Campaigns as for [Panic after Turn 100](#panic-after-turn-100) |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). It also buys the equipment. |
| [Combat mode](result-basis.md#combat-modes) | [Tactical – Simultaneous](result-basis.md#tactical) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | In each Campaign: = Serving Agents with another Armor than the Fallback Armor ÷ all Serving Agents. The 12 shares are sorted, and the middle counts. |
| How far chance may move it | From the third lowest to the third highest value |
| Played by | `npm run balance:targets -- --play 3` |

### Campaigns won

The Basic Autopilot AI plays 200 whole Campaigns, and [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary) decide their Missions. This is the share of these Campaigns that end in Victory.

| Question | Answer |
| --- | --- |
| What is played | An [Expectations run](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary), i.e. 200 Campaigns, each until it ends, or for 400 Turns. This takes some minutes. |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). |
| [Combat mode](result-basis.md#combat-modes) | [Modeled odds](result-basis.md#modeled-odds) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | = Campaigns that end in Victory ÷ all Campaigns. One that is still going on after Turn 400 counts as not won. |
| How far chance may move it | [By the formula for a share](#how-many-runs--how-far-chance-moves-a-share) |
| Played by | `npm run balance:targets -- --play 4` |

### Turn of the Victory

Of 200 whole Campaigns with Modeled odds, only those count here that end in Victory. This is the Turn of the Victory in the middle one of them.

| Question | Answer |
| --- | --- |
| What is played | The same 200 Campaigns as for [Campaigns won](#campaigns-won) |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). |
| [Combat mode](result-basis.md#combat-modes) | [Modeled odds](result-basis.md#modeled-odds) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | The Turns of all Victories are sorted, and the middle counts. Campaigns that are not won have no part in it, so without a Victory nothing is measured. |
| How far chance may move it | The true value lies between two of the sorted Turns. The fewer Victories there are, the further these two lie apart. |
| Played by | `npm run balance:targets -- --play 4` |

### Victories with at most 70% of the Missions Won

This is how many of 200 whole Campaigns with Modeled odds end in Victory although at least 30% of their Mission sites were not Won.

| Question | Answer |
| --- | --- |
| What is played | The same 200 Campaigns as for [Campaigns won](#campaigns-won) |
| Step of the loop | [6. Play Campaigns](#balance-pass-loop) |
| [Campaign mode](result-basis.md#campaign-modes) | Autopilot run |
| Autopilot AI | Basic. It sends a team once it has the [Promised odds](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary). |
| [Combat mode](result-basis.md#combat-modes) | [Modeled odds](result-basis.md#modeled-odds) |
| Values | The game as it is, or the Variant that is tried |
| How the number comes about | The Victories with a [Loss share](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary) of at least 30% are counted. For the Loss share, a Mission site to which nobody went counts as not Won. That is stricter than in the [Limit cases](#fewest-missions-won-with-which-a-victory-is-possible), where such a Mission site is left out. |
| How far chance may move it | It is not worked out, because one such Victory is enough |
| Played by | `npm run balance:targets -- --play 4` |

## Former Balance targets

Balance reports of earlier days name these. They no longer hold, and nothing is measured for them.

### Combat rating, largest gap in points

Until 2027-01-01 the Combat rating of a team was to foretell how many of 100 teams win, by at most 10 points too many or too few, in the group of teams for which it was off the most. The Game designer gave this up on that day: a Combat rating knows nothing of the Combat map, and who wins with a team depends on the map too much.

It was measured with the teams of an Odds sample, as the [Odds of a Mission](#odds-of-a-mission-largest-gap-in-points) are. How often a team should win was worked out from its Combat rating:

| What                             | Formula                                                                |
| -------------------------------- | ---------------------------------------------------------------------- |
| Combats that the side should win | = S⁴ ÷ (1 + S⁴), where S is its Combat rating ÷ that of the other side |

# Limit cases

Before anybody tunes a value, the Game designer should know what the game allows at all. E.g., where a Campaign cannot be won even by somebody who wins every Mission, no other price of a rifle will help. So no fight comes before the Limit cases with Assumed odds. In these a certain share of the Missions is Won because that is assumed, and not because anybody is known to play so well:

| Limit case | How it is played | What becomes of the Agents | What it tells |
| --- | --- | --- | --- |
| The clock of the [Factions](../../design/mechanics/domain-model.md#factions) alone | It is only [worked out](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/scripts/faction-clock.ts), from every random outcome that the rules of the Factions can have | – | The first [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) in which each kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can appear, which the Player cannot change |
| The Player wins no [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) | Assumed odds, with 0% of the Missions Won | Twice: [with No aftermath, and with a Modeled aftermath](result-basis.md#what-becomes-of-the-agents) | How soon [Panic](../../design/mechanics/domain-model.md#campaign-standing) ends the Campaign |
| The Player wins every Mission, and knows it | Assumed odds, with all Missions Won, and a single [Agent](../../design/mechanics/domain-model.md#agency-and-agents) on each | [No aftermath](result-basis.md#how-right-the-modeled-aftermath-is), because nobody knows what such a win would cost | The most money, and the earliest Victory |
| The Player wins every Mission, but does not know it | Assumed odds, with all Missions Won, and teams of the usual size | Twice: [with No aftermath, and with a Modeled aftermath](result-basis.md#what-becomes-of-the-agents) | What the teams cost, and beside it what the Won Missions cost |
| The Player wins 90%, 80%, 70%, 60%, or 50% of the Missions | Assumed odds, with that share of the Missions Won | Twice: [with No aftermath, and with a Modeled aftermath](result-basis.md#what-becomes-of-the-agents) | With how few Missions Won a Victory is still possible |
| The Agents always hit, or the Enemies always hit | The Tactical combats of some Campaigns of the game as it is, each fought again with that [Cheat](../../design/foundation/variants.md#glossary) | Whatever happens to them in the fight | How much of a Mission is decided by aim, and how much by numbers |

They split the balance into two tasks that can be solved one after the other. The first is a Campaign that can still be won with a certain share of the Missions, and the second is Combats of which a good Player wins that share. As long as both are looked at together, a lost Campaign does not tell which of the two is wrong.

- **When they are played:** those with Assumed odds are step 4 of the [Balance pass loop](#balance-pass-loop). They take minutes, because nobody fights. The one in which a side always hits tells about fights and not about the Campaign, so it belongs to step 5. It is played only when something about fights has changed.
- **With and without an [Aftermath](../../design/mechanics/odds-of-a-mission.md#glossary):** the cases with [Assumed odds](../../design/foundation/variants.md#cheats) must be played twice: once with [No aftermath](../../design/foundation/variants.md#glossary), as the best case, and once with a Modeled aftermath, as what it would really cost. For neither does anybody fight, so they need no Tactical combats from before.
- **A true limit, or close to one:** only what is worked out is a true limit. A Campaign that an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) plays with a Cheat comes close to one, because somebody else could use the same Cheat better. So the results must say which is which.
- **A check of everything else:** no Campaign without a Cheat may do better than the best Limit case. Where one does, the game or the measurement has a mistake, which must be found before anything else is measured.

`npm run balance:limits` in the [Implementation repo](implementation-placement.md#glossary) plays those with Assumed odds and prints them as one table. With `--always-hit` it also has the Tactical combats fought in which one side always hits. It is a Balancing run like any other, and needs an approved [Balancing request](balancing.md#glossary).

# Match-ups

What a Weapon is worth cannot be read off its values, and not off a single [Combat](../../design/mechanics/combat.md#combat-rounds-and-results) either. It shows when the same team meets the same [Enemies](../../design/mechanics/domain-model.md#combatants) many times with each Weapon. So what a single thing brings a whole team must be measured by [Match-ups](#glossary). In a Match-up that thing alone is changed, and everything else stays as it is, also the seeds. So whatever changes in the wins comes from that one thing. But the Tactical AI plays both sides, so a better Tactical AI can change what a Weapon seems to be worth. That is why no Balance target is measured by Match-ups, and equipment is judged by [Rating duels](combat-rating-evaluation.md).

How well the Odds of a Mission foretell the winner is another question. It takes many different teams and not the same one again and again. So an Odds sample answers it, whose teams are [chosen in another way](../../design/mechanics/odds-of-a-mission.md#which-teams-fight). And whether a [Combat rating](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth) is right is checked by [Rating duels](combat-rating-evaluation.md), in which there are no teams and no Tactical AI.

## Which Match-ups count

What a Match-up tells holds only for teams like those in it. So each must be a Combat that a Player might really start. They are built in three steps:

1. **What a Player could have:** for an early, a middle, and a late [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) it is [set in one list](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/simulators/match-ups/moments.ts) how much [money](../../design/mechanics/domain-model.md#campaign-standing) there is for equipment, which [Items](../../design/mechanics/equipment.md#glossary) can be bought by then, how many [Agents](../../design/mechanics/domain-model.md#agency-and-agents) can be sent, and how many Missions they have survived. The [Limit cases](#limit-cases) tell how poor or how rich a Player can be by then.
2. **Different ways to use it:** from the same means very different teams are built. They are either many weak Agents with two very good ones, or a few very good Agents with very good equipment. Some, but fewer, have somewhat more Agents than are needed. No team is built that no Player would send, e.g. a few new Agents where they cannot win, or new Agents with the best equipment beside very good ones with a knife.
3. **Only those that are open:** a Match-up that nearly always ends in the same way by its [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md#glossary), whatever is changed in it, tells nothing and is left out.

Everything that can be bought by then is tried in each Match-up, also what looks bad. E.g., for the Weapons, first everybody in the team has the same one. Then only a third of the team has it, and the others keep the usual one, because a Weapon may be good for a few and bad for all. The Armors, the [Explosives](../../design/mechanics/tactical-combat.md#blasts), the [Attributes](../../design/mechanics/attributes.md#glossary), and the [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) are tried like that too, each by itself, and so is a team of more or of fewer Agents.

The odds also tell how many Agents each team needs. Beyond that, the choice must use neither the Combat rating nor teams that an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) has sent. The Combat rating says nothing about a place. And an Autopilot AI chooses its teams by the Odds of a Mission, so it avoids the very teams that would show a mistake in them, e.g. those with a Weapon of which the Odds model thinks too little. Teams that the Player or an Autopilot AI has sent serve at first only as a last test, because finished numbers have to be right for them too. All of this holds for the teams of an Odds sample as well.

## Learning and testing

Numbers that were found from some Combats foretell just these Combats well, chance included. Whether they also foretell others shows only in Combats that had no part in finding them. So the Tactical combats are divided into those to learn from, which are most of them, and those to test with. The test tells how far a number is off the [Actual win rate](../../design/mechanics/odds-of-a-mission.md#glossary) of the teams. A Combat rating has no part in this, because [none of its numbers comes from a fight](../../design/mechanics/combat.md#combat-rating).

![Both together decide what a Player could have by each Turn, from the estimate, and choose teams and Mission sites that are different on purpose, and only those whose fight is open. The agent does the rest. Fight them all, each team one Tactical combat. Learn from most of them. Test with the others. Adjust the numbers of the Odds model and the Aftermath model. Compare what they foretell with the Actual win rate. When that is too far off, the numbers are adjusted again. When it is close enough, test once more with Combats of real Campaigns. When these are close enough too, the numbers are right. When they are too far off, half of them join those to learn from, and the other half becomes the test.](../../../images/visuals/balance-pass/learning-and-testing.svg 'How the numbers become right that foretell the winner. What was fought to learn from is never used to test with. Blue lines lead back when a test fails.')

| Step | What is done | With |
| --- | --- | --- |
| Fight and keep | The teams of an Odds sample are drawn, which takes minutes and finds teams whose fight is open. Then each fights one [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map), which takes hours. All of it stays [in the folder](../../design/ui/tactical-recordings.md#folder), also what became of every [Combatant](../../design/mechanics/domain-model.md#combatants). | `npm run odds:fight` |
| Adjust | A command finds the numbers of the Odds model and of the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) in the fights to learn from. | `npm run odds:fit` |
| Test | How often the teams should have won by their odds is laid beside how often they won, in fights that had no part in finding the numbers. This is told for each kind of Mission site and for each Weapon as well, because a number that is right on average may still be wrong for one of these. | `npm run odds:compare` |

Every step needs an approved Balancing request but the test, which has nothing new fought.

- **A team is on one side only:** Combats of the same team must not be used both to learn from and to test with. Otherwise the test holds teams that the numbers know already.
- **A test wears out:** whoever adjusts the numbers again and again until they pass the same test has in the end learned from it. Then new Combats are fought for the test, and the old ones join those to learn from.

## Whether they were the right Combats

What is learned is only as good as the Combats from which it is learned. Three questions tell whether these were good. All of them are answered by the gap between what is foretold and the Actual win rate. So nobody has to measure how much the teams are like those of a Player. Such a measure would itself need a proof that it is right.

| Question | How it is found out | If not |
| --- | --- | --- |
| Are there enough to learn from? | The numbers are found once from half of them and once from all. Where all of them do no better in the test than half, more would not help either. | More are fought |
| Are there enough to test with? | It is worked out [how far chance alone can move](#how-many-runs--how-far-chance-moves-a-share) the result of the test. That has to be clearly less than the Balance target allows. | More are fought |
| Are they like those of a Campaign? | What is foretold is laid beside the Actual win rate of the teams that the Basic Autopilot AI chose in Campaigns | Half of the Combats of these Campaigns join those to learn from, and the other half becomes the test |

After the last of these remedies the numbers are either right for Campaigns or still wrong. If they are right, the wrong Combats had been chosen, and that is repaired with it. Where the [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary) had led to the wrong teams, it is corrected as well. If they are still wrong, what foretells the winner misses something that matters, e.g. how open a Combat map is. Then more Combats do not help, and it has to be built otherwise.

# How the agent tries out Variants

In steps 2 to 6 of the [Balance pass loop](#balance-pass-loop) the agent works alone. It begins at the lowest Balance tier that misses a Balance target. After each change that tier is measured again, and so is every tier above it.

Five rules keep the results worth something:

- **Nothing is tried twice:** before the agent suggests a Variant, it must look through [every audit log so far](#every-balance-pass-and-balance-report-so-far) for one like it. One that was rejected may be tried again only where something on which its rejection rested has changed since, and the agent says what.
- **No value without Tactical combats:** Campaigns with [Modeled odds](result-basis.md#modeled-odds) are fast enough to search with, but they only estimate how a Tactical combat ends. So nothing may go into the game that only these have judged.
- **No Quick combats:** a Balance pass uses no [Quick combat](result-basis.md#quick-combats) for anything, also not to search.
- **What changes a fight is fought:** the Odds of a Mission know nothing of a [Variant](../../design/foundation/variants.md#glossary) that changes what happens in a fight, e.g. the damage of a Weapon. With [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary), whole Campaigns would tell that it changes nothing. So they must be played with Tactical combats, unless the Odds model has learned with that Variant first.
- **One side is held still:** the Basic Autopilot AI plays the Campaigns by which the values are judged. If both changed together, no result would tell which of the two it came from. So the Basic Autopilot AI must stay as it is while values are tried, and the values while the Basic Autopilot AI is improved. The same holds for the Tactical AI. When it is an AI that plays badly, the agent says so in the Balance report, and that work is done before the next lap.

## The first values

Nothing can be measured without values. E.g., without prices nobody can tell what a Player can buy by Turn 50. So the Game designer begins. On the [Values screen](../../design/ui/screens/values-screen.md#glossary) they look through the values, change what they do not agree with, keep it as a [Variant](../../design/foundation/variants.md#glossary), and tell the agent its name, so that it is tried out from the next lap on. They may also leave this to the agent. The agent then looks through every value, writes down what makes no sense to it, and changes nothing. With the Balance report the Game designer sees the Variant of the agent beside their own, and takes from it what convinces them.

## Three gates for a Variant

Most Variants turn out to be bad, and hours of fights are a high price for finding that out. So each Variant has to pass three gates, from the cheapest to the most expensive one:

1. **An estimate, in seconds:** a Variant that already fails in what the [Campaign estimator](../../design/designer-tools/campaign-estimator.md#glossary) works out is not fought at all.
2. **A small sample, in minutes:** a Variant that is clearly worse than the game as it is stops here.
3. **The full sample, in hours:** only what is left is measured in full.

Of each Balance tier the two samples hold so much:

| Balance tier | The small sample | The full sample |
| --- | --- | --- |
| Before them: the Limit cases | 10 Campaigns for each share of the Missions Won from 60% to 90% | 40 Campaigns for each Limit case |
| 1. Weapons and Armor | [Rating duels](combat-rating-evaluation.md#glossary), with 200 [Rating pairs](combat-rating-evaluation.md#glossary) of Combatants | Rating duels, with 400 Rating pairs of Combatants |
| 2. Single Missions | 100 Combats | 300 Combats |
| 3. The first 150 Turns | 40 Campaigns with Modeled odds | 12 Campaigns with Tactical combats |
| 4. Whole Campaigns | 40 Campaigns with Modeled odds | 200 of the same kind |

A small sample may mislead, because chance moves it far. So the second gate must drop only what is clearly worse, and it must use the same teams and the same seeds as for the game as it is, which takes out part of the chance. The gate is checked as well: now and then a Variant that it has dropped is measured in full anyway. Where one of these turns out to be good, the gate is too strict.

## When the agent stops

The agent must stop and report as soon as one of these is true:

- **The Balance targets are met:** all of them hold, and have held again on seeds that were not used before. Then it is the Game designer's turn to play the game.
- **Nothing helps any more:** three changes in a row have brought the Balance target that is missed the most no closer.
- **The time is up:** the runs have taken as long as was approved.
- **It is the Game designer's turn:** the next step needs something that was not approved.

## How many runs

Chance alone moves every share that is measured, e.g. that of the Campaigns won. The more is played, the less it does:

| What | Formula |
| --- | --- |
| How far chance moves a share | = 1.96 × √(share × (1 − share) ÷ how many were played), to either side, in 95 of 100 cases |

For a share near a half that comes to:

| Played        | How far of 100 |
| ------------- | -------------- |
| 12 Campaigns  | 28             |
| 20 Combats    | 22             |
| 40 Campaigns  | 15             |
| 100 Combats   | 10             |
| 200 Campaigns | 7              |
| 1,000 Combats | 3              |

E.g., when 6 of 12 Campaigns are won, the real share may lie anywhere from 22% to 78%. So 12 Campaigns show that something is broken, and it takes about 200 to show that a change has helped.

# How far the agent is trusted

That the Balance targets hold does not prove that the agent balances well. E.g., the Basic Autopilot AI also wins most Campaigns when every Enemy is weak, and then the game is boring. So the Game designer checks the agent in three more ways:

| Check | What the Game designer does | What the agent does | What it shows |
| --- | --- | --- | --- |
| Planted mistakes, before the agent goes round alone for the first time | Secretly spoils one value, e.g. halves the damage of a Weapon | A new agent looks for what is wrong. It must not be able to see the change, e.g. in the Git history. | Whether the agent finds the real cause, since the Game designer knows it |
| Predictions, before every run | Compares them with the results | Writes down before each run what it expects, e.g. "this price raises the Missions Won from 40% to 55%" | Whether the agent understands the game well enough to change values alone |
| A hidden expectation, in every Balance pass | Keeps one or two to themselves, e.g. that Recruits are still useful late, and looks at them with each Balance report | Learns only that they exist, and must not ask what they are | Whether the game has become better, and not only its numbers |

The results decide how much the agent may do alone. At first it only suggests. When the checks go well, the Game designer opens the [Balance categories](balancing.md#balance-categories) of loops 1 and 2 to it, then those of loop 3, and then those of loop 4. Loop 5 always stays with the Game designer.

## Commands and judgement

In the end one message should be enough, e.g. "You may change what equipment costs and nothing else, and every Balance target has to hold". The agent then goes round the first four loops alone and comes back with a Balance report.

The agent can only be left alone like that when nothing depends on the agent being careful. So whatever is done the same way every time must be done by a command, and only what needs judgement by the agent:

| Part of the work | Who does it |
| --- | --- |
| Playing, finding numbers, comparing with the Balance targets, and writing everything down | A command |
| Finding out why a Balance target is missed, choosing what to try next, and noticing nonsense | The agent |
| Setting the Balance targets and the [Permission levels](balancing.md#glossary), and judging whether the game is fun | The Game designer |

- **The exam stays as it is:** the agent must change neither a Balance target nor the Combats to test with because of a result. Otherwise it could pass by changing the exam.
- **It may be impossible:** where a Balance target cannot be met with what is approved, the agent must say so and name what it would need, and must not force it.

## The command of a Balance pass

`npm run balance:pass` in the [Implementation repo](implementation-placement.md#glossary) plays the part of a Balance pass that the agent does alone, i.e. steps 2 to 6. It is told once what the Game designer has approved. From then on it plays every run itself, refuses whatever goes further, and keeps all of it under one name, e.g. `b-k3f9`. In a Balance pass the agent must play everything by this command, because whatever is played beside it is neither checked nor written down.

| Step | What it does |
| --- | --- |
| `begin` | Reads the approved Balancing request from a file |
| `trial` | Finds out how much it helps to play side by side |
| `measure` | Plays the named Balance tiers with the game as it is, and lays every Balance target beside what came out |
| `try` | Sends a Variant through [the three gates](#three-gates-for-a-variant), for the Balance target that it is to bring closer |
| `learn` | Has the Odds model learn with a Variant that changes what happens in a fight |
| `confirm` | Plays a Variant that was kept once more, with other seeds |
| `wait` | Says that the Game designer is waited for from now on |
| `end` | Ends the part of the agent, and the approval with it. The Balance report is written then, and the Balance pass itself goes on with step 7. A further lap of loop 5 begins with `begin` and gets a name of its own. |

Every [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary) that it plays, also of a Variant that is rejected, is [kept](../../design/ui/screens/autopilot-simulator.md#keeping), and its [Launch](../../design/ui/screens/autopilot-simulator.md#glossary) says for which Balance pass, which step of the [Balance pass loop](#balance-pass-loop), and which Balance tier it was played, and whether it was a small sample or the full one. So the Game designer finds them in the [Recordings](../../design/ui/screens/autopilot-simulator.md#recordings) of the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#glossary) and reads in each what the Autopilot AI did in every Turn. A [Rating duel run](combat-rating-evaluation.md#glossary) says the same, and is found on the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md#finding-a-run).

Without a step it prints how far the agent is and where the time went. Before each run the agent must say what it expects of the result, and the command does not begin without that.

It refuses the following before anything is played, and says why:

- **A Variant that was not approved:** it changes a value of a [Balance category](balancing.md#balance-categories) that is not at level 2 or 3, or one that belongs to none of them, or it has a [Cheat](../../design/foundation/variants.md#glossary).
- **More than was approved:** more Variants, more runs of a kind, or more time.
- **Another exam:** a Balance target or a Combat to test with is no longer the one with which it began.
- **One more try when nothing helps any more:** the last three Variants were not kept.

The command changes nothing in the game. What is decided at the end goes into it like every other change.

# Balance pass audit log

A Variant that was rejected is worth as much as one that was accepted, but only when somebody finds it again. So each Balance pass must have an audit log: a specification of the [Autopilot Studies family](../autopilot-studies/about-autopilot-studies.md), named by the day of its first Balance report, e.g. the [audit log of 2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md). The agent begins it with that Balance report and adds each further one as soon as it is there. So nothing is lost when a Balance pass takes weeks.

## Every Balance pass and Balance report so far

The newest one stands first. A Balance report is a section of the audit log, and the Game designer reads it first [on a page of its own](balance-report.md#forms-of-the-report).

<!-- generated:balance-passes:start -->

<!-- Generated from the audit logs by `npm run docs:generate`; do not edit between the markers. -->

| Audit log | How it stands | Its Balance reports |
| --- | --- | --- |
| [Balance Pass Audit Log, 2027-01-01](../autopilot-studies/balance-pass-2027-01-01.md) | Still open | [2027-01-01](../autopilot-studies/balance-pass-2027-01-01.md#the-balance-report-of-2027-01-01) |
| [Balance Pass Audit Log, 2026-12-31](../autopilot-studies/balance-pass-2026-12-31.md) | Still open | [2026-12-31](../autopilot-studies/balance-pass-2026-12-31.md#the-balance-report-of-2026-12-31), also as [its page](https://claude.ai/artifact/9TaE8GcpbYpUS4DsjkFEZT) |
| [Balance Pass Audit Log, 2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md) | Given up | [2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md#the-balance-report-of-2026-12-29), also as [its page](https://claude.ai/artifact/WrPDtj61i5b9fA7nPqyPkr) |

<!-- generated:balance-passes:end -->

## Parts of an audit log

An audit log must have these parts in this order. A part of which there is nothing to say stays, and says so.

| Part | What stands there | What it is good for |
| --- | --- | --- |
| What came of it | [How the Balance pass ended](#how-a-balance-pass-ends), beginning with its state in bold, e.g. "**Given up.**". When it is done: which Variant went into the game, on which day, and with which commit. When it is given up: on which day, and why. Until then: "**Still open.**" | To see at a glance why the game has the values that it has |
| Every Variant that was tried | One table over all Balance reports: its name, what it changed, how many laps it took, how far it came, what came out, and whether it was approved or rejected | To try nothing twice |
| Why each one was rejected | The step at which it failed, the number that decided, and the words of the Game designer where they decided | To know when it is worth trying again, e.g. after another value has changed |
| Each Balance report | A section for each, named by its day, e.g. [The Balance report of 2026-12-29](../autopilot-studies/balance-pass-2026-12-29.md#the-balance-report-of-2026-12-29): a link to the page on which the Game designer read it, what was approved for it, the [report with its charts](balance-report.md#parts), the names of everything that was played, and what the Game designer decided, also about [Combat setups](../../design/mechanics/tactical-combat.md#play) and AIs | To look up any result again |
| What is still open | Suggestions that nobody has tried, and questions that the Game designer has not answered. [TODOs](../../governance/process/todos.md) leads to them. | To begin the next Balance pass |

What a Balance report said stays as it was, because it is the record of its day. Only the other parts change with what is decided later.

# TODOs

- TODO (later): The command of a Balance pass never has the Tactical combats fought in which one side always hits. It is to have them fought in step 5 when something about fights has changed, as [Limit cases](#limit-cases) says. Until then only `npm run balance:limits -- --always-hit` does.
