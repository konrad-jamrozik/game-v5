# Tactical Detection

| Metadata | Value |
| --- | --- |
| Spec ID | TDETECT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How one side of a Tactical combat comes to know of the Combatants of the other, by sight and by hearing, how that knowledge grows old, and what the TacticalDetectionParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A fight in which each side knows where every opponent stands has no ambush, no scout, and no empty building worth searching. So in a [Tactical combat](tactical-combat.md) each side knows only what its Combatants have noticed or heard.

Noticing is a matter of chance, decided by a Detection roll. Whoever looks is helped by `perception`, by being close, and by facing the right way. Whoever hides is helped by `stealth`, by cover, and by moving slowly or not at all. Time helps neither: a Combatant who went unnoticed and stays where they are, is found only from a better place. Close by, whoever crosses open ground is seen for certain.

Hearing needs no chance and no sight. Whatever makes a Noise is heard by each opponent near enough, through any wall, and `perception` hears farther what `stealth` keeps quieter. A shot is as loud whoever makes it, and shows who made it.

What was known goes stale: an opponent who stepped out of sight may still be where they were last seen, or long gone, until someone looks there or too much time has passed.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Detection roll | The random outcome by which one [Combatant](domain-model.md#combat) notices a Combatant of the other side whom they have [in sight](tactical-combat.md#position-and-sight), so that this one is [Spotted](tactical-combat.md#position-and-sight), or does not. | Detection check; detection test; perception check |
| Detection chance | The [Probability](../foundation/numbers.md#glossary) with which a Detection roll succeeds. | Detection, naming a Detection chance; spotting chance; awareness |
| Cone size | How far and how wide one Combatant notices another for certain: 1 for two of equal Attributes where the other makes a [Standard step](tactical-combat.md#position-and-sight). | Detection range |
| Noise | How far off a [Tactical action](tactical-combat.md#play) is heard: a distance in [Tiles](tactical-combat.md#combat-map). | Sound, naming a Noise; loudness |
| Plain view | The setting of a [Tactical combat](tactical-combat.md#combat-map) in which nothing is hidden from either side. | Omniscience |

# TacticalDetectionParameters

How well Combatants see and hear is content, so that hiding and searching are tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalDetectionParameters, in `tactical_detection_parameters.yaml`, bundles these numbers.

| Property | Meaning |
| --- | --- |
| `certain_distance` | The distance, in Tiles, up to which an opponent straight ahead in the open is noticed for certain at a Cone size of 1. |
| `distance_fade` | Over how many Tiles beyond that the Detection chance falls evenly to 0. Raise it, and Combatants are noticed from farther away. |
| `certain_angle` | The angle, in degrees to either side of where a Combatant faces, up to which being off to the side hides nobody at a Cone size of 1. |
| `angle_fade` | Over how many degrees beyond that the Detection chance falls evenly to 0, from `far_distance` on. Raise it, and Combatants see more out of the corner of the eye. |
| `cautious_detection` | By what the Cone size is multiplied for an opponent who makes a [Cautious step](tactical-combat.md#position-and-sight) or stands still. Raise it, and creeping and waiting hide less. |
| `standard_detection` | The same for an opponent who makes a Standard step or throws, at least `cautious_detection`. |
| `sprint_detection` | The same for an opponent who makes a [Sprint step](tactical-combat.md#position-and-sight), at least `standard_detection`. |
| `close_distance` | The distance, in Tiles, up to which neither being off to the side nor cover hides anyone. |
| `far_distance` | The distance, in Tiles, from which both hide in full, after counting for more and more in between: more than `close_distance`. |
| `close_distance_per_perception` | By how many Tiles each point of `perception` above `reference_attribute` takes farther out the distance at which cover begins to hide. |
| `far_distance_per_perception` | The same for the distance from which cover hides in full, at least `close_distance_per_perception`. |
| `fire_noise` | The Noise of a shot, in Tiles. |
| `sprint_noise` | The Noise of a Sprint step between two Combatants of equal Attributes, in Tiles, at least `standard_noise`. |
| `standard_noise` | The same for a Standard step, at least `cautious_noise`. |
| `cautious_noise` | The same for a Cautious step. |
| `door_noise` | The least Noise of a [Step](tactical-combat.md#position-and-sight) that opens a [Door](tactical-combat.md#pieces), in Tiles, however carefully it is made. |
| `blow_noise` | The Noise of a [Blow](tactical-combat.md#shots) between two Combatants of equal Attributes, in Tiles. |
| `contact_time` | How long a side keeps a [Contact](tactical-combat.md#position-and-sight) of a Combatant whom it neither sees nor hears, in [Ticks](tactical-combat.md#play). Raise it, and a side reckons longer with opponents it has lost. |

# TODOs

- TODO (later): A Combatant who knows only what they saw or heard themselves and what the others of their side told them.
- TODO (later): Darkness and smoke, which hide a Combatant, and a light that shows the Combatant.
- TODO (later): A Noise that tells only roughly where it came from.
