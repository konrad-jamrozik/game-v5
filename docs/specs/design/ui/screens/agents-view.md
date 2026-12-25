# Agents View

| Metadata | Value |
| --- | --- |
| Spec ID | AVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Agents View of the Campaign screen is for, the terms of its arrangements of Agents, and why it lets the Player order, equip, and look over Agents the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Agents View is where the Player manages the roster: who serves, what each [Agent](../../mechanics/domain-model.md#agency-and-agents) is doing, and how fit each is for the next task. The [Missions View](missions-view.md) and the [Leads View](leads-view.md) start from the work; the Agents View starts from the Agents and shows them all side by side, because the Player compares Agents with one another and acts on several at once.

It is also where the Player equips Agents, so that what an Agent wears is weighed beside how well they fight.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), and the Missions View and the Leads View both lead to it and back, so that the Player can rest, free, or equip Agents while deciding whom to send.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Agent badge | The square of the Agent grid that stands for one [Serving](../../mechanics/agents-spec.md#agent-statuses) [Agent](../../mechanics/domain-model.md#agency-and-agents) and shows, without text, their [effective skill](../../mechanics/agents-spec.md#combatant-attributes), [exhaustion](../../mechanics/agents-spec.md#combatant-attributes), [Rank](../gui.md#glossary), and whether they are [In transit](../../mechanics/domain-model.md#agency-and-agents) or on [Recovery](../../mechanics/agents-spec.md#assignments). |  |
| Agent grid | The arrangement of the Agents View that, in place of the Agent table, shows each Serving Agent as an Agent badge in an Assignment group, so that the Player moves Agents between [Assignments](../../mechanics/domain-model.md#agency-and-agents) by dragging them. |  |
| Assignment group | A panel of the Agent grid that holds the Agent badges of every Agent on one kind of Assignment, and the Free slots of its cap. |  |
| Equip badge | The square of the Equip grid that stands for one Serving Agent and shows, without text, their [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), Weapon, Armor, Rank, and exhaustion, and whether their Weapon is [Ammo short](../../mechanics/equipment.md#glossary). |  |
| Equip grid | The arrangement of the Equip table that shows each Agent as an Equip badge in their Assignment group, beside the Item racks, so that the Player equips Agents by dragging [Items](../../mechanics/equipment.md#glossary) onto them. |  |
| Free slot | An empty square of an Assignment group that stands for one place still free under its cap. |  |
| Item rack | A row of the Equip grid for one Weapon or Armor, with how many of it are available, which the Player drags onto Equip badges. |  |
| Assignment filter | A toggle of the Agent table for one kind of Assignment that, while on, lets the Player select only the Agents who can be given that Assignment, and puts them first. | selection filter |
| Missing Ammo | Of each [AmmoType](../../mechanics/combat.md#ammotype) that is [Ammo short](../../mechanics/equipment.md#glossary) and [Unlocked](../../mechanics/equipment.md#glossary), the fewest rounds the [Agency](../../mechanics/domain-model.md#agency-and-agents) must buy so that it is Ammo short no more. |  |

# Ordering Agents

The Player hires and dismisses [Agents](../../mechanics/domain-model.md#agency-and-agents) and gives them new [Assignments](../../mechanics/domain-model.md#agency-and-agents) here, so the view shows how many places are still free to hire, to train, and to contract. Nothing about [Contracting](../../mechanics/agents-spec.md#assignments) is shown until a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) unlocks it, because until then the Player has no way to start it.

An order acts at once and without a confirmation, because it can be undone. Only dismissing asks first, since it ends an Agent's service for good, and it tells apart two Agents who share a name. After an order no Agent is selected, so that the next order starts from no selection rather than from Agents already given work.

Whether an order is possible is asked of the engine and not worked out by the view, so that the view repeats no rule of the game. Where an Agent cannot be given an order, the view says why.

While Agents are selected, the view shows their [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) taken as one side, so that the Player can gather a team strong enough for a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) before opening the [Missions View](missions-view.md).

# Agent grid

A table shows a dozen [Agents](../../mechanics/domain-model.md#agency-and-agents) at a time, so the Agents View offers a second arrangement, the Agent grid, which shows the whole roster at once. An Agent badge has no text, so that a hundred of them fit, and whatever the pointer rests on is spelled out in words. The Player moves Agents by dragging their Agent badges from one Assignment group to another, and the Free slots show where there is still room.

The choice between table and grid holds for the Agents View, for its Equip table, and for the [Deploy table](missions-view.md#deploy-table) of the [Missions View](missions-view.md) alike, so that the Player who works by dragging does so everywhere.

The Agent badges can be held where they stand, so that none moves away while the Player changes one Agent after another. Agents dragged onto a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) are not deployed yet: the Deploy table opens with them chosen, so that the Player equips the team before it leaves.

# Equip table

What an [Agent](../../mechanics/domain-model.md#agency-and-agents) wears and every number behind how well they fight need more width than the Agents View has, so they are one step away, in the Equip table, which covers the whole screen. In the grid arrangement, the Equip grid stands in its place.

Equipping and trading go hand in hand: the Equip table leads to the [Storage View](storage-view.md) and back, so that the Player who finds an [Item](../../mechanics/equipment.md#glossary) missing buys it there and returns. It also warns of each AmmoType that is [Ammo short](../../mechanics/equipment.md#glossary) and offers to buy all Missing Ammo at once. Missing Ammo counts every [Serving](../../mechanics/agents-spec.md#agent-statuses) Agent, and not only those in view, so that one purchase ends every warning that money can end. An AmmoType that is not [Unlocked](../../mechanics/equipment.md#glossary) cannot be bought, and the view says so, so that the Player knows why its warning stays.

An Agent's [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) stands beside its [Equipment Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat). The view says that the second is already counted in the first, so that the Player does not add the two.

An Equip badge is the brighter the stronger its Agent is among those shown, and not by a fixed scale, so that the Player tells the strongest from the weakest at any stage of the [Campaign](../../foundation/core-concepts.md#campaign-and-session).

# Memorial

The Memorial remembers the [Agents](../../mechanics/domain-model.md#agency-and-agents) who have left the [Agency](../../mechanics/domain-model.md#agency-and-agents): how long each served, what they did, and how their service ended, e.g. by which [Enemy](../../mechanics/domain-model.md#combat) they were [Killed](../../mechanics/agents-spec.md#agent-statuses) and at which [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). It stands apart from the roster, because nothing the Agents View offers acts on a former Agent.

# Agent details

The Agent details gather what the Player may know of one [Agent](../../mechanics/domain-model.md#agency-and-agents), and other views that name an Agent lead to them, e.g. the [Leads View](leads-view.md). They are the one place that sets the Agent's [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) beside its [Rested Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), so that the Player sees what rest and equipment are worth for this Agent. For a former Agent they show what the Agent had when their service ended.

They also list the [Investigations](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and [Missions](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) the Agent took part in. Each leads to what it records, so that the Player can see how each [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) the Agent served in went.

# Screenshots

The Agents View as the game draws it:

![Agents View Screenshot](../../../../images/screens/agents-view.png)

_Captured on 2026-12-12 04:11 UTC._

![Memorial Screenshot](../../../../images/screens/agents-memorial.png)

_Captured on 2026-12-12 04:11 UTC._

![Agent details Screenshot](../../../../images/screens/agent-details.png)

_Captured on 2026-12-12 04:11 UTC._
