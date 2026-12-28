# Map Generation

| Metadata | Value |
| --- | --- |
| Spec ID | MAPGEN |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | What the Map generator is for, what the Generation methods and the Parcel kinds are each meant to be like, what makes a Combat map good to fight on, how part of one is remade, and what the Biome GDRs mean. |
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

A Biome is what makes a generated Combat map look like one kind of place, whatever Generation method lays it out. Each Biome is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) Biome, in a [directory of one file per GDR](../foundation/game-data-records.md#gdr-file-layout). It serves the [Display content purpose](../foundation/game-data-records.md#gdr-purpose-display-content), since no rule of a [Campaign](../foundation/core-concepts.md#campaign-and-session) reads it. Most of its properties are lists of which entries are drawn by chance. The `weight` of an entry, a whole number, says how often it is drawn against the others it is drawn from, e.g. one of weight 2 comes twice as often as one of weight 1.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Biome, e.g. "Desert". |
| `parcels` | How often each Parcel kind other than the Road is drawn: a list of entries, each with the `kind`, `building`, `yard`, `open_ground`, or `plaza`, and its `weight`. |
| `road_width` | How many Tiles wide a road is, not counting its Roadsides. |
| `roadside_width` | How many Tiles of Roadside run along each side of a road. At 0 roads have none. |
| `ground` | The ground of each Site that has ground: a list of entries, each with the `site`, the `material`, the identifier of a PieceMaterial that covers `ground`, and its `weight`. Each such Site has at least one entry. |
| `walls` | The looks of the outer [Walls](tactical-combat.md#pieces) of a Building: a list of entries, each with the `variant`, the `id` of a variant of the [Wall](tactical-combat.md#pieces) or `standard` for the Wall without one, and its `weight`. One Building has one look all around. |
| `inner_walls` | The looks of the Walls between the rooms of a Building, as `walls` gives those of its outer Walls. |
| `roofs` | The roofs of a Building: a list of entries, each with the `shape`, `flat` or `gable`, the `material`, the identifier of a PieceMaterial that covers `roof`, and its `weight`. |
| `pieces` | The Pieces of each Site that has Pieces: a list of entries, each with the `site`, the `kind`, the identifier of a [PieceKind](tactical-combat.md#piecekind), its `weight`, and where the Piece always has one look, the `variant`, the `id` of one of the variants of the kind or `standard` for the kind without one. Without a `variant` it has any of its looks, and on the Facade or the Entrance that of the Walls of its Building. The kind suits its Site: a [Tile object](tactical-combat.md#pieces) where Tile objects go, a [Door](tactical-combat.md#pieces) for the Entrance, an [Edge piece](tactical-combat.md#pieces) that a [Combatant](domain-model.md#combatants) passes for the Gate, and any other Edge piece elsewhere. |
| `fill` | How full each Site of Tile objects is: a list of entries, each with the `site` and its `percent`, the share of the Tiles of the Site that Tile objects fill. A Site without an entry has none. Raise it, and there is more cover and less room. |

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
| Gate | Yard | The outline of a Yard | Edge pieces that a [Combatant](domain-model.md#combatants) passes, e.g. a gate |
| Yard | Yard | Inside a Yard | Ground; Tile objects, e.g. crates |
| Open ground | Open ground | All of an Open ground | Ground; Tile objects, e.g. a tree |
| Barricade | Open ground | Short lines on an Open ground or across a road | Edge pieces that people put up on their own, e.g. a sandbag wall, and never a stray length of an Enclosure |
| Plaza | Plaza | All of a Plaza | Ground; Tile objects, e.g. a fountain |

# Generation methods

A Combat map is only as good as the way its ground divides into roads and Parcels, and tactics games have gone about that in different ways. So there are four Generation methods, each after one of those ways, and they are compared on one Biome:

| Generation method | What its Combat maps are like | After |
| --- | --- | --- |
| Mosaic | Regular: equal blocks of ground, some of them joined, along one road or two that cross. | The map blocks of X-COM and the plots and parcels of XCOM 2 |
| Subdivision | Built-up: roads cut the ground into blocks, smaller roads cut those again, and each block holds several Parcels of uneven size. | Lots in city blocks |
| Districts | Irregular: Parcels of any shape that grow around scattered points, with a narrow road, an Enclosure, or nothing where two of them meet. | Voronoi districts |
| Scatter | Open: one stretch of Open ground with a few small Buildings, each alone, and at times a road across it. | Open land with scattered features |

Whatever the Generation method, the [Starting areas](tactical-combat.md#combat-map) lie along the two ends of the Combat map that are farther apart, and no Building and no Tile object stands in them. Every generated Combat map is a [valid Combat map](tactical-combat.md#valid-combat-maps): where ground would be cut off, the Map generator opens a way to it through as few Pieces as it can. The same choices and the same Map seed always make the same Combat map.

# Parcel kinds

A Parcel kind says what one Parcel is for, so that every Generation method fills its Parcels alike and one Biome looks like one place. Each uses the Sites that belong to it:

- **Road:** a way for vehicles, so it always leads to the rim of the Combat map, by itself or through the roads that it meets, and never ends in between. What stands on its carriageway stands along the edges and is turned along the road, e.g. a parked car, and its Roadsides hold what lines a street, e.g. a lamp post. At times a short Barricade closes half of a wide one.
- **Building:** a house with rooms, which Combatants enter. Every room is reached from a Door to the outside. That Door faces the nearest road, and a large Building has another on the opposite side. Furniture stands along the Walls of its rooms and clear of the Doors, and one roof covers all of it.
- **Yard:** ground closed off by an Enclosure, with an opening or two toward the road. What is stored in it stands in rows along the Enclosure and here and there inside.
- **Open ground:** land with nothing built on it, whose ground changes in patches, with clusters of what grows or lies there, and here and there a short Barricade.
- **Plaza:** a place laid out on purpose: one large Tile object at its middle, others in pairs on both sides of it, and its rim lined like a Roadside.

# Map score

Chance alone does not make ground worth fighting on, so the Map generator makes several Drafts and keeps the one with the greatest Map score. The Map score stands for what a good Combat map has:

- **Separation:** the sides start apart, and the way between them is not much longer than a straight line, so that a maze scores less than open ground.
- **Lanes:** there are several ways from one side to the other, and not a single one.
- **Sheltering share:** there is cover along those ways. Too little leaves both sides in the open, and too much scores less as well.
- **Evenness:** each side has as much cover on its half as the other.

# Regeneration

A Combat map is often good but for one part of it, so the Map generator also remakes a rectangle of its Tiles as one Parcel, e.g. a plaza where a building stood. The Parcel kind is given, or it is the one that fits the ground around best. Nothing outside the rectangle changes, and the Starting areas stay as they are.

The new Parcel belongs to where it stands: it draws its ground, its Walls, its roofs, and its Pieces by preference from what stands around it, and a Road goes on with every road that meets the rectangle. Whoever could pass from one side of the rectangle to another before can still do so after.
