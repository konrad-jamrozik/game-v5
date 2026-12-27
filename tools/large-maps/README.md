# Large maps

A command-line tool that makes the large CombatMap GDRs of `content/tactical-combat/combat_maps/` that are too big to draw by hand: `large_120_old_town`, `large_120_frontier`, and `large_100_hamlet`. It is not a specification and not part of any Implementation.

It is not the [Map generator](../../docs/specs/design/mechanics/map-generation.md) of the game, which lays out a Combat map by chance. Here each Combat map has a plan drawn up by hand, in [`plans.ts`](plans.ts): its roads, and which place stands where and faces which road, e.g. a farmstead or a terrace of shops. Chance decides only the details within a place, e.g. the colour of a car.

## Run it

From the root of this repository:

```bash
npm run maps:make
npm run maps:make -- large_120_frontier --out <dir> --picture <dir>
```

Without an identifier it makes every Combat map, and without `--out` it writes them over the GDRs. `--picture` also draws each from above as a PNG, with Walls in black, windows in blue, what opens in cyan, fences in orange, and other lines in red. The same plan always makes the same file. Change a Combat map by changing its plan or a kind of place, never its file, since the next run writes over it.

## What keeps a Combat map sensible

Everything stands where it does for a reason, and a plan that breaks one of these makes no file:

- A place claims its Tiles, so that no two overlap and no line of one crosses a line of another.
- Two closed places share a line or lie at least 3 Tiles apart, so that there is no blind alley between them.
- Every line closes something: it ends only at a gate, at a road, at the rim, or in another line.
- Every building is closed all around and has a roof over all of it.
- Every road leads to the rim, by itself or through the roads that it meets.
- Every open Tile is reached from every other.

It prints the Tile objects for which a place found no room, so that a plan with too little ground shows.

## Its files

| File | What it holds |
| --- | --- |
| `plans.ts` | The plan of each Combat map |
| `places.ts` | The kinds of place, e.g. a house with its garden or a walled compound |
| `buildings.ts` | Buildings: outer Walls, rooms, Doors, roofs, and furniture |
| `roads.ts` | Roads, what lines them, and the wall of a town |
| `canvas.ts` | The ground all of it is drawn on, and the Frame that turns a place toward its road |
| `check.ts` | The checks above |
| `kinds.ts`, `picture.ts`, `make.ts` | The PieceKinds read, the picture, and the command |
