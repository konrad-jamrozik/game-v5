# GDR Balance Bench

A local page for balancing the game. It shows the balance values of the GDRs next to what each value causes, e.g. how long an Agent can work before they tire, how soon they reach the next level, or how fast Panic rises. Change a value on the page and the readouts recompute.

Its Combats are those of the Combat simulator. The Missions of a Campaign are Tactical combats, which this page does not fight, so its win rates and team sizes do not hold for them; `npm run missions:fight` in the Implementation repo fights those.

It is a tool for the Game designer, not a specification and not part of any Implementation. It writes nothing to the repository: the page lists the values that were changed, and those are then applied to the YAML files under `content/` by hand or by an agent.

## Run it

It needs a clone of the Implementation repo `game-v5-impl-web` next to this repository, with its dependencies installed, because every Combat is fought by that Implementation's engine. From the repository root:

```bash
npm run balance:bench
```

Then open <http://127.0.0.1:4717/>. The server runs under `node --watch`, so it restarts by itself whenever `server.ts` or `search.ts` changes on disk, e.g. after a pull; reload the page after such a restart. To use other locations or another port:

```bash
node tools/gdr-balance-bench/server.ts --impl <game-v5-impl-web clone> --spec <game-v5 clone> --port <number>
```

## What it reads, and when

Both are read again each time the page is loaded in the browser, so nothing is rebuilt after a change on disk:

- **GDR values** but those of the Tactical combats come from the YAML files under `content/` of this repository, the Compendium articles and the Cut content under `content/cut/` excepted.
- **The engine** is the TypeScript source under `src/` of the Implementation clone, as it is on disk, including uncommitted changes. The page states the commit it ran.

An engine that does not start, e.g. because the Implementation is in the middle of an update, is reported on the page under the test team, and the GDR values still load.

A page left open does not follow later changes on disk, so it checks every 5 seconds, and whenever its tab is shown again, whether any of the three it was loaded from changed since: the bench's own files, the GDR values, or the engine source under `src/`. If one did, e.g. after a pull that changed the Combat rating formula, a warning in the bar at the top names what changed, because the numbers on the page are those of the earlier version. Reloading reads all three again and keeps the values edited on the page, which are saved in the browser. The check compares each file's size and modification time, so a file whose time changed without its content, e.g. after a checkout, also shows the warning.

## How the Combat numbers are made

The page has no Combat rules of its own. For each Mission site, it sends the test team and the site's Enemies, with the values as edited on the page, to the engine's `developer.tools.fightCombatBatch`, which fights a batch of Detached Combats by the procedure the game itself uses, without building their Combat reports.

- **Test team wins** is the share of the Combats per site, set under the test team and 100 by default, in which the Combat outcome was Won, and **Agents killed** is the mean over those Combats. A retreat counts as a loss, because a Mission is Won only when its Combat is Won.
- **Team for target** can be turned off with the checkbox Find team for target under the test team; each site then fights only the test team's own Combats, and Team for target, its rating, and Transport upgrades show a dash.
- **Its rating** is the Combat rating of the team for target, and **Its rating / Rating** is that rating divided by the site's Rating, e.g. ×1.4 when the team that reaches the target is rated 40% above the site's Enemies.
- **Team for target** is the smallest team, of the test team's skill and gear, that reaches the target win rate, searched up to 300 Agents. The search starts from an estimate: the team size of the already solved Mission site whose Combat rating is closest, scaled by the ratio of the two Combat ratings raised to `1 / rating_team_size_exponent`, because a team of n Agents is rated n ^ `rating_team_size_exponent` times what one adds, counting only sites that needed at least 15 Agents, because smaller ones scale badly; a site waits for such an estimate while a smaller site that will give one is still being searched, and otherwise starts from the team whose Combat rating equals the Enemies'. It first tries the estimate and a size 2.5% either side of it at once. Each probe also reports its win rate, and win rates rise with team size, so the search then aims at the size where the target is crossed: extrapolated from the two nearest probes while all of them fail or all pass, and interpolated between the largest failing and the smallest passing size once the answer is bracketed. It steps outward blindly, one size at a time with a doubling step, only when the win rates cannot tell, and bisects only when the aimed sizes are taken. E.g. after one Enemy count of `raid_hq` changes, its search typically needs 5 team sizes and about 3 seconds. Up to three team sizes of one site are fought at once, on worker threads that would otherwise be idle, and a site whose Enemies are stronger gets a free thread first, because its search takes longest. Each team size tried is one batch of at most the Combats per site that stops as soon as it is certain whether the team reaches the target, e.g. after the eleventh loss with a target of 90%.
- **Team Combat rating** under the test team shows its Combat rating by the formula of Combat rating in the specifications: each Agent's effective skill times its rating factor, from its effective max health, its armor, i.e. the Field agent's Armor's base armor plus the test team's Added armor, and its weapon damage, i.e. the Field agent's Weapon's base weapon damage plus the test team's Added weapon damage, e.g. +4 for a Weapon 4 better than the Field agent's, summed and multiplied by the team size factor. Beside it is its base Combat rating, the sum of effective skills, and the note under it breaks the rating factor into its attack, health, and armor terms. The page computes these ratings in floating point, so a rating can differ from the engine's exact one by 1 at a whole-number boundary; the Combats themselves, and so the Retreated check, use the engine's. The search's estimates use the Combat rating too.
- **Enemy archetypes** show each Enemy's Armor beside its Weapon, and its rating factor and Combat rating at full health.
- **Mission sites** are shown in two tables, the Initiative sites in the order of the Victory path and the Response sites by operation level. Within each operation level, the Response sites are sorted ascending by Rating when the page loads; an edit does not move a row, and the **Re-sort** button above the table sorts them again by the values as edited, keeping every result already shown. In each table, **Rating** is the Combat rating of the site's Enemies at full health, **× above** is a site's Rating divided by the Rating of the row above it, and **Team / Rating** is the test team's Combat rating as a percentage of the site's Rating.
- **Initiative operation levels** come from the engine's `developer.queries.getInitiativeOperationLevels`.
- A change on the page searches again only the Mission sites whose own inputs it changes, i.e. their Enemies, the test team, the GDR values a Combat reads, or the target; every other site keeps its result, and its search too if it is still running. E.g. changing one Enemy count of `raid_outpost` fights only `raid_outpost` again.
- Every Combat's Detached seed is fixed, so a changed number reflects an edit, not new dice. The batch for a team of `n` at a Mission site has the Detached seed `<site>|<n>`, so its Combat `i` has `<site>|<n>#<i>`, e.g. `raid_hq|40#7`; `developer.tools.fightCombat` with that seed, e.g. through the Implementation's CLI command `fight`, shows that Combat in full.

The Combats run on one worker thread per spare CPU core; server.ts runs each site's search, in search.ts, and hands each team size to try to whichever thread is free. A Combat of 300 Agents against `raid_hq` takes about 12 ms in the engine, most of it in drawing each attacker's target among its candidates.

The other readouts, e.g. the Turns an Investigation takes and the expected Panic, Response Mission Combat rating, Funding, and money by Turn for a chosen share of Response Missions won, are computed in the page from the formulas of the specifications; the page says where one is an estimate. The Funding readouts are never floored at 0, unlike the Agency's funding in a Campaign, which a funding change never takes below 0, so that a negative Funding shows how far the expected losses outweigh the gains.

## Limits

- The page knows the shape of the GDRs as they were when it was written. A new value of a parameter GDR on disk, e.g. of CombatParameters, appears as a row without a description and is passed to the engine. A new GDR, e.g. a new EnemyArchetype or Mission site, does not appear until the page is extended.
- Each `<faction>` Lead row sets the Lead of all three Factions, and shows the value of the first Faction.
- The Lead chain's structure and the display-only GDRs, e.g. Compendium articles, artwork, and music, are not shown.

## Files

| Path         | Content                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------- |
| `index.html` | The page: the editable values, the readouts, and the list of changes.                               |
| `server.ts`  | Serves the page, reads the GDR values from `content/`, and hands the Combats to the worker threads. |
| `search.ts`  | The search of one site for the smallest team that reaches the target win rate.                      |
| `worker.ts`  | Loads the engine from the Implementation clone and fights the Combats of one team size at a time.   |
