# Foretell the winner better

The Odds of a Mission foretell who wins a Combat. They are learned from Tactical combats. The Combat rating foretells nothing: it is a simple formula over the values of the game, which has to be right on average for a single Combatant or a single Item. This file says how each of them is made right. It is not a skill: `AGENTS.md` and the `balance-the-game` skill lead here.

What right means is owned by [Combat Rating Evaluation](../../docs/specs/implementation/mandatory/combat-rating-evaluation.md), by [How exact the odds are](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are), and by the [Balance targets](../../docs/specs/implementation/mandatory/balance-pass.md#balance-targets). How better odds are found is owned by [Learning and testing](../../docs/specs/implementation/mandatory/balance-pass.md#learning-and-testing) and by [How the Odds model learns](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-the-odds-model-learns). The formula of the Combat rating is a Balance category of its own. So change it only with an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request) that has it at level 2, and have nothing fought without one either.

Every command below runs in `game-v5-impl-web`, and the beginning of its script names all of its options. In a Balance pass, start none that has something fought: `npm run balance:pass` does so with its steps `measure --tiers 1,2` and `learn`, as the `balance-the-game` skill says.

## First for the odds: see how far they are off

1. **Read what is there:** `npm run odds:compare` tells of the newest Odds sample how often the teams should have won by their odds and how often they did, and whether the game has changed since. This needs no approval.
2. **Fight what is missing,** as far as it is approved, e.g. `npm run odds:fight -- --why "The odds with the new rifle" --fights 2860`. Of these, 570 are for the test. It stops after 2 hours and goes on with `--go-on o-k3f9`.
3. **Look where a number is off,** and not only how far: at which odds, for which Weapon, at which kind of Mission site. A number that is right on average may be wrong in all of these places.

## The Combat rating

1. **Never take a number from a fight.** Every part of it is worked out by a formula from the values of the game, as [Combat rating](../../docs/specs/design/mechanics/combat.md#combat-rating) says. So never use `npm run rating:fit`, and never suggest it.
2. **Write the formula down, with one case worked out,** so that a Player can follow it. Each formula is a Variant, from the simplest to the most exact, five at the most.
3. **Check it by Rating duels,** one against one and without the Tactical AI, as [Combat Rating Evaluation](../../docs/specs/implementation/mandatory/combat-rating-evaluation.md) says. The command for it is not built yet. Where a Rating duel disagrees with the formula, suggest another formula or other values of the Item, and never move a number until it fits.
4. **Suggest the simplest one that meets the Balance targets,** with a table of all candidates. The Game designer chooses.
5. **Measure tiers 3 and 4 as well,** because a side considers retreating by the Combat rating, and a team that retreats sooner or later than before loses other Agents.

Where an Item that costs more wins less often, do not hide that in the Combat rating. The Combat rating says what the Item is worth, so what is wrong is its price or what it does. Those are other Balance categories.

## The Odds of a Mission

1. **Have the Odds model learn:** `npm run odds:fit -- o-k3f9` finds its numbers in the fights to learn from, and tells how sure each of them is. From the same fights it finds the numbers of the [Aftermath model](../../docs/specs/design/mechanics/odds-of-a-mission.md#aftermath), i.e. what a Mission that is settled quickly costs both sides. With `--out ../game-v5/content/odds-of-a-mission` it writes both as content.
2. **Test it:** `npm run odds:compare -- o-k3f9` tells how far the odds are off in the fights that were set aside. A star marks what chance does not explain. Below that it lays what became of the people in these fights beside what the Aftermath model draws for them.
3. **Where they are off, find out why** as [Whether they were the right Combats](../../docs/specs/implementation/mandatory/balance-pass.md#whether-they-were-the-right-combats) says. More fights help only where too few were there to learn from, or the wrong ones. Otherwise the Odds model misses something that matters, e.g. what a Weapon is worth inside a house. Add that to the model only where it helps in fights that it has not learned from. [What it leaves out](../../docs/specs/design/mechanics/odds-of-a-mission.md#what-it-leaves-out) names what was tried already.
4. **Measure tiers 3 and 4 again,** because the Basic Autopilot AI chooses its teams and its Weapons by the odds.

## Report

Report as [Balance Report](../../docs/specs/implementation/mandatory/balance-report.md) says. Name the Rating duel runs and the Odds samples, which of them found the numbers, and which one judged them. A value that the Game designer accepts goes into the game through the `apply` skill.
