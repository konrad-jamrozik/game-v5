# Autopilot

| Metadata | Value |
| --- | --- |
| Spec ID | AUTO |
| Family | Foundation |
| Audience | Engine designer, UI designer, AI designer, Implementer |
| Owns | What Autopilot is for, what bounds and ends an Autopilot engagement, and what an Autopilot AI may know. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Autopilot lets the player hand play over to an AI for a while and then take it back, e.g. to let an [Autopilot AI](engine-contract.md#principals-and-access) play out the next few [Turns](engine-contract.md#player-actions-and-turns). During each [Autopilot engagement](engine-contract.md#autopilot), the Autopilot AI plays the [Current campaign](core-concepts.md#campaign-and-session) through [Player API](engine-contract.md#api-surfaces) in place of the [Session controller](engine-contract.md#principals-and-access).

The guiding principle is that an Autopilot AI plays as an ordinary player would, and no further. It receives only [Player-visible information](engine-contract.md#api-surfaces), and it never learns when its Autopilot engagement will end. The Session controller fixes that end in advance as an Autopilot limit, and can disengage [Autopilot](engine-contract.md#autopilot) sooner. Nothing the Autopilot AI plans or observes outlives its Autopilot engagement: each one starts afresh from what the player can see of the [Campaign](core-concepts.md#campaign-and-session).

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Autopilot limit | The bound on an [Autopilot engagement](engine-contract.md#autopilot), fixed when [Autopilot](engine-contract.md#autopilot) is engaged: one [Player action](engine-contract.md#player-actions-and-turns) other than [Advance turn](engine-contract.md#player-actions-and-turns), the Player actions of the current [Turn](engine-contract.md#player-actions-and-turns), or a number of Turn advancements. | Delegation scope |
| Autopilot engagement ID | The [Independent identifier](determinism-and-randomness.md#glossary) identifying one Autopilot engagement, assigned when Autopilot is engaged. |  |
| Autopilot progress | The number of Player actions other than Advance turn and the number of Advance turn actions that have committed in the current Autopilot engagement, reported to the [Session controller](engine-contract.md#principals-and-access). The [Autopilot AI](engine-contract.md#principals-and-access) does not receive it. |  |

# Autopilot limits

The player hands over as much play as they want to, from a single step to many Turns. When the Session controller engages Autopilot for the [Current campaign](core-concepts.md#campaign-and-session), it chooses one of the Autopilot AIs that are available and one Autopilot limit, which then stays as it is. A [Session](core-concepts.md#campaign-and-session) has at most one Autopilot engagement at a time.

| Autopilot limit | The Autopilot AI plays until | Who ends the Turn |
| --- | --- | --- |
| One [Player action](engine-contract.md#player-actions-and-turns) | It has made one, or has nothing more to do in this [Turn](engine-contract.md#player-actions-and-turns). | The player |
| The Player actions of the current Turn | It has nothing more to do in this Turn. | The player |
| A number of Turn advancements | It has ended that many Turns. | The Autopilot AI |

An Autopilot AI ends each Turn it plays by requesting [Advance turn](engine-contract.md#player-actions-and-turns) once it has nothing more to do in it, as a player does, because it does not know its Autopilot limit. Where the Autopilot limit leaves the end of the Turn to the player, the engine withholds that Advance turn and hands play back instead. A withheld Advance turn changes nothing in the [Campaign](core-concepts.md#campaign-and-session).

# What an Autopilot AI receives

An Autopilot AI plays with what an ordinary player has: it makes [Player API](engine-contract.md#api-hierarchy) queries and actions, and the engine supplies it nothing beyond [Player-visible information](engine-contract.md#api-surfaces), e.g. no [Developer API](engine-contract.md#api-surfaces) result and no [Campaign save](engine-contract.md#persisted-data).

It is not told its Autopilot limit or its Autopilot progress, so it plays for the [Campaign](core-concepts.md#campaign-and-session) as a whole rather than toward the end of the Autopilot engagement, and it cannot end the Autopilot engagement itself. Nothing else carries over into an Autopilot engagement, e.g. nothing from an earlier one or from an Undone action.

# Autopilot lifecycle and concurrency

An Autopilot engagement ends for exactly one reason. The Session controller learns it together with the Autopilot progress, so that it can tell what the Autopilot AI did and why it stopped:

- **Limit reached:** the Autopilot AI played as much as its Autopilot limit allows.
- **Advance turn withheld:** the Autopilot AI was done with a Turn whose end the Autopilot limit leaves to the player. When it made no Player action before that, it had nothing more to do in this Turn.
- **Disengaged by controller:** the Session controller took play back.
- **Campaign ended:** the Campaign ended before the Autopilot limit was reached.
- **AI failed:** the Autopilot AI reported an error, made no valid action, or used up its execution budget. That budget is finite, so that an Autopilot AI that makes no progress cannot keep the player waiting forever.

Changes to a Campaign come from one source at a time. While Autopilot is engaged, the Session controller can watch the Campaign, change [Global configuration](engine-contract.md#persisted-data), and disengage Autopilot, but it cannot play alongside the Autopilot AI, undo, or use [Developer API](engine-contract.md#api-surfaces). Disengaging takes effect between two Player actions, so it never leaves one half done, and it neither ends the Turn nor undoes what the Autopilot AI did.

# TODOs

- TODO: Define how an Autopilot AI becomes available beyond those the [Game build](core-concepts.md#game-build-and-content) offers, e.g. whether the player can register one.
