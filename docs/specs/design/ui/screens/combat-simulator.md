# Combat Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | CSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Combat simulator is for, which questions about a Tactical combat it answers, how a Combat map is chosen for one, why its Map view and its Combat panel work as they do, how its Map view draws the Pieces, the Combatants, the Blasts, and the marks of a fight, and what the Demolition simulator is for. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Tactical combat](../../mechanics/tactical-combat.md#combat-map) is decided by where things stand, so it cannot be judged from a table of numbers: the Game designer has to see the ground. The Combat simulator is the screen that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in three dimensions, from any side, as the place where Tactical combat is built and tried.

What must be read off the screen is where a Combatant can pass, see, and take cover. So its Map view draws each Piece as what it is, e.g. a wall of brick, and cuts down the walls that would hide a floor. A Tactical combat is set up, fought while the Game designer looks on and steers, and played back on that same view, which also shows what a Combatant sees and why they go where they go.

It is an unfinished tool of the Game designer, hidden until it is asked for. The Player plays or watches a Mission on the [Mission Screen](mission-screen.md), made of the same parts. A part of it, the [Quick Combat Simulator](quick-combat-simulator.md), is for [Quick combats](../../mechanics/quick-combat.md#glossary). [Combat Map Editor](combat-map-editor.md) and [Piece Catalogue](piece-catalogue.md) work on its Map view, so that both show the ground as it looks in a fight.

# Glossary

| Term | Definition |
| --- | --- |
| Combat simulator | The screen of the GUI that shows a [Combat map](../../mechanics/tactical-combat.md#combat-map) in the Map view, and on which the Game designer builds and tries [Tactical combat](../../mechanics/tactical-combat.md#combat-map). |
| Demolition simulator | The screen of the GUI on which one [Combatant](../../mechanics/domain-model.md#combatants), whom nobody fights, [uses Explosives and Rail weapons](#demolition-simulator) wherever the Game designer points, to show how the [Pieces](../../mechanics/tactical-combat.md#pieces) of a [Combat map](../../mechanics/tactical-combat.md#combat-map) break. |
| Rail weapon | The Rail gun or the Rail minigun, which [only the Demolition simulator has](#what-the-game-does-not-have): each of its shots goes through every [Piece](../../mechanics/tactical-combat.md#pieces) on its way and leaves a hole in it. It is no [Weapon](../../mechanics/combat.md#weapon), since the [Game build](../../foundation/core-concepts.md#game-build-and-content) has neither. |
| Map selection | The screen over the Combat simulator on which the Game designer [chooses the Combat map](#map-selection). |
| Map view | The drawing of one Combat map in three dimensions, which the Game designer turns, zooms, and moves. |
| Crown | A part of a [Tile object](../../mechanics/tactical-combat.md#pieces) whose PieceMaterial, as the variant of its [Piece](../../mechanics/tactical-combat.md#pieces) puts it in place, stops no shot, and that reaches out over the [Tiles](../../mechanics/tactical-combat.md#combat-map) around those the Tile object fills, e.g. the leaves of a tree, which stand over the trunk that stops a shot. |
| Side colour | The colour by which the Map view and the Combat panel tell what belongs to one side, e.g. the clothes of its Combatants: one for the Agents' side and another for the Enemies' side. |
| Combat panel | The part of the Combat simulator in which the Game designer sets up a Tactical combat, lets it run, and steers it by [Tactical inputs](../../mechanics/tactical-combat.md#play). |
| Selection | The [Combatants](../../mechanics/domain-model.md#combatants) of one side who are selected together and are given an [order by pointer](#fight) together; one of them is the selected Combatant, of whom the screen shows more than of the others. |
| PoV view | The drawing of the Tactical combat from the point of view of the selected Combatant, [over their weapon](#pov-view), with the [Firing cone](../../mechanics/tactical-combat.md#shots) of the shot they aim. |
| Help dialog | The dialog that explains the screen in words and [in pictures](#help-dialog), as a whole or for one mark of the Map view alone. |
| Combatant menu | The menu that a click of the secondary mouse button on a Combatant opens. It tells what they do at the moment and how far they are with it, what their [Job](../../mechanics/tactical-ai.md#plan) is, what they carry, what holds them back, and what they do in a [Phase](../../mechanics/combat.md#combat-rounds-and-results), and opens their [PoV view](#pov-view). |

# Opening the Combat simulator

The Combat simulator is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

The Escape key never closes the screen, since it empties the Selection and may be pressed once too often.

# Both kinds of Combat

A team should be tried in both kinds of [Combat](../../mechanics/combat.md#combat-rounds-and-results) without being set up twice. So the Combat simulator has both, and the Game designer switches from one to the other at any time before a fight. Both take the same teams, the same [Combat map](../../mechanics/tactical-combat.md#combat-map), and the same seed.

What each kind shows is a different matter. In a [Quick combat](../../mechanics/quick-combat.md#glossary) nobody stands anywhere, so [its part](quick-combat-simulator.md) has no Map view. All that follows here is about [Tactical combat](../../mechanics/tactical-combat.md#combat-map).

# Layout

The ground is what is judged, so the Map view has the screen, and everything else takes as little of it as it can. The Combat panel can be made narrow or hidden, and what runs a fight and switches the marks of the Map view stands apart from it, so that a fight is run and read with the Combat panel hidden. A legend names what is marked on the Combat map beside its colour, and no Piece, since what a Piece is shows on the Map view.

Like every [tool of the Game designer](../visual-design.md#tools-of-the-game-designer), the screen is designed for a wide monitor. Some of its parts also serve the Player, who may have only the [Reference window](../visual-design.md#glossary). The [Screen limit](../visual-design.md#glossary) shows here how they look at that size.

## Help dialog

A mark on the Map view is recognized by its look, so the Help dialog shows each mark as the Map view draws it, with what it tells beside it, rather than describe its look in words. A mark of several colours is shown in each, and one that changes its colour with a value at several values from the least to the greatest. Beside each stands what shows it, so that nobody who sees a mark there has to search for its control. What is done with the pointer and the keys is told there too, so that no other part of the screen spends a line on them.

The question what a mark means comes up over one mark, and the whole Help dialog is much to search for the answer, so the help of one mark can be opened alone. The help of the symbols of the [Tasks](../../mechanics/tactical-ai.md#deciding) also says when a Combatant has each Task.

A Tactical combat that runs is paused while the Help dialog is open, since nobody sees it.

## View options

How the Game designer looks at a fight seldom changes, so the screen opens as it was last left, in every later [Session](../../foundation/core-concepts.md#campaign-and-session). One [Global configuration](../../foundation/engine-contract.md#persisted-data) setting holds what every control of the screen that says how a fight is set up or looked at was last set to, and no such control is left out of it. What the [Game build](../../foundation/core-concepts.md#game-build-and-content) no longer has is dropped from it, e.g. a [Combatant archetype](../../mechanics/attributes.md#glossary) that was taken out of the content.

# Map selection

There are many [Combat maps](../../mechanics/tactical-combat.md#combat-map), and the name of one does not tell what a fight on it is like. So the Map selection shows them all at once, each from above with both of its [Starting areas](../../mechanics/tactical-combat.md#combat-map), and tells of each what decides the choice: how large it is, how many [Enemies](../../mechanics/domain-model.md#combatants) fight there and of which EnemyArchetypes, how many Agents can be sent, and how well its ground suits a fight.

The Game designer mostly looks for the Combat map of one [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). So the Combat maps of the Missions come first, each under its Mission, and all others come after them, e.g. those that the Game designer [made](combat-map-editor.md#custom-combat-maps).

With a Combat map the Game designer can also take the Enemies of its Mission, which gives the fight that the Player meets there. The sides that were set up change only when that is asked for, because the same sides may be tried on one Combat map after another.

# Map view

The Map view shows the whole Combat map as a model seen from outside, so that the Game designer reads its rooms, its openings, and its cover at a glance.

## Drawing of the Pieces

The Game designer judges a fight by its ground, and reads the ground soonest where it looks like what it is, yet must also see exactly what the rules read, and what the screen marks on the ground. So the Map view has three looks, and the Look button steps through them:

- **Textured:** each [Piece](../../mechanics/tactical-combat.md#pieces) is drawn in the shapes of the parts of its [PieceKind](../../mechanics/tactical-combat.md#piecekind), a `box` with flat sides and a `cylinder` and an `ellipsoid` round, so that nothing round is drawn in steps, e.g. the wheel of a car, a barrel, or the crown of a tree. Each part shows the `pattern` of its [PieceMaterial](../../mechanics/tactical-combat.md#piecematerial) in its `color`, e.g. courses of red brick. The ground of each [Tile](../../mechanics/tactical-combat.md#combat-map) shows the PieceMaterial that the `ground` of the [CombatMap](../../mechanics/tactical-combat.md#combatmap) gives it, which blends into the ground beside it, and buildings have roofs.
- **Flat colours:** each Piece is drawn as the [Voxels](../../mechanics/tactical-combat.md#combat-map) that `getPieceVoxels` returns for its kind, each in the plain `color` of its PieceMaterial, and the ground of a Tile in the plain `color` of its own, with no pattern and no roof. So the Game designer compares what is drawn with what stops a shot.
- **Mono colours:** each Piece is drawn in the shapes of the textured look, all in Mono piece, and the ground of every Tile in Mono ground, with no pattern and no roof. Only the light of the sun tells one side of a Piece from another. So nothing on the ground competes with what the screen marks on it, e.g. the [Line of sight](#sight) shade and the [Go to marks](#symbols), and the figures stand out in their Side colours.

In every look the variant of a Piece puts its PieceMaterials in place, a PieceMaterial whose `pattern` is `glass`, `window`, or `wire_mesh` is seen through, bare ground is a plain floor, one sun and the sky light the Combat map, the sun casts soft shadows on the floor, and the floor shows the grid of Tiles as thin lines while the Grid checkbox is on.

| What | Drawn as |
| --- | --- |
| Roof | A `flat` roof is a slab over its Tiles with a low rim, and a `gable` roof two slopes that meet in a ridge along its longer side. Each lies on top of the walls under it, in the `pattern` and the `color` of its PieceMaterial. A roof is drawn in the textured look, while roofs are shown and [walls are not cut down](#walls-cut-down). |
| Crown | Drawn in every look while Crowns are shown. While they are hidden, neither it nor its shadow is drawn, and the rest of its Piece stands as it is, e.g. the whole trunk of a tree, so that the floor and the Combatants under the trees are seen. |
| [Open Door](../../mechanics/tactical-combat.md#position-and-sight) | The Voxels of the kind it is once opened, and its leaf swung open against the [Edge piece](../../mechanics/tactical-combat.md#pieces) beside it. |
| [Starting area](../../mechanics/tactical-combat.md#combat-map) | Diagonal stripes on the floor of its Tiles, in a grey slightly tinted with the Side colour of its side, so that it is taken for no other tint: one for the Agents' side and another for the [Enemies' side](../../mechanics/combat.md#condition-and-strength-in-a-fight). |

The Map view draws the rules to scale: a Voxel is a cube of one fifteenth of a metre, a figure is as high as the 27 Voxels of a standing [body](../../mechanics/tactical-combat.md#bodies), and a shot ends at the point at which the rules end it. So a shot is seen to pass what it passes, e.g. under a table, and to end on what it hits.

A Piece is drawn only where its [Voxel columns](../../mechanics/tactical-combat.md#combat-map) stand. Where some are broken, its shape is cut along those that stand, in flat faces darkened by soot, so that a gap is seen to be a gap, and a Piece that fell is gone. A roof breaks with what is under it: what lies of it within the `breach_radius` of a [Blast](../../mechanics/tactical-combat.md#blasts) is drawn no more. What a Blast broke lies on the floor as rubble, which looks like the PieceMaterial it was, and the floor around the [Blast point](../../mechanics/tactical-combat.md#blasts) is scorched. Rubble and scorch stay until the Tactical combat is dropped, and act on nothing.

## Camera

The camera never distorts the ground: it draws without perspective, so that a Tile has the same size wherever it lies and distances compare across the Combat map. It looks down along the diagonal of a cube, i.e. at the isometric angle, and is turned around the Combat map, moved over it, and zoomed, but never tilted.

## Walls cut down

A wall of a building hides the floor behind it from a camera that looks down at a slant, and the floor inside a building is what the Game designer needs to read. A Tile is indoors when every way from it to the rim of the Combat map crosses an Edge piece whose [top](../../mechanics/tactical-combat.md#pieces) is higher than a standing body, e.g. a Wall, a Door, or a [Doorway](../../mechanics/tactical-combat.md#pieces) with its lintel. While walls are cut down, each such Edge piece is drawn cut down to a stub 0.3 metres high while the Tile on its side away from the camera is indoors, and follows the camera as it turns. No other Piece is ever cut down, e.g. a [Half-wall](../../mechanics/tactical-combat.md#pieces) or [Sandbags](../../mechanics/tactical-combat.md#pieces). What is indoors follows the Pieces as they stand, so a room that a Blast opens to the rim is indoors no more. While walls are cut down, no roof is drawn.

# Combat panel

A Tactical combat is tried where its ground is seen, so the Combat panel stands beside the Map view, and the Map view is where its [Combatants](../../mechanics/domain-model.md#combatants) are placed, followed, and told what to do. The Combat panel follows how far the Tactical combat has come: the setup, [Placement](../../mechanics/tactical-combat.md#play), the fight, and its end. The Combat map cannot be changed under a Tactical combat that has been set up on it.

## Setup

Who fights is set before where they stand. Each Combatant of either side is of one [Combatant archetype](../../mechanics/attributes.md#glossary), and any two can be set against each other, whichever side they were made for. A Combatant comes with all that their Combatant archetype has, so an [Agent](../../mechanics/domain-model.md#agency-and-agents) comes as an average new one. How many Missions an Agent has survived since, which raises their [Attribute levels](../../mechanics/attributes.md#glossary), and the Weapon, the Armor, the [Explosives](../../mechanics/tactical-combat.md#blasts), the [Health](../../mechanics/attributes.md#glossary) that each has left, and their [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant) can then be changed for them alone. A whole side is filled at once from a [TacticalCombatTeam](../../mechanics/attributes.md#tacticalcombatteam), or the [Enemies' side](../../mechanics/combat.md#condition-and-strength-in-a-fight) with the Enemies of a Mission.

The Attribute level of a kind of Combatant is tried for all of that kind at once, so that the Game designer tunes a Combatant archetype and not one Combatant. Only a Combatant of a TacticalCombatTeam that has a level of its own keeps it. What is changed there belongs to [the Variant that is tried](main-menu.md#the-variant-that-is-tried).

How the two sides measure up should be seen while they are set up, and before anybody fights. So two things follow every change of the teams at once, as if the two sides met on a Mission: the [Combat ratings](../../mechanics/combat.md#condition-and-strength-in-a-fight) of both sides, and the [Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary). There are odds only against the Enemies of a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), on its Combat map.

One seed gives one fight: it decides where the Combatants start and how the fight goes. The seed moves on after each Tactical combat, so that the next one starts from other Tiles and goes otherwise. The Game designer may also have a Tactical combat in [Plain view](../../mechanics/tactical-detection.md#glossary), and chooses its [Combat mode](../../mechanics/tactical-combat.md#play), so that the same sides are tried on the same ground both ways.

### Many Tactical combats

Luck decides much in a single fight, and the odds only estimate how a Tactical combat ends. So the Game designer can also have the two sides fight many Tactical combats, each with a seed of its own, and is told how many of them the Agents win. They are fought in the background, with the [Tactical AI](../../mechanics/tactical-ai.md#layers-of-command) on both sides, so that nobody has to watch them.

Each of them can still be watched. With its seed, the Tactical combat that is set up here is the very same fight. Once the teams, the Combat map, or anything else on which a fight depends is changed, none of them counts any longer.

## Placement

Placement is done by hand on the Map view, where the [Starting areas](../../mechanics/tactical-combat.md#combat-map) are seen, and opens with each Combatant on the Tile that the seed drew for them.

## Fight

A Tactical combat runs by itself, so the Game designer lets it run at a chosen speed, stops it where something is worth a look, and steers it. Where the rules cannot be worked out that fast, e.g. in a fight of a hundred Combatants, the fight runs slower, and the screen still answers at once.

A side is steered as a whole, by the [Stance](../../mechanics/tactical-ai.md#deciding) of all its Combatants, by the retreat of the Agents' side, or by turning its [Tactical AI](../../mechanics/tactical-ai.md#deciding) off. The Combatants of the Selection are steered alone, by a Stance, which [may say where](../../mechanics/tactical-ai.md#stances-that-say-where), or by an order by pointer, i.e. a [Tactical order](../../mechanics/tactical-combat.md#play) given by pointing at a Tile or at an opponent on the Map view. What was taken over is given back to the Tactical AI in the same way.

In a [Turn-based](../../mechanics/tactical-combat.md#play) Tactical combat the Game designer plays a side by turning its Tactical AI off: each [Phase](../../mechanics/combat.md#combat-rounds-and-results) of it then waits for orders and lasts until the Game designer ends it. An order is carried out at once, also while others are still being shown, and what it spends does not come back. So the [Time left](../../mechanics/tactical-combat.md#play) of each Combatant always shows, and each order says beforehand what it would take of it.

- **No order by accident:** whoever only watches a fight must not take a Combatant over by a stray click, so orders by pointer are given only once the Game designer has turned them on.
- **A place is pointed at:** "hold that house" is said by pointing at the house, so a Stance that names a Tile is chosen first and then given by a click on that Tile, one time. The way of each Combatant there is seen at once, before anybody moves, also while the fight is stopped.
- **Seen before it is given:** what an order would bring is shown on the Map view and in words before it is given: the [Path](../../mechanics/tactical-combat.md#position-and-sight) and its time, who would see the Combatant on that Tile and how likely their own shots from there would hit, and what a [Blast](../../mechanics/tactical-combat.md#blasts) there would break and whom it would harm. The shots are reckoned by what the side of the Combatant knows.

Most of what is worth a look in a fight is a question that the ground answers, so the Map view shows the answers, and the Combat panel tells the same of the selected Combatant in numbers:

| Question | What answers it |
| --- | --- |
| Why does a Combatant go where they go? | What their [Fire team](../../mechanics/tactical-ai.md#tactician) is about, what their [Job](../../mechanics/tactical-ai.md#plan) in that is, and the whole way that they have settled on. |
| Whom can a Combatant aim at, and who can aim at them? | Their [Line of sight](../../mechanics/tactical-combat.md#position-and-sight) and their [Sight lines](../../mechanics/tactical-combat.md#position-and-sight). |
| What does a shot meet? | The outline of every [Voxel](../../mechanics/tactical-combat.md#combat-map) of the Pieces and of the Combatants, as the [Shooting simulator](shooting-simulator.md#layout) draws it. |
| Is a Combatant's next shot worth making? | How wide the shot may go, drawn on the ground, and the PoV view, in which it shows how much of the target stands out of cover, how much of that the [Firing cone](../../mechanics/tactical-combat.md#shots) covers, and how much the [Aim](../../mechanics/tactical-combat.md#shots) has gained and has still to gain. |
| What does each side know of the other? | The [Contacts](../../mechanics/tactical-combat.md#position-and-sight) of both sides beside where their opponents are, or the fight as one side knows it. |
| What is each Combatant about, and what has the fight done to them? | The symbols over them and the bars under them. |
| What does a Combatant spend their Time left on? | Their Combatant menu, which lists all they do with the time that the last Phase of their side gave them, what each part of it costs, and what of it is still to come. |
| What is a side as a whole about? | The Stance of each side and the [Plan](../../mechanics/tactical-ai.md#plan) of each of its Fire teams, above the Map view. |
| Who was told to do what? | The [Plans and Jobs](#plans-and-jobs) marked on the ground, from what a whole side is to do down to each of its Combatants. |
| What has happened? | The [Tactical log](../../mechanics/tactical-combat.md#play), which stays readable while the fight goes on, and from which the Combatants of an entry are found on the Map view. |

Each side acts on its Contacts and not on where its opponents are, so a fight is understood only where both are seen, and the Combat panel and the Combatant menu always tell everything. A side sees what an opponent does and not what they are about to do. So while the Map view shows what one side knows, it shows nothing of an opponent that only the side of that opponent could know, e.g. where they are going or how much [Morale damage](../../mechanics/tactical-strain.md#the-nerve) they have. Shots and Blasts are shown whoever made them. The PoV view shows each opponent as the side of its Combatant knows it, whatever the Map view shows, since the Combatant acts on nothing else.

## End and replay

A Tactical combat is worth watching again, at its end and while it is still fought: why a side lost, or is losing, shows in how the fight went. So the fight and its end offer a replay, moved by a slider, in which the Map view and the Combat panel show the fight as it stood at any moment so far and answer the same questions as in the fight. A fight that has not ended is steered only at its latest moment: while an earlier one shows, no [Tactical input](../../mechanics/tactical-combat.md#play) is made, since what has happened stays as it was, and the replay stops at the latest moment, so that the fight goes on only when it is told to. The replay can be moved by as little as a [Tick](../../mechanics/tactical-combat.md#play), so that what takes less than a [Time Unit](../../mechanics/tactical-combat.md#play) is seen, e.g. the flight of a round.

In a [Turn-based](../../mechanics/tactical-combat.md#play) Tactical combat what counts is who does what in which [Phase](../../mechanics/combat.md#combat-rounds-and-results), not how long it takes to show. So there the run controls go by what is done: one takes the fight to the end of the Phase at once, one takes it back to the start of the Phase, and one finishes at once what the selected Combatant does next, i.e. all of their way, or one [Fire](../../mechanics/tactical-combat.md#shots), [Blow](../../mechanics/tactical-combat.md#shots), or [Release](../../mechanics/tactical-combat.md#blasts). At the latest moment of a fight they let it go on that far. Only the smallest steps of time stay beside them, for a close look at one moment.

The end does not cut the fight off: the Map view plays on for a moment, so that what the last [Fire](../../mechanics/tactical-combat.md#shots) brought is seen, e.g. a Combatant collapsing. During the fight and at its end, the same Tactical combat can be begun again as it stood right after Placement, so that the same fight is watched or steered again, or with another seed, so that the same Combatants fight from the same Tiles and it goes otherwise.

## Combatants on the Map view

A Combatant must be told from the ground and from the other side at a glance, and their [Facing](../../mechanics/tactical-combat.md#position-and-sight) must read from wherever the camera stands. Each is the figure of a person on its Tile, with a head, a torso, arms, legs, and boots, clothed in the Side colour of its side, and it holds its weapon in its hands. What it wears and holds is read off the figure:

- **Armor:** the more [effective armor](../../mechanics/combat.md#damage-and-armor) a Combatant has, the more the figure wears: plain clothes and a bare head, then a vest and a helmet, then plates on its limbs, and at the most a closed helmet.
- **Weapon shape:** the weapon has the shape of its kind, by the `shot` of its Weapon, e.g. a pistol, a rifle with a sight, a machine gun, or a laser rifle, whose lens glows in the colour of its beam.

Each Combatant of the Selection stands in a ring on the floor in Accent, and the selected Combatant in a thicker one.

The [bodies](../../mechanics/tactical-combat.md#bodies) of the rules are made from this figure, so that a shot hits what is seen. The Implementation's script `npm run bodies:generate` makes them: for each way a Combatant holds themselves and each figure they can be, the Voxels whose middle lies in that figure as it stands still in that way, without the weapon. The Implementation keeps what the script makes, and a test of it fails while the two differ.

What a Combatant does is seen on their figure, so that the fight is read off the Map view:

- **Step and [Rotation](../../mechanics/tactical-combat.md#position-and-sight):** a figure goes from the Tile it leaves to the Tile it goes to over the time of its [Step](../../mechanics/tactical-combat.md#position-and-sight), and turns over the time of its Rotation. Its gait tells its [Step type](../../mechanics/tactical-combat.md#position-and-sight). At a [Cautious step](../../mechanics/tactical-combat.md#position-and-sight) it walks with its knees bent and its weapon raised and level, its upper body still. At a [Standard step](../../mechanics/tactical-combat.md#position-and-sight) it jogs, leaning forward, with both feet off the floor between paces. At a [Sprint step](../../mechanics/tactical-combat.md#position-and-sight) it runs, leaning far forward with its arms pumping, a long weapon in one hand. Its legs follow the ground it has covered since it stood, e.g. one pace to a Tile at a Standard step, so a pace need not end with a Step.
- **Weapon:** while the weapon is lowered the figure holds it low, a long one across its body and a short one at its side. While it is raised the figure holds it level at the height of its shoulders, pointing along its Facing, a long one against its shoulder and a short one in both hands ahead of it. At the hip, from which it makes a [Hip shot](../../mechanics/tactical-combat.md#shots), the figure holds it level beside its waist, a long one in both hands and a short one in one, so that this shot is told from every other at a glance. It swings up over a [Raise](../../mechanics/tactical-combat.md#shots) and down over a [Lower](../../mechanics/tactical-combat.md#shots).
- **Kneeling and [Lean](../../mechanics/tactical-combat.md#position-and-sight):** a [Kneeling](../../mechanics/tactical-combat.md#position-and-sight) figure is down on one knee, higher where it [kneels up](../../mechanics/tactical-combat.md#bodies). One that is [Lying low](../../mechanics/tactical-combat.md#state-of-a-combatant) kneels in the same way, but sits on its heel with its upper body bent low over its weapon, and no part of it reaches into the Piece it hides behind. A figure goes down over its Kneel and comes up over its Stand up. A figure with a [Lean](../../mechanics/tactical-combat.md#position-and-sight) bends its upper body and its weapon out past the [Edge](../../mechanics/tactical-combat.md#combat-map) it leans across, over its Lean out, and comes back over its Lean back.
- **Aim:** while [Aim lines](#sight) are on, a faint line runs from the weapon to the [Aim point](../../mechanics/tactical-combat.md#shots) over the [Aim](../../mechanics/tactical-combat.md#shots), with two fainter lines beside it that open from the weapon by the [Firing cone](../../mechanics/tactical-combat.md#shots) to either side, so that they are seen to close as the Aim narrows it.
- **Fire:** the weapon flashes at its muzzle and lights the floor around it for a moment, and the shot flies to the point at which it ends: a round with a streak for a kinetic shot and a beam for an energy shot, the two kinds that the [shots of the Quick combat replay](quick-combat-replay.md#shots) tell apart by the `shot` of the Weapon, in the colours they have there. A shot that hits a Combatant ends at them, throws sparks from them, and shakes them. One that a Piece or the ground stops ends there in a small puff of dust, and one that nothing stops flies on to the rim of the Combat map. A [Fire](../../mechanics/tactical-combat.md#shots) of several shots shows each of them. The faint line a round leaves behind is gone within 2 Time Units. A hit that takes armor or Health also makes the Combatant it hit flash: their whole figure turns toward one colour, white where the hit took only armor and Health flash where it took Health, and fades back over 8 Time Units. The flash is the stronger the greater the share the hit took of the armor, or of the Health, that the target had before it, e.g. a hit that takes all their armor turns them full white, and one that takes a tenth of their armor only faintly.
- **Recover:** the weapon kicks back at the [Fire](../../mechanics/tactical-combat.md#shots) and comes forward again over the [Recover](../../mechanics/tactical-combat.md#shots).
- **Refill:** over a [Refill](../../mechanics/tactical-combat.md#shots) the figure looks down at the weapon at its hip, and its free hand goes from the weapon to the belt and back, so that who cannot shoot for now is seen at once.
- **Release:** over its [Release](../../mechanics/tactical-combat.md#blasts) the figure does what the `delivery` of the Explosive says: it throws with one arm, it lifts a tube to its shoulder and launches from it, or it goes down and sets the Explosive on the floor.
- **[Blow](../../mechanics/tactical-combat.md#shots):** the figure turns to the Combatant it strikes, draws its weapon back, thrusts it ahead as the Blow takes effect, and comes back within 3 Time Units. A Blow that takes armor or Health makes the Combatant it hits flash as a shot does.
- **Fallen:** a Combatant who ceases to be [Able to fight](../../mechanics/combat.md#condition-and-strength-in-a-fight) goes limp and falls as a person would, so that no two lie alike. Their fall starts at the moment they are seen to be struck: one whom a shot fells stands until the round that is drawn reaches them. What left them so throws them: a shot or a Blow pushes them away from the Combatant who made it, and a Blast away from its Blast point, the harder the more Health it took or the more [Stun](../../mechanics/tactical-strain.md#the-body) it added, and they topple the way they are pushed, e.g. onto their back when shot from in front. Their joints bend only as far as a person's do, and their legs stay nearly straight, so that the legs lie together and are never splayed or folded under them. The Combatant drops, tumbles, and slides over the floor until they come to rest, perhaps on another Tile, and they do not pass through a Piece that stands. They lie there darkened, and their weapon falls from their hands and lies where it lands. One who comes to is up on one knee on their Tile again. Where the body comes to rest acts on nothing, and its fall follows from the time, so that the slider of the replay, a pause, and every Speed show the same fall at the same moment.

What a shot and a Blast sound like is said by the [Tactical combat Sounds](../sounds.md#tactical-combat-sounds).

While the Combat panel shows Placement or the fight, a click on the Map view acts, and a drag moves the [camera](#camera), but where it draws a [Selection box](#orders-by-pointer). In the fight and at its end, a click of the secondary mouse button on a Combatant opens their Combatant menu. The pointer is read on the floor: the Tile under the pointer is the one whose floor the pointer is over. The figure of a Combatant counts as their Tile: while the pointer is over the figure of a Combatant Able to fight, the Tile under the pointer is the Tile of that Combatant, also where the figure is seen over the floor of another Tile, and where figures stand behind each other, it is the Tile of the one nearest to the camera. While a Combatant is selected, the Escape key empties the Selection and leaves the screen open.

## Blasts on the Map view

A Blast changes the ground, so it must be seen to: where it burst, how far it reached, and what it left. The Map view shows each Explosive from its Release to its Blast, the Blast, and the flames it leaves, by the `blast` of the Explosive:

| `blast` | Under way | Blast |
| --- | --- | --- |
| `frag` | A small dark ball that flies in an arc, hops once where it lands, and lies there. | A white flash, a short fireball that turns to grey smoke, many sparks, and dust that rolls out over the floor. |
| `incendiary` | A small can that flies in an arc. | A low burst of orange flame that spreads flat over the floor, with embers, little smoke, and no dust. |
| `rocket` | A rocket that flies straight along its line, with a flame at its tail and a trail of smoke. | A larger fireball under a rising column of flame and smoke, with sparks, dust, and embers. |
| `charge` | A pack that flies in an arc and lies on the floor with a light that blinks, the faster the nearer its Blast. | The largest fireball, under a tall column of flame and thick smoke, with two rings on the floor and a flash over the whole Map view. |
| `flash` | A slim, pale can that flies in an arc. | A wide white flash without a fireball, over the whole Map view, with sparks, two rings on the floor, and white smoke. |

- **Size:** the fireball of a Blast is as wide as its `breach_radius`, and a ring runs out over the floor from the Blast point to its `blast_radius`, so that what it broke and whom it reached are read off its size. A `flash` breaks nothing, so its size, its light, and its shake go by its `blast_radius` instead, and it leaves no soot.
- **Light and shake:** a Blast lights the Pieces and the figures around it for a moment, and shakes the camera, the more the greater its `breach_radius`. The camera stays still while the system asks for reduced motion.
- **Breaking:** the Voxel columns that a Blast breaks, and what it breaks of a roof, fly from the Blast point as chunks that look like their PieceMaterial, fall, tumble, and come to lie as rubble. The Voxel columns that stand just beyond its `breach_radius` are darkened by soot, the more the nearer they are.
- **Glass:** glass does not outlast a Blast near it. Every Voxel within the `blast_radius` whose PieceMaterial has the `breaks_as` of `glass` shatters into specks and is drawn no more, which changes nothing for the rules.
- **Harm:** a Blast or a burn that takes armor or Health makes the figure flash as a hit does.
- **Flames:** flames stand over each [Burning Tile](../../mechanics/tactical-combat.md#blasts), with smoke and embers rising from them and a light that flickers on what is near. They die down over the last 15 Time Units for which the Tile burns, and the floor stays scorched.

In the [replay](#end-and-replay) of a Tactical combat the Map view shows the Pieces, the rubble, the scorch, the Explosives under way, and the flames as they stood at the time of the slider.

## Fight on the Map view

A fight is watched on the Map view, so what is ordered, what is seen, and what each Combatant is about are drawn there, on the floor, between the Combatants, and over and under their figures.

### Orders by pointer

What is selected and what an order would bring is marked on the ground before the order is given, and the order itself once it is:

- **Selection box:** the box drawn around the Combatants to select is a thin outline in Accent over a faint Accent fill.
- **Path:** the [Path](../../mechanics/tactical-combat.md#position-and-sight) of the selected Combatant to the Tile under the pointer is drawn as a line on the floor.
- **Order:** the Tile that the [Go to](../../mechanics/tactical-combat.md#play) of each Combatant of the Selection names is marked on the floor in Accent, as a [Go to mark](#symbols) is.
- **Outlook:** on the Tile under the pointer, each side of the Tile on which a Piece stands that [stops a shot](../../mechanics/tactical-combat.md#pieces) is marked by a bar along its [Edge](../../mechanics/tactical-combat.md#combat-map), as high as the [top](../../mechanics/tactical-combat.md#pieces) of that Piece, and no higher than a standing body.
- **Blast:** while an Explosive is to be sent, a ring on the floor around the [Blast point](../../mechanics/tactical-combat.md#blasts) marks the `breach_radius` in Accent, and a thinner one the `blast_radius` in Danger. Each [Voxel column](../../mechanics/tactical-combat.md#combat-map) that would break is tinted in Danger, and each Tile that would burn in Warning.

### Sight

Whom a Combatant can aim at, and who can aim at it, starts with who has whom in sight, so the Line of sight is a shade on the ground and a Sight line a line between two Combatants.

Only the Tiles in sight are shaded: what lies behind a Combatant, and what a Piece hides from them, have no shade. The shade is in Sight, over whatever else the floor shows, and it must stand out on every floor of the [textured look](#drawing-of-the-pieces), so a black line runs along each Edge between a shaded Tile and one that is not. The shade looks the same whatever else the Map view shows, so that any other tint is read through it.

| Whose Line of sight | Tiles shaded |
| --- | --- |
| Selected Combatant | Each [Tile in sight](../../mechanics/tactical-combat.md#position-and-sight) of the selected Combatant, the more opaque the greater their [Detection chance](../../mechanics/tactical-detection.md#glossary) there for somebody whose [Stealth](../../mechanics/attributes.md#the-twelve-attributes) is as high as their own [Perception](../../mechanics/attributes.md#the-twelve-attributes) and who makes a [Standard step](../../mechanics/tactical-combat.md#position-and-sight) in the open: from 12% opacity at a chance of 0% evenly to 50% at 100%, so that the shade shows how far and how wide they notice others. While the pointer is over the Tile of another Combatant, the Line of sight of that Combatant is shaded in place of it. |
| Agents' side, Enemies' side | Each Tile in sight of a Combatant of that side, the more opaque the more of them have it in sight: 40% for one, 50% for two, 60% for three, and 70% for four or more. |

Each Sight line of the selected Combatant is drawn as a line at the height of the shoulders between the two Combatants, in one of three looks that tell who has whom in sight:

| Who has whom in sight                                  | Line                          |
| ------------------------------------------------------ | ----------------------------- |
| Each has the other in sight                            | A thick line in Text.         |
| Only the selected Combatant has the other in sight     | A thin line in Positive.      |
| Only the other Combatant has the selected one in sight | A thin dashed line in Danger. |

The Firing cone of the selected Combatant shows how wide their next shot may go. It is drawn as the [Shooting simulator](shooting-simulator.md#firing-cone-and-hit-chance) draws it on its Map view: from their Weapon voxel to an Aim point, lines at the Firing cone to either side, dashed lines at half of it, and a faint fill between, in Accent. Beside their figure stand the Firing cone in degrees and the [Hit chance](../../mechanics/combat.md#combat-rounds-and-results) of the shot.

### PoV view

How good a shot is shows best from behind the weapon: how much of its target stands out of cover, and how much of that its Firing cone covers. So the PoV view draws the Tactical combat in perspective from the Weapon voxel that the selected Combatant has with their weapon raised, in the look of the Map view, with every wall at its full height, every roof shown, and the figure of that Combatant left out. It stays there while they make a [Hip shot](../../mechanics/tactical-combat.md#shots), which is seen to leave from below.

- **Aiming:** from the start of an [Aim](../../mechanics/tactical-combat.md#shots) to the end of the [Recover](../../mechanics/tactical-combat.md#shots) after it, the PoV view looks at the [Aim point](../../mechanics/tactical-combat.md#shots). Over it stand the circles and the cross of the [Sights view](shooting-simulator.md#firing-cone-and-hit-chance), at the Firing cone that a Fire in this Tick would have, so that they narrow as the Combatant aims and widen with each Fire. It then shows 20° from its top edge to its bottom edge, whatever the distance, so that the circles of two Combatants compare.
- **Not aiming:** otherwise it looks the way the figure is turned, level, and shows 60° from its top edge to its bottom edge, with no circle. It comes round from one look to the next in a moment, and never jumps.
- **Progress of the shot:** the head of the PoV view has a line that reads the [Shot type](../../mechanics/tactical-combat.md#shots) and how far the shot has come: during the Aim how much of its time has passed and how much is left, over a bar that fills with the share that has passed, and during a Fire which of its Fires it makes. The line keeps its place while there is nothing to read in it, so that the picture never moves.
- **Aim circles:** how much the Aim has gained, and how much is still to come, says whether a Shot type is worth its time. So two more circles may be shown around the Aim point during an Aim: that of the Firing cone as the Aim started, and that of the Firing cone that the first Fire will have. Each of the three is labelled with what it is and its Firing cone in degrees, e.g. "Start 8.1°", "Now 4.3°", and "Fire 2.0°".
- **[Line of fire](../../mechanics/tactical-combat.md#shots):** a shot may hit anybody in its way, and cover hides only a part of most bodies. So every [Voxel](../../mechanics/tactical-combat.md#glossary) of the other Combatants that faces the selected Combatant may be shown in one of four [colours](../visual-design.md#colours): whether it is of their opponents or of their own side, and whether a straight line from their Weapon voxel reaches it. A Voxel that no such line reaches shows through what is in the way, be it a Piece or somebody else, so that the view tells how much of a body is in cover and where to find the rest of it. All Combatants whom the PoV view shows are coloured and not the target alone, so that a shot that would hit somebody of the own side is seen before it is made.

### What each side knows

The Map view shows everything, or what one side knows:

| What is shown | Combatants on the Map view |
| --- | --- |
| Everything | Each as they are. |
| What the Agents' side knows, What the Enemies' side knows | Each of that side as they are. Of the other side, each who is [Spotted](../../mechanics/tactical-combat.md#position-and-sight) as they are, and each who is not as the Contact of them shows them, half see-through and with their weapon lowered. One of whom the side has no Contact is not shown while they are Able to fight. |

A question mark in the Side colour of its Combatant, turned to the camera and seen through walls, marks each Contact of a Combatant who is not Spotted. While everything is shown, it stands over the Tile that the Contact shows, in a thin ring on the floor, and a dashed line on the floor leads from there to where the Combatant is. While what one side knows is shown, it stands over the figure of the Contact.

### Symbols

What each Combatant is about is told on the Map view in symbols, in bars, in a mark on the floor, and in an outline. Of a Combatant who is not Able to fight they show nothing but their name and, while they are [Unconscious](../../mechanics/tactical-combat.md#state-of-a-combatant), the symbol of that and the bar of their [Stun](../../mechanics/tactical-strain.md#the-body). What a shot takes shows in them only once the round that is drawn reaches the Combatant, so one whom it fells keeps their symbols, bars, and outline until then.

A thin bar, the Health bar, stands under the figure of each Combatant, turned to the camera and seen through walls, so that the harm a Combatant has taken is read off the Map view. It is filled from the left by the share of their Health that they have left, in the colour that share has on the [Danger scale](../visual-design.md#danger-scale), with the share it falls short of as the severity and Positive as the neutral end. Over it, a thinner bar in white is filled by the share that their [current armor](../../mechanics/combat.md#damage-and-armor) is of their effective armor; a Combatant whose effective armor is 0 has none.

In a Turn-based Tactical combat a thin bar in Positive bright below the Health bar is filled by the share of a whole Phase that the Combatant has as Time left, so that who can still answer with a [Reaction shot](../../mechanics/tactical-combat.md#shots) is seen before anybody crosses their view.

A fight wears on a Combatant in more ways than the Health they have lost tells. So thin bars of the same kind, the Strain bars, stand below the Health bar, each only while it tells something:

| Strain bar | Shown while | Filled by the share that | Colour |
| --- | --- | --- | --- |
| Energy | It is below 90% of the [Energy capacity](../../mechanics/tactical-strain.md#the-body), or the Combatant is [Winded](../../mechanics/tactical-combat.md#state-of-a-combatant). | The [Energy](../../mechanics/tactical-strain.md#the-body) is of the Energy capacity. | Beam, and Danger while the Combatant is Winded. |
| [Morale damage](../../mechanics/tactical-strain.md#the-nerve) | It is above 0. | The [Morale damage](../../mechanics/tactical-strain.md#the-nerve) is of the [Nerve threshold](../../mechanics/tactical-strain.md#the-nerve), and full from there on. | Text. |
| [Composure damage](../../mechanics/tactical-strain.md#the-nerve) | It is above 0. | The [Composure damage](../../mechanics/tactical-strain.md#the-nerve) is of the [Ducking threshold](../../mechanics/tactical-strain.md#the-nerve), and full from there on. | Warning. |
| Stun | It is above 0. | The Stun is of the Health they have left. | Accent. |

The name of a Combatant stands under their figure, below their bars where they have any, on a dark ground, turned to the camera and seen through walls, so that who is who is read off the Map view.

The symbol of their [Task](../../mechanics/tactical-ai.md#deciding) stands over the head of each Combatant, on a dark disc, turned to the camera and seen through walls. The colour of the symbol tells what the Combatant does with their weapon: Text while their weapon is lowered, Warning while it is at the hip or raised and they attack no one, and Accent while they shoot or strike, i.e. over their Aim, their Fire, their Recover, and their [Blow](../../mechanics/tactical-combat.md#shots).

| Task                                                    | Symbol                                 |
| ------------------------------------------------------- | -------------------------------------- |
| Advancing                                               | An arrow.                              |
| Overwatching                                            | An eye.                                |
| Flanking                                                | An arrow that bends round to one side. |
| Holding                                                 | A shield.                              |
| [Falling back](../../mechanics/tactical-ai.md#deciding) | An arrow that points back.             |

Where every Combatant of a side Able to fight has the same [Stance](../../mechanics/tactical-ai.md#deciding), the line above the Map view names it beside a symbol: the symbol of [Advance](../../mechanics/tactical-ai.md#deciding) is that of [Advancing](../../mechanics/tactical-ai.md#deciding), the symbol of [Flank](../../mechanics/tactical-ai.md#deciding) that of [Flanking](../../mechanics/tactical-ai.md#deciding), the symbol of [Hold position](../../mechanics/tactical-ai.md#deciding) that of [Holding](../../mechanics/tactical-ai.md#deciding), and the symbol of [Fall back](../../mechanics/tactical-ai.md#deciding) that of Falling back. The line also names the [Plan kind](../../mechanics/tactical-ai.md#plan) of each of its Fire teams, with the side by which one goes round its opponents.

What holds a Combatant back says more of them than their Task, so another symbol stands in the place of that of their Task while they are [Ducking](../../mechanics/tactical-combat.md#state-of-a-combatant), [Unnerved](../../mechanics/tactical-combat.md#state-of-a-combatant), or Unconscious, and while they reload. One who is Unnerved has the symbol of what they do:

| What holds them back                                          | Symbol                                 | Colour  |
| ------------------------------------------------------------- | -------------------------------------- | ------- |
| Ducking                                                       | An arrowhead pressed down onto a line. | Warning |
| A [Reload](../../mechanics/tactical-combat.md#play)           | A magazine under an arrow up.          | Warning |
| [Freezing](../../mechanics/tactical-strain.md#the-nerve)      | A snowflake.                           | Danger  |
| [Fleeing](../../mechanics/tactical-strain.md#the-nerve)       | Two chevrons that point back.          | Danger  |
| [Firing wildly](../../mechanics/tactical-strain.md#the-nerve) | Strokes to every side.                 | Danger  |
| Unconscious                                                   | Two letters Z.                         | Text    |

A triangle stands beside the place of the Task symbol for the [Exposure](../../mechanics/tactical-ai.md#harm) of each Combatant on the Tile they stand on. Its severity is the share of the Health the Combatant has left that the [Exposure](../../mechanics/tactical-ai.md#harm) would take in 20 Time Units, at most 100%. The triangle has the colour of that severity on the [Danger scale](../visual-design.md#glossary), and its opacity runs from 40% at a severity of 0% to 100% at a severity of 100%. A Combatant with an Exposure of 0 has none.

The Tile that the Go to of each Combatant names is marked on the floor in the Side colour of their side, fully opaque and outlined in black, so that it stands out on every floor of the textured look. The Path from the Combatant to that Tile is a thin line on the floor in the same colour. Where the Combatant follows their [Job](../../mechanics/tactical-ai.md#plan), the mark stands on the Tile to which they have settled to go, and the line follows their whole way there. The mark of the Go to of each Combatant of the Selection stays in Accent.

With the whole Combat map in view a figure is small, and a tree or a wall may hide it or look much like its clothes. So a bright outline runs around the figure and the weapon of each Combatant Able to fight, in Agents' outline for the Agents' side and in Enemies' outline for the [Enemies' side](../../mechanics/combat.md#condition-and-strength-in-a-fight), two [colours](../visual-design.md#colours) that nothing else on the Map view has. The outline is as wide on the screen at every zoom, has a thin black rim, and is seen through walls, roofs, and trees, where it alone shows the figure. The figure that stands for a Contact has one too. The [PoV view](#pov-view) draws none, since it shows what its Combatant could see.

The Combatants whom a chosen entry of the Tactical log names are marked, e.g. the shooter and the target of a Fire: four corners of a frame in Accent stand around the figure of each, turned to the camera and seen through walls, and pulse, and their name stands under it.

### Plans and Jobs

A side that goes about its opponents together looks like a crowd in which each runs somewhere, unless it is seen who was told to do what. So what each [layer of command](../../mechanics/tactical-ai.md#layers-of-command) has settled is marked on the ground, in the Side colour of the side:

- **Jobs:** under each Combatant stands what they are there for, by their [Job kind](../../mechanics/tactical-ai.md#plan), and under each [Team leader](../../mechanics/tactical-ai.md#tactician) also the Plan of their Fire team. A dashed line leads from one who pins an opponent to that opponent. One who goes round an opponent has their way drawn as a line, and the Tile at the end of it outlined.
- **Fire team lines:** a line on the floor runs from each Combatant Able to fight to the Team leader of their Fire team.
- **Tactician marks:** the [Goal Tile](../../mechanics/tactical-ai.md#plan) of each Fire team that has one, and the [Search Tile](../../mechanics/tactical-ai.md#tactician) of a side that searches, are outlined.

Each of the three is shown and hidden by itself. While the Map view shows only what one side knows, it shows none of the other side.

# Demolition simulator

How the ground breaks is shown best with no fight around it. The Demolition simulator is the Combat simulator with nothing in it but one [Combatant](../../mechanics/domain-model.md#combatants) and a [Combat map](../../mechanics/tactical-combat.md#combat-map). The Game designer puts the Combatant on any free [Tile](../../mechanics/tactical-combat.md#combat-map), chooses what they use, and points at where to use it. The screen opens with the Combatant in place and the time running, so that it can be shown at once to somebody who does not know the game.

What happens there is a [Tactical combat](../../mechanics/tactical-combat.md#combat-map) by the rules, so that an [Explosive](../../mechanics/tactical-combat.md#blasts) of the Game build does there what it does in a fight, and the Combatant must be near enough to use it. What would end the show is taken away: nothing harms the Combatant, their Explosives never run out, no opponent is seen, and the Combat map is made whole again whenever the Game designer asks for it.

## What the game does not have

The Combatant also has what nobody in the game has, so that the Game designer sees how it would break the ground before they decide whether it belongs in the game. None of it is a [GDR](../../foundation/core-concepts.md#game-build-and-content), and no fight knows it.

- **Elerium grenade and Elerium bomb:** two Explosives with a larger [Blast](../../mechanics/tactical-combat.md#blasts) than any of the Game build. The Blast of the Elerium bomb is the larger one. Both show the Elerium that glows in them, so that nobody takes them for an Explosive of the Game build.
- **Rail weapons:** the Combatant fires at the pointer for as long as the mouse button is held, so that the Game designer cuts through a building by moving the pointer. A shot goes through everything to the rim of the Combat map and leaves a round hole in each Piece on its way, while a shot of a Weapon is stopped by a Piece and breaks nothing. The Rail gun fires seldom and makes a wide hole with each shot, and the Rail minigun fires fast and makes a narrow one with each. What is heard of them is made while it plays and has no audio file, so it is no [Sound](../sounds.md#glossary) of the [Sound set](../sounds.md#sound-set).

A hole is smaller than what the rules can break, which is a whole [Voxel column](../../mechanics/tactical-combat.md#glossary). If a shot broke whole Voxel columns, it would cut a slice out of a wall from its top to the floor, and nobody would see where it went through. So the Demolition simulator keeps the holes by itself, [Voxel](../../mechanics/tactical-combat.md#glossary) by Voxel. What nothing holds up any more falls, e.g. the crown of a tree whose trunk was shot through. The rules learn of a Voxel column once nothing of it is left. An Explosive breaks whole Voxel columns here too, as it does in a fight.

No rule knows the [roofs of a Combat map](../../mechanics/tactical-combat.md#combatmap), so in a fight only a Blast opens a roof, and the rest of it stays up when the walls under it are gone. Here it comes down with them, because a roof that hangs in the air would hide what is broken and look wrong.

# TODOs

- TODO (decide): Which of the three models that [Elerium models](https://claude.ai/artifact/RWviudAmGPDoUe2b4MXsNu) shows the Elerium grenade and the Elerium bomb of the [Demolition simulator](#what-the-game-does-not-have) get, and whether Elerium glows green. The Caged crystal, which glows green, is in the Demolition simulator until then, and is recommended.
- TODO (later): Making a new Combatant archetype in the setup, and not only changing one of the Game build.
- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat simulator.
- TODO (later): A fight that stops by itself at the moments at which steering it is worth most, e.g. when an opponent comes into view or when a Combatant falls.
