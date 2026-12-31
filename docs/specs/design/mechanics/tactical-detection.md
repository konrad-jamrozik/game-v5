# Tactical Detection

| Metadata | Value |
| --- | --- |
| Spec ID | TDETECT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How one side of a Tactical combat comes to know of the Combatants of the other, by sight and by hearing, how that knowledge grows old, and what the TacticalDetectionParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A fight in which each side knows where every opponent stands has no ambush, no scout, and no building worth searching. So in a [Tactical combat](tactical-combat.md) each side knows only what its Combatants have noticed or heard.

Noticing is a question of distance first. Beyond the Noticing distance nobody is noticed, and within it whoever crosses open ground in sight of an opponent is seen for certain. The slower they move, the shorter it is. The [Perception](attributes.md#the-twelve-attributes) of the one who looks makes it longer and the [Stealth](attributes.md#the-twelve-attributes) of the one who hides shorter, so only the difference counts. Cover, and being off to the side, hide the better the farther off the one who looks is, and there a Detection roll decides. Time helps neither: whoever went unnoticed and stays put is found only from a better place.

Hearing needs no chance and no sight. Each opponent near enough hears a Noise, through any wall, and again Perception works against Stealth. A shot is as loud whoever makes it, and shows who did.

What was known goes stale: an opponent who stepped out of sight may be there or long gone, until someone looks or too much time passes.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Detection roll | The random outcome by which one [Combatant](domain-model.md#combatants) notices a Combatant of the other side whom they have [in sight](tactical-combat.md#position-and-sight), so that this one is [Spotted](tactical-combat.md#position-and-sight), or does not. | Detection check; detection test; perception check |
| Detection chance | The [Probability](../foundation/numbers.md#glossary) with which a Detection roll succeeds. | Detection, naming a Detection chance; spotting chance; awareness |
| Noticing distance | The greatest distance, in [Tiles](tactical-combat.md#combat-map), at which one Combatant notices another who is in the open. | Detection range; Cone size |
| Hiding distance | The distance from a Combatant, in Tiles, from which on cover hides another from them in full. | Cover distance |
| Noise | How far off a [Tactical action](tactical-combat.md#play) is heard: a distance in Tiles. | Sound, naming a Noise; loudness |
| Plain view | The setting of a [Tactical combat](tactical-combat.md#combat-map) in which nothing is hidden from either side. | Omniscience |

# TacticalDetectionParameters

How well Combatants see and hear is content, so that hiding and searching are tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalDetectionParameters, in `tactical_detection_parameters.yaml`, bundles these numbers. Each Noticing distance and each Noise is given for two Combatants of whom the one is as good in Perception as the other is in Stealth.

| Property | Meaning |
| --- | --- |
| `cautious_noticing_distance` | The Noticing distance, in Tiles, for an opponent who makes a [Cautious step](tactical-combat.md#position-and-sight) or none. Raise it, and creeping and waiting hide less. |
| `standard_noticing_distance` | The same for an opponent who makes a [Standard step](tactical-combat.md#position-and-sight) or throws, at least `cautious_noticing_distance`. |
| `sprint_noticing_distance` | The same for an opponent who makes a [Sprint step](tactical-combat.md#position-and-sight), at least `standard_noticing_distance`. |
| `noticing_distance_per_level` | By how many Tiles each [Attribute level](attributes.md#glossary) that Perception lies above Stealth makes a Noticing distance longer, and each that it lies below shorter. |
| `certain_angle` | The angle, in degrees to either side of where a Combatant faces, up to which being off to the side hides nobody. |
| `angle_fade` | Over how many degrees beyond that the Detection chance falls evenly to 0, from `side_distance` on. Raise it, and Combatants see more out of the corner of the eye. |
| `close_distance` | The distance, in Tiles, up to which neither being off to the side nor cover hides anyone, and at which everybody is noticed whatever their Stealth. |
| `side_distance` | The distance, in Tiles, from which being off to the side hides in full, after counting for more and more in between: at least `close_distance`. |
| `hiding_distance` | The Hiding distance, in Tiles, of a Combatant whose Perception is 0. Up to there cover counts for more and more from `close_distance` on. |
| `hiding_distance_per_level` | What each Attribute level of Perception adds to it. Raise it, and cover hides less from whoever looks sharply. |
| `fire_noise` | The Noise of a shot, in Tiles, whoever makes it and whoever listens. |
| `sprint_noise` | The Noise of a Sprint step, in Tiles, at least `standard_noise`. |
| `standard_noise` | The Noise of a Standard step, in Tiles, at least `cautious_noise`. |
| `cautious_noise` | The Noise of a Cautious step, in Tiles. |
| `door_noise` | The least Noise of a [Step](tactical-combat.md#position-and-sight) that opens a [Door](tactical-combat.md#pieces), in Tiles, however carefully it is made. |
| `blow_noise` | The Noise of a [Blow](tactical-combat.md#shots), in Tiles. |
| `noise_per_level` | By how many Tiles each Attribute level that Stealth lies above the Perception of whoever listens makes a Noise shorter, and each that it lies below longer. |
| `contact_time` | How long a side keeps a [Contact](tactical-combat.md#position-and-sight) of a Combatant whom it neither sees nor hears, in [Ticks](tactical-combat.md#play). Raise it, and a side reckons longer with opponents it has lost. |

**Formulas:** [Sight range](../../../derived/formulas.md#perception--sight-range), [Noticing distance](../../../derived/formulas.md#perception--noticing-distance), [Detection chance](../../../derived/formulas.md#perception--detection-chance-to-notice-an-opponent-within-the-noticing-distance), [Hiding distance](../../../derived/formulas.md#perception--hiding-distance), and [how far off somebody is heard](../../../derived/formulas.md#perception--how-far-off-they-hear-somebody).

# TODOs

- TODO (later): A Combatant who knows only what they saw or heard themselves and what the others of their side told them.
- TODO (later): Darkness and smoke, which hide a Combatant, and a light that shows the Combatant.
- TODO (later): A Noise that tells only roughly where it came from.
