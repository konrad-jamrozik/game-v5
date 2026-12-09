# Tactics Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | TSIM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | The Tactics simulator screen of the graphical user interface: how it opens, the Drills it offers and the Combat maps it builds for them, the Tactics panel with its Tactician, Decisions, and AI values tabs, and what its Map view marks of the Tacticians and of a decision. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How a side fights is decided by its Tactician and by the Tile score of each Combatant, and in a large fight on a busy Combat map the two are hard to tell apart: why a Fire team bounds where it does, why a side never flanks, and why one Combatant falls back while another holds. The Tactics simulator is the screen on which the Game designer sets up one situation at a time on small ground built for it, watches both sides decide, forces them by Stances and orders, and reads back each decision, with the Tiles it weighed and why it settled where it did.

It is the Combat simulator V2 itself, with a Drill in place of the setup and of the Combat map select, and with the Tactics panel in place of the Combat panel, so every control and every mark of that screen works here as it does there. What it adds reads the Decision trace and the Tacticians that the operations of Tactical AI in the Session API return.

# Glossary

| Term | Definition |
| --- | --- |
| Tactics simulator | The screen of the GUI on which the Game designer sets up a Drill, watches how the Tactical AI of each side fights it, steers it, and reads why each [Combatant](../../mechanics/domain-model.md#combat) went where it went. |
| Drill | One situation that the Tactics simulator sets up: a [Combat map](../../mechanics/tactical-combat.md#combat-map), the Combatants of both sides with their [Tiles](../../mechanics/tactical-combat.md#combat-map), [Facings](../../mechanics/tactical-combat.md#position-and-sight), and [Stances](../../mechanics/tactical-ai.md#deciding), and whether the Tactical AI plays each side, chosen so that one behaviour of the Tactical AI, or a few, show. |
| Tactics panel | The part of the Tactics simulator that stands where the [Combat panel](combat-simulator-v2.md#glossary) of the [Combat simulator V2](combat-simulator-v2.md#glossary) stands, and that holds it in its Fight tab. |
| Decision marks | What the [Map view](combat-simulator-v2.md#glossary) marks of one decision of the [Decision trace](../../mechanics/tactical-ai.md#deciding): the Tiles it weighed best, the Tile it settled on, and its present Tile. |

# Opening the Tactics simulator

The Tactics simulator is a tool of the Game designer, as the Combat simulator V2 is, so the same gate hides both: the [Simulators dialog](main-menu.md#simulators) offers it while the settings Combat simulator V2 shown and [Dev mode](../../foundation/engine-contract.md#principals-and-access) on are on. A test reaches it with neither: an address whose query holds `tactics-simulator`, e.g. `?tactics-simulator`, opens the game at the Tactics simulator when the Session has no Current campaign.

The Tactics simulator has a close control, which shows the [Main menu](../../foundation/campaign-lifecycle.md#glossary) again. As on the Combat simulator V2, the Escape key never does.

# Layout

The Tactics simulator is laid out as the Combat simulator V2 is, with these differences:

- **Row of controls:** the title reads "Tactics simulator". The Combat map select, and the buttons of the [Map editor](combat-map-editor.md#glossary) and of the [Piece catalogue](piece-catalogue.md#glossary), are not shown, since a Drill brings its Combat map.
- **View switches:** two more, the [Fire teams](../../mechanics/tactical-ai.md#tactician) and the [Tactician](../../mechanics/tactical-ai.md#tactician) marks checkboxes of the Fight tab, stand after those of the Combat simulator V2.
- **Help:** the note also says what each tab of the Tactics panel holds, and what the Fire team lines, the Tactician marks, and the Decision marks show.

The Game designer watches the Tactical AI more than the ground, so the screen keeps view options of its own, in the [Global configuration](../../foundation/engine-contract.md#persisted-data) setting Tactics simulator view options. They hold what the view options of the Combat simulator V2 hold, with the Drill in place of the Combat map and of the teams, and also the tab of the Tactics panel, the Fire teams and the Tactician marks checkboxes, the Decisions select, and the AI values. Their [Game build defaults](../../foundation/engine-contract.md#persisted-data) are those of the Combat simulator V2 but for these, so that the screen opens ready to read the Tactical AI: the look of the Map view is mono colours, the Names checkbox is on, and the [Go to](../../mechanics/tactical-combat.md#play) marks select is at Tiles and [Paths](../../mechanics/tactical-combat.md#position-and-sight).

# Drills

Each Drill is built by the screen and is not content, and each but the last two builds its own Combat map, which is drawn as any Combat map is. A Drill names, for each Combatant, its side, its Weapon, its [current health](../../mechanics/agents-spec.md#combatant-attributes), its Tile, and its Facing, and for some its Stance. Each Combatant has the values with which a row of the setup of the Combat simulator V2 opens, but for those. The [Starting area](../../mechanics/tactical-combat.md#combat-map) of each side holds the Tiles of its Combatants and those around them, so that a Combatant is moved a little in [Placement](../../mechanics/tactical-combat.md#play). Drills that isolate one behaviour come first, and those of a larger fight follow:

| Drill | Ground | Sides | What it shows |
| --- | --- | --- | --- |
| Open ground | Bare floor, the sides 36 Tiles apart. | 4 Agents with rifles; 2 Enemies that [Hold position](../../mechanics/tactical-ai.md#deciding). | Advancing, the start of [Bounding overwatch](../../mechanics/tactical-ai.md#tactician), [Bounds](../../mechanics/tactical-ai.md#tactician) with no cover, Fire teams, and [Spacing](../../mechanics/tactical-ai.md#tile-score). |
| Cover field | Half-walls, [Sandbags](../../mechanics/tactical-combat.md#pieces), and short [Walls](../../mechanics/tactical-combat.md#pieces) spread over the ground between the sides. | As Open ground. | Bounds from [Sheltered Tile](../../mechanics/tactical-ai.md#tactician) to Sheltered Tile, and the body a Combatant takes behind cover. |
| Four rooms | One building in the middle, split into four rooms by inner Walls with [Doorways](../../mechanics/tactical-combat.md#pieces), with a [Door](../../mechanics/tactical-combat.md#pieces) and Walls with window on each outer side. | 4 Agents to the south; 2 Enemies that Hold position in the two north rooms. | The way round Walls, a [Lean](../../mechanics/tactical-combat.md#position-and-sight) past a corner, the [Field of fire](../../mechanics/tactical-ai.md#tile-score) through a window, and going from room to room. |
| Flank | A line of [Half-walls](../../mechanics/tactical-combat.md#pieces) behind which the Enemies kneel, a row of Sandbags facing it across open ground where the Bounds of the Agents stall, and a lane to the east, screened from the Enemies by a Wall, that leads round the end of the Half-walls. | 8 Agents in 2 Fire teams; 2 Enemies that Hold position. | A side that is [Pinned](../../mechanics/tactical-ai.md#tactician), its [Flanking Fire team](../../mechanics/tactical-ai.md#tactician) going round to the [Flank Tile](../../mechanics/tactical-ai.md#tactician), and the other half [Overwatching](../../mechanics/tactical-ai.md#deciding) meanwhile. |
| Doorway | A Wall across the whole ground with one Doorway in its middle. | As Open ground. | The way of the [Pathfinder](../../mechanics/tactical-ai.md#tactician), [Pull](../../mechanics/tactical-ai.md#tile-score) through one opening, and Spacing at it. |
| [Fall back](../../mechanics/tactical-ai.md#deciding) | Bare floor with a few Half-walls. | 4 Agents, 2 of them wounded below `fall_back_health_fraction`; 4 Enemies with machine guns that [Advance](../../mechanics/tactical-ai.md#deciding). | [Falling back](../../mechanics/tactical-ai.md#deciding) to the Starting area, the [Caution](../../mechanics/tactical-ai.md#tile-score) of the wounded, and a set Stance that keeps a wounded Combatant in the fight. |
| Village | Four small houses with Doors and windows, fences, hedges, and cars. | 8 Agents and 8 Enemies, all Advance. | Two sides in Bounding overwatch against each other on mixed ground. |
| Compound | The Combat map Compound of the [Game build](../../foundation/core-concepts.md#game-build-and-content). | 8 Agents; 6 Enemies that Hold position. | An assault on buildings that are held. |
| Town block | The Combat map Town block of the Game build. | 8 Agents and 8 Enemies, all Advance. | A larger fight among buildings. |

The Combatants of the last two Drills start where the seed places them in the Starting areas of their Combat maps.

# Tactics panel

The Tactics panel shows a part for each stage of a [Tactical combat](../../mechanics/tactical-combat.md#combat-map), as the Combat panel does, and its tabs stand at its top in the setup and from the fight on. The Panel button makes it narrow or hides it, as it does the Combat panel.

- **Setup:** two tabs, Drill and AI values. The Drill tab holds a select of the Drills, in the order of the table, with the line of what the Drill shows under it, then the Combatants of each side, one line each with its name, Weapon, current health over [effective max health](../../mechanics/agents-spec.md#combatant-attributes), and its Stance where the Drill sets one, then the Seed field and Place, as the setup of the Combat simulator V2 has them. Place starts the Tactical combat of the Drill with a Decision trace and with the AI values, and places each Combatant on its Tile with its Facing.
- **Placement:** as in the Combat simulator V2. Begin also makes each Set Stance input of the Drill, and the Set Tactical AI input for a side the Tactical AI does not play.
- **Fight and end:** four tabs, Fight, Tactician, Decisions, and AI values. The Fight tab holds the parts of the fight, or of the end, of the Combat panel, and its Sight part also holds the Fire teams checkbox, which the K key presses, and the Tactician marks checkbox, which the J key presses, both on when the screen opens.

Restart combat starts the same Tactical combat again with the AI values in force, so that one fight is tried under other numbers: the same Drill, seed, and Tiles, the same [Tactical inputs](../../mechanics/tactical-combat.md#play) of Begin, and none since.

## Tactician

What each Tactician has settled, and what it is about to settle, stands in one block for each side, the Agents' side first, and follows the fight, or the slider of the replay, from the state and from `getTacticians`:

- **Bounding overwatch:** before it starts, the least distance to an opponent against `bounding_overwatch_distance`, e.g. "Not yet: nearest opponent 31.0 Tiles, starts at 25". Once it has, which half makes the Bound, since when, how much of `bound_pause` has passed, and each Combatant it waits for, e.g. "Odd Fire teams bound since 412 TU · 8 of 10 TU · waits for Agent 3 to move, Agent 1 to raise".
- **Pinned:** the mean distance now, the mean at the end of each of its last Bounds, and what the next end of a Bound would judge, e.g. "Mean 12.3 now · 14.1, 13.0, 12.8, 12.5 · Pinned above 13.1".
- **Flanking:** its Flanking Fire teams, the flanked opponent, the Flank Tile, and the time it has left of `flank_time`, or "None".
- **Pathfinder:** its name and the Tile toward which the way left of the side leads.
- **Fire teams:** one row for each Fire team, with its number, its half, and its Combatants, the [Team leader](../../mechanics/tactical-ai.md#tactician) first and marked, each with its [Task](../../mechanics/tactical-ai.md#deciding). Pressing a row selects its Combatants [Able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat), so that a Stance or an order by pointer is given to that Fire team.
- **Tactician log:** the Tactician entries of the Decision trace for the side, the latest first, each with its time, e.g. "530 · Pinned: mean 13.4 above 13.1 · Flanking Fire teams odd, flank Soldier 2 toward (31, 12)".

## Decisions

Why a Combatant went to a Tile is read from the decision that sent it there. The Decisions tab holds:

- **Thinking:** a line for the selected Combatant: when it last decided, when its next decision falls due at the latest, and, while one is under way, how many of its [Candidate Tiles](../../mechanics/tactical-ai.md#deciding) it has weighed, e.g. "Decided at 552 · next by 752 · weighing 12 of 40".
- **Decisions select:** whose decisions are listed: Selected Combatant, at which it opens, Agents' side, [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat), or All.
- **List:** one line for each decision of the Decision trace, the latest first, with its time in [Ticks](../../mechanics/tactical-combat.md#play), its Combatant, its Task, why it fell due, how many Candidate Tiles it weighed, what it settled on with its [Tile score](../../mechanics/tactical-ai.md#tile-score), and the [Tactical order](../../mechanics/tactical-combat.md#play) it gave, e.g. "552 · Agent 3 · Bounding · Bound started · 14 Candidate Tiles · takes (12, 7) 1.02 over (10, 7) 0.71 · Go to (12, 7), Sprint step". A line that keeps the present Tile is in Text secondary. Pressing a line selects its Combatant, outlines the line in Accent, and shows its Decision marks and its detail; at the end it also moves the slider of the replay to its time. Pressing it again takes them away.
- **Detail:** for the pressed decision, one sentence that says why it settled where it did, e.g. "Takes (12, 7): its Tile score 1.02 exceeds 0.71 of its present Tile (10, 7) by 0.31, at least `commitment_margin` 0.20.", and a table of the five Candidate Tiles it weighed best, one row each with the Tile, the Tile score, Offence, Risk, Travel, Pull, Spacing, Shelter, Field of fire as it adds to the Tile score, and the body, e.g. "[Kneeling](../../mechanics/tactical-combat.md#position-and-sight), Lean east". The row of the Tile it settled on is marked in Accent, and that of its present Tile reads "present".

## AI values

The Game designer tries other numbers for the Tactical AI before they become content, as the Values tab of the [Shooting simulator](shooting-simulator.md#glossary) does for shooting. The AI values tab holds one row for each property of TacticalAiParameters, in the order of its table, each with its name, a number field, and a neutral Reset button that is enabled while the value differs from that of the Game build. A field takes only a value the property permits, and its tooltip says what the property means. Reset all and Copy as [GDR](../../foundation/core-concepts.md#game-build-and-content) text do what they do on the Values tab. The AI values stand for each Tactical combat that Place or Restart combat starts, and not for one under way.

# Map view marks

The Map view also marks what the Tacticians settle, so that a Bound and a way round are seen on the ground. In the fight and at the end, from `getTacticians`:

- **Fire team lines:** while the Fire teams checkbox is on, a line on the floor runs from each Combatant Able to fight to the Team leader of its Fire team, in its [Side colour](combat-simulator-v2.md#glossary), solid for the odd Fire teams and dashed for the even ones.
- **Tactician marks:** while the Tactician marks checkbox is on, the Tile toward which the way left of each side leads is outlined in its Side colour, and its Flank Tile, while it has one, is marked in Warning as a Go to mark is, with a dashed line in Warning from the flanked opponent to it.
- **Decision marks:** while a line of the Decisions tab is pressed, its five Tiles are tinted by their Tile scores as the Tile scores tint them, its present Tile is marked in Accent as a Go to mark is, the Tile it settled on is outlined in Text, and a line in Text runs to it from the Tile on which its Combatant stood when it decided. They stand in place of the tint of the Tile scores.

# TODOs

- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Tactics simulator.
- TODO (later): A Drill that the Game designer draws in the Map editor and saves.
