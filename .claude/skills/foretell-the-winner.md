# Foretell the winner better

Two numbers foretell who wins a Combat: the Combat rating, which is simple and right only on average, and the Odds of a Mission, which are learned from Tactical combats. This file says how each of them is made right. It is not a skill: `AGENTS.md` and the `balance-the-game` skill lead here.

What right means is owned by [What a higher Combat rating is worth](../../docs/specs/design/mechanics/combat.md#what-a-higher-combat-rating-is-worth), by [How exact the odds are](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are), and by tier 2 of the [Balance targets](../../docs/specs/implementation/mandatory/balance-pass.md#balance-targets). How better numbers are found is owned by [Learning and testing](../../docs/specs/implementation/mandatory/balance-pass.md#learning-and-testing) and by [How the Odds model learns](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-the-odds-model-learns). The formula of the Combat rating is a Balance category of its own. So change it only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request) that has it at level 2, and have nothing fought without one either.

Every command below runs in `game-v5-impl-web`, and the beginning of its script names all of its options. In a Balance pass, start none that has something fought: `npm run balance:pass` does so with its steps `measure --tiers 1,2` and `learn`, as the `balance-the-game` skill says.

## First for both: see how far they are off

1. **Read what is there:** `npm run odds:compare` tells of the newest Odds sample how often the teams should have won by each number and how often they did, and whether the game has changed since. This needs no approval.
2. **Fight what is missing,** as far as it is approved, e.g. `npm run odds:fight -- --why "The odds with the new rifle" --fights 2860`. Of these, 570 are for the test. It stops after 2 hours and goes on with `--go-on o-k3f9`.
3. **Look where a number is off,** and not only how far: at which odds, for which Weapon, at which kind of Mission site. A number that is right on average may be wrong in all of these places.

## The Combat rating

1. **Find numbers.** They are found in Match-ups, in which a single thing changes, e.g. `npm run match-ups:fight -- --why "To measure the Combat rating" --change weapons,armors,explosives,numbers`. Then `npm run rating:fit -- m-k3f9` tells which `combat_rating` of each Weapon and Explosive, which growth of each Attribute, and which other values fit the Combats best. Beside each stands how sure it is. It also tells how well they foretell Combats that had no part in finding them. Then lay the Weapons beside those of the Odds model, in `content/odds-of-a-mission/odds_model.yaml`, whose numbers come from far more varied teams. Where the two disagree on which of two Weapons is the better one, one of them is wrong. Which one shows in what Agents with each of the two do in the same team.
2. **Make them readable.** Players read the formula in the Compendium, so take round numbers, and add a part to the formula only where it clearly helps. Write each candidate as a Variant, from the simplest to the most exact, five at the most.
3. **Lay the candidates beside each other** by the same Combats: `npm run rating:compare -- m-k3f9 --variant <name>`. Nothing has to be fought for that.
4. **Suggest the simplest one that meets the Balance targets,** with a table of all candidates and how well each foretells the winner. The Game designer chooses.
5. **Check the chosen one with new Combats,** because a side considers retreating by the Combat rating: `npm run match-ups:fight -- --why "To check the formula" --variant <name> --seed 2`. Then measure tiers 3 and 4 as well, because a team that retreats sooner or later than before loses other Agents.

Where an Item that costs more wins less often, do not hide that in the Combat rating. The Combat rating says what the Item is worth, so what is wrong is its price or what it does. Those are other Balance categories.

## The Odds of a Mission

1. **Have the Odds model learn:** `npm run odds:fit -- o-k3f9` finds its numbers in the fights to learn from, and tells how sure each of them is. From the same fights it finds the numbers of the [Aftermath model](../../docs/specs/design/mechanics/odds-of-a-mission.md#aftermath), i.e. what a Mission that is settled quickly costs both sides. With `--out ../game-v5/content/odds-of-a-mission` it writes both as content.
2. **Test it:** `npm run odds:compare -- o-k3f9` tells how far the odds are off in the fights that were set aside. A star marks what chance does not explain. Below that it lays what became of the people in these fights beside what the Aftermath model draws for them.
3. **Where they are off, find out why** as [Whether they were the right Combats](../../docs/specs/implementation/mandatory/balance-pass.md#whether-they-were-the-right-combats) says. More fights help only where too few were there to learn from, or the wrong ones. Otherwise the Odds model misses something that matters, e.g. what a Weapon is worth inside a house. Add that to the model only where it helps in fights that it has not learned from. [What it leaves out](../../docs/specs/design/mechanics/odds-of-a-mission.md#what-it-leaves-out) names what was tried already.
4. **Measure tiers 3 and 4 again,** because the Basic Autopilot AI chooses its teams and its Weapons by the odds.

## Quick combat

The Quick win rate only gives a first idea of values that are tried out, e.g. of a Weapon with more damage, since the odds know nothing of such a change before the Odds model has learned anew. The Game designer has decided to leave the numbers of the Quick combat as they are, so do not measure them again. Where the Quick win rate and the odds differ in the game as it is, trust the odds. How far the two kinds of Combat lie apart shows with `npm run quick:compare -- m-p2w8`, by the Combats of a Match-up run.

## Report

Report as [The report](../../docs/specs/implementation/mandatory/balance-pass.md#the-report) says. Name the Match-up runs and the Odds samples, which of them found the numbers, and which one judged them. A value that the Game designer accepts goes into the game through the `apply` skill.
