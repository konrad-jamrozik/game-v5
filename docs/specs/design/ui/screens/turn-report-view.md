# Turn Report View

| Metadata | Value |
| --- | --- |
| Spec ID | TRVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Turn Report View of the Campaign screen is for, why it orders what an Advance turn did the way it does, and how the Player learns from it how the fight of a Mission went and who has become better. |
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

# Tactical combat report

The [Tactical combat report](../../mechanics/missions.md#glossary) of a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is one step away. It answers how the fight was won or lost: how each [Combatant](../../mechanics/domain-model.md#combatants) began and ended it, how much harm each of them did and took, and how strong each side was at its start and at its end. Beside each [Agent](../../mechanics/domain-model.md#agency-and-agents) stand the [new levels](#new-levels) that the Mission brought them, so that the Player sees what the Mission was worth beside what it cost.

# Watching the Tactical combat of a Mission

A report tells how a fight ended and not how it came to that, so the Player can also watch the [Tactical combat](../../mechanics/tactical-combat.md#combat-map) of a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). This is offered wherever the fight is summed up: in the row of the Mission, in its [Tactical combat report](../../mechanics/missions.md#glossary), and in the [Turn summary](turn-summary.md#glossary). A Mission that can be [redone](../../mechanics/missions.md#redoing-a-mission) offers that in the same places, because there the Player finds out that they do not want to leave it at that.

The Player sees exactly the fight that decided the Mission, on the [Mission screen](combat-simulator-v2.md#mission-screen), and with everything that both sides did. Afterwards the Campaign screen is as they left it. The Missions of the [Prologue](../../mechanics/turn-advancement.md#prologue) were arranged and never fought, so there is nothing of them to watch.

A Mission that was fought as a [Quick combat](../../mechanics/missions.md#quick-combat-of-a-mission) is marked so wherever its outcome is told, because the same team might have fared otherwise in a Tactical combat. It is watched in the [Quick combat replay](quick-combat-replay.md).

# New levels

Each [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and each [Turn](../../foundation/engine-contract.md#player-actions-and-turns) of [Training](../../mechanics/agents-spec.md#assignments) make an [Agent](../../mechanics/domain-model.md#agency-and-agents) a little better. To list every such step would fill the view each Turn, so it tells only who has reached a new whole [Attribute level](../../mechanics/attributes.md#glossary). Agents who have reached the same levels stand together, e.g. under "Level 4" everybody whose twelve Attributes have all come to 4. The name of each leads to their [Agent details](agents-view.md#agent-details).

# Screenshots

The Turn Report View as the game draws it:

![Turn Report View Screenshot](../../../../images/screens/turn-report-view.png)

_Captured on 2026-12-28 02:17 UTC._

![Tactical combat report Screenshot](../../../../images/screens/tactical-combat-report.png)

_Captured on 2026-12-28 02:17 UTC._
