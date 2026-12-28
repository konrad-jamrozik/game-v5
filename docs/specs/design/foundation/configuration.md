# Configuration

| Metadata | Value |
| --- | --- |
| Spec ID | CONFIG |
| Family | Foundation |
| Audience | Engine designer, UI designer, Implementer |
| Owns | Which kinds of setting exist and where each lives, what each setting means, which value of a setting applies, and what a Campaign setup seed is for. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The game is configurable, but not every setting applies all the time. Some settings belong to the player and apply to every [Campaign](core-concepts.md#campaign-and-session), e.g. volume and language. Some belong to one Campaign and shape how it plays, e.g. its starting money or a difficulty multiplier. Some last only as long as the current [Session](core-concepts.md#campaign-and-session) and govern access rather than play, e.g. [Dev mode](engine-contract.md#principals-and-access). These are, in order, [Global configuration](engine-contract.md#persisted-data), [Campaign configuration](campaign-state.md#glossary), and Session access settings.

Because a setting's value can come from more than one place, a configuration cascade decides which one applies: a value the player chose overrides the default the [Game build](core-concepts.md#game-build-and-content) supplies. A new Campaign starts from a Campaign configuration preset the player picks and may edit, and creation copies the result into the Campaign, so a later Game build never changes an existing Campaign. Once play begins, only the settings meant for it, e.g. difficulty, can still change.

# Glossary

| Term | Definition |
| --- | --- |
| Game build default preset | The one [Campaign configuration preset](game-data-records.md#glossary) that the [Game build](core-concepts.md#game-build-and-content) designates as selected when the player has selected no other. |
| Preset edit | A value the player sets before creating a [Campaign](core-concepts.md#campaign-and-session) to override one [Campaign configuration](campaign-state.md#glossary) value of one Campaign configuration preset. The [Session](core-concepts.md#campaign-and-session) holds it. |
| Campaign setup seed | One line of text from which a Campaign can be created again exactly as it was: it holds the [Campaign seed](determinism-and-randomness.md#glossary), the Campaign configuration preset, every Preset edit, and the [Game build](core-concepts.md#game-build-and-content) the Campaign was created with. |

# Kinds of setting

Settings differ in whom they serve and how long they last, so each kind lives in a different place and survives for a different time. Three kinds of setting are distinct, and only [Global configuration](engine-contract.md#persisted-data) and Campaign configuration take part in the [configuration cascade](#configuration-cascade).

| Kind | Examples | Where it lives | Persisted |
| --- | --- | --- | --- |
| Session access setting | E.g., Dev mode | Session | Never |
| [Global configuration](engine-contract.md#persisted-data) | E.g., Music volume, the Autosave limit | [Game storage](engine-contract.md#persisted-data) | Yes, one set |
| Campaign configuration | E.g., an investigation difficulty multiplier | [Campaign state](core-concepts.md#campaign-and-session), within each [Campaign save](engine-contract.md#persisted-data) | Yes, per Campaign |

# Global configuration

Global configuration belongs to the player and not to a [Campaign](core-concepts.md#campaign-and-session). It holds interface preferences, e.g. the volume of music and of Sounds, and settings that govern the engine without being read by the [Game rules](core-concepts.md#game-build-and-content), e.g. the [Autosave limit](saves.md#limits). It is read when a [Session](core-concepts.md#campaign-and-session) starts, so its settings apply at the [Main menu](campaign-lifecycle.md#glossary), before any Campaign is selected. Creating or loading a Campaign, undo, and redo leave it alone, and a change of a setting applies at once, outlasts the Session, and is not a [Player action](engine-contract.md#player-actions-and-turns).

Global configuration stores only values the player has set. A setting the player has not set follows the [Game build default](engine-contract.md#persisted-data), so a changed Game build default in a later [Game build](core-concepts.md#game-build-and-content) reaches it. A stored value that the Game build no longer accepts gives way to the Game build default, so that it never keeps the game from starting.

The [Autosave limit and the Autopilot Autosave limit](saves.md#limits) are the two settings that govern the engine: they set how many past [Turns](engine-contract.md#player-actions-and-turns) undo can reach back to.

# Campaign configuration presets

A new Campaign needs a value for every Campaign configuration value, and a player should not have to choose each one. So the Game build supplies one or more Campaign configuration presets, each of which is whole: it supplies a value for every Campaign configuration value, and presets do not combine.

What counts as Campaign configuration follows from that: a value is a Campaign configuration value if and only if the presets supply it, apart from their [`name`](#campaignconfiguration). Whatever no preset can change about a new Campaign is either a [GDR](core-concepts.md#game-build-and-content) serving [another purpose](game-data-records.md#purposes-of-gdrs), e.g. the [Attribute level](../mechanics/attributes.md#glossary) of a new [Agent](../mechanics/domain-model.md#agency-and-agents), or part of the Game rules. The [Campaign seed](determinism-and-randomness.md#campaign-seed) stands apart: it differs between Campaigns, yet no preset supplies it and no Preset edit sets it. It is given separately when a Campaign is created.

The Mechanics specification whose rules read a Campaign configuration value says what it means, whether it is adjustable during play, and what a change of it affects.

## CampaignConfiguration

A Campaign configuration preset is a GDR of [Type](core-concepts.md#data-modeling) CampaignConfiguration.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the preset, which an interface shows, e.g. "Standard". It is not a Campaign configuration value. |
| `starting_money`, `starting_funding`, `prologue` | The preset's value of the [starting money and the starting funding](../mechanics/economy-and-upgrades.md#campaign-configuration-values) and of the [Prologue](../mechanics/turn-advancement.md#prologue), i.e. of every Campaign configuration value there is. |

## Game build default preset

One GDR of Type ConfigurationParameters holds, in its property `default_preset`, the identifier of the Campaign configuration preset that is the Game build default preset. No preset says of itself that it is the default, so that the presets hold Campaign configuration values only.

# Configuration cascade

The configuration cascade gives every setting one effective value, according to the scope in which the setting applies.

| Setting scope     | Effective value                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------- |
| Global preference | A value stored in Global configuration overrides the Game build default.                    |
| New Campaign      | A Preset edit for the selected Campaign configuration preset overrides that preset's value. |
| Existing Campaign | Its own Campaign configuration applies, including changes made during play.                 |

Campaign creation settles every Campaign configuration value once and copies the result into the Campaign. Values are copied, not inherited: [Campaign state](core-concepts.md#campaign-and-session) holds no reference to the selected preset, so a later Game build that changes a preset never changes an existing Campaign, and a Campaign plays the same wherever its [Campaign save](engine-contract.md#persisted-data) is loaded.

# Preset selection and edits

Before creating a Campaign, the player selects one Campaign configuration preset and may edit its values. The preset selection and the Preset edits together are the new-Campaign setup. They are not [settings of any kind](#kinds-of-setting): the Session holds them for the next Campaign only, and they are never persisted.

Each preset has its own Preset edits, so the player can look at another preset and come back without losing any, and only those of the selected preset matter at creation. Once a Campaign is created, the new-Campaign setup starts over from the Game build default preset without Preset edits, so that the next Campaign is set up from scratch. A value may be left to the preset alone, so that no Preset edit can change it, e.g. the [Prologue](../mechanics/turn-advancement.md#prologue).

# Campaign setup seed

A Campaign seed alone recreates a Campaign only with the same new-Campaign setup, which the player would have to repeat by hand. A Campaign setup seed carries the whole setup, so that a Campaign reported by anyone, e.g. by a tool that played many Campaigns, can be created again from one line and played out the same way.

Every Campaign has one, which is settled at its creation and never changes. It is printable text that a player can copy and paste, and it is distinguishable from every Campaign seed, so that one field can take either. A Campaign created from it uses what it holds and ignores the new-Campaign setup. Because [the same Player actions give the same Campaign](determinism-and-randomness.md#determinism), the new Campaign then equals the one it came from for as long as it receives the same Player actions, e.g. those the same Autopilot AI makes.

This holds only within one Game build. A Campaign setup seed of another Game build still creates a Campaign, as long as its setup is still possible, and the player is told that the two may differ. Like the Campaign seed, a Campaign setup seed is not [Player-visible information](engine-contract.md#api-surfaces), and an [Autopilot AI](engine-contract.md#principals-and-access) never receives it.

# Changing Campaign configuration during play

Difficulty is represented by Campaign configuration. Players must be able to change difficulty during an ongoing Campaign without restarting it or enabling [Dev mode](engine-contract.md#principals-and-access), so the Campaign configuration values representing difficulty are adjustable during play. A value that has had its effect once the Campaign exists, e.g. its starting money, is fixed after creation.

- **Not a Player action:** A change stands outside the [Timeline](engine-contract.md#persisted-data). Undo and redo keep it, both within a Turn and [across Turns](timeline.md#autosave-navigation), and only [loading a Campaign save](saves.md#loading) replaces it, with the value that Campaign save holds.
- **Only for what comes after:** A change affects only what is calculated after it. It never rewrites a [World state](engine-contract.md#player-actions-and-turns) that already exists, including that of an [Undone action](timeline.md#glossary), nor anything the [History](campaign-state.md#glossary) holds.

# TODOs

- TODO: Define the inventory of Campaign configuration values that are adjustable during play, e.g. the values representing difficulty, and the Mechanics specification that introduces each. The values that exist so far, i.e. [starting money and starting funding](../mechanics/economy-and-upgrades.md#campaign-configuration-values) and the [Prologue](../mechanics/turn-advancement.md#prologue), are all fixed after Campaign creation, so none is adjustable during play.
- TODO (later): Allow Campaign-specific overrides of Global configuration preferences, see [Global configuration](#global-configuration).
- TODO (later): Store a selected preset or Preset edits beyond the Session, e.g. a player-saved custom preset or a remembered last selection, see [Preset selection and edits](#preset-selection-and-edits).
