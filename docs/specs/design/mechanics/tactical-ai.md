# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What the Tactical AI pursues and weighs when it decides for the Combatants of a Tactical combat, how the work is divided between the Tactician of a side and each Combatant, what it may know, where it is strong and weak, the terms for all of these, and what the TacticalAiParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](tactical-combat.md#combat-map) has more Combatants than anybody cares to tell what to do, and where both sides act at the same time nobody could. The Tactical AI does, for both sides and by the same rules. Whoever plays the Tactical combat steers by the Stance of a Combatant, and overrides the Tactical AI where they give a Tactical order.

Combatants that each decide alone do not fight as one, so each side has a Tactician, which does the thinking: it finds the places worth having and the ways there that the opponents do not watch, plays several Plans ahead before anybody moves, and gives each Combatant its Job in the best one. In a [Phase](#phases) the opponents stay where they are, so there each Combatant decides by what those before it have really brought about.

The Tactical AI chooses only among what [Tactical Combat](tactical-combat.md) lets a Combatant do, and decides only by what its side knows of the other. It takes time to react, so it can be surprised.

# Glossary

## Deciding

Who decides for a [Combatant](domain-model.md#combat), and what steers the decision.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical AI | What gives the Combatants of a [Tactical combat](tactical-combat.md#combat-map) their [Tactical orders](tactical-combat.md#play) where no [Tactical input](tactical-combat.md#play) does. | Bot; computer player; enemy AI |
| Stance | What one Combatant is commanded to do: Advance, Flank, Hold position, or Fall back. | Posture; behaviour; aggression |
| Advance | The Stance that sends a Combatant toward the Combatants of the other side. | Push forward; attack, naming a Stance |
| Flank | The Stance that sends a Combatant round the side of the opponents, to where their cover does not shelter them. | Outflank; envelop |
| Hold position | The Stance that keeps a Combatant near the [Tile](tactical-combat.md#combat-map) on which it took the Stance, or near one that it names. | Defend; stay |
| Fall back | The Stance that sends a Combatant toward the [Starting area](tactical-combat.md#combat-map) of its side, or back to a Tile that it names. | Withdraw; retreat, naming a Stance |
| Task | What a Combatant does right now to carry out its Stance: Advancing, Overwatching, Flanking, Holding, or Falling back. | Role, naming a Task; activity, naming a Task |
| Advancing | The Task of a Combatant with the Stance Advance that goes toward the other side and is not Flanking. | Moving, naming a Task |
| Overwatching | The Task of a Combatant with the Stance Advance that keeps its Tile, with its weapon raised, while others of its side go on. | Covering, naming a Task; supporting |
| Flanking | The Task of a Combatant that goes round the side of an opponent. | Outflanking; enveloping, naming a Task |
| Holding | The Task of a Combatant that stays near one Tile, by its Stance or because its whole Fire team stays. | Defending; staying |
| Falling back | The Task of a Combatant that goes back, toward the Starting area of its side or to a Tile that its Stance names. | Withdrawing; retreating, naming a Task |
| Open to | Of an opponent: that a Combatant would [deal enough](#open-shot) to it from the Tile on which it stands, and that the Tile of the opponent does not shelter it against that Combatant. | Exposed to, of an opponent; vulnerable |
| Open shot | What a Combatant has at an opponent that is Open to it and that looks away from it or is near, so that it [shoots at once](#open-shot), as it stands. | Clear shot; clean shot |
| Held Fire | A [Fire](tactical-combat.md#shots) that a Combatant does not make, since its shot would endanger one of the others of its side for too little. | Checked fire; withheld shot |
| Decision trace | The record that a Tactical combat keeps, where whoever starts it asks for one, of each Plan that its Tacticians settle on, so that the Tactical AI is read after it acted. No rule reads it. | AI log; debug log |

## Tactician

What makes the Combatants of one side fight together.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactician | What settles, for one side of a Tactical combat, how its Combatants fight together: the Plan of each Fire team, where to search, and how many [Explosives](tactical-combat.md#blasts) the Tactical AI may send. | Commander, naming the Tactician; squad leader |
| Fire team | One of the small groups into which a Tactician divides the Combatants of its side. | Element; squad, naming a Fire team |
| Team leader | The first Combatant of a Fire team, in the order of its side, that is [Able to fight](combat.md#combatant-condition-in-a-combat). | Team lead; point, naming a Team leader |
| Explosive token | One of the few that a side holds, each of which lets the Tactical AI give one Tactical order that sends an Explosive; one that is spent comes back a while later. | Explosive charge, naming an Explosive token |
| Search Tile | The Tile toward which a side searches while it knows of no opponent: the nearest one to where an opponent was last known, or may have come from, that the side has not yet had in sight. | Waypoint; patrol point |

## Plan

What the Tactician of a side settles before its Combatants move, and what it reads the ground by.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Plan | What a Tactician has the Combatants of one Fire team do together: a Job for each of them, and a Timing. | Strategy; tactic, naming a Plan |
| Plan kind | What a Plan is about: Search, Move up, Hold, Attack, Flank, or Fall back. | Plan type |
| Goal Tile | The Tile toward which a Fire team goes while it has nobody to fight, away from those of the other Fire teams. | Objective, naming a Goal Tile; destination, naming a Goal Tile |
| Job | What a Plan has one Combatant do: which Tile to take and by which way, how to hold itself there, and where on the way to wait for the others. | Assignment; role, naming a Job |
| Timing | When those Combatants of a Plan that wait for one another go on: Alone, Together, or Covered. | Synchronization |
| Forecast | What a Tactician expects a Plan to come to, found by playing it ahead in a fight far rougher than the real one. | Prediction; simulation, naming a Forecast |
| Watched ground | The Tiles on which an opponent that a side knows of could shoot at a Combatant, each with the harm that the Combatant would take there. | Danger zone; kill zone |

## Harm

How the harm that Combatants could do each other is counted.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Damage rate | The health that one Combatant would take from another over time, each on a given Tile, in health per [Time Unit](tactical-combat.md#play). | DPS |
| Estimated Hit chance | What the Tactical AI takes the [Hit chance](combat.md#combat-rounds-and-results) of a shot to be when it weighs a place: an Open Hit chance cut by the share of the body shot at that the Cover table of its Tile shows. | Approximate Hit chance; expected Hit chance |
| Open Hit chance | The Hit chance of a shot at a body that nothing hides, read from a table that the [Game build](../foundation/core-concepts.md#game-build-and-content) holds. | Base Hit chance; raw Hit chance |
| Cover table | What a Tile holds of how much of each body shows past the [Pieces](tactical-combat.md#pieces) beside it, and at which heights they stop a shot, toward each of a fixed set of directions. | Cover map; cover lookup |
| Masked | Of an opponent, for a Combatant on a Tile: that one of the others of its side stands in the way of a shot at it, too high for the shot to pass over. | Blocked, naming an opponent; obstructed, naming an opponent |
| Exposure | What a Combatant would take on the Tile on which it stands: the Damage rates against it there of the opponents that its side knows of. | Danger, naming Exposure; threat |
| Spacing | What a place loses, where it is weighed for a Combatant, for each of the others of its side near it. | Crowding |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI of its own, which is on when the fight begins and can be turned off and on again. While it is on, it decides for each Combatant of its side that is [Able to fight](combat.md#combatant-condition-in-a-combat), is not [Unnerved](tactical-combat.md#state-of-a-combatant), and has no Tactical order given by hand. Whoever plays may also set the Stance of one Combatant or of a whole side, and so command it without giving each order.

The Tactical AI of a side knows what the side knows, and nothing that a side does not know changes what its Combatants do. It reckons with each opponent as the [Contact](tactical-combat.md#position-and-sight) that its side has of it shows it: where that opponent was last seen or heard, which way it then faced, and how badly hurt it was. An opponent that nobody has noticed or heard counts for nothing, however near it is.

# Stance and Task

A Stance is the command a Combatant has, and its Task is what it does right now to carry that command out. The two differ, e.g. a Combatant with Advance is Overwatching while others of its side go on. Each Combatant has exactly one Stance and one Task at any moment of the fight.

Every Combatant has Advance unless its Stance was set, and every [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat). Its Task follows from its Stance and from what the Tactician of its side has settled:

| Task         | The Combatant that has it                                                   |
| ------------ | --------------------------------------------------------------------------- |
| Advancing    | One with Advance on its way to the Tile of its Job.                         |
| Overwatching | One with Advance on the Tile of its Job.                                    |
| Flanking     | One on its way round an opponent, by its Job or by the Stance Flank.        |
| Holding      | One with Hold position, or one on its Tile while its whole Fire team stays. |
| Falling back | One with Fall back.                                                         |

Nothing sends a wounded Combatant back: it falls sooner, so the Forecast already counts for keeping it out of the fire.

## Stances that say where

Whoever plays says what they want done and leaves how to the Tactical AI, e.g. that these go round by the left, that those hold that house, or that one falls back behind the wall. So a Stance may say where, and may be given to several Combatants at once: Advance, Hold position, and Fall back may name a Tile, and Flank the left or the right, as seen from where the Combatant stands when it is told.

The Tactician then makes the Plan of the whole Fire team around it. A Combatant that was told where to be goes there out of the sight of the opponents where it can, takes the best cover it finds there, and shoots from it, and the others help it. What it was told counts for more than its life, but one that is [Ducking](tactical-combat.md#state-of-a-combatant) on its way first saves itself.

Advance to a Tile and Flank are errands, so each ends by itself: once the Combatant is there, or once its side knows of nobody to go round any more. Hold position and Fall back stand until they are changed.

# Tactician of a side

A side fights as one only when something settles who goes with whom, by which way, who goes round, and who stays and shoots meanwhile. The Tactician of a side settles these, and how many Explosives the Tactical AI may send.

## Fire teams

A few Combatants that keep together help each other and leave room for the rest, so the Tactician divides its side into Fire teams. Those who stand close together when the fight begins are one Fire team, and each Fire team has a Plan of its own.

## Search

A side that knows of no opponent must find one, and it looks first where one is likeliest to be: where its last Contact ended, or, while it has had none, where the other side started. Its Search Tile is the nearest Tile to that place that nobody of the side has looked at yet, so the search spreads from there over the [Combat map](tactical-combat.md#combat-map), and starts anew when it has found nobody anywhere.

One Fire team goes toward the Search Tile and each of the others toward a [Goal Tile](#goal-tiles) of its own, all in [two parts that help each other](#how-a-fire-team-searches).

## Explosive tokens

A side that sends all its Explosives at once has none left when they would count, so the Tactician spreads them over the fight by Explosive tokens, of which a large side holds more. A Tactical order given by hand neither needs nor spends one. In a [Turn-based](tactical-combat.md#play) Tactical combat there are none: each Combatant judges by itself whether an Explosive is worth sending, at most one in each [Phase](combat.md#combat-rounds-and-results).

# Plans

Combatants that each go when it suits them come into view one by one, and are shot down one by one. So the Tactician thinks for a whole Fire team before anybody moves: which places are worth having, by which ways nobody sees it come, and who waits for whom. What it settles on is a Plan, and each Combatant carries out its Job in it until the Tactician settles on another.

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

## How a Fire team searches

Nobody knows who watches the ground round a Search Tile, so nobody goes on there alone. One half of a Fire team goes on from cover to cover, no further ahead than the others can help it, while those look out, each another way. Then, after a moment to listen, the others go on past them. Far from the Search Tile, where whoever may be there sees nobody yet, the whole Fire team goes on.

Nobody walks blindly into a room: before anybody goes through a Doorway, somebody leans past its edge and looks in. One that finds its way closed, e.g. by an opponent right behind a Door, gives way, so that the Door may open from the other side.

# Decisions

What a Combatant does next follows from its Job, which is little to weigh, so it decides at once whenever something may change that, e.g. because it arrived, was shot at, has another Job, or sees another opponent, and otherwise now and then. The `reflexes` of a Combatant shorten the delay with which it answers what happens, and an opponent that comes from where the Combatant does not look is answered later.

A Combatant is not sent straight back to the Tile it came from. Without this, two opponents that come to see each other would both step back and out again without end.

# Harm

What a Combatant deals and what it takes are counted in one measure, the Damage rate, so that one is weighed against the other. It assumes a shooter that nothing disturbs and a target that stands still, so that a place is worth the same whichever way a Combatant happens to look or go.

## Estimated Hit chance

The [Hit chance](combat.md#combat-rounds-and-results) of a shot follows from everything in its way, which is far too much work for every place that a Tactician weighs. So a place is weighed by an Estimated Hit chance, and only a shot about to be given by its true Hit chance. The two may disagree, e.g. where a Piece halfway between the two Combatants hides part of the target.

## Masked opponents

One of the others of its side that stands in the way of a shot stops it as a Piece does, but only for as long as it stays there. So a Combatant for which an opponent was Masked looks again at what it can do as soon as nobody stands in its way any more.

# Tactical order of a decision

Where the Combatant should be is settled by its Job, and what it does there by its decision. One that stays weighs every way to do harm in one measure, the health it would take from the opponents over the time it needs:

- **A shot** is worth more at an opponent that another Combatant of its side shoots at, so that a side brings its opponents down one at a time, and less the likelier it hits somebody of its own side. The [Suppression](tactical-strain.md#the-nerve) it brings counts too, so that a side keeps down the opponents it can hardly hit.
- **A [Strike](tactical-combat.md#play)** at an opponent within reach comes first where the Combatant is Ducking and so could not aim.
- **An [Explosive](tactical-combat.md#blasts)** is also worth the [Stun](tactical-strain.md#the-body) and the burns it brings, and the cover it breaks, since an opponent whose cover falls can be shot at at once. None is sent whose [Blast](tactical-combat.md#blasts) would harm one of its own side, or at an opponent that another Explosive of the side is already about to reach.

A Combatant with nobody to shoot at kneels with its weapon raised, and looks toward where the nearest opponent would come from, round a corner where there is one.

## Open shot

Whoever comes upon an opponent from behind, or close by, wins by shooting first, and loses by seeing to its own cover first. So a Combatant with an Open shot shoots as it stands, rather than kneel or lean out before.

## Step type of a Go to

How a Combatant goes says how much it expects on the way. A side that searches does not run, so that it neither tires nor is heard from afar, and nor does a Fire team that moves up. Everybody else runs, since each way is chosen to be short where it is watched.

## Held Fire

One of the others of its side may come into the line of a shot after it was settled on, e.g. between two Fires of a [Burst](tactical-combat.md#shots). So the shot is weighed once more as it is made, and where it would endanger its own side for too little, it is a Held Fire. A shot ordered by hand is made all the same.

# Phases

A Plan foresees what may happen while everybody moves. In a [Phase](combat.md#combat-rounds-and-results) only one side moves, and what a Tactical order comes to is known before the next one is given. So no Forecast is made there, nobody waits by a Timing, and nobody is slow to answer. The Tactical AI gives one Tactical order at a time, to whichever Combatant is best placed for it, sees what it came to, and thinks again. When nobody has anything left that is worth doing, it ends the Phase.

For one Combatant it weighs every Tile that the [Time left](tactical-combat.md#play) allows, with every way to hold itself there, by what comes of being there:

- **What it does to the opponents:** what its shots from there are worth, or a Strike or an Explosive from where it stands, the more the nearer they bring an opponent to its fall. No side holds its Explosives back as a whole.
- **What the way there costs:** the [Reaction shots](tactical-combat.md#shots) that it draws. Who watches which ground, and who has enough Time left to answer, is known, so a Combatant goes round the ground that is watched, and crosses it once those who watch it have spent their time.
- **What becomes of it afterwards:** what the opponents could do to it in their next Phase. So a Combatant keeps enough of its time to step back behind its cover once it has shot.
- **What it can do next:** how near it has come to a place from which it fights well, e.g. one on a side on which the cover of an opponent does not shelter that one, and how well it is spread out from the others of its side.
- **What it keeps:** enough Time left for a Reaction shot.

Those who can fight from where they stand go first, and those who have to go somewhere follow, the nearest to the opponents first. So whoever goes knows who still stands and who can still answer, and no shot waits to be shown until somebody has gone a long way.

A Fire team with nobody to fight goes to its Goal Tile. A side grows bolder with each Phase in which nobody is harmed, since two sides that watch the same ground would otherwise wait for each other for good.

# Retreat of the Agents' side

Agents that are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat): when their side has grown too weak, measured by [Combat rating](combat.md#combatant-condition-in-a-combat) against the opponents it knows of. Whoever plays may cancel that retreat, and the Tactical AI then starts none for the rest of the fight.

# Strengths and weaknesses

The Tactical AI is strong by fighting together and not by knowing more than the other side. A Fire team comes into view as one, keeps opponents down while others go round them, stays out of the sight of those it knows of, and waits where it looks over the way by which they would come. A side of several Fire teams spreads out and comes from several sides.

It is weak against whoever stays unseen. It believes what its side last saw or heard, so an opponent that moved on is still looked for where it was, and one that comes from the side or from behind has more time before it is answered. No Combatant holds its fire until an opponent is near. And it weighs an Explosive by where everyone stands when it is sent, so one that is slow to burst may miss opponents that moved on, or harm its own side.

Each Fire team thinks for itself, so two of them seldom strike at the same moment, one that has gone far round has little help when it meets many opponents, and no Plan counts on an Explosive. A Forecast is rough besides: a shot that it counts on may turn out to be hidden, e.g. by one of its own side.

In a Phase it is stronger, since it has the time to weigh every Tile and need not guess. A Combatant steps out, shoots, and is back behind its cover in one Phase, and its way leads past the opponents that can still answer. What it lacks there is a common purpose: each Combatant does what is best for itself as things stand, so none goes ahead to draw the Reaction shots away from the others, and none opens the cover of an opponent so that the next one has a shot.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. Each of them that is a time, or a way between two Tiles, is in [Ticks](tactical-combat.md#play). A Tactical combat may be started with other numbers in their place, so that they are tried before they become content, and with a Decision trace.

## Values of a Combatant

How fast a Combatant answers, and what it makes of a shot, a [Blow](tactical-combat.md#shots), or an Explosive.

| Property | Meaning |
| --- | --- |
| `reaction_delay` | How long after something happens a Combatant with `reflexes` of 100 answers it by a decision. Raise it, and everyone is slower to answer. |
| `unseen_reaction_delay` | The same where the opponent that brought it does not stand [in front](tactical-combat.md#line-of-sight) of the Combatant, at least `reaction_delay`. Raise it, and coming from the side or from behind pays more. |
| `rethink_time` | The longest time from one decision of a Combatant to its next, and how long it is not sent back to the Tile it just left. Raise it, and Combatants change their minds less often. |
| `hold_radius` | How far, in Tiles, a Holding Combatant may go from the Tile that it holds, and how near the Tile that a Stance names counts as there. |
| `open_shot_offence` | The least Damage rate of a Combatant against an opponent for that one to be Open to it. Raise it, and a Combatant sees to its own cover first more often. |
| `open_shot_distance` | How near, in Tiles, an opponent that is Open to a Combatant must be for an Open shot where it does not look away. Raise it, and Combatants shoot more often before they see to their own cover. |
| `unspotted_weight` | How much hitting an opponent that is not [Spotted](tactical-combat.md#position-and-sight) counts, from 0 to 1. Raise it, and Combatants shoot more at where an opponent is only thought to be. |
| `suppression_value` | What each point of Suppression that a shot brings counts for, as health. Raise it, and Combatants shoot more at opponents they can hardly hit. |
| `stun_weight` | What each point of [Stun](tactical-strain.md#the-body) that a Blast or a [Blow](tactical-combat.md#shots) brings counts for, as health. |
| `focus_bonus` | The percent by which a target counts for more when another Combatant of the same side shoots at it. Raise it, and a side gathers its fire more on one opponent. |
| `friendly_fire_weight` | How much the chance that a shot hits somebody of the same side weighs against its Hit chance. Raise it, and Combatants shoot less often past each other, and more of their shots are Held Fires. |
| `cover_value` | What bringing down the cover of an opponent by a Blast counts for, as health. Raise it, and more Explosives are spent on opening cover. |
| `expected_burns` | How many burns an opponent that the flames of a Blast would catch is reckoned to take. Raise it, and Explosives that set the ground on fire are preferred. |
| `least_explosive_tokens` | The fewest Explosive tokens a side holds when the fight begins, however small it is. |
| `combatants_per_explosive_token` | For how many of its Combatants a side holds one Explosive token when the fight begins, where that gives more than `least_explosive_tokens`. Raise it, and a large side sends fewer Explosives at a time. |
| `explosive_token_time` | How long after the [Release](tactical-combat.md#blasts) of an Explosive its Explosive token comes back. Raise it, and a side spreads its Explosives over a longer time. |

## Values of a Plan

What the Tactician of a side foresees, risks, and waits for. In a Phase only those of the Fire teams, of their Goal Tiles, and of an opponent out of sight count.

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

# TODOs

- TODO (later): Plans of several Fire teams that are made for each other, e.g. one that shoots while another goes round, or two that go in at the same moment.
- TODO (later): An [Explosive](tactical-combat.md#blasts) that a Plan counts on, e.g. one that goes into a room before the Fire team does, and a Plan in which nobody stands in the line of a shot of its own side.
- TODO (later): A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
- TODO (later): A Stance that engages from long range.
- TODO (later): A Stance with which a Combatant waits unseen and holds its fire until an opponent is near.
- TODO (later): How well a Combatant decides, as a value of the Combatant.
- TODO (later): A measure of how strong a side is that counts every [Attribute](attributes.md#glossary), in place of the Combat rating by which the Agents' side retreats, e.g. so that a side made for hand to hand is not taken for a weak one.
- TODO (later): A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant that goes round an opponent to strike it from behind.
- TODO (later): The least Hit chance at which a decision gives the [Shoot](tactical-combat.md#play). A decision gives it at any Hit chance, e.g. at one under 1%.
- TODO (later): A Combatant that gets away from an Explosive under way, one that breaks a Piece to open a way or a [Line of fire](tactical-combat.md#shots), and one that sets an Explosive.
- TODO (later): A [Use explosive](tactical-combat.md#play) weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side that has moved since.
