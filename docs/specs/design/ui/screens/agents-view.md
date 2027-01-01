# Agents View

| Metadata | Value |
| --- | --- |
| Spec ID | AVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Agents View of the Campaign screen is for, the terms of its arrangements of Agents, which question each of its tables and grids answers, and why it lets the Player order, equip, and look over Agents the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Agents View is where the Player manages the roster: what each [Agent](../../mechanics/domain-model.md#agency-and-agents) can do, what they are doing, and how fit they are for the next task. The [Missions View](missions-view.md) and the [Leads View](leads-view.md) start from the work; the Agents View starts from the Agents and shows them all side by side, because the Player compares Agents with one another and acts on several at once.

An Agent is good at one thing and poor at another, and no table has room for all there is to know of them. So each question of the Player has a table of its own that shows what its answer depends on, and every table can be turned into a grid, in which the Player moves Agents and [Items](../../mechanics/equipment.md#glossary) by dragging them.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md) and covers the whole screen. The Missions View and the Leads View both lead to it and back, so that the Player can rest, free, or equip Agents while deciding whom to send.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Agent badge | The square of the Agent grid that stands for one [Serving](../../mechanics/agents-spec.md#agent-statuses) [Agent](../../mechanics/domain-model.md#agency-and-agents) and shows, without text, [one value of theirs](#shade-by), their [Standout Attribute](../gui.md#glossary), their [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant), and whether they are [In transit](../../mechanics/domain-model.md#agency-and-agents) or on [Recovery](../../mechanics/agents-spec.md#assignments). |  |
| Agent grid | The arrangement of the Agents View that, in place of the Agent table, shows each Serving Agent as an Agent badge in an Assignment group, so that the Player moves Agents between [Assignments](../../mechanics/domain-model.md#agency-and-agents) by dragging them. |  |
| Assignment group | A panel of the Agent grid that holds the Agent badges of every Agent on one kind of Assignment, and the Free slots of its cap. |  |
| Equip badge | The square of the Equip grid that stands for one Serving Agent and shows, without text, one value of theirs, their Weapon, their Armor, their [Explosives](../../mechanics/tactical-combat.md#blasts), their Standout Attribute, and their [Load](../../mechanics/tactical-strain.md#the-body), and whether their Weapon is [Ammo short](../../mechanics/equipment.md#glossary). |  |
| Equip grid | The arrangement of the Equip table that shows each Agent as an Equip badge in their Assignment group, beside the Item racks, so that the Player equips Agents by dragging [Items](../../mechanics/equipment.md#glossary) onto them. |  |
| Free slot | An empty square of an Assignment group that stands for one place still free under its cap. |  |
| Item rack | A row of the Equip grid for one Weapon, Armor, or Explosive, with how many of it are available, which the Player drags onto Equip badges. |  |
| Best kit | The button that gives every Agent it is for the [best Weapon and Armor](#equip-table) available that they carry with ease, and that shares out the Explosives among them. |  |
| Assignment filter | A toggle of the Agent table for one kind of Assignment that, while on, lets the Player select only the Agents who can be given that Assignment, and puts them first. | selection filter |
| Missing Ammo | Of each [AmmoType](../../mechanics/combat.md#ammotype) that is [Ammo short](../../mechanics/equipment.md#glossary) and [Unlocked](../../mechanics/equipment.md#glossary), the fewest rounds, as many at a time as its `price` pays for, that the [Agency](../../mechanics/domain-model.md#agency-and-agents) must buy so that it is Ammo short no more. |  |

# Title row

The Agents View hides the status bar, so its title row shows what the Player needs of it here: the money, and how many places are still free to hire, to train, and to contract. Undo and redo stand there too, because the orders of this view act at once and are safe only because they can be undone.

Nothing about [Contracting](../../mechanics/agents-spec.md#assignments) is shown until a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) unlocks it, because until then the Player has no way to start it.

# Tables of Agents

Three questions about the roster call for three choices of columns. Each table shows the [Attributes](../../mechanics/attributes.md#glossary) and the condition that its answer depends on:

- **Agent table:** who do I have, and who does which work? It shows all twelve Attributes, the [Rank](../gui.md#ranks), how worn down each Agent is, and their [Assignment](../../mechanics/domain-model.md#agency-and-agents).
- **[Equip table](#equip-table):** who should carry what? It shows what each Agent wears and carries and the [Load](#load) that comes of it, beside the Attributes of the body and the [Combat skills](../../mechanics/attributes.md#glossary), which say who makes the most of an [Item](../../mechanics/equipment.md#glossary).
- **[Deploy table](missions-view.md#deploy-table):** who goes, and what does the team lack? It belongs to the Missions View and shows the Combat skills and the Attributes of the mind and the senses.

A table that leaves Attributes out has a line above it that tells all twelve of the Agent under the pointer, so that the Player never has to leave the table to learn the rest.

# Shade by

A badge has no room for twelve [Attributes](../../mechanics/attributes.md#glossary), so it tells one value by how strongly it is coloured, and the Player names which: the [Average level](../../mechanics/attributes.md#glossary), the [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight), or one [Attribute](../../mechanics/attributes.md#glossary). So a grid answers one question at a time at a glance, e.g. who throws best.

A badge is coloured the more strongly the higher its [Agent](../../mechanics/domain-model.md#agency-and-agents) stands among those shown, and not by a fixed scale, so that the Player tells the best from the others at any stage of the [Campaign](../../foundation/core-concepts.md#campaign-and-session).

# Load

Whoever carries more than their [Carrying capacity](../../mechanics/tactical-strain.md#the-body) goes slower in a fight. So wherever the Player equips [Agents](../../mechanics/domain-model.md#agency-and-agents), the [Load](../../mechanics/tactical-strain.md#the-body) of each stands beside their Carrying capacity and is marked once it is above it. It is a warning and not a block: whether better armor is worth a slower step stays the choice of the Player.

# Ordering Agents

The Player hires and dismisses [Agents](../../mechanics/domain-model.md#agency-and-agents) here and gives them new [Assignments](../../mechanics/domain-model.md#agency-and-agents). An order acts at once and without a confirmation, because it can be undone. Only dismissing asks first, since it ends an Agent's service for good, and it tells apart two Agents who share a name. After an order no Agent is selected, so that the next order starts from no selection rather than from Agents already given work.

Whether an order is possible is asked of the engine and not worked out by the view, so that the view repeats no rule of the game. Where an Agent cannot be given an order, the view says why.

While Agents are selected, the view shows their [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) taken as one side, so that the Player can gather a team strong enough for a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) before opening the [Missions View](missions-view.md).

# Agent grid

A table shows only a part of a large roster at a time, so the Agents View offers a second arrangement, the Agent grid, which shows all of it at once. An Agent badge has no text, so that a hundred of them fit, and whatever the pointer rests on is spelled out in words. The Player moves [Agents](../../mechanics/domain-model.md#agency-and-agents) by dragging their Agent badges from one Assignment group to another, and the Free slots show where there is still room.

The choice between table and grid holds for the Agents View, for its Equip table, and for the [Deploy table](missions-view.md#deploy-table) of the [Missions View](missions-view.md) alike, so that the Player who works by dragging does so everywhere.

The Agent badges can be held where they stand, so that none moves away while the Player changes one Agent after another. Agents dragged onto a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) are not deployed yet: the Deploy table opens with them chosen, so that the Player equips the team before it leaves.

# Equip table

What an [Agent](../../mechanics/domain-model.md#agency-and-agents) wears and carries is one step away, in the Equip table. In the grid arrangement, the Equip grid stands in its place.

An Agent wears one Weapon and one Armor, so choosing one of them is one press. They carry several Explosives, so the Player gives and takes those one at a time, and gives the same again to the next Agent with one press. The table has room only for how many of each kind an Agent carries, so it names a kind by its first letter, e.g. "2F" for two Frag grenades.

Equipping and trading go hand in hand: the Equip table leads to the [Storage View](storage-view.md) and back, so that the Player who finds an [Item](../../mechanics/equipment.md#glossary) missing buys it there and returns. It also warns of each AmmoType that is [Ammo short](../../mechanics/equipment.md#glossary) and offers to buy all Missing Ammo at once. Missing Ammo counts every [Serving](../../mechanics/agents-spec.md#agent-statuses) Agent, and not only those in view, so that one purchase ends every warning that money can end. An AmmoType that is not [Unlocked](../../mechanics/equipment.md#glossary) cannot be bought, and the view says so, so that the Player knows why its warning stays.

Best kit equips all Agents shown in one step from what is in [Storage](../../mechanics/equipment.md#glossary). The best Weapon is the one that raises a [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) most, because price and damage do not tell how good it is. Those of the highest [Average level](../../mechanics/attributes.md#glossary) choose first, and nobody gets what would bring them above their [Carrying capacity](../../mechanics/tactical-strain.md#the-body), so that a heavy Item goes to somebody who is strong enough for it. Then the Explosives go round one at a time, so that everybody has one before anybody has a second.

# Equip grid

The Equip grid answers which [Item](../../mechanics/equipment.md#glossary) helps whom. While the Player drags an Item, every Equip badge is coloured by the [Attribute](../../mechanics/attributes.md#glossary) that the Item calls for, e.g. an Armor calls for Strength and a Frag grenade for Throwing accuracy. Each also tells how much the Item would change the [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) of its [Agent](../../mechanics/domain-model.md#agency-and-agents), so that the Player sees before letting go where it does the most.

# Memorial

The Memorial remembers the [Agents](../../mechanics/domain-model.md#agency-and-agents) who have left the [Agency](../../mechanics/domain-model.md#agency-and-agents): how good each had become, what they did, and how their service ended, e.g. by which [Enemy](../../mechanics/domain-model.md#combatants) they were [Killed](../../mechanics/agents-spec.md#agent-statuses) and at which [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). It stands apart from the roster, because nothing the Agents View offers acts on a former Agent.

# Agent details

The Agent details gather what the Player may know of one [Agent](../../mechanics/domain-model.md#agency-and-agents), and other views that name an Agent lead to them, e.g. the [Leads View](leads-view.md). The twelve [Attributes](../../mechanics/attributes.md#glossary) come first, each with how far the Agent is on the way to the next word, because they are what tells one Agent from another and what grows. The [Stats](../../mechanics/attributes.md#glossary) behind them are shown when the Player [asks for them](../gui.md#attributes).

The Agent details are the one place that sets the Agent's [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) beside their [Rested Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) and their [Equipment Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight), so that the Player sees what rest and equipment are worth for this Agent. For a former Agent they show what the Agent had when their service ended.

They also list the [Investigations](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and [Missions](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) the Agent took part in. Each leads to what it records, so that the Player can see how each [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) the Agent served in went.

# Screenshots

The Agents View as the game draws it:

![Agents View Screenshot](../../../../images/screens/agents-view.png)

_Captured on 2026-12-28 02:17 UTC._

![Agents View Screenshot with the Agent grid](../../../../images/screens/agents-view-grid.png)

_Captured on 2026-12-28 02:17 UTC._

![Equip table Screenshot](../../../../images/screens/equip-table.png)

_Captured on 2026-12-28 02:17 UTC._

![Equip grid Screenshot](../../../../images/screens/equip-grid.png)

_Captured on 2026-12-28 02:17 UTC._

![Memorial Screenshot](../../../../images/screens/agents-memorial.png)

_Captured on 2026-12-28 02:17 UTC._

![Agent details Screenshot](../../../../images/screens/agent-details.png)

_Captured on 2026-12-28 02:17 UTC._

# TODOs

- TODO (decide): BC, whether [Best kit](#equip-table) ranks the Weapons by what the [Odds model](../../mechanics/odds-of-a-mission.md#glossary) says of each, as the [Basic Autopilot AI](../../autopilot-ais/basic-autopilot-ai.md#glossary) does, and no longer by the [Combat rating](../../mechanics/combat.md#combat-rating). The Game designer wants no decision in the game to depend on the Combat rating. The agent recommends yes, because Best kit then hands out the Weapon with which a team wins most often.
