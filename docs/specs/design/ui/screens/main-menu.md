# Main Menu

| Metadata | Value |
| --- | --- |
| Spec ID | MENU |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Main menu screen of the graphical user interface is for, and why it offers Campaigns, Campaign saves, and the simulators the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The GUI opens at the [Main menu](../../foundation/campaign-lifecycle.md#glossary), where the [Session](../../foundation/core-concepts.md#campaign-and-session) has no [Current campaign](../../foundation/core-concepts.md#campaign-and-session). It keeps in view only what the Player comes for: starting a [Campaign](../../foundation/core-concepts.md#campaign-and-session), and going back to one. Everything else, e.g. the settings, waits one step away.

The Main menu is one of the screens that the [Graphical User Interface](../gui.md) lists, and it is drawn as [Visual Design](../visual-design.md) says.

# Glossary

| Term | Definition |
| --- | --- |
| Simulators dialog | The dialog of the [Main menu](../../foundation/campaign-lifecycle.md#glossary) that offers the screens on which the Game designer tries parts of the game apart from a [Campaign](../../foundation/core-concepts.md#campaign-and-session), e.g. the [Quick combat simulator](quick-combat-simulator.md#glossary). |

# Campaign saves

The [Campaign](../../foundation/core-concepts.md#campaign-and-session) just left is set apart from the others, so that going back to it takes one press. Writing a [Campaign save](../../foundation/engine-contract.md#persisted-data) of it takes one press too, because the status bar of the Campaign screen offers no way to save.

The Campaign saves are grouped by Campaign, and within one they stand in the order in which play reached them. The name of a Campaign is never cut short, so that the Player always reads which Campaign it is. Because deleting cannot be undone, the Player confirms each deletion first and is told how many Campaign saves it removes.

A Campaign save that the [Game build](../../foundation/core-concepts.md#game-build-and-content) rejects stays listed and is marked, so that the Player sees why it cannot be played and that deleting it is what remains to do with it. The Main menu names the Game build, so that a Player reporting a problem can say in which one it happened.

# New Campaign

Most Players want a new [Campaign](../../foundation/core-concepts.md#campaign-and-session) at once, so one press creates it, and what can be chosen about it is folded away: the preset, the [Preset edits](../../foundation/configuration.md#glossary), and the [Campaign seed](../../foundation/determinism-and-randomness.md#glossary). In place of a Campaign seed the Player can give a [Campaign setup seed](../../foundation/configuration.md#glossary), which settles the other choices too.

The Player is not asked for a name: the GUI names each Campaign it creates for the day it was created.

# Simulators

The simulators are tools of the Game designer, so one button stands for all of them and takes no more room as they grow in number. It opens the Simulators dialog, which offers the [Autopilot simulator](autopilot-simulator.md#glossary), the [Quick combat simulator](quick-combat-simulator.md#glossary), the [Combat simulator V2](combat-simulator-v2.md#glossary), the [Shooting simulator](shooting-simulator.md#glossary), the [Tactics simulator](tactics-simulator.md#glossary), and the [Test suite screen](test-suite-screen.md#glossary), each only while the Game designer has it shown. It also lists the [Tactical recordings](../tactical-recordings.md#glossary), so that a fight that was tried on one of these screens is found again where they are opened.

# Screenshot

The Main Menu as the game draws it:

![Main menu Screenshot](../../../../images/screens/main-menu.png)

_Captured on 2026-12-28 02:17 UTC._
