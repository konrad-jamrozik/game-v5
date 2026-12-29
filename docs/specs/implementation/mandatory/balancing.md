# Balancing

| Metadata | Value |
| --- | --- |
| Spec ID | BALANCE |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | What an agent may measure, try out, and change of the balance of the game, how the Game designer approves it, when the game is balanced, by which Combats and Campaigns that is measured, how a Balance pass goes, and where the results go. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The Game designer decides the balance of the game. An agent helps them with measurements and suggestions, and by itself it changes nothing. It does not even try out another value, because a trial already decides which questions are asked and takes hours of the machine.

So everything that can be balanced is divided into categories, and each category is fixed until the Game designer opens it. They open it for one piece of work, and only as far as they choose: for comments, for trials, or for changes. Before each such piece of work the agent says what it wants to find out, what it wants to vary, what it will run, and for how long, and it waits for the answer.

The Game designer also says when the game is balanced, from the price of a single Weapon up to how many Campaigns are won. A Balance pass brings the game there, in rounds that always go in the same way. So "Balance the Weapons" is all that the Game designer has to say, and what comes back first is the agent's request.

# Glossary

| Term | Definition |
| --- | --- |
| Balance category | One of the [groups of values and rules](#balance-categories) that the Game designer opens or keeps fixed as a whole, e.g. the prices. |
| Permission level | How far the Game designer has opened a Balance category to an agent: one of the four [levels](#permission-levels) from 0 to 3. |
| Balancing run | A run that measures or tunes the balance of the game or how well an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) plays, with or without a [Variant](../../design/foundation/variants.md#glossary), e.g. one that compares how many Campaigns are won with two sets of Tuning parameters, or how often two Weapons win the same Combats. |
| Balancing request | What an agent [asks the Game designer to approve](#balancing-request) before it makes a Balancing run. |
| Balance target | What the game has to reach in one [measure of how it plays](#balance-targets), as the Game designer has set it, e.g. how many Campaigns are won. |
| Balance tier | One of the four groups into which the Balance targets are sorted. Each builds on those before it, from a single Weapon up to a whole [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). |
| Balance pass | One piece of work on the balance of the game, from the Balancing request to the report, in which an agent [goes round](#balance-pass) measuring, trying out, and confirming until the Balance targets hold or it has to stop. |
| Limit case | The game played as far as it can go in one direction, so that it shows [what is possible at all](#limit-cases), e.g. a Campaign in which every Mission is Won. |

# Balance categories

The Game designer names these when they say what an agent may do, so each holds what they would open or keep fixed together.

| Balance category | What belongs to it |
| --- | --- |
| Prices | What Weapons, Armor, [Ammo](../../design/mechanics/combat.md#ammo), [Explosives](../../design/mechanics/tactical-combat.md#blasts), and [Upgrades](../../design/mechanics/domain-model.md#agency-and-agents) cost |
| Money | Rewards, funding, upkeep, and what [Contracting](../../design/mechanics/agents-spec.md#assignments) earns |
| [Attribute points](../../design/mechanics/attributes.md#glossary) | What Agents learn from Missions and from [Training](../../design/mechanics/agents-spec.md#assignments) |
| The clock of the Factions | When which [Faction](../../design/mechanics/domain-model.md#factions) operation comes |
| Panic | What adds to it, and what takes it away |
| Recovery and research | How long they take |
| The number of Enemies | How many are at each kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) |
| The Enemies themselves | Their Attributes, Weapons, and Armor |
| What equipment does | What a Weapon, an Armor, or an Explosive does, e.g. its damage |
| [Combat maps](../../design/mechanics/tactical-combat.md#combat-map) and [Team limits](../../design/mechanics/missions.md#glossary) | The ground of each Combat, and how many Agents may go |
| How a Combat works | The rules and values of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map), e.g. of aiming, Composure, and sight |
| The formula of the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) | Its form and its numbers |
| The logic of [Quick combat](../../design/mechanics/quick-combat.md#glossary) | How a Quick combat is worked out, with its numbers, e.g. what brings its results closer to those of a Tactical combat |
| The Tactical AI | How the [Combatants](../../design/mechanics/domain-model.md#combatants) of a Tactical combat decide, with the values that they weigh |
| The Basic Autopilot AI | How it plays a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session), with its [Tuning parameters](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) |

What seems to belong to none of them is treated as a category of its own at level 0, and the agent asks the Game designer where it belongs.

# Permission levels

Every Balance category is at level 0 unless the Game designer has given it another level, in their own words and before the work starts.

| Permission level | Comment on it | Play Variants of it | Change the game |
| ---------------- | ------------- | ------------------- | --------------- |
| 0. Fixed         | No            | No                  | No              |
| 1. Comment       | Yes           | No                  | No              |
| 2. Try out       | Yes           | Yes, as approved    | No              |
| 3. Change        | Yes           | Yes, as approved    | Yes             |

- **0. Fixed:** the agent must take the category as given. It must not criticize it or suggest another value.
- **1. Comment:** the agent may say what looks wrong and suggest a value, from runs that were approved for another reason. The suggestion may be a guess, and must then be called one. The agent must not run anything to check it.
- **2. Try out:** the agent may play the approved [Variants](../../design/foundation/variants.md#glossary) and suggest what to change from their results. The Game designer decides whether the game is changed.
- **3. Change:** the agent may choose the best of the approved [Variants](../../design/foundation/variants.md#glossary), put it into the game, and go on from there within the approval. At the end it must tell the Game designer everything that it changed.

A changed rule is no value, so no Variant can hold it, and it is tried in [a copy of the Implementation](../../design/foundation/variants.md#what-a-variant-changes). Everything that is said here of a Variant holds for such a copy as well.

An approval holds for one Balancing request. Once that work is over, every Balance category is at level 0 again.

# Balancing request

An agent must not make a Balancing run before the Game designer has approved a Balancing request for it, also where the run changes no value. The request has five parts:

| Part | What it says | E.g. |
| --- | --- | --- |
| The question | What the Game designer will know afterwards | Why does the more expensive Weapon often win less? |
| The levels | The Permission level asked for each Balance category; whatever is not named stays at level 0 | Prices at level 2, what equipment does at level 1 |
| The Variants | What is varied, within which bounds, and how many of them there are at most | Up to 10, each with other prices of the rifles, from half to twice those of today |
| The runs | Which Combats or [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) are played, and how many | 1,000 Quick combats for each, then 200 Tactical combats for the best two |
| The time | How long it takes at most | 3 hours |

- **What counts as approval:** the Game designer approves the request in chat. Approval of a plan, of a new tool, or of an earlier request is not approval of a run.
- **When nobody names a time:** it is two hours, after which the agent reports. One last run with Tactical combats may go on overnight, but only where the approval says so.
- **Nothing beyond it:** when the work needs another category, a higher level, another Variant, or more time, the agent must stop and ask again.
- **A change that the Game designer names:** when they ask for a certain change themselves, e.g. for a new price of one Weapon, that request approves exactly this change. It approves neither a run nor any other change.

## What needs no request

Two kinds of work play the game without asking what its balance should be.

- **Tests of the code:** an automated test and every other check of whether the code is right, e.g. `npm run check`, judge no balance and must not be used as a Balancing run.
- **Work on the Tactical AI:** when the Game designer asks for a change to the Tactical AI, e.g. with a Flag, that request approves changing how the Tactical AI decides, and the runs of [Tactical AI Tests](tactical-ai-tests.md#test-run) that this work needs. Every other Balance category stays at level 0, also when a [Tactical AI test](../../design/ui/screens/test-suite-screen.md#glossary) cannot be passed without it.

# Balance targets

The game is balanced when every Balance target holds. Only the Game designer sets one or changes it. The Balance targets are sorted into Balance tiers, because each tier builds on the ones before it: a Weapon changes every Combat, and the Combats change every Campaign. What the [Limit cases](#limit-cases) allow comes before all of them, since no tier can reach what is not possible at all.

| Balance tier | What is measured | Balance target |
| --- | --- | --- |
| Before them: the Limit cases | The least share of the Missions Won with which a Campaign can still end in Victory, with the losses that are usual. It can where at least 1 of 10 Campaigns does. | At most 70% |
| 1. Weapons and Armor | Pairs of [Items](../../design/mechanics/equipment.md#glossary) of one kind, e.g. of two Weapons, of which the one that costs more wins less often in the same Match-ups, by more than chance explains | None |
| 1. Weapons and Armor | Such pairs of which the one that costs more does not have the higher Combat rating | None |
| 2. Single Missions | The Combat rating: how many more of 100 Combats, or how many fewer, it foretells to be Won than are Won as Tactical combats, where it is off the most, for teams from half to twice the Combat rating of the Enemies | At most 10 |
| 2. Single Missions | The [Odds of a Mission](../../design/mechanics/quick-combat.md#glossary): the same for the [Match-up](../../design/ui/screens/values-screen.md#glossary) in which they are off the most, without what chance explains | What [How exact they are](../../design/mechanics/quick-combat.md#how-exact-they-are) allows |
| 3. The first 100 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) | Panic after Turn 100 | At most 20% |
| 3. The first 100 Turns | [Response Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of [Faction operation level](../../design/mechanics/factions.md#glossary) 3 whose [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won | At least half |
| 3. The first 100 Turns | Serving Agents who wear an Armor other than the [Fallback Armor](../../design/mechanics/equipment.md#glossary) after Turn 100 | At least half |
| 4. Whole Campaigns | Campaigns that the Basic Autopilot AI wins | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand |
| 4. Whole Campaigns | The Turn of the Victory | From 250 to 350 |
| 4. Whole Campaigns | Victories in which many Missions were not Won | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand |

- **Tiers 1 and 2** are measured by the Tactical combats of the same [Match-ups](#match-ups), at least 4 of each team. These take hours, so only those are fought again that [a change has made worthless](#when-tactical-combats-no-longer-count).
- **Tier 3** is measured by 12 Campaigns that the Basic Autopilot AI plays with Tactical combats, 100 Turns of each. They take some minutes.
- **Tier 4** is measured by an [Expectations run](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary), which takes some minutes as well.
- **One value for many Campaigns:** the one that stands in the middle counts. A Campaign that ended earlier counts with how it stood at its end.
- **All of them or none:** when the time was up before every Campaign had ended, none of them counts, because the longest are missing.
- **Chance:** a Balance target is met, or missed, only where chance does not explain it. Otherwise it is open, and more has to be played.
- **The worst of many:** where the worst counts, e.g. of all Match-ups, chance explains more than for a single number. Of 45 numbers that are all right, the worst nearly always looks wrong.

`npm run balance:targets` in the [Implementation repo](implementation-placement.md#glossary) lays each Balance target beside what was measured last with the same values. It plays nothing by itself, so it needs no approval. With `--play` it plays the tiers that are named before it tells of them, and then it is a Balancing run.

# Limit cases

Before anybody tunes a value, the Game designer should know what the game allows at all. E.g., where a Campaign cannot be won even by somebody who wins every Mission, no other price of a rifle will help. So every Balance pass begins with the Limit cases:

| Limit case | How it is played | What it tells |
| --- | --- | --- |
| The clock of the [Factions](../../design/mechanics/domain-model.md#factions) alone | It is only worked out | The first [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) in which each kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can appear, which the Player cannot change |
| The Player wins no [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) | Dice, with 0% of the Missions Won | How soon [Panic](../../design/mechanics/domain-model.md#campaign-standing) ends the Campaign |
| The Player wins every Mission, and knows it | Dice, with all Missions Won, and a single [Agent](../../design/mechanics/domain-model.md#agency-and-agents) on each | The most money, and the earliest Victory |
| The Player wins every Mission, but does not know it | Dice, with all Missions Won, and teams of the usual size | What the teams cost when nothing goes wrong |
| The Player wins 90%, 80%, 70%, 60%, or 50% of the Missions | Dice, with that share of the Missions Won | With how few Missions Won a Victory is still possible |
| The Agents always hit, or the Enemies always hit | The Tactical combats of some Campaigns of the game as it is, each fought again with that [Cheat](../../design/foundation/variants.md#glossary) | How much of a Mission is decided by aim, and how much by numbers |

They split the balance into two tasks that can be solved one after the other. The first is a Campaign that can still be won with a certain share of the Missions, and the second is Combats of which a good Player wins that share. As long as both are looked at together, a lost Campaign does not tell which of the two is wrong.

- **With and without losses:** each case that [dice decide](../../design/foundation/variants.md#cheats) must be played twice: once with nothing happening to the Agents, as the best case, and once with the losses that are usual in a Won and in a Lost Mission, counted in Tactical combats.
- **A true limit, or close to one:** only what is worked out is a true limit. A Campaign that an Autopilot AI plays with a Cheat comes close to one, because somebody else could use the same Cheat better. So the results must say which is which.
- **A check of everything else:** no Campaign without a Cheat may do better than the best Limit case. Where one does, the game or the measurement has a mistake, which must be found before anything else is measured.

`npm run balance:limits` in the [Implementation repo](implementation-placement.md#glossary) plays them all and prints them as one table. It is a Balancing run like any other, and needs an approved Balancing request.

# Match-ups

What a Weapon is worth cannot be read off its values, and not off a single [Combat](../../design/mechanics/combat.md#combat-rounds-and-results) either. It shows when the same team meets the same [Enemies](../../design/mechanics/domain-model.md#combatants) many times with each Weapon. So whatever measures how well the [Combat rating](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth) and the [Odds of a Mission](../../design/mechanics/quick-combat.md#odds-of-a-mission) foretell the winner must use [Match-ups](../../design/ui/screens/values-screen.md#glossary). In a Match-up a single thing is changed, and everything else stays as it is, also the seeds. So whatever changes in the wins comes from that one thing.

## Which Match-ups count

The Combat rating becomes right for the Match-ups that are chosen. So each must be a Combat that a Player might really start. They are built in three steps:

1. **What a Player could have:** for an early, a middle, and a late [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) it is set how much [money](../../design/mechanics/domain-model.md#campaign-standing) there is for equipment, which [Items](../../design/mechanics/equipment.md#glossary) can be bought by then, how many [Agents](../../design/mechanics/domain-model.md#agency-and-agents) can be sent, and how many Missions they have survived. The [Limit cases](#limit-cases) tell how poor or how rich a Player can be by then.
2. **Different ways to use it:** from the same means very different teams are built. They are either many weak Agents with two very good ones, or a few very good Agents with very good equipment. Some, but fewer, have somewhat more Agents than are needed. No team is built that no Player would send, e.g. a few new Agents where they cannot win, or new Agents with the best equipment beside very good ones with a knife.
3. **Only those that are open:** a Match-up that nearly always ends in the same way as a [Quick combat](../../design/mechanics/quick-combat.md#glossary), whatever is changed in it, tells nothing and is left out.

Everything that can be bought by then is tried in each Match-up, also what looks bad. E.g., for the Weapons, first everybody in the team has the same one. Then only a third of the team has it, and the others keep the usual one, because a Weapon may be good for a few and bad for all. The Armors, the [Explosives](../../design/mechanics/tactical-combat.md#blasts), the [Attributes](../../design/mechanics/attributes.md#glossary), and the [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) are tried like that too, each by itself, and so is a team of more or of fewer Agents.

The choice must use neither the Combat rating nor teams that an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) has sent. The Combat rating is what the Match-ups check, and an Autopilot AI chooses its teams by it. E.g., it avoids a Weapon with a low Combat rating, so its Combats could never show that this Combat rating is wrong. Teams that the Player or an Autopilot AI has sent serve only as a last test, because a finished formula has to be right for them too.

## From Match-ups to better numbers

Better numbers are found in four steps. The same Tactical combats serve the Combat rating and the [Odds of a Mission](../../design/mechanics/quick-combat.md#glossary), so they are fought only once.

| Step | What is done | With |
| --- | --- | --- |
| Fight and keep | All Match-ups are fought as Quick combats, which takes minutes and tells which are open. Then they are fought as [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map), which takes hours. All of them stay [in the folder](../../design/ui/tactical-recordings.md#folder) as one [Match-up run](../../design/ui/screens/values-screen.md#glossary). | `npm run match-ups:fight` |
| Compare | How often a team should have won by each number is laid beside how often it won, for teams with a lower and with a higher Combat rating than the Enemies, for each Weapon, and for each kind of Mission site. | `npm run rating:compare`, or the [Values screen](../../design/ui/screens/values-screen.md#how-well-the-winner-is-foretold) |
| Adjust | A command finds the numbers of the formula, or those of Quick combat, that foretell the winner best. | `npm run rating:fit`, or `npm run quick:fit` |
| Check | New Tactical combats are compared, which had no part in finding the numbers. Otherwise the numbers might fit only the chance of the old ones. | `npm run match-ups:fight` with another seed |

Every step needs an approved Balancing request but Compare, which has nothing new fought.

## When Tactical combats no longer count

A Tactical combat tells only of the game in which it was fought. After a change to what equipment does, to a Combat map, to a rule of the Tactical combat, or to the Tactical AI, those that would now go otherwise no longer count, and whatever shows them must say so. A changed formula of the Combat rating leaves them as they are but for one thing: a side considers retreating by it. So formulas may be compared on the old ones, but the one that is chosen must be checked on new ones.

# Balance pass

A Balance pass brings the game closer to its Balance targets. It goes round, and each round takes the same steps:

| Step | What is done |
| --- | --- |
| Ask | The agent reads the study of the last Balance pass, lays the Balance targets beside what was measured last, and sends a [Balancing request](#balancing-request). Nothing is played before the answer. |
| Measure | The Limit cases and the Balance tiers are played with the values as they are, as far as that is not known yet. |
| Try out | The approved Variants are played, one change at a time. |
| Confirm | What helped is played again on seeds that had no part in finding it, and with Tactical combats. |
| Report | The Game designer learns what was found, what is suggested, and the names of everything that was played. |
| Decide | The Game designer says what goes into the game. Only what is at level 3 may the agent decide by itself. |

The work begins at the lowest Balance tier that misses a Balance target. After each change that tier is measured again, and so is every tier above it.

Two rules keep the results worth something:

- **No value by Quick combats alone:** a Quick combat is fast enough to search with, but it only estimates how a Tactical combat ends. So nothing may go into the game that only Quick combats have judged.
- **One side is held still:** the Basic Autopilot AI plays the Campaigns by which the values are judged. If both changed together, no result would tell which of the two it came from. So the Basic Autopilot AI must stay as it is while values are tried, and the values while the Basic Autopilot AI is improved. When it is the Basic Autopilot AI that plays badly, the agent tells the Game designer, and that work is done first.

## The first values

Nothing can be measured without values. E.g., an Autopilot AI needs Combat ratings to choose a team. So the Game designer begins. On the [Values screen](../../design/ui/screens/values-screen.md#glossary) they look through the values, change what they do not agree with, keep it as a Variant, and tell the agent its name. These values may be rough, because every round corrects them. After a round the Game designer sees the Variant of the agent beside their own, and takes from it what convinces them.

## When the agent stops

The agent must stop and report as soon as one of these is true:

- **The game is balanced:** every Balance target holds, and has held again on seeds that were not used before.
- **Nothing helps any more:** three changes in a row have brought the Balance target that is missed the most no closer.
- **The time is up:** the runs have taken as long as was approved.
- **It is the Game designer's turn:** the next step needs something that was not approved.

## How many runs

Chance alone moves every share that is measured. In 95 of 100 cases it moves one near a half by at most so much:

| Played        | How far of 100 |
| ------------- | -------------- |
| 12 Campaigns  | 28             |
| 40 Campaigns  | 15             |
| 200 Campaigns | 7              |
| 1,000 Combats | 3              |

E.g., when 6 of 12 Campaigns are won, the real share may lie anywhere from 22% to 78%. So 12 Campaigns show that something is broken, and it takes about 200 to show that a change has helped.

## The report

Every report has the same parts, so that two of them can be laid beside each other: the Balance targets before and after, each suggested value with its reason, what was tried and given up, and three [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary) that are worth watching.

# Results

The results of a Balance pass go into a study of the [Autopilot Studies family](../autopilot-studies/about-autopilot-studies.md), because the next Balance pass begins by reading it. Those of every other Balancing run go to the Game designer in chat, in an Artifact, or, when they ask for one, in such a study. A study is dated, and names the Implementation commit and the seeds that were played. Results must not go into any other specification, the code, a test, a commit message, a code comment, or a TODO, because a result recorded there goes stale with the next change of a value without saying when it was true.
