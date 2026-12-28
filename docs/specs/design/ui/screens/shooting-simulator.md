# Shooting Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | SSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Shooting simulator is for, what it keeps the same so that shots compare, which questions about the Firing cone and the Hit chance each of its parts answers, and how tuned values become content. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How a [Weapon handling](../../mechanics/tactical-combat.md#shots) shoots is a few numbers, and whether they are right shows only at a distance and behind cover: whether a pistol is good at once and poor far off, whether a sniper rifle hits as far as a [Combatant](../../mechanics/domain-model.md#combatants) sees, what Sandbags take from a shot, and whether a shot passes over one of its own side who kneels in front. The Shooting simulator is the screen on which the Game designer puts one shooter at any distance from one target who never falls, sees on the ground and through the shooter's sights where their shots would go, and changes the numbers until they are right.

Everything it shows is what a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) would do, because it is one: the screen builds its ground as a Combat map, places the Combatants on it, and has the rules of Tactical combat work out every [Firing cone](../../mechanics/tactical-combat.md#shots) and every [Hit chance](../../mechanics/combat.md#combat-rounds-and-results). Only Fire mode lets its time pass.

It stands beside the [Combat simulator V2](combat-simulator-v2.md): that one shows whole fights, and the Shooting simulator a single shot.

# Glossary

| Term | Definition |
| --- | --- |
| Shooting simulator | The screen of the GUI on which the Game designer measures the shots of one [Combatant](../../mechanics/domain-model.md#combatants) at another who stays, on ground of a few [Pieces](../../mechanics/tactical-combat.md#pieces), and tunes the values of shooting. |
| Sights view | The part of the Shooting simulator that draws what the shooter sees from their [Weapon voxel](../../mechanics/tactical-combat.md#bodies) toward the [Aim point](../../mechanics/tactical-combat.md#shots), with the [Firing cone](../../mechanics/tactical-combat.md#shots) over it. |
| Second Agent | The Combatant of the side of the shooter whom the Shooting simulator places, where the Game designer asks for it, to stand in the way of a shot. |
| Shooting values | The [Weapon handlings](../../mechanics/tactical-combat.md#weaponhandling) and the [TacticalCombatParameters](../../mechanics/tactical-combat.md#tacticalcombatparameters) by which the Shooting simulator measures: those of the [Game build](../../foundation/core-concepts.md#game-build-and-content), with the Game designer's edits in place of the values they change. |
| Hit count | How many of the shots of one [Volley](../../mechanics/tactical-combat.md#shots) hit the Combatant shot at. |
| Volley playback | The playing of one Volley of the [Shot type](../../mechanics/tactical-combat.md#shots) on the Shooting simulator's views, from a lowered weapon, as its [Firing cone](../../mechanics/tactical-combat.md#shots) narrows and its [Fires](../../mechanics/tactical-combat.md#shots) follow, without any time of the [Tactical combat](../../mechanics/tactical-combat.md#combat-map) passing. |

# Opening the Shooting simulator

The Shooting simulator is a tool of the Game designer, as the [Combat simulator V2](combat-simulator-v2.md#glossary) is, so [the same gate](combat-simulator-v2.md#opening-the-combat-simulator-v2) hides both, and a test reaches it without the gate in the same way.

# Layout

The shot is judged by how it looks and by its numbers at once, so the [Map view](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary), the Sights view, and the controls of the shot stand side by side, and the Sights view stays in sight while the numbers change. Either view can be made the large one, and the controls can take most of the screen, so that all charts or all values are seen at once.

On request both views draw the outline of every [Voxel](../../mechanics/tactical-combat.md#combat-map) over each Piece and over each Combatant, in their [Side colour](combat-simulator-v2.md#glossary), so that the Game designer sees what a shot meets.

# Ground

The ground is a bare floor that the screen builds and that is not content, with room for the shooter near and far, in front of the target and to their side. It is drawn as a floor and nothing more. The Game designer puts cover round the target, e.g. [Sandbags](../../mechanics/tactical-combat.md#pieces) or a [Wall](../../mechanics/tactical-combat.md#pieces) past which the target leans, so that what cover takes from a shot is measured.

# Shooter, target, and Second Agent

Two shots differ only by what the Game designer sets. The Combatants are unhurt and wear no armor, and they have the [Attributes](../../mechanics/attributes.md#glossary) of a trained soldier, but for those that a control sets. The target is [invincible](../../mechanics/tactical-combat.md#combatants), so that they are shot at again and again, and nothing hides them from the shooter but what stands between the two.

What is set is what the rules read of a shot: the Weapon and the [Shot type](../../mechanics/tactical-combat.md#shots), how well the shooter shoots and how they last moved, how each of the two holds themselves, and where they stand. The target may be taken to cross the line of the shot. That sets only what the Firing cones are measured for: the target never leaves their [Tile](../../mechanics/tactical-combat.md#combat-map), and their figure walks on the spot in the gait of their [Step type](../../mechanics/tactical-combat.md#position-and-sight).

The Second Agent shows what one of the shooter's own side in the way takes from a shot, e.g. how far ahead of a shooter who is not [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) the Second Agent may kneel and still be shot over. They are invincible too, and they change no Firing cone.

# Firing cone and Hit chance

The Firing cone the screen shows is that of the first [Fire](../../mechanics/tactical-combat.md#shots) of a [Volley](../../mechanics/tactical-combat.md#shots), or one that the Game designer sets by hand.

- **On the Map view:** the [Aim lines](quick-combat-replay.md#glossary), from the shooter's [Weapon voxel](../../mechanics/tactical-combat.md#bodies) to the [Aim point](../../mechanics/tactical-combat.md#shots) and at the Firing cone to either side, dashed lines at half of it, within which half the shots fall, and between the outer lines a faint fill, so that the Firing cone reads at 50 Tiles.
- **Sights view:** the [Combat map](../../mechanics/tactical-combat.md#combat-map) drawn as the Map view draws it, seen from the shooter's Weapon voxel toward the Aim point and zoomed so that the target and the Firing cone both fit. While a Volley is played, the widest Firing cone of that Volley fits, so that the circle is whole at every time and the view stays still. Over it stand a circle of the Firing cone, a dashed circle of half of it, and a cross at the Aim point. The Game designer may set another Aim point in it than the one the rules choose.
- **Where the shot goes:** the [Hit chance](../../mechanics/combat.md#combat-rounds-and-results), the share that a [Piece](../../mechanics/tactical-combat.md#pieces) stops, the share that hits the Second Agent, and the share that goes past.

## Volley playback

A Firing cone read at one instant says nothing of how long it takes to reach it, so the Volley playback shows the time of a shot: how long the weapon takes to come up, to settle, and to come back from the recoil, and when each Fire falls. Both views show the Firing cone and the shooter's figure as they are at each moment, as a Tactical combat draws them.

# Charts

Whether the numbers of one Weapon are right shows beside those of the others, so the charts measure every Weapon at once, on the ground as it stands:

- **Firing cone against the time of the [Aim](../../mechanics/tactical-combat.md#shots):** how fast each Weapon settles.
- **Hit chance against distance:** how far each Weapon is good for. The shooter is moved along the line from the target, so cover and the Second Agent bend the curves.
- **Shot after shot:** how the Firing cone opens with each Fire and closes between them.
- **Hits expected in a given time:** which Shot type serves each Weapon best at a given distance.

# Hit counts

Where a Volley makes more than one shot, its Hit chances do not say how many of them hit. So the Hit counts give the [Probability](../../foundation/numbers.md#glossary) that exactly so many hit, and that at least so many do, for a Volley from a lowered weapon and for one that aims again at once after another.

# Values

The Shooting values are tuned where their effect is seen: a value changed stands at once in every Firing cone, Hit chance, chart, and Fire of the screen. The Shooting values can be copied as the text of their [GDR](../../foundation/core-concepts.md#game-build-and-content) files, so that a value found right becomes content.

The screen opens as it was left, with the edits, in every later [Session](../../foundation/core-concepts.md#campaign-and-session), by a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting.

# Fire mode

Fire mode lets shots fly, so that what the Hit chances promise is seen against what happens. The Game designer fires one Volley to watch it, or many to count how often they hit, and the share that hit stands beside the share expected. Each shot leaves a mark where it ended, on the Map view and in the Sights view, in Positive where it hit the target, in Text secondary where a Piece stopped it, and in Danger where it went past.

A shot that is fired follows the rules and nothing else, so none is fired while the Firing cone shown is another than the rules would give it, e.g. one set by hand: the shots would not match what is shown. Volleys are fired again exactly as they were from their seed.

# Screenshot

The Shooting simulator as the game draws it:

![Shooting simulator Screenshot](../../../../images/screens/shooting-simulator.png)

_Captured on 2026-12-28 02:17 UTC._
