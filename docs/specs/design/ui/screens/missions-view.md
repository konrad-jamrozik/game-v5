# Missions View

| Metadata | Value |
| --- | --- |
| Spec ID | MVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Missions View of the Campaign screen is for, the terms of its Deploy grid, and why it shows Mission sites, teams, and the Items open to a team the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Missions View is where the Player answers [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions): it shows what waits at each one and what winning or losing it would change, and it lets the Player send a team. It follows the order in which the Player decides: which Mission site, then what is there, and then who goes.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), to which whatever tells the Player of a Mission site leads, e.g. the [Situation Panel](situation-panel.md). From here the Player can go to the [Agents View](agents-view.md), to rest or equip Agents, and come back.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Best kit | The button of the Deploy grid that gives every checked [Agent](../../mechanics/domain-model.md#agency-and-agents) the best Weapon and Armor available to the team. |  |
| Deploy grid | The arrangement of the Deploy table that shows the Deployable Agents as [Equip badges](agents-view.md#glossary) in a Team and a Deployable group, beside the [Item racks](agents-view.md#glossary). |  |

# Mission site list

The [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that still wait for an answer come first, the soonest to expire at the top. Those in a [Final Mission site state](../../mechanics/missions.md#glossary) are one step away, because they need no decision. Each Mission site carries a number beside its name, because several often share one.

# Selected Mission site

The Player sees which [Enemies](../../mechanics/domain-model.md#combat) are at the selected [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and how strong they are, and its [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions): both what a win would change and what a loss or an expiration would. The Enemies are counted by kind rather than listed one by one, so that a Mission site of many Enemies stays short.

The [Faction](../../mechanics/domain-model.md#factions) there is called just that, and never a target, because a [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is the Faction's own operation and not something the [Agency](../../mechanics/domain-model.md#agency-and-agents) chose to strike.

## Concluded Mission site

A [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) whose [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has been fought shows what the [Combat](../../mechanics/domain-model.md#combat) did to every participant, which [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) applied, and which equipment was brought back and used up, so that the Player sees, [Turns](../../foundation/engine-contract.md#player-actions-and-turns) later, what each Mission cost and won. All of it is as it was when the Combat was fought, and never the participants' present values, which have changed since.

It is marked by how its Mission ended, e.g. "Won", and not as concluded, because the outcome is what the Player wants to know.

# Deployment

Before choosing anyone, the Player sees the strongest team that could be sent: from the [Rested](../../mechanics/agents-spec.md#combatant-attributes) [Agents](../../mechanics/domain-model.md#agency-and-agents) alone, from those not too exhausted to start work, and from all [Deployable Agents](../../mechanics/missions.md#glossary). This tells at a glance whether the Agents ready now can answer the [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), or whether rested ones could.

# Combat ratings

The Player decides whom to send by comparing the [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) of the team with that of the [Enemies](../../mechanics/domain-model.md#combat), so both stand out wherever they are shown. The view states the first as a share of the second, and it states no chance of winning.

None of them is ever a [base Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), which counts skill alone, so the Player weighs exactly the values that the [Combat](../../mechanics/domain-model.md#combat) weighs when the team considers retreating.

# Deploy table

The Player picks the team where they can also equip it, so choosing a team opens the [Equip table](agents-view.md#equip-table) of the [Agents](../../mechanics/domain-model.md#agency-and-agents) [In base](../../mechanics/agents-spec.md#agent-statuses), with a way to check who goes. In the grid arrangement, the Deploy grid stands in its place. Which Agents the Player hides here is kept apart from what they hide in the [Agents View](agents-view.md), because picking a team calls for other Agents than looking the whole roster over.

The best [Items](../../mechanics/equipment.md#glossary) of the [Agency](../../mechanics/domain-model.md#agency-and-agents) should go to the Agents it sends, so what can be put on an Agent here reaches beyond [Storage](../../mechanics/equipment.md#glossary):

- **In the Deploy table,** an Item worn by an Agent whom the table does not show counts as available, e.g. by one away on an [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). An Item worn by an Agent it does show never moves unless the Player moves it, because the Player sees that Agent and equips them by hand.
- **In the Deploy grid,** the team comes first: an Item that any Agent outside the team wears counts as available to the team, so that the Player need not first strip the others. With Best kit, the most skilled members of the team choose first.

The Agent from whom an Item is taken wears in its place what the team member took off.

Picking a team weighs how fit and how able each Agent is, so the Deploy grid can order the Agents by either, and it shows how far apart they are and not only their order. It shows only Agents who can be deployed.

# Screenshots

The Missions View as the game draws it:

![Missions View Screenshot](../../../../images/screens/missions-view.png)

_Captured on 2026-12-12 04:11 UTC._

![Missions View Screenshot with the Concluded toggle on](../../../../images/screens/missions-view-concluded.png)

_Captured on 2026-12-12 04:11 UTC._
