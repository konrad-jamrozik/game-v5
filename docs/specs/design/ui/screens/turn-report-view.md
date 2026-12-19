# Turn Report View

| Metadata | Value |
| --- | --- |
| Spec ID | TRVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Turn Report View of the Campaign screen is for, why it orders what an Advance turn did the way it does, and what its colours of a Combat tell. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Turn Report View shows in full what the most recent Advance turn did, so that the Player can look past the [Turn Summary](turn-summary.md) into every fact of it. It is one of the Records [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), and the Turn Summary leads to it.

It shows only the most recent [Turn report](../../foundation/campaign-state.md#glossary), because a [Campaign](../../foundation/core-concepts.md#campaign-and-session) keeps no other in full. Earlier [Turns](../../foundation/engine-contract.md#player-actions-and-turns) are read in the reduced form of the [History View](history-view.md).

# Turn summary button

The Player can reopen the [Turn summary](turn-summary.md#glossary) of the [Turn report](../../foundation/campaign-state.md#glossary) from here. Before the first [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns) there is no Turn report, and the Player can instead read again the [Special event](turn-summary.md#special-events) with which the [Campaign](../../foundation/core-concepts.md#campaign-and-session) opened.

# Sections

[Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) come first, because they are what the Player acts on next, before reading how the [Missions](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) went. No section is about money or [Panic](../../mechanics/domain-model.md#campaign-standing) as such, which the [History View](history-view.md) shows.

What was gained, lost, and discovered is listed under the [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) or the [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that brought it, so that the Player sees where it came from. A Mission site, an Investigation, or a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) leads to the [Detail view](../gui.md#glossary) in which the Player acts on it, e.g. a new Mission site to the [Missions View](missions-view.md).

The [Items](../../mechanics/equipment.md#glossary) that became [Unlocked](../../mechanics/equipment.md#glossary) have a section of their own, because this is the first place the Player learns what an interrogation unlocked. It leads to the [Storage View](storage-view.md), where they can be bought.

# Combat report

The [Combat report](../../mechanics/domain-model.md#combat) of a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is one step away. It answers how the [Combat](../../mechanics/domain-model.md#combat) was won or lost: what became of every participant, how strong each side still was after each [Combat round](../../mechanics/combat.md#combat-rounds-and-results), and, for the Player who asks, every single attack and how narrowly it hit or missed. The Player who would rather see it happen watches the [Combat replay](combat-replay.md#glossary) instead.

The experience that a [Killed](../../mechanics/agents-spec.md#agent-statuses) [Agent](../../mechanics/domain-model.md#agency-and-agents) earned in the Combat is shown struck through, because it was never added.

## Combat log colours

Whether a hit or a miss is good for the Player depends on who made the attack, so no colour means "hit" or "damage" by itself. The colours of the [Combat log](../../mechanics/combat.md#combat-rounds-and-results) tell instead whose attack it is, and whom its outcome favours.

# Screenshots

The Turn Report View as the game draws it:

![Turn Report View Screenshot](../../../../images/screens/turn-report-view.png)

_Captured on 2026-12-12 04:11 UTC._

![Combat report Screenshot](../../../../images/screens/combat-report.png)

_Captured on 2026-12-12 04:11 UTC._
