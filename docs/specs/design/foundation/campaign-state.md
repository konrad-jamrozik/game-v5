# Campaign State

| Metadata | Value |
| --- | --- |
| Spec ID | CSTATE |
| Family | Foundation |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What Campaign state is made of, which parts of it the Game rules read, and what a new Campaign starts with. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Each [Campaign](core-concepts.md#campaign-and-session) has its own world, its own past, and its own settings, e.g. its Agents, the Missions it has fought, and its starting money. Together with what undo needs, these are its [Campaign state](core-concepts.md#campaign-and-session), and a Campaign save holds exactly that. Campaign State builds on Core Concepts: Core Concepts says what Campaign state is, and Campaign State says what it is made of.

Campaign state is organized by what changes it. Each Player action of the current Turn adds a World state to the Timeline, and undo and redo only choose which World state is current; a thing that leaves play stays in the World state, set apart from what is still in play. Ending a Turn writes the History, which nothing within a Turn can change. The Campaign configuration holds the settings, of which play may adjust only a few, and no change to it rewrites a World state that already exists.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Live world state | The part of a [World state](engine-contract.md#player-actions-and-turns) other than its Retired world state: every [Campaign instance](core-concepts.md#campaign-instances) still in play, and every other value of the world, e.g. the turn number. | Active world state |
| Retired world state | The part of a World state holding what can no longer change: every Campaign instance that has left play, e.g. a Killed Agent or an Expired Mission site, each with every property at its final value, and every fact that a specification records once and for the rest of the Campaign, e.g. that something was discovered. | Archived; archival; became historical; deconstructed; destroyed. Legitimate destruction mechanics remain valid, and leaving play does not replace named lifecycle states, e.g. Killed and Completed. |
| History | The component of [Campaign state](core-concepts.md#campaign-and-session) that keeps the ended [Turns](engine-contract.md#player-actions-and-turns) of the [Campaign](core-concepts.md#campaign-and-session), from its start: a record of each ended Turn and the past values that charts show. | World history. Participation history and Git history remain valid. |
| Campaign configuration | The component of Campaign state containing the campaign-specific parameters that campaign creation sets and that the [Game rules](core-concepts.md#game-build-and-content) read to select or adjust how the game plays. Each parameter is either [adjustable during play](configuration.md#changing-campaign-configuration-during-play) or fixed after creation. | Scenario, naming campaign setup; scenario GDR; scenario setup. Unrelated uses of "configuration" remain valid. |
| Turn report | The component of Campaign state describing what the most recent committed [Advance turn](engine-contract.md#player-actions-and-turns) did, i.e. the Turn advancement from the previous Turn to the current one, e.g. each Mission it resolved and how that Mission went. The first Turn of a Campaign has no Turn report. |  |

# Campaign state composition

Campaign state is [one part of the data the engine keeps](engine-contract.md#data-ownership), and it has the following conceptual hierarchy.

```text
Campaign state
├── Timeline (of the current Turn)
│   ├── Turn-start state (a World state)
│   └── Timeline entries (zero or more)
│       └── Timeline entry
│           ├── Player action
│           └── World state that Player action produced
├── Timeline pointer
├── History
│   ├── History entries (one for each ended Turn)
│   └── Turn series
├── Campaign configuration
└── Turn report (none in the first Turn)

World state
├── Live world state
└── Retired world state
```

[Timeline](timeline.md) says how the first two parts let the player undo, [History and Turn Report](world-history.md) what the History and the Turn report keep, and [Configuration](configuration.md) where the Campaign configuration comes from.

Every [Campaign instance](core-concepts.md#campaign-instances) is part of a World state, never of the History or of Campaign configuration. Every other value of the simulated world is part of the Live world state too, e.g. the [Campaign seed](determinism-and-randomness.md#campaign-seed). The hierarchy is conceptual and requires no storage layout; e.g., the engine need not store a full copy of each World state the Timeline holds.

# What the Game rules read

Every outcome of the [Game rules](core-concepts.md#game-build-and-content), i.e. whether a [Player action](engine-contract.md#player-actions-and-turns) is permitted and what it changes, depends only on the [Current world state](engine-contract.md#player-actions-and-turns), the History, the Campaign configuration, and the [GDRs](core-concepts.md#game-build-and-content) of the [Game build](core-concepts.md#game-build-and-content). What the player has undone therefore never affects what happens next, and neither does the Turn report, which only tells the player what happened.

# World state and History

A World state and the History divide the Campaign's world by when it can change. Whatever can change during a Turn belongs to the World state, so that undo reaches it; the History holds only what the end of a Turn writes, so undo within a Turn never has to.

- **Leaving play:** A Campaign instance that leaves play moves from the Live world state to the Retired world state, and it stays there in every later World state. It never moves into the History. Undo therefore brings back a Campaign instance that a Player action of the current Turn took out of play, e.g. a Dismissed Agent.
- **Facts that change during a Turn:** A value that the Game rules read and that can change during a Turn is part of the World state even when it is about the past; e.g., an Agent's Participation history, which grows when the player recalls the Agent from an Investigation.
- **The History changes only at the end of a Turn:** Only [Advance turn changes it](world-history.md#turn-report-and-history), so the History needs no pointer of its own.

# Campaign initialization

Every [Campaign](core-concepts.md#campaign-and-session) starts from data the [Game build](core-concepts.md#game-build-and-content) supplies and choices made before creation, and nothing else. The GDRs are only data: it is the Game rules that make the first World state from them.

A new Campaign stands at the start of its first Turn: its [Timeline](engine-contract.md#persisted-data) holds only the [Turn-start state](engine-contract.md#player-actions-and-turns), its History is empty, its Campaign configuration is settled, and it has no Turn report.
