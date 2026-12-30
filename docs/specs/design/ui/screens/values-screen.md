# Values Screen

| Metadata | Value |
| --- | --- |
| Spec ID | VALUES |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Values screen is for, why it shows the values of the game beside what follows from them, how it has a team fight at every kind of Mission site, how another formula of the Combat rating is tried on it, what a Match-up is, and how the screen tells how well the winner is foretold. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How hard the game is, and how long it takes, lies in more than a thousand numbers, e.g. prices, levels, and rewards. One of them alone says little. Whether a Weapon costs too much shows only beside what the other Weapons cost, and beside how many Missions a team wins with it. The Values screen is the screen on which the Game designer reviews these numbers. Beside them stands what follows from them, e.g. after how many Turns an Agent has earned what it cost to hire them.

A value is changed where it is read, and what follows from it changes at once. So the Game designer sees what a change does before anybody plays with it. What is changed belongs to [the Variant that is tried](main-menu.md#the-variant-that-is-tried), so the same values can then be played on every simulator.

The screen plays no Campaign and only estimates how one goes. How whole Campaigns really go with the values is seen on the [Autopilot Simulator](autopilot-simulator.md).

# Glossary

| Term | Definition |
| --- | --- |
| Values screen | The screen of the GUI on which the Game designer reviews and changes the values of the game, beside what follows from them. |
| Test team | The Agents, all alike, whom the Values screen has fight at every kind of [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), so that the Game designer sees what their equipment and their level are worth there. |
| Match-up | A team of [Agents](../../mechanics/domain-model.md#agency-and-agents) set against the [Enemies](../../mechanics/domain-model.md#combatants) of one Mission site, so that the same [Combats](../../mechanics/combat.md#combat-rounds-and-results) are fought again and again with a single thing changed, e.g. the Weapon of everybody in the team. |
| Match-up run | The Combats of many Match-ups that were fought at once by one command and are kept together under one name. |

# Opening the Values screen

The Values screen is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

# Layout

What the Game designer weighs against each other stands on one tab: what a Combat depends on, the formula of the [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight), the Agents, the money, the [Leads](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), the Factions, and a whole [Campaign](../../foundation/core-concepts.md#campaign-and-session). A further tab has every number of the rules and of the [Basic Autopilot AI](../../autopilot-ais/basic-autopilot-ai.md#glossary) under the name that it has in a [Variant](../../foundation/variants.md#groups-of-values), so that also what no other tab shows can be found and changed.

A change is easily forgotten once another tab is open. So the changed values stand beside every tab, each with the value of the game, and each can be taken back there.

# What follows from the values

The Game designer has questions, and no single value answers them. So each tab works out the answers beside its values:

- **Agents:** for how many [Turns](../../foundation/engine-contract.md#player-actions-and-turns) in a row can an [Agent](../../mechanics/domain-model.md#agency-and-agents) work before they are too tired, and how long does their [Recovery](../../mechanics/agents-spec.md#assignments) take? After how many Missions are they a level better?
- **Money:** after how many Turns has a new Agent earned what it cost to hire them? How many Agents have to earn money so that all the others can be paid?
- **Leads:** how many Turns does a team need for all [Leads](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of a [Faction](../../mechanics/domain-model.md#factions), and for the whole way to a Victory?
- **Factions:** from which Turn on does a Faction do what? How do [Panic](../../mechanics/domain-model.md#campaign-standing), the money, and the strength of the Enemies grow over a [Campaign](../../foundation/core-concepts.md#campaign-and-session)?
- **Campaign:** how do all of these work together? The [Campaign estimator](../campaign-estimator.md) tells what the [Agency](../../mechanics/domain-model.md#agency-and-agents) has by each Turn, for which Missions that is enough, and when the Campaign is won or lost.

What follows is worked out by the rules of the game, and never by rules of the screen that only resemble them. Some answers also depend on what a Player does, or on chance. For these the Game designer sets what is assumed, e.g. how many of the Response Missions are won, and the screen shows what is to be expected on average.

# The Test team

Whether an [Enemy](../../mechanics/domain-model.md#combatants) is too strong, or a Weapon too weak, shows only in a Combat, and a change that helps at one Mission site may spoil another. So the Test team fights at every kind of Mission site, and the screen shows how often it wins and how many of its Agents die. The Game designer sets who is in it and what they carry.

- **[Quick combats](../../mechanics/quick-combat.md#glossary), at once:** as soon as a value changes on which a Combat depends, the Test team fights many [Quick combats](../../mechanics/quick-combat.md#glossary) at each Mission site that the change concerns. All of them together take a second or two, so the Game designer goes on changing values and sees each time what comes of it.
- **[Tactical combats](../../mechanics/tactical-combat.md#combat-map), on request:** the Missions of a Campaign are [Tactical combats](../../mechanics/tactical-combat.md#combat-map), and a Quick combat only estimates how one ends. So the Game designer can have the Test team fight Tactical combats as well. These take minutes. So they are fought in the background, those that are over soonest first, and what is known so far already shows.
- **The team that is needed:** the screen also looks for the smallest number of such Agents who win as often as the Game designer asks. It tells how many Agents a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) calls for, how their Combat rating compares with that of the Enemies, and what it costs to bring them there.

The seeds of these Combats stay the same. So when a result changes, it does so because of the changed value, and not by chance.

# The formula of the Combat rating

The formula of a [Combat rating](../../mechanics/combat.md#combat-rating) has to foretell who wins, and a Player has to be able to read it. Both are easier to judge when it can be changed. So the Game designer changes not only its numbers here but also its form, among those that [CombatRatingParameters](../../mechanics/combat.md#combatratingparameters) offers. The screen writes the formula out as it then is, and shows which Combat rating it gives an Agent of each level with each Weapon.

Whatever is changed here is the formula of the game for everything that is tried with the [Variant](../../foundation/variants.md#glossary). So a team considers retreating by it. The Odds of a Mission stay as they are, and so do the teams that the [Basic Autopilot AI](../../autopilot-ais/basic-autopilot-ai.md#glossary) chooses by them.

# How well the winner is foretold

Two numbers foretell who wins at any values that are tried here: the [Combat rating](../../mechanics/combat.md#what-a-higher-combat-rating-is-worth) and the [Quick win rate](../../mechanics/quick-combat.md#quick-win-rate). Only [Tactical combats](../../mechanics/tactical-combat.md#combat-map) can tell how right they are. So a command has the Match-ups fought and keeps them [where the game finds them](../tactical-recordings.md#folder), and the screen lays beside each other how often the teams should have won by each number and how often they did win. It does so for teams with a lower and with a higher Combat rating than the Enemies, for each Weapon, and for each kind of Mission site, because a number that is right on average may still be wrong for one of these. From the same Combats it works out which Combat rating a Weapon would need, and it names each pair of Weapons of which the one that costs more wins less often.

The [Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary) are no part of this. They hold only for the values with which they were learned, and [other fights test them](../../mechanics/odds-of-a-mission.md#fights-to-learn-from-and-fights-to-test-by).

The Combat ratings are those of the formula as it is on the screen. So the Game designer changes a number and sees at once whether the winner is foretold better. No new Combat is needed for that, because the formula only foretells how they end.

After any other change, the Combats that would now go otherwise no longer count, and the screen says how many these are. E.g., once the damage of a Weapon is changed, they are all Combats in which somebody has it. A changed number of the Quick combat concerns only the [Quick win rate](../../mechanics/quick-combat.md#glossary). A later [Game build](../../foundation/core-concepts.md#game-build-and-content) may fight otherwise in a way that no value tells. So a few of the Tactical combats are fought again there first, and when one of them ends otherwise, none of them counts any more.

The Combat rating becomes right for the teams by which it is measured, so these must be teams that a Player might really send. Only the Game designer can judge that. So the screen also shows which Match-ups there are, and what the teams in them have.
