# Campaign Estimator

| Metadata | Value |
| --- | --- |
| Spec ID | ESTIM |
| Family | UI |
| Audience | Game designer, UI designer, Implementer |
| Owns | Which questions the Campaign estimator answers, why it works with averages, how each average is obtained, how far it can be trusted, and where it is seen. |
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
| [What the rules decide](#what-the-rules-decide), e.g. the money of a Turn | Worked out by a formula. Nothing is played for it. | At once with every value of the game, also with that of a [Variant](../foundation/variants.md#glossary) |
| [What the Player does, and how they fare](#what-the-player-does-and-how-they-fare), e.g. how many of their Missions they win | Counted in whole Campaigns that the Basic Autopilot AI played with [Tactical combats](../mechanics/tactical-combat.md#combat-map), averaged over all of them, and rounded. A few were adjusted by hand. | Only when an agent counts it anew and writes it into the Campaign estimator, so not with a value |
| What the Game designer sets in place of a counted average | Not at all: it is an assumption then, and the estimate names it as one | When they set it |

Nothing else goes into them. In particular they come neither from the [Odds model](../mechanics/odds-of-a-mission.md#glossary) nor from Campaigns with [Assumed odds](../foundation/variants.md#glossary).

## What the rules decide

Whatever the rules of a Campaign decide is asked of those rules, e.g. what an Agent on Contracting earns. The Campaign estimator has no rules of its own for it, which could stay behind when the game changes. Where the game leaves something to chance, its average is worked out as well:

- **A range:** its middle counts, e.g. for the progress that a [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) needs.
- **A chance:** it counts as a part. E.g., where a Turn of Training succeeds in 60 of 100 cases, each Agent in Training gains 0.6 of what a success brings.
- **The [Spoils of war](../mechanics/equipment.md#glossary):** a Won Mission brings [what its Enemies carried](../mechanics/equipment.md#spoils-of-war). Each of their Weapons counts with half of the most rounds that it can bring. Of their [Explosives](../mechanics/tactical-combat.md#blasts) counts the part that Enemies leave unused on average, which is a value of the [Aftermath model](../mechanics/odds-of-a-mission.md#glossary).
- **When the Factions act:** each kind of [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) appears in each Turn as the part of one that is due on average, e.g. 0.3 of a Response Mission site.

## What the Player does, and how they fare

These averages were counted on 2026-12-29 in `mrpm`, i.e. 12 Campaigns of 100 Turns, in which the Basic Autopilot AI fought 262 Tactical combats. The Campaign estimator knows only average Agents, and a Player sends their best ones. So two averages could not be taken over as they were counted. They were adjusted until the estimate came out like these Campaigns:

| Average | What the estimator uses | How it was obtained | What it does |
| --- | --- | --- | --- |
| Missions Won, of those on which a team goes | 90% | Counted: 88% | Every estimate comes three times: with this share, with 10 more of 100 Missions Won, and with 10 fewer. Where these lie far apart, the Combats decide the Campaign, and no price will. |
| Agents [Killed](../mechanics/agents-spec.md#agent-statuses), of those who go on a Mission that is Won | 6% | Counted: about 6.5% | It lowers the number of Agents, and with it the Average level, which grows only in those who live. |
| Agents Killed, of those who go on a Mission that is Lost | 40% | Counted: about 43% | The same, and their equipment is lost with them. |
| Agents who go on each Mission, of all Agents | 25% | Adjusted | Little matters as much. The more go, the stronger the Enemies whom they can defeat, and the fewer Response Mission sites Expire. The others work, train, or recover. |
| The Combat rating from which a team goes, in percent of that of the Enemies | 100% | Adjusted. A real team needs about 120%, but its Agents are about a quarter better than the average ones. | Every Response Mission site for which they are too weak Expires. So a weak Agency loses by Panic, as it does in a Campaign, and not by sending Agents where they cannot win. |
| Turns from one Initiative Mission to the next, at least | 10 | An earlier guess of the agent that nobody has counted. It was kept, because the estimate fits with it. | These Missions bring the most money. The Player wins one kind of them after the other for each [Faction](../mechanics/domain-model.md#factions), as a Victory demands. While they are too weak for the next kind, they go on the strongest one before it again. |
| Agents on [Contracting](../mechanics/agents-spec.md#assignments), of all Agents | 40% | Counted: about 36%. It was set a little higher, because the [Contracting cap](../mechanics/economy-and-upgrades.md#glossary) limits them in the estimate as well. | It brings money in every Turn. |
| Agents in [Training](../mechanics/agents-spec.md#assignments), of all Agents | 10% | Counted: about 11% | It raises the Average level. |
| Agents who investigate | 2 | Counted: about 2 | They find the [Initiative Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). |
| Money for new Agents, of all that is left after the upkeep | 20% | Counted: about 20% | It sets how fast the Agency grows. |
| Money for equipment, of all that is left after the upkeep | 5% | Counted: about 6% | It makes a team stronger. The rest of the money buys [Upgrades](../mechanics/domain-model.md#agency-and-agents), as many of one as of another. A clever Player does better, because they buy what they lack the most. |
| What becomes of the [Spoils of war](../mechanics/equipment.md#glossary) | The team takes the Explosives and every Weapon that is better than its own, until it has the best equipment that can be bought by then. The rest is sold. | An assumption of the agent, because the kept Campaigns do not say what became of them. It sells more than the Basic Autopilot AI, which keeps a few of each [Item](../mechanics/equipment.md#glossary) and whose Agents shoot the rounds: about 780 money in 100 Turns, and counted were about 280. | It makes a team stronger and brings money. Both matter little at first, because the Enemies who can be defeated by then carry cheap Weapons. |

With these averages the estimate comes close to the Campaigns in which they were counted: after Turn 100, Panic is at 42% in both, and 19.5 Missions are Won instead of 19.3. Nothing was adjusted by what came after Turn 100.

## How a Turn is worked out

The estimate begins with what a new Campaign has, and then goes through the same six steps in each Turn:

1. **Spend the money:** the upkeep of a Turn is kept back. The rest is divided among new Agents, equipment, and Upgrades.
2. **See who can go:** the team is a part of all Agents, and at most as many as the [Transport cap](../mechanics/domain-model.md#agency-and-agents) and the Mission site allow. What they carry follows from what their equipment has cost, and their Combat rating from that and from their Average level.
3. **Find the Mission sites:** those of the Factions appear in parts, and an Initiative Mission site is found once the investigators have made enough progress.
4. **Go on the Missions:** where the Combat rating is high enough, the team goes, and the average share counts as Won. Every other Response Mission site Expires.
5. **Count what it brings:** money, Funding, and Panic change by the Won, the Lost, and the Expired part of each. Contracting and Funding bring their money too. Of the Spoils of war, the team takes what makes it stronger, and the rest is sold.
6. **Count the Agents:** those who are Killed are taken off. What the others learn by Missions and Training is spread evenly over all Agents.

What is left at the end is what the next Turn begins with. E.g., the Agency has 40 Agents, and 0.3 of a Response Mission site appears, for which they are strong enough:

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
