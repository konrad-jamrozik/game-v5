# History View

| Metadata | Value |
| --- | --- |
| Spec ID | HVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the History View of the Campaign screen is for, and what it tells the Player of each Turn. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The History View lets the Player find the [Turn](../../foundation/engine-contract.md#player-actions-and-turns) in which something changed in the [Campaign](../../foundation/core-concepts.md#campaign-and-session), and see what the Player did in that Turn and what came of it.

It is one of the Records [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), beside the [Charts View](charts-view.md), which shows the trends over the same Turns.

# Turn by Turn table

The Player compares [Turns](../../foundation/engine-contract.md#player-actions-and-turns), so all of them stand in one table, the newest first, each with how the [Campaign](../../foundation/core-concepts.md#campaign-and-session) stood, what the Player did, and what came of it. The current Turn is among them, as if it ended now, so that the Player sees this Turn's decisions so far beside those of earlier Turns.

# Events

What came of a [Turn](../../foundation/engine-contract.md#player-actions-and-turns) is told in a few words, e.g. which [Missions](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) were won. The Player who sees that a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) was won or lost wants to see how, so each Mission leads to its [Concluded Mission site](missions-view.md#concluded-mission-site) in the [Missions View](missions-view.md).

# Player actions list

The [Player actions](../../foundation/engine-contract.md#player-actions-and-turns) of a Turn are one step away, in the order the Player made them. Equal ones made in a row are told as one, e.g. four hires as "Hired 4 Agents", and the [Agents](../../mechanics/domain-model.md#agency-and-agents) concerned are counted rather than named. Player actions in a row that only change one count, e.g. how many Frag grenades an Agent carries, are told as one too, by the count they end at. A cheat is marked as one.

# Screenshot

The History View as the game draws it:

![History View Screenshot](../../../../images/screens/history-view.png)

_Captured on 2026-12-28 02:17 UTC._
