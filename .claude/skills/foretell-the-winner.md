# Foretell the winner better

Two numbers foretell who wins a Combat: the Combat rating, and the Odds of a Mission, which are counted in Quick combats. This file says how each of them is made right. It is not a skill: `AGENTS.md` and the `balance-the-game` skill lead here.

What right means is owned by [What a higher Combat rating is worth](../../docs/specs/design/mechanics/combat.md#what-a-higher-combat-rating-is-worth), by [How exact they are](../../docs/specs/design/mechanics/quick-combat.md#how-exact-they-are), and by tier 2 of the [Balance targets](../../docs/specs/implementation/mandatory/balancing.md#balance-targets). How better numbers are found is owned by [From Match-ups to better numbers](../../docs/specs/implementation/mandatory/balancing.md#from-match-ups-to-better-numbers). Both numbers are Balance categories of their own, "The formula of the Combat rating" and "The logic of Quick combat". So start only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request) that has the one you change at level 2.

Every command below runs in `game-v5-impl-web`, and the beginning of its script names all of its options.

## First for both: see how far they are off

1. **Read what is there:** `npm run rating:compare` tells of the newest Match-up run how often the teams should have won by each number and how often they did, and which of its Combats no longer count. This needs no approval. The Game designer sees the same on the Values screen, on the tab "Match-ups".
2. **Fight what is missing,** as far as it is approved, e.g. `npm run match-ups:fight -- --why "To measure both numbers" --change weapons,armors,explosives,numbers --course`. Only `--course` keeps what Quick combat is measured from. Leave a second run with another `--seed` for the check at the end.
3. **Look where a number is off,** and not only how far: at which share of the Combat rating, for which Weapon, at which kind of Mission site. A number that is right on average may be wrong in all of these places.

## The Combat rating

1. **Find numbers:** `npm run rating:fit -- m-k3f9` tells which `combat_rating` of each Weapon and Explosive, which growth of each Attribute, and which other values fit the Combats best. Beside each stands how sure it is. It also tells how well they foretell Combats that had no part in finding them.
2. **Make them readable.** Players read the formula in the Compendium, so take round numbers, and add a part to the formula only where it clearly helps. Write each candidate as a Variant, from the simplest to the most exact, five at the most.
3. **Lay the candidates beside each other** by the same Combats: `npm run rating:compare -- m-k3f9 --variant <name>`. Nothing has to be fought for that.
4. **Suggest the simplest one that meets the Balance targets,** with a table of all candidates and how well each foretells the winner. The Game designer chooses.
5. **Check the chosen one with new Combats,** because a side considers retreating by the Combat rating: `npm run match-ups:fight -- --why "To check the formula" --variant <name> --seed 2`. Then measure tiers 3 and 4 as well, because the Basic Autopilot AI chooses its teams and its Weapons by it.

Where an Item that costs more wins less often, do not hide that in the Combat rating. The Combat rating says what the Item is worth, so what is wrong is its price or what it does. Those are other Balance categories.

## The Odds of a Mission

1. **Read what was tried before** in the task "Bring Quick combat closer to Tactical combat" in [TODOs](../../docs/specs/governance/process/todos.md), with its list of what to try next.
2. **Find numbers:** `npm run quick:fit -- m-k3f9` measures the values of the Quick combat from what both sides did in the Tactical combats, i.e. from their courses.
3. **Lay both kinds of Combat beside each other** with a run that had no part in finding the numbers: `npm run quick:compare -- m-p2w8`, and with other values `--variant <name>`. Look at strong teams most of all, because these are the ones that are sent in a Campaign.
4. **Keep a Quick combat quick.** The odds are counted anew with every change of a team, so 200 of them have to take a fraction of a second.
5. **Measure tier 4 again.** Its Campaigns are fought with Quick combats, so other numbers there change what it tells.

## Report

Report as [The report](../../docs/specs/implementation/mandatory/balancing.md#the-report) says. Name the Match-up runs, which of them found the numbers, and which one judged them. A value that the Game designer accepts goes into the game through the `apply` skill.
