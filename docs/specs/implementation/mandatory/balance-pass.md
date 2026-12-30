# Balance Pass

| Metadata | Value |
| --- | --- |
| Spec ID | BPASS |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | When the game is balanced, through which stages the Game designer and an agent bring it there, by which Combats and Campaigns that is measured, how the agent itself is checked, and what a Balance pass reports. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

Balancing goes from cheap to expensive. Changing a value takes a second, and working out what follows from it a few more. Fighting with it takes hours, and only a person can tell whether the game is fun. So the values pass through five stages, from the cheapest to the most expensive one, and the next stage begins only when the one before it looks right. Otherwise hours of fights would be spent on values that an estimate shows to be wrong at once.

The Game designer says when the game is balanced: they set a Balance target for each thing that counts, from the price of a single Weapon up to how many Campaigns are won. An agent brings the game there in Balance passes. Each of them goes in rounds that always take the same steps, until the Balance targets hold or the agent has to stop.

[Balancing](balancing.md) says what an agent may do to the balance of the game at all, and Balance Pass says how it goes about it together with the Game designer.

# Glossary

| Term | Definition |
| --- | --- |
| Balance target | What the game has to reach in one [measure of how it plays](#balance-targets), as the Game designer has set it, e.g. how many Campaigns are won. |
| Balance tier | One of the four groups into which the Balance targets are sorted. Each builds on those before it, from a single Weapon up to a whole [Campaign](../../design/foundation/core-concepts.md#campaign-and-session). |
| Balance pass | One piece of work on the balance of the game, from the Balancing request to the report, in which an agent [goes round](#rounds-of-a-balance-pass) measuring, trying out, and confirming until the Balance targets hold or it has to stop. |
| Limit case | The game played as far as it can go in one direction, so that it shows [what is possible at all](#limit-cases), e.g. a Campaign in which every Mission is Won. |

# The entire process

The agent measures, tries out, and suggests, and the Game designer looks, decides, and approves. Three loops keep this going: one takes seconds, one takes hours, and one takes a whole Balance pass.

![The Game designer has one lane and the agent another. The game goes from one to the other and back. The agent brings a report, always the same parts: findings, charts, and suggestions. The Game designer does five things. Open the report: what was found, and what is suggested. Planned: opened on the Values screen. Decide what goes into the game; when every target holds, and it is fun, the game is balanced. Look and change any value on the Values screen, in seconds: change a value, see the estimate. Planned: Variants from the agent. Save a Variant with what is worth trying. Planned: a tick for what is to be tried. Approve the Balancing request with levels and time. The agent does the rest. When a Variant that was tried convinces them, it goes into the game by the apply skill, only on their word; then the game has changed, so it is measured again. Ask with a Balancing request what is to be tried. After a yes, Measure the game as it is. Try out: each Variant goes through three gates, in hours, and then the next Variant. Confirm with other seeds. Once for each Balance pass, this ends in a new report.](../../../images/visuals/balance-pass/entire-process.svg 'The entire process, from one report to the next. The upper lane is what the Game designer does, the lower one what the agent does. Blue lines are the loops. What stands on grey ground after the word Planned is not built yet. Whoever only wants to measure approves a Balancing request without any Variant.')

The agent works in [rounds](#rounds-of-a-balance-pass), in which the values pass through [five stages](#five-stages).

# Five stages

The values of the game pass through five stages. Whatever looks wrong at one of them leads back to the values, because they are changed in one place only, and from there the later stages are gone through again.

![Five stages from top to bottom, each with who does it and how long it takes. 1. Set the values, the Game designer: rough values that they believe in. Every later stage corrects them. 2. Estimate, both together, in minutes: do the Agents grow as fast as the Enemies? What do the Limit cases allow? 3. Fight, the agent, in hours: what is not worth its price? Do the Combat rating and the Odds of a Mission foretell the winner? 4. Play Campaigns, the agent, in minutes to hours: the Basic Autopilot AI plays many Campaigns. Why do they miss a Balance target? 5. Play it, the Game designer: is it fun? No number can tell that. Each stage hands something to the next one: the values, the teams that a Player could have, a right Combat rating and right odds, and that the Balance targets hold. When it is fun, the game is balanced. Four loops lead back to the values. Loop 1, from stage 2: Agents or money grow too slowly or too fast. Loop 2, from stage 3: a Weapon or an Enemy is too strong or too weak. Loop 3, from stage 4: the Campaigns miss a Balance target. Loop 4, from stage 5: it meets the Balance targets but feels wrong. A correction leads from stage 4 to stage 2: what a Player really had.](../../../images/visuals/balance-pass/five-stages.svg 'From rough values to a balanced game. The thicker the orange frame, the more the Game designer decides. Blue lines are the four loops.')

| Stage | What the Game designer does | What the agent does | It goes on when |
| --- | --- | --- | --- |
| 1. Set the values | Sets rough values that they believe in, e.g. more Attribute points for each Mission | Shows what depends on each value | The Game designer is content with them as a start. They need not be right, because every later stage corrects them. |
| 2. Estimate | Says how the game should grow, e.g. which level an average Agent has by Turn 50 | Works out with the [Campaign estimator](../../design/ui/campaign-estimator.md) what a Player has by each [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns), lays the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) of such a team beside that of the Enemies, and plays the [Limit cases](#limit-cases) | The growth has the shape that the Game designer wants, and the Limit cases allow what the Balance targets ask for |
| 3. Fight | Approves the teams, and decides about each Weapon that is out of line | Fights [Match-ups](#match-ups) and an [Odds sample](../../design/mechanics/odds-of-a-mission.md#glossary), names what is not worth its price, and finds numbers with which the Combat rating and the [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md#glossary) foretell the winner better | The Balance targets of tiers 1 and 2 hold |
| 4. Play Campaigns | Watches three Campaigns that the agent names | Has the Basic Autopilot AI play many Campaigns, and finds out why they miss a Balance target | The Balance targets of tiers 3 and 4 hold |
| 5. Play it | Plays a Campaign themselves | Writes down what was found | The game is fun, which no number can tell |

A Balance pass goes through as many of the stages 2 to 4 as the Game designer has approved. `npm run balance:estimate` in the [Implementation repo](implementation-placement.md#glossary) prints the estimate of stage 2. It plays nothing, so it needs no approval.

## How the loops stay short

A loop that leads back from a late stage costs hours. Four rules keep these loops few:

- **Rough first, exact last:** the first rounds look for large mistakes, with few Combats. The many Combats that exact numbers need are fought only once the equipment and the Enemies no longer change.
- **One kind of change in each round:** otherwise nobody knows what has helped.
- **Values first, formulas second:** a wrong value is common. A formula is changed only where it foretells badly although the values are settled.
- **The cheapest question first:** where a Campaign cannot be won often enough even when dice decide its Missions, the values are wrong, and no fight is needed to see that. Where it can, the fights and the Basic Autopilot AI are looked at.

## What is changed in which loop

Each loop shows other mistakes, so the values that repair them differ too. Loop 1 is about what an [Agency](../../design/mechanics/domain-model.md#agency-and-agents) has by each Turn and whom it meets then, loop 2 about what decides a single [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and loop 3 about what decides a whole Campaign. This says which [Balance categories](balancing.md#balance-categories) the Game designer would open to an agent that goes round one of the loops alone:

<!-- visual: matrix strong="Yes" quiet="No" -->

| Balance category | Loop 1, after the estimate | Loop 2, after the fights | Loop 3, after the Campaigns |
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
| The formula of the Combat rating | No | Yes | No |
| The Odds of a Mission | No | Yes | No |
| The Basic Autopilot AI | No | No | Yes |
| How a Combat works | Better not | Better not | Better not |
| The Tactical AI | Better not | Better not | Better not |
| The logic of [Quick combat](../../design/mechanics/quick-combat.md#glossary) | No | No | No |

How a Combat works and the Tactical AI are best left alone, because every change to them makes all [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) worthless that were fought before. No Campaign uses the logic of Quick combat.

## What has to be gone through again

Not every change leads through all stages again. A Combat or a Campaign tells only of the game in which it was played, so what was changed decides which of them still count:

<!-- visual: matrix strong="Again|Again, all of it" quiet="Stays*" -->

| What is changed | 2. Estimate | 3. Fight | 4. Play Campaigns |
| --- | --- | --- | --- |
| Prices, money, [Attribute points](../../design/mechanics/attributes.md#glossary), [Panic](../../design/mechanics/domain-model.md#campaign-standing), recovery and research, or the clock of the Factions | Again | Stays, as long as a Player still has such teams | Again |
| What equipment does | Stays | Again, wherever somebody has it | Again |
| How a Combat works, or the Tactical AI | Stays | Again, all of it | Again |
| The Enemies or the [Combat map](../../design/mechanics/tactical-combat.md#combat-map) of one kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) | Again, for the Enemies | Again, only there | Again |
| What one kind of [Enemy](../../design/mechanics/domain-model.md#combatants) is like | Again | Again, wherever they appear | Again |
| The formula of the Combat rating | Only the comparison with the Enemies | The same Combats serve again, and a few new ones check the result | Again |
| The Basic Autopilot AI | Stays | Stays | Again |

So how long a Balance pass takes depends on what it may change. One that changes only prices and the formula of the Combat rating is cheap, because most Tactical combats serve again. One that changes what equipment does is expensive. That should therefore be settled early, while prices and rewards can move until the end.

The teams that fight follow from how fast Agents grow. So when that has changed much, the teams for each moment of a Campaign are worked out anew before anything is fought.

Whatever shows [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) that would now go otherwise must say that they no longer count. A changed formula of the Combat rating leaves them as they are but for one thing: a side considers retreating by it. So formulas may be compared on the old ones, but the one that is chosen must be checked on new ones.

## Whether the game is wrong, or what measures it

What measures the game can be wrong too. So when a stage looks bad, the agent must first find out whether its tools are right. Otherwise it would repair a healthy game.

| What may be wrong | What shows it | What has to be done again |
| --- | --- | --- |
| What a Player is estimated to have | It lies far from what a Player had in real Campaigns, e.g. in the number of Agents | Stage 2, and stage 3 only where the teams change much |
| The choice of the teams that fight | The winner is foretold badly in Campaigns, and well once some of these Combats have been learned from | [Learning and testing](#learning-and-testing), then stage 4 |
| The Combat rating or the Odds of a Mission | They stay wrong, also after learning from such Combats | Learning and testing, then stage 4 |
| The Basic Autopilot AI | The Limit cases allow a Victory and the winner is foretold well, but it still loses, e.g. because it buys badly | Stage 4 |
| The Tactical AI | Somebody acts foolishly in a fight that was watched. A [Tactical AI test](../../design/ui/screens/test-suite-screen.md#glossary) comes first, then the change. | All of stage 3, then stage 4 |
| A Balance target | A Limit case shows that it cannot be met, or it is met and the game is no fun. That it is missed is no reason. | Nothing, but only the Game designer changes one |

# Balance targets

The game is balanced when every Balance target holds and the Game designer likes to play it. Only the Game designer sets a Balance target or changes it. The Balance targets are sorted into Balance tiers, because each tier builds on the ones before it: a Weapon changes every Combat, and the Combats change every Campaign. What the [Limit cases](#limit-cases) allow comes before all of them, since no tier can reach what is not possible at all.

| Balance tier | What is measured | Balance target | Why |
| --- | --- | --- | --- |
| Before them: the Limit cases | The least share of the Missions Won with which a Campaign can still end in Victory, with the losses that are usual. It can where at least 1 of 10 Campaigns does. | At most 70% | Every Player loses some Missions, and must still be able to win |
| 1. Weapons and Armor | Pairs of [Items](../../design/mechanics/equipment.md#glossary) of one kind that a Player can buy, e.g. of two Weapons, of which the one that costs more wins less often in the same Match-ups, by more than chance explains | None | Whoever pays more has to get more |
| 1. Weapons and Armor | Such pairs of which the one that costs more does not have the higher Combat rating | None | A Player compares equipment by its Combat rating |
| 2. Single Missions | The Combat rating: how many more of 100 teams, or how many fewer, it foretells to win than win as Tactical combats. The teams are sorted by what it foretells of them, and the group in which it is off the most counts. | At most 10 | A Player has to be able to read it, so it may be rough, but it must not mislead |
| 2. Single Missions | The [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md#glossary): the same | At most 5, [as they promise](../../design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are) | They decide whether a team is sent |
| 3. The first 100 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) | Panic after Turn 100 | At most 20% | Later Turns bring more of it, so there has to be room left |
| 3. The first 100 Turns | [Response Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of [Faction operation level](../../design/mechanics/factions.md#glossary) 3 whose [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won | At least half | They are the first that cost much Panic when nobody comes |
| 3. The first 100 Turns | Serving Agents who wear an Armor other than the [Fallback Armor](../../design/mechanics/equipment.md#glossary) after Turn 100 | At least half | There has to be money for more than Weapons |
| 4. Whole Campaigns | Campaigns that the Basic Autopilot AI wins | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand | It plays as a sound player would |
| 4. Whole Campaigns | The Turn of the Victory | From 250 to 350 | Long enough to build an [Agency](../../design/mechanics/domain-model.md#agency-and-agents) up, and short enough to be played to its end |
| 4. Whole Campaigns | Victories in which many Missions were not Won | What the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#expectations) demand | What the Limit cases allow has to happen in play too |

- **Decided or proposed:** the Game designer has decided on the Balance targets of the Limit cases and of tier 2, and on those that the [Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary) demand. The others were proposed to them and hold for a start. So where one of these looks wrong, the agent should say so. The two numbers of tier 2 are meant for the first Balance pass, and the Game designer looks at them again after it.
- **Tier 1** is measured by the Tactical combats of [Match-ups](../../design/ui/screens/values-screen.md#glossary), at least 4 of each team. These take hours, so only those are fought again that a change has made worthless.
- **Tier 2** is measured by the Tactical combats of an Odds sample from which the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) has not learned. 300 of them show what is badly wrong. To show that all is right takes some thousands.
- **Tier 3** is measured by 12 Campaigns that the Basic Autopilot AI plays with Tactical combats, 100 Turns of each. They take some minutes.
- **Tier 4** is measured by an [Expectations run](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary), which takes some minutes as well.
- **One value for many Campaigns:** the one that stands in the middle counts. A Campaign that ended earlier counts with how it stood at its end.
- **All of them or none:** when the time was up before every Campaign had ended, none of them counts, because the longest are missing.
- **Chance:** a Balance target is met, or missed, only where chance does not explain it. Otherwise it is open, and more has to be played.
- **The worst of many:** where the worst counts, e.g. of all Match-ups, chance explains more than for a single number. Of 45 numbers that are all right, the worst nearly always looks wrong.

`npm run balance:targets` in the [Implementation repo](implementation-placement.md#glossary) lays each Balance target beside what was measured last with the same values. It also says when the values or the rules have changed so much that the Odds model has to learn anew. It plays nothing by itself but a few of the kept Tactical combats, to see whether they still end as they did, so it needs no approval. With `--play` it plays the tiers that are named before it tells of them, and then it is a [Balancing run](balancing.md#glossary).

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
- **A true limit, or close to one:** only what is worked out is a true limit. A Campaign that an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) plays with a Cheat comes close to one, because somebody else could use the same Cheat better. So the results must say which is which.
- **A check of everything else:** no Campaign without a Cheat may do better than the best Limit case. Where one does, the game or the measurement has a mistake, which must be found before anything else is measured.

`npm run balance:limits` in the [Implementation repo](implementation-placement.md#glossary) plays them all and prints them as one table. It is a Balancing run like any other, and needs an approved [Balancing request](balancing.md#glossary).

# Match-ups

What a Weapon is worth cannot be read off its values, and not off a single [Combat](../../design/mechanics/combat.md#combat-rounds-and-results) either. It shows when the same team meets the same [Enemies](../../design/mechanics/domain-model.md#combatants) many times with each Weapon. So what a single thing is worth must be measured by [Match-ups](../../design/ui/screens/values-screen.md#glossary). In a Match-up that thing alone is changed, and everything else stays as it is, also the seeds. So whatever changes in the wins comes from that one thing.

How well the [Combat rating](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth) and the Odds of a Mission foretell the winner is another question. It takes many different teams and not the same one again and again. So an Odds sample answers it, whose teams are [chosen in another way](../../design/mechanics/odds-of-a-mission.md#which-teams-fight).

## Which Match-ups count

The Combat rating becomes right for the Match-ups that are chosen. So each must be a Combat that a Player might really start. They are built in three steps:

1. **What a Player could have:** for an early, a middle, and a late [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) it is set how much [money](../../design/mechanics/domain-model.md#campaign-standing) there is for equipment, which [Items](../../design/mechanics/equipment.md#glossary) can be bought by then, how many [Agents](../../design/mechanics/domain-model.md#agency-and-agents) can be sent, and how many Missions they have survived. The [Limit cases](#limit-cases) tell how poor or how rich a Player can be by then.
2. **Different ways to use it:** from the same means very different teams are built. They are either many weak Agents with two very good ones, or a few very good Agents with very good equipment. Some, but fewer, have somewhat more Agents than are needed. No team is built that no Player would send, e.g. a few new Agents where they cannot win, or new Agents with the best equipment beside very good ones with a knife.
3. **Only those that are open:** a Match-up that nearly always ends in the same way as a [Quick combat](../../design/mechanics/quick-combat.md#glossary), whatever is changed in it, tells nothing and is left out.

Everything that can be bought by then is tried in each Match-up, also what looks bad. E.g., for the Weapons, first everybody in the team has the same one. Then only a third of the team has it, and the others keep the usual one, because a Weapon may be good for a few and bad for all. The Armors, the [Explosives](../../design/mechanics/tactical-combat.md#blasts), the [Attributes](../../design/mechanics/attributes.md#glossary), and the [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) are tried like that too, each by itself, and so is a team of more or of fewer Agents.

The choice must use neither the Combat rating nor teams that an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) has sent. The Combat rating is what the Match-ups check. And an Autopilot AI chooses its teams by the Odds of a Mission, so it avoids the very teams that would show a mistake in them, e.g. those with a Weapon of which the Odds model thinks too little. Teams that the Player or an Autopilot AI has sent serve at first only as a last test, because finished numbers have to be right for them too. All of this holds for the teams of an Odds sample as well.

## Learning and testing

Numbers that were found from some Combats foretell just these Combats well, chance included. Whether they also foretell others shows only in Combats that had no part in finding them. So the Tactical combats are divided into those to learn from, which are most of them, and those to test with. The test tells how far a number is off the [Actual win rate](../../design/mechanics/odds-of-a-mission.md#glossary) of the teams. The same Tactical combats test the Combat rating and the Odds of a Mission, so they are fought only once.

![Both together decide what a Player could have by each Turn, from the estimate, and choose teams and Mission sites that are different on purpose, and only those whose fight is open. The agent does the rest. Fight them all, each team one Tactical combat. Learn from most of them. Test with the others. Adjust the numbers of the Odds model, the Aftermath model, and the Combat rating, with Match-ups for the Combat rating. Compare what they foretell with the Actual win rate. When that is too far off, the numbers are adjusted again. When it is close enough, test once more with Combats of real Campaigns. When these are close enough too, the numbers are right. When they are too far off, half of them join those to learn from, and the other half becomes the test.](../../../images/visuals/balance-pass/learning-and-testing.svg 'How the numbers become right that foretell the winner. What was fought to learn from is never used to test with. Blue lines lead back when a test fails.')

| Step | What is done | With |
| --- | --- | --- |
| Fight and keep | The teams of an Odds sample are drawn with the help of Quick combats, which takes minutes and finds teams whose fight is open. Then each fights one [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map), which takes hours. All of it stays [in the folder](../../design/ui/tactical-recordings.md#folder), also what became of every [Combatant](../../design/mechanics/domain-model.md#combatants). | `npm run odds:fight` |
| Adjust | A command finds the numbers of the Odds model and of the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) in the fights to learn from. Another finds those of the Combat rating, in the Tactical combats of a [Match-up run](../../design/ui/screens/values-screen.md#glossary). | `npm run odds:fit`, or `npm run rating:fit` |
| Test | How often the teams should have won by each number is laid beside how often they won, in fights that had no part in finding the numbers. This is told for each kind of Mission site and for each Weapon as well, because a number that is right on average may still be wrong for one of these. | `npm run odds:compare` |

Every step needs an approved Balancing request but the test, which has nothing new fought.

- **A team is on one side only:** Combats of the same team must not be used both to learn from and to test with. Otherwise the test holds teams that the numbers know already.
- **A test wears out:** whoever adjusts the numbers again and again until they pass the same test has in the end learned from it. Then new Combats are fought for the test, and the old ones join those to learn from.

## Whether they were the right Combats

What is learned is only as good as the Combats from which it is learned. Three questions tell whether these were good. All of them are answered by the gap between what is foretold and the Actual win rate. So nobody has to measure how much the teams are like those of a Player. Such a measure would itself need a proof that it is right.

| Question | How it is found out | If not |
| --- | --- | --- |
| Are there enough to learn from? | The numbers are found once from half of them and once from all. Where all of them do no better in the test than half, more would not help either. | More are fought |
| Are there enough to test with? | It is worked out how far chance alone can move the result of the test. That has to be clearly less than the Balance target allows. | More are fought |
| Are they like those of a Campaign? | What is foretold is laid beside the Actual win rate of the teams that the Basic Autopilot AI chose in Campaigns | Half of the Combats of these Campaigns join those to learn from, and the other half becomes the test |

After the last of these remedies the numbers are either right for Campaigns or still wrong. If they are right, the wrong Combats had been chosen, and that is repaired with it. Where the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary) had led to the wrong teams, it is corrected as well. If they are still wrong, what foretells the winner misses something that matters, e.g. how open a Combat map is. Then more Combats do not help, and it has to be built otherwise.

# Rounds of a Balance pass

A Balance pass brings the game closer to its Balance targets. It goes round, and each round takes the same steps:

| Step | What is done |
| --- | --- |
| Ask | The agent reads the study of the last Balance pass, lays the Balance targets beside what was measured last, and sends a [Balancing request](balancing.md#balancing-request). Nothing is played before the answer. |
| Measure | The Limit cases and the Balance tiers are played with the values as they are, as far as that is not known yet. |
| Try out | The approved [Variants](../../design/foundation/variants.md#glossary) are played, one change at a time, [through three gates](#three-gates-for-a-variant). |
| Confirm | What helped is played again on seeds that had no part in finding it, and with Tactical combats. |
| Report | The Game designer learns what was found, what is suggested, and the names of everything that was played. |
| Decide | The Game designer says what goes into the game. Only what is at [Permission level](balancing.md#glossary) 3 may the agent decide by itself. |

The work begins at the lowest Balance tier that misses a Balance target. After each change that tier is measured again, and so is every tier above it.

Three rules keep the results worth something:

- **No value without Tactical combats:** Quick combats, and Missions that are [settled quickly](../../design/mechanics/missions.md#settling-a-mission-quickly), are fast enough to search with, but both only estimate how a Tactical combat ends. So nothing may go into the game that only these have judged.
- **What changes a fight is fought:** the Odds of a Mission know nothing of a [Variant](../../design/foundation/variants.md#glossary) that changes what happens in a fight, e.g. the damage of a Weapon. If its Missions were settled quickly, whole Campaigns would tell that it changes nothing. So they must be played with Tactical combats, unless the Odds model has learned with that Variant first.
- **One side is held still:** the Basic Autopilot AI plays the Campaigns by which the values are judged. If both changed together, no result would tell which of the two it came from. So the Basic Autopilot AI must stay as it is while values are tried, and the values while the Basic Autopilot AI is improved. When it is the Basic Autopilot AI that plays badly, the agent tells the Game designer, and that work is done first.

## The first values

Nothing can be measured without values. E.g., without prices nobody can tell what a Player can buy by Turn 50. So the Game designer begins. On the [Values screen](../../design/ui/screens/values-screen.md#glossary) they look through the values, change what they do not agree with, keep it as a [Variant](../../design/foundation/variants.md#glossary), and tell the agent its name. They may also leave this to the agent. The agent then looks through every value, writes down what makes no sense to it, and changes nothing. After a round the Game designer sees the Variant of the agent beside their own, and takes from it what convinces them.

## Three gates for a Variant

Most Variants turn out to be bad, and hours of fights are a high price for finding that out. So each Variant has to pass three gates, from the cheapest to the most expensive one:

1. **An estimate, in seconds:** a Variant that already fails in what the [Campaign estimator](../../design/ui/campaign-estimator.md#glossary) works out is not fought at all.
2. **A small sample, in minutes:** a Variant that is clearly worse than the game as it is stops here.
3. **The full sample, in hours:** only what is left is measured in full.

Of each Balance tier the two samples hold so much:

| Balance tier | The small sample | The full sample |
| --- | --- | --- |
| Before them: the Limit cases | 10 Campaigns for each share of the Missions Won from 60% to 90% | 40 Campaigns for each Limit case |
| 1. Weapons and Armor | 1 Combat of each team | 4 Combats of each team |
| 2. Single Missions | 100 Combats | 300 Combats |
| 3. The first 100 Turns | 40 Campaigns whose Missions are settled quickly | 12 Campaigns with Tactical combats |
| 4. Whole Campaigns | 40 Campaigns whose Missions are settled quickly | 200 of the same kind |

A small sample may mislead, because chance moves it far. So the second gate must drop only what is clearly worse, and it must use the same teams and the same seeds as for the game as it is, which takes out part of the chance. The gate is checked as well: now and then a Variant that it has dropped is measured in full anyway. Where one of these turns out to be good, the gate is too strict.

## When the agent stops

The agent must stop and report as soon as one of these is true:

- **The Balance targets are met:** all of them hold, and have held again on seeds that were not used before. Then it is the Game designer's turn to play the game.
- **Nothing helps any more:** three changes in a row have brought the Balance target that is missed the most no closer.
- **The time is up:** the runs have taken as long as was approved.
- **It is the Game designer's turn:** the next step needs something that was not approved.

## How many runs

Chance alone moves every share that is measured. In 95 of 100 cases it moves one near a half by at most so much:

| Played        | How far of 100 |
| ------------- | -------------- |
| 12 Campaigns  | 28             |
| 20 Combats    | 22             |
| 40 Campaigns  | 15             |
| 100 Combats   | 10             |
| 200 Campaigns | 7              |
| 1,000 Combats | 3              |

E.g., when 6 of 12 Campaigns are won, the real share may lie anywhere from 22% to 78%. So 12 Campaigns show that something is broken, and it takes about 200 to show that a change has helped.

## The report

A Balance pass ends with a report that tells the Game designer what to decide next. Every report has the same parts, so that two of them can be laid beside each other:

- the Balance targets before and after, and the likely cause where one is missed
- where the winner was foretold wrongly, by the Combat rating and by the Odds of a Mission, and what has made either of them better
- each suggested value beside that of today, the most important one first, with the reason, how sure the agent is, and what would have to be measured again
- what makes no sense in the values, also where no Balance target shows it
- what was tried and given up
- what the agent foretold beside what came out
- what surprised the agent, with the names of a few Combats and of three [Autopilot runs](../../design/ui/screens/autopilot-simulator.md#glossary) that are worth watching
- where the time went

Where the time went reads like the output of a profiler: the wider a bar, the longer it took, and each row of bars divides the one above it. What went into Variants that were dropped has a colour of its own. The commands must record all of this while they play, so that the agent need not remember or guess anything.

![The whole Balance pass took 8 h: Tactical combats 5 h 25 min, Campaigns 1 h, the agent 40 min, and waiting 55 min. In the Tactical combats, Variant 1 took 2 h 10 min and was dropped, i.e. 2 h 10 min, dropped, with a small sample of 50 min and a full sample of 1 h 20 min. Variant 2 took a small sample of 50 min dropped. Variant 3 took 2 h 25 min, kept, with a small sample of 50 min and a full sample of 1 h 35 min, and its Campaigns 1 h kept.](../../../images/visuals/balance-pass/time-spent.svg 'E.g. a Balance pass of 8 hours, with invented numbers. 3 hours went into Variants that were dropped, which are the bright bars.')

It answers these questions, so that the next Balance pass becomes faster:

| Question | What is shown |
| --- | --- |
| What was waited for? | The time in Tactical combats, in Campaigns, in finding numbers, in the agent's own work, in waiting for the Game designer, and in runs that failed and had to be repeated, and the ten slowest Combats |
| What did it bring? | Each Variant with its time, how far it got, which Balance target it moved and by how much, and why it was kept or dropped. The share of the time that went into dropped ones. |
| Were the estimates wrong? | What the Campaign estimator, the Combat rating, the Odds of a Mission, and the agent foretold, beside what came out. Whichever was far off is named, with the time that was lost by it. |
| Did the processor work hard enough? | How many threads were allowed, how many worked on average, how many Combats ended in a minute, and how long most threads stood idle while the last large Combat went on |
| How much did it help to work side by side? | The Combats in a minute with all threads beside those with a single one, measured in a short trial. How long each Combat took would mislead, because each takes longer when many run at once. |
| What should change next time? | At most three suggestions, each with the time that it would have saved |

While a Balance pass goes on, the agent keeps an Artifact up to date that shows the same as far as it is known. So the Game designer can see at any time how far it is, and can stop it early.

Each chart of the report has a [Detailed legend](../../governance/conventions/visual-conventions.md#detailed-legend), which says for all Campaigns in it who decided the Missions: Tactical combats that were fought, one draw against the odds, or dice. Two charts that look alike can be worth very different things. E.g., a Campaign whose Tactical combats were fought tells more than one whose Missions one draw against the odds decided, and both tell more than the Campaign estimator.

The report must be a [study](balancing.md#results), because the next Balance pass begins by reading it.

# How far the agent is trusted

That the Balance targets hold does not prove that the agent balances well. E.g., the Basic Autopilot AI also wins most Campaigns when every Enemy is weak, and then the game is boring. So the Game designer checks the agent in three more ways:

| Check | What the Game designer does | What the agent does | What it shows |
| --- | --- | --- | --- |
| Planted mistakes, before the agent goes round alone for the first time | Secretly spoils one value, e.g. halves the damage of a Weapon | A new agent looks for what is wrong. It must not be able to see the change, e.g. in the Git history. | Whether the agent finds the real cause, since the Game designer knows it |
| Predictions, in every round | Compares them with the results | Writes down before each run what it expects, e.g. "this price raises the Missions Won from 40% to 55%" | Whether the agent understands the game well enough to change values alone |
| A hidden expectation, in every Balance pass | Keeps one or two to themselves, e.g. that Recruits are still useful late, and looks at them after the Balance pass | Learns only that they exist, and must not ask what they are | Whether the game has become better, and not only its numbers |

The results decide how much the agent may do alone. At first it only suggests. When the checks go well, the Game designer lets it go round loop 1 alone, then loop 2, and then loop 3, each with the Permission levels that they give for it. Loop 4 always stays with the Game designer.

## Commands and judgement

In the end one message should be enough, e.g. "You may change what equipment costs and nothing else, and every Balance target has to hold". The agent then goes round the first three loops alone and comes back with a proposal.

A Balance pass can only be left alone like that when nothing depends on the agent being careful. So whatever is done the same way every time must be done by a command, and only what needs judgement by the agent:

| Part of the work                                                                             | Who does it       |
| -------------------------------------------------------------------------------------------- | ----------------- |
| Playing, finding numbers, comparing with the Balance targets, and writing everything down    | A command         |
| Finding out why a Balance target is missed, choosing what to try next, and noticing nonsense | The agent         |
| Setting the Balance targets and the Permission levels, and judging whether the game is fun   | The Game designer |

- **The exam stays as it is:** the agent must change neither a Balance target nor the Combats to test with because of a result. Otherwise it could pass by changing the exam.
- **It may be impossible:** where a Balance target cannot be met with what is approved, the agent must say so and name what it would need, and must not force it.

## The command of a Balance pass

`npm run balance:pass` in the [Implementation repo](implementation-placement.md#glossary) holds a Balance pass together. It is told once what the Game designer has approved. From then on it plays every run itself, refuses whatever goes further, and keeps all of it under one name, e.g. `b-k3f9`. In a Balance pass the agent must play everything by this command, because whatever is played beside it is neither checked nor written down.

| Step | What it does |
| --- | --- |
| `begin` | Reads the approved Balancing request from a file |
| `trial` | Finds out how much it helps to play side by side |
| `measure` | Plays the named Balance tiers with the game as it is, and lays every Balance target beside what came out |
| `try` | Sends a Variant through [the three gates](#three-gates-for-a-variant), for the Balance target that it is to bring closer |
| `learn` | Has the Odds model learn with a Variant that changes what happens in a fight |
| `confirm` | Plays a Variant that was kept once more, with other seeds |
| `wait` | Says that the Game designer is waited for from now on |
| `end` | Ends the Balance pass, and the approval with it |

Without a step it prints how far the Balance pass is and where the time went. Before each run the agent must say what it expects of the result, and the command does not begin without that.

It refuses the following before anything is played, and says why:

- **A Variant that was not approved:** it changes a value of a [Balance category](balancing.md#balance-categories) that is not at level 2 or 3, or one that belongs to none of them, or it has a [Cheat](../../design/foundation/variants.md#glossary).
- **More than was approved:** more Variants, more runs of a kind, or more time.
- **Another exam:** a Balance target or a Combat to test with is no longer the one with which the Balance pass began.
- **One more try when nothing helps any more:** the last three Variants were not kept.

The command changes nothing in the game. What is decided at the end goes into it like every other change.
