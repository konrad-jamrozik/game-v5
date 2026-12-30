# Turn Summary

| Metadata | Value |
| --- | --- |
| Spec ID | TSUM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Turn summary dialog of the Campaign screen is for, what a Summary event is, when the Turn summary is shown and why, and what the Special events are for and what the SpecialEvent GDRs mean. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Turn summary tells the Player, as soon as an Advance turn ends, what it did that the Player must know before going on, so that a won Mission or a new Mission site is not missed in the full Turn report. It shows one Summary event at a time, each under a large picture and with all its details, so that every one of them gets the Player's attention on its own.

It is a dialog over the [Campaign Screen](campaign-screen.md). It leads on to the full Turn report of the [Turn Report View](turn-report-view.md), from which the Player can reopen it later in the Turn.

The same dialog carries the Special events, with which the game tells its story.

# Glossary

| Term | Definition |
| --- | --- |
| Turn summary | The dialog that shows what an [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns) did, one [Summary event](#summary-events) at a time, shown after it only when it did something the Player must know. |
| Summary event | One thing an Advance turn did that the Turn summary [shows on its own](#summary-events), e.g. one Mission resolved or one new Mission site. |
| Event art | The picture at the top of the Turn summary that illustrates the Summary event shown. |
| Special event | A story beat that the GUI shows in the Turn summary's dialog when a [trigger](#special-events) of its own is met, rather than because an Advance turn did something, e.g. the welcome to a new Campaign. |

# Summary events

Each [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) created or Expired, each [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) resolved, each [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) completed or interrupted, and each [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) discovered is one Summary event. The Mission sites come first, as they do in the [Turn Report View](turn-report-view.md#sections). Each Summary event tells enough that the Player needs the full [Turn report](../../foundation/campaign-state.md#glossary) only for the rest, e.g. that of a Mission also tells which of its Agents have reached a new [Attribute level](../../mechanics/attributes.md#glossary).

An Expired Mission site alone does not bring up the Turn summary, because the [Situation panel](situation-panel.md#groups) already shows it. When the Turn summary is shown for another reason, it shows the Expired Mission sites as well.

The Player who goes on is led through every Summary event and then to the full Turn report, so that going on never skips one and always ends on the whole of what happened. The Player who wants none of it can leave at once.

# Links

A Summary event leads to where the Player acts on it. The Player who reads of a new [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can deploy to it at once, in the [Missions View](missions-view.md). The Player who reads the outcome of a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can [watch how it came about](turn-report-view.md#watching-the-tactical-combat-of-a-mission) if it was fought, and redo a Mission that they did not play. Both are offered where they cannot be overlooked. And when an [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) unlocks [Contracting](../../mechanics/agents-spec.md#assignments), the Player learns that this new work is started in the [Agents View](agents-view.md). The [View trail](../gui.md#glossary) leads back from each of them to the Summary event.

# Showing and dismissing

The Turn summary follows an [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns) that the Player made, and not a load, an undo, or a redo. Nor does it follow an Advance turn that [Autopilot](../../foundation/engine-contract.md#autopilot) made, so that a long run does not open one Turn summary for each. The one exception is a run of a single [Turn](../../foundation/engine-contract.md#player-actions-and-turns), so that letting Autopilot play one Turn reads like playing it.

After the [Redo of a Mission](../../mechanics/missions.md#redoing-a-mission) the Turn has ended anew, so the Turn summary follows again.

A reopened Turn summary shows the same Summary events with their current values, e.g. how long a new [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) will still be there.

# Special events

A Special event sets the scene or marks a turning point of the story, so it reads as a page of its own rather than as a report. Each comes from one SpecialEvent [GDR](../../foundation/core-concepts.md#game-build-and-content):

| Property | Meaning |
| --- | --- |
| `trigger` | When it is shown: `campaign_start`, as soon as the GUI first shows a [Campaign](../../foundation/core-concepts.md#campaign-and-session) just created, or `tutorial_intro`, right after it, to a Player who wants to be taught by the [Tutorials](../tutorials.md). No two SpecialEvent GDRs share one. |
| `title` | Its heading. |
| `text` | Its text, one paragraph. A phrase between double asterisks is drawn in a colour of its own, without the asterisks, e.g. `**Continuity**`, so that the name a story beat turns on stands out. |
| `points` | Optional, only for `tutorial_intro`: its points, in order. Each has a `heading`, a `text` of one or two sentences, and an `icon`, the drawing shown beside it: one of `agents`, `support`, `objective`, `bubble`, `records`, and `compendium`. |

The Special event of `campaign_start` also lets the Player choose whether to be taught by the [Tutorials](../tutorials.md), before play begins. A Campaign shows it once. Until the first [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns), the Player can read it again from the [Turn Report View](turn-report-view.md#turn-summary-button).

# Screenshot

The Turn Summary as the game draws it:

![Turn summary Screenshot](../../../../images/screens/turn-summary.png)

_Captured on 2026-12-28 02:17 UTC._

# TODOs

- TODO (later): A picture of [Event art](#glossary) for each kind of Summary event, in place of the placeholder, painted at twice the size it is shown at, so that it stays sharp on a display of twice the density.
