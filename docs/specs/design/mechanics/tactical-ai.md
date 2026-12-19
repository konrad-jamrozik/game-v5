# Tactical AI

| Metadata | Value |
| --- | --- |
| Spec ID | TAI |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What the Tactical AI pursues and weighs when it decides for the Combatants of a Tactical combat, how the work is divided between the Tactician of a side and each Combatant, what it may know, where it is strong and weak, the terms for all of these, and what the TacticalAiParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

In a [Tactical combat](tactical-combat.md#combat-map) every Combatant acts at the same time, so nobody can tell each of them what to do. The Tactical AI does, for both sides and by the same rules. Whoever plays the Tactical combat steers by the Stance of a Combatant, and overrides the Tactical AI where they give a Tactical order.

One number carries every choice of where to stand. The Tile score says, for a Tile a Combatant could stand on, what it would deal from there, less what it would take there and what getting there costs.

Combatants that each decide alone do not fight as one, so each side has a Tactician. It divides the side into small Fire teams, half of which make a Bound from cover to cover while the others are Overwatching. A Fire team that meets an opponent stays and shoots while another goes round it, and a side that knows of no opponent searches for one.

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
| Masked | Of an opponent, for a Combatant on a Tile: that one of the others of its side stands in the way of a shot at it, too high for the shot to pass over. | Blocked, naming an opponent; obstructed, naming an opponent |
| Offence | What a Combatant would deal from a Tile: its greatest Damage rate there, against an opponent that is not Masked. | Attack value |
| Exposure | What a Combatant would take on a Tile: the Damage rates against it there. | Danger, naming Exposure; threat |
| Caution | How much Exposure weighs against Offence for one Combatant. | Fear; aggression, naming Caution |
| Risk | What the Exposure of a Candidate Tile takes from its Tile score, weighed by the Caution of the Combatant. | Weighted Exposure; felt Exposure |
| Travel | What getting to a Candidate Tile takes from its Tile score. | Path cost |
| Pull | What a Candidate Tile gains for lying nearer to what the Task of the Combatant draws it toward. | Attraction |
| Concealed way | The way between two Tiles in which each [Step](tactical-combat.md#position-and-sight) counts for more the more opponents would have the Tile it goes to in sight, so that a side goes forward, round, and back where the opponents see it least. | Covered route; safe path |
| Spacing | What a Candidate Tile loses for each Combatant of the same side near it. | Crowding |
| Shelter | What a Candidate Tile gains for the cover it has against the opponents. | Cover bonus |
| Approach Tile | A Tile over which an opponent could come at a Combatant on a given Tile: one near that Tile and nearer than it to the nearest opponent. | Front, naming an Approach Tile |
| Field of fire | The share of the Approach Tiles of a Tile that a Combatant on it would see. | Sector; view, naming a Field of fire |

# Combatants the Tactical AI decides for

The Tactical AI and whoever plays a [Tactical combat](tactical-combat.md#combat-map) share the Combatants, and a Tactical order given by hand comes first. Each side has a Tactical AI of its own, which is on when the fight begins and can be turned off and on again. While it is on, it decides for each Combatant of its side that is [Able to fight](combat.md#combatant-condition-in-a-combat), is not [Unnerved](tactical-combat.md#state-of-a-combatant), and has no Tactical order given by hand. Whoever plays may also set the Stance of one Combatant or of a whole side, and so command it without giving each order.

The Tactical AI of a side knows what the side knows, and nothing that a side does not know changes what its Combatants do. It reckons with each opponent as the [Contact](tactical-combat.md#position-and-sight) that its side has of it shows it: where that opponent was last seen or heard, which way it then faced, and how badly hurt it was. An opponent that nobody has noticed or heard counts for nothing, however near it is.

# Stance and Task

A Stance is the command a Combatant has, and its Task is what it does right now to carry that command out. The two differ, e.g. a Combatant with Advance is Overwatching while the other half of the Fire teams of its side makes its Bound. Each Combatant has exactly one Stance and one Task at any moment of the fight.

Every Combatant has Advance unless its Stance was set, and every [Agent](domain-model.md#agency-and-agents) has Fall back while the [Agents' side is retreating](tactical-combat.md#end-of-a-tactical-combat). Its Task follows from its Stance, from what the Tactician of its side has settled, and from its wounds:

| Task | The Combatant that has it | Where it goes |
| --- | --- | --- |
| Advancing | One with Advance, before its side comes near the other. | Toward where it would see an opponent in range. |
| Bounding | One with Advance whose Fire team makes the Bound, or that has nothing to overwatch. | Toward where it would see an opponent in range. |
| Overwatching | One with Advance, while the other half makes its Bound. | Nowhere: it keeps its Tile, or goes to cover close by. |
| Flanking | One with Flank, or one with Advance in a Flanking Fire team. | Toward its Flank Tile. |
| Holding | One with Hold position. | Nowhere: it stays near where it came to have the Task. |
| Falling back | One with Fall back, or a badly wounded one. | Toward the Starting area of its side. |

A badly wounded Combatant draws back by itself while others of its side are fit to fight on. The last Combatants of a side fight on however wounded they are, so that a fight in which everyone left is wounded does not stand still with each side back in its Starting area. A Stance that was set keeps a wounded Combatant in the fight.

# Tactician of a side

A side fights as one only when something settles who goes with whom, by which way, whose Bound it is, and who goes round. The Tactician of a side settles these, and how many Explosives the Tactical AI may send. It gives no Tactical order: what it settles only changes the Tasks of the Combatants, which Tiles they weigh, and where they are drawn.

## Fire teams

A few Combatants that keep together are led by one of them: the Team leader weighs the ground for its Fire team, and the others weigh only Tiles near its choice. The Fire teams form two halves of like size, which go in turn in [Bounding overwatch](#bounding-overwatch), so every side has at least two.

Both halves must last. When nobody in one half goes forward any more, e.g. because all its Combatants fell or are Falling back, the Tactician divides the side into Fire teams anew, so that those who still go forward stand in both halves.

## Pathfinder

A side that takes one way stays together, so one Combatant finds the way forward for all that go forward. The Pathfinder is drawn at random from them.

## Search

A side that knows of no opponent must find one, and it looks first where one is likeliest to be: where its last Contact ended, or, while it has had none, where the other side started. Its Search Tile is the nearest Tile to that place that nobody of the side has looked at yet, so the search spreads from there over the [Combat map](tactical-combat.md#combat-map), and starts anew when it has found nobody anywhere.

The side goes toward its Search Tile as if an opponent stood on it. So a side that searches goes forward as one that attacks: together, from cover to cover, and one half at a time once it comes near. While it waits, the Combatants of a Fire team look every way between them.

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

## Explosive tokens

A side that sends all its Explosives at once has none left when they would count, so the Tactician spreads them over the fight by Explosive tokens, of which a large side holds more. A Tactical order given by hand neither needs nor spends one.

## Sheltered Tiles

Cover counts against those who shoot now and against the direction from which the other side comes. So a Sheltered Tile has cover against every opponent that would see a Combatant there, and also against the nearest one that does not see it yet, since one is likeliest to appear from there. An opponent far off does not count in that way, since cover against it would only hold the Combatant back from the fight.

Two more things decide what cover is worth. Only a Piece beside the Tile shelters, because one further off stops no shot once the opponent has walked up to it. And cover that hides everything serves nobody, so a Tile at the foot of a long [Wall](tactical-combat.md#pieces), from which a Combatant would see none of the ground the opponents would come over, is no Sheltered Tile, while one behind a window is.

# Decisions

A decision takes much work, so a Combatant does not think all the time. It decides when the plan of its last decision no longer holds, e.g. because it arrived, was shot at on its way, or has another Task, and otherwise now and then. The `reflexes` of a Combatant shorten the delay with which it answers what happens, and an opponent that comes from where the Combatant does not look is answered later.

A side thinks for one Combatant at a time, so that a fight never stalls on everyone deciding at once, and so that each decision reckons with those before it, e.g. no two Combatants of a side set off for the same Tile.

## Reactions

Between decisions a Combatant keeps to what the last one settled, i.e. where it stands and how it holds itself there, and answers what happens around it by few and quick checks. It strikes an opponent within its reach when that is worth more than a shot, shoots at the nearest opponent it can hit, sends an Explosive at one it sees and cannot shoot at, or at least turns toward the nearest one.

## Held Fire

One of the others of its side may come into the line of a shot after the decision that gave it, e.g. between two Fires of a [Burst](tactical-combat.md#shots). So the shot is weighed once more as it is made, and where it would endanger its own side for too little, it is a Held Fire. A shot ordered by hand is made all the same.

# Tile score

Where a Combatant should stand has many sides: what it could hit from there, what could hit it, how long it takes to get there, and where its Task sends it. The Tile score puts them into one number, in health per [Time Unit](tactical-combat.md#play), so that they are weighed against each other:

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

A decision first settles where the Combatant should be, and then what it does there. One that should be elsewhere goes there, and may send an Explosive first where that is worth more than any shot it has. One that stays weighs every way to do harm in one measure, the health it would take from the opponents over the time it needs:

- **A shot** is worth more at an opponent that another Combatant of its side shoots at, so that a side brings its opponents down one at a time, and less the likelier it hits somebody of its own side. The Suppression it brings counts too, so that a side keeps down the opponents it can hardly hit.
- **A [Strike](tactical-combat.md#play)** at an opponent within reach comes first where the Combatant is Ducking and so could not aim.
- **An [Explosive](tactical-combat.md#blasts)** is also worth the [Stun](tactical-strain.md#the-body) and the burns it brings, and the cover it breaks, since an opponent whose cover falls can be shot at at once. None is sent whose [Blast](tactical-combat.md#blasts) would harm one of its own side, or at an opponent that another Explosive of the side is already about to reach.

A Combatant with nobody to shoot at kneels with its weapon raised, and looks toward where the nearest opponent would come from, round a corner where there is one.

## Step type of a Go to

How a Combatant goes says how much it expects on the way. It creeps a Tile or two with its weapon raised while no opponent is in sight, runs in a Bound, on a way round, when it is Falling back, and wherever it would be shot at, and otherwise jogs. A side that searches does not run, so that it neither tires nor is heard from afar.

# Retreat of the Agents' side

Agents that are losing leave the fight by themselves, on the terms on which they leave a [Combat](domain-model.md#combat): when their side has grown too weak, measured by [Combat rating](combat.md#combatant-condition-in-a-combat) against the opponents it knows of. Whoever plays may cancel that retreat, and the Tactical AI then starts none for the rest of the fight.

# Strengths and weaknesses

The Tactical AI is strong by fighting together and not by knowing more than the other side. With several Fire teams it keeps opponents down while others move, goes round cover that it cannot shoot past, breaks cover with Explosives, and seldom crosses ground that is watched.

It is weak against whoever stays unseen. It believes what its side last saw or heard, so an opponent that moved on is still looked for where it was, and one that comes from the side or from behind has more time before it is answered. Nor does it lay an ambush, since no Combatant holds its fire until an opponent is near. And it weighs an Explosive by where everyone stands when it is sent, so one that is slow to burst may miss opponents that moved on, or harm its own side.

# TacticalAiParameters

How the Tactical AI weighs things is content, so that its behaviour is tuned without a change of rule. One [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalAiParameters, in `tactical_ai_parameters.yaml`, bundles its numbers. Each of them that is a time, or a way between two Tiles, is in [Ticks](tactical-combat.md#play). A Tactical combat may be started with other numbers in their place, so that they are tried before they become content, and with a Decision trace, so that why the Tactical AI decided as it did is read after it acted.

| Property | Meaning |
| --- | --- |
| `reaction_delay` | How long after something happens a Combatant with `reflexes` of 100 answers it by a decision or a Reaction. Raise it, and everyone is slower to answer. |
| `unseen_reaction_delay` | The same where the opponent that brought it does not stand [in front](tactical-combat.md#line-of-sight) of the Combatant, at least `reaction_delay`. Raise it, and coming from the side or from behind pays more. |
| `rethink_time` | The longest time from one decision of a Combatant to its next, and how long it is not sent back to the Tile it just left. Raise it, and Combatants keep to their plans longer. |
| `decision_interval` | The least time from one decision of a side to its next. Raise it, and a side, above all a large one, takes longer until each of its Combatants has decided. |
| `reach_time` | The longest time that getting to a Candidate Tile may take. Raise it, and a Combatant looks farther afield for a better Tile. |
| `most_candidate_tiles` | How many Tiles the Rough score picks as Candidate Tiles, besides the one a Combatant stands on and the one it is going to. Raise it, and each decision finds better Tiles and takes more work. |
| `fire_team_size` | The most Combatants of a Fire team. Raise it, and a side goes forward in fewer and larger groups. |
| `team_radius` | How far, in Tiles, from the Tile of its Team leader the others of a Fire team look for a Tile. Raise it, and Fire teams spread out more. |
| `hold_radius` | How far, in Tiles, a Holding Combatant may go from where it came to have that Task. |
| `bounding_overwatch_distance` | How near, in Tiles, an opponent must be for a side to start Bounding overwatch, for a Combatant to have something to overwatch, and for the nearest opponent to count for a Sheltered Tile before it would see it. Raise it, and a side goes over from walking together to going from cover to cover farther from the fight. |
| `bound_reach` | The longest way that one move of a Bound may lead. Raise it, and Combatants cross more ground between two stops. |
| `bound_pause` | The least time that a Bound lasts. Raise it, and a side goes forward more slowly. |
| `bound_detour` | How much farther from what the Task draws it toward a move of a Bound may end than it started, where it ends on a Sheltered Tile. Raise it, and a Combatant goes farther out of its way for cover. |
| `bound_harm_share` | How much harm a Combatant that has just stopped accepts on the way of its next move of a Bound, as a share of its [current health](agents-spec.md#combatant-attributes). Raise it, and Combatants cross watched ground more readily. |
| `bound_patience` | How long a Combatant stands still until it accepts twice that harm; it goes on accepting more at the same pace. Raise it, and Combatants wait longer before they cross watched ground. |
| `firing_position_offence` | The least Offence for which a Combatant that goes forward stops and shoots, the least that it must deal to an opponent for that one to be Open to it, and the least Offence that cover must offer for one in the open to go to it without weighing whether to. Raise it, and Combatants walk on past poorer shots. |
| `flank_angle` | How far round a Flank Tile lies, in degrees, from those that have the flanked opponent Under fire, as that opponent sees it. Raise it, and Flanking Combatants come more from behind, but find a Flank Tile less often. |
| `flank_reach` | The longest Concealed way that a Flanking Fire team takes, or the longest way, however the opponents watch it, where the Fire team was Stalled. Raise it, and Fire teams go round by longer and more watched ways. |
| `stalled_time` | How long a Fire team shoots from where it stands before it can be Stalled. Raise it, and a side that gets nowhere is slower to start going round. |
| `stalled_offence` | The most that a Combatant of a Stalled Fire team would deal to an opponent it has Under fire. Raise it, and Fire teams leave better shots behind to go round. |
| `flank_time` | How long a Flank Tile stands before those on their way to it give it up. |
| `flank_halt_distance` | How near, in Tiles, an opponent other than the flanked one ends a way round when a Flanking Combatant would see it, and how near one that is Open to a Combatant must be for an Open shot where it does not look away. Raise it, and Flanking Fire teams are stopped more easily, and Combatants shoot more often before they see to their own cover. |
| `flank_look_time` | How often the Tactician looks for a way round for each Fire team. Raise it, and a side is slower to start going round. |
| `least_explosive_tokens` | The fewest Explosive tokens a side holds when the fight begins, however small it is. |
| `combatants_per_explosive_token` | For how many of its Combatants a side holds one Explosive token when the fight begins, where that gives more than `least_explosive_tokens`. Raise it, and a large side sends fewer Explosives at a time. |
| `explosive_token_time` | How long after the [Release](tactical-combat.md#blasts) of an Explosive its Explosive token comes back. Raise it, and a side spreads its Explosives over a longer time. |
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
| `unspotted_weight` | How much hitting an opponent that is not Spotted counts, from 0 to 1. Raise it, and Combatants shoot more at where an opponent is only thought to be. |
| `suppression_value` | What each point of Suppression that a shot brings counts for, as health. Raise it, and Combatants shoot more at opponents they can hardly hit. |
| `stun_weight` | What each point of [Stun](tactical-strain.md#the-body) that a Blast or a [Blow](tactical-combat.md#shots) brings counts for, as health. |
| `focus_bonus` | The percent by which a target counts for more when another Combatant of the same side shoots at it. Raise it, and a side gathers its fire more on one opponent. |
| `friendly_fire_weight` | How much the chance that a shot hits somebody of the same side weighs against its Hit chance. Raise it, and Combatants shoot less often past each other, and more of their shots are Held Fires. |
| `cautious_reach` | The most [Steps](tactical-combat.md#position-and-sight) of a way that a Combatant with no opponent in sight creeps, as [Cautious steps](tactical-combat.md#position-and-sight). |
| `body_offence_share` | The share, from 0 to 1, of the most it could deal on a Tile that a Combatant must deal [Kneeling](tactical-combat.md#position-and-sight) and without a [Lean](tactical-combat.md#position-and-sight) to stay so. Raise it, and Combatants stand up and lean out for smaller gains. |
| `cover_value` | What bringing down the cover of an opponent by a Blast counts for, as health. Raise it, and more Explosives are spent on opening cover. |
| `expected_burns` | How many burns an opponent that the flames of a Blast would catch is reckoned to take. Raise it, and Explosives that set the ground on fire are preferred. |

# TODOs

- TODO (later): A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
- TODO (later): A Stance that engages from long range.
- TODO (later): A Stance with which a Combatant waits unseen and holds its fire until an opponent is near.
- TODO (later): How well a Combatant decides, as a value of the Combatant.
- TODO (later): A measure of how strong a side is that counts every [Attribute](attributes.md#glossary), in place of the Combat rating by which the Agents' side retreats, e.g. so that a side made for hand to hand is not taken for a weak one.
- TODO (later): A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant that goes round an opponent to strike it from behind.
- TODO (later): The least Hit chance at which a decision gives the Shoot. A decision gives it at any Hit chance, e.g. at one under 1%.
- TODO (later): A Combatant that gets away from an Explosive under way, one that breaks a Piece to open a way or a [Line of fire](tactical-combat.md#shots), and one that sets an Explosive.
- TODO (later): A Use explosive weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side that has moved since.
