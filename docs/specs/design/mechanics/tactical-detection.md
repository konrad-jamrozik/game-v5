# Tactical Detection

| Metadata | Value |
| --- | --- |
| Spec ID | TDETECT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How one side of a Tactical combat comes to know of the Combatants of the other: how one is noticed by sight, what gives it away at once, and who hears it; when a Contact begins, changes, and ends; the setting in which nothing is hidden; and the TacticalDetectionParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A fight in which each side knows where every opponent stands has no ambush, no scout, and no empty building worth searching. So in a [Tactical combat](tactical-combat.md) each side knows only what its Combatants have noticed and heard.

Noticing takes time, the more the further off, the stiller, and the better covered an opponent is. Whoever runs across open ground is seen at once, and whoever waits behind a window may see the other side come first. A shot gives away who made it, and steps are heard round the corner.

What was known goes stale: an opponent that stepped out of sight may still be where it was last seen, or long gone, until someone looks.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Detection | How far one side has come to noticing one [Combatant](domain-model.md#combat) of the other, from 0 for not at all to 100, at which that Combatant is [Spotted](tactical-combat.md#position-and-sight). | Awareness |
| Noise | How far off a [Tactical action](tactical-combat.md#play) is heard: a distance in [Tiles](tactical-combat.md#combat-map). | Sound, naming a Noise; loudness |
| Plain view | The setting of a [Tactical combat](tactical-combat.md#combat-map) in which nothing is hidden from either side. | Omniscience |

# Noticing

A side comes to know of a Combatant of the other side by looking, and looking takes time. Once in each [Time Unit](tactical-combat.md#play), each Combatant [Able to fight](combat.md#combatant-condition-in-a-combat) that is not Spotted gains Detection from each opponent Able to fight that has it in sight:

```text
Detection gained = Round down to hundredths(detection_rate × (perception factor / stealth factor) × (sight_range / distance) × motion × posture)
```

- **Factors:** the perception factor is the [Attribute factor](tactical-combat.md#state-of-a-combatant) of the `perception` of the opponent, and the stealth factor that of the `stealth` of the Combatant.
- **Distance:** the distance between their Tiles, counted as 1 where it is 0.
- **Motion:** `sprint_detection`, `standard_detection`, or `cautious_detection` where the Combatant makes a [Step](tactical-combat.md#position-and-sight) of that [Step type](tactical-combat.md#position-and-sight) or one has just taken effect, and 1 otherwise.
- **Posture:** `kneeling_detection` while the Combatant is [Kneeling](tactical-combat.md#position-and-sight), times `cover_detection` where a [Piece](tactical-combat.md#pieces) beside its Tile shelters it against the Tile of that opponent.

A Combatant that no opponent has in sight loses `detection_fade` of its Detection in each Time Unit instead, down to 0.

At a Detection of 100 a Combatant is Spotted. It stays so while an opponent has it in sight, and ceases to be Spotted in the first Time Unit in which none does. Its Detection then falls from 100, so one that steps behind a wall and out again is soon Spotted anew. A Combatant that is not Able to fight is not Spotted and has a Detection of 0, so one that comes to must be noticed anew.

E.g., with a `detection_rate` of 3, a `sight_range` of 30, and a `standard_detection` of 2.5, a Combatant that makes Standard steps 15 Tiles from one opponent, both with every Attribute at 100, gains 3 × 2 × 2.5 = 15 in each Time Unit and is Spotted in the 7th. One that keeps still behind Sandbags there, Kneeling, with a `kneeling_detection` of 0.6 and a `cover_detection` of 0.5, gains 3 × 2 × 0.6 × 0.5 = 1.8 and is Spotted in the 56th.

## Given away

Some things show a Combatant at once, whatever its Detection. A Combatant Able to fight is Spotted in the [Tick](tactical-combat.md#play) in which one of these happens:

- a [Fire](tactical-combat.md#shots) of it makes a shot, or a [Release](tactical-combat.md#blasts) of a `launched` [Explosive](tactical-combat.md#blasts) takes effect, while an opponent has it in sight;
- it makes a [Blow](tactical-combat.md#shots), or a Blow is made at it;
- an opponent would start a Step to the Tile on which it stands, or to which it is making a Step, as that opponent does only where its side does not know of it there.

# Hearing

A Combatant is heard where nobody sees it. When one of these Tactical actions takes effect, each opponent Able to fight at a distance of at most its Noise hears it:

| Tactical action | Noise |
| --- | --- |
| Fire that makes a shot, and Release of a `launched` Explosive | `fire_noise` |
| Step | `sprint_noise`, `standard_noise`, or `cautious_noise` by its Step type, and at least `door_noise` where it opens a [Door](tactical-combat.md#pieces) |
| Blow | `blow_noise` |

The Noise of a Step and of a Blow is multiplied by the Attribute factor of the `perception` of the opponent and divided by the Attribute factor of the `stealth` of the Combatant. A shot is loud whoever makes it.

When an opponent hears a Combatant that is not Spotted, its side has a [Contact](tactical-combat.md#position-and-sight) of that Combatant from then on, on the Tile on which it then stands: neither Kneeling nor [Ducking](tactical-combat.md#state-of-a-combatant), with no [Lean](tactical-combat.md#position-and-sight), and with the [Facing](tactical-combat.md#position-and-sight) nearest to the direction from that Tile to the Tile of the nearest opponent that hears it. What a shot can take from it stays as the Contact before showed it, or is what it was at Begin where the side had no Contact of it.

E.g., with a `standard_noise` of 5, an opponent with a `perception` whose Attribute factor is 1.2 hears the Standard steps of a Combatant whose `stealth` has the Attribute factor 1 from 6 Tiles away, through any wall.

# How a Contact ends

What a side knows grows old, and a side that looks again learns whether it still holds. The Contact a side has of a Combatant ends when the first of these happens:

- **Seen to fall:** the Combatant ceases to be Able to fight while it is Spotted.
- **Found gone:** the side has looked at the Tile of the Contact long enough to notice someone there. Once in each Time Unit in which the Combatant is not Spotted, the Contact gains, from each Combatant of the side Able to fight that has its [Tile in sight](tactical-combat.md#position-and-sight), the Detection that a Combatant with a `stealth` of 100 would gain from that one if it kept still on that Tile, Kneeling. At 100 the Contact ends. Seeing or hearing the Combatant again sets this back to 0.
- **Grown old:** `contact_time` has passed since the side last saw or heard the Combatant.

So a side that does not see a Combatant fall goes on taking it for one that fights until it looks, and one whose Combatant is hard to notice may look at the right Tile and find nobody.

# Plain view

Some questions about a fight are asked with nothing hidden, e.g. how often a shot hits. Whoever starts a Tactical combat may have it in Plain view: every Combatant Able to fight is then Spotted throughout, and nothing else of these rules applies.

# Detection in the state and the Tactical log

What each side knows is part of the state, so that a fight is played on from any moment. The state holds whether the Tactical combat is in Plain view and, for each Combatant, its Detection, whether it is Spotted, whether it has been Spotted before, and the Contact that the other side has of it, with when that side last saw or heard it and how far it has looked at the Tile. The [Tactical log](tactical-combat.md#play) holds, each with its time, every Contact that a side comes to have of a Combatant of which it had none, with whether it saw or heard it.

# TacticalDetectionParameters

How well Combatants see and hear is content, so that hiding and searching are tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalDetectionParameters, in `tactical_detection_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). Each number has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `detection_rate` | The Detection that a Combatant which keeps still in the open gains in a Time Unit from one opponent at a distance of `sight_range`: more than 0 and at most 100. | [Noticing](#noticing) |
| `cautious_detection` | What a [Cautious step](tactical-combat.md#position-and-sight) multiplies that by, at least 1. | [Noticing](#noticing) |
| `standard_detection` | What a [Standard step](tactical-combat.md#position-and-sight) multiplies it by, at least `cautious_detection`. | [Noticing](#noticing) |
| `sprint_detection` | What a [Sprint step](tactical-combat.md#position-and-sight) multiplies it by, at least `standard_detection`. | [Noticing](#noticing) |
| `kneeling_detection` | What Kneeling multiplies it by, from 0 to 1. | [Noticing](#noticing) |
| `cover_detection` | What cover multiplies it by, from 0 to 1. | [Noticing](#noticing) |
| `detection_fade` | The Detection that a Combatant which no opponent has in sight loses in a Time Unit, at least 0. | [Noticing](#noticing) |
| `fire_noise` | The Noise of a Fire, in Tiles, at least 0. | [Hearing](#hearing) |
| `sprint_noise` | The Noise of a Sprint step, in Tiles, at least `standard_noise`. | [Hearing](#hearing) |
| `standard_noise` | The Noise of a Standard step, in Tiles, at least `cautious_noise`. | [Hearing](#hearing) |
| `cautious_noise` | The Noise of a Cautious step, in Tiles, at least 0. | [Hearing](#hearing) |
| `door_noise` | The least Noise of a Step that opens a Door, in Tiles, at least 0. | [Hearing](#hearing) |
| `blow_noise` | The Noise of a Blow, in Tiles, at least 0. | [Hearing](#hearing) |
| `contact_time` | How long a side keeps a Contact of a Combatant that it neither sees nor hears: a whole number of Ticks of at least 1. | [How a Contact ends](#how-a-contact-ends) |

# Tactical Detection in the Session API

Detection needs no operation to act: it goes on as the Ticks of `advanceTacticalCombat` pass, and the state holds what it brings. These serve whoever starts a Tactical combat:

- **`getTacticalDetectionParameters()`** of `session.combatSimulator` returns the TacticalDetectionParameters of the [Game build](../foundation/core-concepts.md#game-build-and-content) with all its properties, as a Tactical combat holds them.
- **`startTacticalCombat(setup)`**: the setup may ask for Plain view, and may hold TacticalDetectionParameters as a value with all its properties, which stand for that Tactical combat in place of those of the Game build.

# TODOs

- TODO (later): A Combatant that knows only what it saw or heard itself and what the others of its side told it.
- TODO (later): Darkness and smoke, which hide a Combatant, and a light that shows it.
- TODO (later): A Noise that tells only roughly where it came from.
