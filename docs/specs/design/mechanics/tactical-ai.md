# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What the Tactical AI pursues and weighs when it decides for the Combatants of a Tactical combat, its two versions, how the work is divided between the Tactician of a side and each Combatant, what it may know, where it is strong and weak, the terms for all of these, and what the TacticalAiParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Tactical combat](tactical-combat.md#combat-map) every Combatant acts at the same time, so nobody can tell each of them what to do. The Tactical AI does, for both sides and by the same rules. Whoever plays the Tactical combat steers by the Stance of a Combatant, and overrides the Tactical AI where they give a Tactical order.

Combatants that each decide alone do not fight as one, so each side has a Tactician. With Plans, the usual one of two Tactical AI versions, the Tactician does the thinking: it finds the places worth having and the ways there that the opponents do not watch, plays several Plans ahead before anybody moves, and gives each Combatant its Job in the best one. With Tile scores, the earlier version, one number says for each Combatant what a Tile is worth to it, and the Tactician settles only who goes forward while the others stay and shoot.

The Tactical AI chooses only among what [Tactical Combat](tactical-combat.md) lets a Combatant do, and decides only by what its side knows of the other. It takes time to react, so it can be surprised.

# Glossary

## Deciding

Who decides for a [Combatant](domain-model.md#combat), and what steers the decision.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical AI | What gives the Combatants of a [Tactical combat](tactical-combat.md#combat-map) their [Tactical orders](tactical-combat.md#play) where no [Tactical input](tactical-combat.md#play) does. | Bot; computer player; enemy AI |
| Tactical AI version | One of the two ways in which the Tactical AI of a side decides: Plans, in which the Tactician gives each Combatant its Job, or Tile scores, in which each Combatant picks its own [Tile](tactical-combat.md#combat-map). | AI mode; AI type |
| Stance | What one Combatant is commanded to do: Advance, Flank, Hold position, or Fall back. | Posture; behaviour; aggression |
| Advance | The Stance that sends a Combatant toward the Combatants of the other side. | Push forward; attack, naming a Stance |
| Flank | The Stance that sends a Combatant round the side of the opponents, to where their cover does not shelter them. | Outflank; envelop |
| Hold position | The Stance that keeps a Combatant near the [Tile](tactical-combat.md#combat-map) on which it took the Stance, or near one that it names. | Defend; stay |
| Fall back | The Stance that sends a Combatant toward the [Starting area](tactical-combat.md#combat-map) of its side, or back to a Tile that it names. | Withdraw; retreat, naming a Stance |
| Task | What a Combatant does right now to carry out its Stance: Advancing, Bounding, Overwatching, Flanking, Holding, or Falling back. | Role, naming a Task; activity, naming a Task |
| Advancing | The Task of a Combatant with the Stance Advance that goes toward the other side and is neither Bounding nor Flanking. | Moving, naming a Task |
| Bounding | The Task of a Combatant with the Stance Advance that makes a move in the Bound: one whose Fire team is among those that make the Bound, or one with nothing to overwatch. | Rushing; leapfrogging, naming a Task |
| Overwatching | The Task of a Combatant with the Stance Advance that keeps its Tile, with its weapon raised, while others of its side go on. | Covering, naming a Task; supporting |
| Flanking | The Task of a Combatant that goes round the side of an opponent. | Outflanking; enveloping, naming a Task |
| Holding | The Task of a Combatant that stays near one Tile, by its Stance or because its whole Fire team stays. | Defending; staying |
| Falling back | The Task of a Combatant that goes back, toward the Starting area of its side or to a Tile that its Stance names. | Withdrawing; retreating, naming a Task |
| Firing position | The Tile on which a Combatant that goes forward stands, while it would deal so much from there that it [keeps the Tile](#firing-positions) and shoots rather than go on. | Firing Tile; fighting position |
| Open to | Of an opponent: that a Combatant would [deal enough](#firing-positions) to it from the Tile on which it stands, and that the Tile of the opponent does not shelter it against that Combatant. | Exposed to, of an opponent; vulnerable |
| Open shot | What a Combatant has at an opponent that is Open to it and that looks away from it or is near, so that it [shoots at once](#firing-positions), as it stands. | Clear shot; clean shot |
| Candidate Tile | A Tile that a Combatant weighs standing on when the Tactical AI decides for it. | Option, naming a Tile |
| Reaction | What the Tactical AI gives a Combatant between its decisions, by few and quick checks: a [Shoot](tactical-combat.md#play) at, a [Use explosive](tactical-combat.md#play) at, or a [Face](tactical-combat.md#play) toward the nearest opponent. | Reflex, naming a Reaction; instinct |
| Held Fire | A [Fire](tactical-combat.md#shots) that a Combatant does not make, since its shot would endanger one of the others of its side for too little. | Checked fire; withheld shot |
| Decision trace | The record that a Tactical combat keeps, where whoever starts it asks for one, of each decision and of each thing its Tacticians settle, each with why, so that the Tactical AI is read after it acted. No rule reads it. | AI log; debug log |

## Tactician

What makes the Combatants of one side fight together.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactician | What settles, for one side of a Tactical combat, how its Combatants fight together: who goes on and who stays and shoots meanwhile, by which way, and how many [Explosives](tactical-combat.md#blasts) the Tactical AI may send. | Commander, naming the Tactician; squad leader |
| Fire team | One of the small groups into which a Tactician divides the Combatants of its side. | Element; squad, naming a Fire team |
| Team leader | The first Combatant of a Fire team, in the order of its side, that is [Able to fight](combat.md#combatant-condition-in-a-combat): the others of the Fire team stand near the Tile it takes. | Team lead; point, naming a Team leader |
| Bounding overwatch | The way a side goes forward once it is near the other side: one half of its Fire teams makes a Bound while the other half is Overwatching, and the two halves swap after every Bound. | Leapfrogging, naming Bounding overwatch; fire and movement |
| Bound | One turn of one half of the Fire teams of a side in Bounding overwatch, in which each of its Bounding Combatants makes one move to a Tile, in cover where it can, and raises its weapon there. | Leap; rush, naming a Bound |
| Under fire | Of an opponent: that a Combatant of a Fire team that goes forward would see it in range, or would deal enough to it from further off, from the Tile on which it stands. Such a Fire team has that opponent Under fire. | Pinned; pinned down |
| Stalled | Of a Fire team: that it has opponents Under fire whose cover leaves it so little to hit that it gets nowhere where it stands. | Stuck; held up |
| Flanking Fire team | A Fire team that the Tactician sends round the side of an opponent which another Fire team has Under fire. | Flank team; manoeuvre element |
| Flank Tile | A Tile that Flanking Combatants go toward: one from which they would see an opponent in range whose cover does not shelter it against them, off to the side of where those that have it Under fire stand. | Flank point; Flank position |
| Explosive token | One of the few that a side holds, each of which lets the Tactical AI give one Tactical order that sends an Explosive; one that is spent comes back a while later. | Explosive charge, naming an Explosive token |
| Pathfinder | The Combatant of a side by whose way forward every Advancing, Bounding, and Overwatching Combatant of that side is drawn. | Lead, naming the Pathfinder; leader, naming the Pathfinder; point man |
| Search Tile | The Tile toward which a side searches while it knows of no opponent: the nearest one to where an opponent was last known, or may have come from, that the side has not yet had in sight. | Waypoint; patrol point |
| Sheltered Tile | A Tile on which a Combatant has cover against every opponent that would see it there, and against the nearest one where that one is near, and from which it sees enough of the ground the opponents would come over. | Safe Tile; covered Tile |

## Plan

What the Tactician of a side with Plans settles before its Combatants move, and what it reads the ground by.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Plan | What a Tactician has the Combatants of one Fire team do together: a Job for each of them, and a Timing. | Strategy; tactic, naming a Plan |
| Plan kind | What a Plan is about: Search, Move up, Hold, Attack, Flank, or Fall back. | Plan type |
| Goal Tile | The Tile toward which a Fire team goes while it has nobody to fight, away from those of the other Fire teams. | Objective, naming a Goal Tile; destination, naming a Goal Tile |
| Job | What a Plan has one Combatant do: which Tile to take and by which way, how to hold itself there, and where on the way to wait for the others. | Assignment; role, naming a Job |
| Timing | When those Combatants of a Plan that wait for one another go on: Alone, Together, or Covered. | Synchronization |
| Forecast | What a Tactician expects a Plan to come to, found by playing it ahead in a fight far rougher than the real one. | Prediction; simulation, naming a Forecast |
| Watched ground | The Tiles on which an opponent that a side knows of could shoot at a Combatant, each with the harm that the Combatant would take there. | Danger zone; kill zone |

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
| Masked | Of an opponent, for a Combatant on a Tile: that one of the others of its side stands in the way of a shot at it, too high for the shot to pass over. | Blocked, naming an opponent; obstructed, naming an opponent |
| Offence | What a Combatant would deal from a Tile: its greatest Damage rate there, against an opponent that is not Masked. | Attack value |
| Exposure | What a Combatant would take on a Tile: the Damage rates against it there. | Danger, naming Exposure; threat |
| Caution | How much Exposure weighs against Offence for one Combatant. | Fear; aggression, naming Caution |
| Risk | What the Exposure of a Candidate Tile takes from its Tile score, weighed by the Caution of the Combatant. | Weighted Exposure; felt Exposure |
| Travel | What getting to a Candidate Tile takes from its Tile score. | Path cost |
| Pull | What a Candidate Tile gains for lying nearer to what the Task of the Combatant draws it toward. | Attraction |
| Concealed way | The way between two Tiles in which each [Step](tactical-combat.md#position-and-sight) counts for more the more opponents would have the Tile it goes to in sight, so that a side goes forward, round, and back where the opponents see it least. | Covered route; safe path |
| Spacing | What a Tile loses, where it is weighed for a Combatant, for each of the others of its side near it. | Crowding |
| Shelter | What a Candidate Tile gains for the cover it has against the opponents. | Cover bonus |
| Approach Tile | A Tile over which an opponent could come at a Combatant on a given Tile: one near that Tile and nearer than it to the nearest opponent. | Front, naming an Approach Tile |
| Field of fire | The share of the Approach Tiles of a Tile that a Combatant on it would see. | Sector; view, naming a Field of fire |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI of its own, which is on when the fight begins and can be turned off and on again. While it is on, it decides for each Combatant of its side that is [Able to fight](combat.md#combatant-condition-in-a-combat), is not [Unnerved](tactical-combat.md#state-of-a-combatant), and has no Tactical order given by hand. Whoever plays may also set the Stance of one Combatant or of a whole side, and so command it without giving each order.

The Tactical AI of a side knows what the side knows, and nothing that a side does not know changes what its Combatants do. It reckons with each opponent as the [Contact](tactical-combat.md#position-and-sight) that its side has of it shows it: where that opponent was last seen or heard, which way it then faced, and how badly hurt it was. An opponent that nobody has noticed or heard counts for nothing, however near it is.

# Tactical AI versions

How a side is best led is still being tried, so the Tactical AI has two versions, and each side has one of them for the whole fight. Both know the same, answer to the same Stances, and give the same Tactical orders. They differ in who does the thinking:

| Tactical AI version | Who does the thinking |
| --- | --- |
| Plans | The Tactician, for a whole Fire team at once: it [plays Plans ahead](#plans) and gives each Combatant its Job in the best one. |
| Tile scores | Each Combatant for itself, by the [Tile score](#tile-score-1) of the Tiles around it, within what its [Tactician has settled](#tactician-with-tile-scores). |

A side has Plans unless whoever starts the Tactical combat asks for Tile scores. Tile scores is the earlier version, and it is kept so that the two are compared, also as opponents of each other. A Tactical combat in which neither side has Plans goes by the [Earlier rules](tactical-combat.md#earlier-rules).

# Stance and Task

A Stance is the command a Combatant has, and its Task is what it does right now to carry that command out. The two differ, e.g. a Combatant with Advance is Overwatching while others of its side go on. Each Combatant has exactly one Stance and one Task at any moment of the fight.

Every Combatant has Advance unless its Stance was set, and every [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat). Its Task follows from its Stance and from what the Tactician of its side has settled:

| Task | With Plans, the Combatant that has it | With Tile scores, the Combatant that has it | With Tile scores, where it goes |
| --- | --- | --- | --- |
| Advancing | One with Advance on its way to the Tile of its Job. | One with Advance, before its side comes near the other. | Toward where it would see an opponent in range. |
| Bounding | Nobody. | One with Advance whose Fire team makes the Bound, or that has nothing to overwatch. | Toward where it would see an opponent in range. |
| Overwatching | One with Advance on the Tile of its Job. | One with Advance, while the other half makes its Bound. | Nowhere: it keeps its Tile, or goes to cover close by. |
| Flanking | One on its way round an opponent, by its Job or by the Stance Flank. | One with Flank, or one with Advance in a Flanking Fire team. | Toward its Flank Tile. |
| Holding | One with Hold position, or one on its Tile while its whole Fire team stays. | One with Hold position. | Nowhere: it stays near where it came to have the Task. |
| Falling back | One with Fall back. | One with Fall back, or a badly wounded one. | Toward the Starting area of its side. |

With Tile scores a badly wounded Combatant draws back by itself while others of its side are fit to fight on. The last Combatants of a side fight on however wounded they are, so that a fight in which everyone left is wounded does not stand still with each side back in its Starting area. A Stance that was set keeps a wounded Combatant in the fight. With Plans nothing sends a wounded Combatant back: it falls sooner, so the Forecast already counts for keeping it out of the fire.

## Stances that say where

Whoever plays says what they want done and leaves how to the Tactical AI, e.g. that these go round by the left, that those hold that house, or that one falls back behind the wall. So with Plans a Stance may say where, and may be given to several Combatants at once: Advance, Hold position, and Fall back may name a Tile, and Flank the left or the right, as seen from where the Combatant stands when it is told.

The Tactician then makes the Plan of the whole Fire team around it. A Combatant that was told where to be goes there out of the sight of the opponents where it can, takes the best cover it finds there, and shoots from it, and the others help it. What it was told counts for more than its life, but one that is [Ducking](tactical-combat.md#state-of-a-combatant) on its way first saves itself.

Advance to a Tile and Flank are errands, so each ends by itself: once the Combatant is there, or once its side knows of nobody to go round any more. Hold position and Fall back stand until they are changed.

# Tactician of a side

A side fights as one only when something settles who goes with whom, by which way, who goes round, and who stays and shoots meanwhile. The Tactician of a side settles these, and how many Explosives the Tactical AI may send.

## Fire teams

A few Combatants that keep together help each other and leave room for the rest, so the Tactician divides its side into Fire teams. With Plans, those who stand close together when the fight begins are one Fire team, and each Fire team has a Plan of its own. With Tile scores the Fire teams go [in turn](#bounding-overwatch).

## Search

A side that knows of no opponent must find one, and it looks first where one is likeliest to be: where its last Contact ended, or, while it has had none, where the other side started. Its Search Tile is the nearest Tile to that place that nobody of the side has looked at yet, so the search spreads from there over the [Combat map](tactical-combat.md#combat-map), and starts anew when it has found nobody anywhere.

With Plans one Fire team goes toward the Search Tile and each of the others toward a [Goal Tile](#goal-tiles) of its own, all in [two parts that help each other](#search-with-plans). With Tile scores the side goes toward it as if an opponent stood on it: together, from cover to cover, and one half at a time once it comes near. While it waits, the Combatants of a Fire team look every way between them.

## Explosive tokens

A side that sends all its Explosives at once has none left when they would count, so the Tactician spreads them over the fight by Explosive tokens, of which a large side holds more. A Tactical order given by hand neither needs nor spends one.

# Plans

Combatants that each go when it suits them come into view one by one, and are shot down one by one. So with Plans the Tactician thinks for a whole Fire team before anybody moves: which places are worth having, by which ways nobody sees it come, and who waits for whom. What it settles on is a Plan, and each Combatant carries out its Job in it until the Tactician settles on another.

| Plan kind | What the Fire team does |
| --- | --- |
| Search | It looks for an opponent, since its side knows of none or has long lost sight of it. |
| Move up | It goes nearer to the fight of its side, in which it has no part yet. |
| Hold | It stays, or goes out of sight, and shoots at whom it can. |
| Attack | Some of it go to where they have a shot. |
| Flank | Some of it go to where the cover of an opponent does not shelter it, while others shoot at it from its front. |
| Fall back | It leaves the fight with the rest of the Agents' side. |

## Places

A fight is won from a few places, e.g. behind the wall that looks down the road, or beside the [Doorway](tactical-combat.md#pieces). So the Tactician weighs for each Combatant only a few that it can reach and has a shot from, each on another side of the opponents, at another distance, or past a corner where it has a [Lean](tactical-combat.md#position-and-sight), and with them the nearest ones that no opponent sees and one further on toward the opponents, to which it gets from cover to cover for little harm. Of places alike in all else it takes the one that lies less open, since there may be an opponent that nobody has found. Spacing counts too: those who stand together are shot at together and all see the same, so a place is worth less the nearer others of the side are to it. Nobody waits right beside a closed [Door](tactical-combat.md#pieces): whoever opens it finds that one first, and while somebody stands behind it nobody can step through it at all.

An opponent that has gone out of sight may have stayed or may be coming. The Tactician reckons with both, and the less with the first the longer ago that was, so that waiting where one looks over its way is something a Plan can do.

## Goal Tiles

A side whose Fire teams all go the shortest way to the same place stands there in one heap: it sees little, leaves the rest of the [Combat map](tactical-combat.md#combat-map) empty, and shoots only at the cover that faces it. So each Fire team has a Goal Tile of its own while it has nobody to fight, and the Fire teams keep as far apart as the Combat map has room for, but near enough to help each other.

- **While its side searches,** its Goal Tile lies on ground that nobody of the side has looked at yet, so that the side comes on a broad front and looks at much of the Combat map at once. One Fire team goes to the Search Tile itself.
- **While others of its side fight,** its Goal Tile lies near the opponents, out of their sight where it can, and on a side of them where no other Fire team is. The Fire team moves up to it round the Watched ground rather than wait far behind, until an opponent comes into view. So a side that has room comes at its opponents from several sides, and their cover shelters them against few of it.

## Watched ground

Whoever is shot at on its way never gets to use its place. So a way counts for its time and for the harm that the opponents would do on it, and a Combatant goes along the foot of a wall and not across the yard before it, keeps out of the sight of a [Doorway](tactical-combat.md#pieces) until it stands beside it, and takes another way in where one is watched. It crosses Watched ground only where every way round is longer than the harm is worth.

## Forecast

What a place is worth depends on who else goes where: four who come into view together fare better than four who come one by one, and one who keeps an opponent Ducking lets the others pass. Nothing that is said of one Tile alone tells that. So the Tactician plays each Plan ahead, in a fight far rougher than the real one, without [Voxels](tactical-combat.md#combat-map) and without random outcomes, in which each Combatant goes its way, takes its place, and shoots at whom it harms most. A Plan is worth the opponents that fall in it, less those of its own that fall.

It starts from a few Plans that differ widely, e.g. everybody where they have a shot, everybody out of sight, or half of them round one side, with the present one among them, and changes one Combatant at a time for as long as that helps. So it finds a good Plan, e.g. an attack that pays only because all come at once, and not always the best.

A Fire team that does not fight grows bolder: what it may lose counts for less and less, so that two sides that watch the same ground do not wait for each other for good. While it searches it grows no bolder, since there is nobody yet that it waits for. The Agents came to fight: until the first Fire, [Blow](tactical-combat.md#shots), or [Release](tactical-combat.md#blasts) of the Tactical combat, each of their Fire teams is as bold as one that has long waited.

## Timing

Whoever goes first is shot at alone. So the Combatants of a Plan may wait, each on the last Tile of its way that nobody watches, until all who wait are ready. Then they go on by the Timing of the Plan:

| Timing | When they go on |
| --- | --- |
| Alone | Each at once, without waiting. |
| Together | So that all of them are in place and shoot at the same moment. |
| Covered | First those who only have to come up and shoot, and then the rest, while the opponents keep their heads down. |

Nobody waits for good: once they have waited for long, they go on without those that are still missing.

## Keeping to a Plan

A side that thinks anew at every chance runs to and fro and gets nowhere. So a Fire team keeps to its Plan while that goes as foreseen. The Tactician weighs others when something happens that the Plan did not count on, e.g. another opponent comes into view or one of its own is hit, and now and then besides, for one Fire team after another, and settles only on one that is clearly better. The longer nobody has fought, the less better it need be, since what keeps a Fire team from running to and fro must not keep it where it is for good.

Meanwhile a Combatant keeps to its Job, and does by itself only what cannot wait: from its place it shoots at whom it can, and on its way it stops for an opponent that comes into view close by rather than run past it. Where another of its side stands in its way, it goes round that one and back to its way, since any other may be watched. One that is Ducking on its way is in more trouble than the Plan foresaw, so its Fire team gets another at once, in which it saves itself.

## Search with Plans

Nobody knows who watches the ground round a Search Tile, so nobody goes on there alone. One half of a Fire team goes on from cover to cover, no further ahead than the others can help it, while those look out, each another way. Then, after a moment to listen, the others go on past them. Far from the Search Tile, where whoever may be there sees nobody yet, the whole Fire team goes on.

Nobody walks blindly into a room: before anybody goes through a Doorway, somebody leans past its edge and looks in. One that finds its way closed, e.g. by an opponent right behind a Door, gives way, so that the Door may open from the other side.

# Tactician with Tile scores

With Tile scores each Combatant picks its own Tile, so the Tactician gives no Tactical order: what it settles only changes the Tasks of the Combatants, which Tiles they weigh, and where they are drawn.

## Halves of a side

A Fire team is led by one of its Combatants: the Team leader weighs the ground for it, and the others weigh only Tiles near its choice. The Fire teams form two halves of like size, so every side has at least two.

Both halves must last. When nobody in one half goes forward any more, e.g. because all its Combatants fell or are Falling back, the Tactician divides the side into Fire teams anew, so that those who still go forward stand in both halves.

## Pathfinder

A side that takes one way stays together, so one Combatant finds the way forward for all that go forward. The Pathfinder is drawn at random from them.

## Bounding overwatch

Far from the other side nobody needs to stand ready, so a side first goes forward together, each Combatant Advancing by its own decisions. Once one of them is near an opponent, the side is in Bounding overwatch until the fight ends. One half of its Fire teams makes a Bound while the other half is Overwatching, and then the halves swap.

Each move of a Bound ends in cover where cover is in reach, and on open ground otherwise, so that open ground stops no side for good. It may lead a little out of the way to reach cover, but over two moves a Combatant always comes nearer, so that no side drifts along the opponents or away from them.

A Combatant whose Tile lets it watch nothing has nothing to overwatch, so it comes on toward the fight without waiting for its turn, and no Bound waits for it.

A Combatant that keeps its Tile during the Bound of the others still goes to better cover close by, so that nobody stays in the open beside cover.

## Firing positions

Whoever walks on while it has a good shot is shot at and answers nothing. So a Combatant that goes forward stops where it would deal enough, and shoots from there rather than make its move of the Bound. It goes on once its targets have fallen, or when those that are left are too far off or too well covered to be worth stopping for.

A Flanking Combatant goes past every opponent that still has its cover, since it goes round for a better shot than that. It stops only where an opponent is Open to it.

Whoever comes upon an opponent from behind, or close by, wins by shooting first, and loses by seeing to its own cover first. So a Combatant with an Open shot shoots as it stands, rather than kneel or go to cover before.

## Flanking

A side that only goes straight at the other side stops at the cover that faces it, and shoots at the little that this cover leaves to see. So the Fire team that has an opponent Under fire stays and shoots, and another goes round to where the cover of that opponent does not shelter it, out of the sight of the opponents where it can.

Each opponent is met by the Fire teams near it, so a large side goes round several opponents at once, each with a Fire team of its own. At least as many Fire teams stay and shoot as go round, and all others go on with their Bounds, so a side never stops fighting in order to flank.

Where every Fire team has met the opponents and none gets anywhere, a few stay and shoot all the same, and a few go round. A Fire team that hits well from where it stands does best to stay there, and one that hits little leaves little behind, so only a Stalled one leaves the opponents it has Under fire. It gives up no Bound for that, so it also runs across ground that they watch, while the others of its side shoot at them.

A Flanking Combatant that has got round stays there and shoots, while the rest of its Fire team goes on until an opponent is Open to each of them. A Fire team that runs into another opponent on its way round stops and shoots rather than pass that one by. When the flanked opponent falls or is lost from sight, the Fire team goes on, since others are seldom far from it. A long way round, or one that the opponents watch, is not taken in place of a Bound.

A Combatant with the Stance Flank goes round by itself, by however long a way, and waits for no Fire team to have an opponent Under fire.

## Sheltered Tiles

Cover counts against those who shoot now and against the direction from which the other side comes. So a Sheltered Tile has cover against every opponent that would see a Combatant there, and also against the nearest one that does not see it yet, since one is likeliest to appear from there. An opponent far off does not count in that way, since cover against it would only hold the Combatant back from the fight.

Two more things decide what cover is worth. Only a Piece beside the Tile shelters, because one further off stops no shot once the opponent has walked up to it. And cover that hides everything serves nobody, so a Tile at the foot of a long [Wall](tactical-combat.md#pieces), from which a Combatant would see none of the ground the opponents would come over, is no Sheltered Tile, while one behind a window is.

# Decisions

With Tile scores each Combatant decides for itself, which takes much work, so it does not think all the time. It decides when its last decision no longer holds, e.g. because it arrived, was shot at on its way, or has another Task, and otherwise now and then. The `reflexes` of a Combatant shorten the delay with which it answers what happens, and an opponent that comes from where the Combatant does not look is answered later.

A side thinks for one Combatant at a time, so that a fight never stalls on everyone deciding at once, and so that each decision reckons with those before it, e.g. no two Combatants of a side set off for the same Tile.

## Reactions

Between decisions a Combatant keeps to what the last one settled, i.e. where it stands and how it holds itself there, and answers what happens around it by few and quick checks. It strikes an opponent within its reach when that is worth more than a shot, shoots at the nearest opponent it can hit, sends an Explosive at one it sees and cannot shoot at, or at least turns toward the nearest one.

# Tile score

Where a Combatant should stand has many sides: what it could hit from there, what could hit it, how long it takes to get there, and where its Task sends it. With Tile scores they are put into one number, in health per [Time Unit](tactical-combat.md#play), so that they are weighed against each other:

| Term | Effect on the Tile score | What it stands for |
| --- | --- | --- |
| Offence | Raises it | What the Combatant would deal to the opponent it could hurt most from there. It is worth less against an opponent that is not [Spotted](tactical-combat.md#position-and-sight), since that one may be gone, and nothing against one that is Masked. |
| Risk | Lowers it | What the opponents together would deal to the Combatant there, weighed by its Caution. |
| Travel | Lowers it | The time it takes to get there, the more so when the way lies under the weapons of the other side. |
| Pull | Raises it | How much nearer the Tile lies to what the Task of the Combatant draws it toward. |
| Spacing | Lowers it | The others of its side near the Tile, since a side that crowds together blocks its own way and is shot at together. |
| Shelter | Raises it | The cover the Tile has, by the share of the opponents against whom it counts. At a long distance every shot is unlikely and Exposure tells little of cover, so cover counts by itself. |
| Field of fire | Raises it | How much the Combatant would see of the ground over which the other side would come. Before the fight is joined, Offence is 0 everywhere and tells nothing of that. |

## Offence and Exposure

Offence counts one opponent, the one that the Combatant could hurt most, since it shoots at one at a time, and Exposure counts all of them, since all may shoot at it. Exposure also looks a little ahead: it counts what an opponent would deal once it has come a few Tiles nearer, so that a Tile which an opponent would see by walking round the end of a Wall is not taken for safe. An opponent that sees others of the side to shoot at counts for less against each of them. One that is [Ducking](tactical-combat.md#state-of-a-combatant) counts for little, so the fire of one part of a side makes the ground safer for the rest.

## Caution

How much a Combatant minds what it would take is what makes it bold or careful. Its Caution is the greater the less health the Combatant has left and the more [Suppression](tactical-strain.md#the-nerve) presses on it, and it also depends on its Task.

## Pull

A Task draws a Combatant somewhere, and all that go forward are drawn the way their Pathfinder would go: toward where it would see an opponent in range, and no closer than that. The way is a Concealed way, so a side goes round open ground that the opponents see rather than straight across it, unless the way round is much longer.

## Candidate Tiles

A Combatant weighs the Tile it stands on against the few best of the Tiles it could soon reach, picked by the Rough score, since weighing every Tile against every opponent would be too much work. Its Task and its Fire team narrow them further.

Some Combatants go rather than weigh whether to, because the Tile score alone would too often hold them where they are, e.g. one that stands in flames, one that has no shot because the others of its side stand in front of it, or one that shoots from the open beside cover from which it could shoot as well.

No Combatant is sent straight back to the Tile it came from. Without this, two opponents that come to see each other would both step back and out again without end. For the same reason a Combatant changes its mind only for a Tile that is clearly better than the one it has.

## Harm of a way

Nobody crosses ground on which it would lose much for little, e.g. an open [Doorway](tactical-combat.md#pieces) that the opponents watch, while its side could first bring down those who watch it. So a Combatant makes a move of a Bound only where the harm it expects on the way is small for the health it has left. It accepts more the longer it has stood still, so that two sides that watch the same ground do not wait for each other for good.

## Damage rate

What a Combatant deals and what it takes are counted in one measure, the Damage rate, so that one is weighed against the other. It assumes a shooter that nothing disturbs and a target that stands still, so that a Tile is worth the same whichever way a Combatant happens to look or go.

## Estimated Hit chance

The [Hit chance](combat.md#combat-rounds-and-results) of a shot follows from everything in its way, which is far too much work for every Tile a decision weighs. So the Tile score reads an Estimated Hit chance, which counts only the cover beside the two Tiles, and only a shot about to be given is weighed by its true Hit chance. The two may disagree, e.g. where a Piece halfway between the two Combatants hides part of the target.

## Masked opponents

One of the others of its side that stands in the way of a shot stops it as a Piece does, but only for as long as it stays there. So a Masked opponent adds nothing to the Offence of a Tile, and a Combatant stands up to shoot over one that kneels in front of it, or goes aside to where nobody is in its way. Nobody shoots over one that stands. The others count where they stand and also where they are going, so that nobody goes to a Tile from which one of its side is about to take the shot.

# Tactical order of a decision

Where the Combatant should be is settled first, by its Job or by its decision, and then what it does there. With Tile scores one that should be elsewhere may send an Explosive before it goes, where that is worth more than any shot it has. One that stays weighs every way to do harm in one measure, the health it would take from the opponents over the time it needs:

- **A shot** is worth more at an opponent that another Combatant of its side shoots at, so that a side brings its opponents down one at a time, and less the likelier it hits somebody of its own side. The Suppression it brings counts too, so that a side keeps down the opponents it can hardly hit.
- **A [Strike](tactical-combat.md#play)** at an opponent within reach comes first where the Combatant is Ducking and so could not aim.
- **An [Explosive](tactical-combat.md#blasts)** is also worth the [Stun](tactical-strain.md#the-body) and the burns it brings, and the cover it breaks, since an opponent whose cover falls can be shot at at once. None is sent whose [Blast](tactical-combat.md#blasts) would harm one of its own side, or at an opponent that another Explosive of the side is already about to reach.

A Combatant with nobody to shoot at kneels with its weapon raised, and looks toward where the nearest opponent would come from, round a corner where there is one.

## Step type of a Go to

How a Combatant goes says how much it expects on the way. A side that searches does not run, so that it neither tires nor is heard from afar, and nor does a Fire team that moves up. With Plans everybody else runs, since each way is chosen to be short where it is watched. With Tile scores a Combatant creeps a Tile or two with its weapon raised while no opponent is in sight, runs in a Bound, on a way round, when it is Falling back, and wherever it would be shot at, and otherwise jogs.

## Held Fire

One of the others of its side may come into the line of a shot after it was settled on, e.g. between two Fires of a [Burst](tactical-combat.md#shots). So the shot is weighed once more as it is made, and where it would endanger its own side for too little, it is a Held Fire. A shot ordered by hand is made all the same.

# Retreat of the Agents' side

Agents that are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat): when their side has grown too weak, measured by [Combat rating](combat.md#combatant-condition-in-a-combat) against the opponents it knows of. Whoever plays may cancel that retreat, and the Tactical AI then starts none for the rest of the fight.

# Strengths and weaknesses

The Tactical AI is strong by fighting together and not by knowing more than the other side. With Plans a Fire team comes into view as one, keeps opponents down while others go round them, stays out of the sight of those it knows of, and waits where it looks over the way by which they would come. A side of several Fire teams spreads out and comes from several sides. With Tile scores a side needs several Fire teams for that: then some keep opponents down while others move, or go round cover that cannot be shot past.

It is weak against whoever stays unseen. It believes what its side last saw or heard, so an opponent that moved on is still looked for where it was, and one that comes from the side or from behind has more time before it is answered. No Combatant holds its fire until an opponent is near. And it weighs an Explosive by where everyone stands when it is sent, so one that is slow to burst may miss opponents that moved on, or harm its own side.

With Plans each Fire team thinks for itself, so two of them seldom strike at the same moment, one that has gone far round has little help when it meets many opponents, and no Plan counts on an Explosive. A Forecast is rough besides: a shot that it counts on may turn out to be hidden, e.g. by one of its own side. With Tile scores nobody thinks for the others: each goes where its own Tile looks best, whether or not the rest is ready.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. Each of them that is a time, or a way between two Tiles, is in [Ticks](tactical-combat.md#play). A Tactical combat may be started with other numbers in their place, so that they are tried before they become content, and with a Decision trace, so that why the Tactical AI decided as it did is read after it acted.

## Values of both versions

How fast a Combatant answers, and what it makes of a shot, a [Blow](tactical-combat.md#shots), or an Explosive, does not depend on who chose its Tile.

| Property | Meaning |
| --- | --- |
| `reaction_delay` | How long after something happens a Combatant with `reflexes` of 100 answers it by a decision or a Reaction. Raise it, and everyone is slower to answer. |
| `unseen_reaction_delay` | The same where the opponent that brought it does not stand [in front](tactical-combat.md#line-of-sight) of the Combatant, at least `reaction_delay`. Raise it, and coming from the side or from behind pays more. |
| `rethink_time` | The longest time from one decision of a Combatant to its next, and how long it is not sent back to the Tile it just left. Raise it, and Combatants change their minds less often. |
| `hold_radius` | How far, in Tiles, a Holding Combatant may go from the Tile that it holds, and how near the Tile that a Stance names counts as there. |
| `firing_position_offence` | The least Offence for which a Combatant that goes forward stops and shoots, the least that it must deal to an opponent for that one to be Open to it, and the least Offence that cover must offer for one in the open to go to it without weighing whether to. Raise it, and Combatants walk on past poorer shots. |
| `flank_halt_distance` | How near, in Tiles, an opponent other than the flanked one ends a way round when a Flanking Combatant would see it, and how near one that is Open to a Combatant must be for an Open shot where it does not look away. Raise it, and Flanking Fire teams are stopped more easily, and Combatants shoot more often before they see to their own cover. |
| `unspotted_weight` | How much hitting an opponent that is not Spotted counts, from 0 to 1. Raise it, and Combatants shoot more at where an opponent is only thought to be. |
| `suppression_value` | What each point of Suppression that a shot brings counts for, as health. Raise it, and Combatants shoot more at opponents they can hardly hit. |
| `stun_weight` | What each point of [Stun](tactical-strain.md#the-body) that a Blast or a [Blow](tactical-combat.md#shots) brings counts for, as health. |
| `focus_bonus` | The percent by which a target counts for more when another Combatant of the same side shoots at it. Raise it, and a side gathers its fire more on one opponent. |
| `friendly_fire_weight` | How much the chance that a shot hits somebody of the same side weighs against its Hit chance. Raise it, and Combatants shoot less often past each other, and more of their shots are Held Fires. |
| `cover_value` | What bringing down the cover of an opponent by a Blast counts for, as health. Raise it, and more Explosives are spent on opening cover. |
| `expected_burns` | How many burns an opponent that the flames of a Blast would catch is reckoned to take. Raise it, and Explosives that set the ground on fire are preferred. |
| `least_explosive_tokens` | The fewest Explosive tokens a side holds when the fight begins, however small it is. |
| `combatants_per_explosive_token` | For how many of its Combatants a side holds one Explosive token when the fight begins, where that gives more than `least_explosive_tokens`. Raise it, and a large side sends fewer Explosives at a time. |
| `explosive_token_time` | How long after the [Release](tactical-combat.md#blasts) of an Explosive its Explosive token comes back. Raise it, and a side spreads its Explosives over a longer time. |

## Values of Plans

What the Tactician of a side with Plans foresees, risks, and waits for.

| Property | Meaning |
| --- | --- |
| `plan_team_size` | About how many Combatants a Fire team has. Raise it, and a side thinks in fewer and larger groups. |
| `plan_team_distance` | How far apart, in Tiles, the Goal Tiles of a side lie where the Combat map has room for that. Raise it, and a side spreads out more, and its Fire teams help each other less. |
| `plan_spacing` | The distance, in Tiles, beyond which another Combatant of the same side takes nothing from a place. Raise it, and Combatants stand further apart. |
| `plan_opponents` | The most opponents whom a Plan reckons with one by one, i.e. the nearest; the others only make Watched ground. Raise it, and a Plan foresees more of a large fight and takes more work. |
| `plan_places` | How many places with a shot the Tactician weighs for each Combatant. Raise it, and Plans get better and take more work. |
| `plan_caution` | What the fall of one of its own counts for in a Forecast, where that of an opponent counts for 1. Raise it, and a side risks less. |
| `plan_bold_caution` | The same for a Fire team that has not fought for `plan_patience`. Lower it, and a side comes out of good cover the more readily in the end. |
| `plan_patience` | How long a Fire team that does not fight takes to grow that bold, and to settle on any better Plan. Raise it, and a side waits longer. |
| `plan_margin` | How much better another Plan must come out than the present one, where 1 is the fall of one opponent, for a Fire team that has just fought. Raise it, and Fire teams keep to their Plans longer. |
| `plan_wait_time` | The longest that the Combatants of a Plan wait for one another. Raise it, and more of them go on together, and later. |
| `watched_ground_weight` | How much longer a [Step](tactical-combat.md#position-and-sight) onto Watched ground counts for each point of health that it would cost. Raise it, and Combatants go round by longer ways. |
| `search_reach` | How far ahead of those that help them the others go in a search, as a way. Raise it, and a side searches faster and less carefully. |
| `search_listen_time` | How long a Fire team that searches stands and listens until the next of it go on. |
| `lost_contact_time` | How long after it was last seen or heard a side goes on fighting an opponent, before it searches for it. Raise it, and a side waits longer for one that has gone. |
| `blind_fire_time` | How long after it was last seen or heard an opponent out of sight is still shot at, where nobody is to pass it meanwhile. Raise it, and more fire goes where nobody is any more, and gives away who shoots. |

## Values of Tile scores

How a Combatant with Tile scores weighs the Tiles around it, and how its Tactician sends the Fire teams forward and round.

| Property | Meaning |
| --- | --- |
| `decision_interval` | The least time from one decision of a side to its next. Raise it, and a side, above all a large one, takes longer until each of its Combatants has decided. |
| `reach_time` | The longest time that getting to a Candidate Tile may take. Raise it, and a Combatant looks farther afield for a better Tile. |
| `most_candidate_tiles` | How many Tiles the Rough score picks as Candidate Tiles, besides the one a Combatant stands on and the one it is going to. Raise it, and each decision finds better Tiles and takes more work. |
| `fire_team_size` | The most Combatants of a Fire team. Raise it, and a side goes forward in fewer and larger groups. |
| `team_radius` | How far, in Tiles, from the Tile of its Team leader the others of a Fire team look for a Tile. Raise it, and Fire teams spread out more. |
| `bounding_overwatch_distance` | How near, in Tiles, an opponent must be for a side to start Bounding overwatch, for a Combatant to have something to overwatch, and for the nearest opponent to count for a Sheltered Tile before it would see it. Raise it, and a side goes over from walking together to going from cover to cover farther from the fight. |
| `bound_reach` | The longest way that one move of a Bound may lead. Raise it, and Combatants cross more ground between two stops. |
| `bound_pause` | The least time that a Bound lasts. Raise it, and a side goes forward more slowly. |
| `bound_detour` | How much farther from what the Task draws it toward a move of a Bound may end than it started, where it ends on a Sheltered Tile. Raise it, and a Combatant goes farther out of its way for cover. |
| `bound_harm_share` | How much harm a Combatant that has just stopped accepts on the way of its next move of a Bound, as a share of its [current health](agents-spec.md#combatant-attributes). Raise it, and Combatants cross watched ground more readily. |
| `bound_patience` | How long a Combatant stands still until it accepts twice that harm; it goes on accepting more at the same pace. Raise it, and Combatants wait longer before they cross watched ground. |
| `flank_angle` | How far round a Flank Tile lies, in degrees, from those that have the flanked opponent Under fire, as that opponent sees it. Raise it, and Flanking Combatants come more from behind, but find a Flank Tile less often. |
| `flank_reach` | The longest Concealed way that a Flanking Fire team takes, or the longest way, however the opponents watch it, where the Fire team was Stalled. Raise it, and Fire teams go round by longer and more watched ways. |
| `stalled_time` | How long a Fire team shoots from where it stands before it can be Stalled. Raise it, and a side that gets nowhere is slower to start going round. |
| `stalled_offence` | The most that a Combatant of a Stalled Fire team would deal to an opponent it has Under fire. Raise it, and Fire teams leave better shots behind to go round. |
| `flank_time` | How long a Flank Tile stands before those on their way to it give it up. |
| `flank_look_time` | How often the Tactician looks for a way round for each Fire team. Raise it, and a side is slower to start going round. |
| `commitment_margin` | By how much the Tile score of another Candidate Tile must exceed that of the Tile a Combatant is on or going to. Raise it, and Combatants change their minds less often. |
| `fall_back_health_fraction` | The share of its `health`, from 0 to 1, at or below which a Combatant whose Stance was not set is Falling back while another of its side is above it. Raise it, and Combatants draw back with lighter wounds. |
| `caution` | The Caution of a Combatant at full health, under no Suppression, whose Task leaves it as it is. Raise it, and everyone weighs what it would take more against what it would deal. |
| `wounded_caution` | How much greater Caution is with no health left than at full health, as a share of it. Raise it, and wounds make a Combatant more careful. |
| `suppressed_caution` | How much greater Caution is at a Suppression of 100 than at none, as a share of it. Raise it, and fire that misses makes a Combatant more careful. |
| `advance_caution` | By what the Caution of a Combatant that is Advancing, Bounding, Overwatching, or Flanking is multiplied. Below 1, it risks more for getting on. |
| `hold_position_caution` | The same for one that is Holding. |
| `fall_back_caution` | The same for one that is Falling back. |
| `travel_weight` | What each [Time Unit](tactical-combat.md#play) of getting to a Candidate Tile takes from its Tile score. Raise it, and Combatants prefer nearer Tiles. |
| `route_exposure_weight` | What each Time Unit on the way there under an Exposure of 1 takes from it at a Caution of 1. Raise it, and Combatants go less often through fire to a good Tile. |
| `pull_weight` | What each Time Unit by which a Candidate Tile lies nearer to what the Task draws toward adds to its Tile score. Raise it, and Combatants press on and care less for how good the ground is on which they stop. |
| `seen_step_weight` | How much longer a Step counts in a Concealed way for each opponent that would see it, as a share of its time. Raise it, and a side takes longer ways to stay out of sight. |
| `spacing_penalty` | What another Combatant of the same side right beside a Candidate Tile takes from its Tile score, less the farther off it is. Raise it, and a side spreads out more. |
| `spacing_distance` | The distance, in Tiles, beyond which another Combatant of the same side takes nothing. |
| `shelter_bonus` | The Shelter of a Sheltered Tile; the Shelter of a Tile with cover against only some of the opponents that count is that share of it. Raise it, and Combatants go to cover even where they deal less from there. |
| `shelter_reach` | The longest time that going to better cover may take for a Combatant that keeps its Tile, and going aside for one that has no shot past its own side. |
| `shelter_field_of_fire` | The least Field of fire, from 0 to 1, with which a Tile has a Shelter and a Combatant on it has something to overwatch. Raise it, and fewer Combatants stop behind cover that hides the fight from them. |
| `approach_distance` | How far, in Tiles, from a Tile its Approach Tiles lie at most. |
| `field_of_fire_weight` | What seeing all of its Approach Tiles adds to the Tile score of a Candidate Tile. Raise it, and Combatants prefer a wide view over good cover. |
| `foresight_distance` | How many Tiles nearer an opponent is taken to come when Exposure looks ahead. Raise it, and more Tiles round a corner from an opponent count as dangerous. |
| `foresight_weight` | How much what an opponent would deal from there counts, from 0 to 1, against what it deals from where it stands. |
| `ducking_threat` | How much an opponent that is Ducking still counts in an Exposure, from 0 to 1. Lower it, and a side makes more of the moments in which its fire keeps the opponents down. |
| `cautious_reach` | The most [Steps](tactical-combat.md#position-and-sight) of a way that a Combatant with no opponent in sight creeps, as [Cautious steps](tactical-combat.md#position-and-sight). |
| `body_offence_share` | The share, from 0 to 1, of the most it could deal on a Tile that a Combatant must deal [Kneeling](tactical-combat.md#position-and-sight) and without a [Lean](tactical-combat.md#position-and-sight) to stay so. Raise it, and Combatants stand up and lean out for smaller gains. |

# TODOs

- TODO (later): The version Tile scores taken out, with its rules and its values, once Plans have stood the test.
- TODO (later): Plans of several Fire teams that are made for each other, e.g. one that shoots while another goes round, or two that go in at the same moment.
- TODO (later): An [Explosive](tactical-combat.md#blasts) that a Plan counts on, e.g. one that goes into a room before the Fire team does, and a Plan in which nobody stands in the line of a shot of its own side.
- TODO (later): A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
- TODO (later): A Stance that engages from long range.
- TODO (later): A Stance with which a Combatant waits unseen and holds its fire until an opponent is near.
- TODO (later): How well a Combatant decides, as a value of the Combatant.
- TODO (later): A measure of how strong a side is that counts every [Attribute](attributes.md#glossary), in place of the Combat rating by which the Agents' side retreats, e.g. so that a side made for hand to hand is not taken for a weak one.
- TODO (later): A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant that goes round an opponent to strike it from behind.
- TODO (later): The least Hit chance at which a decision gives the Shoot. A decision gives it at any Hit chance, e.g. at one under 1%.
- TODO (later): A Combatant that gets away from an Explosive under way, one that breaks a Piece to open a way or a [Line of fire](tactical-combat.md#shots), and one that sets an Explosive.
- TODO (later): A Use explosive weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side that has moved since.
