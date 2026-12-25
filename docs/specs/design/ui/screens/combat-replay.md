# Combat Replay

| Metadata | Value |
| --- | --- |
| Spec ID | CRPLAY |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Combat replay is for and where the Player reaches it, how it draws the Combatants and their attacks on the Battlefield, and what each way of playing it serves. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Combat replay lets the Player watch a Combat instead of reading it: it plays the Combat log back, attack by attack, as shots between the figures of the Combatants on a Battlefield, so that who fought whom, who wore armor, and who fell is seen at a glance. It is one step away in the [Turn Report View](turn-report-view.md), like the Combat report it is drawn from.

It shows only what the Combat report holds and fights nothing again, so in a Campaign it exists only for a Combat whose Combat report the Turn report still holds. Another screen may show the same Combat replay for a Combat report of its own. Where a figure stands decides nothing: the Battlefield is a picture of the Combat, not part of its rules.

# Glossary

| Term | Definition |
| --- | --- |
| Combat replay | The view, e.g. of the Turn Report View, that plays one [Combat](../../mechanics/domain-model.md#combat) back from its [Combat report](../../mechanics/domain-model.md#combat), as attacks between the figures of its [Combatants](../../mechanics/domain-model.md#combat) on the Battlefield. |
| Battlefield | The square grid of the Combat replay on which one figure stands for each [Combatant](../../mechanics/domain-model.md#combat) of both sides. |
| Aim lines | The one of the [Options](#options) of the Combat replay that joins each attacker to their defender by a faint dashed line. |

# Watch Combat replay button

The Player reaches the Combat replay from wherever a [Combat](../../mechanics/domain-model.md#combat) is summed up, i.e. from each [Combat report](../../mechanics/domain-model.md#combat) and its row in the Turn Report View, and from the [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) in the [Turn summary](turn-summary.md).

# Battlefield layout

The Battlefield places the two sides apart so that every shot reads as crossing from one to the other. It is a grid 40 cells wide and 32 cells high: the Agents stand on its left half and the Enemies on its right half. A figure never leaves its cell, except to lunge with a blade, and the same Combat always shows every figure in the same cell. The Battlefield stands at the left, as large as the height of the screen lets it be, and what stands beside it takes the rest of the width.

Every figure stands apart, so that a shot never reads as aimed at a neighbour: none of the eight cells around a figure holds another figure. A side therefore stands in columns two cells apart, with the figures of a column at least two rows apart; nine such columns of one half still hold more figures than a side of a Combat has.

Each side stands several columns deep, and how near the other side a figure stands follows how strong its Combatant is, so that a side reads as a front line of its weakest with its elite behind them. Among the Combatants of their side, the lower a Combatant's [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) at [Combat start](../../mechanics/combat.md#combat-rounds-and-results), the nearer the other side their figure tends to stand, and the higher, the nearer its own edge of the Battlefield. A side stands seven columns deep, or up to nine when it has more Combatants than seven columns hold. Chance moves a figure a little from the column its Combat rating alone gives it, so that a side of equal Combatants still stands spread over its columns. A column that is full passes a Combatant to the nearest column with room, so that a crowded rank of strength spreads over neighbouring columns.

The figures of one column stand evenly spaced around the middle row of the Battlefield: at most four rows apart, so that a column of few figures gathers at the middle, and closer when the column holds more than that fits, down to two rows apart. A column fills from the middle outwards, in order of Combat rating: the highest stands nearest the middle row, and each next one takes the free place nearest it, above before below when two are as near. A column's strongest Combatant therefore stands at its middle, and Combatants of equal strength spread evenly above and below it, e.g. a Cult leader in the back column stands on the middle row with the four Commanders of their column two above and two below them. Combatants of equal Combat rating fill in the fixed order of their side. Columns whose figures stand four rows apart are staggered, each one row below the column before it, so that the names beside the figures have room; the back column, which holds the strongest of a side, stands unshifted, so that a figure at its middle stands on the middle row.

# Figures

A figure shows what the Player must know about its Combatant without a table: whose side they are on, what kind they are, how much health and armor they have left, and how skilled they are.

- **Name:** each figure is named beside it, an [Agent](../../mechanics/domain-model.md#agency-and-agents) by their [last name](../gui.md#agent-shown-by-name) and an [Enemy](../../mechanics/domain-model.md#combat) by their [short Enemy label](../gui.md#glossary). A name that would lie over another figure or another name, e.g. in a crowded column, is left out, and the names of a side are placed in its fixed order. The pointer resting on a figure names it in a tooltip, an Agent by their [Agent name](../../mechanics/agents-spec.md#agent-names) and an Enemy by their [Enemy label](../gui.md#enemy-labels), with their health and armor as what is left of what they started the Combat with, e.g. "health 24/30 · armor 12/20", and their [effective skill](../../mechanics/agents-spec.md#effective-skill) at that moment of the Combat out of their base skill, with the share in percent rounded down to one decimal, e.g. "skill 200/300 (66.6%)", and their [Combat rating](../../mechanics/combat.md#combat-rating) at that moment out of their Combat rating at Combat start, with the share shown the same way, e.g. "CR 150/240 (62.5%)", so that how much their wounds and [exhaustion](../../mechanics/agents-spec.md#combatant-attributes) weaken them is read at a glance.
- **Agent:** a circle in Positive.
- **Enemy:** a shape, a colour, and chevrons inside the shape that say its EnemyArchetype, as [Enemy figures](#enemy-figures) gives them.
- **Health:** the figure is filled with its colour from the bottom, as far as the Combatant's [current health](../../mechanics/agents-spec.md#combatant-attributes) is of their [effective max health](../../mechanics/agents-spec.md#combatant-attributes), so that it empties from the top as they are hit.
- **Armor:** a rim around the figure in Text muted, the thicker the more [current armor](../../mechanics/agents-spec.md#combatant-attributes) the Combatant has, so that a hit thins the rim before it empties the figure, and a Combatant with no current armor has no rim.
- **Condition:** a figure whose Combatant is [Incapacitated](../../mechanics/combat.md#combatant-condition-in-a-combat) is dimmed and has a dashed outline, and that of a dead one is empty and crossed out.
- **[Rank insignia](../gui.md#glossary):** beside an Agent's figure, that of its [Rank](../gui.md#ranks), as [Rank on the Battlefield](#rank-on-the-battlefield) gives it.

## Enemy figures

The shape of an Enemy's figure says how strong its EnemyArchetype is at a glance: the stronger, the more corners, and each shape has a colour of its own. Within one shape, the stronger EnemyArchetypes carry more upward chevrons inside the shape. The figure follows the place of the EnemyArchetype in the [EnemyArchetype order](../gui.md#enemyarchetype-order):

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

The chevrons are alike in shape and size and stand centred in the shape, two of them one above the other. They are drawn in the figure's colour where the figure is empty and in Background where it is filled, so that they show at any [health](#figures).

## Rank on the Battlefield

An Agent's figure shows the Rank insignia of the [Rank](../gui.md#ranks) that their [base skill](../../mechanics/agents-spec.md#combatant-attributes) at [Combat start](../../mechanics/combat.md#combat-rounds-and-results) earns, so that it does not change as the Agent is worn down in the Combat; a [Rank](../gui.md#glossary) without a Rank insignia shows nothing, and the Rank's `name` is not shown. An Enemy's figure has no Rank insignia, because its [shape](#enemy-figures) already says how strong their kind is.

# Shots

Each Weapon attacks in its own way, so that the Player sees what a Combatant is armed with, and when an Agent has run out of [Ammo](../../mechanics/combat.md#ammo), without reading the [Combat log](../../mechanics/combat.md#combat-rounds-and-results). An attack is drawn in this order: the attacker is marked by a ring that spreads and fades around them, unless the Attacker mark of the Options is off, their Weapon fires, the shot crosses to the defender, the shot lands or passes beside the defender, and a hit thins the defender's rim, empties their figure, and shows its damage outcome above it. What the attack sounds like is said by the [Combat replay Sounds](../sounds.md#combat-replay-sounds).

The shot of an attack is the `shot` of the [Weapon](../../mechanics/combat.md#weapon) the attack is made with, whichever side the attacker is on, e.g. an Agent's attack after their Ammo has run out has the shot of the Fallback Weapon. The shots are of three kinds, told apart at a glance: a blade, the kinetic shots of guns, and the energy shots of lasers. Within a kind, the shot of a stronger Weapon has more to it, so that the Player reads the strength of a Weapon from how much its shot shows.

A shot that misses is aimed beside the defender and flies on past them, and a blade that misses slashes beside them. A hit shakes the defender. An attack always looks the same however often it is played, e.g. with the Repeat button: where its sparks fly follows from its place in the Combat log.

## Blade

The `blade` is the one shot that crosses no distance: the attacker lunges to the defender and returns to their own cell. Its hit is a tapered slash in Muzzle across the defender, with three sparks in Tracer.

## Kinetic shots

A bullet is too fast to see, so a kinetic shot shows that a gun fired more than it shows the bullet. Every kinetic shot has these parts:

- **Muzzle flash:** a short flame in Muzzle with a core in Tracer at the attacker, pointing at the defender, followed by a puff of smoke in Text muted that drifts up.
- **Round:** a small dot with a thin streak behind it, both without a glow, in Muzzle unless the table says otherwise. It crosses in at most a tenth of the time the attack takes, so that the hit follows the flash almost at once.
- **Hit:** sparks in Tracer that fly back from the defender toward the attacker.

| Shot | Firing | Crossing | Hit |
| --- | --- | --- | --- |
| `light_pistol` | A small flash. | One round with a short streak. | Three sparks. |
| `heavy_pistol` | A larger flash, and a casing in Brass thrown from the attacker. | One round with a longer streak. | Five sparks. |
| `rifle` | A long flash and a casing, and the attacker recoils. | One round, faster, with a long streak. It leaves a line of smoke that lifts and fades. | Six sparks, and spall in Text thrown out behind the defender. |
| `sighted_rifle` | Before it fires, four brackets in Tracer red close on the defender. Then as the `rifle`, with a ring that spreads from the muzzle. | As the `rifle`, in Tracer red. | Seven sparks and more spall. |
| `machine_gun` | Five rounds one after another, each with a flash, a casing, and a recoil. | The rounds spread a little around the aim. The third is in Tracer red; the others are fainter streaks without a dot. | Three sparks and a little spall for each round. |
| `submachine_gun` | Three rounds in quick succession, each with a small flash and a casing. | The rounds spread a little around the aim, each a short streak. | Two sparks for each round. |
| `shotgun` | One wide flash, a ring that spreads from the muzzle, and a casing, and the attacker recoils far. | Eight small rounds that fan out around the aim, each a short streak without a dot. | A wide scatter of sparks, and spall. |

## Energy shots

A laser is seen, so an energy shot glows, which no kinetic shot does: its muzzle gathers light before it fires, and its beam is there at once from the attacker to the defender.

| Shot | Firing | Crossing | Hit |
| --- | --- | --- | --- |
| `laser_pistol` | The muzzle glows in Beam for a moment. | A thin beam in Beam with a core in Muzzle, gone again almost at once. | A glow in Beam that spreads over the defender, and four embers that fall. |
| `laser_rifle` | Motes in Beam gather at the muzzle. | A thicker beam that holds, flickers, and narrows as it fades, and leaves a faint line behind. | A larger glow and nine embers. |
| `focused_laser_rifle` | The longest gathering, under a closing ring in Beam fringe. | The thickest beam, with a halo and two wound filaments in Beam fringe, and three rings that run along it. | The largest glow, fifteen embers, a ring that spreads, and the defender outlined in Beam while it fades. |

Within one shot, the streak of a round is the longer and a beam the thicker the higher the attacker's [effective weapon damage](../../mechanics/agents-spec.md#combatant-attributes).

# Whole screen

The Battlefield needs all the room there is, so the Combat replay covers the whole screen it was opened on, on the [Campaign](../../foundation/core-concepts.md#campaign-and-session) screen as on the screen of [Combat Simulator](combat-simulator.md). On the Campaign screen it stays a place of the [View trail](campaign-screen.md#view-trail) all the same, so the Player goes back from it as from any other. But for going back, the Campaign screen takes no keyboard shortcut while the Combat replay is shown, because the Player would not see what the key did.

The Combat report of the same Combat is one step away, so that the Player can read the numbers behind what they watch. The [Combat setup seed](../../mechanics/combat.md#combat-rounds-and-results) of the Combat can be copied, so that the same Combat can be fought again on its own.

# Playback

The Player sets the pace: one attack at a time to study a Combat, or all of it at a chosen pace to see how it went. These ways of playing stand side by side:

- **At a pace:** a few fixed paces, from slow to very fast, play the Combat to its end. A pace always plays the same way, whatever the Options are, and leaves them as they are, so that the Options keep what the Player set for the steps.
- **Step by step:** one attack, one [Phase](../../mechanics/combat.md#combat-rounds-and-results), one [Combat round](../../mechanics/combat.md#combat-rounds-and-results), or the whole Combat is played at a time, as the Options say. A step can be played again as often as needed, and attacks can be gone back over one by one.
- **From any attack:** the Player picks an attack by a slider or in the [Combat log](../../mechanics/combat.md#combat-rounds-and-results). The Combat is then shown as it stood right before that attack, and the attack is played, so that the Player sees the shot and not only its result.

## Options

The Options say how the steps play, e.g. how long one attack takes. They are set once and then left alone, so they stay hidden until asked for, and whether they are shown stays as the Player last left it. Each is named by one or two words and explained nowhere on the screen, so that all of them take little room. They also say how attacks follow one another and what is drawn around them:

- **Overlap:** the next attack starts without waiting for the last one to finish.
- **Instant:** all attacks of a Phase play at the same time, and several hits on one defender show their damage outcomes as one sum.
- **Aim lines:** they show who attacks whom, and can be turned off because in a Combat of many Combatants they hide the shots. Whoever picks an attack looks for who attacked whom, so that attack has its line even with the Aim lines off.
- **Attacker mark:** each attack begins with the ring around its attacker. With it off, an attack does not wait for the ring either. It holds for every way of playing, and no pace changes it, since it is a matter of taste rather than of pace, and it too stays as the Player last left it.

## Attack being played

The attack being played is told in words as well, from its attacker and its defender to its result, and so is the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results) at the end. The result says what a hit took from the defender, and how narrowly the attack hit or missed, as its margin: the difference between its [Hit chance](../../mechanics/combat.md#combat-rounds-and-results) and its [Hit roll](../../mechanics/combat.md#combat-rounds-and-results). Nothing on the screen explains the margin. These words never move the controls below them as the attacks are played.

Beside the attack stand the [Combat ratings](../../mechanics/combat.md#combatant-condition-in-a-combat) of the two sides as of the last Combat round completed.

# Screenshot

The Combat replay as the game draws it:

![Combat replay Screenshot](../../../../images/screens/combat-replay.png)

_Captured on 2026-12-12 04:11 UTC._

# TODOs

- TODO (later): Let the Player change a Combat from the Combat replay, e.g. choose whom a Combatant attacks, and have the Advance turn apply the changed result.
- TODO (later): Make where a figure stands in the [Battlefield layout](#battlefield-layout) matter, e.g. through range, obstacles, and movement.
