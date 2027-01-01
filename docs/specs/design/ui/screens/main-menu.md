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
| Simulators dialog | The dialog of the [Main menu](../../foundation/campaign-lifecycle.md#glossary) that offers the screens on which the Game designer tries parts of the game apart from a [Campaign](../../foundation/core-concepts.md#campaign-and-session), e.g. the [Combat simulator](combat-simulator.md#glossary). |

# Campaign saves

The [Campaign](../../foundation/core-concepts.md#campaign-and-session) just left is set apart from the others, so that going back to it takes one press. Writing a [Campaign save](../../foundation/engine-contract.md#persisted-data) of it takes one press too, because the status bar of the Campaign screen offers no way to save.

The Campaign saves are grouped by Campaign, and within one they stand in the order in which play reached them. The name of a Campaign is never cut short, so that the Player always reads which Campaign it is. Because deleting cannot be undone, the Player confirms each deletion first and is told how many Campaign saves it removes.

A Campaign save that the [Game build](../../foundation/core-concepts.md#game-build-and-content) rejects stays listed and is marked, so that the Player sees why it cannot be played and that deleting it is what remains to do with it. The Main menu names the Game build, so that a Player reporting a problem can say in which one it happened.

# New Campaign

Most Players want a new [Campaign](../../foundation/core-concepts.md#campaign-and-session) at once, so one press creates it, and what can be chosen about it is folded away: the preset, the [Preset edits](../../foundation/configuration.md#glossary), and the [Campaign seed](../../foundation/determinism-and-randomness.md#glossary). In place of a Campaign seed the Player can give a [Campaign setup seed](../../foundation/configuration.md#glossary), which settles the other choices too.

The Player is not asked for a name: the GUI names each Campaign it creates for the day it was created.

# Simulators

The simulators are tools of the Game designer, so one button stands for all of them and takes no more room as they grow in number. It opens the Simulators dialog, which offers the [Autopilot simulator](autopilot-simulator.md#glossary), the [Combat rating viewer](combat-rating-viewer.md#glossary), the [Combat simulator](combat-simulator.md#glossary), the [Demolition simulator](combat-simulator.md#glossary), the [One-on-one simulator](one-on-one-simulator.md#glossary), the [Shooting simulator](shooting-simulator.md#glossary), the [Tactics simulator](tactics-simulator.md#glossary), the [Test suite screen](test-suite-screen.md#glossary), and the [Values screen](values-screen.md#glossary). It also lists the [Tactical recordings](../tactical-recordings.md#glossary), so that a fight that was tried on one of these screens is found again where they are opened.

A Player has no use for them, and only the Game designer who has asked for them sees a way to them. So the button shows only while two things are on: one [Global configuration](../../foundation/engine-contract.md#persisted-data) setting for all of them, which is off by default and stands among the [developer tools](../gui.md#developer-tools), and [Dev mode](../../foundation/engine-contract.md#principals-and-access). A test, or a developer at work on a simulator, must reach it with neither, so the address at which the game is opened can name each of them.

## The Variant that is tried

A value that looks right for a single shot may be wrong for a whole fight, and a value that looks right for a fight may be wrong for a whole [Campaign](../../foundation/core-concepts.md#campaign-and-session). So every simulator offers the same list of [Variants](../../foundation/variants.md#glossary), with the game as it is at its head, and what is chosen on one of them holds for all.

- **Changing a value:** where a simulator shows values that can be changed, a changed one becomes part of the [Variant](../../foundation/variants.md#glossary) that is tried, and holds for everything that begins from then on. What is under way goes on as it began.
- **Keeping it:** the Game designer gives the Variant a name and a reason to keep it. It is then in the list on every later visit, and in the [folder](../tactical-recordings.md#folder), where whoever works for them finds it by its name. A Variant that somebody else wrote into the folder is in the list as well.
- **Never by accident:** every simulator always shows which Variant is tried, so that nobody takes it for the game as it is. The game itself is never played with one.
- **A fight keeps its own:** a fight that is opened again, e.g. from a [Tactical recording](../tactical-recordings.md#glossary), is shown with [the Variant that it was fought with](../../foundation/variants.md#the-same-variant-for-everybody), and the screen names it.

# Screenshot

The Main Menu as the game draws it:

![Main menu Screenshot](../../../../images/screens/main-menu.png)

_Captured on 2026-12-28 02:17 UTC._
