# Test Suite Screen

| Metadata | Value |
| --- | --- |
| Spec ID | TSUITE |
| Family | UI |
| Audience | UI designer, AI designer, Implementer |
| Owns | What the Test suite screen is for, what the Tactical AI test suite consists of, and what makes a fight that is watched on the screen the very fight that was judged. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether a Tactical AI fights well is judged by a suite of fights, and the Game designer is told how it did in them. The Test suite screen is where they see it for themselves. It lists every one of those fights, says what came of it, and plays any of them again, move for move and shot for shot as it was judged.

It is the [Combat simulator](combat-simulator.md) itself, as the [Tactics simulator](tactics-simulator.md) is, so a fight is looked at with the same controls and the same marks. The two screens differ in what is done with a fight. On the Tactics simulator a fight is steered, and tried again with other values. On the Test suite screen it has been fought already, and it is only watched.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Test suite screen | The screen of the GUI on which the Game designer sees how the Tactical AI does in the Tactical AI test suite, and watches any fight of a Test run again. | Test simulator; benchmark screen |
| Tactical AI test suite | All Tactical AI tests and the Normal maps. | Benchmark suite |
| Tactical AI test | A small [Tactical combat](../../mechanics/tactical-combat.md#combat-map) about one thing that the Tactical AI must do right, on ground of its own, with its [Combatants](../../mechanics/domain-model.md#combatants) and its Test expectations. | Tactical AI benchmark; scenario, naming a Tactical AI test |
| Test expectation | One thing that must come of a Tactical AI test or of a Normal map, and in what share of its fights. | Benchmark expectation; pass criterion; assertion, naming a Test expectation |
| Nonsense | What a Combatant or a side does that no fight can call for, e.g. going to and fro between two Tiles. | Stupid behaviour; weird behaviour |
| Test tier | One of the groups of Tactical AI tests that are gone through in order, from the simplest to the hardest. | Benchmark tier; test level; stage, naming a Test tier |
| Normal map | A [Combat map](../../mechanics/tactical-combat.md#combat-map) of the [Game build](../../foundation/core-concepts.md#game-build-and-content) with two sides that fight on it, on which the Tactical AI is judged once it has passed every Test tier. | Real map; full map |
| Test run | The one way in which the Tactical AI of a [Combat mode](../../mechanics/tactical-combat.md#play) is judged: every Test tier in order, and then the Normal maps. | Benchmark run; tuning run |

# Opening the Test suite screen

The Test suite screen is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate. The address of the screen can also name one fight and a moment of it, or a [Test run that is kept](#kept-test-runs), so that whoever tells the Game designer of either gives them a link to it. A link that names only a fight always opens the fight of the game as it is, also while a [Variant is tried](main-menu.md#the-variant-that-is-tried).

# The same fight

What the Game designer watches proves something only when it is the very fight that was judged. So the code of the Test run itself begins the fight here, plays it on the same seed, and judges it. The whole fight is played out before any of it shows, and what is watched then is its replay.

- **Nobody steers it:** no order and no [Stance](../../mechanics/tactical-ai.md#deciding) can be given here.
- **The values are those of the Test run:** they are those of the game, unless a Test run is made to judge [the Variant that is tried](main-menu.md#the-variant-that-is-tried). The screen then says so with every result.
- **It ends where the Test run ended it,** even when neither side had won by then.

The machine makes no difference either. What [Determinism](../../foundation/determinism-and-randomness.md#scope-of-the-guarantee) guarantees across machines holds for a Tactical combat too, so the browser of the Game designer plays the same fight as the machine on which the Test run was made. Another Game build may play another fight, e.g. because its Tactical AI decides otherwise.

# The tests and their fights

All Tactical AI tests and Normal maps are seen at once, by Test tier, each with all of its fights. So the Game designer sees where the Tactical AI is good and which fights to look at: a fight that broke a Test expectation stands out from the others, and so does one with Nonsense in it. What a test asks for is shown together with how its fights did in it.

A Test run can be made on the screen as well, in either Combat mode, and it stops where any Test run stops. The Game designer may still watch every fight, e.g. one on a Normal map while a Test tier is not passed yet.

## Kept Test runs

Whoever makes a Test run is often not the one who has to look at it. So every whole Test run is kept in the [folder](../tactical-recordings.md#folder) under a name, also one that is not passed. On the screen the Game designer chooses one of them, and is then told how the tests did in that run, and not how they do now. The screen begins with a fight that went wrong, where there is one.

The game goes on changing after a Test run, so the screen must keep apart what was so then and what is so now:

- **The values:** the fights are fought with the [Variant](../../foundation/variants.md#glossary) that the Test run was made with.
- **A test that has changed:** it is named, and nothing is said of how it did, because it asks for something else by now.
- **A fight that ends otherwise:** what is watched is fought by the present Game build. Where that ends otherwise than in the Test run, the screen says how it ended then.

# The fight that is watched

A fight goes on for many [Combat rounds](../../mechanics/combat.md#combat-rounds-and-results), and what decides it is over in moments. So the whole of it is shown beside the moment that is watched: who shot when, who fell, and where there was Nonsense. The replay can be taken to any of these. Why a Combatant did something is read from their [Job](../../mechanics/tactical-ai.md#plan) and from the [Decision trace](../../mechanics/tactical-ai.md#deciding), as on the [Tactics simulator](tactics-simulator.md#glossary).

A test that passes on the seeds of the Test run may still have been lucky with them. So the Game designer can have the same test fought on any other seed. Such a fight is played and judged like the others, but it counts for no test.

# TODOs

- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Test suite screen.
