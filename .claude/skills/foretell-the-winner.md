# Foretell the winner better

Two numbers foretell who wins a Combat: the Combat rating, which is simple and right only on average, and the Odds of a Mission, which are learned from Tactical combats. This file says how each of them is made right. It is not a skill: `AGENTS.md` and the `balance-the-game` skill lead here.

What right means is owned by [What a higher Combat rating is worth](../../docs/specs/design/mechanics/combat.md#what-a-higher-combat-rating-is-worth), by [How exact the odds are](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are), and by tier 2 of the [Balance targets](../../docs/specs/implementation/mandatory/balance-pass.md#balance-targets). How better numbers are found is owned by [Learning and testing](../../docs/specs/implementation/mandatory/balance-pass.md#learning-and-testing) and by [How the Odds model learns](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-the-odds-model-learns). The formula of the Combat rating is a Balance category of its own. So change it only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request) that has it at level 2, and have nothing fought without one either.

Every command below runs in `game-v5-impl-web`, and the beginning of its script names all of its options.

## First for both: see how far they are off

1. **Read what is there:** `npm run odds:compare` tells of the newest Odds sample how often the teams should have won by each number and how often they did, and whether the game has changed since. This needs no approval.
2. **Fight what is missing,** as far as it is approved, e.g. `npm run odds:fight -- --why "The odds with the new rifle" --fights 2860`. Of these, 570 are for the test. It stops after 2 hours and goes on with `--go-on o-k3f9`.
3. **Look where a number is off,** and not only how far: at which odds, for which Weapon, at which kind of Mission site. A number that is right on average may be wrong in all of these places.

## The Combat rating

1. **Find numbers.** They are found in Match-ups, in which a single thing changes, e.g. `npm run match-ups:fight -- --why "To measure the Combat rating" --change weapons,armors,explosives,numbers`. Then `npm run rating:fit -- m-k3f9` tells which `combat_rating` of each Weapon and Explosive, which growth of each Attribute, and which other values fit the Combats best. Beside each stands how sure it is. It also tells how well they foretell Combats that had no part in finding them.
2. **Make them readable.** Players read the formula in the Compendium, so take round numbers, and add a part to the formula only where it clearly helps. Write each candidate as a Variant, from the simplest to the most exact, five at the most.
3. **Lay the candidates beside each other** by the same Combats: `npm run rating:compare -- m-k3f9 --variant <name>`. Nothing has to be fought for that.
4. **Suggest the simplest one that meets the Balance targets,** with a table of all candidates and how well each foretells the winner. The Game designer chooses.
5. **Check the chosen one with new Combats,** because a side considers retreating by the Combat rating: `npm run match-ups:fight -- --why "To check the formula" --variant <name> --seed 2`. Then measure tiers 3 and 4 as well, because the Basic Autopilot AI chooses its teams and its Weapons by it.

Where an Item that costs more wins less often, do not hide that in the Combat rating. The Combat rating says what the Item is worth, so what is wrong is its price or what it does. Those are other Balance categories.

## The Odds of a Mission

1. **Have the Odds model learn:** `npm run odds:fit -- o-k3f9` finds its numbers in the fights to learn from, and tells how sure each of them is. With `--out ../game-v5/content/odds-of-a-mission` it writes them as content.
2. **Test it:** `npm run odds:compare -- o-k3f9` tells how far the odds are off in the fights that were set aside. A star marks what chance does not explain.
3. **Where they are off, find out why** as [Whether they were the right Combats](../../docs/specs/implementation/mandatory/balance-pass.md#whether-they-were-the-right-combats) says. More fights help only where too few were there to learn from, or the wrong ones. Otherwise the Odds model misses something that matters, e.g. what a Weapon is worth inside a house. Add that to the model only where it helps in fights that it has not learned from.
4. **Measure tiers 3 and 4 again,** because the Basic Autopilot AI chooses its teams and its Weapons by the odds.

## Quick combat

The Quick win rate estimates the same for values that are only tried out, so it is worth something only while Quick combats end about like Tactical combats.

1. **Read what was tried before** in the task "Bring Quick combat closer to Tactical combat" in [TODOs](../../docs/specs/governance/process/todos.md), with its list of what to try next.
2. **Find numbers:** `npm run quick:fit -- m-k3f9` measures the values of the Quick combat from what both sides did in the Tactical combats of a Match-up run that was fought with `--course`.
3. **Lay both kinds of Combat beside each other** with a run that had no part in finding the numbers: `npm run quick:compare -- m-p2w8`, and with other values `--variant <name>`.
4. **Keep a Quick combat quick.** The Quick win rate is counted anew with every change of a team, so 200 Quick combats have to take a fraction of a second.

## Report

Report as [The report](../../docs/specs/implementation/mandatory/balance-pass.md#the-report) says. Name the Match-up runs and the Odds samples, which of them found the numbers, and which one judged them. A value that the Game designer accepts goes into the game through the `apply` skill.
