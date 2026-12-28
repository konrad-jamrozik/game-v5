# Developer Access

| Metadata | Value |
| --- | --- |
| Spec ID | DEV |
| Family | Foundation |
| Audience | Engine designer, Implementer |
| Owns | Which powers beyond ordinary play the Session controller has, what each is for, and what keeps them apart from ordinary play. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Building and testing a game needs ways around its own rules: seeing what the player cannot, and setting up a situation by hand instead of playing toward it. Developer access gives the [Session controller](engine-contract.md#principals-and-access) these powers through [Developer API](engine-contract.md#api-surfaces), on top of the [Engine Contract](engine-contract.md).

The guiding principle is that these powers stay apart from ordinary play. They are available only while [Dev mode](engine-contract.md#principals-and-access) is enabled, [Player API](engine-contract.md#api-surfaces) still exposes only [Player-visible information](engine-contract.md#api-surfaces), and an [Autopilot AI](engine-contract.md#principals-and-access) never reaches Developer API.

Some of the powers only look, e.g. inspection of the full [Campaign state](core-concepts.md#campaign-and-session), or a [Developer tool](engine-contract.md#api-surfaces), which tries a part of the rules on inputs made up for it. Only a [Player cheat action](engine-contract.md#player-actions-and-turns) changes the [Campaign](core-concepts.md#campaign-and-session), and it is an ordinary [Player action](engine-contract.md#player-actions-and-turns) in every other respect, which undo and redo treat like any other.

# Dev mode

[Dev mode](engine-contract.md#principals-and-access) is the switch that keeps [Developer API](engine-contract.md#api-surfaces) apart from ordinary play. It belongs to the [Session](core-concepts.md#campaign-and-session) and to the [Current campaign](core-concepts.md#campaign-and-session) it was enabled for: a Session starts with it disabled, and every change of the [Campaign selection](campaign-lifecycle.md#campaign-selection) disables it again, while undo and redo, also [across Turns](timeline.md#autosave-navigation), leave it as it is. [Autopilot](engine-contract.md#autopilot) may be engaged while Dev mode is enabled, but [Developer API waits until Autopilot is disengaged](autopilot.md#autopilot-lifecycle-and-concurrency).

# Inspection contract

Full [Campaign state](core-concepts.md#campaign-and-session) inspection shows the [Session controller](engine-contract.md#principals-and-access) what [Player API](engine-contract.md#api-surfaces) hides. It changes nothing, and it presents each [Campaign instance](core-concepts.md#campaign-instances) by its [four properties](campaign-instances.md#campaign-instance-structure), so that everything in the world reads the same way.

# Player cheat actions

A [Player cheat action](engine-contract.md#player-actions-and-turns) changes Campaign state in a way ordinary play does not allow, e.g. adding money to set up a situation by hand instead of playing toward it. It is recorded in the [Timeline](engine-contract.md#persisted-data) like any other [Player action](engine-contract.md#player-actions-and-turns), so it can be undone and the [Campaign](core-concepts.md#campaign-and-session) can still be replayed.

It may break the rules of play but not the world: one that would leave the Campaign in a state that could never be valid is rejected, e.g. one that takes away more money than there is. A Player cheat action therefore never ends a Campaign.

# Random outcome overrides

A random outcome override fixes a random outcome in advance, so that whoever tests the game can see any outcome at will, without playing until chance brings it. The Session controller names a random outcome and one of its possible values, and when that random outcome is next decided, it takes that value instead of one derived from the [Campaign seed](determinism-and-randomness.md#glossary). E.g., the Session controller fixes how much progress the next Investigation of a Lead requires, and then starts it. It reaches what the Campaign itself leaves to chance, but not what is decided within a fight that has a seed of its own, e.g. the Tactical combat of a Mission.

An override is a [Player cheat action](#player-cheat-actions), so [Determinism](determinism-and-randomness.md#determinism) still holds: replaying the same Player actions replays the same overrides.

# Developer tools

A tool that studies the game, e.g. one that balances [GDR](core-concepts.md#game-build-and-content) values, is only as good as its agreement with play: a result computed by different code than the Campaign runs says nothing about the Campaign. A [Developer tool](engine-contract.md#api-surfaces) therefore runs a part of the [Game rules](core-concepts.md#game-build-and-content) itself, never a copy or an approximation of it, on inputs its caller supplies. Given the inputs that play gave that part, it produces what play produced.

It changes nothing in the Current campaign and uses up none of its chance: the random outcomes it needs derive from a seed of its own. It reads the Current campaign only where its caller asks for that, e.g. to try out a fight with an Agent as they are now.

# Revealed presentation

Checking game data in play needs seeing all of it at once, e.g. reading every Compendium article or every Lead without playing until each is revealed. A user interface therefore offers Reveal hidden content, under which it presents the Current campaign as though everything that waits to be revealed had been, each thing in the place and manner in which it would then appear.

It shows only what play can reveal. A value that never becomes [Player-visible](player-api.md#player-visible-information) stays hidden, e.g. the condition under which a [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can appear. It is a matter of presentation alone: Campaign state does not change, and what is only revealed this way cannot be acted on, e.g. an undiscovered Lead cannot be investigated. It belongs to the user interface, so no [Campaign save](engine-contract.md#persisted-data) holds it, and it is in effect only while Dev mode is enabled and Autopilot is not engaged.

# TODOs

- TODO: Define the terms of the [Inspection contract](#inspection-contract) without duplicating shared definitions, and add them to the Glossary.
- TODO: State which further [Player cheat actions](#player-cheat-actions) are needed beyond adding money and adding Agents.
