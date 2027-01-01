# Foretell the winner better

The Odds of a Mission foretell who wins a Combat. They are learned from Tactical combats. This file says how they are made right. It is not a skill: `AGENTS.md` and the `balance-the-game` skill lead here.

The Combat rating foretells nothing. It is a simple formula over the values of the game, and [Combat Rating Pass](../../docs/specs/implementation/mandatory/combat-rating-pass.md) says how it is made right.

What right means is owned by [How exact the odds are](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-exact-the-odds-are) and by the [Balance targets](../../docs/specs/implementation/mandatory/balance-pass.md#balance-targets). How better odds are found is owned by [Learning and testing](../../docs/specs/implementation/mandatory/balance-pass.md#learning-and-testing) and by [How the Odds model learns](../../docs/specs/design/mechanics/odds-of-a-mission.md#how-the-odds-model-learns). Have nothing fought without an approved [Balancing request](../../docs/specs/implementation/mandatory/balancing.md#balancing-request).

Every command below runs in `game-v5-impl-web`, and the beginning of its script names all of its options. In a Balance pass, start none that has something fought: `npm run balance:pass` does so with its steps `measure --tiers 2` and `learn`, as the `balance-the-game` skill says.

## First: see how far they are off

1. **Read what is there:** `npm run odds:compare` tells of the newest Odds sample how often the teams should have won by their odds and how often they did, and whether the game has changed since. This needs no approval.
2. **Fight what is missing,** as far as it is approved, e.g. `npm run odds:fight -- --why "The odds with the new rifle" --fights 2860`. Of these, 570 are for the test. It stops after 2 hours and goes on with `--go-on o-k3f9`.
3. **Look where a number is off,** and not only how far: at which odds, for which Weapon, at which kind of Mission site. A number that is right on average may be wrong in all of these places.

## Then: make them right

1. **Have the Odds model learn:** `npm run odds:fit -- o-k3f9` finds its numbers in the fights to learn from, and tells how sure each of them is. From the same fights it finds the numbers of the [Aftermath model](../../docs/specs/design/mechanics/odds-of-a-mission.md#aftermath), i.e. what a Mission that is settled quickly costs both sides. With `--out ../game-v5/content/odds-of-a-mission` it writes both as content.
2. **Test it:** `npm run odds:compare -- o-k3f9` tells how far the odds are off in the fights that were set aside. A star marks what chance does not explain. Below that it lays what became of the people in these fights beside what the Aftermath model draws for them.
3. **Where they are off, find out why** as [Whether they were the right Combats](../../docs/specs/implementation/mandatory/balance-pass.md#whether-they-were-the-right-combats) says. More fights help only where too few were there to learn from, or the wrong ones. Otherwise the Odds model misses something that matters, e.g. what a Weapon is worth inside a house. Add that to the model only where it helps in fights that it has not learned from. [What it leaves out](../../docs/specs/design/mechanics/odds-of-a-mission.md#what-it-leaves-out) names what was tried already.
4. **Measure tiers 3 and 4 again,** because the Basic Autopilot AI chooses its teams and its Weapons by the odds.

## Report

Report as [Balance Report](../../docs/specs/implementation/mandatory/balance-report.md) says. Name the Odds samples, which of them found the numbers, and which one judged them. A value that the Game designer accepts goes into the game through the `apply` skill.
