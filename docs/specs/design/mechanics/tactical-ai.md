# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What the Tactical AI pursues and weighs when it decides for the Combatants of a Tactical combat, how the work is divided between the Tactician of a side, its Team leaders, and each Combatant, what it may know, where it is strong and weak, the terms for all of these, and what the TacticalAiParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](tactical-combat.md#combat-map) has more Combatants than anybody cares to tell what to do, and where both sides act at the same time nobody could. The Tactical AI does, for both sides and by the same rules. Whoever plays the Tactical combat steers by the Stance of a Combatant, and overrides the Tactical AI where they give a Tactical order.

Combatants who each decide alone do not fight as one, so a side decides in three layers. Its Tactician says what each Fire team is to do, e.g. to go round the opponents by the left. In the Plan of their Fire team each Combatant then has a Job, e.g. to keep the opponent at a window down. How they do that Job, they decide by themselves, e.g. whether to go through a Doorway now or to look past its edge first.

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
| Hold position | The Stance that keeps a Combatant near the [Tile](tactical-combat.md#combat-map) on which they took the Stance, or near one that it names. | Defend; stay |
| Fall back | The Stance that sends a Combatant toward the [Starting area](tactical-combat.md#combat-map) of their side, or back to a Tile that it names. | Withdraw; retreat, naming a Stance |
| Task | What a Combatant does right now to carry out their Stance: Advancing, Overwatching, Flanking, Holding, or Falling back. | Role, naming a Task; activity, naming a Task |
| Advancing | The Task of a Combatant with the Stance Advance who goes toward the other side and is not Flanking. | Moving, naming a Task |
| Overwatching | The Task of a Combatant with the Stance Advance who keeps their Tile, with their weapon raised, while others of their side go on. | Covering, naming a Task; supporting |
| Flanking | The Task of a Combatant who goes round the side of an opponent. | Outflanking; enveloping, naming a Task |
| Holding | The Task of a Combatant who stays near one Tile, by their Stance or because their whole Fire team stays. | Defending; staying |
| Falling back | The Task of a Combatant who goes back, toward the Starting area of their side or to a Tile that their Stance names. | Withdrawing; retreating, naming a Task |
| Open to | Of an opponent: that a Combatant would [deal enough](#open-shot) to them from the Tile on which the Combatant stands, and that the Tile of the opponent does not shelter them against that Combatant. | Exposed to, of an opponent; vulnerable |
| Open shot | What a Combatant has at an opponent who is Open to them and who looks away from them or is near, so that the Combatant [shoots at once](#open-shot), as they stand. | Clear shot; clean shot |
| Held Fire | A [Fire](tactical-combat.md#shots) that a Combatant does not make, since their shot would endanger one of the others of their side for too little. | Checked fire; withheld shot |
| Decision trace | The record that a Tactical combat keeps, where whoever starts it asks for one, of each Plan that its Tacticians settle on and of the Jobs in it, so that the Tactical AI is read after it acted. No rule reads it. | AI log; debug log |

## Tactician

What makes the Combatants of one side fight together.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactician | What settles, for one side of a Tactical combat, how its Combatants fight together: the Plan of each Fire team, where to search, and how many [Explosives](tactical-combat.md#blasts) the Tactical AI may send. | Commander, naming the Tactician; squad leader |
| Fire team | One of the small groups into which a Tactician divides the Combatants of its side. | Element; squad, naming a Fire team |
| Team leader | The Combatant who leads a Fire team, i.e. the first one of it, in the order of its side, who is [Able to fight](combat.md#combatant-condition-in-a-combat). In a [Phase](combat.md#combat-rounds-and-results) they settle the Jobs of the Fire team. | Team lead; point, naming a Team leader |
| Explosive token | One of the few that a side holds, each of which lets the Tactical AI give one Tactical order that sends an Explosive; one that is spent comes back a while later. | Explosive charge, naming an Explosive token |
| Search Tile | The Tile toward which a side searches while it knows of no opponent: one that the side has not yet had in sight, near where an opponent was last known, or may have come from. | Waypoint; patrol point |

## Plan

What a Fire team is to do together, the part of each of its Combatants in that, and what the ground is read by for it.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Plan | What the Combatants of one Fire team are to do together: its Plan kind, a Job for each of them, and a Timing. | Strategy; tactic, naming a Plan |
| Plan kind | What a Plan is about: Search, Move up, Hold, Attack, Flank, or Fall back. | Plan type |
| Goal Tile | The Tile toward which a Fire team goes while it has nobody to fight, away from those of the other Fire teams. | Objective, naming a Goal Tile; destination, naming a Goal Tile |
| Job | What a Plan has one Combatant do: its Job kind and the opponent whom it is about, which Tile to take and by which way, how to hold themselves there, and where on the way to wait for the others. | Assignment; role, naming a Job |
| Job kind | What a Job is there for: Attack, Pin, Go round, Go in, Watch, Hold, Move up, Search, or Fall back. | Job type; duty |
| Timing | When those Combatants of a Plan who wait for one another go on: Alone, Together, or Covered. | Synchronization |
| Forecast | What a Tactician expects a Plan to come to, found by playing it ahead in a fight far rougher than the real one. | Prediction; simulation, naming a Forecast |
| Watched ground | The Tiles on which an opponent whom a side knows of could shoot at a Combatant, each with the harm that the Combatant would take there. | Danger zone; kill zone |

## Harm

How the harm that Combatants could do each other is counted.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Damage rate | The health that one Combatant would take from another over time, each on a given Tile, in health per [Time Unit](tactical-combat.md#play). | DPS |
| Estimated Hit chance | What the Tactical AI takes the [Hit chance](combat.md#combat-rounds-and-results) of a shot to be when it weighs a place: an Open Hit chance cut by the share of the body shot at that the Cover table of its Tile shows. | Approximate Hit chance; expected Hit chance |
| Open Hit chance | The Hit chance of a shot at a body that nothing hides, read from a table that the [Game build](../foundation/core-concepts.md#game-build-and-content) holds. | Base Hit chance; raw Hit chance |
| Cover table | What a Tile holds of how much of each body shows past the [Pieces](tactical-combat.md#pieces) beside it, and at which heights they stop a shot, toward each of a fixed set of directions. | Cover map; cover lookup |
| Masked | Of an opponent, for a Combatant on a Tile: that one of the others of the Combatant's side stands in the way of a shot at the opponent, too high for the shot to pass over. | Blocked, naming an opponent; obstructed, naming an opponent |
| Exposure | What a Combatant would take on the Tile on which they stand: the Damage rates against them there of the opponents whom their side knows of. | Danger, naming Exposure; threat |
| Spacing | What a place loses, where it is weighed for a Combatant, for each of the others of their side near it. | Crowding |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI of its own, which is on when the fight begins and can be turned off and on again. While it is on, it decides for each Combatant of its side who is [Able to fight](combat.md#combatant-condition-in-a-combat), is not [Unnerved](tactical-combat.md#state-of-a-combatant), and has no Tactical order given by hand. Whoever plays may also set the Stance of one Combatant or of a whole side, and so command them without giving each order.

The Tactical AI of a side knows what the side knows, and nothing that a side does not know changes what its Combatants do. It reckons with each opponent as the [Contact](tactical-combat.md#position-and-sight) that its side has of them shows them: where that opponent was last seen or heard, which way they then faced, and how badly hurt they were. An opponent whom nobody has noticed or heard counts for nothing, however near they are.

# Layers of command

Nobody can weigh every [Step](tactical-combat.md#position-and-sight) of a hundred Combatants at once, and no Combatant sees by themselves what the whole side needs. So each layer says to the one below it what is to be done, and leaves how to whoever is nearer to it:

| Layer | Who decides | What it settles |
| --- | --- | --- |
| The side | The Tactician | The [Plan kind](#plans) of each Fire team, e.g. that one faces the opponents while another goes round them by the left. |
| The Fire team | The Tactician in a [Simultaneous](tactical-combat.md#play) Tactical combat, and the Team leader in a [Turn-based](tactical-combat.md#play) one | The [Job](#jobs) of each of its Combatants, e.g. who pins which opponent and who goes round them. |
| The Combatant | Themselves | How they do their Job: from which Tile they shoot and when, how they hold themselves, and whether they look before they go on. |

The commands of a side read alike in both [Combat modes](tactical-combat.md#play), and how they come about differs. While both sides act at once everything has to be foreseen, so the Tactician settles the first two layers together, in Plans that it plays ahead before anybody moves. In a [Phase](#phases) each layer decides as the fight then stands.

# Stance and Task

A Stance is the command a Combatant has, and their Task is what they do right now to carry that command out. The two differ, e.g. a Combatant with Advance is Overwatching while others of their side go on. Each Combatant has exactly one Stance and one Task at any moment of the fight.

Every Combatant has Advance unless their Stance was set, and every [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat). The Task of a Combatant follows from their Stance and from their Job:

| Task         | The Combatant who has it                                                        |
| ------------ | ------------------------------------------------------------------------------- |
| Advancing    | One with Advance on their way to the Tile of their Job.                         |
| Overwatching | One with Advance on the Tile of their Job.                                      |
| Flanking     | One on their way round an opponent, by their Job or by the Stance Flank.        |
| Holding      | One with Hold position, or one on their Tile while their whole Fire team stays. |
| Falling back | One with Fall back.                                                             |

Nothing sends a wounded Combatant back: they fall sooner, so the Forecast already counts for keeping them out of the fire.

## Stances that say where

Whoever plays says what they want done and leaves how to the Tactical AI, e.g. that these go round by the left, that those hold that house, or that one falls back behind the wall. So a Stance may say where, and may be given to several Combatants at once: Advance, Hold position, and Fall back may name a Tile, and Flank the left or the right, as seen from where the Combatant stands when they are told.

The Tactician then makes the Plan of the whole Fire team around it. A Combatant who was told where to be goes there out of the sight of the opponents where they can, takes the best cover they find there, and shoots from it, and the others help them. What they were told counts for more than their life, but one who is [Ducking](tactical-combat.md#state-of-a-combatant) on their way first saves themselves.

Advance to a Tile and Flank are errands, so each ends by itself: once the Combatant is there, or once their side knows of nobody to go round any more. Hold position and Fall back stand until they are changed.

# Tactician of a side

A side fights as one only when something settles who goes with whom, which of these groups faces the opponents, and which goes round them. The Tactician of a side settles this, and how many Explosives the Tactical AI may send.

## Fire teams

A few Combatants who keep together help each other and leave room for the rest, so the Tactician divides its side into Fire teams. Those who stand close together when the fight begins are one Fire team, and each Fire team has a Plan of its own.

## Search

A side that knows of no opponent must find one, and it looks first where one is likeliest to be: where its last Contact ended, or, while it has had none, where the other side started. Its Search Tile is one that nobody of the side has looked at yet. It lies near that place, and of several such Tiles the side takes one near itself, so that it does not walk to and fro. So the search spreads from there over the [Combat map](tactical-combat.md#combat-map), and starts anew when it has found nobody anywhere.

One Fire team goes toward the Search Tile and each of the others toward a [Goal Tile](#goal-tiles) of its own, all in [two parts that help each other](#how-a-fire-team-searches).

## Explosive tokens

A side that sends all its Explosives at once has none left when they would count, so the Tactician spreads them over the fight by Explosive tokens, of which a large side holds more. A Tactical order given by hand neither needs nor spends one. In a [Turn-based](tactical-combat.md#play) Tactical combat there are none: each Combatant judges by themselves whether an Explosive is worth sending, at most one in each [Phase](combat.md#combat-rounds-and-results).

# Plans

Combatants who each go when it suits them come into view one by one, and are shot down one by one. So a whole Fire team is thought for before anybody of it moves: which places are worth having, by which ways nobody sees it come, and who helps whom. What is settled is a Plan, and each Combatant carries out their Job in it until there is another.

| Plan kind | What the Fire team does |
| --- | --- |
| Search | It looks for an opponent, since its side knows of none or has long lost sight of them. |
| Move up | It goes nearer to the fight of its side, in which it has no part yet. |
| Hold | It stays, or goes out of sight, and shoots at whom it can. |
| Attack | It faces the opponents and shoots at them, and some of it go to where they have a shot. |
| Flank | It goes round an opponent, to where the cover of that one does not shelter them, while others shoot at that one from its front. |
| Fall back | It goes back, e.g. since the Agents' side is retreating. |

## Jobs

What a Fire team does together is done by its Combatants one by one, so each has a part of their own in the Plan, which their Job kind names:

| Job kind | What the Combatant is there for |
| --- | --- |
| Attack | They shoot at whom they can harm most, and go to where they have such a shot. |
| Pin | They keep shooting at an opponent from the front, so that this one keeps their head down while others go round them. |
| Go round | They go to where the cover of an opponent does not shelter that opponent. |
| Go in | They are nearly there, and come at the opponent, e.g. through the back [Door](tactical-combat.md#pieces) of a house. |
| Watch | They look out for the others while those go on. |
| Hold | They stay where they are, and shoot at whom they can. |
| Move up | They go nearer to the fight of their side. |
| Search | They go to look where an opponent may be. |
| Fall back | They go back. |

## Places

A fight is won from a few places, e.g. behind the wall that looks down the road, or beside the [Doorway](tactical-combat.md#pieces). So the Tactician weighs for each Combatant only a few that they can reach and have a shot from, each on another side of the opponents, at another distance, or past a corner where they have a [Lean](tactical-combat.md#position-and-sight), and with them the nearest ones that no opponent sees and one further on toward the opponents, to which they get from cover to cover for little harm. Of places alike in all else it takes the one that lies less open, since there may be an opponent whom nobody has found. Spacing counts too: those who stand together are shot at together and all see the same, so a place is worth less the nearer others of the side are to it. Nobody waits right beside a closed [Door](tactical-combat.md#pieces): whoever opens it finds that one first, and while somebody stands behind it nobody can step through it at all.

An opponent who has gone out of sight may have stayed or may be coming. The Tactician reckons with both, and the less with the first the longer ago that was, so that waiting where one looks over their way is something a Plan can do.

## Goal Tiles

A side whose Fire teams all go the shortest way to the same place stands there in one heap: it sees little, leaves the rest of the [Combat map](tactical-combat.md#combat-map) empty, and shoots only at the cover that faces it. So each Fire team has a Goal Tile of its own while it has nobody to fight, and the Fire teams keep as far apart as the Combat map has room for, but near enough to help each other.

- **While its side searches,** its Goal Tile lies on ground that nobody of the side has looked at yet, so that the side comes on a broad front and looks at much of the Combat map at once. One Fire team goes to the Search Tile itself.
- **While others of its side fight,** its Goal Tile lies near the opponents, out of their sight where it can, and on a side of them where no other Fire team is. The Fire team moves up to it round the Watched ground rather than wait far behind, until an opponent comes into view. So a side that has room comes at its opponents from several sides, and their cover shelters them against few of it.

## Watched ground

Whoever is shot at on their way never gets to use their place. So a way counts for its time and for the harm that the opponents would do on it, and a Combatant goes along the foot of a wall and not across the yard before it, keeps out of the sight of a [Doorway](tactical-combat.md#pieces) until they stand beside it, and takes another way in where one is watched. The Combatant crosses Watched ground only where every way round is longer than the harm is worth.

## Forecast

What a place is worth depends on who else goes where: four who come into view together fare better than four who come one by one, and one who keeps an opponent Ducking lets the others pass. Nothing that is said of one Tile alone tells that. So the Tactician plays each Plan ahead, in a fight far rougher than the real one, without [Voxels](tactical-combat.md#combat-map) and without random outcomes, in which each Combatant goes their way, takes their place, and shoots at whom they harm most. A Plan is worth the opponents who fall in it, less those of its own who fall.

It starts from a few Plans that differ widely, e.g. everybody where they have a shot, everybody out of sight, or half of them round one side, with the present one among them, and changes one Combatant at a time for as long as that helps. So it finds a good Plan, e.g. an attack that pays only because all come at once, and not always the best.

A Fire team that does not fight grows bolder: what it may lose counts for less and less, so that two sides that watch the same ground do not wait for each other for good. While it searches it grows no bolder, since there is nobody yet whom it waits for. The Agents came to fight: until the first Fire, [Blow](tactical-combat.md#shots), or [Release](tactical-combat.md#blasts) of the Tactical combat, each of their Fire teams is as bold as one that has long waited.

## Timing

Whoever goes first is shot at alone. So the Combatants of a Plan may wait, each on the last Tile of their way that nobody watches, until all who wait are ready. Then they go on by the Timing of the Plan:

| Timing | When they go on |
| --- | --- |
| Alone | Each at once, without waiting. |
| Together | So that all of them are in place and shoot at the same moment. |
| Covered | First those who only have to come up and shoot, and then the rest, while the opponents keep their heads down. |

Nobody waits for good: once they have waited for long, they go on without those who are still missing.

## Keeping to a Plan

A side that thinks anew at every chance runs to and fro and gets nowhere. So a Fire team keeps to its Plan while that goes as foreseen. The Tactician weighs others when something happens that the Plan did not count on, e.g. another opponent comes into view or one of its own is hit, and now and then besides, for one Fire team after another, and settles only on one that is clearly better. The longer nobody has fought, the less better it need be, since what keeps a Fire team from running to and fro must not keep it where it is for good.

Meanwhile a Combatant keeps to their Job, and does by themselves only what cannot wait: from their place they shoot at whom they can, and on their way they stop for an opponent who comes into view close by rather than run past them. Where another of their side stands in their way, they go round that one and back to their way, since any other may be watched. One who is Ducking on their way is in more trouble than the Plan foresaw, so their Fire team gets another at once, in which they save themselves.

## How a Fire team searches

Nobody knows who watches the ground round a Search Tile, so nobody goes on there alone. One half of a Fire team goes on from cover to cover, no further ahead than the others can help it, while those look out, each another way. Then, after a moment to listen, the others go on past them. Far from the Search Tile, where whoever may be there sees nobody yet, the whole Fire team goes on.

Nobody walks blindly into a room: before anybody goes through a Doorway, somebody leans past its edge and looks in. One who finds their way closed, e.g. by an opponent right behind a Door, gives way, so that the Door may open from the other side.

# Decisions

What a Combatant does next follows from their Job, which is little to weigh, so they decide at once whenever something may change that, e.g. because they arrived, were shot at, have another Job, or see another opponent, and otherwise now and then. The `reflexes` of a Combatant shorten the delay with which they answer what happens, and an opponent who comes from where the Combatant does not look is answered later.

A Combatant is not sent straight back to the Tile they came from. Without this, two opponents who come to see each other would both step back and out again without end.

# Harm

What a Combatant deals and what they take are counted in one measure, the Damage rate, so that one is weighed against the other. It assumes a shooter whom nothing disturbs and a target who stands still, so that a place is worth the same whichever way a Combatant happens to look or go.

## Estimated Hit chance

The [Hit chance](combat.md#combat-rounds-and-results) of a shot follows from everything in its way, which is far too much work for every place that a Tactician weighs. So a place is weighed by an Estimated Hit chance, and only a shot about to be given by its true Hit chance. The two may disagree, e.g. where a Piece halfway between the two Combatants hides part of the target.

## Masked opponents

One of the others of the shooter's side who stands in the way of a shot stops it as a Piece does, but only for as long as they stay there. So a Combatant for whom an opponent was Masked looks again at what they can do as soon as nobody stands in their way any more.

# Tactical order of a decision

Where the Combatant should be is settled by their Job, and what they do there by their decision. One who stays weighs every way to do harm in one measure, the health it would take from the opponents over the time it needs:

- **A shot** is worth more at an opponent whom another Combatant of the shooter's side shoots at, so that a side brings its opponents down one at a time, and less the likelier it hits somebody of its own side. The [Suppression](tactical-strain.md#the-nerve) it brings counts too, so that a side keeps down the opponents it can hardly hit.
- **A [Strike](tactical-combat.md#play)** at an opponent within reach comes first where the Combatant is Ducking and so could not aim.
- **An [Explosive](tactical-combat.md#blasts)** is also worth the [Stun](tactical-strain.md#the-body) and the burns it brings, and the cover it breaks, since an opponent whose cover falls can be shot at at once. None is sent whose [Blast](tactical-combat.md#blasts) would harm one of its own side, or at an opponent whom another Explosive of the side is already about to reach.

A Combatant with nobody to shoot at reloads where their [Magazine](tactical-combat.md#shots) has run low, since one who waits until it is empty reloads just when their side needs them. Then they kneel with their weapon raised, and look toward where the nearest opponent would come from, round a corner where there is one.

## Open shot

Whoever comes upon an opponent from behind, or close by, wins by shooting first, and loses by seeing to their own cover first. So a Combatant with an Open shot shoots as they stand, rather than kneel or lean out before.

## Step type of a Go to

How a Combatant goes says how much they expect on the way. A side that searches does not run, so that it neither tires nor is heard from afar, and nor does a Fire team that moves up. Everybody else runs, since each way is chosen to be short where it is watched.

## Held Fire

One of the others of the shooter's side may come into the line of a shot after it was settled on, e.g. between two Fires of a [Burst](tactical-combat.md#shots). So the shot is weighed once more as it is made, and where it would endanger its own side for too little, it is a Held Fire. A shot ordered by hand is made all the same.

# Phases

A Plan foresees what may happen while everybody moves. In a [Phase](combat.md#combat-rounds-and-results) only one side moves, and what a Tactical order comes to is known before the next one is given. So no Forecast is made there, nobody waits by a Timing, and nobody is slow to answer. Each [layer](#layers-of-command) settles its part as the fight stands, and settles it anew as soon as the side comes to know of other opponents than before.

## Which Fire team goes round

A side that shoots at its opponents only from where they expect it gets nowhere against good cover. So the Tactician has one Fire team face them, the nearest one, and has the others go round them, on both sides where there are enough of them. Whatever shelters an opponent from the one does not shelter them from the others. A Fire team that goes round keeps to its side of the opponents [Phase](combat.md#combat-rounds-and-results) after Phase, since one that changes its mind on the way arrives nowhere. One that is too far off to fight moves up to its Goal Tile, and while nobody is known of, every one searches.

## Who pins and who goes round

The Team leader asks first whether their Fire team can put an opponent out of the fight from where it stands. If so, all of it attacks. If the cover of that opponent is too good, about half of the Fire team goes round them, by a way on which few see that half, and the rest pin them. While another Fire team goes round, one that faces the opponents only pins them. Each pins an opponent whom they soon have in sight, and whoever finds none near by is not left standing: they attack.

- **Nobody turns back halfway:** whoever goes round an opponent keeps to their way until that opponent is out of the fight, however little is left of it, and only then takes on another.
- **Nobody chases:** nobody goes a long way round an opponent who is on the move, since they would be elsewhere by then.
- **The badly hurt stay:** whoever is hurt far more than the others keeps their place and covers them from there. Where they have no opponent in sight they would cover nobody, so they go on with the others.
- **Back by turns:** those who fall back while opponents have them in sight go by turns. Those with the longest way go, and of the others, whoever has an opponent in sight pins them, so that in the next Phase it is mostly the others who go.

## How a Combatant does their Job

For one Combatant the Tactical AI weighs every Tile that the [Time left](tactical-combat.md#play) allows, with every way to hold themselves there, by what comes of being there:

- **What the Combatant does to the opponents:** what their shots from there are worth, or a Strike or an Explosive from where they stand, the more the nearer those bring an opponent to their fall. That an opponent comes to be Ducking counts as well, since they then do nothing to the others. No side holds its Explosives back as a whole.
- **What the way there costs:** the [Reaction shots](tactical-combat.md#shots) that it draws. Who watches which ground, and who has enough Time left to answer, is known, so a Combatant goes round the ground that is watched, and crosses it once those who watch it have spent their time.
- **What becomes of the Combatant afterwards:** what the opponents could do to them in their next Phase. So a Combatant keeps enough of their time to step back behind their cover once they have shot.
- **What the Combatant's Job asks of them:** how much nearer they come to where they are to go, and how well they are spread out from the others of their side. One who has a good place from which to pin or to hold stays about there.
- **What the Combatant keeps:** enough Time left for a Reaction shot, or else a fuller [Magazine](tactical-combat.md#shots), where they reload with that time. So a Combatant reloads while they are not needed, best of all while they are Ducking or out of sight.

Nobody knows who waits where nobody has looked yet, so such ground counts as danger too, and most of all right beside a Doorway. Where much of it comes into view on the way, e.g. as a Combatant opens a Door, they stop, look about, and only then weigh how to go on. What one Combatant has looked at in a Phase, the whole side keeps in mind until the Phase ends.

## Who acts first

Those who pin act first, then those who attack, and only then those who go in or round, who so find the opponents Ducking and without the time to answer. Each does all that they have settled on in one go, e.g. they go, get down, and shoot, and weighs anew only after a shot or where something happens on which they did not count. So nobody goes back on themselves, and the Phase ends when nobody has anything left that is worth doing.

A side grows bolder with each Phase in which nobody is harmed, since two sides that watch the same ground would otherwise wait for each other for good. So does each Combatant who has had nothing to do, whatever the others of their side do meanwhile: after a Phase of that they go on toward the fight, so that nobody stays behind cover for long while others fight.

# Retreat of the Agents' side

Agents who are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat): when their side has grown too weak, measured by [Combat rating](combat.md#combatant-condition-in-a-combat) against the opponents it knows of. Whoever plays may cancel that retreat, and the Tactical AI then starts none for the rest of the fight.

# Strengths and weaknesses

The Tactical AI is strong by fighting together and not by knowing more than the other side. A Fire team comes into view as one, keeps opponents down while others go round them, stays out of the sight of those it knows of, and waits where it looks over the way by which they would come. A side of several Fire teams spreads out and comes from several sides.

It is weak against whoever stays unseen. It believes what its side last saw or heard, so an opponent who moved on is still looked for where they were, and one who comes from the side or from behind has more time before they are answered. No Combatant holds their fire until an opponent is near. And it weighs an Explosive by where everyone stands when it is sent, so one that is slow to burst may miss opponents who moved on, or harm its own side.

Each Fire team thinks for itself, so two of them seldom strike at the same moment, one that has gone far round has little help when it meets many opponents, and no Plan counts on an Explosive. A Forecast is rough besides: a shot that it counts on may turn out to be hidden, e.g. by one of its own side.

In a Phase it is stronger, since it has the time to weigh every Tile and need not guess. A Combatant steps out, shoots, and is back behind their cover in one Phase, and they go past the opponents while others keep these down. What it lacks there is foresight: it weighs this Phase and what the opponents may do in their next one, and nothing after that. So those who go round arrive one by one and not at the same moment, none goes ahead to draw the Reaction shots away from the others, and none opens the cover of an opponent so that the next one has a shot.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. Each of them that is a time, or a way between two Tiles, is in [Ticks](tactical-combat.md#play). A Tactical combat may be started with other numbers in their place, so that they are tried before they become content, and with a Decision trace.

## Values of a Combatant

How fast a Combatant answers, and what they make of a shot, a [Blow](tactical-combat.md#shots), or an Explosive.

| Property | Meaning |
| --- | --- |
| `reaction_delay` | How long after something happens a Combatant with `reflexes` of 100 answers it by a decision. Raise it, and everyone is slower to answer. |
| `unseen_reaction_delay` | The same where the opponent who brought it does not stand [in front](tactical-combat.md#line-of-sight) of the Combatant, at least `reaction_delay`. Raise it, and coming from the side or from behind pays more. |
| `rethink_time` | The longest time from one decision of a Combatant to their next, and how long they are not sent back to the Tile they just left. Raise it, and Combatants change their minds less often. |
| `hold_radius` | How far, in Tiles, a Holding Combatant may go from the Tile that they hold, and how near the Tile that a Stance names counts as there. |
| `open_shot_offence` | The least Damage rate of a Combatant against an opponent for that one to be Open to them. Raise it, and a Combatant sees to their own cover first more often. |
| `open_shot_distance` | How near, in Tiles, an opponent who is Open to a Combatant must be for an Open shot where that opponent does not look away. Raise it, and Combatants shoot more often before they see to their own cover. |
| `unspotted_weight` | How much hitting an opponent who is not [Spotted](tactical-combat.md#position-and-sight) counts, from 0 to 1. Raise it, and Combatants shoot more at where an opponent is only thought to be. |
| `suppression_value` | What each point of Suppression that a shot brings counts for, as health. Raise it, and Combatants shoot more at opponents they can hardly hit. |
| `stun_weight` | What each point of [Stun](tactical-strain.md#the-body) that a Blast or a [Blow](tactical-combat.md#shots) brings counts for, as health. |
| `focus_bonus` | The percent by which a target counts for more when another Combatant of the same side shoots at them. Raise it, and a side gathers its fire more on one opponent. |
| `friendly_fire_weight` | How much the chance that a shot hits somebody of the same side weighs against its Hit chance. Raise it, and Combatants shoot less often past each other, and more of their shots are Held Fires. |
| `cover_value` | What bringing down the cover of an opponent by a Blast counts for, as health. Raise it, and more Explosives are spent on opening cover. |
| `expected_burns` | How many burns an opponent whom the flames of a Blast would catch is reckoned to take. Raise it, and Explosives that set the ground on fire are preferred. |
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
| `search_reach` | How far ahead of those who help them the others go in a search, as a way. Raise it, and a side searches faster and less carefully. |
| `search_listen_time` | How long a Fire team that searches stands and listens until the next of it go on. |
| `lost_contact_time` | How long after an opponent was last seen or heard a side goes on fighting them, before it searches for them. Raise it, and a side waits longer for one who has gone. |
| `blind_fire_time` | How long after they were last seen or heard an opponent out of sight is still shot at, where nobody is to pass them meanwhile. Raise it, and more fire goes where nobody is any more, and gives away who shoots. |

# TODOs

- TODO (later): Plans of several Fire teams that are made for each other in a Simultaneous Tactical combat too, e.g. one that shoots while another goes round, and in both Combat modes two that go in at the same moment.
- TODO (later): A command that whoever plays gives to a whole Fire team, e.g. to go round by the left, and for which its Team leader then settles the Jobs.
- TODO (later): An [Explosive](tactical-combat.md#blasts) that a Plan counts on, e.g. one that goes into a room before the Fire team does, and a Plan in which nobody stands in the line of a shot of its own side.
- TODO (later): A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
- TODO (later): A Stance that engages from long range.
- TODO (later): A Stance with which a Combatant waits unseen and holds their fire until an opponent is near.
- TODO (later): How well a Combatant decides, as a value of the Combatant.
- TODO (later): A measure of how strong a side is that counts every [Attribute](attributes.md#glossary), in place of the Combat rating by which the Agents' side retreats, e.g. so that a side made for hand to hand is not taken for a weak one.
- TODO (later): A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant who goes round an opponent to strike them from behind.
- TODO (later): The least Hit chance at which a decision gives the [Shoot](tactical-combat.md#play). A decision gives it at any Hit chance, e.g. at one under 1%.
- TODO (later): A Combatant who gets away from an Explosive under way, one who breaks a Piece to open a way or a [Line of fire](tactical-combat.md#shots), and one who sets an Explosive.
- TODO (later): A [Use explosive](tactical-combat.md#play) weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side who has moved since.
