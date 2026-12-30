# Campaign Lifecycle

| Metadata | Value |
| --- | --- |
| Spec ID | LIFE |
| Family | Foundation |
| Audience | Engine designer, UI designer, AI designer, Implementer |
| Owns | What a Session is as opposed to a Campaign, how a Session comes to play a Campaign, and how it ceases to. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Running the game and playing a [Campaign](core-concepts.md#campaign-and-session) are separate things. A [Session](core-concepts.md#campaign-and-session) is one run of the game, from start to exit, while a Campaign is a playthrough that can span many Sessions through its [Campaign saves](engine-contract.md#persisted-data). The game starts at the Main menu, where the Session has no [Current campaign](core-concepts.md#campaign-and-session), and where the player can do only what needs none, e.g. create a Campaign or load a Campaign save.

A Session plays at most one Campaign at a time, its Current campaign. Creating a Campaign or loading a Campaign save selects it, and closing it returns the Session to the Main menu; this Campaign selection changes on request only. [Nothing a Session holds is persisted](engine-contract.md#data-ownership), so every new Session starts at the Main menu again.

# Glossary

| Term | Definition |
| --- | --- |
| Campaign selection | The [Session](core-concepts.md#campaign-and-session)'s choice of [Current campaign](core-concepts.md#campaign-and-session), made by a successful campaign creation or load and ended by closure or by another selection. |
| Main menu | The state of a Session that has no Current campaign; e.g., a newly opened Session is at the Main menu. |

# Session lifecycle

A Session starts when the game starts and ends when the game exits. A newly opened Session is at the Main menu, with no Current campaign and [Dev mode](engine-contract.md#principals-and-access) disabled.

![The game starts, and the Session is at the Main menu, with no Current campaign. A line "create or load" leads to the Current campaign, i.e. the Session plays it, a loop "create or load another" replaces it, and a line "close" leads back to the Main menu. From both, a line leads to the end, where the game exits: the Session ends, and nothing it holds is persisted.](../../../images/visuals/campaign-lifecycle/session.svg 'A Session goes back and forth between the Main menu and a Current campaign. Only the exit of the game ends it.')

# Campaign selection

The Campaign selection decides which [Campaign](core-concepts.md#campaign-and-session), if any, the Session is playing. It changes in three ways:

- **Create:** a new Campaign, made from the current [Game build](core-concepts.md#game-build-and-content) and the new-Campaign setup, becomes the Current campaign. It may be given a [Campaign name](saves.md#identifiers).
- **Load:** the Campaign of a [Campaign save](engine-contract.md#persisted-data) becomes the Current campaign, [as the Campaign save holds it](saves.md#loading).
- **Close:** the Session returns to the Main menu.

Closing or replacing the Current campaign writes no Campaign save and loses no progress, because its [Current Autosave](saves.md#autosave-kinds) already holds its [Current world state](engine-contract.md#player-actions-and-turns). Each of the three disables Dev mode, so that its powers stay apart from ordinary play. A create or a load that fails leaves the Session exactly as it was, including its Current campaign.
