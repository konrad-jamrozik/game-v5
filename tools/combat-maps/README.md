# Combat maps from plans

A command-line tool that makes CombatMap GDRs of `content/tactical-combat/combat_maps/` from plans drawn up by hand. It is not a specification and not part of any Implementation.

It is not the [Map generator](../../docs/specs/design/mechanics/map-generation.md) of the game, which lays out a Combat map by chance. Here a plan says what stands where, and chance decides only details, e.g. the colour of a car. There are two kinds of plan:

- **A place**, in a file of its own under [`plans/`](plans/), e.g. a motel or a prison: one Combat map for each kind of Mission, whose layout shows what the Mission is about. The plan draws it piece by piece: the ground, each building room by room, what stands in each room, and the Starting areas of both sides.
- **A settlement**, in [`plans/settlements.ts`](plans/settlements.ts), e.g. an old town: its roads, and which kind of place stands where and faces which road, e.g. a farmstead or a terrace of shops.

## Run it

From the root of this repository:

```bash
npm run maps:make
npm run maps:make -- motel large_120_frontier --out <dir> --picture <dir>
```

Without an identifier it makes every Combat map, and without `--out` it writes them over the GDRs. `--picture` also draws each from above as a PNG, with Walls in black, windows in blue, what opens in cyan, fences in orange, other lines in red, and the Starting areas of the Agents in blue and of the Enemies in red. `--anyway` writes a Combat map whatever is wrong with it, to look at a plan that is not done. The same plan always makes the same file. Change a Combat map by changing its plan, never its file, since the next run writes over it.

A picture from above does not show how high things are or how a room looks from its door. To look at a Combat map in 3D, run `npm run maps:pictures` in `game-v5-impl-web`, as its README describes. Look for what a run cannot judge, e.g. a path that stops behind a gate or at nothing, or a room that does not show what it is for.

## Draw a place

Copy a plan of about the same size, e.g. [`plans/motel.ts`](plans/motel.ts), and list it in [`plans/index.ts`](plans/index.ts). Its identifier follows from its name as in the [Combat Map Editor](../../docs/specs/design/ui/screens/combat-map-editor.md), e.g. `stone_fort` from "Stone fort". A plan draws with a [`Draft`](draft.ts), in Tiles from the north-west corner:

- Ground: `paint` for walkers, `pave` where cars drive, `road`, `bays`, `track`, `patch`, and `wild`.
- Lines: `run` and `ring` stand Edge pieces, and `gate` opens a line or stands gates in it.
- Buildings: `building` takes the rooms as boxes of Tiles, the Doors between them, and how each room is furnished, by one of the ways in [`rooms.ts`](rooms.ts) or one of the plan's own. A hall is `tall`: its Walls are High walls. A building has one roof, so a house with a wing is drawn as two. `shopHouse` of [`houses.ts`](houses.ts) stands shops side by side, each with a room for its stock.
- Tile objects: `put` where one must stand, `fit` where it may, `row`, `car`, and `scatter` for what grows wild.
- Starting areas: `agents` and `enemies` take boxes, one for each group.

`part` gives a part of the ground turned to any side, so that what comes several times is written once, e.g. a cell block.

## What keeps a Combat map sensible

Everything stands where it does for a reason, and a plan that breaks one of these makes no file:

- Every road leads to the rim, by itself or through the roads that it meets, and cars reach every yard and drive from the rim. A road has at most one bus stop on a side. Cars stand only where cars drive.
- Every line closes something: it ends only at a gate, at a road, at the rim, or in another line, and goes on at both ends of each Door and gate. No line made for the open, e.g. a fence or a hedge, runs through a building.
- Every building is closed all around, has a roof over all of it, and has two ways in. So have a large room, unless it has a window, and closed ground outside. Nothing under a roof is higher than its ceiling.
- There is no blind alley, no trash container beside no Wall, and no Sandbags that stand almost alone.
- Every open Tile is reached from every other; a run names the first that is not.
- In a settlement, a place claims its Tiles, so that no two overlap, and two closed places share a line or lie at least 3 Tiles apart.

And of the Starting areas of a place:

- The Agents have a third more Tiles than there may be Agents, and the Enemies between 1.4 and 2.6 Tiles each.
- Hardly any Tile of the Enemies lies at the rim.
- Hardly any Tile of one side has one of the other in its Line of sight, and on a Combat map at least 56 Tiles wide the two sides start at least 20 Tiles apart.
- At least three ways lead from one side to the other of which no two share a Tile, and one more for every ten Agents above thirty.

It prints the Tile objects for which a plan found no room.

## Its files

| File | What it holds |
| --- | --- |
| `plans/` | The plan of each Combat map |
| `draft.ts`, `rooms.ts`, `houses.ts` | What the plan of a place is drawn with, the ways to furnish a room, and a house of shops |
| `settlement.ts`, `places.ts`, `buildings.ts` | What a settlement is made of: its kinds of place, e.g. a house with its garden, and their buildings |
| `roads.ts` | The roads of a settlement, what lines them, and the wall of a town |
| `canvas.ts` | The ground all of it is drawn on, and the Frame that turns a part of it |
| `check.ts`, `sides.ts` | The checks above |
| `kinds.ts`, `picture.ts`, `gdr.ts`, `make.ts` | The PieceKinds read, the picture, the GDR written, and the command |
