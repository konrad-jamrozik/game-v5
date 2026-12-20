# Tactics Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | TSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Tactics simulator is for, what a Drill keeps simple so that one behaviour shows, what can be read back of the Tacticians and of a decision, and how its Map view marks them. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How a side fights is decided by its Tactician and, with Tile scores, by each Combatant, and in a large fight on a busy Combat map it is hard to tell why: why a Fire team waits where it does, why a side never flanks, and why one Combatant goes back while another holds. The Tactics simulator is the screen on which the Game designer sets up one situation at a time on small ground built for it, lets both sides decide or forces them by Stances and orders, and reads back each decision, with the Tiles it weighed and why it settled where it did.

It is the [Combat simulator V2](combat-simulator-v2.md) itself, with a Drill in place of the setup and of the choice of a Combat map, and with the Tactics panel in place of the Combat panel, so every control and every mark of that screen works here as it does there. What it adds tells what the Tactical AI settled and why.

# Glossary

| Term | Definition |
| --- | --- |
| Tactics simulator | The screen of the GUI on which the Game designer sets up a Drill, watches how the Tactical AI of each side fights it, steers it, and reads why each [Combatant](../../mechanics/domain-model.md#combat) went where it went. |
| Drill | One situation that the Tactics simulator sets up: a [Combat map](../../mechanics/tactical-combat.md#combat-map), the Combatants of both sides with their [Tiles](../../mechanics/tactical-combat.md#combat-map), [Facings](../../mechanics/tactical-combat.md#position-and-sight), and [Stances](../../mechanics/tactical-ai.md#deciding), whether the Tactical AI plays each side, and whether it opens in [Plain view](../../mechanics/tactical-detection.md#glossary), chosen so that one behaviour of a side, or a few, show. |
| Tactics panel | The part of the Tactics simulator that stands where the [Combat panel](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary) stands, and that holds it in its Fight tab. |
| Decision marks | What the [Map view](combat-simulator-v2.md#glossary) marks of one decision of the [Decision trace](../../mechanics/tactical-ai.md#deciding): the Tiles it weighed best, the Tile it settled on, and its present Tile. |
| Tactics values | The [TacticalAiParameters](../../mechanics/tactical-ai.md#tacticalaiparameters), the [TacticalDetectionParameters](../../mechanics/tactical-detection.md#tacticaldetectionparameters), the [TacticalStrainParameters](../../mechanics/tactical-strain.md#tacticalstrainparameters), and the [CombatantArchetypes](../../mechanics/attributes.md#combatantarchetype) with which the Tactics simulator starts a [Tactical combat](../../mechanics/tactical-combat.md#combat-map): those of the [Game build](../../foundation/core-concepts.md#game-build-and-content), with the Game designer's edits in place of the values they change. |

# Opening the Tactics simulator

The Tactics simulator is a tool of the Game designer, as the Combat simulator V2 is, so [the same gate](combat-simulator-v2.md#opening-the-combat-simulator-v2) hides both, and a test reaches it without the gate in the same way.

# Layout

The Game designer watches the [Tactical AI](../../mechanics/tactical-ai.md#deciding) more than the ground here, so the screen remembers how it is looked at apart from the Combat simulator V2, in a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting of its own. Until something is changed it opens ready to read the Tactical AI, e.g. in the look of the [Map view](combat-simulator-v2.md#glossary) in which nothing on the ground competes with the marks.

# Drills

A Drill is built by the screen and is not content. It is chosen for what it shows: most Drills isolate one behaviour of a side, e.g. the way round a [Wall](../../mechanics/tactical-combat.md#pieces) or what [Suppression](../../mechanics/tactical-strain.md#the-nerve) does, and the others set up a larger fight in which several come together.

Everything that a Drill is not about is kept plain, so that what differs is what the Drill is for. Like fights like, i.e. the Combatants of both sides are of an ordinary [Combatant archetype](../../mechanics/attributes.md#glossary) unless another is the point of the Drill, and nobody wears armor or carries an [Explosive](../../mechanics/tactical-combat.md#blasts). A Drill that isolates a behaviour which does not depend on what a side knows opens in Plain view, so that nothing hides that behaviour. Each side has the [Tactical AI version](../../mechanics/tactical-ai.md#tactical-ai-versions) that the Game designer gives it, so that the same situation is seen with both.

# Tactics panel

The Tactics panel goes through the same stages of a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) as the [Combat panel](combat-simulator-v2.md#glossary) does. The same Tactical combat can be started again with the Tactics values in force, so that one fight is tried under other numbers: with the same Drill, with the same seed or another, and with nothing that was ordered since it began.

## Tactician

What each [Tactician](../../mechanics/tactical-ai.md#tactician) has settled, and what it is about to settle, is told for each side as the fight or its replay goes on. With [Plans](../../mechanics/tactical-ai.md#plan), that is the [Plan](../../mechanics/tactical-ai.md#plan) of each [Fire team](../../mechanics/tactical-ai.md#tactician), which of its Combatants goes where, and who waits for the others on the way. With [Tile scores](../../mechanics/tactical-ai.md#tile-score), it is which Fire teams make the [Bound](../../mechanics/tactical-ai.md#tactician) and whom they wait for, which opponents are [Under fire](../../mechanics/tactical-ai.md#tactician), and who goes round whom. Either way it tells toward which Tile a side goes that searches. Where something has not begun yet, it says what is still missing, e.g. how near a [Contact](../../mechanics/tactical-combat.md#position-and-sight) must be. A whole Fire team can be selected there, so that it is given a Stance or an order as one.

## Decisions

With Tile scores, why a Combatant went to a Tile is read from the decision that sent it there. Each decision of the Decision trace is listed with why it fell due, how many Tiles it weighed, what it settled on, and the [Tactical order](../../mechanics/tactical-combat.md#play) it gave. The one picked is explained: in one sentence, why it settled where it did rather than on its present Tile, and side by side, the [Tile scores](../../mechanics/tactical-ai.md#tile-score) of the Tiles it weighed best, term by term. The Decision marks show the same on the ground. With Plans nobody decides for itself, so each new Plan is listed among what the Tacticians settled instead.

## Values

The Game designer tries other numbers for how a side decides, what it notices, and what a fight does to its Combatants before they become content, as the [Shooting simulator](shooting-simulator.md#values) does for shooting. What each kind of Combatant is good at is tried here too, as on the Combat simulator V2, and what is changed on one of the two screens changes nothing on the other. The Tactics values stand for each Tactical combat started from then on, and not for one under way.

# Map view marks

The Map view also marks what the Tacticians settle, so that a Bound and a way round are seen on the ground:

- **Fire team lines:** a line on the floor runs from each Combatant [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat) to the [Team leader](../../mechanics/tactical-ai.md#tactician) of its Fire team, in its [Side colour](combat-simulator-v2.md#glossary), solid for the odd Fire teams and dashed for the even ones.
- **Tactician marks:** the Tile toward which the way left of each side leads is outlined in its Side colour, and each [Flank Tile](../../mechanics/tactical-ai.md#tactician) of it is marked in Warning as a [Go to](../../mechanics/tactical-combat.md#play) mark is, with a dashed line in Warning from the flanked opponent to it.
- **Decision marks:** for the decision picked, the five Tiles it weighed best are tinted by their Tile scores as the Tile scores tint them, its present Tile is marked in Accent as a Go to mark is, the Tile it settled on is outlined in Text, and a line in Text runs to it from the Tile on which its Combatant stood when it decided. They stand in place of the tint of the Tile scores.

# TODOs

- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Tactics simulator.
- TODO (later): A Drill that the Game designer draws in the [Map editor](combat-map-editor.md#glossary) and saves.
