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

Noticing is a matter of chance, and the less likely the further off, the further to the side, the stiller, and the better covered an opponent is. Whoever crosses open ground close by is seen at once, however fast, and whoever waits behind a window may see the other side come first. A shot gives away who made it, and steps are heard round the corner.

What was known goes stale: an opponent that stepped out of sight may still be where it was last seen, or long gone, until someone looks.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Detection roll | The random outcome by which one [Combatant](domain-model.md#combat) notices a Combatant of the other side that it has [in sight](tactical-combat.md#position-and-sight), so that this one is [Spotted](tactical-combat.md#position-and-sight), or does not. | Detection check; detection test; perception check |
| Detection chance | The [Probability](../foundation/numbers.md#glossary) with which a Detection roll succeeds. | Detection, naming a Detection chance; spotting chance; awareness |
| Cone size | How far and how wide one Combatant notices another for certain: 1 for two of equal Attributes where the other makes a [Standard step](tactical-combat.md#position-and-sight). | Detection range |
| Noise | How far off a [Tactical action](tactical-combat.md#play) is heard: a distance in [Tiles](tactical-combat.md#combat-map). | Sound, naming a Noise; loudness |
| Plain view | The setting of a [Tactical combat](tactical-combat.md#combat-map) in which nothing is hidden from either side. | Omniscience |

# Noticing

A side comes to know of a Combatant of the other side by looking. Each opponent that has the Combatant in sight looks for itself: whether it notices the Combatant is a random outcome, its Detection roll, which succeeds with the [Detection chance](#detection-chance). Where the roll of one opponent succeeds, the Combatant is Spotted; where all of them fail, nobody saw it.

A Combatant stays Spotted while an opponent [Able to fight](combat.md#combatant-condition-in-a-combat) has it in sight, whatever the Detection chance is by then, and ceases to be Spotted after the first [Tick](tactical-combat.md#play) in which none does. From then on it must be noticed anew. A Combatant that is not Able to fight is not Spotted, so one that comes to must be noticed anew too.

## When a Detection roll is made

After each Tick, by the state which that Tick left, an opponent Able to fight makes one Detection roll for a Combatant Able to fight that it has in sight and that is not Spotted, where one of these holds:

- **New to it:** it has made none for the Combatant since a [Step](tactical-combat.md#position-and-sight) of the Combatant last took effect. So it makes one for each Tile that the Combatant enters in its sight, one when it first sees a Combatant that stays on its Tile, and one at the start of the fight.
- **A better look:** in that Tick a Step, a Kneel, a Stand up, a [Lean](tactical-combat.md#position-and-sight) out, or a Lean back of the opponent took effect, or its [Facing](tactical-combat.md#position-and-sight) changed, e.g. by a [Rotation](tactical-combat.md#position-and-sight) or an [Aim](tactical-combat.md#shots), and its Detection chance for the Combatant is now greater than any it has had since that Step of the Combatant.
- **A throw:** in that Tick a [Release](tactical-combat.md#blasts) of a `thrown` [Explosive](tactical-combat.md#blasts) of the Combatant took effect.

Time alone gives nobody away. A Combatant that went unnoticed and stays on its Tile may turn, kneel down, stand up, and lean, and an opponent whose roll failed rolls again only from a better place. What an opponent has failed to notice is forgotten once the Combatant is Spotted or ceases to be Able to fight.

E.g., a Combatant kneels behind Sandbags that hide half of it, and an opponent of equal Attributes 22 Tiles away fails its roll at a Detection chance of 20%. However long both stay there, no roll follows, and none when the opponent steps back. When it comes a Tile nearer, where its Detection chance is 25%, it rolls again.

## Detection chance

How likely an opponent is to notice a Combatant falls with the distance, with how far to the side of its [Facing](tactical-combat.md#position-and-sight) the Combatant is, and with how much of the Combatant is hidden. First the Cone size says how far and how wide the opponent notices that Combatant for certain:

```text
Cone size = Round down to hundredths(motion × perception factor / stealth factor)
```

- **Factors:** the perception factor is the [Attribute factor](tactical-combat.md#state-of-a-combatant) of the `perception` of the opponent, and the stealth factor that of the `stealth` of the Combatant.
- **Motion:** `sprint_detection`, `standard_detection`, or `cautious_detection` where the Combatant makes a Step of that [Step type](tactical-combat.md#position-and-sight) or one has just taken effect, `standard_detection` where a throw brings the roll, and `cautious_detection` otherwise.

Then three chances are worked out, each of which is at least 0 and at most 1, and the Detection chance is their product, each [Round down](../foundation/numbers.md#glossary) to hundredths, i.e. to a whole percent:

```text
distance chance = 1 − (distance − certain_distance × Cone size) / distance_fade

side loss = (angle − certain_angle × Cone size) / angle_fade
side share = (distance − close_distance) / (far_distance − close_distance)
angle chance = 1 − side loss × side share

excess = the points of perception of the opponent above reference_attribute, at least 0
cover start = close_distance + close_distance_per_perception × excess
cover end = far_distance + far_distance_per_perception × excess
cover share = (distance − cover start) / (cover end − cover start)
cover chance = 1 − hidden share × cover share

Detection chance = distance chance × angle chance × cover chance
```

- **Distance and angle:** the distance between the Tiles of the two, and the angle between the Facing of the opponent and the direction to the Tile of the Combatant, rounded down to a whole degree. Where the opponent has only the [Tile in sight](tactical-combat.md#position-and-sight) toward which the Combatant leans, both are those of that Tile.
- **Losses and shares:** the side loss, the side share, and the cover share are each at least 0 and at most 1. The side loss is rounded up to hundredths, and both shares are rounded down to hundredths. So close by, neither the side nor cover hides anyone, and farther off each counts for more and more, evenly, and not all at once.
- **Hidden share:** the share of the body of the Combatant that the opponent does not see by the rules of a [Line of fire](tactical-combat.md#line-of-fire), rounded up to hundredths. Where the opponent sees nothing of the body, the Detection chance is 0 at any distance.

So a higher `perception` makes the cone longer and wider, has cover begin to hide only farther off, and, over `reference_attribute`, extends the [Sight range](tactical-combat.md#line-of-sight) as well.

E.g., with the values of the [Game build](../foundation/core-concepts.md#game-build-and-content), a Combatant with a `stealth` of 100 makes a Standard step onto a Tile 22 Tiles straight ahead of an opponent, behind a Piece that hides half of it. For a `perception` of 100 the Cone size is 1, so the distance chance is 1 − (22 − 20) / 10 = 80%, and cover counts in full from 13 Tiles on, so the cover chance is 50% and the Detection chance 40%. For a `perception` of 180 the Cone size is 1.34, so the distance chance is 100%; cover begins to count at 7.8 Tiles and does in full at 33, so its share is 14.2 / 25.2 = 56%, and the Detection chance is 1 − 0.5 × 0.56 = 72%.

## Given away

Some things show a Combatant at once, whatever the Detection chance. A Combatant Able to fight is Spotted in the [Tick](tactical-combat.md#play) in which one of these happens:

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

When an opponent hears a Combatant that is not Spotted, its side has a [Contact](tactical-combat.md#position-and-sight) of that Combatant from then on, on the Tile on which it then stands: neither [Kneeling](tactical-combat.md#position-and-sight) nor [Ducking](tactical-combat.md#state-of-a-combatant), with no [Lean](tactical-combat.md#position-and-sight), and with the [Facing](tactical-combat.md#position-and-sight) nearest to the direction from that Tile to the Tile of the nearest opponent that hears it. What a shot can take from it stays as the Contact before showed it, or is what it was at Begin where the side had no Contact of it.

E.g., with a `standard_noise` of 5, an opponent with a `perception` whose Attribute factor is 1.2 hears the Standard steps of a Combatant whose `stealth` has the Attribute factor 1 from 6 Tiles away, through any wall.

# How a Contact ends

What a side knows grows old, and a side that looks again learns whether it still holds. The Contact a side has of a Combatant ends when the first of these happens:

- **Seen to fall:** the Combatant ceases to be Able to fight while it is Spotted.
- **Found gone:** a Combatant of the side notices that nobody is there. While the Combatant of the Contact is not Spotted, does not stand on the Tile that the Contact shows, and is not making a Step to it, each opponent of it Able to fight that has that [Tile in sight](tactical-combat.md#position-and-sight) makes a Detection roll for it as if a Combatant with a `stealth` of 100 stood there with the Facing that the Contact shows, Kneeling, and made no Step: one when it first has the Tile in sight, and another whenever it has [a better look](#when-a-detection-roll-is-made). The Contact ends when one succeeds. Seeing or hearing the Combatant again starts this anew.
- **Grown old:** `contact_time` has passed since the side last saw or heard the Combatant.

So a side that does not see a Combatant fall goes on taking it for one that fights until it looks.

# Plain view

Some questions about a fight are asked with nothing hidden, e.g. how often a shot hits. Whoever starts a Tactical combat may have it in Plain view: every Combatant Able to fight is then Spotted throughout, and nothing else of these rules applies.

# Detection in the state and the Tactical log

What each side knows is part of the state, so that a fight is played on from any moment. The state holds whether the Tactical combat is in Plain view and, for each Combatant, whether it is Spotted, whether it has been Spotted before, each opponent that has made a Detection roll for it since a Step of it last took effect, with the greatest Detection chance which that one has had since, and the Contact that the other side has of it, with when that side last saw or heard it and the same for those that have looked at its Tile. The [Tactical log](tactical-combat.md#play) holds, each with its time, every Contact that a side comes to have of a Combatant of which it had none, with whether it saw or heard it and, where a Detection roll brought it, the first opponent in the order of its side whose roll succeeded, with its Detection chance.

# TacticalDetectionParameters

How well Combatants see and hear is content, so that hiding and searching are tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalDetectionParameters, in `tactical_detection_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). Each number has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `certain_distance` | The distance, in Tiles, up to which a Cone size of 1 notices for certain: more than 0. | [Detection chance](#detection-chance) |
| `distance_fade` | Over how many Tiles past that the distance chance falls to 0: more than 0. | [Detection chance](#detection-chance) |
| `certain_angle` | The angle, in degrees, to either side of its Facing up to which a Cone size of 1 notices for certain: more than 0. | [Detection chance](#detection-chance) |
| `angle_fade` | Over how many degrees past that the angle chance falls to 0: more than 0. | [Detection chance](#detection-chance) |
| `cautious_detection` | The motion of a [Cautious step](tactical-combat.md#position-and-sight) and of a Combatant that makes no Step: more than 0. | [Detection chance](#detection-chance) |
| `standard_detection` | The motion of a [Standard step](tactical-combat.md#position-and-sight) and of a throw, at least `cautious_detection`. | [Detection chance](#detection-chance) |
| `sprint_detection` | The motion of a [Sprint step](tactical-combat.md#position-and-sight), at least `standard_detection`. | [Detection chance](#detection-chance) |
| `close_distance` | The distance, in Tiles, up to which neither the side nor cover hides anyone: at least 0. | [Detection chance](#detection-chance) |
| `far_distance` | The distance, in Tiles, from which both hide in full: more than `close_distance`. | [Detection chance](#detection-chance) |
| `close_distance_per_perception` | By how many Tiles each point of `perception` above `reference_attribute` takes the distance farther out at which cover begins to hide: at least 0. | [Detection chance](#detection-chance) |
| `far_distance_per_perception` | The same for the distance from which cover hides in full: at least `close_distance_per_perception`. | [Detection chance](#detection-chance) |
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
