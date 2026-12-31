# Campaign Estimator

| Metadata | Value |
| --- | --- |
| Spec ID | ESTIM |
| Family | Designer Tools |
| Audience | Game designer, Implementer |
| Owns | Which questions the Campaign estimator answers, why it works with averages, how each average is obtained, by which formulas it goes from Turn to Turn, and how far it can be trusted. |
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

The Game designer asks it while they change the values of the game, on a screen or by a command, and both run the same code. For each Turn it tells what the [Agency](../mechanics/domain-model.md#agency-and-agents) has on average, and what that is good for:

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
| Agents on [Contracting](../mechanics/agents-spec.md#assignments), of all Agents | 40% | Counted: 35% over all 100 Turns, and 36% over the last 25. It was set a little higher, because the [Contracting cap](#step-1-spend-the-money--contracting-cap) limits them in the estimate as well. | It brings money in every Turn. |
| Agents in [Training](../mechanics/agents-spec.md#assignments), of all Agents | 10% | Counted: 12% over all 100 Turns, and 11% over the last 25 | It raises the Average level. |
| Agents who investigate | 2 | Counted: 2.1 on average over all 100 Turns | They find the [Initiative Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). |
| Money for new Agents, of all that is left after the upkeep | 20% | Counted: 2,838 money for hiring ÷ 13,826 spent in a Campaign = 21% | It sets how fast the Agency grows. |
| Money for equipment, of all that is left after the upkeep | 5% | Counted: 863 money for [Items](../mechanics/equipment.md#glossary) and rounds ÷ 13,826 spent in a Campaign = 6% | It makes a team stronger. The rest of the money buys [Upgrades](../mechanics/domain-model.md#agency-and-agents), as many of one as of another. A clever Player does better, because they buy what they lack the most. |
| What becomes of the [Spoils of war](../mechanics/equipment.md#glossary) | The team takes the Explosives and every Weapon that is better than its own, until it has the best equipment that can be bought by then. The rest is sold. | An assumption of the agent, because the kept Campaigns do not say what became of them. It sells more than the Basic Autopilot AI, which keeps a few of each [Item](../mechanics/equipment.md#glossary) and whose Agents shoot the rounds: about 780 money in 100 Turns, and counted were about 280. | It makes a team stronger and brings money. Both matter little at first, because the Enemies who can be defeated by then carry cheap Weapons. |

With these averages, and with the values that the game had on that day, the estimate came close to the Campaigns in which they were counted: after Turn 100, Panic was at 42% in both, and 19.5 Missions were Won instead of 19.3. Nothing was adjusted by what came after Turn 100.

## How a Turn is worked out

The estimate begins with [what a new Campaign has](#what-it-begins-with), and then goes through the same six steps in each Turn. What is left at the end is what the next Turn begins with. The percentages are the [averages above](#what-the-player-does-and-how-they-fare), e.g. the 25% of all Agents who go on each Mission.

Whatever the game itself works out is a link to [its formula](../../../derived/formulas.md). Many of these formulas need something that changes during a Campaign, e.g. how often an Upgrade was bought, or which Missions were Won. In the estimate nothing happens as a whole, so each of these has a row of its own here, which says how the estimate comes by it. E.g., the [Contracting cap](#step-1-spend-the-money--contracting-cap) grows with parts of Won Missions.

### What it begins with

At first there is only what every new Campaign has. Nothing has been bought, Won, or found out yet:

| What | Formula |
| --- | --- |
| Money and Funding at first | The [starting money and the starting funding](../mechanics/economy-and-upgrades.md#campaign-configuration-values) of the [Game build default preset](../foundation/configuration.md#game-build-default-preset) |
| Agents at first | The `initial_roster_size` of [AgentParameters](../mechanics/agents-spec.md#agentparameters), each with the [Attribute level of an average new Agent](../../../derived/formulas.md#attributes--a-new-agent) |
| Panic at first | [0%](../../../derived/formulas.md#panic--at-the-start) |
| All else at first | = 0. That is so for [Upgrades bought so far](#step-1-spend-the-money--upgrades-bought-so-far), [Initiative Missions Won so far](#step-4-go-on-the-missions--initiative-missions-won-so-far), [Progress made so far](#step-3-find-the-mission-sites--progress-made-so-far), [Cost of all equipment](#step-6-count-the-agents--cost-of-all-equipment), and [Missions survived by an Agent](#step-6-count-the-agents--missions-survived-by-an-agent) |

### Step 1: spend the money

The upkeep of a Turn is kept back. The rest is divided among new Agents, equipment, and Upgrades. How many Agents can be on Contracting is worked out here too, because their income decides how many new ones can be kept.

| What | Formula |
| --- | --- |
| Money to spend | = the [money](#step-5-count-what-it-brings--money) that the Turn before has left − the [upkeep of a Turn](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn), at least 0 |
| New Agents | = the least of these three, at least 0: [20%](#what-the-player-does-and-how-they-fare) × [Money to spend](#step-1-spend-the-money--money-to-spend) ÷ [what it costs to hire one](../../../derived/formulas.md#hiring-and-upkeep--hire-cost); [Regular money](#step-1-spend-the-money--regular-money) ÷ the [upkeep of one Agent](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn); the [Agent cap](#step-1-spend-the-money--agent-cap-transport-cap-and-training-cap) − all Agents |
| Regular money | = the [Funding](#step-5-count-what-it-brings--funding) that the Turn before has left + [Agents on Contracting](#step-1-spend-the-money--agents-on-contracting) × [the income of one of them](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn) − the upkeep of a Turn. Each of them has the [Average level](#step-6-count-the-agents--average-level) and the [Exhaustion of whoever works](#step-1-spend-the-money--exhaustion-of-whoever-works). It is worked out twice: first without the [New Agents](#step-1-spend-the-money--new-agents), to see how many of them can be kept, and then with them, for the [Money](#step-5-count-what-it-brings--money) of the Turn. |
| Agents on Contracting | = [40%](#what-the-player-does-and-how-they-fare) × all Agents, at most the [Contracting cap](#step-1-spend-the-money--contracting-cap) |
| [Contracting cap](../mechanics/economy-and-upgrades.md#glossary) | = 0 until the investigators have made [enough progress for the Lead](#step-3-find-the-mission-sites--progress-that-a-lead-needs) that unlocks Contracting. After that = [what the game gives at first](../../../derived/formulas.md#contracting--contracting-cap) + a rise for each kind of [Initiative Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). How much a kind adds follows from how many [Missions of it are Won so far](#step-4-go-on-the-missions--initiative-missions-won-so-far), by the [rises of the game](../../../derived/formulas.md#contracting--raising-the-contracting-cap): the first Won Mission brings the rise for the first Faction, the second one that for the second Faction, and so on. A part of a Won Mission brings the same part of its rise. The [example](#an-example) works one out. |
| Exhaustion of whoever works | = the middle between the [exhaustion](../mechanics/agents-spec.md#condition-of-a-combatant) [with which they may still start](../../../derived/formulas.md#exhaustion--new-work-can-start-at-most-at) and the one [with which they have to stop](../../../derived/formulas.md#exhaustion--work-ends-at). It sets their [Work capacity](../../../derived/formulas.md#exhaustion--work-capacity-the-share-of-their-work-that-an-agent-does) in every step. |
| Money for equipment | = [5%](#what-the-player-does-and-how-they-fare) ÷ (100% − [20%](#what-the-player-does-and-how-they-fare)) × what the [New Agents](#step-1-spend-the-money--new-agents) leave of the [Money to spend](#step-1-spend-the-money--money-to-spend), at most [What the team lacks](#step-1-spend-the-money--what-the-team-lacks). Once no Upgrade is left to buy, it is all that they leave, up to the same limit. |
| What the team lacks | = [Agents who go](#step-2-see-who-can-go--agents-who-go) × the price of the [Best equipment that can be bought by then](#step-1-spend-the-money--best-equipment-that-can-be-bought-by-then) − [Cost of all equipment](#step-6-count-the-agents--cost-of-all-equipment), at least 0. The team is that for the Mission site with the highest [Team limit](../../../derived/formulas.md#missions--team-limit). |
| Best equipment that can be bought by then | = the Weapon, the Armor, and at most one Explosive with which an average new Agent has the highest [Combat rating](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant), out of all that is [Unlocked](../mechanics/equipment.md#unlocked-items) by then. At first that is what can be bought without any Won Mission. As soon as the [Initiative Missions Won so far](#step-4-go-on-the-missions--initiative-missions-won-so-far) of one kind come to a whole one, it is also whatever the [Leads](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) up to the [Initiative operation level](../mechanics/leads-and-progression.md#initiative-operation-level) of that kind unlock. |
| Money for Upgrades | = all the rest, at most what the Upgrades cost that can still be bought. Whatever is left even then stays for the next Turn. |
| Upgrades bought so far | = as many as in the Turns before + [Money for Upgrades](#step-1-spend-the-money--money-for-upgrades) ÷ what one of each kind costs together. So each kind is bought as often as every other, also in parts, e.g. 1.4 times each. A kind is left out from the time that the Agency has as many of it as it [can have](../mechanics/economy-and-upgrades.md#upgrade). One that raises a cap is left out as soon as the [Transport cap](../mechanics/domain-model.md#agency-and-agents) lets the largest team go that any Mission site takes. |
| [Agent cap](../mechanics/domain-model.md#agency-and-agents), Transport cap, and [Training cap](../mechanics/economy-and-upgrades.md#glossary) | = what the game gives for the [Agent cap](../../../derived/formulas.md#hiring-and-upkeep--agent-cap), the [Transport cap](../../../derived/formulas.md#missions--transport-cap), and the [Training cap](../../../derived/formulas.md#training--training-cap) with as many purchases as there are [Upgrades bought so far](#step-1-spend-the-money--upgrades-bought-so-far), also in parts. [New Agents](#step-1-spend-the-money--new-agents) and [What the team lacks](#step-1-spend-the-money--what-the-team-lacks) are worked out before the Upgrades of the Turn are bought, and everything in the later steps after it. |

### Step 2: see who can go

The team is a part of all Agents. What they carry follows from what their equipment has cost, and their Combat rating from that and from their Average level.

| What | Formula |
| --- | --- |
| Agents who go | = the least of [25%](#what-the-player-does-and-how-they-fare) × all Agents, the [Transport cap](#step-1-spend-the-money--agent-cap-transport-cap-and-training-cap), and the [Team limit](../../../derived/formulas.md#missions--team-limit) of the Mission site |
| What each of them carries | = the Weapon, the Armor, and at most one Explosive with the highest Combat rating that [Cost of all equipment](#step-6-count-the-agents--cost-of-all-equipment) ÷ [Agents who go](#step-2-see-who-can-go--agents-who-go) can buy, out of what [can be bought by then](#step-1-spend-the-money--best-equipment-that-can-be-bought-by-then). The team is the same as for [What the team lacks](#step-1-spend-the-money--what-the-team-lacks). Where the money lies between two such sets, a part of the team has the better one already. For no money at all, they have what the [first Agents of a Campaign](../mechanics/equipment.md#equipment-of-new-and-departing-agents) come with. |
| Combat rating of the team | = [Agents who go](#step-2-see-who-can-go--agents-who-go) × the [Combat rating](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) of one of them, [Rested](../mechanics/agents-spec.md#condition-of-a-combatant) and unhurt, with the [Average level](#step-6-count-the-agents--average-level) and with [What each of them carries](#step-2-see-who-can-go--what-each-of-them-carries) |
| Whether they go | = [Combat rating of the team](#step-2-see-who-can-go--combat-rating-of-the-team) ≥ [100%](#what-the-player-does-and-how-they-fare) × the [Combat rating of the Enemies](../../../derived/formulas.md#combat-rating--combat-rating-of-a-side) of the Mission site |

### Step 3: find the Mission sites

Response Mission sites appear in parts, as often as the Factions act on average. An Initiative Mission site is found once the investigators have made enough progress, and it counts in parts too.

| What | Formula |
| --- | --- |
| Faction operations of a Turn | = for each Faction, 1 ÷ the middle of `operation_every_turns` of the [Faction activity level](../mechanics/factions.md#factionactivitylevel) at which it is. It comes to its next level after the middle of `lasts_turns`, and from the first one after that of `initial_lasts_turns`. |
| Response Mission sites of one kind | = for each Faction, its [Faction operations of a Turn](#step-3-find-the-mission-sites--faction-operations-of-a-turn) × the weight of the [Faction operation level](../mechanics/factions.md#glossary) of this kind ÷ the sum of all weights ÷ the number of kinds of that level; then added up over all Factions. The weights are the `operation_level_weights` of the [Faction activity level](../mechanics/factions.md#glossary) at which the Faction is. |
| Progress of a Turn | = the [Investigation progress](../../../derived/formulas.md#investigations--progress-each-turn) of [2](#what-the-player-does-and-how-they-fare) Agents with the [Average level](#step-6-count-the-agents--average-level) and the [Exhaustion of whoever works](#step-1-spend-the-money--exhaustion-of-whoever-works). While the Agency has fewer than 2 whole Agents, it is that of the whole ones. |
| Progress that a [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) needs | = the middle between the least and the most that its [target](../../../derived/formulas.md#investigations--target) can be |
| Progress made so far | = what the Turn before has left of it + [Progress of a Turn](#step-3-find-the-mission-sites--progress-of-a-turn). In a new Campaign it goes first to the Lead that unlocks Contracting, then to the Leads for which those of the Factions wait, and only after that to the Initiative Mission sites. |
| Progress that an Initiative Mission site needs | = what [all Leads of a Faction need](#step-3-find-the-mission-sites--progress-that-a-lead-needs) that come after the Mission site before it and lead to this one, on average over the Factions |
| Initiative Mission on which they go | = the furthest kind for which they are [strong enough](#step-2-see-who-can-go--whether-they-go), up to the next one. The kinds follow each other by their [Initiative operation level](../mechanics/leads-and-progression.md#initiative-operation-level), and the next one is the first of which fewer [are Won so far](#step-4-go-on-the-missions--initiative-missions-won-so-far) than there are Factions. While they are too weak for all of them, they go on none, and the progress adds up. |
| Initiative Mission sites of a Turn | = [Progress made so far](#step-3-find-the-mission-sites--progress-made-so-far) ÷ [Progress that an Initiative Mission site needs](#step-3-find-the-mission-sites--progress-that-an-initiative-mission-site-needs), at most 1 ÷ [10](#what-the-player-does-and-how-they-fare), for the [kind on which they go](#step-3-find-the-mission-sites--initiative-mission-on-which-they-go). The same part of what it needs is taken off the progress. Progress beyond what one such Mission site needs is lost. |

### Step 4: go on the Missions

Where the Combat rating is high enough, the team goes, and the average share counts as Won. Every other Response Mission site Expires.

| What | Formula |
| --- | --- |
| Won | = [90%](#what-the-player-does-and-how-they-fare) × the part of a Mission site to which they go |
| Lost | = the part to which they go − [Won](#step-4-go-on-the-missions--won) |
| Expired | = the part to which nobody goes |
| Initiative Missions Won so far | = for each kind of Initiative Mission site, all that was [Won](#step-4-go-on-the-missions--won) of it up to now, e.g. 1.5 Missions. Step 1 of the next Turn is the first that counts it. As soon as one kind comes to as many as there are Factions, the next kind begins, and with it the progress begins at 0 again. |

### Step 5: count what it brings

Contracting and Funding bring their money, and so do the Won Missions. Of the Spoils of war, the team takes what makes it stronger, and the rest is sold.

| What | Formula |
| --- | --- |
| Money | = money − all that was spent + [Regular money](#step-1-spend-the-money--regular-money) + [Won](#step-4-go-on-the-missions--won) × [the money that a Won Mission brings](#step-5-count-what-it-brings--what-a-won-mission-brings) + [Spoils of war sold](#step-5-count-what-it-brings--spoils-of-war-sold). The game reckons [the same way](../../../derived/formulas.md#money-and-funding--money-after-a-turn). |
| What a Won Mission brings | For a Response Mission site, the `on_win` of its [FactionOperationLevel](../mechanics/factions.md#factionoperationlevel). For an Initiative Mission site, its [own `on_win`](../mechanics/missions.md#missionsitearchetype), which can also lower Panic. |
| Penalty | For a Response Mission site, the `on_ignored_or_lost` of its [FactionOperationLevel](../mechanics/factions.md#factionoperationlevel). An Initiative Mission site [has none](../mechanics/missions.md#consequences). |
| Spoils of war sold | = [the share of the price that a sale brings](../../../derived/formulas.md#equipment-and-storage--selling) × ([Won](#step-4-go-on-the-missions--won) × the price of [what the Enemies leave](#what-the-rules-decide) − [What the team takes](#step-5-count-what-it-brings--what-the-team-takes)) |
| What the team takes | = [Won](#step-4-go-on-the-missions--won) × the price of the Explosives that the Enemies leave, and of each of their Weapons with which an average new Agent has a higher Combat rating than with [what most of the team carry](#step-2-see-who-can-go--what-each-of-them-carries). It is at most [What the team lacks](#step-1-spend-the-money--what-the-team-lacks) after the purchases of this Turn. |
| Funding | = Funding + [Won](#step-4-go-on-the-missions--won) × [what a Won Mission brings](#step-5-count-what-it-brings--what-a-won-mission-brings) − ([Lost](#step-4-go-on-the-missions--lost) + [Expired](#step-4-go-on-the-missions--expired)) × [the penalty](#step-5-count-what-it-brings--penalty), [at least 0](../../../derived/formulas.md#money-and-funding--funding-after-a-turn) |
| Panic | = Panic + ([Lost](#step-4-go-on-the-missions--lost) + [Expired](#step-4-go-on-the-missions--expired)) × [the penalty](#step-5-count-what-it-brings--penalty) − [Won](#step-4-go-on-the-missions--won) × [what a Won Initiative Mission takes away](#step-5-count-what-it-brings--what-a-won-mission-brings), [from 0% to 100%](../../../derived/formulas.md#panic--panic-after-a-turn) |

### Step 6: count the Agents

Those who are Killed are taken off. What the others learn by Missions and Training is spread evenly over all Agents.

| What | Formula |
| --- | --- |
| Killed | = [6%](#what-the-player-does-and-how-they-fare) × those who went on the [Won](#step-4-go-on-the-missions--won) part + [40%](#what-the-player-does-and-how-they-fare) × those who went on the [Lost](#step-4-go-on-the-missions--lost) part |
| Agents in Training | = [10%](#what-the-player-does-and-how-they-fare) × all Agents, at most the [Training cap](#step-1-spend-the-money--agent-cap-transport-cap-and-training-cap) |
| [Attribute points](../mechanics/attributes.md#glossary) that an Agent gains | = ([Agents in Training](#step-6-count-the-agents--agents-in-training) × [what a Turn brings](../../../derived/formulas.md#training--attribute-points-gained-each-turn) with the [Upgrades bought so far](#step-1-spend-the-money--upgrades-bought-so-far) × [the chance to gain it](../../../derived/formulas.md#training--chance-to-gain-them) with the [Exhaustion of whoever works](#step-1-spend-the-money--exhaustion-of-whoever-works) + those who live through a Mission × [what a Mission brings](../../../derived/formulas.md#growth--each-mission-survived) to somebody who has survived as many as [an Agent has on average](#step-6-count-the-agents--missions-survived-by-an-agent)) ÷ all Agents |
| Missions survived by an Agent | = as many as the Turn before has left + those who live through a Mission ÷ all Agents. [New Agents](#step-1-spend-the-money--new-agents) have survived none, so they lower it. It is an average, so it often lies between two whole numbers, and then what the next Mission brings lies as far between the two that belong to them. |
| Average level | = the [Attribute level](../../../derived/formulas.md#growth--attribute-level) that comes of all points gained so far. [New Agents](#step-1-spend-the-money--new-agents) bring none, so they lower it. A Turn is worked out with the level that the Turn before has left, so whatever changes it counts from the next Turn on. |
| All Agents | = all Agents + [New Agents](#step-1-spend-the-money--new-agents) − [Killed](#step-6-count-the-agents--killed). When the money is below 0, those whom it cannot pay leave: the debt ÷ the [upkeep of one Agent](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn). |
| Cost of all equipment | = what it was + [Money for equipment](#step-1-spend-the-money--money-for-equipment) + [What the team takes](#step-5-count-what-it-brings--what-the-team-takes) − [Killed](#step-6-count-the-agents--killed) on the [Lost](#step-4-go-on-the-missions--lost) part × Cost of all equipment ÷ [Agents who go](#step-2-see-who-can-go--agents-who-go) |

### When the Campaign ends

It is won once the last kind of Initiative Mission has been [Won as often as there are Factions](#step-4-go-on-the-missions--initiative-missions-won-so-far), and the investigators have then also made the [progress that the last Leads need](#step-3-find-the-mission-sites--progress-that-a-lead-needs). These are the Leads of a Faction after its last Mission site, on average over the Factions, and those that win the Campaign. It is lost in the Turn in which Panic comes to [its limit](../../../derived/formulas.md#panic--defeat-at). Where both happen in the same Turn, it is won.

### What the estimate tells

Most of what it tells of a Turn is one of the rows above. The Average level is the one with which the Turn was worked out, and all else is as at the end of the Turn. The rest is put together from these rows:

| What it tells | How it is worked out |
| --- | --- |
| How many go on a Mission, and their Combat rating | [Agents who go](#step-2-see-who-can-go--agents-who-go) and the [Combat rating of the team](#step-2-see-who-can-go--combat-rating-of-the-team), for the Mission site with the highest [Team limit](../mechanics/missions.md#glossary) |
| What most of them carry | Of the two sets between which the money lies for [What each of them carries](#step-2-see-who-can-go--what-each-of-them-carries), the one that at least half of the team have |
| Combat rating of the Enemies | Three numbers: the Combat rating that the Enemies of 50%, of 70%, and of 90% of the [Response Mission sites](#step-3-find-the-mission-sites--response-mission-sites-of-one-kind) of this Turn do not exceed |
| Strong enough | The part of these Response Mission sites for which the Agents are [strong enough](#step-2-see-who-can-go--whether-they-go) |
| Money in a Turn | = [Regular money](#step-1-spend-the-money--regular-money) + [the money that the Won Missions bring](#step-5-count-what-it-brings--what-a-won-mission-brings) + [Spoils of war sold](#step-5-count-what-it-brings--spoils-of-war-sold) |
| By which Turn a kind of Initiative Mission is Won for the first time | The first Turn at whose end the [Missions of it that are Won so far](#step-4-go-on-the-missions--initiative-missions-won-so-far) come to a whole one |
| The Turns in brackets | The same, when [10 more of 100 Missions are Won, and 10 fewer](#what-the-player-does-and-how-they-fare) |

### What is simpler than in the game

Some rules can only be followed for a single Agent or a whole Mission, and the estimate has neither. Others are left out to keep it simple:

| In the game | In the estimate |
| --- | --- |
| A Lost Mission costs only [a part of the penalty](../../../derived/formulas.md#missions--loss-severity). | It costs the whole penalty. |
| Some Faction operations [lose the Campaign at once](../mechanics/panic-and-endings.md#defeat) when they are not stopped, and [some Turns lie between two of them](../mechanics/factions.md#operation-level-spacing). | They count only with the Panic and the Funding of their penalty, and come as often as their weight says. |
| Money below 0 [loses the Campaign](../mechanics/panic-and-endings.md#defeat). | The [Agents whom it cannot pay](#step-6-count-the-agents--all-agents) leave. |
| A Faction can be [Eliminated](../mechanics/factions.md#elimination), and then does nothing more. | Every Faction goes on until the Campaign ends. |
| A second win of one kind against the same Faction adds nothing to the Contracting cap. | Every win of a kind counts as one against another Faction, until each has had its turn. |
| The Transport cap holds for all Missions together. | It holds for each Mission alone. |
| An Agent does one thing at a time, spends Turns [in transit](../mechanics/agents-spec.md#agent-statuses), and may have to recover. | Each share is taken of all Agents, and nobody checks whether one Agent stands in two of them. |
| [Two Upgrades](../mechanics/economy-and-upgrades.md#upgrade-effects) let the Agents recover sooner. | They are paid for like the others, but change nothing. |
| Rounds [cost money](../mechanics/equipment.md#buying-items) and can run out. | They cost nothing. |
| A hired Agent comes [without a Weapon of any use](../mechanics/equipment.md#equipment-of-new-and-departing-agents). | They come with that of the first Agents of a Campaign. |

### An example

E.g., the Agency has 40 Agents, 1.5 Missions of the first kind of Initiative Mission site are Won so far, and 0.3 of a Response Mission site appears, for which the Agents are strong enough:

- **Contracting:** the [Contracting cap](#step-1-spend-the-money--contracting-cap) is 4 at first. A win at the first kind raises it by 4, and one against a second Faction by 2. So it is 4 + 1 × 4 + 0.5 × 2 = 9 now. 40% of 40 Agents would be 16, so only 9 are on Contracting.
- **Who goes:** a team is 25% of 40, i.e. 10 Agents. To 0.3 of a Mission site go 0.3 × 10 = 3 Agents.
- **Won and Lost:** 0.3 × 90% = 0.27 of a Mission is Won, and 0.03 is Lost.
- **Spoils of war:** to buy the Weapons and the rounds of these Enemies would cost 80 money. The Won part brings 0.27 × 80 = 21.6 of that. None of the Weapons is better than those of the team, so all are sold for half of what they cost, i.e. for 10.8 money.
- **Killed:** 2.7 Agents went on the Won part, of whom 6% are Killed, and 0.3 on the Lost part, of whom 40% are Killed. That is 0.16 + 0.12 = 0.28 Agents in this Turn, or about one in every four Turns like it.

# How far it can be trusted

The Campaign estimator is right about directions, and only rough about numbers:

- **A comparison is better than a number:** two estimates that assume the same differ only by the values. So how much sooner something happens after a change is more certain than the Turn in which it happens.
- **The first 100 Turns are better than later ones:** there it comes close to what the Basic Autopilot AI has in its Campaigns. Every mistake grows from Turn to Turn, because what is won today pays for tomorrow.
- **It leaves out some rules of the game:** a table lists [what is simpler than in the game](#what-is-simpler-than-in-the-game).
- **It knows nothing of the Combats:** how many Missions are Won is set beforehand, so a better Weapon wins no more of them. It shows only in the Combat rating, and so in where the Player dares to go.
- **It knows equipment only by what it costs:** a Weapon out of the Spoils of war makes the team as much stronger as any other equipment for the same money, even when nobody can buy such a Weapon yet.

When real Campaigns lie far from the estimate, what the Player does is counted anew first, e.g. how many Agents a Lost Mission costs. The Campaign estimator itself stays as simple as it is. Whatever it cannot tell, a Campaign that is played tells better.
