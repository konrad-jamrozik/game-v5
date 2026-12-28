# Tutorials

| Metadata | Value |
| --- | --- |
| Spec ID | TUTOR |
| Family | UI |
| Audience | Content designer, UI designer, Implementer |
| Owns | How and why the graphical user interface teaches the Player: what the Tutorial intro and the Tutorial bubbles are for and how they should feel, when a Tutorial bubble is there, what the TutorialBubble GDRs mean, and where one may stand. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Player learns the game by playing it, so the GUI teaches only when the Player asks and never stops play to do it. Before the first Turn, a short Tutorial intro names what the Agency does and where to learn more. After that, each screen carries a few Tutorial bubbles, each beside one thing a new Player may not understand, and the Player selects one to read a few sentences about it. A bubble pulses until the Player has opened it, then stays dim for a few Turns so that the Player can read it again, and then disappears, so that a screen the Player has learned is left clean. What a bubble said stays in the [Compendium View](screens/compendium-view.md), and the [Compendium](../mechanics/compendium.md) holds the depth.

Tutorials belong to the [Graphical User Interface](gui.md) alone. They change no [Campaign state](../foundation/core-concepts.md#campaign-and-session), so a [Campaign](../foundation/core-concepts.md#campaign-and-session) plays the same with them or without them. What the Player has been taught belongs to the Player rather than to a Campaign, so it is kept in [Global configuration](../foundation/configuration.md#global-configuration): loading, undo, and other [Timeline](../foundation/timeline.md) navigation never bring a bubble back, but a new Campaign started with Tutorials on brings them all back.

# Glossary

| Term | Definition |
| --- | --- |
| Tutorial intro | The [Special event](screens/turn-summary.md#glossary) of `tutorial_intro`, which the GUI shows after the welcome of a new [Campaign](../foundation/core-concepts.md#campaign-and-session) while Tutorials on is true. |
| Tutorial bubble | A golden "?" beside one part of a screen, which the Player selects to read a short explanation of that part in its Tutorial note. |
| Tutorial note | The small popup that a Tutorial bubble opens, holding its explanation. |
| Tutorial anchor | The name of a part of a screen that a Tutorial bubble stands beside, e.g. `agents_view.exhaustion_column`. |
| Player Turn count | How many [Advance turns](../foundation/engine-contract.md#player-actions-and-turns) the Player has requested through the GUI, in every Campaign together. |
| Tutorial progress | Which Tutorial bubbles the Player has opened, each with the Player Turn count when it was first opened. |

# Tutorials settings

Whether the game teaches the Player is the Player's choice, made once and kept for every later Campaign, and so is how long a Tutorial bubble stays once read. Both are settings of [Global configuration](../foundation/configuration.md#global-configuration): Tutorials on, which the Player can also turn off at the welcome of a new Campaign, and Tutorial bubble lifetime. While Tutorials on is false, the GUI shows neither the Tutorial intro nor a Tutorial bubble, and nothing else changes.

Tutorial progress and the Player Turn count are kept there too, as values the GUI records rather than settings the Player sets. The Player Turn count counts what the Player has played and not the [Turns](../foundation/engine-contract.md#player-actions-and-turns) of one Campaign, so neither undo nor loading a [Campaign save](../foundation/engine-contract.md#persisted-data) takes it back. An [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) that [Autopilot](../foundation/engine-contract.md#autopilot) requested does not count, because the Player was not watching it.

The Player may start over at any time by emptying Tutorial progress, and a new Campaign with Tutorials on does the same.

# Tutorial intro

The Tutorial intro gives the Player the shape of the game in one page before the first Turn, so that the Player knows what to do first and where every later answer is. It is shown once for a Campaign, right after its welcome, and the Player can read it again until the first Turn has passed. It looks different from the story that the welcome tells, so that teaching reads apart from it, and it holds one live Tutorial bubble, so that the Player tries the thing that is described rather than looks at a picture of it.

# Tutorial bubbles

A Tutorial bubble offers help where the question arises without taking the Player's attention from play, so it is small, it pulses only until it has been read, and it opens nothing until the Player selects it. Its Tutorial note is short, says when the bubble will disappear, and leads to the [Compendium](../mechanics/compendium.md) for more. It never blocks play: the rest of the screen stays usable while it is open.

## TutorialBubble

Each Tutorial bubble is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TutorialBubble. A [Game build](../foundation/core-concepts.md#game-build-and-content) may supply any number of them, including none, and the Content designer writes and places them without a change to any rule or screen.

| Property | Meaning |
| --- | --- |
| `anchor` | The Tutorial anchor the bubble stands beside, one of [those the GUI offers](#tutorial-anchors). No two TutorialBubble GDRs have the same anchor. |
| `title` | The heading of its Tutorial note, e.g. "Exhaustion". |
| `text` | Its explanation, two or three sentences, as templated text with [Placeholders](../mechanics/compendium.md#placeholders) as in a Compendium article, so that it states no value of the game itself. |
| `article` | Optional: the identifier of the [Compendium article](../mechanics/compendium.md#glossary) its Tutorial note links to for more. |
| `visible_when` | Optional: a [Condition](../foundation/conditions.md) that must hold for the bubble to be shown, as for a [CompendiumArticle](../mechanics/compendium.md#compendiumarticle), so that a bubble about something the Player cannot use yet stays hidden, e.g. a bubble about Contracting until Contracting is unlocked. |

## Tutorial anchors

The GUI names the parts of its screens that a bubble may stand beside, so that game data places a bubble by name and a screen that changes its layout keeps its bubbles. Each screen offers only a few Tutorial anchors, so that its bubbles stay few enough to notice and none is beside something self-evident.

| Tutorial anchor | It stands beside |
| --- | --- |
| `tutorial_intro.bubble` | The point of the [Tutorial intro](#tutorial-intro) that describes the Tutorial bubbles. |
| `campaign_screen.panic` | The [Panic](../mechanics/domain-model.md#campaign-standing) of the Campaign on the [Campaign Screen](screens/campaign-screen.md). |
| `campaign_screen.advance_turn` | The button that advances the Turn. |
| `campaign_screen.operations` | The part of the [Side panel](gui.md#glossary) that opens the views in which the Player gives orders. |
| `campaign_screen.situation` | The [Situation panel](screens/situation-panel.md). |
| `agents_view.hire` | The button that hires Agents in the [Agents View](screens/agents-view.md). |
| `agents_view.assign_to` | The controls that give Agents an [Assignment](../mechanics/domain-model.md#agency-and-agents). |
| `agents_view.equip` | The button that equips Agents. |
| `agents_view.exhaustion_column` | The [exhaustion](../mechanics/agents-spec.md#condition-of-a-combatant) of the Agents in their table. |
| `missions_view.deploy_combat_rating` | The [Combat rating](../mechanics/combat.md#condition-and-strength-in-a-fight) of the Agents chosen for a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), against that of the Enemies, in the [Missions View](screens/missions-view.md). |

## When a bubble is there

A bubble is shown while the part of the screen it stands beside is shown, unless its `visible_when` hides it. It has three states:

1. **New,** until the Player has opened it. It pulses, so that the eye finds it, and it never disappears by itself.
2. **Seen,** for as many of the Player's Advance turns as the Tutorial bubble lifetime says. It stays dim and still, so that the Player can read it again while learning.
3. **Gone,** from then on, so that the screen is clean once the Player has learned it. Starting over brings it back as new.

## Tutorials in the Compendium

The Compendium keeps every lesson of the bubbles, so that nothing the GUI teaches is lost when a bubble disappears, and a Player who turned Tutorials off can still read them. The [Compendium View](screens/compendium-view.md) so lists each Tutorial bubble whose `visible_when` holds as a [Guide article](../mechanics/compendium.md#glossary), whether or not the Player has opened it.

# TODOs

- TODO (later): Tutorial bubbles for the [Detail views](gui.md#glossary) other than the Agents View.
