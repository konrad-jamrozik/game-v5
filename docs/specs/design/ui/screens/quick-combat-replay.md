# Quick Combat Replay

| Metadata | Value |
| --- | --- |
| Spec ID | CRPLAY |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Quick combat replay is for, how it draws the Combatants and their attacks on the Battlefield, what each way of playing it serves, and what its colours of an attack tell. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Quick combat replay lets the Player watch a [Quick combat](../../mechanics/quick-combat.md) instead of reading what it came to: it plays the fight back, attack by attack, as shots between the figures of the Combatants on a Battlefield, so that who fought whom, who had cover, and who fell is seen at a glance.

It shows only what happened in the Quick combat and fights nothing again. Where a figure stands decides nothing: in a Quick combat nobody stands anywhere, so the Battlefield is a picture of the fight, not part of its rules.

The Quick combat replay is a part of the [Quick Combat Simulator](quick-combat-simulator.md), and it also shows the Quick combat of a [Mission](../../mechanics/missions.md#quick-combat-of-a-mission). In a Tactical combat where somebody stands decides much, so that one is watched on the Map view of the [Combat Simulator](combat-simulator.md) instead.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Quick combat replay | The view that plays one [Quick combat](../../mechanics/quick-combat.md#glossary) back, as attacks between the figures of its [Combatants](../../mechanics/domain-model.md#combatants) on the Battlefield. | Combat replay |
| Battlefield | The grid of the Quick combat replay on which one figure stands for each Combatant of both sides. |  |
| Attack list | The list of every attack of the Quick combat shown, in the order in which it was made. | Combat log |
| Aim lines | The one of the [Options](#options) of the Quick combat replay that joins each attacker to whomever they attack by a faint dashed line. |  |

# Battlefield layout

The Battlefield places the two sides apart so that every shot reads as crossing from one to the other. It is a grid 40 cells wide and 32 cells high: the Agents stand on its left half and the Enemies on its right half. The same Quick combat always shows every figure in the same place. The Battlefield stands at the left, as large as the height of the screen lets it be, and what stands beside it takes the rest of the width.

Both sides start a little farther back and move up together as they [meet](../../mechanics/quick-combat.md#how-the-sides-meet), so that the Player sees them come closer. The grid is far too small to draw their distance to scale, so it stands in [Tiles](../../mechanics/tactical-combat.md#combat-map) on a line above them. Otherwise a figure never leaves its place, except to lunge with a blade.

Every figure stands apart, so that a shot never reads as aimed at a neighbour: none of the eight cells around a figure holds another figure. A side therefore stands in columns two cells apart, with the figures of a column at least two rows apart; nine such columns of one half still hold more figures than a side of any [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has.

Each side stands several columns deep, and how near the other side a figure stands follows how strong its Combatant is, so that a side reads as a front line of its weakest with its elite behind them. Among the Combatants of their side, the lower a Combatant's [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) at [Combat start](../../mechanics/combat.md#combat-rounds-and-results), the nearer the other side their figure tends to stand, and the higher, the nearer its own edge of the Battlefield. A side stands seven columns deep, or up to nine when it has more Combatants than seven columns hold. Chance moves a figure a little from the column its Combat rating alone gives it, so that a side of equal Combatants still stands spread over its columns. A column that is full passes a Combatant to the nearest column with room, so that a crowded rank of strength spreads over neighbouring columns.

The figures of one column stand evenly spaced around the middle row of the Battlefield: at most four rows apart, so that a column of few figures gathers at the middle, and closer when the column holds more than that fits, down to two rows apart. A column fills from the middle outwards, in order of Combat rating: the highest stands nearest the middle row, and each next one takes the free place nearest it, above before below when two are as near. A column's strongest Combatant therefore stands at its middle, and Combatants of equal strength spread evenly above and below it, e.g. a Cult leader in the back column stands on the middle row with the four Commanders of their column two above and two below them. Combatants of equal Combat rating fill in the fixed order of their side. Columns whose figures stand four rows apart are staggered, each one row below the column before it, so that the names beside the figures have room; the back column, which holds the strongest of a side, stands unshifted, so that a figure at its middle stands on the middle row.

# Figures

A figure shows what the Player must know about its Combatant without a table: whose side they are on, what kind they are, how much [Health](../../mechanics/attributes.md#glossary) and armor they have left, how good they are, and what keeps them from attacking.

- **Name:** each figure is named beside it, an [Agent](../../mechanics/domain-model.md#agency-and-agents) by their [last name](../gui.md#agent-shown-by-name) and an [Enemy](../../mechanics/domain-model.md#combatants) by their [short Enemy label](../gui.md#glossary). A name that would lie over another figure or another name, e.g. in a crowded column, is left out, and the names of a side are placed in its fixed order. The pointer resting on a figure names it in a tooltip, an Agent by their [Agent name](../../mechanics/agents-spec.md#agent-names) and an Enemy by their [Enemy label](../gui.md#enemy-labels), and tells how good they are, what they carry and wear, how much Health and armor they have left of what they had, how exhausted they are, and what holds of them at that moment, e.g. that they are Ducking. It gives their [Combat rating](../../mechanics/combat.md#combat-rating) at that moment out of the one at Combat start, with the share in percent rounded down to one decimal, e.g. "CR 150/240 (62.5%)", so that how much their wounds and their [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant) weaken them is read at a glance.
- **Agent:** a circle in Positive.
- **Enemy:** a shape, a colour, and chevrons inside the shape that say how strong they are, as [Enemy figures](#enemy-figures) gives them.
- **Health:** the figure is filled with its colour from the bottom, as far as the Health that the Combatant has left is of all the Health they can have, so that it empties from the top as they are hit.
- **Armor:** a rim around the figure in Text muted, the thicker the more [current armor](../../mechanics/combat.md#damage-and-armor) the Combatant has, so that a hit thins the rim before it empties the figure, and a Combatant with no current armor has no rim.
- **Condition:** a figure whose Combatant is [Incapacitated](../../mechanics/combat.md#condition-and-strength-in-a-fight) is dimmed and has a dashed outline, and that of a dead one is empty and crossed out.
- **Cover:** a low wall stands before a figure, on the side of its opponents, in each [Combat round](../../mechanics/combat.md#combat-rounds-and-results) in which the Combatant has cover.
- **Ducking:** the figure is smaller while its Combatant is [Ducking](../../mechanics/tactical-combat.md#state-of-a-combatant).
- **Unnerved:** an exclamation mark in Warning stands over the figure while its Combatant is [Unnerved](../../mechanics/tactical-combat.md#state-of-a-combatant).
- **No place to attack from:** the figure is fainter in each Combat round in which its Combatant [finds none](../../mechanics/quick-combat.md#who-can-shoot), so that the Player sees why so many do not shoot.
- **[Rank insignia](../gui.md#glossary):** beside an Agent's figure, that of its [Rank](../gui.md#ranks), as [Rank on the Battlefield](#rank-on-the-battlefield) gives it.

## Enemy figures

The shape of an Enemy's figure says how strong they are at a glance: the stronger, the more corners, and each shape has a colour of its own. Within one shape, the stronger ones carry more upward chevrons inside the shape. The figure follows the place of their EnemyArchetype in the [EnemyArchetype order](../gui.md#enemyarchetype-order). An Enemy whom the Game designer made up looks like the strongest EnemyArchetype that is no better than they are.

| Place | Shape    | Colour       | Chevrons inside |
| ----- | -------- | ------------ | --------------- |
| 1     | Triangle | Enemy yellow | None            |
| 2     | Triangle | Enemy yellow | One             |
| 3     | Triangle | Enemy yellow | Two             |
| 4     | Square   | Enemy amber  | None            |
| 5     | Square   | Enemy amber  | One             |
| 6     | Pentagon | Enemy orange | None            |
| 7     | Pentagon | Enemy orange | One             |
| 8     | Hexagon  | Enemy red    | None            |
| 9 on  | Heptagon | Enemy violet | None            |

The chevrons are alike in shape and size and stand centred in the shape, two of them one above the other. They are drawn in the figure's colour where the figure is empty and in Background where it is filled, so that they show however much Health is left.

## Rank on the Battlefield

The figure of an Agent shows the Rank insignia of the [Rank](../gui.md#glossary) that their [Average level](../../mechanics/attributes.md#glossary) earns. It does not change as the Agent is worn down in the fight. A Rank without a Rank insignia shows nothing, and the Rank's `name` is not shown. An Enemy's figure has no Rank insignia, because its [shape](#enemy-figures) already says how strong they are.

# Shots

Each Weapon attacks in its own way, so that the Player sees what a Combatant is armed with without reading the Attack list. An attack is drawn in this order: the attacker is marked by a ring that spreads and fades around them, unless the Attacker mark of the Options is off, their Weapon fires, the shot crosses to the target, the shot lands or passes beside the target, and a hit thins the target's rim, empties their figure, and shows its damage outcome above it. What the attack sounds like is said by the [Quick combat replay Sounds](../sounds.md#quick-combat-replay-sounds).

In one attack a Combatant fires several times, and more often than the eye can follow. So the shot is drawn a few times at most, one after another, and as large a part of them hits as of the [Fires](../../mechanics/tactical-combat.md#shots).

The shot of an attack is the `shot` of the [Weapon](../../mechanics/combat.md#weapon) the attack is made with, whichever side the attacker is on. Whoever strikes, e.g. because they have no round left, attacks with a blade, whatever their Weapon is. The shots are of three kinds, told apart at a glance: a blade, the kinetic shots of guns, and the energy shots of lasers. Within a kind, the shot of a stronger Weapon has more to it, so that the Player reads the strength of a Weapon from how much its shot shows.

A shot that misses is aimed beside the target and flies on past them, and a blade that misses slashes beside them. A hit shakes the target. An attack always looks the same however often it is played, e.g. with the Repeat button: where its sparks fly follows from its place in the Attack list.

## Blade

The `blade` is the one shot that crosses no distance: the attacker lunges to the target and returns to their own cell. Its hit is a tapered slash in Muzzle across the target, with three sparks in Tracer.

## Kinetic shots

A bullet is too fast to see, so a kinetic shot shows that a gun fired more than it shows the bullet. Every kinetic shot has these parts:

- **Muzzle flash:** a short flame in Muzzle with a core in Tracer at the attacker, pointing at the target, followed by a puff of smoke in Text muted that drifts up.
- **Round:** a small dot with a thin streak behind it, both without a glow, in Muzzle unless the table says otherwise. It crosses in at most a tenth of the time the attack takes, so that the hit follows the flash almost at once.
- **Hit:** sparks in Tracer that fly back from the target toward the attacker.

| Shot | Firing | Crossing | Hit |
| --- | --- | --- | --- |
| `light_pistol` | A small flash. | One round with a short streak. | Three sparks. |
| `heavy_pistol` | A larger flash, and a casing in Brass thrown from the attacker. | One round with a longer streak. | Five sparks. |
| `rifle` | A long flash and a casing, and the attacker recoils. | One round, faster, with a long streak. It leaves a line of smoke that lifts and fades. | Six sparks, and spall in Text thrown out behind the target. |
| `sighted_rifle` | Before it fires, four brackets in Tracer red close on the target. Then as the `rifle`, with a ring that spreads from the muzzle. | As the `rifle`, in Tracer red. | Seven sparks and more spall. |
| `machine_gun` | Five rounds one after another, each with a flash, a casing, and a recoil. | The rounds spread a little around the aim. The third is in Tracer red; the others are fainter streaks without a dot. | Three sparks and a little spall for each round. |
| `submachine_gun` | Three rounds in quick succession, each with a small flash and a casing. | The rounds spread a little around the aim, each a short streak. | Two sparks for each round. |
| `shotgun` | One wide flash, a ring that spreads from the muzzle, and a casing, and the attacker recoils far. | Eight small rounds that fan out around the aim, each a short streak without a dot. | A wide scatter of sparks, and spall. |

## Energy shots

A laser is seen, so an energy shot glows, which no kinetic shot does: its muzzle gathers light before it fires, and its beam is there at once from the attacker to the target.

| Shot | Firing | Crossing | Hit |
| --- | --- | --- | --- |
| `laser_pistol` | The muzzle glows in Beam for a moment. | A thin beam in Beam with a core in Muzzle, gone again almost at once. | A glow in Beam that spreads over the target, and four embers that fall. |
| `laser_rifle` | Motes in Beam gather at the muzzle. | A thicker beam that holds, flickers, and narrows as it fades, and leaves a faint line behind. | A larger glow and nine embers. |
| `focused_laser_rifle` | The longest gathering, under a closing ring in Beam fringe. | The thickest beam, with a halo and two wound filaments in Beam fringe, and three rings that run along it. | The largest glow, fifteen embers, a ring that spreads, and the target outlined in Beam while it fades. |

Within one shot, the streak of a round is the longer and a beam the thicker the higher the attacker's [effective weapon damage](../../mechanics/combat.md#damage-and-armor).

# Blasts

An [Explosive](../../mechanics/tactical-combat.md#blasts) harms several people at once, which no shot does, so the Player must see that one attack did all of it. One that is thrown flies to the target in an arc, one that is launched flies straight with smoke behind it, and one that is set blinks beside the target until it bursts. Its [Blast](../../mechanics/tactical-combat.md#blasts) spreads from the target in a ring, and a faint line runs from there to everybody else whom it harms, wherever their figures stand. Each of them shows a damage outcome of their own, with the [Stun](../../mechanics/tactical-strain.md#the-body) under it.

The kinds of Blast look different, by the `blast` of the [Explosive](../../mechanics/tactical-combat.md#explosive): fragments fly from most of them, flames rise from an `incendiary` one, and a `flash` leaves nothing but light. The stronger the Blast, the wider its ring.

# Whole screen

The Battlefield needs all the room there is, so the Quick combat replay covers the whole screen, and closing it shows again what it was opened from. In the game it has less room than on a simulator, so in the game it [may be simpler](../visual-design.md#fights-in-the-game). The [Tactical setup seed](../../mechanics/tactical-combat.md#play) of the Quick combat can be copied, so that the same fight can be fought again at another time, in either kind of [Combat](../../mechanics/combat.md#combat-rounds-and-results).

# Playback

The Player sets the pace: one attack at a time to study a Quick combat, or all of it at a chosen pace to see how it went. These ways of playing stand side by side:

- **At a pace:** a few fixed paces, from slow to very fast, play the Quick combat to its end. A pace always plays the same way, whatever the Options are, and leaves them as they are, so that the Options keep what the Player set for the steps.
- **Step by step:** one attack, one [Phase](../../mechanics/combat.md#combat-rounds-and-results), one [Combat round](../../mechanics/combat.md#combat-rounds-and-results), or the whole Quick combat is played at a time, as the Options say. A step can be played again as often as needed, and attacks can be gone back over one by one.
- **From any attack:** the Player picks an attack by a slider or in the Attack list. The Quick combat is then shown as it stood right before that attack, and the attack is played, so that the Player sees the shot and not only its result.

## Options

The Options say how the steps play, e.g. how long one attack takes. They are set once and then left alone, so they stay hidden until asked for, and whether they are shown stays as the Player last left it. Each is named by one or two words and explained nowhere on the screen, so that all of them take little room. They also say how attacks follow one another and what is drawn around them:

- **Overlap:** the next attack starts without waiting for the last one to finish.
- **Instant:** all attacks of a Phase play at the same time, and several hits on one target show their damage outcomes as one sum.
- **Aim lines:** they show who attacks whom, and can be turned off because in a Quick combat of many Combatants they hide the shots. Whoever picks an attack looks for who attacked whom, so that attack has its line even with the Aim lines off.
- **Attacker mark:** each attack begins with the ring around its attacker. With it off, an attack does not wait for the ring either. It holds for every way of playing, and no pace changes it, since it is a matter of taste rather than of pace, and it too stays as the Player last left it.

## Attack being played

The attack being played is told in words as well, from its attacker and its target to its result, and so is the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results) at the end. They name the chance of a hit and what it follows from, i.e. how good the attacker is, how far away the target is, and whether the target is in cover, and then what the attack took from whom. These words never move the controls below them as the attacks are played.

Beside the attack stand the [Combat ratings](../../mechanics/combat.md#condition-and-strength-in-a-fight) of the two sides as of the last Combat round completed. That of the Enemies counts the [Ground factor](../../mechanics/missions.md#glossary) all the time, so that the two compare as they did before the fight.

## Attack list colours

Whether a hit or a miss is good for the Player depends on who made the attack, so no colour means "hit" or "damage" by itself. The colours of the Attack list tell instead whose attack it is, and whom its outcome favours.

# Screenshot

The Quick combat replay as the game draws it:

![Quick combat replay Screenshot](../../../../images/screens/quick-combat-replay.png)

_Captured on 2026-12-28 14:26 UTC._
