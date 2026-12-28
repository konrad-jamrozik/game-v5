# GDR Balance Bench

A local page for balancing the game. It shows the balance values of the GDRs next to what each value causes, e.g. how long an Agent can work before they tire, how soon they reach the next level, how often a team wins at each Mission site, or how fast Panic rises. Change a value on the page and the readouts recompute.

Its fights are Quick combats, so that a change shows what it does within a second or two. The Missions of a Campaign are Tactical combats, which take minutes for the same number of fights. The two do not end quite alike: where the Agents are much the stronger side, a Quick combat is lost more often. So find a value with this page, and confirm it with `npm run missions:fight` in the Implementation repo, which fights the Tactical combats.

It is a tool for the Game designer, not a specification and not part of any Implementation. It writes nothing to the repository: the page lists the values that were changed, and those are then applied to the YAML files under `content/` by hand or by an agent.

## Run it

It needs a clone of the Implementation repo `game-v5-impl-web` next to this repository, with its dependencies installed, because every Quick combat is fought by that Implementation's engine. From the repository root:

```bash
npm run balance:bench
```

Then open <http://127.0.0.1:4717/>. The server runs under `node --watch`, so it restarts by itself whenever `server.ts` or `search.ts` changes on disk, e.g. after a pull; reload the page after such a restart. To use other locations, another port, or another number of worker threads than 12:

```bash
node tools/gdr-balance-bench/server.ts --impl <game-v5-impl-web clone> --spec <game-v5 clone> --port <number> --threads <number>
```

## What it reads, and when

Both are read again each time the page is loaded in the browser, so nothing is rebuilt after a change on disk:

- **GDR values** come from the YAML files under `content/` of this repository. The page leaves out what it does not show, e.g. Compendium articles, Combat maps, and most of the values that only a Tactical combat reads.
- **The engine** is the TypeScript source under `src/` of the Implementation clone, as it is on disk, including uncommitted changes. The page states the commit it ran.

What a Quick combat reads and the page does not show, e.g. the Weapon handlings and the numbers of each Combat map, is that of the Implementation clone.

An engine that does not start, e.g. because the Implementation is in the middle of an update, is reported on the page under the test team, and the GDR values still load.

A page left open does not follow later changes on disk, so it checks every 5 seconds, and whenever its tab is shown again, whether any of the three it was loaded from changed since: the bench's own files, the GDR values, or the engine source under `src/`. If one did, e.g. after a pull that changed an Enemy's level, a warning in the bar at the top names what changed, because the numbers on the page are those of the earlier version. Reloading reads all three again and keeps the values edited on the page, which are saved in the browser. The check compares each file's size and modification time, so a file whose time changed without its content, e.g. after a checkout, also shows the warning.

## How the Combat numbers are made

The page has no rules of a fight of its own. For each Mission site it sends the test team and the site's Enemies, with the values as edited on the page, to the engine's `session.combatSimulator.fightQuickCombats`, which fights Quick combats as the game itself does.

- **Test team** is what every Mission site is fought with: so many Agents, all alike, of one level in each of the twelve Attributes, with one Weapon, one Armor, and so many of each Explosive. At a site whose Team limit is lower, only as many of them come.
- **Test team wins** is the share of the Quick combats per site, set under the test team and 100 by default, whose Combat outcome was Won, and **Agents dead** is the mean over them. A retreat counts as a loss, because a Mission is Won only when its fight is.
- **Team for target** is the smallest team of the test team's kind that reaches the target win rate. When not even as many as the Team limit do, it shows that number with a `>`, e.g. `>24`. It can be turned off with the checkbox Find team for target under the test team; each site then fights only the test team's own Quick combats, and Team for target, its rating, and Transport upgrades show a dash.
- **Its rating** is the Combat rating of the team for target, and **Its rating / Rating** is that rating divided by the site's Rating, e.g. ×1.4 when the team that reaches the target is rated 40% above the site's Enemies.
- **Team Combat rating** under the test team is its Combat rating, and the line beside it shows what the rating of one Agent is made of. The page works the ratings out by the formula of the engine. The numbers of that formula, e.g. the rating factor of each Weapon, are measured from Tactical combats by `npm run rating:fit` in the Implementation repo, so the page shows them and does not let them be edited. An edit of a Weapon's damage changes what the Weapon does in the Quick combats, but not its rating factor.
- **Mission sites** are shown in two tables, the Initiative sites in the order of the Victory path and the Response sites by operation level. Within each operation level, the Response sites are sorted ascending by Rating when the page loads; an edit does not move a row, and the **Re-sort** button above the table sorts them again by the values as edited, keeping every result already shown. In each table, **Rating** is the Combat rating of the site's Enemies, unhurt and rested, on their ground, **× above** is a site's Rating divided by the Rating of the row above it, and **Team / Rating** is the test team's Combat rating as a percentage of the site's Rating.
- **Initiative operation levels** come from the engine's `developer.queries.getInitiativeOperationLevels`.
- A change on the page searches again only the Mission sites whose own inputs it changes, i.e. their Enemies, the test team, the GDR values that a Quick combat reads, or the target; every other site keeps its result, and its search too if it is still running. E.g. changing one Enemy count of `raid_outpost` fights only `raid_outpost` again.
- The seed of every Quick combat is fixed, so a changed number reflects an edit, not new dice.

The search for the team for target starts from an estimate: the team size of the already solved Mission site whose Combat rating is closest, scaled by the ratio of the two Combat ratings. Only sites that needed at least 8 Agents count, because smaller ones scale badly. A site waits for such an estimate while a smaller site that will give one is still being searched, and otherwise starts from the team whose Combat rating equals the Enemies'. It first tries the estimate and a size a little either side of it at once. Each probe also reports its win rate, and win rates rise with team size, so the search then aims at the size where the target is crossed: extrapolated from the two nearest probes while all of them fail or all pass, and interpolated between the largest failing and the smallest passing size once the answer is bracketed. It steps outward blindly, one size at a time with a doubling step, only when the win rates cannot tell, and bisects only when the aimed sizes are taken. Up to three team sizes of one site are fought at once, on worker threads that would otherwise be idle, and a site whose Enemies are stronger gets a free thread first, because its search takes longest. A probe stops as soon as it is certain whether the team reaches the target, asked after every ten Quick combats.

server.ts runs each site's search, in search.ts, and hands each team size to try to whichever worker thread is free. All 21 Mission sites with their searches took 1.0 to 1.6 seconds with 12 threads. The engine takes about 4 seconds to start when the page loads, and about twice as long with twice as many threads.

The other readouts, e.g. the Turns an Investigation takes and the expected Panic, Response Mission Combat rating, Funding, and money by Turn for a chosen share of Response Missions won, are computed in the page from the formulas of the game; the page says where one is an estimate. The Funding readouts are never floored at 0, unlike the Agency's funding in a Campaign, which a funding change never takes below 0, so that a negative Funding shows how far the expected losses outweigh the gains.

## Limits

- The page knows the shape of the GDRs as they were when it was written. A new value of a parameter GDR on disk, e.g. of CombatParameters, appears as a row without a description and is passed to the engine. A new GDR, e.g. a new EnemyArchetype, Weapon, or MissionSiteArchetype, does not appear until the page is extended.
- Each `<faction>` Lead row sets the Lead of all three Factions, and shows the value of the first Faction.
- The Lead chain's structure and the display-only GDRs, e.g. Compendium articles, artwork, and music, are not shown.

## Files

| Path | Content |
| --- | --- |
| `index.html` | The page: the editable values, the readouts, and the list of changes. |
| `server.ts` | Serves the page, reads the GDR values from `content/`, and hands the Quick combats to the worker threads. |
| `search.ts` | The search of one site for the smallest team that reaches the target win rate. |
| `worker.ts` | Loads the engine from the Implementation clone and fights the Quick combats of one team size at a time. |
