# Campaign Estimator

| Metadata | Value |
| --- | --- |
| Spec ID | ESTIM |
| Family | UI |
| Audience | Game designer, UI designer, Implementer |
| Owns | Which questions the Campaign estimator answers, why it works with averages, what it assumes of the Player, how far it can be trusted, and where it is seen. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether a Campaign can be won, and by when, depends on how the Agency grows: how many Agents it has, how good they are, and what they can buy. Many values act on that together. E.g., with a cheaper Upgrade more Agents go on a Mission, a larger team wins better Missions, and their money pays for the next Upgrade. Nobody sees this in a list of values, and playing enough Campaigns to see it takes minutes to hours.

The Campaign estimator works it out in an instant. It goes through one Campaign Turn by Turn, in which everything happens as it does on average. So the Game designer changes a value and sees at once how the whole Campaign moves with it.

It is an estimate and no result. It shows early that something is far off, and spares the Campaigns that would have shown the same. How a Campaign really goes, only a Campaign that is played can tell.

# Glossary

| Term | Definition |
| --- | --- |
| Campaign estimator | The calculation that tells how a [Campaign](../foundation/core-concepts.md#campaign-and-session) goes on average, [Turn](../foundation/engine-contract.md#player-actions-and-turns) after Turn, from the values of the game and from what is assumed of the Player. |

# What it answers

For each Turn it tells what the [Agency](../mechanics/domain-model.md#agency-and-agents) has on average, and what that is good for:

- **The Agency:** how many [Serving](../mechanics/agents-spec.md#agent-statuses) Agents there are and which [Average level](../mechanics/attributes.md#glossary) they have, what those who go on a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) carry, how many of them can go, and how much money a Turn brings.
- **Whether they are strong enough:** the [Combat rating](../mechanics/combat.md#condition-and-strength-in-a-fight) of such a team, beside that of the Enemies at the [Response Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the same Turn.
- **How it ends:** by which Turn each kind of [Initiative Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won for the first time, by which Turn the Campaign is won, and whether [Panic](../mechanics/domain-model.md#campaign-standing) loses it before.

# Why it works with averages

Chance makes every Campaign different, e.g. by who is Killed. Hundreds of Campaigns would have to be drawn by chance before their middle shows, and they would still differ a little each time. In the Campaign estimator there happens in each Turn what happens on average, even where that is only a part of a Mission or of an [Agent](../mechanics/domain-model.md#agency-and-agents). So the same values always give the same answer, and even the effect of a small change shows.

This has a price: it knows only the average Agent. A Player sends their best Agents, who stand well above the average. So a real team is rather stronger than the estimated one.

Whatever the rules of a Campaign decide is asked of those rules, e.g. what an Agent on Contracting earns. The Campaign estimator has no rules of its own for it, which could stay behind when the game changes.

# What it assumes of the Player

The values do not tell how a Player plays. So that is assumed, and the Game designer can change each assumption. At first the Player is assumed to do what the Basic Autopilot AI does in its own Campaigns, so that the estimate can be laid beside them:

- **How many of their Missions they win:** every estimate comes three times, for the Player as assumed, for one who wins more, and for one who wins fewer. Where these lie far apart, the Combats decide the Campaign, and no price will.
- **How many Agents they send:** a part of all of them, because the others work, train, or recover. Little matters as much. The more go, the stronger the Enemies whom they can defeat, and the fewer Response Mission sites Expire.
- **On which Missions they go:** only on those for which their Combat rating is high enough. Every other Response Mission site Expires. So a weak Agency loses by Panic, as it does in a Campaign, and not by sending Agents where they cannot win. How high is enough is assumed lower than for a real team, because in a Campaign the best Agents go and not the average ones.
- **How often they go on an Initiative Mission:** this matters much as well, because these Missions bring the most money. The Player wins one kind of them after the other for each [Faction](../mechanics/domain-model.md#factions), as a Victory demands. While they are too weak for the next kind, they go on the strongest one before it again.
- **How they share out their Agents and their money:** in the same way in every Turn, e.g. a tenth of the Agents in Training, and as many of one Upgrade as of another. A clever Player does better, because they buy what they lack the most.

# How far it can be trusted

The Campaign estimator is right about directions, and only rough about numbers:

- **A comparison is better than a number:** two estimates that assume the same differ only by the values. So how much sooner something happens after a change is more certain than the Turn in which it happens.
- **The first 100 Turns are better than later ones:** there it comes close to what the Basic Autopilot AI has in its Campaigns. Every mistake grows from Turn to Turn, because what is won today pays for tomorrow.
- **It knows nothing of the Combats:** how many Missions are Won is assumed, so a better Weapon wins no more of them. It shows only in the Combat rating, and so in where the Player dares to go.

When real Campaigns lie far from the estimate, the assumptions are corrected first, e.g. how many Agents a Lost Mission costs. The Campaign estimator itself stays as simple as it is. Whatever it cannot tell, a Campaign that is played tells better.

# Where it is seen

The Game designer sees the estimate where they review and change the values of the game. What is assumed, and the values that matter the most, stand there beside lines that move as soon as something is changed. While a [Variant](../foundation/variants.md#glossary) is tried, the lines of the game as it is stay beside them, because the difference is what counts.

A command prints the same as a table, so that whoever balances the game from a terminal can ask the same questions.
