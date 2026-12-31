# Campaign Estimator

| Metadata | Value |
| --- | --- |
| Spec ID | ESTIM |
| Family | UI |
| Audience | Game designer, UI designer, Implementer |
| Owns | Which questions the Campaign estimator answers, why it works with averages, how each average is obtained, by which formulas it goes from Turn to Turn, how far it can be trusted, and where it is seen. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether a Campaign can be won, and by when, depends on how the Agency grows: how many Agents it has, how good they are, and what they can buy. Many values act on that together. E.g., with a cheaper Upgrade more Agents go on a Mission, a larger team wins better Missions, and their money pays for the next Upgrade. Nobody sees this in a list of values, and playing enough Campaigns to see it takes minutes to hours.

The Campaign estimator works it out in an instant. It goes through one Campaign Turn by Turn, in which everything happens as it does on average. So the Game designer changes a value and sees at once how the whole Campaign moves with it.

It is an estimate and no result. It shows early that something is far off, and spares the Campaigns that would have shown the same. How a Campaign really goes, only a Campaign that is played can tell.

# Glossary

| Term | Definition |
| --- | --- |
| Campaign estimator | The calculation that tells how a [Campaign](../foundation/core-concepts.md#campaign-and-session) goes on average, [Turn](../foundation/engine-contract.md#player-actions-and-turns) after Turn, from the values of the game and from [what a Player does on average](#how-the-averages-are-obtained). |

# What it answers

For each Turn it tells what the [Agency](../mechanics/domain-model.md#agency-and-agents) has on average, and what that is good for:

- **The Agency:** how many [Serving](../mechanics/agents-spec.md#agent-statuses) Agents there are and which [Average level](../mechanics/attributes.md#glossary) they have, what those who go on a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) carry, how many of them can go, and how much money a Turn brings.
- **Whether they are strong enough:** the [Combat rating](../mechanics/combat.md#condition-and-strength-in-a-fight) of such a team, beside that of the [Enemies](../mechanics/domain-model.md#combatants) at the [Response Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the same Turn.
- **How it ends:** by which Turn each kind of [Initiative Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won for the first time, by which Turn the Campaign is won, and whether [Panic](../mechanics/domain-model.md#campaign-standing) loses it before.

# Why it works with averages

Chance makes every Campaign different, e.g. by who is Killed. Hundreds of Campaigns would have to be drawn by chance before their middle shows, and they would still differ a little each time. In the Campaign estimator there happens in each Turn what happens on average, even where that is only a part of a Mission or of an [Agent](../mechanics/domain-model.md#agency-and-agents). So the same values always give the same answer, and even the effect of a small change shows.

This has a price: it knows only the average Agent. A Player sends their best Agents, who stand well above the average. So a real team is rather stronger than the estimated one.

# How the averages are obtained

An average is obtained in one of two ways. What the game does by itself is worked out from its values. What a Player does with it cannot be worked out, so it was counted in Campaigns that were played. The Game designer can also replace any of the counted averages by an assumption:

| What is averaged | How the average is obtained | When it changes |
| --- | --- | --- |
| [What the rules decide](#what-the-rules-decide), e.g. [the money of a Turn](#step-5-count-what-it-brings--money) | Worked out by the [formulas of the game](../../../derived/formulas.md). The [formulas of each step](#how-a-turn-is-worked-out) put them together. Nothing is played for it. | At once with every value of the game, also with that of a [Variant](../foundation/variants.md#glossary) |
| [What the Player does, and how they fare](#what-the-player-does-and-how-they-fare), e.g. how many of their Missions they win | Counted in [12 whole Campaigns](#what-the-player-does-and-how-they-fare) that the Basic Autopilot AI played with [Tactical combats](../mechanics/tactical-combat.md#combat-map), averaged over all of them, and rounded. The [table of these averages](#what-the-player-does-and-how-they-fare) says from which numbers each was counted, and which ones were adjusted by hand. | Only when an agent counts it anew and writes it into the Campaign estimator, so not with a value |
| What the Game designer sets in place of a counted average | Not at all: it is an assumption then, and the estimate names it as one | When they set it |

Nothing else goes into them. In particular they come neither from the [Odds model](../mechanics/odds-of-a-mission.md#glossary) nor from Campaigns with [Assumed odds](../foundation/variants.md#glossary).

## What the rules decide

Whatever the rules of a Campaign decide is worked out by the [formulas of the game](../../../derived/formulas.md), e.g. [what an Agent on Contracting earns](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn). The Campaign estimator runs the same code as a Campaign for them, and has no copy of its own that could stay behind when the game changes. Where the game leaves something to chance, its average is worked out as well:

- **A range:** its middle counts, e.g. for the [progress that a Lead needs](#step-3-find-the-mission-sites--progress-that-a-lead-needs).
- **A chance:** it counts as a part. E.g., where a Turn of Training [succeeds in 60 of 100 cases](../../../derived/formulas.md#training--chance-to-gain-them), each Agent in Training gains 0.6 of what a success brings.
- **The [Spoils of war](../mechanics/equipment.md#glossary):** a Won Mission brings [what its Enemies carried](../mechanics/equipment.md#spoils-of-war). Each of their Weapons counts with half of the [most rounds that it can bring](../../../derived/formulas.md#equipment-and-storage--spoils-of-war). Of their [Explosives](../mechanics/tactical-combat.md#blasts) counts the part that Enemies leave unused on average, which is a value of the [Aftermath model](../mechanics/odds-of-a-mission.md#glossary).
- **When the Factions act:** each kind of [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) appears in each Turn as [the part of one that is due on average](#step-3-find-the-mission-sites--response-mission-sites-of-one-kind), e.g. 0.3 of a Response Mission site.

## What the Player does, and how they fare

These averages were counted on 2026-12-29 in [`mrpm`](../../implementation/autopilot-studies/balance-pass-2026-12-29.md#what-was-played), i.e. 12 Campaigns of 100 Turns, in which the Basic Autopilot AI fought 262 Tactical combats. In the Implementation, `npm run autopilot:read -- mrpm` tells what these Campaigns came to, and `npm run autopilot:read -- mrpm-1 --json` gives everything that is kept of the first one, so that each number can be counted again. The Campaign estimator knows only average Agents, and a Player sends their best ones. So two averages could not be taken over as they were counted. They were adjusted until the estimate came out like these Campaigns:

| Average | What the estimator uses | How it was obtained | What it does |
| --- | --- | --- | --- |
| Missions Won, of those on which a team goes | 90% | Counted: 232 Won ÷ 262 on which a team went = 88.5% | Every estimate comes three times: with this share, with 10 more of 100 Missions Won, and with 10 fewer. Where these lie far apart, the Combats decide the Campaign, and no price will. |
| Agents [Killed](../mechanics/agents-spec.md#agent-statuses), of those who go on a Mission that is Won | 6% | Counted: 100 Killed ÷ 1,510 who went = 6.6% | It lowers the number of Agents, and with it the Average level, which grows only in those who live. |
| Agents Killed, of those who go on a Mission that is Lost | 40% | Counted: 92 Killed ÷ 214 who went = 43% | The same, and their equipment is lost with them. |
| Agents who go on each Mission, of all Agents | 25% | Counted: 6.6 Agents went on a Mission on average, about 19% of all. It was adjusted until the estimate fitted. | Little matters as much. The more go, the stronger the Enemies whom they can defeat, and the fewer Response Mission sites Expire. The others work, train, or recover. |
| The Combat rating from which a team goes, in percent of that of the Enemies | 100% | Adjusted. A real team needs about 120%, but its Agents are about a quarter better than the average ones. | Every Response Mission site for which they are too weak Expires. So a weak Agency loses by Panic, as it does in a Campaign, and not by sending Agents where they cannot win. |
| Turns from one Initiative Mission to the next, at least | 10 | An earlier guess of the agent that nobody has counted. It was kept, because the estimate fits with it. | These Missions bring the most money. The Player wins one kind of them after the other for each [Faction](../mechanics/domain-model.md#factions), as a Victory demands. While they are too weak for the next kind, they go on the strongest one before it again. |
| Agents on [Contracting](../mechanics/agents-spec.md#assignments), of all Agents | 40% | Counted: 35% over all 100 Turns, and 36% over the last 25. It was set a little higher, because the [Contracting cap](../mechanics/economy-and-upgrades.md#glossary) limits them in the estimate as well. | It brings money in every Turn. |
| Agents in [Training](../mechanics/agents-spec.md#assignments), of all Agents | 10% | Counted: 12% over all 100 Turns, and 11% over the last 25 | It raises the Average level. |
| Agents who investigate | 2 | Counted: 2.1 on average over all 100 Turns | They find the [Initiative Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). |
| Money for new Agents, of all that is left after the upkeep | 20% | Counted: 2,838 money for hiring ÷ 13,826 spent in a Campaign = 21% | It sets how fast the Agency grows. |
| Money for equipment, of all that is left after the upkeep | 5% | Counted: 863 money for [Items](../mechanics/equipment.md#glossary) and rounds ÷ 13,826 spent in a Campaign = 6% | It makes a team stronger. The rest of the money buys [Upgrades](../mechanics/domain-model.md#agency-and-agents), as many of one as of another. A clever Player does better, because they buy what they lack the most. |
| What becomes of the [Spoils of war](../mechanics/equipment.md#glossary) | The team takes the Explosives and every Weapon that is better than its own, until it has the best equipment that can be bought by then. The rest is sold. | An assumption of the agent, because the kept Campaigns do not say what became of them. It sells more than the Basic Autopilot AI, which keeps a few of each [Item](../mechanics/equipment.md#glossary) and whose Agents shoot the rounds: about 780 money in 100 Turns, and counted were about 280. | It makes a team stronger and brings money. Both matter little at first, because the Enemies who can be defeated by then carry cheap Weapons. |

With these averages the estimate comes close to the Campaigns in which they were counted: after Turn 100, Panic is at 42% in both, and 19.5 Missions are Won instead of 19.3. Nothing was adjusted by what came after Turn 100.

## How a Turn is worked out

The estimate begins with what a new Campaign has, and then goes through the same six steps in each Turn. What is left at the end is what the next Turn begins with. What a new Campaign has, or the Turn before has left, is only named here. Whatever the game itself works out is a link to [its formula](../../../derived/formulas.md). And the percentages are the [averages above](#what-the-player-does-and-how-they-fare), e.g. the 25% of all Agents who go on each Mission.

### Step 1: spend the money

The upkeep of a Turn is kept back. The rest is divided among new Agents, equipment, and Upgrades.

| What | Formula |
| --- | --- |
| Money to spend | = money − the [upkeep of a Turn](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn), at least 0 |
| New Agents | = the least of these three, at least 0: [20%](#what-the-player-does-and-how-they-fare) × [Money to spend](#step-1-spend-the-money--money-to-spend) ÷ [what it costs to hire one](../../../derived/formulas.md#hiring-and-upkeep--hire-cost); [Regular money](#step-1-spend-the-money--regular-money) ÷ the [upkeep of one Agent](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn); the [Agent cap](../../../derived/formulas.md#hiring-and-upkeep--agent-cap) − all Agents |
| Regular money | = [Funding](#step-5-count-what-it-brings--funding) + [Agents on Contracting](#step-1-spend-the-money--agents-on-contracting) × [the income of one of them](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn) − the upkeep of a Turn |
| Agents on Contracting | = [40%](#what-the-player-does-and-how-they-fare) × all Agents, at most the [Contracting cap](../../../derived/formulas.md#contracting--contracting-cap) |
| Exhaustion of whoever works | = the middle between the [exhaustion](../mechanics/agents-spec.md#condition-of-a-combatant) [with which they may still start](../../../derived/formulas.md#exhaustion--new-work-can-start-at-most-at) and the one [with which they have to stop](../../../derived/formulas.md#exhaustion--work-ends-at). It sets their [Work capacity](../../../derived/formulas.md#exhaustion--work-capacity-the-share-of-their-work-that-an-agent-does) in every step. |
| Money for equipment | = [5%](#what-the-player-does-and-how-they-fare) ÷ (100% − [20%](#what-the-player-does-and-how-they-fare)) × what the new Agents leave of the [Money to spend](#step-1-spend-the-money--money-to-spend), at most [What the team lacks](#step-1-spend-the-money--what-the-team-lacks) |
| What the team lacks | = [Agents who go](#step-2-see-who-can-go--agents-who-go) × the price of the best equipment that can be bought by then − [Cost of all equipment](#step-6-count-the-agents--cost-of-all-equipment), at least 0 |
| Money for Upgrades | = all the rest. Each kind is bought as often as every other, also in parts. Upgrades of a cap end once the largest team that any Mission site takes can go. When nothing is left to buy, this money goes to equipment as well. |

### Step 2: see who can go

The team is a part of all Agents. What they carry follows from what their equipment has cost, and their Combat rating from that and from their Average level.

| What | Formula |
| --- | --- |
| Agents who go | = the least of [25%](#what-the-player-does-and-how-they-fare) × all Agents, the [Transport cap](../../../derived/formulas.md#missions--transport-cap), and the [Team limit](../../../derived/formulas.md#missions--team-limit) of the Mission site |
| What each of them carries | = the Weapon, the Armor, and at most one Explosive with the highest Combat rating that [Cost of all equipment](#step-6-count-the-agents--cost-of-all-equipment) ÷ [Agents who go](#step-2-see-who-can-go--agents-who-go) can buy. Where the money lies between two such sets, a part of the team has the better one already. |
| Combat rating of the team | = [Agents who go](#step-2-see-who-can-go--agents-who-go) × the [Combat rating](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) of one of them, [Rested](../mechanics/agents-spec.md#condition-of-a-combatant) and unhurt, with the [Average level](#step-6-count-the-agents--average-level) and with [What each of them carries](#step-2-see-who-can-go--what-each-of-them-carries) |
| Whether they go | = [Combat rating of the team](#step-2-see-who-can-go--combat-rating-of-the-team) ≥ 100% × the [Combat rating of the Enemies](../../../derived/formulas.md#combat-rating--combat-rating-of-a-side) |

### Step 3: find the Mission sites

Those of the Factions appear in parts, and an Initiative Mission site is found once the investigators have made enough progress.

| What | Formula |
| --- | --- |
| Faction operations of a Turn | = 1 ÷ the middle of `operation_every_turns` of the [Faction activity level](../mechanics/factions.md#factionactivitylevel) at which a Faction is, added up over all Factions. A Faction comes to its next level after the middle of `lasts_turns`, and from the first one after that of `initial_lasts_turns`. |
| Response Mission sites of one kind | = [Faction operations of a Turn](#step-3-find-the-mission-sites--faction-operations-of-a-turn) × the weight of their [Faction operation level](../mechanics/factions.md#glossary) ÷ the sum of all weights ÷ the number of kinds of that level |
| Progress of a Turn | = the [Investigation progress](../../../derived/formulas.md#investigations--progress-each-turn) of 2 Agents with the [Average level](#step-6-count-the-agents--average-level) |
| Progress that a [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) needs | = the middle between the least and the most that its [target](../../../derived/formulas.md#investigations--target) can be |
| Initiative Mission sites of a Turn | = the progress made so far ÷ the progress that the Leads to this Mission site need, at most 1 ÷ 10. The same part of what they need is taken off the progress. |

The first progress goes to the Lead that unlocks Contracting and to those before the Leads of the Factions. The progress that the way to a Mission site needs is the average over the Factions.

### Step 4: go on the Missions

Where the Combat rating is high enough, the team goes, and the average share counts as Won. Every other Response Mission site Expires.

| What    | Formula                                                                                        |
| ------- | ---------------------------------------------------------------------------------------------- |
| Won     | = [90%](#what-the-player-does-and-how-they-fare) × the part of a Mission site to which they go |
| Lost    | = the part to which they go − [Won](#step-4-go-on-the-missions--won)                           |
| Expired | = the part to which nobody goes                                                                |

### Step 5: count what it brings

Contracting and Funding bring their money, and so do the Won Missions. Of the Spoils of war, the team takes what makes it stronger, and the rest is sold.

| What | Formula |
| --- | --- |
| Money | = money − all that was spent + [Regular money](#step-1-spend-the-money--regular-money) + [Won](#step-4-go-on-the-missions--won) × what the Mission site brings + [Spoils of war sold](#step-5-count-what-it-brings--spoils-of-war-sold). The game reckons [the same way](../../../derived/formulas.md#money-and-funding--money-after-a-turn). |
| Spoils of war sold | = [the share of the price that a sale brings](../../../derived/formulas.md#equipment-and-storage--selling) × ([Won](#step-4-go-on-the-missions--won) × the price of what the Enemies leave − [What the team takes](#step-5-count-what-it-brings--what-the-team-takes)) |
| What the team takes | = [Won](#step-4-go-on-the-missions--won) × the price of their Explosives and of every Weapon better than its own, at most [What the team lacks](#step-1-spend-the-money--what-the-team-lacks) |
| Funding | = Funding + [Won](#step-4-go-on-the-missions--won) × what a win adds − ([Lost](#step-4-go-on-the-missions--lost) + [Expired](#step-4-go-on-the-missions--expired)) × the penalty, [at least 0](../../../derived/formulas.md#money-and-funding--funding-after-a-turn) |
| Panic | = Panic + ([Lost](#step-4-go-on-the-missions--lost) + [Expired](#step-4-go-on-the-missions--expired)) × the penalty − [Won](#step-4-go-on-the-missions--won) × what an Initiative Mission takes away, [from 0% to 100%](../../../derived/formulas.md#panic--panic-after-a-turn) |

One thing is simpler than in the game: a Lost Mission counts with the whole penalty here, and in the game only with [a part of it](../../../derived/formulas.md#missions--loss-severity).

### Step 6: count the Agents

Those who are Killed are taken off. What the others learn by Missions and Training is spread evenly over all Agents.

| What | Formula |
| --- | --- |
| Killed | = [6%](#what-the-player-does-and-how-they-fare) × those who went on the [Won](#step-4-go-on-the-missions--won) part + [40%](#what-the-player-does-and-how-they-fare) × those who went on the [Lost](#step-4-go-on-the-missions--lost) part |
| Agents in Training | = [10%](#what-the-player-does-and-how-they-fare) × all Agents, at most the [Training cap](../../../derived/formulas.md#training--training-cap) |
| [Attribute points](../mechanics/attributes.md#glossary) that an Agent gains | = ([Agents in Training](#step-6-count-the-agents--agents-in-training) × [what a Turn brings](../../../derived/formulas.md#training--attribute-points-gained-each-turn) × [the chance to gain it](../../../derived/formulas.md#training--chance-to-gain-them) + those who live through a Mission × [what it brings](../../../derived/formulas.md#growth--each-mission-survived)) ÷ all Agents |
| Average level | = the [Attribute level](../../../derived/formulas.md#growth--attribute-level) that comes of all points gained so far. [New Agents](#step-1-spend-the-money--new-agents) bring none, so they lower it. |
| All Agents | = all Agents + [New Agents](#step-1-spend-the-money--new-agents) − [Killed](#step-6-count-the-agents--killed). When the money is below 0, those whom it cannot pay leave: the debt ÷ the [upkeep of one Agent](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn). |
| Cost of all equipment | = what it was + [Money for equipment](#step-1-spend-the-money--money-for-equipment) + [What the team takes](#step-5-count-what-it-brings--what-the-team-takes) − [Killed](#step-6-count-the-agents--killed) on the [Lost](#step-4-go-on-the-missions--lost) part × Cost of all equipment ÷ [Agents who go](#step-2-see-who-can-go--agents-who-go) |

### When the Campaign ends

It is won in the Turn in which the last kind of Initiative Mission has been Won against every Faction and the progress is made that the Leads after it need. It is lost in the Turn in which Panic comes to [its limit](../../../derived/formulas.md#panic--defeat-at).

### An example

E.g., the Agency has 40 Agents, and 0.3 of a Response Mission site appears, for which they are strong enough:

- **Who goes:** a team is 25% of 40, i.e. 10 Agents. To 0.3 of a Mission site go 0.3 × 10 = 3 Agents.
- **Won and Lost:** 0.3 × 90% = 0.27 of a Mission is Won, and 0.03 is Lost.
- **Spoils of war:** to buy the Weapons and the rounds of these Enemies would cost 80 money. The Won part brings 0.27 × 80 = 21.6 of that. None of the Weapons is better than those of the team, so all are sold for half of what they cost, i.e. for 10.8 money.
- **Killed:** 2.7 Agents went on the Won part, of whom 6% are Killed, and 0.3 on the Lost part, of whom 40% are Killed. That is 0.16 + 0.12 = 0.28 Agents in this Turn, or about one in every four Turns like it.

# How far it can be trusted

The Campaign estimator is right about directions, and only rough about numbers:

- **A comparison is better than a number:** two estimates that assume the same differ only by the values. So how much sooner something happens after a change is more certain than the Turn in which it happens.
- **The first 100 Turns are better than later ones:** there it comes close to what the Basic Autopilot AI has in its Campaigns. Every mistake grows from Turn to Turn, because what is won today pays for tomorrow.
- **It knows nothing of the Combats:** how many Missions are Won is set beforehand, so a better Weapon wins no more of them. It shows only in the Combat rating, and so in where the Player dares to go.
- **It knows equipment only by what it costs:** a Weapon out of the Spoils of war makes the team as much stronger as any other equipment for the same money, even when nobody can buy such a Weapon yet.

When real Campaigns lie far from the estimate, what the Player does is counted anew first, e.g. how many Agents a Lost Mission costs. The Campaign estimator itself stays as simple as it is. Whatever it cannot tell, a Campaign that is played tells better.

# Where it is seen

The Game designer sees the estimate where they review and change the values of the game. What is assumed, and the values that matter the most, stand there beside lines that move as soon as something is changed. While a [Variant](../foundation/variants.md#glossary) is tried, the lines of the game as it is stay beside them, because the difference is what counts.

A command prints the same as a table, so that whoever balances the game from a terminal can ask the same questions.
