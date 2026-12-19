# Saves

| Metadata | Value |
| --- | --- |
| Spec ID | SAVES |
| Family | Foundation |
| Audience | Engine designer, UI designer, Implementer |
| Owns | What a Campaign save is, which Campaign saves the player makes and which the engine writes itself and why, how long each is kept, and which Game builds can load one. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Campaign](core-concepts.md#campaign-and-session) outlives the [Session](core-concepts.md#campaign-and-session) it is played in only through its [Campaign saves](engine-contract.md#persisted-data). A Campaign save is a persisted copy of one Campaign's [Campaign state](core-concepts.md#campaign-and-session), with its [Timeline](engine-contract.md#persisted-data) and its [Current world state](engine-contract.md#player-actions-and-turns), as the [Engine Contract](engine-contract.md) defines it. Loading it lets play continue exactly as if it had never stopped.

Campaign saves come from two sources. The player saves on request, to keep a place in play to come back to. The engine writes Autosaves by itself, so that play can resume even after the game stops unexpectedly, and so that undo can reach back across recent [Turns](engine-contract.md#player-actions-and-turns).

A [Game build](core-concepts.md#game-build-and-content) loads a Campaign save written by a different Game build only when both have the same Save format, so a Campaign stays playable across every change of the game that leaves its Campaign saves readable.

# Glossary

## Identifiers

The identifiers of [Campaigns](core-concepts.md#campaign-and-session) and their [Campaign saves](engine-contract.md#persisted-data).

| Term | Definition |
| --- | --- |
| Campaign ID | The [Independent identifier](determinism-and-randomness.md#glossary) identifying one Campaign, assigned when the Campaign is created and shared by every Campaign save of that Campaign. It is not [Campaign state](core-concepts.md#campaign-and-session), and the [Game rules](core-concepts.md#game-build-and-content) never read it. |
| Campaign save ID | The Independent identifier identifying one Campaign save, assigned when that Campaign save is created. |
| Campaign name | The text by which an interface names one Campaign to the player, e.g. "Campaign 2026-11-27 #2". The [Session controller](engine-contract.md#principals-and-access) may supply it when it creates the Campaign. It is fixed at creation and shared by every Campaign save of that Campaign. Like the Campaign ID it lies outside Campaign state, but it need not be unique. |

## Autosave kinds

The Campaign saves the engine writes itself.

| Term | Definition |
| --- | --- |
| Autosave | A Campaign save that the engine [writes](#autosaves) without a save request from the [Session controller](engine-contract.md#principals-and-access). |
| Current Autosave | The Autosave holding the Campaign state the Campaign has now, with the [World state](engine-contract.md#player-actions-and-turns) it is at, kept up to date at all times so that play can resume after the [Session](core-concepts.md#campaign-and-session) ends for whatever reason. |
| Turn-end Autosave | The Autosave holding the [Turn-end state](engine-contract.md#player-actions-and-turns) of one [Turn](engine-contract.md#player-actions-and-turns), written when the player ends the Turn. |
| Autopilot Autosave | The Autosave holding the Turn-end state of one Turn that an [Autopilot AI](engine-contract.md#principals-and-access) ended during an [Autopilot engagement](engine-contract.md#autopilot). |
| Engagement Autosave | The Autosave holding the World state in which the most recent [Autopilot engagement](engine-contract.md#autopilot) began. |
| Disengagement Autosave | The Autosave holding the World state in which the most recent Autopilot engagement ended. |

## Limits

The bounds on Campaign saves.

| Term | Definition |
| --- | --- |
| Save size limit | The maximum size of one Campaign save, fixed by the [Game build](core-concepts.md#game-build-and-content). |
| Autosave limit | The number of Turns whose Turn-end Autosave is kept for one Campaign. It is a setting in [Global configuration](engine-contract.md#persisted-data). |
| Autopilot Autosave limit | The number of Turns whose Autopilot Autosave is kept for one Campaign. It is a setting in Global configuration. |
| Save format | A whole number, fixed by the Game build, that names how the Game build writes and reads Campaign saves and so bounds which Game builds [load](#game-build-compatibility) a Campaign save. Every Campaign save records the Save format of the Game build that wrote it. |

# Campaign save contents

A Campaign save holds everything needed to continue its Campaign from one [World state](engine-contract.md#player-actions-and-turns), and nothing of the Session that wrote it. It holds the [Campaign state](campaign-state.md#campaign-state-composition) whole, so what was undone can still be redone after loading. Its saved World state is the one that was current when it was written.

One Campaign may have several Campaign saves, e.g. one from before a risky decision and another from after it. They share its Campaign ID, by which they are recognized as belonging together. Two Campaigns created alike and played alike have equal Campaign state, and are still two Campaigns with a Campaign ID each.

# Saving

Saving captures the [Current campaign](core-concepts.md#campaign-and-session) as it stands. It is possible at every World state, including in the middle of a Turn, and it is not a [Player action](engine-contract.md#player-actions-and-turns).

Saving again at a place in play that the player has saved before replaces that Campaign save instead of adding another, so that saving twice leaves no duplicate. Saving anywhere else never changes an earlier Campaign save, so every earlier line of play stays intact without the player having to take care of it.

# Loading

Loading replaces whatever the Session is playing with the Campaign that a Campaign save holds, at its saved World state, including its [Campaign configuration](campaign-state.md#glossary). [Autosave navigation](timeline.md#autosave-navigation) is the one exception: it loads an Autosave and keeps the Campaign configuration that the Session has. Loading is a new [Campaign selection](campaign-lifecycle.md#campaign-selection), so no Autopilot engagement and no [Dev mode](engine-contract.md#principals-and-access) carries over.

A load or a save that fails changes nothing, and the player is told why.

# Autosaves

Each Autosave kind answers a different wish to return to a place in play. Only the engine writes an Autosave, but the player can load and delete one like any other Campaign save.

| Autosave | What it is for | Kept |
| --- | --- | --- |
| Current Autosave | Resuming play where it was, however the Session ended. | One for each Campaign |
| Turn-end Autosave | Going back to the end of a Turn the player played. | One for each of the most recent Turns, up to the Autosave limit |
| Autopilot Autosave | Going back to the end of a Turn the Autopilot AI played. | One for each of the most recent Turns, up to the Autopilot Autosave limit |
| Engagement Autosave | Going back to before [Autopilot](engine-contract.md#autopilot) took over. | One for each Campaign |
| Disengagement Autosave | Going forward again to where Autopilot stopped. | One for each Campaign |

One further Autosave, and the removal of the Autosaves of abandoned play, belong to [Autosave navigation](timeline.md#autosave-navigation).

The Current Autosave follows every change of the Campaign at once, e.g. each Player action, an undo, or a change of Campaign configuration, and no setting turns it off. An Autosave that cannot be written never holds up play; the player is only told. A Current Autosave that cannot be written is removed rather than left behind, because the player would otherwise resume from an earlier place without knowing it.

Autopilot Autosaves are a kind of their own, with a limit of their own, so that the Turns an Autopilot AI plays, which can be many, never displace those the player played.

# Deleting Campaign saves

Deleting removes Campaign saves for good. It is how the player discards a line of play, a whole Campaign they no longer want, or a Campaign save that can no longer be loaded, e.g. one of another Save format. The Campaign saves of the Current campaign cannot be deleted, so that the Campaign being played always keeps its Current Autosave; the player closes the Campaign first.

# Save size limit

The Save size limit is a safety measure against unbounded storage use, not a gameplay rule. A Campaign save that would exceed it is not written. No part of Campaign state, e.g. the [History](campaign-state.md#glossary) or the Timeline, is ever left out to make a Campaign save fit, because a Campaign loaded without it would not continue as it was.

# Game build compatibility

A Game build loads every Campaign save of its own Save format, whichever Game build wrote it, so that the player keeps playing a Campaign while the game changes around it, e.g. when only a screen changes. It rejects a Campaign save of any other Save format; Campaign saves are not migrated from one Save format to another.

A Game build gets a new Save format whenever loading a Campaign save of the previous one would not give the World state that was saved, e.g. because the Campaign state gains a [Property](core-concepts.md#data-modeling), or because a Player action that the saved Timeline holds would now have another effect. A change that only later Player actions and Turns feel needs no new Save format: the loaded Campaign continues under the changed rule.
