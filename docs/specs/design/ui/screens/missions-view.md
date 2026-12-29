# Missions View

| Metadata | Value |
| --- | --- |
| Spec ID | MVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Missions View of the Campaign screen is for, what its Deploy grid is, and why it shows Mission sites, their Combat maps, teams, and the Items open to a team the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Missions View is where the Player answers [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions): it shows what waits at each one and what winning or losing it would change, and it lets the Player send a team. It follows the order in which the Player decides: which Mission site, then what is there, and then who goes.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), to which whatever tells the Player of a Mission site leads, e.g. the [Situation Panel](situation-panel.md). From here the Player can go to the [Agents View](agents-view.md), to rest or equip Agents, and come back.

# Glossary

| Term | Definition |
| --- | --- |
| Deploy grid | The arrangement of the Deploy table that shows the Deployable [Agents](../../mechanics/domain-model.md#agency-and-agents) as [Equip badges](agents-view.md#glossary) in a Team and a Deployable group, beside the [Item racks](agents-view.md#glossary). |

# Mission site list

The [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that still wait for an answer come first, the soonest to expire at the top. Those in a [Final Mission site state](../../mechanics/missions.md#glossary) are one step away, because they need no decision. Each Mission site carries a number beside its name, because several often share one.

# Selected Mission site

The Player sees which [Enemies](../../mechanics/domain-model.md#combatants) are at the selected [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and how strong they are, on what ground they would be fought, and the [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the Mission site: both what a win would change and what a loss or an expiration would. The Enemies are counted by kind rather than listed one by one, so that a Mission site of many Enemies stays short. Beside each kind stands its [Attribute level](../../mechanics/attributes.md#glossary), which is the same for all twelve Attributes. What each kind carries is told in the [Compendium View](compendium-view.md).

The parts of an Active Mission site stand in two columns: its Consequences and, under them, the [deployment](#deployment) at the left, and its Enemies over its [Combat map](../../mechanics/tactical-combat.md#combat-map) at the right. So the deployment stays in view beside what it has to answer, and the Player need not scroll to send a team.

The [Faction](../../mechanics/domain-model.md#factions) there is called just that, and never a target, because a [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is the Faction's own operation and not something the [Agency](../../mechanics/domain-model.md#agency-and-agents) chose to strike.

## Combat map from above

The ground decides much of how a fight goes, so the Player sees the [Combat map](../../mechanics/tactical-combat.md#combat-map) of a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) before they send anybody there. It is shown from above and without its roofs, so that its rooms, its cover, and the ways between them are seen at once, and it can be opened as large as the screen lets it be.

It shows where the [Agents](../../mechanics/domain-model.md#agency-and-agents) start. It never shows where the [Enemies](../../mechanics/domain-model.md#combatants) start, because that is [hidden from the Player](../../mechanics/missions.md#player-visible-information).

## Concluded Mission site

A [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) whose [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has been fought shows what the fight did to every [Combatant](../../mechanics/domain-model.md#combatants), which [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) applied, and which equipment was brought back and used up, so that the Player sees, [Turns](../../foundation/engine-contract.md#player-actions-and-turns) later, what each Mission cost and won. Each Combatant stands there with their [Average level](../../mechanics/attributes.md#glossary), with their [Health](../../mechanics/attributes.md#glossary) as the fight began and as it ended, and with what became of them. All of it is as it was when the Mission was fought, and never the present values of the Combatants, which have changed since.

It is marked by how its Mission ended, e.g. "Won", and not as concluded, because the outcome is what the Player wants to know.

# Deployment

Before choosing anyone, the Player sees the strongest team that could be sent: from the [Rested](../../mechanics/agents-spec.md#condition-of-a-combatant) [Agents](../../mechanics/domain-model.md#agency-and-agents) alone, from those not too exhausted to start work, and from all [Deployable Agents](../../mechanics/missions.md#glossary). Each of these teams is as large as the [Team limit](../../mechanics/missions.md#glossary) of the Mission site and the free places of the [Transport cap](../../mechanics/domain-model.md#agency-and-agents) allow. This tells at a glance whether the Agents ready now can answer the [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), or whether rested ones could. Beside each of the teams stand its [odds](#odds-and-combat-ratings).

# Odds and Combat ratings

Whether to send a team is a question of its chances here, so the [Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary) stand out wherever a team is shown: as a label, a number, and a bar. The number is rounded and the bar is not. So the bar moves with every [Agent](../../mechanics/domain-model.md#agency-and-agents) who joins and with every [Item](../../mechanics/equipment.md#glossary) that is changed, and the Player sees what each of them is worth here. The end of the bar is blurred, because the odds are an estimate.

The [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) of the team and that of the [Enemies](../../mechanics/domain-model.md#combatants) stand there as well, but smaller. They tell who is strong in general, by which the Player compares Agents and equipment. The view does not state the one as a share of the other, because such a share reads like a chance to win, and the Player would not know which of the two numbers to believe.

One number does not tell where a team is weaker than the Enemies. So the [Deploy table](#deploy-table) compares both sides [Attribute](../../mechanics/attributes.md#glossary) by Attribute.

# Deploy table

The Player picks the team where they can also equip it, so choosing a team opens a table of the [Agents](../../mechanics/domain-model.md#agency-and-agents) [In base](../../mechanics/agents-spec.md#agent-statuses), in which the Player checks who goes and changes what each of them wears. In the grid arrangement, the Deploy grid stands in its place. Which Agents the Player hides here is kept apart from what they hide in the [Agents View](agents-view.md), because picking a team calls for other Agents than looking the whole roster over.

What a team lacks shows only beside those it will meet. So two rows above the Agents compare the average of the team with that of the [Enemies](../../mechanics/domain-model.md#combatants), [Attribute](../../mechanics/attributes.md#glossary) by Attribute, and mark where the team is clearly better and where it is clearly worse. The odds of the team stand above them, with how much room is left under the [Team limit](../../mechanics/missions.md#glossary) and under the [Transport cap](../../mechanics/domain-model.md#agency-and-agents), and the [Combat map](#combat-map-from-above) is one step away.

An [Agent](../../mechanics/domain-model.md#agency-and-agents) who cannot be sent stands in the table too, with the reason, e.g. that they are too badly wounded, so that the Player does not look for them in vain.

The best [Items](../../mechanics/equipment.md#glossary) of the [Agency](../../mechanics/domain-model.md#agency-and-agents) should go to the Agents it sends, so what can be put on an Agent here reaches beyond [Storage](../../mechanics/equipment.md#glossary):

- **By hand in the Deploy table,** an Item that an Agent whom the table does not show has on them counts as available, e.g. one of an Agent away on an [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). An Item of an Agent it does show stays with them, because the Player sees that Agent and equips them by hand.
- **In the Deploy grid, and by [Best kit](agents-view.md#glossary) in either arrangement,** the team comes first: an Item that any Agent outside the team has on them counts as available to the team, so that the Player need not first strip the others.

The Agent from whom a Weapon or an Armor is taken wears in its place what the team member took off.

Picking a team weighs how fit and how able each Agent is. So the Deploy grid can order the Agents by their Combat rating, by their [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant), or by any one Attribute, and it shows how far apart they are and not only their order. It shows only Agents who can be deployed.

# Screenshots

The Missions View as the game draws it:

![Missions View Screenshot](../../../../images/screens/missions-view.png)

_Captured on 2026-12-28 02:17 UTC._

![Missions View Screenshot with the Concluded toggle on](../../../../images/screens/missions-view-concluded.png)

_Captured on 2026-12-28 02:17 UTC._

![Combat map from above Screenshot](../../../../images/screens/combat-map.png)

_Captured on 2026-12-28 02:17 UTC._

![Deploy table Screenshot](../../../../images/screens/deploy-table.png)

_Captured on 2026-12-28 02:18 UTC._

![Deploy grid Screenshot](../../../../images/screens/deploy-grid.png)

_Captured on 2026-12-28 02:18 UTC._
