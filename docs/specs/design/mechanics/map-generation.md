# Map Generation

| Metadata | Value |
| --- | --- |
| Spec ID | MAPGEN |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The Map generator: the Biomes and their GDRs, the Generation methods and Parcel kinds by which it lays out and fills a Combat map, the Map score by which it keeps the best of its Drafts, and how it remakes a rectangle of Tiles of a Combat map to fit the ground around it. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Combat map](tactical-combat.md#combat-map) drawn by hand takes an hour, and the Game designer wants many to fight on, so the Map generator makes them, from three layers that each change alone. A Biome, which is content, says what a kind of place looks like, e.g. a desert village: its ground, [Pieces](tactical-combat.md#pieces), Walls, and roofs, each for the Site where it goes. A Generation method says how the ground divides into roads and Parcels; the four follow the ways in which tactics games build their maps, from equal squares of map blocks to irregular districts, so that they are compared on one Biome. A Parcel kind says what one Parcel becomes, e.g. a Building with rooms and a roof, under every method alike.

No method gets every map right, so a generation makes several Drafts and keeps the one with the best Map score, which measures what makes ground worth fighting on: room between the sides, several ways across, cover along them, and as much cover for one side as for the other. The same Parcel kinds remake part of a Combat map to fit the ground around it, e.g. a plaza where a building stood.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Map generator | What makes a [Combat map](tactical-combat.md#combat-map), or remakes a rectangle of [Tiles](tactical-combat.md#combat-map) of one, from a Biome, a Generation method or a Parcel kind, and a Map seed. |  |
| Biome | A kind of place that a generated Combat map shows, e.g. a desert village: the ground, the Pieces, the Walls, and the roofs that the Map generator uses there, each for its Sites. | Theme; tileset |
| Generation method | One of the four ways in which the Map generator divides a Combat map into roads and Parcels: Mosaic, Subdivision, Districts, or Scatter. | Algorithm, naming a Generation method |
| Parcel | A part of a Combat map that the Map generator fills as one place, of one Parcel kind. | Lot; plot |
| Parcel kind | What a Parcel becomes: a Road, a Building, a Yard, Open ground, or a Plaza. |  |
| Site | Where in a Parcel a [Piece](tactical-combat.md#pieces) or a ground [PieceMaterial](tactical-combat.md#piecematerial) goes, e.g. the Roadside of a Road. |  |
| Map seed | A whole number from 1 to 999999 that decides every random outcome of a generation. |  |
| Draft | One of the Combat maps that the Map generator makes in one generation, of which it keeps one. | Candidate, naming a Draft |
| Map score | A number from 0 to 100 that says how well a Combat map suits a fight, from its Separation, Lanes, Sheltering share, and Evenness. |  |
| Separation | The fewest Tiles of a way from one [Starting area](tactical-combat.md#combat-map) of a Combat map to the other. |  |
| Lanes | How many ways lead from one Starting area of a Combat map to the other without sharing a Tile, up to 4. |  |
| Sheltering share | The share of the open Tiles of a Combat map, or of part of one, beside a Piece that shelters. |  |
| Evenness | How alike the Sheltering shares of the two halves of a Combat map are, each half the one nearer a side's Starting area. |  |

# Biomes

Each Biome is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) Biome, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout), with the purpose of a [CombatMap](tactical-combat.md#combatmap). Where an entry of a list of a Biome is drawn, each entry is a random outcome with the [Probability](../foundation/numbers.md#glossary) of its `weight` over the sum of the `weight` of the entries it is drawn from.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Biome, e.g. "Desert". It is non-empty text. |
| `parcels` | How often each Parcel kind other than the Road is drawn: a list of entries, each with the `kind`, `building`, `yard`, `open_ground`, or `plaza`, and its `weight`, a whole number from 1. |
| `road_width` | How many Tiles wide a road is, not counting its Roadsides: a whole number from 2 to 8. |
| `roadside_width` | How many Tiles of Roadside run along each side of a road: a whole number from 0 to 3. |
| `ground` | The ground of each Site that has ground: a list of entries, each with the `site`, the `material`, the identifier of a PieceMaterial that covers `ground`, and its `weight`, a whole number from 1. Each such Site has at least one entry. |
| `walls` | The looks of the outer [Walls](tactical-combat.md#pieces) of a Building: a list of entries, each with the `variant`, the `id` of a variant of the [Wall](tactical-combat.md#pieces) or `standard` for the Wall without one, and its `weight`, a whole number from 1. |
| `inner_walls` | The looks of the Walls between the rooms of a Building, as `walls` gives those of its outer Walls. |
| `roofs` | The roofs of a Building: a list of entries, each with the `shape`, `flat` or `gable`, the `material`, the identifier of a PieceMaterial that covers `roof`, and its `weight`, a whole number from 1. |
| `pieces` | The Pieces of each Site that has Pieces: a list of entries, each with the `site`, the `kind`, the identifier of a [PieceKind](tactical-combat.md#piecekind), the `variant`, the `id` of one of its variants or `standard` for the kind without one, and its `weight`, a whole number from 1. A Piece of an entry without a `variant` shows the kind without a variant or one of its variants, each as often, and one of the Facade or the Entrance shows the variant of the Walls of its Building. An entry of a Site of [Tile objects](tactical-combat.md#pieces) names a kind of Tile object, one of the Entrance a kind of [Door](tactical-combat.md#pieces), one of the Gate a kind of [Edge piece](tactical-combat.md#pieces) whose `movement` is `open`, and one of any other Site of Edge pieces a kind of Edge piece. |
| `fill` | How much of each Site of Tile objects they fill: a list of entries, each with the `site` and its `percent`, a whole number from 0 to 60, the share of the Tiles of the Site that Tile objects fill. A Site without an entry has none. |

Each Site belongs to one Parcel kind and says what goes where in a Parcel of it:

| Site | Parcel kind | Where | What goes there |
| --- | --- | --- | --- |
| Road | Road | The carriageway of a road | Ground; Tile objects, e.g. a car |
| Roadside | Road | The strips along both sides of a road | Ground; Tile objects, e.g. a lamp post |
| Facade | Building | The outer Walls of a Building | Edge pieces that stand in place of some of its Walls, e.g. a [Wall with window](tactical-combat.md#pieces) |
| Entrance | Building | The outer Walls of a Building | Doors |
| Floor | Building | The rooms of a Building | Ground |
| Interior | Building | The rooms of a Building | Tile objects, e.g. a bed |
| Enclosure | Yard | The outline of a Yard | Edge pieces that close it, e.g. a fence |
| Gate | Yard | The outline of a Yard | Edge pieces that a [Combatant](domain-model.md#combat) passes, e.g. a gate |
| Yard | Yard | Inside a Yard | Ground; Tile objects, e.g. crates |
| Open ground | Open ground | All of an Open ground | Ground; Tile objects, e.g. a tree |
| Barricade | Open ground | Short lines on an Open ground or across a road | Edge pieces, e.g. a sandbag wall |
| Plaza | Plaza | All of a Plaza | Ground; Tile objects, e.g. a fountain |

`session.combatSimulator.getBiomes()` returns every Biome of the [Game build](../foundation/core-concepts.md#game-build-and-content) with all its properties, in the order of their identifiers.

# Generation methods

Each Generation method divides a whole Combat map into roads and Parcels and draws the Parcel kind of each Parcel from `parcels`; the Parcel kinds fill them. A road is `road_width` Tiles wide, with `roadside_width` Tiles of Roadside along each side.

| Generation method | How it divides the Combat map | After |
| --- | --- | --- |
| Mosaic | Into equal rectangles of about 12 by 12 Tiles. One row of them, one column of them, or one of each, crossing, carries a road along its middle; every other rectangle, or two or four neighbouring ones joined, is a Parcel. | The map blocks of X-COM and the plots and parcels of XCOM 2 |
| Subdivision | By roads: the Combat map is cut across its longer side by a road at a place drawn between 35% and 65% of its length, and each part again by a road 2 Tiles narrower, at least 2 wide, until each part is less than 24 Tiles long. Each part is then cut, without roads, into Parcels of 6 to 14 Tiles a side. | Lots in city blocks |
| Districts | By nearness: points are spread over the Combat map at least 10 Tiles from one another, each Tile belongs to the point nearest it, and the Tiles of each point are a Parcel. Along each line where two Parcels meet runs a road 2 Tiles wide without Roadsides, the Enclosure of a Yard, or nothing. | Voronoi districts |
| Scatter | Not at all: the whole Combat map is one Parcel of Open ground, with a road across it half the time, and one small Building for every 600 Tiles, each alone in the open. | Open land with scattered features |

# Parcel kinds

A Parcel kind fills a Parcel with what its Sites hold in the Biome: each Tile object of a Site is drawn from the `pieces` of the Site, until Tile objects fill the share of its Tiles that `fill` gives the Site. A Tile object stands only where every Tile it fills is a Tile of its Site and holds nothing.

- **Road:** the carriageway takes the ground of the Road, and its Roadsides that of the Roadside. Tile objects of the Road stand along the edges of the carriageway, turned along the road, and those of the Roadside along the Roadsides. Where the carriageway is at least 4 Tiles wide, a short line of Barricade Edge pieces stands across half of it in one Road in three.
- **Building:** it stands on a rectangle of at least 4 by 4 Tiles that leaves 0 to 2 Tiles of the Parcel on each side, which take the ground of the Yard. One entry of `walls` and one of `roofs` are drawn for it. Its outer Walls are Walls of that variant, and about one [Edge](tactical-combat.md#combat-map) in three of them, never at a corner, holds a Piece of the Facade instead, of a kind that has the variant. Its first Door, of the Entrance, stands on its side nearest a road, or on its longest side where no road is near; a Building of more than 60 Tiles has a second on the opposite side. A Door has the variant, and where no kind of the Entrance has it, a [Doorway](tactical-combat.md#pieces) of it stands there instead. Walls of a variant drawn from `inner_walls` split its inside into rooms of at least 3 by 3 Tiles, each with a Door or a Doorway to a neighbouring room, so that every room is reached from a Door of the Entrance. Each room takes one ground of the Floor, and Tile objects of the Interior stand along its Walls, never on a Tile beside a Door or a Doorway. One roof of the drawn `roofs` entry covers the whole Building.
- **Yard:** Edge pieces of one entry of the Enclosure stand on its outline, with one or two openings on the sides nearest a road, each an Edge piece of the Gate or a gap of 2 Edges. Its ground is that of the Yard, and its Tile objects stand in rows along the Enclosure and alone inside it.
- **Open ground:** its ground is that of the Open ground, in patches: each Tile takes the entry for its place on a smooth random field, so that neighbouring Tiles mostly share one. Its Tile objects stand in clusters, and short lines of Barricade Edge pieces stand here and there.
- **Plaza:** its ground is that of the Plaza. The largest Tile object of the Plaza that fits stands at its middle, the others in pairs mirrored across the middle, and Tile objects of the Roadside stand along its rim.

# Finishing

A generated Combat map is laid out, filled, and then finished:

1. **Starting areas:** where the Combat map is at least as wide as high, the [Starting area](tactical-combat.md#starting-areas) of the Agents' side is the 3 westernmost columns of Tiles and that of the [Enemies' side](combat.md#combatant-condition-in-a-combat) the 3 easternmost; otherwise the 3 northernmost and the 3 southernmost rows. No Generation method and no Parcel kind puts a Building, an Enclosure, or a Tile object there.
2. **One ground:** where open Tiles are cut off from the largest ground, the Map generator joins them to it by the way that takes the fewest Pieces away: a Wall that the way crosses becomes a Doorway of the Wall's variant, and every other Edge piece it crosses and every Tile object in its way is taken away.

A generated Combat map has the size asked for, from 16 to 120 Tiles a side, and is a [valid Combat map](tactical-combat.md#valid-combat-maps). The same Biome, Generation method, size, number of Drafts, and Map seed always make the same Combat map.

# Map score

A Combat map is worth fighting on when the sides start apart, have more than one way to each other, and find cover on the way, each as much as the other. A way is a list of open Tiles, each [reached](tactical-combat.md#valid-combat-maps) from the one before across one Edge, as One ground goes, and its Tiles are counted without the first.

- **Separation:** the fewest Tiles of a way from a Tile of the Agents' Starting area to one of the Enemies' Starting area.
- **Lanes:** the most ways from the Agents' Starting area to the Enemies' Starting area of which no two pass one Tile outside the Starting areas, counted up to 4.
- **Sheltering share:** the share of the open Tiles beside a Piece of a kind whose `shelters` is `true`, as a percentage rounded down, and 0 where there are no open Tiles.
- **Evenness:** each open Tile is in the half of the side whose Starting area a way reaches in fewer Tiles, and in neither where both are as near or neither is reached. Evenness is the lesser Sheltering share of the two halves over the greater, as a percentage rounded down, and 100 where both are 0.

The Map score is 35 × S + 25 × Lanes ÷ 4 + 25 × C + 15 × Evenness ÷ 100, rounded down, and 0 where no way leads from one Starting area to the other:

- S is 1 while Separation is at most 1.3 × D, where D is the least distance between a Tile of one Starting area and a Tile of the other; 0 from 2.5 × D; and between them it falls in a straight line, so that a maze scores less than open ground.
- C is the Sheltering share ÷ 25 below 25, 1 from 25 to 50, (80 − Sheltering share) ÷ 30 above 50, and 0 from 80, so that too little cover and too much both score less.

A generation makes as many Drafts as asked for, from 1 to 16, each from the Map seed and its own number, and keeps the one with the highest Map score, the first of those with the same.

# Regeneration

The Map generator also remakes a rectangle of Tiles of a Combat map as one Parcel, from a Biome and a Map seed, of a Parcel kind that is given or that it fits to the ground around. It changes nothing outside the rectangle:

1. **What changes:** the Edge pieces of the Edges of the Tiles of the rectangle, the Tile objects and the roofs that lie wholly in it, and its ground. An Edge on the outline of the rectangle keeps its Edge piece where the Tile outside it is under a roof, so that a Building beside it keeps its Walls. The Starting areas stay as they are, and no Tile object is put on a Tile of one.
2. **Fitting:** where no Parcel kind is given, the Parcel is of the Road where a road enters the rectangle on at least two of its sides, i.e. Tiles whose ground is of the Road of the Biome meet part of a side but not all of it, so that a road through the rectangle goes on. Otherwise each Tile up to 4 Tiles outside the rectangle counts for one Parcel kind: a Tile under a roof for the Building, a Tile whose ground is of the Road or the Roadside of the Biome for the Road, one of its Plaza for the Plaza, one of its Yard for the Yard, and any other for the Open ground. The Parcel is of the Parcel kind with the most, but of the Road only where Tiles counted for it meet the rectangle on at least two of its sides, and otherwise of the Parcel kind with the most after it.
3. **Like the ground around:** the Parcel draws the ground of each Site, the variant of the Walls, and the roof among those entries of the Biome that stand up to 8 Tiles outside the rectangle, each as often as it stands there, where any do, and it draws kinds of Tile objects that stand there three times as often as their `weight` says.
4. **Roads:** a Road continues every road that meets the rectangle, as wide as it is where it meets it, and joins them across the rectangle, straight where two face each other and otherwise with one turn; where no road meets it, a road `road_width` Tiles wide runs through its middle along its longer side. The rest of the rectangle is Roadside.
5. **Ways through:** every two open Tiles beside the rectangle that were reached from each other before are reached from each other after, joined as One ground joins open Tiles, by taking Pieces away only inside the rectangle.
