# Determinism and Randomness

| Metadata | Value |
| --- | --- |
| Spec ID | DETERM |
| Family | Foundation |
| Audience | Engine designer, AI designer, Implementer |
| Owns | The guarantee that a Campaign can be replayed exactly, how far it reaches, and what chance and unique identifiers are under it. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The guiding principle is that a [Campaign](core-concepts.md#campaign-and-session) can always be replayed: given the same starting point and the same [Player actions](engine-contract.md#player-actions-and-turns), exactly the same things happen, down to every random outcome. This is what makes undo, redo, and loading a [Campaign save](engine-contract.md#persisted-data) trustworthy: going back and making the same choices always leads to the same place.

The game still has chance, e.g. whether an attack hits. Chance stays reproducible because every random outcome derives from one value fixed when the Campaign is created, its Campaign seed, and from nothing outside [Campaign state](core-concepts.md#campaign-and-session), e.g. not the clock. The same test sorts unique identifiers into those replay must reproduce, e.g. an [Instance ID](campaign-instances.md#glossary), and those it need not, e.g. a [Campaign save ID](saves.md#identifiers). The promise holds across machines, but not across different implementations or [Game builds](core-concepts.md#game-build-and-content).

# Glossary

| Term | Definition |
| --- | --- |
| Campaign seed | The value from which every random outcome of one [Campaign](core-concepts.md#campaign-and-session) derives. It is set when the Campaign is created, supplied by the [Session controller](engine-contract.md#principals-and-access) or otherwise chosen by the engine, and never changes. It is [Campaign state](core-concepts.md#campaign-and-session) and is not [Player-visible information](engine-contract.md#api-surfaces). |
| Campaign-scoped identifier | A unique identifier that replaying the same [Player actions](engine-contract.md#player-actions-and-turns) from the same Campaign state must reproduce exactly. |
| Independent identifier | A unique identifier that deterministic replay of a Campaign need not reproduce, e.g. one identifying a stored record or a runtime operation. |

# Determinism

Given the same [Game build](core-concepts.md#game-build-and-content), the same initial [Campaign configuration](campaign-state.md#glossary), the same Campaign seed, and the same ordered Player actions, with the same changes of Campaign configuration between them, exactly the same things must happen. This holds whenever and in whichever [Session](core-concepts.md#campaign-and-session) each [Campaign](core-concepts.md#campaign-and-session) is played, and whether the Player actions are those of the [Session controller](engine-contract.md#principals-and-access) or of the [Autopilot AI](engine-contract.md#principals-and-access).

Looking at something, a rejected action, undo, and redo never change a later outcome by themselves, so play after undo, redo, or load goes on exactly as uninterrupted play would have. A change of Campaign configuration is the one exception, because it is not undone with the Player actions it followed: e.g., a Turn played again after undo under a different difficulty may unfold differently.

## Scope of the guarantee

Determinism is required across machines: no outcome may depend on the machine, operating system, or runtime that executes the Game build. E.g., a Campaign save made on one machine and loaded on another continues exactly as it would have on the first, given the same Player actions. It is not required across different Game builds, nor across different implementations of the game.

# Campaign seed

The Campaign seed is what lets a Campaign be created again: another Campaign with the same Campaign seed and the same new-Campaign setup, given the same Player actions, is the same Campaign. The Session controller may supply one, as short text that a person can type, and the engine chooses one otherwise. That choice is the only one the engine makes that need not be reproducible.

The Session controller can always read the Campaign seed, e.g. to share it. It is hidden from play all the same: together with the Game build it determines facts that the player may not know yet, so it is not [Player-visible information](engine-contract.md#api-surfaces), and an Autopilot AI never receives it.

# Random outcomes

Chance in a Campaign must behave like real chance to the player while staying reproducible for the engine. Every random outcome of a Campaign therefore has these qualities:

- **One source:** It derives from the Campaign seed, and from nothing outside Campaign state, e.g. not from the clock.
- **True to its stated chance:** Among Campaigns that differ only in their Campaign seed, it takes each of its possible values as often as the game says. E.g., an outcome with a stated chance of 60% occurs in 60% of such Campaigns, not in all of them or in none.
- **Independent:** The value of one random outcome says nothing about the value of another, unless the game makes one depend on the other on purpose, e.g. that only an attack that hits does damage. E.g., two attacks that each hit with a chance of 60% both hit with a chance of 36%, and do not always hit or miss together.
- **Bound to the Player actions:** Only the same ordered Player actions guarantee the same outcomes. After a different Player action, any later random outcome may differ, even one that has nothing to do with it. E.g., an attack misses; the player goes back, hires an [Agent](../mechanics/domain-model.md#agency-and-agents), and makes the same attack, which may now hit.

# Unique identifiers

Some identifiers name things inside the simulated world and must survive replay; others name things outside it, e.g. stored records, and need not. The test is whether replaying the same Player actions from the same Campaign state, including through undo and redo, must give the same identifier again. E.g., an [Instance ID](campaign-instances.md#glossary) is a Campaign-scoped identifier, because an Agent created again is the same Agent, while a [Campaign save ID](saves.md#identifiers) is an Independent identifier.
