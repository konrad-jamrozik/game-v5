# Charts View

| Metadata | Value |
| --- | --- |
| Spec ID | CVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Charts View of the Campaign screen is for, and which question of the Player each chart answers. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Charts View lets the Player read how the [Campaign](../../foundation/core-concepts.md#campaign-and-session) has gone, [Turn](../../foundation/engine-contract.md#player-actions-and-turns) by Turn, so that a slow trend, e.g. Panic creeping up, is visible before it decides the Campaign.

It is one of the Records [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), beside the [History View](history-view.md), in which the Player finds the Turn in which a value changed and what they did in it.

# Panic chart

The Charts View leads with [Panic](../../mechanics/domain-model.md#campaign-standing), because a [Campaign](../../foundation/core-concepts.md#campaign-and-session) is lost once Panic reaches the [Panic limit](../../mechanics/panic-and-endings.md#glossary). Its chart shows that limit too, so that the Player sees how much room is left.

# Agency charts

The resources the [Agency](../../mechanics/domain-model.md#agency-and-agents) runs on, i.e. its money, its funding, and the number of its [Agents](../../mechanics/domain-model.md#agency-and-agents), have small charts of their own. The larger charts break the Agency down, each for one question:

| Chart | What the Player reads from it |
| --- | --- |
| Agent activity | What the Agents were doing. |
| Money flow | Where the money came from and where it went. Its net flow also counts money that none of its incomes and expenses explains, e.g. money added by a cheat. |
| Assets | How much money the Agency had, and how close it came to each of its caps. The [Contracting cap](../../mechanics/economy-and-upgrades.md#glossary) is left out until the Player has unlocked [Contracting](../../mechanics/agents-spec.md#assignments). |
| Agents by [Rank](../gui.md#glossary) | How good the Agents were, how many of them were worn down, and how many were [Killed](../../mechanics/agents-spec.md#agent-statuses), so that a fall in their number shows its losses. The Rank stands for how good an [Agent](../../mechanics/domain-model.md#agency-and-agents) is here, so that the Player reads the chart in the words of the [Agents View](agents-view.md). |
| [Combat ratings](../../mechanics/combat.md#condition-and-strength-in-a-fight) | Whether the Agency kept up with its opponents: the Combat rating of its Agents against that of the [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that appeared last. |

# Faction charts

One chart for each [Faction](../../mechanics/domain-model.md#factions) shows how many [Response Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) it has produced so far, i.e. how much it has pressed the [Agency](../../mechanics/domain-model.md#agency-and-agents). The Player can tell from them which Faction has been the most active and whether one has fallen quiet. A Faction that is [Eliminated](../../mechanics/domain-model.md#factions) keeps its chart.

# Screenshot

The Charts View as the game draws it:

![Charts View Screenshot](../../../../images/screens/charts-view.png)

_Captured on 2026-12-28 02:17 UTC._
