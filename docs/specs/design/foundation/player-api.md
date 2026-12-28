# Player API

| Metadata | Value |
| --- | --- |
| Spec ID | PAPI |
| Family | Foundation |
| Audience | Engine designer, UI designer, AI designer, Implementer |
| Owns | Where the boundary lies between what the player may know of a Campaign and what stays hidden, and what whoever plays can rely on when acting. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A player knows only what the game chooses to show, and acts only through the moves the game offers. That holds whoever is playing, e.g. a human at a graphical interface or an [Autopilot AI](engine-contract.md#principals-and-access), and on every channel the engine answers through, not only in query results.

[Player API](engine-contract.md#api-surfaces) is the [API surface](engine-contract.md#api-hierarchy) where this happens. Three rules shape it: a value is hidden unless the game shows it on purpose; a gameplay action happens completely or is rejected and changes nothing; and no answer, error, or identifier reveals what the queries hide.

# Player-visible information

Hiding is the default. [Player-visible information](engine-contract.md#api-surfaces) is what the engine shows an ordinary player on purpose, some of it only once play has revealed it, e.g. a discovered Lead. The specification of a system that keeps something from the player says what it hides and why.

What is shown depends on the [Campaign](core-concepts.md#campaign-and-session) alone and not on who asks: the [Session controller](engine-contract.md#principals-and-access) and an [Autopilot AI](engine-contract.md#principals-and-access) get the same answer to the same question, and [Dev mode](engine-contract.md#principals-and-access) changes nothing about it.

# Gameplay actions

A gameplay action is a move of the game, e.g. assigning Agents or purchasing an Upgrade. The Mechanics specification that owns it says what it is for and what it changes. One that succeeds is one [Player action](engine-contract.md#player-actions-and-turns), and one that is rejected [changes nothing](engine-contract.md#world-state-integrity) and tells the player why.

# Action results

A caller that makes many gameplay actions in a row, e.g. an Autopilot AI playing a [Turn](engine-contract.md#player-actions-and-turns), needs to know after each one how the world now stands. Reading the whole [Current world state](engine-contract.md#player-actions-and-turns) again every time costs work in proportion to the size of the Campaign, so each successful gameplay action returns what it changed: everything whose Player-visible information is now different, also where it changed only because something it is calculated from did, and nothing that stayed the same. A caller that keeps its view of the world up to date this way always sees what the queries would show it.

[Advance turn](engine-contract.md#player-actions-and-turns) is the exception. It changes nearly everything, so a caller reads the world again after it.

# Action preview

An interface needs to know whether a gameplay action would succeed before it offers it, e.g. to enable a button only when pressing it would succeed, and it must not repeat the rules of the game to find out. So [Player API](engine-contract.md#api-surfaces) also answers that question without acting. The answer agrees with the action itself: what is said to succeed does succeed, and otherwise the reason given is the one the action would be rejected with. It reveals no more than trying the action would.

# Information boundary

The boundary of Player-visible information applies to every channel through which Player API returns information, not only to query results. E.g., the error for a rejected action must not give away a hidden value, and neither may an identifier or what undo reports. [Developer API](engine-contract.md#api-surfaces) is [the only path](engine-contract.md#api-hierarchy) to information that is not Player-visible information.

A [Campaign save](engine-contract.md#persisted-data) contains such information, and so does what a [fight at the end of a Turn](engine-contract.md#api-hierarchy) is fought from. Only the [Session controller](engine-contract.md#principals-and-access) handles them, and an Autopilot AI never receives either. The engine guarantees only what it supplies itself; it cannot keep a human from telling an Autopilot AI something outside the game.
