# Values Screen

| Metadata | Value |
| --- | --- |
| Spec ID | VALUES |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Values screen is for, why it shows the values of the game beside what follows from them, how it shows what a team is worth at every kind of Mission site, and how another formula of the Combat rating is tried on it. |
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

# Opening the Values screen

The Values screen is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

# Layout

What the Game designer weighs against each other stands on one tab: what a Combat depends on, who notices whom in it, [the formula](../../../../derived/formulas.md#combat-rating) of the [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight), the Agents, the [Attribute points](../../mechanics/attributes.md#attribute-levels), the money, the [Leads](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), the Factions, and a whole [Campaign](../../foundation/core-concepts.md#campaign-and-session). A further tab has every number of the rules and of the [Basic Autopilot AI](../../autopilot-ais/basic-autopilot-ai.md#glossary) under the name that it has in a [Variant](../../foundation/variants.md#groups-of-values), so that also what no other tab shows can be found and changed.

A change is easily forgotten once another tab is open. So the changed values stand beside every tab, each with the value of the game, and each can be taken back there.

# What follows from the values

The Game designer has questions, and no single value answers them. So each tab works out the answers beside its values:

- **Stealth and Perception:** on which [Tiles](../../mechanics/tactical-combat.md#combat-map) in front of a [Combatant](../../mechanics/domain-model.md#combatants) does an opponent who steps there get noticed, and with which [Detection chance](../../mechanics/tactical-detection.md#glossary)? How do the [Stealth and the Perception](../../mechanics/attributes.md#the-twelve-attributes) of the two, the [Step type](../../mechanics/tactical-combat.md#position-and-sight), and cover change it? The screen draws it on bare ground, Tile by Tile, as a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) works it out.
- **Agents:** for how many [Turns](../../foundation/engine-contract.md#player-actions-and-turns) in a row can an [Agent](../../mechanics/domain-model.md#agency-and-agents) work before they are too tired, and how long does their [Recovery](../../mechanics/agents-spec.md#assignments) take? After how many Missions are they a level better?
- **[Attribute points](../../mechanics/attributes.md#glossary):** what does each [Attribute level](../../mechanics/attributes.md#attribute-levels) cost, and the whole way to it from level 0? How many times as much does a high level cost as a low one? After how many Missions, or Turns of [Training](../../mechanics/agents-spec.md#training-growth), does a new Agent reach each level?
- **Money:** after how many Turns has a new Agent earned what it cost to hire them? How many Agents have to earn money so that all the others can be paid?
- **Leads:** how many Turns does a team need for all [Leads](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of a [Faction](../../mechanics/domain-model.md#factions), and for the whole way to a Victory?
- **Factions:** from which Turn on does a Faction do what? How do [Panic](../../mechanics/domain-model.md#campaign-standing), the money, and the strength of the [Enemies](../../mechanics/domain-model.md#combatants) grow over a [Campaign](../../foundation/core-concepts.md#campaign-and-session)?
- **Campaign:** how do all of these work together? The [Campaign estimator](../../designer-tools/campaign-estimator.md) tells what the [Agency](../../mechanics/domain-model.md#agency-and-agents) has by each Turn, for which Missions that is enough, and when the Campaign is won or lost.

What follows is worked out by the [formulas of the game](../../../../derived/formulas.md), and never by some of the screen that only resemble them. Some answers also depend on what a Player does, or on chance. For these the Game designer sets what is assumed, e.g. how many of the Response Missions are won, and the screen shows what is to be expected on average. The tab "Campaign" goes by the [formulas of the Campaign estimator](../../designer-tools/campaign-estimator.md#how-a-turn-is-worked-out).

Some values are judged better by a drawing than by their number, e.g. what each Attribute level costs. Beside such a value stands a slider. While it is dragged, the drawings follow it at once, and once it is let go, the value becomes part of the [Variant](../../foundation/variants.md#glossary) that is tried, as a typed one does. So the Game designer feels out a value before they keep it.

On the tab "Campaign", what is assumed and the values that matter the most stand beside lines that move as soon as something is changed. While a [Variant](../../foundation/variants.md#glossary) is tried, the lines of the game as it is stay beside them, because the difference is what counts.

# The Test team

Whether an [Enemy](../../mechanics/domain-model.md#combatants) is too strong, or a Weapon too weak, shows only in a Combat, and a change that helps at one Mission site may spoil another. So the Test team is set against the Enemies of every kind of Mission site. The Game designer sets who is in it and what they carry.

- **The [Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary), at once:** they follow every change to the team. But they [know nothing](../../mechanics/odds-of-a-mission.md#when-it-has-to-learn-anew) of a value that is only tried, e.g. another damage of a Weapon. So where such a value changes the fight, the screen shows no odds.
- **[Tactical combats](../../mechanics/tactical-combat.md#combat-map), on request:** they tell what every value is worth, and also how many Agents die. They take minutes. So they are fought in the background, those that are over soonest first, and what is known so far already shows.
- **The team that is needed:** the screen also finds the smallest number of such Agents whose odds are as good as the Game designer asks. It tells how many Agents a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) calls for, how their Combat rating compares with that of the Enemies, and what it costs to bring them there.

The seeds of the Tactical combats stay the same. So when a result changes, it does so because of the changed value, and not by chance.

# The formula of the Combat rating

[The formula](../../../../derived/formulas.md#combat-rating) of a [Combat rating](../../mechanics/combat.md#combat-rating) has to be right on average, and a Player has to be able to read it. Both are easier to judge when it can be changed. So the Game designer changes not only its numbers here but also its form, among those that [CombatRatingParameters](../../mechanics/combat.md#combatratingparameters) offers. The screen writes it out as it then is, and shows which Combat rating it gives an Agent of each level with each Weapon.

Whatever is changed here holds for everything that is tried with the [Variant](../../foundation/variants.md#glossary). No fight goes otherwise by it. The Odds of a Mission stay as they are, and so do the teams that the [Basic Autopilot AI](../../autopilot-ais/basic-autopilot-ai.md#glossary) chooses by them.

## Whether the formula is right

Beside [the formula](../../../../derived/formulas.md#combat-rating) stands what the newest [Rating duel run](../../../implementation/mandatory/combat-rating-evaluation.md#glossary) says of it: how many Weapons, Armors, and [Explosives](../../mechanics/tactical-combat.md#blasts) are rated higher than another one and do not win more, and whether whoever has the higher Combat rating wins more. For each [Item](../../mechanics/equipment.md#glossary) it also says how often it wins against all others of its kind, so that this stands right beside the Combat rating that the formula gives it.

All of it goes by [the formula](../../../../derived/formulas.md#combat-rating) as it is set on the screen. No fight depends on a Combat rating, so none has to be fought again, and the Game designer sees the effect of a changed number at once. Why an Item is out of order, and in which fights, is seen on the [Combat rating viewer](combat-rating-viewer.md#glossary), to which a button leads.

After any other change, the fights that would now go otherwise no longer count, and the screen says how many these are. E.g., once the damage of a Weapon is changed, they are all fights in which somebody has it.

# TODOs

- TODO (decide): Which more drawings with sliders from earlier pages come to the Values screen:
  1. How many Missions an Agent needs until they are as good as each Enemy, from the page ["Attribute ladder"](https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52#everybody).
  2. How far each Step type is noticed at each Perception, and how a higher Perception sees through cover, from the page "Detection redesign", in [its lanes](https://claude.ai/artifact/5wZPPEEAtanf4N2NXEq5D2#lanes) and [its curves of cover](https://claude.ai/artifact/5wZPPEEAtanf4N2NXEq5D2#covers).
  3. Where a thrown [Explosive](../../mechanics/tactical-combat.md#blasts) lands by its [Throw scatter](../../mechanics/tactical-combat.md#blasts), and how far its [Blast](../../mechanics/tactical-combat.md#blasts) reaches, on the tab "Combat", from the page ["Attribute ladder"](https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52#land).
  4. The [Hit chance](../../mechanics/combat.md#combat-rounds-and-results) at each level of Shooting accuracy, on the [Shooting simulator](shooting-simulator.md), from the page ["Attribute ladder"](https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52#cone).
