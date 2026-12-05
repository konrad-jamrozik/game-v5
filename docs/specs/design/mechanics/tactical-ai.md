# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The Tactical AI: for which Combatants of a Tactical combat it decides, and when; the Stance of a Combatant; the Tile score and its terms; the Tactical order that a decision gives; the retreat it starts for the Agents' side; the Tactical inputs that steer it; and the TacticalAiParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Tactical combat](tactical-combat.md#combat-map) every Combatant acts at the same time, so nobody can tell each of them what to do at every moment. The Tactical AI does: it gives each Combatant its Tactical orders, for both sides and by the same rules, so that a Tactical combat plays out with nobody at the controls. Whoever plays it steers from above, by the Stance of a Combatant, and overrides the Tactical AI wherever they give a Tactical order themselves.

One number carries every decision. The Tile score says, for a Tile a Combatant could stand on, what the Combatant would deal from there, less what it would take there and what getting there costs. Nothing else tells a bold Combatant from a careful one: a Stance and a wound only change how much what it would take weighs, so a wounded Combatant draws back by the same sum that sends a fresh one forward.

The Tactical AI chooses only among what [Tactical Combat](tactical-combat.md) lets a Combatant do, and it knows what the state of the Tactical combat holds, which hides nothing.

# Glossary

## Deciding

Who decides for a [Combatant](domain-model.md#combat), and what steers the decision.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical AI | What gives the Combatants of a [Tactical combat](tactical-combat.md#combat-map) their [Tactical orders](tactical-combat.md#play) where no [Tactical input](tactical-combat.md#play) does. | Bot; computer player; enemy AI |
| Stance | How boldly one Combatant is to fight: Push forward, Hold position, or Fall back. | Posture; behaviour; aggression |
| Push forward | The Stance that draws a Combatant toward the Combatants of the other side. | Advance; attack, naming a Stance |
| Hold position | The Stance that keeps a Combatant near the [Tile](tactical-combat.md#combat-map) on which it took the Stance. | Defend; stay |
| Fall back | The Stance that draws a Combatant toward the [Starting area](tactical-combat.md#combat-map) of its side. | Withdraw; retreat, naming a Stance |
| Candidate Tile | A Tile that a Combatant weighs standing on when the Tactical AI decides for it. | Option, naming a Tile |

## Tile score

The number that compares Candidate Tiles, and what it is made of.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tile score | The number by which the Tactical AI compares the Candidate Tiles of a Combatant, in health per [Time Unit](tactical-combat.md#play). | Utility; Tile value |
| Damage rate | The health that one Combatant would take from another over time, each on a given Tile, in health per Time Unit. | DPS |
| Offence | What a Combatant would deal from a Tile: its greatest Damage rate there. | Attack value |
| Exposure | What a Combatant would take on a Tile: the Damage rates against it there. | Danger, naming Exposure; threat |
| Caution | How much Exposure weighs against Offence for one Combatant. | Fear; aggression, naming Caution |
| Travel | What getting to a Candidate Tile takes from its Tile score. | Path cost |
| Pull | What a Candidate Tile gains for lying nearer to what the Stance of the Combatant draws it toward. | Attraction |
| Spacing | What a Candidate Tile loses for each Combatant of the same side beside it. | Crowding |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI, which is on or off and is on at Begin. The Tactical AI decides for a Combatant while all of these hold:

- the Combatant is [Able to fight](combat.md#combatant-condition-in-a-combat);
- the Tactical AI of its side is on;
- the Combatant has no Tactical order that an Order input gave it.

Two Tactical inputs steer the Tactical AI, and both are made only in the fight:

- **Set Stance:** gives one Combatant, or every Combatant of one side, one of the three Stances, or leaves its Stance to the Tactical AI.
- **Set Tactical AI:** turns the Tactical AI of one side off or on. Turning it off takes from each Combatant of the side the Tactical order that the Tactical AI gave it.

The state of a Tactical combat also holds whether the Tactical AI of each side is on and whether the Tactical AI may still [start a retreat](#retreat-of-the-agents-side). For each Combatant it also holds its Stance, the Tile on which it came to have it, whether a Set Stance input gave it, the Tile that its last [Step](tactical-combat.md#position-and-sight) left and when that Step took effect, whether an Order input gave it its Tactical order, and when it next decides. Its [Tactical log](tactical-combat.md#play) also holds, each with its time, every change of the Stance of a Combatant that no Set Stance input made, and the retreat that the Tactical AI started.

In these rules the opponents of a Combatant are the Combatants of the other side that are Able to fight, and the others of its side are the Combatants of its own side, apart from itself, that are Able to fight.

# Stance

A Stance tells a Combatant how boldly to fight without telling it what to do. Each Combatant has one Stance throughout the fight, by the first of these that holds:

1. **Retreating:** an [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat).
2. **Set:** a Combatant to which a Set Stance input gave a Stance has that Stance, until a Set Stance input leaves its Stance to the Tactical AI.
3. **Left to the Tactical AI:** every other Combatant, so each Combatant at Begin, has Fall back while its [current health](agents-spec.md#combatant-attributes) is at most `fall_back_health_fraction` × its [effective max health](agents-spec.md#combatant-attributes), and Push forward while it is more.

The Stance of a Combatant decides three things:

| Stance | [Candidate Tiles](#candidate-tiles) | [Pull](#pull) | Stance factor of [Caution](#caution) |
| --- | --- | --- | --- |
| Push forward | Every Tile it reaches | Toward where it would see an opponent in range | `push_forward_caution` |
| Hold position | Those near where it took the Stance | None | `hold_position_caution` |
| Fall back | Those that take it nearer to the Starting area of its side | Toward the Starting area of its side | `fall_back_caution` |

# Decisions

A Combatant does not think in every [Tick](tactical-combat.md#play): it decides when it has nothing to do, a moment after something happens around it, and now and then besides. A decision is made at the start of a Tick, by the state the Tick found, for a Combatant that the Tactical AI then decides for. It falls due:

- **At once:** when the fight begins, when the Tactical AI of its side is turned on, and when the Combatant loses its Tactical order, because it ended, it failed, or an Order input took it.
- **After a delay:** `reaction_delay` after each of the following happens. After one of the first two the delay is `unseen_reaction_delay` instead when that opponent then stands on a Tile outside the [Cone](tactical-combat.md#position-and-sight) of the Combatant.
  - The Tile of the Combatant and the Tile of an opponent come to have [Line of sight](tactical-combat.md#position-and-sight), or cease to have it, or an opponent on a Tile that has it ceases to be Able to fight.
  - The Combatant is the target of the [Fire](tactical-combat.md#shots) of an opponent.
  - One of the others of its side ceases to be Able to fight.
  - Its Stance changes.
- **In any case:** `rethink_time` after its last decision.

A decision that falls due while the Combatant makes a Step, a [Rotation](tactical-combat.md#position-and-sight), a Fire, or a [Recover](tactical-combat.md#shots) waits until that [Tactical action](tactical-combat.md#play) has taken effect, and after a Fire until its Recover has. Once a decision is made, every delay that was running ends.

# Tile score

Where a Combatant should stand has many sides: what it could hit from there, what could hit it, how long it takes to get there, and where its Stance sends it. The Tile score puts them into one number, so that they are weighed against each other. It is formed for a Combatant and one of its Candidate Tiles, from terms that are each a [Decimal quantity](../foundation/numbers.md#glossary), and it is [evaluated exactly](../foundation/numbers.md#exact-evaluation) and rounded once:

```text
Tile score = Round down to hundredths(Offence − Caution × Exposure − Travel + Pull − Spacing)
```

E.g., an Offence of 1.10, a Caution of 1.2, an Exposure of 0.33, a Travel of 0.12, a Pull of 0.30, and a Spacing of 0.06 give Round down to hundredths(1.10 − 0.396 − 0.12 + 0.30 − 0.06) = 0.82.

## Candidate Tiles

A Combatant weighs the Tile it stands on against the Tiles it could soon stand on. Its Candidate Tiles are the Tile it stands on and every other Tile for which all of these hold:

- a [Path](tactical-combat.md#position-and-sight) of a time of at most `reach_time` leads from the Tile it stands on to the Tile;
- no [Go to](tactical-combat.md#play) of one of the others of its side names the Tile;
- when its Stance is Hold position, the Tile is at a [distance](tactical-combat.md#hit-chance-of-a-shot) of at most `hold_radius` from the Tile on which the Combatant stood when it last came to have that Stance;
- when its Stance is Fall back, the Tile belongs to the Starting area of its side where the Combatant stands on a Tile of that Starting area, and otherwise the [way left](#pull) from the Tile is less than the way left from the Tile the Combatant stands on.

A Combatant with the Stance Fall back that stands outside the Starting area of its side has the Tile it stands on as a Candidate Tile only when it has no other, so that it goes back whatever lies on the way, and stays once it is there. E.g., such a Combatant with a way left of 40 Time Units weighs a Tile with a way left of 36 and not one with a way left of 44, however little Exposure that one has.

The Tactical AI sends no Combatant straight back to where it came from. For each Combatant, no Path of these rules enters the Tile that its last Step left, from when that Step took effect until `rethink_time` later, or until its Stance changes if that is sooner. That holds for the Path to a Candidate Tile, so the Tile it left is no Candidate Tile, and for the Path of a Go to that a decision gave, which fails when no other Path leads to its Tile. This keeps two Combatants that come to see each other from both going back and out again without end. E.g., with a `rethink_time` of 20, a Combatant whose last Step took effect at 31.5 Time Units is sent over the Tile it left no sooner than at 51.5, unless its Stance changes before.

## Damage rate

What a Combatant deals and what it takes are counted in one measure, so that one is weighed against the other. The Damage rate of one Combatant, the shooter, against another, the target, with each on a given Tile, is the greatest that a [Shot type](tactical-combat.md#shots) of the [Weapon handling](tactical-combat.md#shots) of the shooter gives:

```text
Damage rate = Round down to hundredths(hit chance / 1000 × effective weapon damage / (aim_again + recover + 0.1))
```

- **[Hit chance](combat.md#combat-rounds-and-results):** the [Hit chance of a shot](tactical-combat.md#hit-chance-of-a-shot) of the Shot type from the Tile of the shooter at the target on its Tile, with the unseen factor, the shooter factor, and the target factor each taken as 1, so that a Tile scores the same whichever way a Combatant happens to look or go.
- **[Effective weapon damage](agents-spec.md#combatant-attributes):** that of the shooter.
- **Time:** the `aim_again` of the Shot type, the `recover` of the Weapon handling, and 0.1 for the Tick of the Fire, i.e. the time from one shot at a target to the next.

The Damage rate is 0 where the two Tiles have no Line of sight.

E.g., a Hit chance of 450, an effective weapon damage of 14, an `aim_again` of 2, and a `recover` of 2 give Round down to hundredths(0.45 × 14 / 4.1) = Round down to hundredths(1.536…) = 1.53.

## Offence and Exposure

The first two terms say what the Combatant would deal and what it would take, with every opponent on the Tile on which it stands.

- **Offence:** the greatest Damage rate of the Combatant, on the Candidate Tile, against one of its opponents.
- **Exposure:** what its opponents together would deal to it on a Tile, where an opponent that sees more Combatants to shoot at counts for less against each:

  ```text
  Exposure = Round down to hundredths(Σ over each opponent of (Damage rate of the opponent / (1 + others seen)))
  ```

  The Damage rate is that of the opponent against the Combatant on that Tile, and `others seen` is the number of the others of the side of the Combatant to whose Tile the Tile of the opponent has Line of sight.

E.g., a Tile on which one opponent that sees one of the others has a Damage rate of 0.60 against the Combatant, and a second opponent that sees none of them one of 0.30, has an Exposure of 0.60 / 2 + 0.30 / 1 = 0.60.

## Caution

How much a Combatant minds what it would take is what makes it bold or careful, and it minds more the less health it has left:

```text
Caution = Round down to hundredths(caution × (1 + wounded_caution × (1 − current health / effective max health)) × Stance factor)
```

The Stance factor is the one that the [Stance](#stance) of the Combatant has. E.g., with a `caution` of 1, a `wounded_caution` of 1.5, and a Stance factor of 0.7, a Combatant with a current health of 24 and an effective max health of 30 has a Caution of Round down to hundredths(1 × 1.3 × 0.7) = 0.91.

## Travel

A Tile further away is worth less, the more so when the way to it lies under the weapons of the other side. For a Candidate Tile other than the Tile the Combatant stands on, with the Path of the least time to it:

```text
Travel = Round down to hundredths(travel_weight × time + route_exposure_weight × Caution × Σ over each Step of the Path of (Exposure × time of the Step))
```

- **Time:** the time of the Path, plus the `raise` of the Weapon handling of the Combatant, plus its `lower` when the weapon of the Combatant is raised.
- **Exposure of a Step:** the Exposure, for the Combatant, of the Tile to which the Step goes.

The Travel of the Tile the Combatant stands on is 0.

E.g., with a `travel_weight` of 0.01 and a `route_exposure_weight` of 0.02, a Combatant with a lowered weapon, a `raise` of 3, and a Caution of 1, whose Path is three Steps of 4 Time Units to Tiles with an Exposure of 0, of 0.50, and of 0.50, has a Travel of 0.01 × 15 + 0.02 × 1 × (0 + 2 + 2) = 0.23.

## Pull

A Stance draws a Combatant somewhere, and Pull is what a Candidate Tile gains for lying nearer to it than the Tile the Combatant stands on:

```text
Pull = Round down to hundredths(pull_weight × (way left from the Tile it stands on − way left from the Candidate Tile))
```

The way between two Tiles is the least time of a sequence of Steps from one to the other that would be allowed if no Combatant stood on the [Combat map](tactical-combat.md#combat-map), so that a Combatant in the way changes no Pull, and the way from a Tile to itself is 0. The way left from a Tile follows from the Stance:

- **Push forward:** the least way from the Tile to a Tile that has Line of sight to the Tile of an opponent and lies at a distance of at most the `range` of the [Standard shot](tactical-combat.md#shots) of the Combatant from it, so that the Combatant is drawn to where it would see an opponent in range, round a [Wall](tactical-combat.md#pieces) that hides one, and no closer.
- **Fall back:** the least way from the Tile to a Tile of the Starting area of its side.
- **Hold position:** 0.

E.g., a Combatant with the Stance Push forward, whose Standard shot has a `range` of 20, stands 3 Tiles from an opponent behind a Wall, and the nearest Tile that has Line of sight to the Tile of that opponent lies round the corner, at a way of 28 Time Units. With a `pull_weight` of 0.02, a Candidate Tile from which that way is 12 Time Units has a Pull of 0.02 × (28 − 12) = 0.32.

## Spacing

A side that crowds together blocks its own way, so each Combatant keeps some room. The Spacing of a Candidate Tile is `spacing_penalty` for each of the others of its side that stands on one of the eight Tiles around the Candidate Tile, or has a Go to that names one of them.

# Tactical order of a decision

A decision first settles where the Combatant should be, and then what it does there. The Combatant keeps its present Tile, i.e. the Tile that its Go to names, or the Tile it stands on when it has no Go to, unless that Tile is no Candidate Tile or the greatest Tile score among its Candidate Tiles exceeds the Tile score of that Tile by at least `commitment_margin`. Then it takes a Candidate Tile with the greatest Tile score. The margin keeps a Combatant from going back and forth between two Tiles that are nearly as good.

- **Another Tile than it stands on:** the decision gives a Go to that Tile.
- **The Tile it stands on, with a target:** a target is an opponent whose Tile has Line of sight to the Tile of the Combatant. The decision gives a [Shoot](tactical-combat.md#play) at the target against which the Combatant has the greatest Damage rate, where the Damage rate against a target that the Shoot of one of the others of its side names counts `focus_bonus` percent more, so that a side brings its opponents down one at a time. The Shot type is the [Aimed shot](tactical-combat.md#shots) when the Weapon handling of the Combatant offers one and no opponent [watches](tactical-combat.md#cone) the Combatant; otherwise it is the Standard shot.
- **The Tile it stands on, without a target:** the decision gives a [Face](tactical-combat.md#play) with the [Facing](tactical-combat.md#position-and-sight) nearest to the direction from its Tile to the Tile of the opponent at the least distance. A Combatant that has that Facing and a raised weapon is given no Tactical order, and waits.

A decision that gives the Tactical order the Combatant already has, i.e. a Go to that names the same Tile, a Shoot at the same target, or a Face with the same Facing, changes nothing, so the Combatant goes on with the Tactical action it is making.

# Retreat of the Agents' side

Agents that are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat). While the Tactical AI of the Agents' side is on, it starts the [retreat of the Agents' side](tactical-combat.md#end-of-a-tactical-combat), as a Start retreat input does, after the first Tick after which the [Retreated check](combat.md#combat-end-checks) of a Combat holds for the [Combat ratings](combat.md#combatant-condition-in-a-combat) of the two sides as they then stand, with the Combat rating that the Agents' side had at Begin as its starting Combat rating. After a Cancel retreat input the Tactical AI starts no retreat for the rest of the Tactical combat.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each property that is a time is a number of Time Units that is a whole multiple of 0.1, and each other property has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `reaction_delay` | The time from something happening to the decision it brings, at least 0.1. | [Decisions](#decisions) |
| `unseen_reaction_delay` | That time when the opponent that brought it stands outside the Cone of the Combatant, at least `reaction_delay`. | [Decisions](#decisions) |
| `rethink_time` | The longest time from one decision of a Combatant to the next, and the time for which a Combatant is not sent back to the Tile it left, at least 0.1. | [Decisions](#decisions), [Candidate Tiles](#candidate-tiles) |
| `reach_time` | The longest time of a Path to a Candidate Tile, at least 0.1. | [Candidate Tiles](#candidate-tiles) |
| `hold_radius` | The greatest distance, in Tiles, of a Candidate Tile from where a Combatant came to have the Stance Hold position: a whole number of at least 0. | [Candidate Tiles](#candidate-tiles) |
| `commitment_margin` | By how much the Tile score of another Candidate Tile must exceed that of the present Tile, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `fall_back_health_fraction` | The share of its effective max health at or below which a Combatant whose Stance is left to the Tactical AI has Fall back, from 0 to 1. | [Stance](#stance) |
| `caution` | The Caution of a Combatant at full health whose Stance factor is 1, at least 0. | [Caution](#caution) |
| `wounded_caution` | How much greater Caution is at no health than at full health, as a share of it, at least 0. | [Caution](#caution) |
| `push_forward_caution` | The Stance factor of Push forward, at least 0. | [Stance](#stance) |
| `hold_position_caution` | The Stance factor of Hold position, at least 0. | [Stance](#stance) |
| `fall_back_caution` | The Stance factor of Fall back, at least 0. | [Stance](#stance) |
| `travel_weight` | What each Time Unit of getting to a Candidate Tile takes from its Tile score, at least 0. | [Travel](#travel) |
| `route_exposure_weight` | What each Time Unit of a Path under an Exposure of 1 takes from it at a Caution of 1, at least 0. | [Travel](#travel) |
| `pull_weight` | What each Time Unit by which a Candidate Tile lies nearer adds to its Tile score, at least 0. | [Pull](#pull) |
| `spacing_penalty` | What each of the others of its side beside a Candidate Tile takes from its Tile score, at least 0. | [Spacing](#spacing) |
| `focus_bonus` | The percent by which a target counts for more when one of the others of its side has a Shoot at it: a whole number of at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |

# Tactical AI in the Session API

The Tactical AI needs no operation of its own to act: it decides as the Ticks of `advanceTacticalCombat` pass. Two operations of `session.combatSimulator` let whoever plays a Tactical combat steer it and see why it decides as it does:

- **`applyTacticalInput(state, input)`** also takes the Set Stance input and the Set Tactical AI input.
- **`getTileScores(state, combatant)`** returns, for a Combatant Able to fight in the fight, its Caution, each of its Candidate Tiles with its Tile score, Offence, Exposure, Travel, Pull, and Spacing, and the Tile that a decision made on that state would have the Combatant keep or take.

# TODOs

- TODO (later): A Combatant that knows only what it and its side see.
- TODO (later): A commander of a side, whose personality shapes the Stances of its Combatants.
- TODO (later): Stances that engage from long range and that flank.
- TODO (later): How well and how fast a Combatant decides, as a value of the Combatant.
- TODO (later): The least Hit chance at which a decision gives the Shoot. A decision gives it at any Hit chance, e.g. at one under 1%.
