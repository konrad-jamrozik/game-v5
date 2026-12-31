# One-on-one Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | OSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the One-on-one simulator is for, how the two Combatants are set up on it, and what stands beside what, so that who is better and why read together. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Game designer often asks of two Combatants which is the better one and why, e.g. whether an Agent with ten Missions can take on a Lieutenant, or what a heavier Armor costs a weak one. The One-on-one simulator answers it on one screen: the two are set up side by side, their [Compared Stats](../../designer-tools/duels.md#glossary) stand line by line between them, and below these the counts of their [Duels](../../designer-tools/duels.md#glossary) tell who wins how often.

What a Duel is and how its counts come about is told by [Duels](../../designer-tools/duels.md). This screen says only what stands where and why.

It stands beside the [Shooting simulator](shooting-simulator.md), which measures one shot, and the [Combat simulator](combat-simulator.md), which shows whole fights of teams.

# Glossary

| Term | Definition |
| --- | --- |
| One-on-one simulator | The screen of the GUI on which the Game designer sets up two [Combatants](../../mechanics/domain-model.md#combatants) side by side, reads their [Compared Stats](../../designer-tools/duels.md#glossary), and has them fight Duels. |

# Opening the One-on-one simulator

The One-on-one simulator is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

# Layout

What the Game designer changes and what it does stand in one view, so that the effect of a change is seen without looking away. The first Combatant stands on the left and the second on the right, and the Compared Stats stand between them. The Duels stand below all three, because they are fought only on request and take a moment.

# Setting up a Combatant

Each column opens with the [Combatant archetype](../../mechanics/attributes.md#glossary) of its Combatant, and for the AgentArchetype with the number of Missions that the [Agent](../../mechanics/domain-model.md#agency-and-agents) has survived, because a Combatant is mostly asked about as one of those. Below it stand the twelve [Attribute levels](../../mechanics/attributes.md#glossary), each as its word and its number in the colour of its range, as on every screen, so that one that was set otherwise is seen at once. Then come the Weapon, the Armor, the [Explosives](../../mechanics/tactical-combat.md#blasts), the [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant), and the [Health](../../mechanics/attributes.md#glossary) that the Combatant has left. A choice of another Combatant archetype sets all of them to what it gives.

# Compared Stats

Each line holds one [Stat](../../mechanics/attributes.md#glossary), its value for each of the two on their side, and a bar from the middle toward each side, so that the better of the two is seen from afar. Where less is better, e.g. the Reaction time, the line says so. Every change of a setup shows in the lines at once.

# Duels

The [Duel distance](../../designer-tools/duels.md#glossary), the [Combat mode](../../mechanics/tactical-combat.md#play), and how many Duels are fought stand together with the button that fights them, because together they make one request. While they are fought, the screen tells how many are done. Then it shows how many each Combatant won, how many neither won, and how long a won [Duel](../../designer-tools/duels.md#glossary) took on average. Beside the counts it says who played, i.e. the Tactical AI on both sides, in which Combat mode, and whether with the game as it is or with a [Variant](../../foundation/variants.md#glossary), so that a count is never read for another.

The counts belong to the setup with which they were fought. Once a setup changes, they are marked as old until the Duels are fought again, so that nobody reads them as the counts of the new setup.

# Values

The Duels and the Compared Stats follow [the Variant that is tried](main-menu.md#the-variant-that-is-tried), which the screen names. Both setups, the Duel distance, the Combat mode, and how many Duels are fought are kept for the next [Session](../../foundation/core-concepts.md#campaign-and-session) in a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting of the screen's own, so that a comparison is taken up where it was left.

# Screenshot

The One-on-one simulator as the game draws it:

![One-on-one simulator Screenshot](../../../../images/screens/one-on-one-simulator.png)

_Captured on 2026-12-31 12:58 UTC._

# TODOs

- TODO (decide): Whether a Duel can be watched on a [Map view](combat-simulator.md#glossary), as a fight of the [Test Suite Screen](test-suite-screen.md) is, so that the Game designer sees why a count came out as it did.
