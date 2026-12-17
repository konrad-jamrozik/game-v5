# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The Tactical AI: for which Combatants of a Tactical combat it decides, and when; the Stance of a Combatant and its Task; the Tactician of a side, with its Fire teams, its Pathfinder, and its Search Tile; the Tile score and its terms; the Tactical order that a decision gives; the retreat it starts for the Agents' side; the Tactical inputs that steer it; and the TacticalAiParameters GDR. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Tactical combat](tactical-combat.md#combat-map) every Combatant acts at the same time, so nobody can tell each of them what to do. The Tactical AI does, for both sides and by the same rules. Whoever plays the Tactical combat steers by the Stance of a Combatant, and overrides the Tactical AI where they give a Tactical order.

One number carries every decision. The Tile score says, for a Tile a Combatant could stand on, what it would deal from there, less what it would take there and what getting there costs.

Combatants that each decide alone do not fight as one, so each side has a Tactician. It divides the side into small Fire teams, half of which make a Bound from cover to cover while the others are Overwatching. A Fire team that meets an opponent stays and shoots while another goes round it, and a side that knows of no opponent searches for one.

A decision takes much work and comes now and then, and meanwhile Reactions keep a Combatant shooting at the nearest opponent.

The Tactical AI chooses only among what [Tactical Combat](tactical-combat.md) lets a Combatant do, and decides only by what its side knows of the other.

# Glossary

## Deciding

Who decides for a [Combatant](domain-model.md#combat), and what steers the decision.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical AI | What gives the Combatants of a [Tactical combat](tactical-combat.md#combat-map) their [Tactical orders](tactical-combat.md#play) where no [Tactical input](tactical-combat.md#play) does. | Bot; computer player; enemy AI |
| Stance | What one Combatant is commanded to do: Advance, Flank, Hold position, or Fall back. | Posture; behaviour; aggression |
| Advance | The Stance that sends a Combatant toward the Combatants of the other side. | Push forward; attack, naming a Stance |
| Flank | The Stance that sends a Combatant round the side of the opponents, to where their cover does not shelter them. | Outflank; envelop |
| Hold position | The Stance that keeps a Combatant near the [Tile](tactical-combat.md#combat-map) on which it took the Stance. | Defend; stay |
| Fall back | The Stance that sends a Combatant toward the [Starting area](tactical-combat.md#combat-map) of its side. | Withdraw; retreat, naming a Stance |
| Task | What a Combatant does right now to carry out its Stance: Advancing, Bounding, Overwatching, Flanking, Holding, or Falling back. | Role, naming a Task; activity, naming a Task |
| Advancing | The Task of a Combatant with the Stance Advance while its side is not yet in Bounding overwatch, when all such Combatants of the side move at once. | Moving, naming a Task |
| Bounding | The Task of a Combatant with the Stance Advance that makes a move in the Bound: one whose Fire team is among those that make the Bound, or one with nothing to overwatch. | Rushing; leapfrogging, naming a Task |
| Overwatching | The Task of a Combatant with the Stance Advance that keeps its Tile, with its weapon raised, while the other half of the Fire teams of its side makes its Bound. | Covering, naming a Task; supporting |
| Flanking | The Task of a Combatant that goes round the side of an opponent toward a Flank Tile. | Outflanking; enveloping, naming a Task |
| Holding | The Task of a Combatant that stays near the Tile on which it came to have that Task. | Defending; staying |
| Falling back | The Task of a Combatant that goes toward the Starting area of its side. | Withdrawing; retreating, naming a Task |
| Firing position | The Tile on which a Combatant that goes forward stands, while it would deal so much from there that it [keeps the Tile](#firing-positions) and shoots rather than go on. | Firing Tile; fighting position |
| Open to | Of an opponent: that a Combatant would [deal enough](#firing-positions) to it from the Tile on which it stands, and that the Tile of the opponent does not [shelter](tactical-combat.md#what-shelters) it against that Combatant. | Exposed to, of an opponent; vulnerable |
| Open shot | What a Combatant has at an opponent that is Open to it and that looks away from it or is near, so that it [shoots at once](#firing-positions), as it stands. | Clear shot; clean shot |
| Candidate Tile | A Tile that a Combatant weighs standing on when the Tactical AI decides for it. | Option, naming a Tile |
| Reaction | What the Tactical AI gives a Combatant between its decisions, by few and quick checks: a [Shoot](tactical-combat.md#play) at, a [Use explosive](tactical-combat.md#play) at, or a [Face](tactical-combat.md#play) toward the nearest opponent. | Reflex, naming a Reaction; instinct |
| Held Fire | A [Fire](tactical-combat.md#shots) that a Combatant does not make, since its shot would endanger one of the others of its side for too little. | Checked fire; withheld shot |
| Decision trace | The record that a Tactical combat keeps, where whoever starts it asks for one, of each decision and of each thing its Tacticians settle, each with why, so that the Tactical AI is read after it acted. No rule reads it. | AI log; debug log |

## Tactician

What makes the Combatants of one side fight together.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactician | What settles, for one side of a Tactical combat, how its Combatants go forward together: who makes the Bound, who is Flanking, who is Overwatching meanwhile, by which way, and how many [Explosives](tactical-combat.md#blasts) the Tactical AI may send. | Commander, naming the Tactician; squad leader |
| Fire team | One of the small groups, of at most `fire_team_size` Combatants, into which a Tactician divides the Combatants of its side. | Element; squad, naming a Fire team |
| Team leader | The first Combatant of a Fire team, in the order of its side, that is [Able to fight](combat.md#combatant-condition-in-a-combat): the others of the Fire team stand near the Tile it takes. | Team lead; point, naming a Team leader |
| Bounding overwatch | The way a side goes forward once it is near the other side: one half of its Fire teams makes a Bound while the other half is Overwatching, and the two halves swap after every Bound. | Leapfrogging, naming Bounding overwatch; fire and movement |
| Bound | One turn of one half of the Fire teams of a side in Bounding overwatch, in which each of its Bounding Combatants makes one move to a Tile, in cover where it can, and raises its weapon there. | Leap; rush, naming a Bound |
| Under fire | Of an opponent: that a Combatant of a Fire team that goes forward would see it in range, or would deal enough to it from further off, from the Tile on which it stands. Such a Fire team has that opponent Under fire. | Pinned; pinned down |
| Stalled | Of a Fire team: that it has opponents Under fire whose cover leaves it so little to hit that it gets nowhere where it stands. | Stuck; held up |
| Flanking Fire team | A Fire team that the Tactician sends round the side of an opponent which another Fire team has Under fire. | Flank team; manoeuvre element |
| Flank Tile | A Tile that Flanking Combatants go toward: one from which they would see an opponent in range whose cover does not shelter it against them, off to the side of where those that have it Under fire stand. | Flank point; Flank position |
| Explosive token | One of the few that a side holds, each of which lets the Tactical AI give one Tactical order that sends an Explosive; one that is spent comes back a while later. | Explosive charge, naming an Explosive token |
| Pathfinder | The Combatant of a side by whose way forward every Advancing, Bounding, and Overwatching Combatant of that side is drawn. | Lead, naming the Pathfinder; leader, naming the Pathfinder; point man |
| Search Tile | The Tile that a side goes toward while it knows of no opponent: the nearest one to where an opponent was last known, or may have come from, that the side has not yet had in sight. | Waypoint; patrol point |
| Sheltered Tile | A Tile on which a Combatant has cover against every opponent that would see it there, and against the nearest one where that one is near, and from which it sees enough of the ground the opponents would come over. | Safe Tile; covered Tile |

## Tile score

The number that compares Candidate Tiles, and what it is made of.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tile score | The number by which the Tactical AI compares the Candidate Tiles of a Combatant, in health per [Time Unit](tactical-combat.md#play). | Utility; Tile value |
| Rough score | The part of the Tile score of a Tile that takes no Damage rate, by which the few Candidate Tiles are picked from all the Tiles a Combatant could go to. | Preliminary score; quick Tile score |
| Damage rate | The health that one Combatant would take from another over time, each on a given Tile, in health per Time Unit. | DPS |
| Estimated Hit chance | What the Tactical AI takes the [Hit chance](combat.md#combat-rounds-and-results) of a shot to be when it weighs a Tile: an Open Hit chance cut by the share of the body shot at that the Cover table of its Tile shows. | Approximate Hit chance; expected Hit chance |
| Open Hit chance | The Hit chance of a shot at a body that nothing hides, read from a table that the [Game build](../foundation/core-concepts.md#game-build-and-content) holds. | Base Hit chance; raw Hit chance |
| Cover table | What a Tile holds of how much of each body shows past the [Pieces](tactical-combat.md#pieces) beside it, and at which heights they stop a shot, toward each of a fixed set of directions. | Cover map; cover lookup |
| Masked | Of an opponent, for a Combatant on a Tile with a body: that one of the others of its side stands in the way of a shot at it, too high for the shot to pass over. | Blocked, naming an opponent; obstructed, naming an opponent |
| Offence | What a Combatant would deal from a Tile: its greatest Damage rate there, against an opponent that is not Masked. | Attack value |
| Exposure | What a Combatant would take on a Tile: the Damage rates against it there. | Danger, naming Exposure; threat |
| Caution | How much Exposure weighs against Offence for one Combatant. | Fear; aggression, naming Caution |
| Risk | What the Exposure of a Candidate Tile takes from its Tile score: Caution × Exposure. | Weighted Exposure; felt Exposure |
| Travel | What getting to a Candidate Tile takes from its Tile score. | Path cost |
| Pull | What a Candidate Tile gains for lying nearer to what the Task of the Combatant draws it toward. | Attraction |
| Concealed way | The way between two Tiles in which each [Step](tactical-combat.md#position-and-sight) counts for more the more opponents would have the Tile it goes to in sight, so that a side goes forward, round, and back where the opponents see it least. | Covered route; safe path |
| Spacing | What a Candidate Tile loses for each Combatant of the same side near it. | Crowding |
| Shelter | What a Candidate Tile gains for the cover it has against the opponents. | Cover bonus |
| Approach Tile | A Tile over which an opponent could come at a Combatant on a given Tile: one near that Tile and nearer than it to the nearest opponent. | Front, naming an Approach Tile |
| Field of fire | The share of the Approach Tiles of a Tile that a Combatant on it would see. | Sector; view, naming a Field of fire |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI, which is on or off and is on at Begin. The Tactical AI decides for a Combatant while all of these hold:

- the Combatant is [Able to fight](combat.md#combatant-condition-in-a-combat) and not [Unnerved](tactical-combat.md#state-of-a-combatant);
- the Tactical AI of its side is on;
- the Combatant has no Tactical order that an Order input gave it.

Two Tactical inputs steer the Tactical AI, and both are made only in the fight:

- **Set Stance:** gives one Combatant, or every Combatant of one side, one of the four Stances, or leaves its Stance to the Tactical AI.
- **Set Tactical AI:** turns the Tactical AI of one side off or on. Turning it off takes from each Combatant of the side the Tactical order that the Tactical AI gave it, and ends the [search](#search) of the side.

The state of a Tactical combat also holds whether the Tactical AI of each side is on and whether the Tactical AI may still [start a retreat](#retreat-of-the-agents-side). For each side it also holds what its [Tactician](#tactician-of-a-side) has settled: its Pathfinder, and, once the side is in Bounding overwatch, which half of its Fire teams makes the Bound and when that Bound started, each of its Flanking Fire teams with its flanked opponent, its Flank Tile, and when the Tactician picked that Tile, the same for its Combatants with the Stance Flank, its Explosive tokens, with when each that was spent comes back, and, for its [search](#search), where the search started, its Search Tile, and the Tiles it has had in sight since. For each Combatant it also holds its Stance, whether a Set Stance input gave it, its Task, the Tile on which it came to have that Task, its Fire team, whether it has not made its move of the Bound and the Tile from which that move started, the Tiles from which its last two moves of the Bound started, the Tile that its last [Step](tactical-combat.md#position-and-sight) left and when that Step took effect, whether an Order input gave it its Tactical order, and when it next decides. Its [Tactical log](tactical-combat.md#play) also holds, each with its time, every change of the Task of a Combatant to or from Falling back that no Set Stance input made, and the retreat that the Tactical AI started.

The Tactical AI of a side knows what the side knows. In these rules the opponents of a Combatant are the Combatants of the other side of which its side has a [Contact](tactical-combat.md#position-and-sight), each on the Tile, in the [Facing](tactical-combat.md#position-and-sight), with the body, and with the health and the armor that its Contact shows, and one that its side comes to have a Contact of counts as one that comes to stand on that Tile. The others of its side are the Combatants of its own side, apart from itself, that are Able to fight. So nothing that a side does not know changes what its Combatants do. Every [Path](tactical-combat.md#position-and-sight) of these rules is measured in the [Standard steps](tactical-combat.md#position-and-sight) of the Combatant that would go it, and every way in those of one with a `speed` of 100 and a [Step factor](tactical-combat.md#state-of-a-combatant) of 1, whichever [Step type](#step-type-of-a-go-to) a Combatant then goes by.

# Stance and Task

A Stance is the command a Combatant has, and its Task is what it does right now to carry that command out. The two differ, e.g. a Combatant with Advance is Overwatching while the other Fire team of its side makes its Bound. Each Combatant has one Stance throughout the fight, by the first of these that holds:

1. **Retreating:** an [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat).
2. **Set:** a Combatant to which a Set Stance input gave a Stance has that Stance, until a Set Stance input leaves its Stance to the Tactical AI.
3. **Left to the Tactical AI:** every other Combatant, so each Combatant at Begin, has Advance.

Each Combatant also has one Task, by the first of these that holds:

1. **Falling back:** its Stance is Fall back, or no Set Stance input gave it its Stance, its [current health](agents-spec.md#combatant-attributes) is at most `fall_back_health_fraction` × its [`health`](attributes.md#the-twelve-attributes), and another Combatant of its side that is Able to fight has a current health above that share of its own `health`. So a wounded Combatant draws back by itself while others of its side fight on, the last Combatants of a side fight on however wounded they are, and a Stance that was set keeps it in the fight. E.g., when the two Agents left Able to fight are both at a fifth of their `health`, both have the Task their Stance of Advance gives them rather than Falling back, so that a fight in which every Combatant left on both sides is wounded does not stand still with each side back in its Starting area.
2. **Holding:** its Stance is Hold position.
3. **Flanking:** its Stance is Flank, and its side has a Flank Tile for those with that Stance, or its Stance is Advance, and its Fire team is a Flanking Fire team.
4. **Bounding:** its side is in [Bounding overwatch](#bounding-overwatch), and its Fire team is among those that make the Bound, or it has nothing to overwatch: no opponent stands at a distance of at most `bounding_overwatch_distance` from it, whether or not it sees it, or the [Field of fire](#field-of-fire) of the Tile it stands on is below `shelter_field_of_fire`.
5. **Overwatching:** its side is in Bounding overwatch.
6. **Advancing:** every other Combatant.

The Task of a Combatant decides three things, but one in a [Firing position](#firing-positions) keeps its Tile whichever of Advancing, Bounding, Overwatching, and Flanking its Task is:

| Task | [Candidate Tiles](#candidate-tiles) | [Pull](#pull) | Task factor of [Caution](#caution) |
| --- | --- | --- | --- |
| Advancing | The best of all it reaches | Toward where it would see an opponent in range | `advance_caution` |
| Bounding | Those of its move of the Bound, and once it has made that move the Tile it stands on and cover within reach | Toward where it would see an opponent in range | `advance_caution` |
| Overwatching | The Tile it stands on and cover within reach | Toward where it would see an opponent in range | `advance_caution` |
| Flanking | Those that take it nearer to its Flank Tile | Toward its Flank Tile | `advance_caution` |
| Holding | Those near where it came to have the Task | None | `hold_position_caution` |
| Falling back | Those that take it nearer to the Starting area of its side | Toward the Starting area of its side | `fall_back_caution` |

# Tactician of a side

A side fights as one only when something settles who goes with whom, by which way, whose Bound it is, and who goes round. The Tactician of a side settles these, and how many Explosives the Tactical AI may send, and nothing else: it gives no Tactical order, and what it settles only changes which of the Tasks Advancing, Bounding, Overwatching, and Flanking a Combatant has, which Candidate Tiles it has, where it is drawn, and whether the Tactical AI may send an Explosive. It acts while the Tactical AI of its side is on, at Begin, after every [Tick](tactical-combat.md#play), and after every Tactical input made in the fight, each time by the state as it then stands.

## Fire teams

A few Combatants that keep together are led by one of them, and two groups that go in turn must be of like size and must both last. At Begin the Tactician divides a side into as many Fire teams as its Combatants divided by `fire_team_size` and rounded up, and at least 2. The Combatants belong to them in turn, in the order of the side, the first of them to the first Fire team. The odd Fire teams, i.e. the first, the third, and so on, make one half of the side, and the even ones the other half: the two halves go in turn in [Bounding overwatch](#bounding-overwatch). A Combatant goes forward while its Task is Advancing, Bounding, Overwatching, or Flanking. When no Combatant of one half is Able to fight and at least two of the other half are, or no Combatant of one half goes forward and at least two of the other half do, the Tactician divides those Able to fight the same way anew, those that go forward first, each in the order of the side, so that a half whose Combatants all fall back does not stand in for one that goes forward. It does so only while the side has no [Flanking Fire team](#flanking), so that no way round is broken off. E.g., with a `fire_team_size` of 4, a side of 8 has 2 Fire teams of 4, and a side of 99 has 25 Fire teams, 24 of 4 and one of 3. A side of 4 in 2 Fire teams of 2 whose even Fire team is left with one Combatant, which is Falling back, is divided anew, so that each half holds one of the three that go forward.

The others of a Fire team keep near its Team leader, as [Candidate Tiles](#candidate-tiles) says, so that the Team leader weighs the ground for its Fire team and the others weigh only Tiles around its choice.

## Pathfinder

A side that takes one way stays together, so one Combatant finds the way for all, as [Pull](#pull) says. The Pathfinder of a side is a random outcome whose possible values are the Combatants of the side that are Able to fight and have the Task Advancing, Bounding, or Overwatching, each with the same [Probability](../foundation/numbers.md#glossary). The Tactician draws it at Begin, and again whenever the side has no Pathfinder or its Pathfinder is no longer one of those Combatants. A side that has no such Combatant has no Pathfinder.

## Search

A side that knows of no opponent must find one, and it looks first where one is likeliest to be. While a side has no Contact, its Tactician keeps a Search Tile, and the side acts as if one opponent stood on that Tile, not [Kneeling](tactical-combat.md#position-and-sight) and with no [Lean](tactical-combat.md#position-and-sight). That opponent is there only to be gone toward: it adds nothing to an Exposure, it stands in nobody's way, it counts for nothing that brings a [decision](#decisions) or a Reaction, no Tactical order names it, and nobody flanks it. So a side that searches goes forward as one that attacks: together, from cover to cover, and one half at a time once it comes near.

- **Where a search starts:** at the Tile of the Contact that ended last, and, while the side has had none yet, at the Tile of the Starting area of the other side nearest to the middle of that Starting area, as [Placement](tactical-combat.md#placement) says, the northernmost of several, and the westernmost of those.
- **Search Tile:** of the Tiles that no Combatant of the side has had [in sight](tactical-combat.md#position-and-sight) since the search started, the one to which the [way](#pull) from where the search started is the least, of several the northernmost, and of those the westernmost. The Tactician picks it when the search starts, and picks the next once the side has the one before in sight. What a side has in sight counts once in each [Time Unit](tactical-combat.md#time).
- **Searched in vain:** where no such Tile is left, the search starts anew from the same Tile, and no Tile counts as one that the side has had in sight.

E.g., a side sees an opponent run into a house and loses its Contact there. Its Search Tile is first the Tile just inside the door, where the Contact ended, and, once one of the side looks in through the door, the Tile behind the nearest inner wall that hides part of the house from that one.

## Bounding overwatch

Far from the other side nobody needs to stand ready, so a side first goes forward together, each Combatant Advancing by its own decisions. A side starts Bounding overwatch once one of its Combatants Able to fight stands at a distance of at most `bounding_overwatch_distance` from an opponent, whether or not it sees it, and it is in Bounding overwatch from then until the Tactical combat ends.

While a side is in Bounding overwatch, one half of its Fire teams makes a Bound while the other half is Overwatching, and the two halves swap after every Bound. Keeping a Tile serves only where an opponent may come into sight, so a Combatant of the other half with nothing to overwatch, as [Stance and Task](#stance-and-task) says, is Bounding too: it comes on toward the fight rather than keep a Tile from which it watches nothing. Waiting serves it no better than keeping a Tile, so a Bounding Combatant of either half with nothing to overwatch neither waits for the next Bound nor holds one up: it makes one move of the Bound after another without a halt. Only its Bounding and its Overwatching Combatants take part. One that is Flanking, Holding, or Falling back makes no move of a Bound, keeps no Tile for one, and no Bound waits for it, so that e.g. a Falling back Combatant goes back at once and without a halt. For those that take part:

- **Start of a Bound:** when a half starts its Bound, each Bounding Combatant of the side has not made its move of the Bound, which starts from the Tile on which it then stands, and a decision falls due for it at once. A Combatant that comes to be Bounding while the Bound runs has made its move of that Bound. When a side starts Bounding overwatch, a decision falls due at once for each Overwatching Combatant of it too, so that it stops where it is. The odd Fire teams make the first Bound, or the even ones while no Combatant of the odd ones takes part.
- **Move of the Bound:** a Bounding Combatant has made its move of the Bound once a decision has it keep the Tile it stands on, once a [Go to](tactical-combat.md#play) that a decision gave it ends on the Tile it names, or once an Order input gives it a Tactical order. When such a Go to ends and the Combatant then has nothing to overwatch, it has not made its move of the Bound after all: it starts its next move from that Tile at once, as at the start of a Bound, and a decision falls due for it at once.
- **Keeping its Tile:** an Overwatching Combatant, and a Bounding one that has made its move of the Bound, keeps the Tile it stands on until the Bound ends, so it [shoots](tactical-combat.md#play) from where it stands, or stands there with its weapon raised. It has no other Candidate Tile, with two exceptions. So that nobody stays in the open beside cover, while the Tile it stands on is no [Sheltered Tile](#sheltered-tiles) for it and it has no [Open shot](#firing-positions) in a Firing position, each Tile with a greater [Shelter](#shelter) to which a [Path](tactical-combat.md#position-and-sight) of a time of at most `shelter_reach` leads is a Candidate Tile too. And so that nobody waits behind one of the others of its side, one that is [behind its own side](#candidate-tiles) goes aside. No Combatant keeps a [Burning Tile](tactical-combat.md#burning-tiles): one that stands on it has the Candidate Tiles of a Combatant that keeps no Tile.
- **End of a Bound:** the Bound ends, and the other half starts its Bound, so that the halves swap Tasks, after the first Tick after which both of these hold: `bound_pause` has passed since the Bound started, and, of the Bounding Combatants for which the Tactical AI decides, each that has something to overwatch has made its move of the Bound and has its weapon raised. While no Combatant of the other half takes part, the same half starts its next Bound instead, so that a half of which nobody would move takes no turn, e.g. while the other half has only Combatants that are Flanking or Falling back.

E.g., with a `bound_pause` of 100, a side of 4 has 2 Fire teams of 2, and its odd Fire team starts its Bound at the time 400. Its two Combatants reach their Tiles at 523 and at 610 and have their weapons raised at 551 and at 642, so the Bound ends at 642 and the even Fire team starts its Bound: its Combatants are now Bounding, and the first two are Overwatching.

E.g., with a `bounding_overwatch_distance` of 25 and a `shelter_field_of_fire` of 0.1, a side of 16 in 4 Fire teams fights the opponents south of a long Wall. Of its even Fire teams, four stand north of the Wall at its foot, 20 Tiles from the nearest opponent, where the Field of fire is 0, two stand 40 Tiles back, and two south of the Wall see the opponents. When the odd Fire teams make their Bound, the six make a move too, while the two south of the Wall are Overwatching, and no Bound waits for the six. Each of the six makes one move after another, round the Wall toward the fight, until the Tile each stands on lies within 25 Tiles of an opponent and has a Field of fire of at least 0.1, e.g. past the end of the Wall.

## Firing positions

Whoever walks on while it has a good shot is shot at and answers nothing. So a Combatant that goes forward stops where it has one, and shoots. The Tile on which a Combatant stands that goes forward and whose side has a Contact is a Firing position while all of these hold:

- **Enough to deal:** the greatest [Offence](#offence-and-exposure) that any of the [bodies](#body-on-a-tile) gives it there is at least `firing_position_offence`.
- **A shot to make:** a [shot value](#tactical-order-of-a-decision) that it has there is above 0, or it has not the body of that Tile, so that it takes that body before it finds out whether it has a shot. E.g., a Half-wall two Tiles ahead may leave a Kneeling Combatant none, though no Offence counts a Piece that far off.
- **Round the cover:** an opponent is Open to it, where its Task is Flanking. So a Flanking Combatant goes past every opponent that still has its cover, and stops and shoots once it has got round one.

What a Combatant would deal to an opponent from where it stands is, in these rules, its Damage rate against that opponent from the Tile on which it stands, Kneeling or not, whichever is greater, and with no Lean, as its Offence counts it but whether or not the opponent is Masked. It would deal enough to it where that is at least `firing_position_offence`. An opponent is Open to a Combatant while the Combatant would deal enough to it and the Tile of the opponent does not shelter it against the Combatant.

A Combatant in a Firing position [keeps its Tile](#bounding-overwatch), as an Overwatching one does: also while its side is not in Bounding overwatch, and in place of its move of the Bound, which it has made once a decision has it keep that Tile. E.g., with a `firing_position_offence` of 0.2, an Advancing Combatant that comes to see an opponent from where it would deal 0.85 health to it in each Time Unit stops, kneels, and shoots at it. Once that opponent falls, and the next one kneels so far off and so well behind [Sandbags](tactical-combat.md#pieces) that it would deal 0.07 to it, the Combatant goes on.

Whoever comes upon an opponent from behind, or close by, wins by shooting first, and loses by seeing to its own cover first. A Combatant has an Open shot at an opponent that is Open to it while the Tile on which the Combatant stands does not lie in front of that opponent, or lies at a distance of at most `flank_halt_distance` from it. A Combatant in a Firing position with an Open shot does not leave it for cover, and it shoots as it stands rather than take the body of the Tile first, as [Tactical order of a decision](#tactical-order-of-a-decision) says. E.g., a Flanking Combatant comes through a Door 3 Tiles behind an opponent that looks out of a window. It stops in the opening and shoots at once, in place of kneeling first, of going on to its Flank Tile, or of stepping back behind the [Wall](tactical-combat.md#pieces) beside the [Door](tactical-combat.md#pieces). Once that opponent has turned to it, it shoots on, since the opponent is near.

## Flanking

A side that only goes straight at the other side stops at the cover that faces it, and shoots at the little that this cover leaves to see. So the Fire team that meets an opponent stays and shoots from its [Firing positions](#firing-positions), and another goes round to where the cover of that opponent does not shelter it. Where every Fire team has met the opponents and none gets anywhere, a few stay and shoot all the same, and a few go round. Each opponent is met by the Fire teams near it, so a large side goes round several at once, and never with all of its Fire teams. The others go on with their Bounds, and so does the whole side while nobody can go round.

- **Under fire:** a Fire team has an opponent Under fire while at least one of its Combatants that [go forward](#fire-teams) would see that opponent in range, as [Pull](#pull) says, from the Tile on which it stands, or would deal enough to it from there, as [Firing positions](#firing-positions) says, so that a Fire team that shoots from further off than the `range` of its Weapons counts too.
- **Flanking Fire teams:** the Tactician looks for a way round for one Fire team after another, for each once in every `flank_look_time`: for the first Fire team after each Tick that ends at a multiple of it, for the second one Tick later, and so on. A Combatant can set off while its Stance is Advance, it goes forward, and it is neither [Ducking](tactical-combat.md#state-of-a-combatant) nor [Unnerved](tactical-combat.md#state-of-a-combatant). The Fire team becomes a Flanking Fire team where all of these hold:
  - It has no opponent Under fire, or it is Stalled.
  - One of its Combatants can set off.
  - Its side has fewer Flanking Fire teams than other Fire teams that have an opponent Under fire, so that at least as many stay and shoot as go round.
  - There is a flanked opponent with a Flank Tile for it.
- **Stalled:** a Fire team that hits well from where it stands does best to stay there, and one that hits little leaves little behind. A Fire team is Stalled while all of these hold:
  - It has an opponent Under fire.
  - The first of its Combatants that can set off, in the order of the side, has stood on its Tile for at least `stalled_time`, i.e. that long has passed since its last Step took effect, or since Begin where it has made none, so that a side first fights from where it is.
  - None of the opponents it has Under fire is Open to a Combatant of its side that goes forward.
  - None of its Combatants would deal more than `stalled_offence` to one of those opponents from where it stands.
- **Flanked opponent:** the flanked opponent of a Fire team is one that another Fire team, which is no Flanking Fire team, has Under fire, and that no other Fire team flanks. Of those against which there is a Flank Tile, it is the one nearest to the first Combatant of the Fire team, in the order of the side, that can set off.
- **Flank Tile:** a Tile is a Flank Tile for a Fire team against an opponent where all of these hold. The Tactician picks the one at the least [Concealed way](#pull) from the Tile of that first Combatant, of several at that Concealed way the northernmost, and of those the westernmost, so that the Fire team goes round out of the sight of the opponents where it can.
  - A Combatant on the Tile would see the opponent in range, i.e. the Tile would have the Tile of that opponent in sight and lies at a distance of at most the `range` of the [Weapon handling](tactical-combat.md#shots) of that first Combatant from it.
  - The Tile of the opponent does not [shelter](tactical-combat.md#what-shelters) it against a Combatant on the Tile.
  - The angle at the Tile of the opponent between the direction to the Tile and the direction to the nearest Combatant of the Fire teams that have it Under fire is at least `flank_angle`.
  - The Concealed way to the Tile from the Tile of that first Combatant is at most `flank_reach`, so that no Fire team takes a long way round, or one that the opponents watch, in place of its Bounds. Where the Fire team is Stalled, it is the way to the Tile, and not the Concealed way, that is at most `flank_reach`: such a Fire team gives up no Bound, and it runs across ground that the opponents watch while the others of its side shoot at them.
- **Flanked opponent gone:** others are seldom far from an opponent that fell or went out of sight. So once the side has no Contact of the flanked opponent any more, the Fire team goes on toward its Flank Tile, and each time the turn of that Fire team comes, the Tactician looks for another flanked opponent with a Flank Tile for it, round which it then goes instead.
- **End:** a Fire team ceases to be a Flanking Fire team, and has no Flank Tile, after the first Tick after which one of these holds. Its Combatants are then Bounding or Overwatching with their half. Those that met an opponent stay and shoot at it, so that they have it Under fire, and another Fire team may go round it in its turn.
  1. An opponent is Open to each Flanking Combatant of it that is not Unnerved. Until then, each one that has got round stays in its Firing position and shoots, and the others go on.
  2. A Flanking Combatant of it stands on the Flank Tile and no opponent is Open to it, e.g. since the flanked opponent has moved.
  3. No Combatant of it is Flanking that is not Unnerved.
  4. The side has no Contact.
  5. `flank_time` has passed since the Tactician picked the Flank Tile.
  6. The Tile of a Flanking Combatant of it would have in sight the Tile of an opponent other than the flanked opponent, which lies at a distance of at most `flank_halt_distance` from it and, while the side has a Contact of the flanked opponent, nearer to it than that one, so that a Fire team that runs into other opponents stops and shoots rather than pass them by.

A Combatant with the Stance Flank goes round by itself, whether or not a Fire team has an opponent Under fire. While such a Combatant is Able to fight and its side has no Flank Tile for those with that Stance, the Tactician picks one for the first such Combatant in the order of its side, as for the first Combatant of a Fire team, with three differences. The flanked opponent is the opponent nearest to it. The Concealed way to the Flank Tile may be of any length. The nearest of the others of its side that has no Stance Flank counts in place of the nearest that has the opponent Under fire, or, where there is none, the Tile on which the first such Combatant stands. That Flank Tile ceases to be by the same rules but the first, and also once the side has no Contact of the flanked opponent, and the Tactician picks the next one at once.

E.g., a side of 8 in 2 Fire teams kneels behind one long row of Sandbags, 28 Tiles of open ground from three opponents that kneel behind a line of Half-walls. Its Rifles have a `range` of 22, but each of its Combatants would deal 0.2 or more to one of the opponents from there, so, with a `firing_position_offence` of 0.2, both Fire teams stay and have opponents Under fire. The Half-walls shelter all three, and none of the 8 would deal more than 0.3 to any of them, so, with a `stalled_offence` of 0.3 and a `stalled_time` of 200, the first Fire team is Stalled once it has shot from there for 20 Time Units. It becomes a Flanking Fire team, and the second stays and shoots, since no other Fire team would be left to do so. With a `flank_angle` of 60, the Flank Tile lies at least 60° round from the second Fire team, past the end of the Half-walls, where they no longer shelter the flanked opponent. The first Fire team runs along the Sandbags to the end of a Wall, and on behind that Wall, out of the sight of the opponents. Past its far end each of the four stops where an opponent is Open to it, and shoots. Should one of it come on its way to see a fourth opponent 6 Tiles from it while the flanked opponent is 15 Tiles from it, then, with a `flank_halt_distance` of 12, the first Fire team stops there and shoots at that fourth opponent. Once the second Fire team has no opponent Under fire any more, it may go round that fourth one in its turn.

## Explosive tokens

A side that sends all its Explosives at once has none left when they would count, so the Tactician spreads them over the fight. At Begin a side holds as many Explosive tokens as the most of `least_explosive_tokens` and its Combatants divided by `combatants_per_explosive_token` and rounded up. Each Tactical order that sends an Explosive and that the Tactical AI gives, by a decision or by a Reaction, spends one, and the Tactical AI gives none while the side holds no Explosive token. An Explosive token that was spent comes back `explosive_token_time` after the [Release](tactical-combat.md#blasts) takes effect, or at once where the Tactical order ends or fails before the Release takes effect. A Tactical order that an Order input gives spends no Explosive token, and needs none.

E.g., with a `least_explosive_tokens` of 2, a `combatants_per_explosive_token` of 8, and an `explosive_token_time` of 3000, a side of 6 holds 2 Explosive tokens, a side of 30 holds 4, and a side of 99 holds 13. A side of 30 that sends 4 Explosives within a few Time Units sends its next one no sooner than 300 Time Units after the first of them was released.

## Sheltered Tiles

A Bounding Combatant stops in cover, and cover counts against those who shoot now and against the direction from which the other side comes. A Tile shelters a Combatant against an opponent when it [shelters](tactical-combat.md#what-shelters) it against the Tile of that opponent. Cover that hides everything serves nobody, so a Tile is a Sheltered Tile for a Combatant only where its [Field of fire](#field-of-fire) there is at least `shelter_field_of_fire`, and where it shelters it against each of these opponents, of which there is at least one:

- **Those that would see it:** each opponent whose Tile [would have](tactical-combat.md#line-of-sight) the [Tile in sight](tactical-combat.md#position-and-sight).
- **The nearest:** each opponent at the least distance from the Tile, where that distance is at most `bounding_overwatch_distance`, whether or not its Tile would have it in sight, so that a Tile which nobody sees yet still shields the Combatant from where an opponent is likeliest to appear. An opponent further off comes at it no time soon, and cover against it would only hold the Combatant back from the fight.

A Piece further off on the line stops shots too, but it shelters nobody: it stops none once the opponent walks up to it, and a Combatant kneels low only behind a Piece beside its Tile, so a Combatant must be next to cover to be sheltered. E.g., a Tile with [Sandbags](tactical-combat.md#pieces) on the Tile east of it and no other Piece beside it is a Sheltered Tile for a Combatant whose only opponent stands 10 columns further east, since it sees east over the Sandbags. It is none once a second opponent 3 Tiles straight south of it would have it in sight, where no Piece stands between them. The Tile west of a long [Wall](tactical-combat.md#pieces) shelters that Combatant just as well, but it sees none of the ground east of the Wall, so it is no Sheltered Tile. E.g., with a `bounding_overwatch_distance` of 25, the Tile beside the Sandbags is no Sheltered Tile either once its only opponent stands 40 columns further east and would not have the Tile in sight, since no opponent counts.

# Decisions

A Combatant does not think in every [Tick](tactical-combat.md#play): it decides when the plan of its last decision no longer holds, and now and then besides, and between decisions its [Reactions](#reactions) answer what happens around it. A decision is made at the start of a Tick, by the state the Tick found, for a Combatant that the Tactical AI then decides for. It falls due:

- **At once:** when the fight begins, when the Tactical AI of its side is turned on, when [Bounding overwatch](#bounding-overwatch) says so, when an Order input takes its Tactical order, when a [Use explosive](tactical-combat.md#play) that a decision gave it ends or fails, when it ceases to be [Ducking](tactical-combat.md#state-of-a-combatant), [Unnerved](tactical-combat.md#state-of-a-combatant), or [Unconscious](tactical-combat.md#state-of-a-combatant), and when a [Go to](tactical-combat.md#play) that a decision gave it ends or fails, so that a Combatant that comes to cover kneels behind it before it shoots. Also when a Step of a Flanking Combatant that has a Go to takes effect on a Tile on which an opponent is [Open to](#firing-positions) it, so that it does not run past the shot it went round for.
- **After a delay:** `reaction_delay` after each of the following happens, divided by the [Attribute factor](tactical-combat.md#state-of-a-combatant) of the `reflexes` of the Combatant, [Round up](../foundation/numbers.md#glossary), as every delay of these rules is. Where an opponent brings it, `unseen_reaction_delay` counts instead when that opponent then stands on a Tile that does not lie [in front](tactical-combat.md#line-of-sight) of the Combatant.
  - While the Combatant has a Go to, an opponent comes to stand on a Tile that its Tile would have in sight, or one on such a Tile comes to be [Spotted](tactical-combat.md#position-and-sight), or the Combatant is the target of the [Fire](tactical-combat.md#shots) of an opponent.
  - The Tile on which the Combatant stands comes to be a [Burning Tile](tactical-combat.md#blasts).
  - Its Task changes, other than among Advancing, Bounding, and Overwatching.
  - The Combatant comes to have another Flank Tile while it is Flanking.
  - A Reaction gives the Combatant no [Strike](tactical-combat.md#play), Shoot, or Use explosive while an opponent that it would have in sight as it stands is [Masked](#masked-opponents) for it, so that it stands up or goes aside soon, but not for one of its side that only goes past it.
- **In any case:** `rethink_time` after its last decision.

Everything else that happens around a Combatant, e.g. an opponent that comes into sight while it keeps its Tile, or one of the others of its side that falls, brings at most a Reaction. E.g., an Overwatching Combatant that comes to see an opponent at the time 300, and whose last decision was at 250, shoots at it by a Reaction from 320 on and decides again at 450, with a `reaction_delay` of 20 and a `rethink_time` of 200.

A decision that falls due while the Combatant makes a Step, a [Rotation](tactical-combat.md#position-and-sight), a [Release](tactical-combat.md#blasts), a [Blow](tactical-combat.md#shots), a Fire, or a [Recover](tactical-combat.md#shots) waits until that [Tactical action](tactical-combat.md#play) has taken effect, and after a Fire until the Recover that follows has. Once a decision is made, every delay that was running ends.

A side thinks for one Combatant at a time, so that a fight never stalls on everyone deciding at once, e.g. when it begins or a Bound starts. A side makes at most one decision in a Tick, and none in a Tick less than `decision_interval` after the Tick of its last one. When decisions of several of its Combatants may be made in a Tick, the one that fell due first is made, and among those that fell due in the same Tick, the one of the first Combatant in the order of the Combatants; the others stay due. E.g., with a `decision_interval` of 2, the 8 Combatants of a side decide at the times 0, 2, 4, and so on up to 14 when the fight begins.

So each decision is made by a state that holds the Tactical orders which the earlier decisions of its side gave, and two Combatants of a side do not set off for the same Tile. E.g., the second Combatant of a side to decide has no Candidate Tile that the Go to which the first was given names.

## Reactions

Between decisions a Combatant keeps to what the last one settled, i.e. where it stands and how it holds itself there, and only aims, shoots, and throws. So a Reaction weighs no Tile, asks for the [Hit chances](#damage-rate) of two opponents at most, and weighs a Use explosive only at an opponent it sees and cannot shoot at. A Reaction is made for a Combatant that the Tactical AI decides for and that has no Go to, `reaction_delay` after each of the following happens, or `unseen_reaction_delay` after the first two where that opponent then stands on a Tile that does not lie in front of it:

- an opponent comes to stand on a Tile that its Tile would have in sight, or leaves the last such Tile, or one on such a Tile comes to be Spotted, or the Contact of one there ends;
- it is the target of the Fire of an opponent;
- its Tactical order ends or fails;
- while it stays as it stands, with no Tactical order but a Face, an opponent that it would have in sight and that was [Masked](#masked-opponents) for it is Masked no more, e.g. since the one in the way fell, went on, or came to be Kneeling.

It waits, as a decision does, while a Tactical action of the Combatant is under way, and a decision made before it ends it. Reactions are made for every such Combatant in the Tick they fall due, whatever `decision_interval` says. A Reaction gives, by the first of these that holds:

1. **Strike:** where a [Strike](tactical-combat.md#play) reaches an opponent, the Strike with the greatest Strike value, as [Tactical order of a decision](#tactical-order-of-a-decision) says, where the Combatant is [Ducking](tactical-combat.md#state-of-a-combatant) or no shot value at that opponent is as great.
2. **Shoot:** otherwise, where the Combatant has a [Line of fire](tactical-combat.md#shots) to an opponent, the Shoot at the nearest such opponent that is [Spotted](tactical-combat.md#position-and-sight), or, where none is, at the nearest such opponent, and among those at the same distance the first in the order of its side, with the [Shot type](tactical-combat.md#shots) of the greatest shot value at it, as [Tactical order of a decision](#tactical-order-of-a-decision) says, where that shot value is above 0.
3. **Use explosive:** otherwise, where its Tile would have the Tile of an opponent in sight, the Use explosive with the greatest [Blast](tactical-combat.md#blasts) value among those that [Tactical order of a decision](#tactical-order-of-a-decision) weighs at the Tile of the nearest such opponent and at the Tiles beside it, where that Blast value is above 0.
4. **Face:** otherwise, where its Tile would have the Tile of an opponent in sight, a Face that names the [Facing](tactical-combat.md#position-and-sight) nearest to the direction to the nearest such opponent, and the [Kneeling](tactical-combat.md#position-and-sight) and the [Lean](tactical-combat.md#position-and-sight) that the Combatant has.
5. **Nothing:** otherwise, the Combatant goes on with the Tactical order it has.

A Reaction that gives the Tactical order the Combatant already has changes nothing. E.g., an Overwatching Combatant that sees two opponents, one at a distance of 12 to which it has a Line of fire and one at 7 that kneels behind a [Half-wall](tactical-combat.md#pieces), out of its Line of fire, shoots at the one at 12. Once the first falls, it throws a Frag grenade at the one at 7 where it carries one, and turns toward it otherwise.

## Held Fire

One of the others of its side may come into the line of a shot after the decision or the Reaction that gave it, e.g. between two Fires of a Burst. So the shot is weighed once more as it is made. A Fire of a Combatant that the Tactical AI decides for is a Held Fire when, by the state the Tick of the Fire found and with the [Spread](tactical-combat.md#shots) the shot has then, both of these hold:

- the [own side chance](#tactical-order-of-a-decision) of the shot is above 0;
- what the Fire adds to a [shot value](#tactical-order-of-a-decision) is not above 0.

A Held Fire makes no shot, and it counts as no Fire for its target, which does not react to it. The [Recover](tactical-combat.md#shots) follows it and ends the Shoot, so a Reaction falls due. E.g., with a `friendly_fire_weight` of 3 and an effective weapon damage of 14, the second Fire of a Burst at a Spotted opponent has a Hit chance of 300 and an own side chance of 150, and the Suppression it brings counts for 0.20. It adds (300 − 3 × 150) / 1000 × 14 + 0.20 = −1.90, so it is a Held Fire, and the [Burst](tactical-combat.md#shots) ends with one shot. A Shoot that an Order input gave has no Held Fire.

# Tile score

Where a Combatant should stand has many sides: what it could hit from there, what could hit it, how long it takes to get there, and where its Task sends it. The Tile score puts them into one number, so that they are weighed against each other. It is formed for a Combatant and one of its Candidate Tiles, from terms that are each a [Decimal quantity](../foundation/numbers.md#glossary), and it is [evaluated exactly](../foundation/numbers.md#exact-evaluation) and rounded once:

```text
Tile score = Round down to hundredths(Offence − Caution × Exposure − Travel + Pull − Spacing + Shelter + field_of_fire_weight × Field of fire)
```

E.g., an Offence of 1.10, a Caution of 1.2, an Exposure of 0.33, a Travel of 0.12, a Pull of 0.30, a Spacing of 0.06, a Shelter of 0, a `field_of_fire_weight` of 0.5, and a Field of fire of 0.40 give Round down to hundredths(1.10 − 0.396 − 0.12 + 0.30 − 0.06 + 0 + 0.20) = 1.02.

## Candidate Tiles

A Combatant weighs the Tile it stands on against the few best of the Tiles it could soon stand on. Its Candidate Tiles are the Tile it stands on and those that the [Rough score](#rough-score) picks from all other Tiles for which all of these hold:

- a [Path](tactical-combat.md#position-and-sight) of a time of at most `reach_time` leads from the Tile it stands on to the Tile;
- no [Go to](tactical-combat.md#play) of one of the others of its side names the Tile;
- when its Task is Holding, the Tile is at a [distance](tactical-combat.md#tiles-and-edges) of at most `hold_radius` from the Tile on which the Combatant stood when it last came to have that Task, and, unless the Combatant stands on a [Burning Tile](tactical-combat.md#blasts), the Path to it opens no [Door](tactical-combat.md#pieces), so that nobody opens the room it holds;
- when its Task is Falling back, the Tile belongs to the Starting area of its side where the Combatant stands on a Tile of that Starting area, and otherwise the [way left](#pull) from the Tile is less than the way left from the Tile the Combatant stands on;
- when its Task is Flanking and it does not keep its Tile, the way left from the Tile is less than the way left from the Tile the Combatant stands on;
- when it is Bounding and has not made its move of the Bound, as [Bounding overwatch](#bounding-overwatch) says, the [way](#pull) to the Tile from the Tile from which its move of the Bound started is at most `bound_reach`, and, when the way left from the Tile it stands on is more than 0, the way left from the Tile is less than that, or, for a Sheltered Tile, at most `bound_detour` more than that, and in either case less than the way left from the Tile from which its move of the Bound before this one started. When the way left from the Tile it stands on is 0, and it has no shot value above 0 there, the way left from the Tile is 0 too. And the Combatant bears the [harm of the way](#harm-of-a-way) to the Tile. So a move may end behind a window of a building whose door lies off the way, and the next move makes up for it: of two moves one after another, the second ends nearer than the first started, so that move after move no side drifts along the opponents or away from them. E.g., a Combatant that starts a Bound on a Tile with a way left of 300 and ends it behind a window with a way left of 310 next weighs only Tiles with a way left of less than 300, and not that first Tile again.

A Bounding Combatant that has not made its move of the Bound goes from cover to cover: when at least one of those other Tiles is a [Sheltered Tile](#sheltered-tiles) for it, only the Sheltered Tiles among them are Candidate Tiles. A Combatant that [keeps its Tile](#bounding-overwatch) has no Candidate Tile but the one it stands on and, while that is no Sheltered Tile for it, cover near it, unless it is behind its own side. E.g., a Bounding Combatant that has not made its move of the Bound, for which these rules leave 20 other Tiles, 4 of them Sheltered Tiles, weighs those 4 and the Tile it stands on. Where none of the 20 is a Sheltered Tile, it weighs the best of all 20, so that open ground stops no side for good.

No Burning Tile is a Candidate Tile but the one the Combatant stands on.

A Fire team keeps together, so a Combatant that is not the Team leader of its [Fire team](#fire-teams), while the Team leader has the same Task, weighs only those of these Tiles that lie at a distance of at most `team_radius` from the Tile of its Team leader, i.e. the Tile that the Go to of the Team leader names, or the Tile it stands on, and the Tile the Combatant stands on. Where none of them but the Tile it stands on is left, it weighs all of these Tiles. E.g., with a `team_radius` of 3, the Candidate Tiles of such a Combatant come from at most 45 Tiles around its Team leader, where those of the Team leader may come from 171.

Six kinds of Combatant go rather than weigh whether to: each has the Tile it stands on as a Candidate Tile only when it has no other.

- **In flames:** a Combatant that stands on a Burning Tile, so that it gets out whatever the ground around it is worth.
- **Falling back:** a Falling back Combatant that stands outside the Starting area of its side, so that it goes back whatever lies on the way, and stays once it is there. E.g., such a Combatant with a way left of 400 Ticks weighs a Tile with a way left of 360 and not one with a way left of 440, however little Exposure that one has. Where no Path takes it nearer, e.g. since one of the others of its side stands in the only Doorway, it makes room instead: its Candidate Tiles come from every Tile it reaches, and the Tile it stands on is one only while none of the others of its side stands beside it.
- **Flanking:** a Flanking Combatant that does not keep its Tile, so that it keeps going round while another Fire team has the flanked opponent Under fire. Without this it stops to shoot at whatever it sees on the way, since Offence outweighs the Pull of a Tile or two, and seldom gets round before `flank_time` has passed.
- **Move of the Bound:** a Bounding Combatant that has not made its move of the Bound and stands on a Tile from which the way left is more than 0, so that with each Bound of its Fire team it comes nearer, until it would see an opponent in range, or from which it has no shot value above 0, so that it does not stay where it sees an opponent that it cannot shoot at. Without this so short a way would seldom be worth its Travel, and a side would stop short of the other for good.
- **Behind its own side:** a Combatant that has no shot since the others of its side stand in front of it, so that it goes where it has one. Its side has a Contact, it is not Falling back, an opponent is Open to it where it is Flanking, and no [body](#body-on-a-tile) gives the Tile it stands on an Offence of at least `firing_position_offence`, while one would were no opponent [Masked](#masked-opponents). Its Candidate Tiles come from the Tiles to which a Path of a time of at most `shelter_reach` leads, and which have an Offence of at least `firing_position_offence` and a Shelter no less than that of the Tile it stands on. Of the rules above, only those on a Go to of the others of its side, on Holding, on Burning Tiles, and on the Team leader hold for these Tiles. A Bounding Combatant that has not made its move of the Bound goes aside so only where it has no other Candidate Tile. Where there is no such Tile, the Combatant has the Candidate Tiles it would have otherwise. E.g., an Overwatching Combatant right behind one of its side that stands at a Half-wall goes to the next Tile along the Half-wall, and one behind a Combatant that kneels there stays, stands up, and shoots over it.
- **In the open:** a Combatant that [keeps its Tile](#bounding-overwatch), has no Open shot in a Firing position, and does not go aside from behind its own side, where that Tile has a Shelter of 0, while one of the others that the Rough score picked has an Offence of at least `firing_position_offence`. Only the Tiles with such an Offence are then Candidate Tiles, so that it goes to cover from which it can shoot. Without this it shoots from the middle of a road beside such cover, since it deals nothing on the way there. Where all the cover in reach would take the opponents out of its sight, it weighs whether to go.

The Tactical AI sends no Combatant straight back to where it came from. For each Combatant, no Path of these rules enters the Tile that its last Step left, from when that Step took effect until `rethink_time` later, or until its Task changes, other than among Advancing, Bounding, and Overwatching, if that is sooner. That holds for the Path to a Candidate Tile, so the Tile it left is no Candidate Tile, and for the Path of a Go to that a decision gave, which fails when no other Path leads to its Tile. This keeps two Combatants that come to see each other from both going back and out again without end. E.g., with a `rethink_time` of 200, a Combatant whose last Step took effect at the time 315 is sent over the Tile it left no sooner than at 515, unless its Task so changes before.

## Rough score

A Tile score takes a Damage rate of and against every opponent, so it is worked out only for the few Tiles that promise most. Of the other Tiles that the rules above leave, the Candidate Tiles are the Tile that the Go to of the Combatant names, where it is one of them, and the `most_candidate_tiles` others of the greatest Rough score. Of several Tiles with the same Rough score, the one whose Path takes the least time comes first, then the northernmost, and then the westernmost. The Rough score of a Tile is the part of its Tile score that takes no Damage rate:

```text
Rough score = Round down to hundredths(Pull − travel_weight × time of the Path / 10 − Spacing + Shelter)
```

So a Tile in cover that lies on the way forward, with nobody of its side near, comes first, and open ground is weighed where no cover is in reach or the others of its side fill the cover. E.g., with a `most_candidate_tiles` of 8, a Combatant to which the rules above leave 130 other Tiles has 9 Candidate Tiles, or 10 while it has a Go to a further one of them. E.g., with a `travel_weight` of 0.01, a Tile with a Pull of 0.32, a Path of 160 Ticks, a Spacing of 0.30, and a Shelter of 1 has a Rough score of 0.32 − 0.16 − 0.30 + 1 = 0.86.

## Harm of a way

Nobody crosses ground on which it would lose much for little, e.g. an open [Doorway](tactical-combat.md#pieces) that the opponents watch, while its side could first bring down those who watch it. The harm of a way is the health that its opponents would take from a Combatant over the Path of the least time to a Tile, beyond what they would take from it in that time where it stands:

```text
harm = (Σ over each Step of the Path of (Exposure × time of the Step) − Exposure here × time of the Path) / 10
```

The Exposure of a Step is that of [Travel](#travel), and the Exposure here is that of the Tile the Combatant stands on, with the body it has. Each time is in Ticks, hence the 10. For its move of the Bound a Combatant bears the harm of a way that is at most

```text
bound_harm_share × current health × (1 + time stood / bound_patience)
```

where the time stood is the time since its last Step took effect, or since Begin where it has made none. So it risks more the longer it stands, and two sides that watch the same ground do not wait for each other for good. E.g., with a `bound_harm_share` of 0.05 and a `bound_patience` of 100, a Combatant with a current health of 30, on a Tile that no opponent sees, bears a harm of 1.5 as it comes to stand there. So it does not cross a [Doorway](tactical-combat.md#pieces) on which two Steps of 40 Ticks would each have an Exposure of 0.50, whose harm is 0.50 × 80 / 10 = 4, until it has stood for 170 Ticks, when it bears 1.5 × 2.7 = 4.05, or until the others of its side have an opponent there Ducking or down.

## Body on a Tile

What a Combatant deals and takes on a Tile depends on how it holds itself there. A Combatant that keeps a Tile kneels, stands up only where kneeling hides its targets, and leans out only where that alone lets it shoot. So the Tactical AI weighs a Tile with one of these bodies: the first, in this order, whose [Offence](#offence-and-exposure) is at least `body_offence_share` of the greatest Offence that any of the three gives. A body further down the order is so taken only where it deals clearly more, e.g. no Lean is taken because it brings the weapon a few Voxels nearer to a target in plain view.

1. [Kneeling](tactical-combat.md#position-and-sight), with no [Lean](tactical-combat.md#position-and-sight).
2. Not Kneeling, with no Lean.
3. Kneeling, with a Lean past a corner of the Tile.

A Tile has a Lean past a corner toward a direction when the rules [allow a Lean out](tactical-combat.md#kneeling-and-lean) from it that way and, for one of the two directions square to that one, a Piece with Sight Blocked stands on that side of the Tile and no Piece with Sight Blocked stands on that side of the Tile toward which the Lean goes. A Piece stands on a side of a Tile when it is the [Edge piece](tactical-combat.md#pieces) of that [Edge](tactical-combat.md#combat-map) or the [Tile object](tactical-combat.md#pieces) of the Tile beyond it. E.g., the Tile south of the east end of a [Wall](tactical-combat.md#pieces) has a Lean past a corner toward east: the Wall stands north of it, and nothing stands north of the Tile east of it.

## Damage rate

What a Combatant deals and what it takes are counted in one measure, so that one is weighed against the other. The Damage rate of one Combatant, the shooter, against another, the target, each on a given Tile and with a given body, is the greatest that a [Shot type](tactical-combat.md#shots) offered by the [Weapon handling](tactical-combat.md#shots) of the shooter gives:

```text
Damage rate = Round down to hundredths(Σ over each Fire of (hit chance) / 1000 × effective weapon damage × 10 / time)
time        = aim × aim_half_time + 1 + (fires − 1) × burst_interval + recover
```

- **Hit chance:** the [Estimated Hit chance](#estimated-hit-chance) of each Fire of the Shot type, for a shot that starts anew and that nothing disturbs: the weapon is settled on no target when the [Aim](tactical-combat.md#shots) starts, the target is Spotted and makes no Step, the [Unsteadiness](tactical-combat.md#shots) of the shooter and its [Spread factor](tactical-combat.md#state-of-a-combatant) are 1, and the shooter has the [Facing](tactical-combat.md#position-and-sight) nearest to the direction to the Tile of the target and counts as no [Unseen attacker](tactical-combat.md#shots). So a Tile scores the same whichever way a Combatant happens to look or go. No body in the way of the shot counts here: the Offence counts the others of its side that stand in it, as [Masked opponents](#masked-opponents) says.
- **[Effective weapon damage](agents-spec.md#combatant-attributes):** that of the shooter.
- **Time:** the time of the Aim, of the Fires, and of the [Recover](tactical-combat.md#shots), i.e. the time from one such shot to the next, in Ticks. The 10 are the Ticks of a Time Unit, so that the Damage rate is in health per Time Unit.

E.g., a Snap shot with a Hit chance of 450, an effective weapon damage of 14, an Aim of 30 Ticks, and a `recover` of 20 gives Round down to hundredths(0.45 × 14 × 10 / 51) = Round down to hundredths(1.235…) = 1.23. A Burst of three Fires with Hit chances of 450, 300, and 200, at a `burst_interval` of 3, gives Round down to hundredths(0.95 × 14 × 10 / 57) = 2.33.

## Estimated Hit chance

A decision weighs a hundred Tiles or more against every opponent, and the [Hit chance of a shot](tactical-combat.md#what-a-shot-hits) follows from its lines through the [Voxels](tactical-combat.md#combat-map) of every Piece and body in its way, which is far too much work for that. So the Damage rate reads an estimate formed from tables that change only when a Piece breaks, and only a shot about to be given, i.e. its [shot value](#tactical-order-of-a-decision), whether a decision or a [Reaction](#reactions) weighs it, reads the Hit chance itself. The Estimated Hit chance of a Fire of a shooter on one Tile at a target on another, each with a given body, is:

```text
Estimated Hit chance = Round down(Open Hit chance × shown share × clear weapon)
```

- **Open Hit chance:** what the table of Open Hit chances of the Game build gives for the body of the target and for the width of the [Spread of the shot](tactical-combat.md#spread) at the target, i.e. that [Spread](tactical-combat.md#shots) times the length of the straight line between the centres of the two Tiles. The table holds, for each body, each direction of the Cover table, and each such width, the Hit chance of a shot at that body, turned toward the shooter, from a Weapon voxel level with its middle, where nothing else stands in the way. The Spread follows from the `shooting_accuracy` and the Weapon handling of the shooter, the Shot type, and the Fire, so a good shot, a long Aim, and a near target each raise the Open Hit chance.
- **Shown share:** what the Cover table of the Tile of the target gives for its body and for the direction from that Tile to the Tile from which the shooter looks, i.e. the Tile toward which its Lean goes, or its own Tile where it has no Lean. It is 0 where no Tile from which the shooter looks [would have](tactical-combat.md#line-of-sight) in sight the Tile of the target, or the Tile toward which the Lean of the target goes.
- **Clear weapon:** 1 where the Weapon voxel of the shooter stands at none of the cover heights of the Tile from which it looks, toward the direction from that Tile to the Tile of the target, and 0 otherwise. So a shooter whose own cover stands in front of its weapon deals nothing past it, while one whose weapon is at an opening of its cover, e.g. that of a Wall with window, shoots through it.

A body counts here as that of a Combatant that is not Ducking, wears a vest and a helmet, and has a long weapon raised, whatever the Combatant [wears and holds](tactical-combat.md#bodies). So one table serves every Combatant, and a Tile scores the same before and after a [Raise](tactical-combat.md#shots).

The Cover table of a Tile gives, for each body and for each of a fixed set of directions spread evenly round the Tile, e.g. 32, the share of the Voxels of that body, turned toward that direction, that a level line from that direction reaches without first meeting a Voxel that stops a shot of a Piece [beside](tactical-combat.md#pieces) the Tile, Round down to hundredths. It also gives, for each such direction, the cover heights: the heights, counted in Voxels from the ground, at which a level line from over the middle of the Tile toward that direction meets a Voxel that stops a shot of a Piece beside the Tile. A direction between two of the set reads the nearer. Each entry of a Cover table is formed the first time it is read, and is kept for as long as the Pieces beside the Tile stand as they did. Once one of them changes, e.g. because its [Voxel column](tactical-combat.md#combat-map) breaks, each entry is formed again when it is next read. A Piece further off counts for nothing, as for a [Sheltered Tile](#sheltered-tiles), and neither does a body.

E.g., a Kneeling target behind [Sandbags](tactical-combat.md#pieces) on the Tile east of it, whose body shows half over them, has a shown share of 0.50 against a shooter 10 columns straight east. Where the Open Hit chance of its body at that width is 400, its Estimated Hit chance is 200. Against a shooter straight north the Sandbags hide nothing, so it is 400. A shooter that kneels behind a Piece that stops a shot from the ground up to its 18th Voxel, and that does not kneel up, has a Weapon voxel at the 12th, one of the cover heights toward that Piece, so its Estimated Hit chance at every target beyond that Piece is 0. Standing, at the 22nd, it shoots over, so [Body on a Tile](#body-on-a-tile) has it stand there. Beside a [Wall with window](tactical-combat.md#glossary) whose sill stops a shot up to its 13th Voxel and whose lintel from its 31st, the cover heights toward its opening are the 1st to the 13th and the 31st up, so a shooter that kneels up, at the 15th, and one that stands shoot through the opening.

## Masked opponents

One of the others of its side that stands in the way of a shot stops it as a Piece does, but only for as long as it stays there. So the Tactical AI has one rule for all of them, by where they stand and how high they are. An opponent is Masked for a Combatant, on a Tile and with a [body](#body-on-a-tile), while one of the others of its side stands in the way of a shot at that opponent and the shot does not pass over that one:

- **In the way:** the middle of the Tile of that one lies between the Tile from which the Combatant looks, i.e. the Tile toward which its Lean goes, or its own Tile where it has no Lean, and the Tile of the opponent, at a distance of less than half a Tile from the straight line between the centres of those two.
- **Passes over:** over the middle of the Tile of that one, the straight line from the [Weapon voxel](tactical-combat.md#bodies) of the Combatant to half the height of the body of the opponent is higher than the body of that one.
- **Where the others stand:** each counts on the Tile it stands on, with the body it has or that its Face names, and also, while it has a Go to, as Kneeling on the Tile that Go to names, so that nobody goes to a Tile from which one of its side is about to take the shot.

E.g., a Combatant that is not Kneeling, with its Weapon voxel at the 22nd, shoots at a Kneeling opponent 20 Tiles away, half of whose height is 8.5 Voxels. Over a Tile 7 Tiles ahead the line is 22 − 13.5 × 7 / 20 = 17.3 Voxels high, so it passes over one of its side that kneels there, whose body is 17 Voxels high. Over a Tile 8 Tiles ahead it is 16.6 Voxels high, so the opponent is Masked by one that kneels there. One that is not Kneeling, 27 Voxels high, is too high at any distance, and a Kneeling Combatant, with its Weapon voxel at the 12th, shoots over nobody.

## Offence and Exposure

The first two terms say what the Combatant would deal and what it would take, with every opponent on the Tile on which it stands and with the body it has. The Combatant has the [body of the Tile](#body-on-a-tile).

- **Offence:** the greatest Damage rate of the Combatant, on the Candidate Tile, against one of its opponents, where one against an opponent that is [Masked](#masked-opponents) counts 0, and one against an opponent that is not Spotted counts `unspotted_weight` times, [Round down](../foundation/numbers.md#glossary) to hundredths, since it may be gone.
- **Exposure:** what its opponents together would deal to it on a Tile, now and once they come a few Tiles nearer, where an opponent that sees more Combatants to shoot at counts for less against each:

  ```text
  Exposure = Round down to hundredths(Σ over each opponent of (max(Damage rate of the opponent, foresight_weight × Damage rate a few Tiles on) / (1 + others seen)))
  ```

  The Damage rate is that of the opponent against the Combatant on that Tile, with that body, and `others seen` is the number of the others of the side of the Combatant whose Tile the Tile of the opponent would have in sight. The Damage rate a few Tiles on is that of the opponent, standing and with no Lean, from the Tile at a distance of `foresight_distance` from its Tile on the straight line from the centre of its Tile to the centre of the Candidate Tile, or from the last Tile before it that the line reaches without crossing a Piece that a [Step](tactical-combat.md#step) cannot pass, and from its own Tile where the Candidate Tile is nearer than that. So a Tile that an opponent would see by walking round the end of a Wall is not taken for safe, and a room whose walls keep out every such line is. An opponent that its Contact shows Ducking shoots at nobody for a while, so each of its Damage rates counts `ducking_threat` times: the fire of one part of a side makes the ground safer for the rest.

E.g., a Tile on which one opponent that sees one of the others has a Damage rate of 0.60 against the Combatant, and a second opponent that sees none of them one of 0.30, has an Exposure of 0.60 / 2 + 0.30 / 1 = 0.60. With a `foresight_weight` of 0.5, a third opponent that has no Line of fire to the Tile now and would have a Damage rate of 0.80 against it a few Tiles on adds 0.5 × 0.80 / 1 = 0.40, so the Exposure is 1.00.

## Caution

How much a Combatant minds what it would take is what makes it bold or careful, and it minds more the less health it has left and the more [Suppression](tactical-strain.md#the-nerve) presses on it. Caution × Exposure, the term that the Tile score takes off, is the Risk of the Candidate Tile:

```text
Caution = Round down to hundredths(caution × (1 + wounded_caution × (1 − current health / health)) × (1 + suppressed_caution × Suppression / 100) × Task factor)
```

The Task factor is the one that the [Task](#stance-and-task) of the Combatant has. E.g., with a `caution` of 1, a `wounded_caution` of 1.5, a `suppressed_caution` of 1, and a Task factor of 0.7, a Combatant with a current health of 24, a `health` of 30, and no Suppression has a Caution of Round down to hundredths(1 × 1.3 × 1 × 0.7) = 0.91, and with a Suppression of 40 one of 1.27.

## Travel

A Tile further away is worth less, the more so when the way to it lies under the weapons of the other side. For a Candidate Tile other than the Tile the Combatant stands on, with the Path of the least time to it:

```text
Travel = Round down to hundredths((travel_weight × time + route_exposure_weight × Caution × Σ over each Step of the Path of (Exposure × time of the Step)) / 10)
```

- **Time:** the time of the Path, plus the `raise` of the Weapon handling of the Combatant, plus its `lower` when the weapon of the Combatant is raised, plus `stand_up_time` when the Combatant is Kneeling and `lean_time` when it has a Lean. Each time is in Ticks, and each weight is for a Time Unit, hence the 10.
- **Exposure of a Step:** the Exposure, for the Combatant, of the Tile to which the Step goes, where it is not Kneeling and has no Lean.

The Travel of the Tile the Combatant stands on is 0.

E.g., with a `travel_weight` of 0.01 and a `route_exposure_weight` of 0.02, a Combatant with a lowered weapon, a `raise` of 30, and a Caution of 1, whose Path is three Steps of 40 Ticks to Tiles with an Exposure of 0, of 0.50, and of 0.50, has a Travel of (0.01 × 150 + 0.02 × 1 × (0 + 20 + 20)) / 10 = 0.23.

## Pull

A Task draws a Combatant somewhere, and Pull is what a Candidate Tile gains for lying nearer to it than the Tile the Combatant stands on:

```text
Pull = Round down to hundredths(pull_weight × (way left from the Tile it stands on − way left from the Candidate Tile) / 10)
```

The way between two Tiles is the least time of a sequence of Steps from one to the other that would be allowed if no Combatant stood on the [Combat map](tactical-combat.md#combat-map), so that a Combatant in the way changes no Pull, and the way from a Tile to itself is 0. A way is in Ticks, and `pull_weight` is for a Time Unit, hence the 10.

A way across ground that the opponents see costs more than its time, so the way left is a Concealed way. In it the time of each Step counts (1 + `seen_step_weight` × the number of opponents whose Tile would have the Tile to which the Step goes in sight) times, rounded down to a whole Tick, and the Concealed way between two Tiles is the least such time of a sequence of those Steps from one to the other. E.g., with a `seen_step_weight` of 2, a Step of 40 Ticks to a Tile that two opponents would have in sight counts 40 × 5 = 200 Ticks, so 10 such Steps straight across open ground count 2000, and a way round of 30 Steps behind a Wall that hides it from them counts 1200, and that is the way the side is drawn.

The way left from a Tile follows from the Task:

- **Advancing, Bounding, and Overwatching:** 0 from a Tile from which the Combatant would see an opponent in range, i.e. one that would have the Tile of an opponent in sight and lies at a distance of at most the `range` of the Weapon handling of the Combatant from it. From every other Tile it is the Concealed way from that Tile to one such Tile, the same for all of them: the one at the least Concealed way from the Tile on which the [Pathfinder](#pathfinder) of its side stands, and of several at that Concealed way the northernmost, and of those the westernmost. So every Combatant of a side is drawn the way its Pathfinder would go, round a [Wall](tactical-combat.md#pieces) that hides an opponent, round open ground that the opponents see, and no closer than it must come. A Combatant whose side has no Pathfinder takes the Tile it stands on in place of that of the Pathfinder.
- **Flanking:** the Concealed way from the Tile to its [Flank Tile](#flanking).
- **Falling back:** the least Concealed way from the Tile to a Tile of the Starting area of its side.
- **Holding:** 0.

E.g., the Pathfinder of a side, whose Weapon handling has a `range` of 20, stands 3 Tiles from an opponent behind a Wall, and the nearest Tile that would have the Tile of that opponent in sight lies round the corner, at a Concealed way of 280 Ticks. With a `pull_weight` of 0.02, a Candidate Tile from which the Concealed way to that Tile is 120 Ticks has a Pull of 0.02 × (280 − 120) / 10 = 0.32 for the Pathfinder, and a Candidate Tile from which it would itself see an opponent in range has a Pull of 0.02 × (280 − 0) / 10 = 0.56.

## Spacing

A side that crowds together blocks its own way and is shot at together, so each Combatant keeps room to the others, and a side spreads out to its sides as it goes. Each of the others of its side that is Able to fight takes from a Candidate Tile the more the nearer it is:

```text
Spacing = Round down to hundredths(Σ over each of the others of (spacing_penalty × max(0, 1 − (distance − 1) / spacing_distance)))
```

The distance is the [distance](tactical-combat.md#tiles-and-edges) from the Candidate Tile to the Tile on which that Combatant stands, or to the Tile that its Go to names when that is less, and it counts as 1 where it is 0.

E.g., with a `spacing_penalty` of 0.3 and a `spacing_distance` of 4, one of the others on a Tile beside the Candidate Tile takes 0.3 from it, a second one 3 Tiles away takes 0.3 × (1 − 2 / 4) = 0.15, and a third one 5 Tiles away takes nothing, so its Spacing is 0.45.

## Shelter

A Combatant that shoots from the open is shot more easily than it shoots, and what Exposure tells of cover is small at a long distance, where every shot is unlikely. So cover counts by itself, and a Combatant goes to stand next to cover before it stands and shoots. The Shelter of a Candidate Tile is the share of the opponents that count for a [Sheltered Tile](#sheltered-tiles), i.e. those that would see it and the nearest where that one is near, against whom the Tile shelters it:

```text
Shelter = Round down to hundredths(shelter_bonus × opponents it is sheltered against / opponents that count)
```

It is 0 where no opponent counts, and where the [Field of fire](#field-of-fire) of the Tile is below `shelter_field_of_fire`, since there too cover that hides everything serves nobody. So a Sheltered Tile has a Shelter of `shelter_bonus`. E.g., with a `shelter_bonus` of 0.5, a Tile that three opponents would see and that shelters the Combatant against two of them has a Shelter of 0.5 × 2 / 3 = 0.33. E.g., the Tile at the foot of a long Wall, on the side away from the opponents, shelters the Combatant against every one of them but has a Field of fire of 0, so it has a Shelter of 0 and holds no Combatant there.

## Field of fire

A Combatant must see the ground over which the other side would come, or it neither shoots first nor stands ready, and before the fight is joined Offence is 0 on every Tile and tells nothing of it. The Approach Tiles of a Tile, for a Combatant, are the Tiles at a distance of at most `approach_distance` from it that lie nearer than it to the opponent nearest to it, whose column and row, each counted from 0 at the north-west corner of the Combat map, are both even, so that a Tile has few of them to look at. The Field of fire of the Tile is the share of them that the Tile would have in sight, or that the Tile toward which a [Lean past a corner](#body-on-a-tile) of the Tile goes would have in sight:

```text
Field of fire = Round down to hundredths(Approach Tiles in sight / Approach Tiles)
```

It is 0 where the Tile has no Approach Tile. E.g., the Tile at the foot of a long Wall, on the side away from the nearest opponent, sees none of its Approach Tiles beyond the Wall and has a Field of fire of 0, while a Tile behind a window of a building that faces that opponent and sees 18 of its 20 Approach Tiles has a Field of fire of 0.90.

# Tactical order of a decision

A decision first settles where the Combatant should be, and then what it does there. The Combatant keeps its present Tile, i.e. the Tile that its Go to names, or the Tile it stands on when it has no Go to, unless that Tile is no Candidate Tile or the greatest Tile score among its Candidate Tiles exceeds the Tile score of that Tile by at least `commitment_margin`. Then it takes a Candidate Tile with the greatest Tile score. The margin keeps a Combatant from going back and forth between two Tiles that are nearly as good.

- **Another Tile than it stands on:** the decision gives a Go to that Tile, with the [Step type](#step-type-of-a-go-to) that suits it, unless a Use explosive comes first: where the greatest Blast value that the Combatant has from the Tile it stands on, as weighed below, is above 0 and greater than every shot value it has there, the decision gives that Use explosive, and the next decision falls due once the Use explosive ends, so that the Combatant throws and then goes.
- **The Tile it stands on, with another body:** where the Combatant is not Ducking, the Offence of the Tile is above 0, and the Combatant is not Kneeling as the [body of the Tile](#body-on-a-tile) is, or has not its Lean, the decision gives a [Face](tactical-combat.md#play) that names that body, with the [Facing](tactical-combat.md#position-and-sight) nearest to the direction from its Tile to the Tile of the opponent against which its Damage rate, as the Offence counts it, is greatest. A Combatant that has an [Open shot](#firing-positions) and a shot value above 0 as it stands shoots first instead.
- **The Tile it stands on, with a target:** otherwise a target is an opponent to which the Combatant has a Line of fire. Among every target and every Shot type that its Weapon handling offers, the decision gives the [Shoot](tactical-combat.md#play) with the greatest shot value, where that is above 0 and no [Blast](tactical-combat.md#blasts) value is greater:

  ```text
  shot value = Σ over each Fire of ((hit chance × certainty − friendly_fire_weight × own side chance) / 1000 × effective weapon damage + suppression_value × Suppression it brings) × 10 / time
  ```

  The time is that of the [Damage rate](#damage-rate) of the Shot type. The hit chance is the Hit chance of the Fire, were its Aim to start in this Tick at a target that makes no Step, with every Combatant as it is: the weapon settled as it is, the Unsteadiness the Combatant has, and the bodies of the other Combatants in the way. The own side chance is the [Probability](../foundation/numbers.md#glossary) that the shot hits one of the others of its side, in thousandths as a Hit chance is, so that a Combatant shoots past the others of its side only where the target is worth it. The certainty is 1 for a target that is Spotted and `unspotted_weight` for any other. The Suppression it brings is what makes fire worth its while where it hardly hits, so that a side keeps down the opponents it cannot shoot: what a shot that passes at half the `suppression_radius` from a Combatant with a `composure` of 100 [adds](tactical-strain.md#suppression), times the Probability that the shot passes within `suppression_radius` of its [Aim point](tactical-combat.md#shots), along the ground, were nothing in its way. The shot value of a target that the Shoot of one of the others of its side names counts `focus_bonus` percent more, so that a side brings its opponents down one at a time.

- **The Tile it stands on, with an opponent beside it:** where a Strike reaches an opponent, the decision gives the Strike with the greatest Strike value, where that is greater than every shot value and no Blast value is greater, or where the Combatant is Ducking, so that it could not aim:

  ```text
  Strike value = Strike chance × (blow_damage + stun_weight × blow_stun) × 10 / blow_time
  ```

- **The Tile it stands on, with an [Explosive](tactical-combat.md#blasts):** a Combatant that carries an Explosive also weighs sending it, as one more way to deal damage, in the measure of a shot value. While its side holds an [Explosive token](#explosive-tokens), it weighs each Explosive it carries whose `delivery` is not `set`, at the Tile of each opponent and at each Tile beside it, for which the rules would let the Release start once the Combatant has turned toward that Tile and lowered its weapon, so that an Explosive lands beside an opponent whose own Tile it cannot reach, e.g. behind the Half-wall it kneels at. The decision gives the [Use explosive](tactical-combat.md#play) with the greatest Blast value, where that is above 0 and greater than every shot value:

  ```text
  Blast value = Σ over each opponent of certainty × (damage outcome + stun_weight × Stun + burns + cover) × 10 / time
  burns       = expected_burns × burn_damage for an opponent on a Tile that the Blast would set burning, and 0 for any other
  cover       = cover_value for an opponent whose Tile shelters it against the Combatant and would shelter it no more once the Blast breaks what it breaks, and 0 for any other
  time        = lower + release_time + raise
  ```

  The damage outcomes and the [Stun](tactical-strain.md#the-body) are those of the Blast, were the Release to take effect in this Tick and the Explosive to burst in it on the Tile it is thrown at, with every Combatant as it stands. The certainty is that of a shot value. The burns are what its flames add: an opponent that they catch gets out of them, and takes a few burns on its way. The cover is what the Blast opens: an opponent whose cover it brings down can be shot at once it has burst, and which Tile shelters whom follows [Sheltered Tiles](#sheltered-tiles). The `lower` and the `raise` are those of the Weapon handling of the Combatant, so the time is only what the Use explosive takes from its shooting: the Combatant shoots again while the Explosive flies and its fuse burns, so those count for nothing. Two things keep a side from wasting Explosives and from harming itself. An opponent counts for nothing while the middle of its body lies within the `blast_radius` of an Explosive under way that its other side sent, from its [Blast point](tactical-combat.md#blasts), or of the Explosive of a Use explosive that one of the others of its side has, from the middle of the Tile that Use explosive names. And a Use explosive whose Blast would harm or stun the Combatant or one of the others of its side, or set burning a Tile on which one of them stands, is not weighed, and neither is a throw where the Tile it names would have in sight the Tile of one of them that lies at most the `blast_radius` and the reach of the [Throw scatter](tactical-combat.md#blasts) away from it.

- **The Tile it stands on, without a target:** where no shot value and no Blast value is above 0, the decision gives a Face that names Kneeling, the Facing nearest to the direction from its Tile to the Tile of the opponent at the least distance, and the Lean with which it looks round a corner: the Lean toward the Tile to which the first Step of the [way](#pull) from its Tile to the Tile of that opponent goes, where the Tile has that [Lean past a corner](#body-on-a-tile), and none otherwise. While the side searches, a Fire team looks every way: of its Combatants Able to fight, in the order of the side, the first looks toward the Search Tile, the second 45° to the right of that, the third 45° to the left, the fourth behind, the fifth and the sixth 90° to the right and to the left, the seventh and the eighth 135°, and the ninth as the first. Only one that looks toward the Search Tile takes a Lean. A Combatant that is so already, with a raised weapon, is given no Tactical order, and waits.

A decision that gives the Tactical order the Combatant already has, i.e. a Go to that names the same Tile, a Shoot at the same target by the same Shot type, a Strike at the same target, a Face that names the same, or a Use explosive with the same Explosive at the same Tile, changes nothing, so the Combatant goes on with the Tactical action it is making.

## Step type of a Go to

How a Combatant goes says how much it expects on the way: it creeps a Tile or two with its weapon up while no opponent is in sight, runs where it is shot at or must get out, and otherwise jogs. The Go to of a decision names the first of these [Step types](tactical-combat.md#position-and-sight) whose condition holds:

1. **[Cautious step](tactical-combat.md#position-and-sight):** the Path to the Tile has at most `cautious_reach` Steps, the Task of the Combatant is not Falling back, and no opponent stands on a Tile that its Tile [would have](tactical-combat.md#line-of-sight) in sight. So a Combatant that only shifts to the next cover keeps its weapon raised and steady, and one that is shot at does not creep to it.
2. **[Sprint step](tactical-combat.md#position-and-sight):** its side has a Contact and its Task is Bounding, Flanking, or Falling back, or the Exposure of the Tile to which some Step of the Path goes is above 0. So a Bound and a way round are a rush, nobody jogs where it is shot at, and a side that searches neither tires nor is heard from afar.
3. **Standard step:** every other Go to.

E.g., with a `cautious_reach` of 2, an Overwatching Combatant with no opponent in sight that goes to a Sheltered Tile 2 Steps away makes Cautious steps, one that an opponent would shoot at on the way there makes Sprint steps, a Bounding Combatant whose move of the Bound is 7 Steps long makes Sprint steps, and an Advancing Combatant far from every opponent makes Standard steps.

# Retreat of the Agents' side

Agents that are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat). While the Tactical AI of the Agents' side is on, it starts the [retreat of the Agents' side](tactical-combat.md#end-of-a-tactical-combat), as a Start retreat input does, after the first Tick after which the [Retreated check](combat.md#combat-end-checks) of a Combat holds for the [Combat rating](combat.md#combatant-condition-in-a-combat) of the Agents' side as it then stands and that of the opponents it knows of, with the Combat rating that the Agents' side had at Begin as its starting Combat rating. In these Combat ratings the [effective skill](agents-spec.md#combatant-attributes) of a Combatant is Round down(its `shooting_accuracy` × its current health / its `health`), and its [effective max health](agents-spec.md#combatant-attributes) is its `health`. After a Cancel retreat input the Tactical AI starts no retreat for the rest of the Tactical combat.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. It serves the [Calculation parameter](../foundation/game-data-records.md#gdr-purpose-calculation-parameter) purpose. Each property that is a time is a whole number of [Ticks](tactical-combat.md#play), and each other property has at most two digits after the decimal point.

| Property | Meaning | Read by |
| --- | --- | --- |
| `reaction_delay` | The time from something happening to the decision or the Reaction it brings, for a Combatant with `reflexes` of 100, at least 1. | [Decisions](#decisions) |
| `unseen_reaction_delay` | That time when the opponent that brought it stands on a Tile that does not lie in front of the Combatant, at least `reaction_delay`. | [Decisions](#decisions) |
| `rethink_time` | The longest time from one decision of a Combatant to the next, and the time for which a Combatant is not sent back to the Tile it left, at least 1. | [Decisions](#decisions), [Candidate Tiles](#candidate-tiles) |
| `decision_interval` | The least time from one decision of a side to its next, at least 1. | [Decisions](#decisions) |
| `reach_time` | The longest time of a Path to a Candidate Tile, at least 1. | [Candidate Tiles](#candidate-tiles) |
| `most_candidate_tiles` | How many Tiles the Rough score picks as Candidate Tiles, besides the Tile a Combatant stands on and the Tile its Go to names: a whole number of at least 1. | [Rough score](#rough-score) |
| `fire_team_size` | The most Combatants of a Fire team: a whole number of at least 1. | [Fire teams](#fire-teams) |
| `team_radius` | The greatest distance, in Tiles, from the Tile of its Team leader of a Tile that another Combatant of a Fire team weighs: a whole number of at least 0. | [Candidate Tiles](#candidate-tiles) |
| `hold_radius` | The greatest distance, in Tiles, of a Candidate Tile from where a Combatant came to have the Task Holding: a whole number of at least 0. | [Candidate Tiles](#candidate-tiles) |
| `bounding_overwatch_distance` | The distance, in Tiles, from an opponent at or within which a side starts Bounding overwatch, a Combatant has something to overwatch, and the nearest opponent counts for a Sheltered Tile: a whole number of at least 0. | [Bounding overwatch](#bounding-overwatch); [Stance and Task](#stance-and-task); [Sheltered Tiles](#sheltered-tiles) |
| `bound_reach` | The greatest way to a Candidate Tile of a Bounding Combatant that has not made its move of the Bound, from the Tile from which that move started, at least 1. | [Candidate Tiles](#candidate-tiles) |
| `bound_pause` | The least time from when one Bound of a side starts to when the next does, at least 1. | [Bounding overwatch](#bounding-overwatch) |
| `bound_detour` | How much greater than the way left from the Tile a Bounding Combatant stands on the way left from a Sheltered Tile of its move of the Bound may be, at least 0. | [Candidate Tiles](#candidate-tiles) |
| `bound_harm_share` | The harm of a way that a Combatant which has just made a Step bears for its move of the Bound, as a share of its current health, at least 0. | [Harm of a way](#harm-of-a-way) |
| `bound_patience` | The time without a Step after which it bears twice that harm, at least 1. | [Harm of a way](#harm-of-a-way) |
| `firing_position_offence` | The least Offence of a Firing position, and the least that a Combatant would deal where it deals enough, at least 0. | [Firing positions](#firing-positions) |
| `flank_angle` | The least angle, in degrees, at the flanked opponent between a Flank Tile and the Combatant that has it Under fire: a whole number from 0 to 180. | [Flanking](#flanking) |
| `flank_reach` | The greatest Concealed way to the Flank Tile of a Flanking Fire team, or the greatest way where the Fire team was Stalled, at least 1. | [Flanking](#flanking) |
| `stalled_time` | How long the first Combatant of a Stalled Fire team that can set off has stood on its Tile at least, at least 0. | [Flanking](#flanking) |
| `stalled_offence` | The most that a Combatant of a Stalled Fire team would deal to an opponent it has Under fire, at least 0. | [Flanking](#flanking) |
| `flank_time` | The longest time for which a Flank Tile stands, at least 1. | [Flanking](#flanking) |
| `flank_halt_distance` | The distance, in Tiles, from a Flanking Combatant at or within which an opponent other than the flanked opponent ends a way round, and at or within which a Combatant has an Open shot at an opponent that is Open to it, whichever way that one looks: a whole number of at least 0. | [Flanking](#flanking), [Firing positions](#firing-positions) |
| `flank_look_time` | How long after it looked for a way round for a Fire team the Tactician looks for one again, at least 1. | [Flanking](#flanking) |
| `least_explosive_tokens` | The fewest Explosive tokens a side holds at Begin: a whole number of at least 0. | [Explosive tokens](#explosive-tokens) |
| `combatants_per_explosive_token` | How many Combatants of a side give it one Explosive token at Begin, beyond the fewest: a whole number of at least 1. | [Explosive tokens](#explosive-tokens) |
| `explosive_token_time` | The time from the Release of an Explosive to when its Explosive token comes back, at least 0. | [Explosive tokens](#explosive-tokens) |
| `commitment_margin` | By how much the Tile score of another Candidate Tile must exceed that of the present Tile, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `fall_back_health_fraction` | The share of its `health` at or below which a Combatant whose Stance no Set Stance input gave is Falling back while another Combatant of its side is above that share, from 0 to 1. | [Stance and Task](#stance-and-task) |
| `caution` | The Caution of a Combatant at full health whose Task factor is 1, at least 0. | [Caution](#caution) |
| `wounded_caution` | How much greater Caution is at no health than at full health, as a share of it, at least 0. | [Caution](#caution) |
| `suppressed_caution` | How much greater Caution is at a Suppression of 100 than at none, as a share of it, at least 0. | [Caution](#caution) |
| `advance_caution` | The Task factor of Advancing, of Bounding, of Overwatching, and of Flanking, at least 0. | [Stance and Task](#stance-and-task) |
| `hold_position_caution` | The Task factor of Holding, at least 0. | [Stance and Task](#stance-and-task) |
| `fall_back_caution` | The Task factor of Falling back, at least 0. | [Stance and Task](#stance-and-task) |
| `travel_weight` | What each Time Unit of getting to a Candidate Tile takes from its Tile score, at least 0. | [Travel](#travel) |
| `route_exposure_weight` | What each Time Unit of a Path under an Exposure of 1 takes from it at a Caution of 1, at least 0. | [Travel](#travel) |
| `pull_weight` | What each Time Unit by which a Candidate Tile lies nearer adds to its Tile score, at least 0. | [Pull](#pull) |
| `seen_step_weight` | How much more the time of a Step of a Concealed way counts for each opponent whose Tile would have the Tile it goes to in sight, at least 0. | [Pull](#pull), [Flanking](#flanking) |
| `spacing_penalty` | What one of the others of its side beside a Candidate Tile takes from its Tile score, at least 0. | [Spacing](#spacing) |
| `spacing_distance` | The distance, in Tiles, beyond which one of the others of its side takes nothing from a Candidate Tile: a whole number of at least 1. | [Spacing](#spacing) |
| `shelter_bonus` | What a Sheltered Tile gains, at least 0. | [Shelter](#shelter) |
| `shelter_reach` | The longest time of a Path that a Combatant which keeps its Tile may take to cover, and one behind its own side to a Tile from which it can shoot, at least 1. | [Bounding overwatch](#bounding-overwatch), [Candidate Tiles](#candidate-tiles) |
| `shelter_field_of_fire` | The least Field of fire of a Sheltered Tile, of a Tile with a Shelter above 0, and of the Tile of a Combatant with something to overwatch, from 0 to 1. | [Sheltered Tiles](#sheltered-tiles); [Shelter](#shelter); [Stance and Task](#stance-and-task) |
| `approach_distance` | The greatest distance, in Tiles, of an Approach Tile from its Tile: a whole number of at least 1. | [Field of fire](#field-of-fire) |
| `field_of_fire_weight` | What a Field of fire of 1 adds to a Tile score, at least 0. | [Tile score](#tile-score) |
| `foresight_distance` | How many Tiles nearer an opponent counts a Damage rate a few Tiles on from: a whole number of at least 0. | [Offence and Exposure](#offence-and-exposure) |
| `foresight_weight` | How much a Damage rate a few Tiles on weighs against one from where the opponent stands, from 0 to 1. | [Offence and Exposure](#offence-and-exposure) |
| `ducking_threat` | How much the Damage rate of an opponent that is Ducking counts in an Exposure, from 0 to 1. | [Offence and Exposure](#offence-and-exposure) |
| `unspotted_weight` | How much hitting an opponent that is not Spotted counts, from 0 to 1. | [Offence and Exposure](#offence-and-exposure), [Tactical order of a decision](#tactical-order-of-a-decision) |
| `suppression_value` | What each point of Suppression that a shot brings counts for, as health, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `stun_weight` | What each point of Stun that a Blast or a [Blow](tactical-combat.md#shots) brings counts for, as health, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `focus_bonus` | The percent by which a target counts for more when one of the others of its side has a Shoot at it: a whole number of at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `friendly_fire_weight` | How much the chance that a shot hits one of the others of its side weighs against its Hit chance, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision), [Held Fire](#held-fire) |
| `cautious_reach` | The most Steps of a Path that a Combatant makes as Cautious steps: a whole number of at least 0. | [Step type of a Go to](#step-type-of-a-go-to) |
| `body_offence_share` | The share of the greatest Offence among the bodies of a Tile that a body earlier in their order must reach to be taken, from 0 to 1. | [Body on a Tile](#body-on-a-tile) |
| `cover_value` | What a Blast value counts for an opponent whose cover the Blast would bring down, as health, at least 0. | [Tactical order of a decision](#tactical-order-of-a-decision) |
| `expected_burns` | How many burns a Blast value counts for an opponent that the flames of the Blast would catch: a whole number from 0 to 20. | [Tactical order of a decision](#tactical-order-of-a-decision) |

# Tactical AI in the Session API

The Tactical AI needs no operation of its own to act: it decides as the Ticks of `advanceTacticalCombat` pass. These operations of `session.combatSimulator` let whoever plays a Tactical combat steer it and see why it decides as it does:

- **`applyTacticalInput(state, input)`** also takes the Set Stance input and the Set Tactical AI input.
- **`getTacticalAiParameters()`** returns the TacticalAiParameters of the Game build with all its properties, as a Tactical combat holds them.
- **`getTileScores(state, combatant, whole)`** returns, for a Combatant Able to fight in the fight, its Caution, whether it stands in a Firing position, has not made its move of the Bound, keeps its Tile until the Bound ends, or none of these, each of its Candidate Tiles with its Tile score, Offence, Exposure, Travel, Pull, Spacing, and Shelter, and whether it is a Sheltered Tile for the Combatant, the Tile to which its way left leads, as Pull says, where it has one, and the Tile that a decision made on that state would have the Combatant keep or take. It also returns, apart from the Candidate Tiles, every other Tile to which a Path of at most `reach_time` leads, or, when `whole` is given, every other Tile to which a Path of the Combatant leads at all, with the Tile score and the terms it would have as a Candidate Tile, so that what the Combatant would find on the Tiles it does not weigh is read too. No decision weighs these.
- **`getExposures(state)`** returns, for each Combatant Able to fight in the fight, its Exposure on the Tile it stands on, with the body it has.
- **`getTacticians(state)`** returns, for each side in the fight, what its Tactician reads: its Fire teams, each with its half, its Team leader, its Combatants, and the opponents it has Under fire; the Tile to which the way left of its Advancing, Bounding, and Overwatching Combatants leads; its Search Tile while it searches; the least distance from one of its Combatants Able to fight to an opponent, or that it has no Contact; and each of its Bounding Combatants for which the Tactical AI decides that has not made its move of the Bound or has not its weapon raised, so that what a Bound waits for is read.

A Tactical AI that decides by other numbers is tried before they become content, and why it decided is read after it acted. The setup of `startTacticalCombat` may hold TacticalAiParameters as a value with all its properties, which stand for that Tactical combat in place of those of the Game build, and may ask for a Decision trace, which the state then holds, in the order of what it records:

- **Decision:** each decision, with its time, its Combatant, Task, and Caution, and why it fell due: what set the time at which it fell due, i.e. the fight began, the Tactical AI of its side was turned on, Bounding overwatch said so, an Order input took its Tactical order, its Use explosive ended or failed, it ceased to be Ducking, Unnerved, or Unconscious, its Go to failed, its Go to ended, an opponent came into sight, it was the target of a Fire, its Tile came to be a Burning Tile, its Task changed, it came to have another Flank Tile, an opponent was Open to it on its way round, or a Reaction left it without a shot at a Masked opponent, or else that `rethink_time` passed. It also holds how many Candidate Tiles the decision weighed, its present Tile with its Tile score, or none where that was no Candidate Tile, the Tile it settled on and why: it kept its present Tile, which the greatest Tile score exceeded by less than `commitment_margin`, it took one that exceeded it by at least that, or it took the best since its present Tile was no Candidate Tile. Last come the five Candidate Tiles of the greatest Tile scores, each with its Tile score, every term of it, and its body, and the Tactical order the decision gave.
- **Tactician:** each time the Tactician of a side draws a Pathfinder, divides the side into Fire teams anew, starts Bounding overwatch, or starts a Bound with one half of its Fire teams; each end of a Bound; each Flank Tile it picks, with its Flanking Fire team, or that it is for the Stance Flank, and the flanked opponent; each time it finds none for a Fire team that has no opponent Under fire or is Stalled, while another has one; and each end of a way round, with what ended it.

# TODOs

- TODO (later): A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
- TODO (later): A Stance that engages from long range.
- TODO (later): A Stance with which a Combatant waits unseen and holds its fire until an opponent is near.
- TODO (later): How well a Combatant decides, as a value of the Combatant.
- TODO (later): A measure of how strong a side is that counts every [Attribute](attributes.md#glossary), in place of the Combat rating by which the Agents' side retreats, e.g. so that a side made for hand to hand is not taken for a weak one.
- TODO (later): A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant that goes round an opponent to strike it from behind.
- TODO (later): The least Hit chance at which a decision gives the Shoot. A decision gives it at any Hit chance, e.g. at one under 1%.
- TODO (later): A Combatant that gets away from an Explosive under way, one that breaks a Piece to open a way or a Line of fire, and one that sets an Explosive.
- TODO (later): A Use explosive weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side that has moved since.
