# Balance Pass Audit Log, 2027-01-01

| Metadata | Value |
| --- | --- |
| Spec ID | BPSTUDY3 |
| Family | Autopilot Studies |
| Audience | Game designer, AI designer, Implementer |
| Owns | What came of the first Combat rating pass, and what its Balance report of 2027-01-01 measured: how often whatever is rated higher or costs more also wins more, and why it sometimes does not, which Attributes help in no Rating duel, and what the agent suggests. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The third [Balance pass](../mandatory/balance-pass.md#glossary) is the first [Combat rating pass](../mandatory/combat-rating-pass.md#glossary). It asks whether the Combat rating tells the truth about the game as it is at commit `f79009a`. No value was changed for it.

In Simultaneous fights, in which every Mission is fought, the Combat rating of a Weapon is mostly right. In Turn-based fights it is often wrong. No pair of Armors is out of order for sure, and one pair of Explosives is.

Three of the twelve Attributes help in none of the Rating duels. So no pair of Combatants was fought, because nobody could tell yet whether their Combat ratings are right.

The agent suggests three changes, and four questions wait for the Game designer. As soon as a value changes that decides how a fight goes, the numbers here are stale.

# What came of it

**Still open.** This [Combat rating pass](../mandatory/combat-rating-pass.md#glossary) waits for the Game designer, who answers [four questions](#what-is-still-open). [The formula of the Combat rating](../../../derived/formulas.md#combat-rating) is the same as before, and no [Variant](../../design/foundation/variants.md#glossary) is in the game.

For equipment, the first five of its [nine steps](../mandatory/combat-rating-pass.md#steps) are done. For [Combatants](../../design/mechanics/domain-model.md#combatants) it stopped at the second one, because [three Attributes help nowhere](#three-attributes-help-nowhere).

# Every Variant that was tried

None. The Game designer had only the formula of today judged.

# Why each one was rejected

Nothing was tried, so nothing was rejected.

# The Balance report of 2027-01-01

**The [Combat rating of a Weapon](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) is mostly right in [Simultaneous](../../design/mechanics/tactical-combat.md#play) fights and often wrong in [Turn-based](../../design/mechanics/tactical-combat.md#play) ones. Combatants cannot be judged yet.**

The Game designer can look at every fight behind this [Balance report](../mandatory/balance-pass.md#glossary). [`r-utbg`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg) opens all of them on the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md#glossary), and a name like [`r-utbg/15`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/15) opens one [Rating pair](../mandatory/combat-rating-evaluation.md#glossary). At the end, [four questions](#what-is-still-open) wait for an answer.

Three numbers sum it up. They have the [Result basis](../mandatory/result-basis.md#glossary) of [all Balance targets](#balance-targets), and the last column counts only the Simultaneous half of the same fights:

| What | Wanted | Measured | In Simultaneous fights alone |
| --- | --- | --- | --- |
| [Weapons that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | None | 11 of 53 pairs, 5 of them for sure | 6 of 53 pairs, 2 of them for sure |
| [Armors that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | None | 3 of 28 pairs, none of them for sure | 6 of 28 pairs, none of them for sure |
| [Attributes that help in no Rating duel](../mandatory/combat-rating-evaluation.md#the-check-that-every-attribute-matters) | None | 3 of 12 | – |

## Method

Everything here comes from [Rating duels](../mandatory/combat-rating-evaluation.md#rules-of-every-rating-duel): one against one, on ground that favours neither. Both follow a [Fixed behaviour](../mandatory/combat-rating-evaluation.md#glossary), so the Tactical AI decided nothing. Half of the fights are Simultaneous, and half are Turn-based.

- **Wins** are always wins of 100 fights. [A fight that nobody won counts as half a win for each](../mandatory/combat-rating-evaluation.md#rules-of-every-rating-duel).
- **Out of order** is a pair of which the one that is rated higher, or that costs more, does not win more than half.
- **For sure** means that a pair would stand out [even as the worst of all pairs of its kind](../mandatory/balance-pass.md#items-that-cost-more-and-win-less). Whatever is not called sure may be chance.

### What a second count corrected

Another agent, who did not know this report, counted all 46,416 fights again with programs of its own, and had 27,336 of them shown again. Nearly every number was the same. Three things had been wrong in the first version of this report and are corrected here:

- **32 fights do not count.** Somebody with a C4 charge stood too far away to throw it, tried again in every [Tick](../../design/mechanics/tactical-combat.md#play), and never shot. [Correction 8 of the Rating duels](#what-would-change-in-the-rating-duels) would repair that. The Combat rating viewer still counts these fights, so it shows 6 pairs of [Explosives](#explosives) out of order, and not 4.
- **Race to cover needs another repair** than the agent had suggested. [Correction 2](#what-would-change-in-the-rating-duels) is new.
- **One pair of Weapons more is out of order in the open,** in Simultaneous fights. Each of the two had won exactly half, and the game had missed that by a rounding error.

### What was approved

The Game designer approved this [Balancing request](../mandatory/balancing.md#glossary) on 2027-01-01, to be carried out once the Combat rating viewer and the Combat rating pass were in place:

| Part | What was asked for | What was used |
| --- | --- | --- |
| Question | "Does every [Attribute](../../design/mechanics/attributes.md#glossary) matter, and does whatever is rated higher or costs more also win more?" | Answered for the Attributes, the Weapons, the Armors, and the [Explosives](../../design/mechanics/tactical-combat.md#blasts) |
| Levels | "Level 1, Comment, for Prices, What equipment does, and the formula of the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight). Everything else stays at level 0." | The same. So this report tells what the rules of a fight do, and suggests nothing about them. |
| Variants | "None. The values of the game stay as they are." | None |
| Runs | "First 36,000 [Rating duels](../mandatory/combat-rating-evaluation.md#glossary) for the Attribute check, then 10,416 for equipment. If every Attribute helps somewhere, also 24,000 for 400 pairs of Combatants." | 36,000 and 10,416. The 24,000 were not fought, because three Attributes help nowhere. |
| Time | "About 10 minutes of fighting, and at most 1 hour with the report" | 8 min 53 s of fighting. The report was ready after about 1 h 10 min, i.e. 10 minutes later than approved, and [corrected](#what-a-second-count-corrected) about 2 hours later. |

### What was played

The [Balance pass](../mandatory/balance-pass.md#glossary) is `b-a15s`, and everything that it had fought is the [Rating duel run](../mandatory/combat-rating-evaluation.md#glossary) `r-utbg`, with the seed `utbg` and the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) of `f79009a`:

| Rating pairs | What differs between the two | Rating duels |
| --- | --- | --- |
| [`r-utbg/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/1) to [`r-utbg/12`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12) | [Two levels more of one Attribute](../mandatory/combat-rating-evaluation.md#the-check-that-every-attribute-matters), for each of the twelve | 3,000 each, 36,000 in all |
| [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) | [The Weapon](../mandatory/combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-equipment), each of 11 against each other one | 144 each, 7,920 in all |
| [`r-utbg/68`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/68) to [`r-utbg/95`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/95) | The Armor, each of 8 against each other one | 72 each, 2,016 in all |
| [`r-utbg/96`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/96) to [`r-utbg/105`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/105) | The Explosive, each of 5 against each other one | 48 each, 480 in all. [32 of them do not count](#what-a-second-count-corrected). |

## How right the Combat rating is

Nothing was measured about the Odds of a Mission, because no [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) was fought.

### Weapons

Of two Weapons, the one with the higher Combat rating should win more, and the more so, the further apart the two Combat ratings are. In Simultaneous fights that is so. In Turn-based ones a higher Combat rating helps only from about 1.2 times on.

![Two charts beside each other. In each, the axis below says How many times as high the Combat rating is, and the axis at the left says Wins of the Weapon that is rated higher, of 100 fights. At 50 a dashed line says Both win equally often. By Combat mode: the line Simultaneous rises from 54 to 85. The line Turn-based stays just below 50 up to 1.13 times, and then lies between 62 and 68. By distance: the lines Near, 6 Tiles, Middle, 12 Tiles, and Far, 20 Tiles lie close together, and only at the right end the line Far stays behind.](../../../images/visuals/balance-pass-2027-01-01/rated-higher-wins-more.svg 'In Simultaneous fights the Weapon that is rated higher wins more from the start, and in Turn-based ones only once it is rated 1.2 times as high. Each dot stands for a fifth of all pairs of Weapons.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| By [Combat mode](../../design/mechanics/tactical-combat.md#play), Simultaneous | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 3,816 Rating duels of `r-utbg` | Baseline | Baseline, `f79009a` |
| By Combat mode, Turn-based | – | – | [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 3,816 Rating duels of `r-utbg` | Baseline | Baseline, `f79009a` |
| By distance | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), half of the same 7,632 Rating duels, and [Tactical – Turn-based](../mandatory/result-basis.md#tactical), the other half | Baseline | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Dots and the lines between them | The 53 pairs of Weapons with different Combat ratings, sorted by how far these are apart, in five groups of 10 or 11 pairs. Each dot is one group. | Fought: the Rating pairs [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67), without the two whose Combat ratings are equal |
| Dashed line, Both win equally often | 50 wins of 100 fights. Every dot should lie above it. | – |
| Axis below, How many times as high the Combat rating is | The higher Combat rating divided by the lower one, on average in the group. The steps are as wide as the ratios are large. | The [Combat ratings](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) of today |
| Axis at the left, Wins of the Weapon that is rated higher, of 100 fights | How often it won | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) in the Rating duels |
| How far to trust it | Chance may shift each dot by 2 to 4. The groups hold different Weapons, so a dip in a line may come from a single bad pair. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Combat mode  | Times as high | Wins | Chance may shift it by | Pairs |
| ------------ | ------------- | ---- | ---------------------- | ----- |
| Simultaneous | 1.06          | 54   | ±3                     | 11    |
| Simultaneous | 1.13          | 69   | ±3                     | 10    |
| Simultaneous | 1.22          | 75   | ±2                     | 11    |
| Simultaneous | 1.33          | 74   | ±3                     | 10    |
| Simultaneous | 1.55          | 85   | ±2                     | 11    |
| Turn-based   | 1.06          | 48   | ±3                     | 11    |
| Turn-based   | 1.13          | 49   | ±3                     | 10    |
| Turn-based   | 1.22          | 67   | ±3                     | 11    |
| Turn-based   | 1.33          | 62   | ±3                     | 10    |
| Turn-based   | 1.55          | 68   | ±3                     | 11    |

<!-- visual: numbers -->

| Distance | Times as high | Wins | Chance may shift it by | Pairs |
| --- | --- | --- | --- | --- |
| Near, 6 [Tiles](../../design/mechanics/tactical-combat.md#combat-map) | 1.06 | 52 | ±4 | 11 |
| Near, 6 Tiles | 1.13 | 59 | ±4 | 10 |
| Near, 6 Tiles | 1.22 | 70 | ±3 | 11 |
| Near, 6 Tiles | 1.33 | 69 | ±4 | 10 |
| Near, 6 Tiles | 1.55 | 82 | ±3 | 11 |
| Middle, 12 Tiles | 1.06 | 52 | ±4 | 11 |
| Middle, 12 Tiles | 1.13 | 58 | ±4 | 10 |
| Middle, 12 Tiles | 1.22 | 70 | ±4 | 11 |
| Middle, 12 Tiles | 1.33 | 68 | ±4 | 10 |
| Middle, 12 Tiles | 1.55 | 79 | ±3 | 11 |
| Far, 20 Tiles | 1.06 | 50 | ±3 | 11 |
| Far, 20 Tiles | 1.13 | 59 | ±4 | 10 |
| Far, 20 Tiles | 1.22 | 73 | ±3 | 11 |
| Far, 20 Tiles | 1.33 | 67 | ±4 | 10 |
| Far, 20 Tiles | 1.55 | 70 | ±3 | 11 |

Which Weapon is good depends far more on the Combat mode than on the distance. The Laser pistol, the Submachine gun, and the other two pistols win far more often in Simultaneous fights. The Machine gun, the Sniper rifle, the Rifle, and the Augmented rifle do so in Turn-based ones, and [there is a reason for that](#one-number-stands-for-two-combat-modes).

![Eleven rows, one for each Weapon, from the highest Combat rating to the lowest. Beside each name stand its Combat rating and its Price. Two dots in each row, Simultaneous and Turn-based, show its Wins against all other Weapons, of 100 fights, and the number for Both stands at the right. The widest gaps belong to the Sniper rifle, the Basic pistol, the Machine gun, and the Laser pistol.](../../../images/visuals/balance-pass-2027-01-01/weapons-by-combat-mode.svg 'The pistols and the Submachine gun are for Simultaneous fights, and the Machine gun and the Sniper rifle for Turn-based ones. The highest Combat rating stands first, so each colour should move to the left from row to row.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Simultaneous | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 3,960 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |
| Turn-based | – | – | [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 3,960 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, Simultaneous, and orange dots, Turn-based | How often the Weapon won against all ten others together | Fought: 360 Rating duels for each dot, in the Rating pairs [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) |
| Dashed line | 50 wins of 100 fights | – |
| Both, the numbers at the right | The same over both Combat modes | The same 720 Rating duels |
| Axis below, Wins against all other Weapons, of 100 fights | – | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) |
| Rows | The Weapons by their Combat rating, each with its Price in money. "–" stands where nobody can buy the Weapon, because only the simulators have it. | [The values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/combat/weapons.yaml) |
| How far to trust it | Chance may shift a dot by 5. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Weapon                | Combat rating | Price | Simultaneous | Turn-based | Both |
| --------------------- | ------------- | ----- | ------------ | ---------- | ---- |
| Laser pistol          | 145           | 300   | 77           | 46         | 62   |
| Laser rifle           | 135           | 800   | 63           | 67         | 65   |
| Submachine gun        | 125           | –     | 76           | 51         | 64   |
| Augmented laser rifle | 125           | 1,000 | 75           | 71         | 73   |
| Shotgun               | 115           | –     | 46           | 42         | 44   |
| Augmented rifle       | 110           | 80    | 46           | 66         | 56   |
| Machine gun           | 110           | 140   | 41           | 73         | 57   |
| Combat pistol         | 105           | 10    | 35           | 17         | 26   |
| Rifle                 | 100           | 30    | 37           | 55         | 46   |
| Basic pistol          | 85            | 6     | 40           | 6          | 23   |
| Sniper rifle          | 80            | –     | 13           | 56         | 35   |

Between its best distance and its worst, the wins of a Weapon differ by 10 on average, and between the two Combat modes by 21. From 6 to 20 Tiles the Sniper rifle gains most, and the two rifles with a laser gain as well. The Submachine gun, the Shotgun, and the Laser pistol lose. E.g., the Shotgun beats the Sniper rifle in 75 of 100 fights at 6 Tiles, and in 21 at 20 Tiles ([`r-utbg/40`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/40)).

![Eleven rows, one for each Weapon, from the highest Combat rating to the lowest. Beside each name stand its Combat rating and its Price. Three dots in each row, Near, 6 Tiles, Middle, 12 Tiles, and Far, 20 Tiles, show its Wins against all other Weapons, of 100 fights, and the number for All stands at the right. The three dots lie furthest apart for the Sniper rifle, with 24, 32, and 49.](../../../images/visuals/balance-pass-2027-01-01/weapons-by-distance.svg 'The further apart the two stand, the more the Sniper rifle and the two rifles with a laser win. The highest Combat rating stands first, so each colour should move to the left from row to row.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), half of 7,920 Rating duels of `r-utbg`, and [Tactical – Turn-based](../mandatory/result-basis.md#tactical), the other half | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, Near, 6 Tiles, orange dots, Middle, 12 Tiles, and grey dots, Far, 20 Tiles | How often the Weapon won at this distance against all ten others together, in the open and behind half-walls | Fought: 240 Rating duels for each dot, in the Rating pairs [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) |
| Dashed line | 50 wins of 100 fights | – |
| All, the numbers at the right | The same over the three distances | The same 720 Rating duels |
| Axis below, Wins against all other Weapons, of 100 fights | – | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) |
| How far to trust it | Chance may shift a dot by 6. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Weapon                | Combat rating | Price | Near, 6 Tiles | Middle, 12 Tiles | Far, 20 Tiles | All |
| --------------------- | ------------- | ----- | ------------- | ---------------- | ------------- | --- |
| Laser pistol          | 145           | 300   | 65            | 62               | 57            | 62  |
| Laser rifle           | 135           | 800   | 60            | 64               | 72            | 65  |
| Submachine gun        | 125           | –     | 70            | 63               | 58            | 64  |
| Augmented laser rifle | 125           | 1,000 | 68            | 69               | 81            | 73  |
| Shotgun               | 115           | –     | 47            | 49               | 36            | 44  |
| Augmented rifle       | 110           | 80    | 56            | 57               | 56            | 56  |
| Machine gun           | 110           | 140   | 58            | 58               | 55            | 57  |
| Combat pistol         | 105           | 10    | 28            | 26               | 23            | 26  |
| Rifle                 | 100           | 30    | 49            | 48               | 41            | 46  |
| Basic pistol          | 85            | 6     | 26            | 22               | 22            | 23  |
| Sniper rifle          | 80            | –     | 24            | 32               | 49            | 35  |

Each cell of the next chart is one Rating pair. Were every Combat rating right, all cells to the right of the empty ones would be blue.

![A table of eleven by eleven cells, with the same Weapons in the rows and in the columns, from the highest Combat rating to the lowest. Each cell says how often the Weapon of its row wins against that of its column, and the cells from one corner to the other are empty. To the right of these most cells are blue, and below them most are orange. Five numbers to the right are bold and orange: the Laser rifle against the Augmented laser rifle, the Shotgun against the Augmented rifle and against the Machine gun, the Combat pistol against the Rifle, and the Basic pistol against the Sniper rifle.](../../../images/visuals/balance-pass-2027-01-01/weapons-against-each-other.svg 'Most pairs of Weapons are in order. A bold number is a pair that is out of order for sure. Each cell is how many of 100 fights the Weapon of the row wins.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 72 Rating duels of `r-utbg` for each cell, and [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 72 more | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Rows and columns | The same eleven Weapons, in the order of their Combat ratings. The Combat rating of each row stands beside its name. | [The values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/combat/weapons.yaml) |
| Cells | How many of 100 fights the Weapon of the row wins against that of the column | Fought: 144 Rating duels for each Rating pair, [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) |
| Colour | Blue from 55 on, and orange up to 45: 70 and more, 55 to 69, 46 to 54, 31 to 45, or 30 and less | The number in the cell |
| Bold number, `*` in the numbers | The pair is out of order for sure. | [Even as the worst of all pairs](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) |
| `?` in the numbers | The pair is out of order, and that may be chance. | The same |
| How far to trust it | Chance may shift a cell by 8. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Weapon | Combat rating | Laser pistol | Laser rifle | Submachine gun | Augmented laser rifle | Shotgun | Augmented rifle | Machine gun | Combat pistol | Rifle | Basic pistol | Sniper rifle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Laser pistol | 145 | – | 55 | 49? | 39? | 65 | 45? | 51 | 89 | 60 | 93 | 72 |
| Laser rifle | 135 | 45 | – | 43? | 38* | 76 | 63 | 61 | 85 | 75 | 83 | 81 |
| Submachine gun | 125 | 51? | 57? | – | 50 | 60 | 59 | 55 | 86 | 66 | 84 | 68 |
| Augmented laser rifle | 125 | 61? | 63* | 50 | – | 78 | 74 | 69 | 88 | 78 | 84 | 81 |
| Shotgun | 115 | 35 | 24 | 40 | 22 | – | 36* | 38* | 72 | 45? | 77 | 51 |
| Augmented rifle | 110 | 55? | 37 | 41 | 26 | 64* | – | 45 | 76 | 68 | 74 | 77 |
| Machine gun | 110 | 49 | 39 | 45 | 31 | 63* | 55 | – | 74 | 58 | 76 | 78 |
| Combat pistol | 105 | 11 | 15 | 14 | 12 | 28 | 24 | 26 | – | 30* | 57 | 41? |
| Rifle | 100 | 40 | 25 | 34 | 22 | 55? | 32 | 42 | 70* | – | 75 | 67 |
| Basic pistol | 85 | 7 | 17 | 16 | 16 | 23 | 26 | 24 | 43 | 25 | – | 35* |
| Sniper rifle | 80 | 28 | 19 | 32 | 19 | 49 | 23 | 22 | 59? | 33 | 65* | – |

### Armors

The more an Armor protects, the more often it wins, with one exception. In Simultaneous fights the Reinforced battle suit wins 48 of 100 fights and the cheaper Battle suit 65, which is more than chance explains.

![Eight rows, one for each Armor, from the highest Combat rating to the lowest. Beside each name stand its Combat rating and its Price. Two dots in each row, Simultaneous and Turn-based, show its Wins against all other Armors, of 100 fights, and the number for Both stands at the right. From the Augmented battle suit to the Standard uniform the dots move to the left, except for the Reinforced battle suit, whose Simultaneous dot lies further to the left than the three below it.](../../../images/visuals/balance-pass-2027-01-01/armors-by-combat-mode.svg 'Only the Reinforced battle suit does not win as often as its Combat rating says. The highest Combat rating stands first, so each colour should move to the left from row to row.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Simultaneous | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 1,008 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |
| Turn-based | – | – | [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 1,008 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, Simultaneous, and orange dots, Turn-based | How often whoever wore the Armor won against all seven others together. Both had a Rifle. | Fought: 252 Rating duels for each dot, in the Rating pairs [`r-utbg/68`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/68) to [`r-utbg/95`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/95) |
| Dashed line | 50 wins of 100 fights | – |
| Both, the numbers at the right | The same over both Combat modes | The same 504 Rating duels |
| Axis below, Wins against all other Armors, of 100 fights | – | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) |
| Rows | The Armors by the Combat rating of whoever wears them, each with its Price in money. The Standard uniform has none, because everybody has it. | [The values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/combat/armors.yaml) |
| How far to trust it | Chance may shift a dot by 6. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Armor                     | Combat rating | Price | Simultaneous | Turn-based | Both |
| ------------------------- | ------------- | ----- | ------------ | ---------- | ---- |
| Augmented battle suit     | 161           | 4,000 | 65           | 81         | 73   |
| Reinforced battle suit    | 148           | 2,100 | 48           | 65         | 57   |
| Battle suit               | 141           | 1,200 | 65           | 66         | 65   |
| Tactical armor            | 134           | 500   | 52           | 55         | 54   |
| Reinforced ballistic vest | 122           | 270   | 52           | 45         | 48   |
| Ballistic vest            | 118           | 200   | 48           | 41         | 45   |
| Padded jacket             | 105           | 50    | 35           | 25         | 30   |
| Standard uniform          | 100           | –     | 34           | 21         | 28   |

### Explosives

Here the Combat rating tells little. The Rocket wins far more often than all others, although the C4 charge is rated higher and the Frag grenade just as high. The [Stun](../../design/mechanics/tactical-strain.md#the-body) grenade is rated lowest, and only the Rocket wins more often. [Two things](#an-early-blast-and-stun-are-worth-more-than-the-combat-ratings-say) explain that.

![Five rows, one for each Explosive, from the highest Combat rating to the lowest. Beside each name stand its Combat rating and its Price. Two dots in each row, Simultaneous and Turn-based, show its Wins against all other Explosives, of 100 fights, and the number for Both stands at the right. The dots of the Rocket lie far to the right of all others, at 96 and 67. The C4 charge, which is rated highest, wins 36 and 51, and the Stun grenade, which is rated lowest, 55 and 50.](../../../images/visuals/balance-pass-2027-01-01/explosives-by-combat-mode.svg 'The Rocket wins most, and after it the Stun grenade, but the C4 charge is rated highest. The highest Combat rating stands first, so each colour should move to the left from row to row.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Simultaneous | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 208 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |
| Turn-based | – | – | [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 240 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, Simultaneous, and orange dots, Turn-based | How often whoever had one of this Explosive won against all four others together. Both had a Rifle as well. | Fought: 96 Rating duels for each orange dot, 88 for each blue one, and 64 for the blue one of the C4 charge, in the Rating pairs [`r-utbg/96`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/96) to [`r-utbg/105`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/105). [The 32 that do not count](#what-a-second-count-corrected) are left out. |
| Dashed line | 50 wins of 100 fights | – |
| Both, the numbers at the right | The same over both Combat modes | The same 184 Rating duels, and 160 for the C4 charge |
| Axis below, Wins against all other Explosives, of 100 fights | – | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) |
| Rows | The Explosives by their Combat rating. Only the Frag grenade has a Price, because nobody can buy the others. | [The values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/tactical-combat/explosives.yaml) |
| How far to trust it | Chance may shift a dot by 7 to 9. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Explosive          | Combat rating | Price | Simultaneous | Turn-based | Both |
| ------------------ | ------------- | ----- | ------------ | ---------- | ---- |
| C4 charge          | 135           | –     | 36           | 51         | 45   |
| Frag grenade       | 130           | 10    | 26           | 50         | 38   |
| Rocket             | 130           | –     | 96           | 67         | 80   |
| Incendiary grenade | 115           | –     | 38           | 32         | 34   |
| Stun grenade       | 110           | –     | 55           | 50         | 52   |

## Balance targets

Of the eight [Balance targets](../mandatory/balance-pass.md#glossary) that this Balance pass was about, one is met, three are missed, three are open, and one was not measured. Open means that some pairs are out of order, but chance may be the reason for each of them.

![Eight Balance targets in two groups, Combat rating, and Prices of Weapons and Armor. Each has a row of squares, one for each pair, and at the right its result. An orange square is a pair Out of order for sure, a pale orange one is Out of order, but that may be chance, and the others are In order. Dashed squares are Not measured. Missed: 11 of 53 pairs of Weapons and 4 of 9 pairs of Explosives that are rated higher and do not win more, and 5 of 28 pairs of Weapons that cost more and are not rated higher.](../../../images/visuals/balance-pass-2027-01-01/targets.svg 'Some Weapons and Explosives are out of order for sure, and no Armor is. Each square is a pair, and orange ones are out of order.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Rated higher, and costs more and wins less | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 5,176 Rating duels of `r-utbg`, and [Tactical – Turn-based](../mandatory/result-basis.md#tactical), 5,208 | Baseline | Baseline, `f79009a` |
| Costs more and is not rated higher | – | – | – | Baseline | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Squares | One for each pair that is judged, and one for each of the five groups of Combatants | Counted as the definition says to which the question mark leads. |
| Out of order for sure | Chance does not explain it, or nothing was fought for it, because the values alone say it. | [Even as the worst of all pairs](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) |
| Out of order, but that may be chance | The pair did not win more than half, but only by a few fights. | The same |
| In order | The one that should win more does. | Counted in the Rating pairs [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/105`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/105) |
| Not measured | No Combatants were fought. | [Three Attributes help nowhere](#three-attributes-help-nowhere) |

<!-- visual: numbers -->

| Balance target | Group | Judged | Out of order | For sure | Result |
| --- | --- | --- | --- | --- | --- |
| [Weapons that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | 53 pairs | 11 | 5 | Missed |
| [Armors that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | 28 pairs | 3 | 0 | Open |
| [Explosives that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | 9 pairs | 4 | 1 | Missed |
| [Combatants who are rated higher and do not win more](../mandatory/balance-pass.md#combatants-who-are-rated-higher-and-do-not-win-more) | Combat rating | 5 groups | – | – | Not measured |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | 28 pairs | 5 | 5 | Missed |
| [Armors that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | 21 pairs | 0 | 0 | Met |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | 28 pairs | 2 | 0 | Open |
| [Armors that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | 21 pairs | 3 | 0 | Open |

Explosives have no pairs of prices, because only the Frag grenade can be bought. All other Balance targets stand as [the last Balance report](balance-pass-2026-12-31.md#balance-targets) left them. What probably keeps these from being met:

<!-- visual: verdicts good="Met" bad="Missed" -->

| Balance target | Group | Result | Likely cause |
| --- | --- | --- | --- |
| [Weapons that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | Missed | [One number stands for two Combat modes](#one-number-stands-for-two-combat-modes). In Simultaneous fights [the formula](#the-formula-the-price-or-the-weapon) is wrong for one pair of [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) Weapons for sure. |
| [Armors that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | Open | [A closed helmet](#a-closed-helmet-is-easy-to-hit), in two of the three pairs |
| [Explosives that are rated higher and do not win more](../mandatory/balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) | Combat rating | Missed | [An early Blast and Stun](#an-early-blast-and-stun-are-worth-more-than-the-combat-ratings-say) are worth more than the Combat ratings say. |
| [Combatants who are rated higher and do not win more](../mandatory/balance-pass.md#combatants-who-are-rated-higher-and-do-not-win-more) | Combat rating | Not measured | [Three Attributes help nowhere](#three-attributes-help-nowhere), so nobody could be judged. |
| [Weapons that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | Missed | [The Combat ratings of today were found from fights](#todays-combat-ratings-were-found-from-fights). |
| [Armors that cost more and are not rated higher](../mandatory/balance-pass.md#items-that-cost-more-and-are-not-rated-higher) | Combat rating | Met | – |
| [Weapons that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | Open | [The Laser pistol](#what-makes-no-sense-in-the-values) is cheap for what it does in Simultaneous fights. |
| [Armors that cost more and win less](../mandatory/balance-pass.md#items-that-cost-more-and-win-less) | Prices of Weapons and Armor | Open | [A closed helmet](#a-closed-helmet-is-easy-to-hit), in two of the three pairs |

How many pairs of Weapons are out of order depends on which of the same Rating duels count:

| Rating duels that count | Rated higher and does not win more, of 53 pairs | For sure | Costs more and wins less, of 28 pairs | For sure |
| --- | --- | --- | --- | --- |
| All | 11 | 5 | 2 | 0 |
| Simultaneous | 6 | 2 | 5 | 1 |
| Turn-based | 21 | 12 | 4 | 2 |
| Simultaneous, in the open | 14 | 8 | 11 | 8 |
| Simultaneous, behind half-walls | 11 | 6 | 4 | 0 |
| Turn-based, in the open | 19 | 7 | 9 | 3 |
| Turn-based, behind half-walls | 21 | 17 | 3 | 3 |
| Near, 6 Tiles | 10 | 1 | 5 | 0 |
| Middle, 12 Tiles | 11 | 1 | 3 | 0 |
| Far, 20 Tiles | 16 | 7 | 1 | 0 |

With Simultaneous fights alone, 6 pairs of Armors are out of order, none of them for sure, and 6 pairs of Explosives, 2 of them for sure.

## Why they are missed

The causes stand here from the largest to the smallest. The first four are about Weapons, the fifth is about Explosives, and the last one is about Armors.

### One number stands for two Combat modes

The two Combat modes reward different Weapons:

- **In a Simultaneous fight** each [Time Unit](../../design/mechanics/tactical-combat.md#play) counts. So a Weapon that comes up fast shoots first. E.g., a Laser pistol takes 2 TU to raise and a Machine gun 5, by [the values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/tactical-combat/weapon_handlings.yaml).
- **In a Turn-based fight** [a shot takes a fixed part of a Phase, and to raise the weapon takes nothing](../../design/mechanics/tactical-combat.md#phases). So a Weapon that is slow to bring up loses nothing by it.

So the Laser pistol beats the Machine gun in 85 of 100 Simultaneous fights, and in 16 of 100 Turn-based ones ([`r-utbg/45`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/45)). In 39 of the 55 pairs of Weapons the two Combat modes differ by more than chance explains. In 8 of them each Weapon wins for sure in one of the two: [`r-utbg/27`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/27), [`r-utbg/35`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/35), [`r-utbg/40`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/40), [`r-utbg/44`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/44), [`r-utbg/45`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/45), [`r-utbg/54`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/54), [`r-utbg/57`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/57), and [`r-utbg/63`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/63). Whatever a formula says about these 8, it is wrong in one Combat mode.

This is the largest cause. In the 11 pairs that are out of order, all taken together, the Weapon that is rated higher wins 52 of 100 Simultaneous fights, and only 28 of 100 Turn-based ones.

The first [Phase](../../design/mechanics/combat.md#combat-rounds-and-results) decides a Turn-based fight as well. In the open at 6 Tiles whoever has it wins 84 of 100 fights, at 12 Tiles 61, and at 20 Tiles 45. Hand to hand they win 88. [Each of the two has it equally often](../mandatory/combat-rating-evaluation.md#rules-of-every-rating-duel), so it favours no Weapon, but it hides part of what a Weapon is worth. In Simultaneous fights both sides win equally often. Only Hand to hand the Agents' side wins 66 of 100, because [both often fall at once](#what-would-change-in-the-rating-duels).

### In the open the first shots decide

[Shots that pass close do Composure damage](../../design/mechanics/tactical-strain.md#composure-damage), and whoever has enough of it is [Ducking](../../design/mechanics/tactical-combat.md#state-of-a-combatant) and does not shoot. With a Composure of 5, [three close shots do that](../../../derived/formulas.md#composure--ducking-threshold). From then on [one close shot in 7 TU](../../../derived/formulas.md#composure--fading-in-each-time-unit) is enough, and they never come up again.

So in a Simultaneous fight in the open, whoever places the first few shots near the other usually wins, however weak their Weapon is. In 1,694 of the 1,980 fights of two Weapons there, one of the two was Ducking before the other, and they lost 94 of 100 of these. In 430 fights one of the two never shot, and they lost every one.

Armor helps little there as well. Of two Armors the one that is rated higher wins 53 of 100 Simultaneous fights in the open, and 67 behind half-walls.

Behind half-walls whoever is Ducking first loses only 58 of 100. A Weapon has to hit a small target, and there the Weapons win that get precise:

![Eleven rows, one for each Weapon, from the highest Combat rating to the lowest. Beside each name stand its Combat rating and its Price. Two dots in each row, In the open and Behind half-walls, show its Wins against all other Weapons, of 100 Simultaneous fights, and the number for Both stands at the right. The Basic pistol wins 69 in the open and 11 behind half-walls, and the Combat pistol 53 and 17. The Augmented rifle wins 27 and 66.](../../../images/visuals/balance-pass-2027-01-01/weapons-by-cover.svg 'In the open the Basic pistol for 6 money wins more often than either rifle with a laser for 800 or 1,000. The highest Combat rating stands first, so each colour should move to the left from row to row.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), 3,960 Rating duels of `r-utbg` | Baseline, only for the order | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue dots, In the open | How often the Weapon won against all ten others together where nothing stands between the two | Fought: 180 Rating duels for each dot, in the Rating pairs [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) to [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) |
| Orange dots, Behind half-walls | The same where each of the two Kneels behind a half-wall | Fought: 180 others for each dot |
| Dashed line | 50 wins of 100 fights | – |
| Both, the numbers at the right | The same over both kinds of ground | The same 360 Rating duels |
| Axis below, Wins against all other Weapons, of 100 Simultaneous fights | – | [Counted](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) |
| How far to trust it | Chance may shift a dot by 7. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Weapon                | Combat rating | Price | In the open | Behind half-walls | Both |
| --------------------- | ------------- | ----- | ----------- | ----------------- | ---- |
| Laser pistol          | 145           | 300   | 92          | 63                | 77   |
| Laser rifle           | 135           | 800   | 62          | 65                | 63   |
| Submachine gun        | 125           | –     | 88          | 64                | 76   |
| Augmented laser rifle | 125           | 1,000 | 67          | 82                | 75   |
| Shotgun               | 115           | –     | 29          | 63                | 46   |
| Augmented rifle       | 110           | 80    | 27          | 66                | 46   |
| Machine gun           | 110           | 140   | 38          | 44                | 41   |
| Combat pistol         | 105           | 10    | 53          | 17                | 35   |
| Rifle                 | 100           | 30    | 25          | 50                | 37   |
| Basic pistol          | 85            | 6     | 69          | 11                | 40   |
| Sniper rifle          | 80            | –     | 2           | 25                | 13   |

The prices do not fit that. In the open, 11 of the 28 pairs of which one costs more are out of order, 8 of them for sure, and behind half-walls 4, none of them for sure. So on average over both the order looks better than it is on either.

How soon each Weapon shoots explains most of it. The agent had the 3,960 kept Simultaneous fights of two Weapons shown again, and read when each of the two shot first. "In the middle" is the median:

| Weapon | [Raise](../../design/mechanics/tactical-combat.md#shots) | First shot, in the middle | Shoots before the other | Never shoots | Wins |
| --- | --- | --- | --- | --- | --- |
| Laser pistol | 2 TU | After 3.2 TU | 82% | 0% | 77 |
| Submachine gun | 2 TU | After 2.9 TU | 69% | 2% | 76 |
| Augmented laser rifle | 3 TU | After 2.2 TU | 39% | 6% | 75 |
| Laser rifle | 3 TU | After 2.2 TU | 31% | 8% | 63 |
| Shotgun | 2.5 TU | After 3.2 TU | 73% | 0% | 46 |
| Augmented rifle | 3 TU | After 5.3 TU | 31% | 15% | 46 |
| Machine gun | 5 TU | After 7.7 TU | 18% | 18% | 41 |
| Basic pistol | 2 TU | After 3.3 TU | 68% | 0% | 40 |
| Rifle | 3 TU | After 5.8 TU | 22% | 14% | 37 |
| Combat pistol | 2 TU | After 1.5 TU | 68% | 0% | 35 |
| Sniper rifle | 4.5 TU | After 7.4 TU | 6% | 50% | 13 |

To shoot first is not enough, because the shots must come close. Whoever shoots more than 10 TU before the other wins only 33 of 100 fights. Most of them have a Shotgun, a Basic pistol, or a Combat pistol, which seldom hit from afar.

### The formula, the price, or the Weapon

Where a pair is out of order, [the price helps to tell what is wrong](../mandatory/combat-rating-pass.md#two-items). These are all pairs of the 8 Weapons of a Campaign of which something is wrong in one of the two Combat modes. The wins are those of the Weapon that costs more, in 72 Rating duels of each Combat mode, and bold means for sure:

| Rating pair | Costs more, with its Combat rating | Against, with its Combat rating | Wins in Simultaneous fights | What is wrong there | Wins in Turn-based fights | What is wrong there |
| --- | --- | --- | --- | --- | --- | --- |
| [`r-utbg/67`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/67) | Augmented laser rifle for 1,000, 125 | Laser rifle for 800, 135 | 71 | **The formula** | 54 | The formula |
| [`r-utbg/57`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/57) | Laser rifle for 800, 135 | Laser pistol for 300, 145 | 22 | **The price** | 68 | **The formula** |
| [`r-utbg/66`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/66) | Augmented laser rifle for 1,000, 125 | Laser pistol for 300, 145 | 46 | The price | 76 | **The formula** |
| [`r-utbg/15`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/15) | Rifle for 30, 100 | Combat pistol for 10, 105 | 51 | The formula | 89 | **The formula** |
| [`r-utbg/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/13) | Combat pistol for 10, 105 | Basic pistol for 6, 85 | 40 | What one of the two does | 75 | Nothing |
| [`r-utbg/21`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/21) | Machine gun for 140, 110 | Rifle for 30, 100 | 47 | What one of the two does | 69 | Nothing |
| [`r-utbg/22`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/22) | Machine gun for 140, 110 | Augmented rifle for 80, 110 | 48 | The price | 63 | The formula |
| [`r-utbg/44`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/44) | Laser pistol for 300, 145 | Augmented rifle for 80, 110 | 70 | Nothing | 21 | **What one of the two does** |
| [`r-utbg/45`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/45) | Laser pistol for 300, 145 | Machine gun for 140, 110 | 85 | Nothing | 16 | **What one of the two does** |
| [`r-utbg/43`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/43) | Laser pistol for 300, 145 | Rifle for 30, 100 | 83 | Nothing | 38 | What one of the two does |
| [`r-utbg/53`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/53) | Laser rifle for 800, 135 | Machine gun for 140, 110 | 80 | Nothing | 43 | What one of the two does |

In Simultaneous fights only the first two rows are sure. The Augmented laser rifle deserves a higher Combat rating than the Laser rifle, and the Laser pistol is worth more than its price.

### Today's Combat ratings were found from fights

The Combat rating of each Weapon is no result of its values. It was [found from fights](../../design/mechanics/combat.md#combat-rating), in which whole teams fought Missions. So it can be wrong without anybody seeing why. E.g., the Augmented laser rifle is rated 125 and the Laser rifle 135. Yet it is as good or better in everything but its weight, by [its handling](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/tactical-combat/weapon_handlings.yaml) and [its damage](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/combat/weapons.yaml). A formula over these values could not make such a mistake.

That those fights were Missions, and so Simultaneous, probably explains why the Combat ratings fit the Simultaneous Rating duels better.

### An early Blast and Stun are worth more than the Combat ratings say

The Combat rating of each Explosive [was found from fights](../../design/mechanics/combat.md#combat-rating) as well. Two things that an Explosive does seem to count for too little in it:

- **How soon it bursts:** at 12 Tiles a Rocket bursts 10.4 TU after somebody has begun to send it, and a C4 charge after 30 TU, by [the values of that day](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/content/tactical-combat/explosives.yaml). Between them lie the Incendiary grenade with 14.6, the Stun grenade with 16.1, and the Frag grenade with 20.6 TU. Whoever is hit first is often out of the fight before their own Explosive bursts. In all 16 Simultaneous fights between the Rocket and the C4 charge the Rocket won, 10 times within 10.4 TU ([`r-utbg/105`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/105)). Yet the C4 charge is rated 135, and the Rocket 130. In a Turn-based fight [each Explosive bursts at once](../../design/mechanics/tactical-combat.md#release), and there the C4 charge wins 51 of 100 fights against the other four, and not 36.
- **[Stun](../../design/mechanics/tactical-strain.md#stun):** it counts whatever Armor somebody wears, and whoever has as much Stun as [Health](../../design/mechanics/attributes.md#glossary) left is out of the fight. Where a Stun grenade burst, that happened at once in 73 of 84 fights between two with level 3 or 5, and in 11 of 48 with level 8. The Stun grenade is rated lowest, with 110. Yet three of the four pairs that are out of order are about it: it wins 65 of 100 fights against the Frag grenade, 67 against the Incendiary grenade, and 60 against the C4 charge ([`r-utbg/97`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/97), [`r-utbg/98`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/98), [`r-utbg/104`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/104)).

### A closed helmet is easy to hit

The more armor points somebody wears, [the easier they are to hit](../../design/mechanics/tactical-combat.md#bodies). [From 60 on](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/f79009a98a5e3d7b0a336f135f5cd15fbdae7de6/src/engine/mechanics/tactical-combat/bodies.ts) they have a closed helmet, which is a larger target than the helmet below that. At 6 Tiles the first shot at somebody with a Reinforced battle suit hits 65 of 100 times in the open and 71 times behind a half-wall. At somebody with a Battle suit it is 58 and 56. The agent read these chances in the kept fights of Combatants of level 5.

For that, the Reinforced battle suit has only 10 armor points more. [The formula](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) counts these and not the helmet. The two pairs in which that shows are [`r-utbg/86`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/86) and [`r-utbg/88`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/88).

## What was tried and given up

Nothing. Another formula was no part of the request.

## Suggested changes

None of these was tried. The first two decide how the Combat rating is judged, and the third one changes it.

<!-- visual: cards old="Today" new="Suggested" -->

| Nr | Change | Today | Suggested | Why | What it should bring | How sure | To be measured again |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Let the Simultaneous fights alone decide whether a Combat rating is right | Both Combat modes [count the same](../mandatory/combat-rating-evaluation.md#rules-of-every-rating-duel) | Only the Simultaneous Rating duels count for the Balance targets. The Turn-based ones are still fought and shown beside them. | [Every Mission is Simultaneous](../../design/mechanics/tactical-combat.md#time), and [for 8 pairs of Weapons no number is right in both](#one-number-stands-for-two-combat-modes). | Pairs that are rated higher and do not win more: Weapons 6 in place of 11, Armors 6 in place of 3, and Explosives 6 in place of 4 | Sure. It was counted in the same Rating duels. | Nothing |
| 2 | Repair the Rating duels in which an Attribute or an Explosive cannot show what it is worth | [Eight things](#what-would-change-in-the-rating-duels) that hide or reverse what somebody is worth | The eight corrections in the same table | [Three Attributes help nowhere](#three-attributes-help-nowhere), and [four do harm in some Rating duels](#where-more-of-an-attribute-does-harm). | Every Attribute helps somewhere, and Combatants can be judged. | Sure of the causes. That these numbers are enough is a guess. | The Attributes, i.e. 40,800 Rating duels. Those of the equipment still count, but for [the 32 that do not](#what-a-second-count-corrected). |
| 3 | Give each Weapon a Combat rating by a formula over its values | [A number from fights](../../design/mechanics/combat.md#combat-rating) | At most five formulas are written down and judged by the Rating duels of `r-utbg`. The simplest one that holds is then confirmed by new ones. The first is that of question AQ in [TODOs](../../governance/process/todos.md#balance-the-campaign-with-tactical-combat). | [Today's Combat ratings](#todays-combat-ratings-were-found-from-fights) contradict the values, e.g. those of the Augmented laser rifle. | Fewer than 6 pairs of Weapons out of order in Simultaneous fights, and a Combat rating that a Player can follow | A guess. AQ counts what a Weapon does in a whole [Phase](../../design/mechanics/combat.md#combat-rounds-and-results). The agent thinks that a formula for Simultaneous fights also has to count how soon the first shot comes. | 10,416 Rating duels of the equipment, with another seed |

### What would change in the Rating duels

Only the Game designer changes [the list of the Rating duels](../mandatory/combat-rating-evaluation.md#list-of-the-rating-duels) and [the Fixed behaviours](../mandatory/combat-rating-evaluation.md#fixed-behaviours):

| Nr | What | Today | Suggested | For which Attribute |
| --- | --- | --- | --- | --- |
| 1 | [Shaken](../mandatory/combat-rating-evaluation.md#tired-and-out-of-breath) | Both stand in the open, with the [Morale damage](../../design/mechanics/tactical-strain.md#the-nerve) of an [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) of 80, which is 25 | Both Kneel behind half-walls, with 20 Morale damage more, [as if a friend had just fallen](../../../derived/formulas.md#willpower--somebody-of-their-side-falls). That is 45 in all, and [the Nerve threshold](../../../derived/formulas.md#willpower--nerve-threshold) of a Willpower of 4 is 40. So their first wound already leads to a [Nerve check](../../design/mechanics/tactical-strain.md#losing-ones-nerve). | Willpower |
| 2 | [Race to cover](../mandatory/combat-rating-evaluation.md#tired-and-out-of-breath) | Both begin rested. Whoever runs out of breath walks 10 Tiles, and that gives the other [too little time to aim](#three-attributes-help-nowhere). | Both begin with an exhaustion of 80, as in Shaken. Then [breath comes back half as fast](../../../derived/formulas.md#exhaustion--energy-recovery-in-a-fight), and whoever runs out of it walks 20 Tiles. So the other is behind cover 32 TU sooner, and not 16. | Endurance |
| 3 | [Creeping up on a guard](../mandatory/combat-rating-evaluation.md#unnoticed) | The way ends behind the third half-wall, 8 Tiles from the guard. All 200 who had two levels more of Stealth came to the second one unnoticed, and 4 of the 200 others. But only 2 of these 400 came to the third one unnoticed. | It ends behind the second, 12 Tiles from the guard. The third goes. | Stealth |
| 4 | [Which Shot type](../mandatory/combat-rating-evaluation.md#fixed-behaviours) somebody chooses | The best one for themselves | The best one for somebody who is as good as the two are on average, so that both choose alike with the same Weapon | Reflexes |
| 5 | Walking toward each other, Round the corner, and Race to cover | Both set out at the same moment, so [all repetitions are alike up to the first shot](#where-more-of-an-attribute-does-harm) | Each sets out 0 to 3 TU later, by chance | Strength and Speed |
| 6 | Both fall in the same [Tick](../../design/mechanics/tactical-combat.md#play) | That is Won for the Agents' side, as [in a Mission](../../design/mechanics/tactical-combat.md#end-of-a-tactical-combat) | Half a win for each | Melee skill. Hand to hand, both fall at once in 1 of 3 Simultaneous fights. |
| 7 | [With Explosives](../mandatory/combat-rating-evaluation.md#with-explosives), in the check of the Attributes | 200 fights for each Attribute and Rating duel | 400 | Throwing accuracy |
| 8 | [Throw, then shoot](../mandatory/combat-rating-evaluation.md#fixed-behaviours), for somebody whose Explosive does not reach the other | In a Turn-based fight they shoot instead. In a Simultaneous one they try to send it again in every Tick, and never shoot. | They shoot instead in both Combat modes | None. It is for [the C4 charge](#what-a-second-count-corrected), which somebody with a Strength of 3 cannot throw 12 Tiles far. |

## Does every Attribute matter?

That was the first half of the question of this Balance pass, and the answer is no: nine of twelve help somewhere, and three help nowhere. The second half, whether whatever is rated higher or costs more also wins more, is answered above.

![A table with a row for each of the twelve Attributes and a column for each of the 14 Rating duels in six groups: In the open, Behind half-walls, With Explosives, Unnoticed, At close quarters, and Tired and out of breath. Each cell says how often whoever has two levels more wins. At the right stand All and the Combat rating. Shooting accuracy is blue in every column but Hand to hand. The rows of Willpower, Throwing accuracy, and Endurance have no bold number. Orange cells stand mostly in the rows of Composure and Reflexes.](../../../images/visuals/balance-pass-2027-01-01/where-each-attribute-helps.svg 'Two levels more help somewhere for nine of the twelve Attributes. A bold number is more than chance explains. Each cell is how many of 100 fights the better one wins.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The cells and All | – | – | [Tactical – Simultaneous](../mandatory/result-basis.md#tactical), half of 36,000 Rating duels of `r-utbg`, and [Tactical – Turn-based](../mandatory/result-basis.md#tactical), the other half | – | Baseline, `f79009a` |
| Combat rating | – | – | – | Baseline | Baseline, `f79009a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Rows | Two who are alike, with level 4 in every Attribute, and one of them gets level 6 in this one | [The check that every Attribute matters](../mandatory/combat-rating-evaluation.md#the-check-that-every-attribute-matters), in the Rating pairs [`r-utbg/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/1) to [`r-utbg/12`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12) |
| Columns | The [14 Rating duels](../mandatory/combat-rating-evaluation.md#list-of-the-rating-duels) in their six groups | – |
| Cells | How many of 100 fights the one with level 6 wins | Fought: 200 Rating duels for each cell, and 400 for Creeping up on a guard |
| Colour | From dark blue to dark orange: 70 and more, 55 to 69, 46 to 54, 31 to 45, and 30 and less | The number in the cell |
| Bold number, `*` in the numbers | The Attribute helps here for sure. | Chance would move the best of 14 such cells by up to 10. |
| All | The same over all Rating duels, where [each of the six groups counts the same](../mandatory/combat-rating-evaluation.md#how-the-wins-are-counted) | The same Rating duels |
| Combat rating | How many times as high it is with the two levels more | [The formula](../../../derived/formulas.md#combat-rating--combat-rating-of-a-combatant) |
| How far to trust it | Chance may shift a cell by 7. But in a Simultaneous fight hardly anything before the first attack is left to chance. So the same fight begins 50 times alike, and a cell tells of few situations. | [By the formula for a share](../mandatory/balance-pass.md#how-many-runs--how-far-chance-moves-a-share) |

<!-- visual: numbers -->

| Two levels more | In the open, Near | In the open, Middle | In the open, Far | Behind half-walls, Near | Behind half-walls, Middle | Behind half-walls, Far | With Explosives, Throw in the open | With Explosives, Throw over half-walls | Unnoticed, Walking toward each other | Unnoticed, Creeping up on a guard | At close quarters, Round the corner | At close quarters, Hand to hand | Tired and out of breath, Race to cover | Tired and out of breath, Shaken | All | Combat rating |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shooting accuracy | 68* | 75* | 88* | 67* | 74* | 67* | 68* | 62* | 83* | 62* | 71* | 49 | 67* | 76* | 69 | 1.23× |
| Composure | 76* | 67* | 66* | 31 | 27 | 37 | 54 | 65* | 64* | 46 | 73* | 50 | 27 | 73* | 54 | 1.14× |
| Toughness | 51 | 59 | 55 | 66* | 53 | 62* | 57 | 69* | 56 | 53 | 57 | 75* | 55 | 56 | 59 | 1.13× |
| Reflexes | 44 | 24 | 42 | 79* | 68* | 50 | 50 | 70* | 25 | 53 | 76* | 76* | 60* | 26 | 53 | 1.08× |
| Perception | 47 | 52 | 51 | 55 | 49 | 49 | 49 | 54 | 76* | 63* | 50 | 52 | 46 | 54 | 54 | 1.06× |
| Stealth | 49 | 52 | 47 | 57 | 47 | 53 | 48 | 48 | 79* | 31 | 54 | 50 | 48 | 42 | 50 | 1.04× |
| Speed | 52 | 54 | 49 | 48 | 48 | 47 | 56 | 50 | 47 | 51 | 78* | 49 | 70* | 52 | 54 | 1.02× |
| Strength | 49 | 57 | 45 | 48 | 48 | 49 | 55 | 48 | 30 | 47 | 75* | 48 | 85* | 52 | 53 | 1.02× |
| Willpower | 51 | 54 | 59 | 45 | 54 | 49 | 52 | 54 | 51 | 52 | 57 | 50 | 51 | 52 | 52 | 1.02× |
| Throwing accuracy | 48 | 51 | 46 | 56 | 43 | 50 | 57 | 60 | 46 | 52 | 54 | 55 | 47 | 54 | 52 | 1.02× |
| Endurance | 47 | 53 | 51 | 51 | 56 | 47 | 47 | 47 | 55 | 49 | 50 | 52 | 58 | 48 | 51 | 1.02× |
| Melee skill | 52 | 55 | 51 | 49 | 44 | 47 | 44 | 49 | 48 | 47 | 52 | 68* | 46 | 50 | 50 | 1.02× |

### Three Attributes help nowhere

- **Willpower:** it only matters once somebody makes a [Nerve check](../../design/mechanics/tactical-strain.md#losing-ones-nerve). In 2,800 of the 3,000 fights nobody did ([`r-utbg/11`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/11)). Only in Shaken did it happen: 25 of 200 lost their nerve, all with less Willpower, and all of them lost the fight. But whoever has more Willpower wins only 52 of 100 of these fights. The [Nerve check](../../design/mechanics/tactical-strain.md#the-nerve) comes too late: half of those who made one had lost 65% of their Health or more by then, and [the first shots had decided the fight](#in-the-open-the-first-shots-decide). Of the 72 who kept their nerve, only 3 won.
- **Endurance:** in Race to cover whoever has more of it is behind cover 16 TU before the other. But in a Simultaneous fight it takes them 19.6 TU to kneel down and aim. So in all 100 of these fights their first shot came 3.6 TU after the other was behind cover as well. They win 51 of 100 of them, and 65 of the Turn-based ones ([`r-utbg/4`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/4)).
- **Throwing accuracy:** it probably helps. In the two Rating duels With Explosives together it wins 59 of 100 fights, where chance would move that by 5 ([`r-utbg/6`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/6)). But neither of the two alone has enough fights to be sure.

A Combat rating counts all three for [1% a level](../../../derived/formulas.md#combat-rating--a-for-their-attributes), i.e. for very little.

### Where more of an Attribute does harm

The first three come from how the Rating duels are set up, and suggestion 2, [the repair of the Rating duels](#suggested-changes), would correct them. The last one is a rule of a fight, and is only reported:

- **Reflexes, in the open:** with more of it, [Full auto](../../design/mechanics/tactical-combat.md#shot-types) does the most damage in a Phase, and without it the [Hip shot](../../design/mechanics/tactical-combat.md#shots). So the quicker one aims for about 10 TU, and the other shoots after 3. At 12 Tiles the quicker one wins 2 of 100 Simultaneous fights ([`r-utbg/12`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12)).
- **Strength, Walking toward each other:** both set out in the same Tick, and in all repetitions of a Simultaneous fight the first shot comes at the same moment. So the same coincidence decides nearly every one of them. Whoever is stronger notices the other in the middle of a step, and wins 10 of 100 Simultaneous fights ([`r-utbg/2`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/2)).
- **Stealth, Creeping up on a guard:** whoever has more of it is noticed later. But then they are in the open between two half-walls and never get to shoot, so they win 31 of 100 fights ([`r-utbg/8`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/8)).
- **Composure, behind half-walls:** whoever is not Ducking goes on shooting at somebody who is, and hardly ever hits. Each shot [widens the Spread of their weapon](../../design/mechanics/tactical-combat.md#spread), and when the other comes up, they shoot worse. So they win 27 to 37 of 100 fights ([`r-utbg/10`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/10)).

## What makes no sense in the values

The agent repairs none of this. The last column says which Balance pass it calls for, by the [Balance category](../mandatory/balancing.md#balance-categories) that it would have to open. All numbers are wins of 100 Simultaneous fights, unless something else is said:

| What | Rating pairs | How sure | What it calls for |
| --- | --- | --- | --- |
| The Laser pistol for 300 money wins 78 against the Laser rifle for 800, and 54 against the Augmented laser rifle for 1,000. | [`r-utbg/57`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/57), [`r-utbg/66`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/66) | Sure for the Laser rifle | What equipment does, or Prices. Question AR in [TODOs](../../governance/process/todos.md#balance-the-campaign-with-tactical-combat) is about it. |
| The Machine gun for 140 money wins 47 against the Rifle for 30, and 48 against the Augmented rifle for 80. | [`r-utbg/21`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/21), [`r-utbg/22`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/22) | That it is hardly better is sure. That it is worse may be chance. | What equipment does, or Prices |
| The Reinforced battle suit for 2,100 money wins 36 against the Battle suit for 1,200. | [`r-utbg/88`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/88) | Likely. [Against all Armors together](#armors) it is sure. | What equipment does, or How a Combat works, because of [the helmet](#a-closed-helmet-is-easy-to-hit) |
| The C4 charge is rated highest and wins none against the Rocket. | [`r-utbg/105`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/105) | Sure | The formula of the Combat rating, for Explosives |
| The Stun grenade is rated lowest and wins 79 against the Frag grenade, 67 against the Incendiary grenade, and 75 against the C4 charge. | [`r-utbg/97`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/97), [`r-utbg/98`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/98), [`r-utbg/104`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/104) | Sure for the Frag grenade | The same |

Three more facts come from How a Combat works. That [Balance category](../mandatory/balancing.md#glossary) was fixed for this Balance pass, so the agent only reports them and does not say whether they are right. [Question BH](#what-is-still-open) asks whether it may:

- **The cheapest pistol in the open:** the Basic pistol for 6 money wins 92 against the Rifle, 81 against the Machine gun, and 61 against the Laser rifle for 800. Behind half-walls it wins 1, 14, and 3 ([`r-utbg/14`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/14), [`r-utbg/19`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/19), [`r-utbg/49`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/49)). [The first shots decide there](#in-the-open-the-first-shots-decide).
- **More Composure behind half-walls:** whoever has two levels more of it wins [only 27 to 37](#where-more-of-an-attribute-does-harm) over both Combat modes.
- **Fights that nobody wins:** behind half-walls at 20 Tiles nobody had won after 40 [Combat rounds](../../design/mechanics/combat.md#combat-rounds-and-results) in 816 of 2,028 Simultaneous fights ([`r-utbg/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/1) to [`r-utbg/95`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/95)), and in Creeping up on a guard in 1,591 of 2,400 ([`r-utbg/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/1) to [`r-utbg/12`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12)). Whoever is Ducking behind a half-wall can hardly be hit, and hardly ever comes up again.

## Surprises, and what is worth watching

The agent had not expected any of these:

- **The cover matters even more than the Combat mode,** and [the distance](#weapons) least of all. In Simultaneous fights the wins of a Weapon differ by 27 on average between the open and half-walls.
- **The cheapest pistol rules the open ground,** and the Sniper rifle never shoots at all in half of its Simultaneous fights.

Ten fights are worth watching. Pressing a name opens the fight on the Combat rating viewer:

| Fight | Who meets, and where | Why it is worth watching |
| --- | --- | --- |
| [`r-utbg/49/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/49/1) | Basic pistol against Laser rifle, in the open, 6 Tiles, Simultaneous | Both shoot from the hip at once. After 3.1 TU the one with the Laser rifle is Ducking, and never shoots again. |
| [`r-utbg/45/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/45/1) | Laser pistol against Machine gun, in the open, 6 Tiles, Simultaneous | It is over after 3.7 TU, and the Machine gun never shoots. |
| [`r-utbg/45/3`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/45/3) | The same two, Turn-based | Now the Machine gun wins, and the Laser pistol never shoots. |
| [`r-utbg/14/10`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/14/10) | Basic pistol against Rifle, in the open, 20 Tiles, Simultaneous | 84 shots of the Basic pistol hit only 4 times. But they keep the other one's head down for 302 TU. |
| [`r-utbg/12/5`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12/5) | Reflexes 6 against 4, in the open, 12 Tiles, Simultaneous | The quicker one still aims when the other has shot, and never gets to shoot. The other shoots 40 times. |
| [`r-utbg/10/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/10/13) | Composure 6 against 4, behind half-walls, 6 Tiles, Simultaneous | The one with more Composure hits with 1 of 51 shots, and the other with 4 of 10. |
| [`r-utbg/8/37`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/8/37) | Stealth 6 against 4, Creeping up on a guard, Simultaneous | The guard shoots 204 times and hits 5 times, and the other never shoots. |
| [`r-utbg/4/53`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/4/53) | Endurance 6 against 4, Race to cover, Simultaneous | Whoever has more Endurance is behind cover 16 TU before the other, first shoots when the other is behind cover as well, and loses. |
| [`r-utbg/97/9`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/97/9) | Frag grenade against Stun grenade, in the open, Simultaneous | The Stun grenade bursts 4.5 TU before the Frag grenade would, and knocks out somebody who has not been wounded at all. |
| [`r-utbg/104/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/104/13) | Stun grenade against C4 charge, over half-walls, Simultaneous | One of [the 32 that do not count](#what-a-second-count-corrected). The one with the C4 charge tries to send it for 1,112 TU and never shoots. |

## Where the time went

The Balance pass took 12 min 58 s from the first command to the last, on 2027-01-01 from 4:39 to 4:52 AM, Pacific time. `npm run balance:pass -- b-a15s` prints all of this again. There is no chart of the time, because [a Combat rating pass has only the charts of the Combat rating viewer](../mandatory/combat-rating-pass.md#the-report).

| Question | Answer |
| --- | --- |
| What was waited for? | The Rating duels took 8 min 50 s, i.e. 68% of the time. The commands took 1 min 28 s beside that, e.g. to compare the results, and the agent 2 min 40 s between two commands. Nobody had to wait for the Game designer, and nothing failed. |
| What did it bring? | An answer for all equipment, and the three Attributes that help nowhere. No Variant was tried, so nothing was dropped. |
| Were the estimates wrong? | The agent had told the Game designer 10 minutes of fighting, and 8 min 53 s were used for two thirds of it. [What it foretold](#what-was-foretold-and-what-came-out) about the Attributes was wrong, and because of that the 24,000 fights of Combatants were planned in vain. They cost no time. |
| Did the processor work hard enough? | Of 32 threads 30 were available. The command asked for 12, because more fights at once wait for the same memory. All 12 had a job, 27.7 were free, and it really got 13.0. At the end the threads stood idle for 0.2 s. 5,256 Rating duels ended in a minute. |
| How much did it help to work side by side? | Not tried |
| What should change next time? | The agent can begin with the next command at once, which would have saved up to 2 min 40 s. The report took far longer than the fights, over an hour. [A command that writes its tables and charts](../mandatory/balance-report.md#todos) would save part of that. Another agent counted everything again only after the report was published, so [it had to be corrected](#what-a-second-count-corrected). Next time that comes first. |

These ten fights took the longest. In the first two somebody tries in every Tick to send their C4 charge, and both are among [the 32 that do not count](#what-a-second-count-corrected). The last eight stand at the very beginning of the run, probably because each thread had just started:

| Fight | What differs | Took |
| --- | --- | --- |
| [`r-utbg/104/13`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/104/13) | Stun grenade against C4 charge | 11.3 s |
| [`r-utbg/102/5`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/102/5) | C4 charge against Frag grenade | 6.8 s |
| [`r-utbg/1/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/1/1) | Toughness | 2.9 s |
| [`r-utbg/5/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/5/1) | Shooting accuracy | 2.8 s |
| [`r-utbg/2/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/2/1) | Strength | 2.8 s |
| [`r-utbg/9/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/9/1) | Perception | 2.8 s |
| [`r-utbg/11/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/11/1) | Willpower | 2.7 s |
| [`r-utbg/8/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/8/1) | Stealth | 2.7 s |
| [`r-utbg/12/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/12/1) | Reflexes | 2.7 s |
| [`r-utbg/4/1`](https://konrad-jamrozik.github.io/game-v5-impl-web/?combat-rating-viewer#duels=r-utbg/4/1) | Endurance | 2.6 s |

## What was foretold, and what came out

The agent wrote this down before the first fight, from the values alone:

| What | Foretold | Came out | How good |
| --- | --- | --- | --- |
| Attributes that help in no Rating duel | None | 3 | Wrong |
| Weapons that are rated higher and do not win more, of 53 pairs | 16 | 11 | Too high |
| The same, in how many the Sniper rifle, the Submachine gun, or the Laser pistol takes part | Most | 6 of 11 | Right, but only just |
| Armors that are rated higher and do not win more, of 28 pairs | 1 | 3 | Close, and within chance |
| Explosives that are rated higher and do not win more, of 9 pairs | 3 | 4 | Close |
| Weapons that cost more and win less, of 28 pairs | 3 | 2 | Close |
| Armors that cost more and win less, of 21 pairs | None | 3 | Within chance |
| Combatants who are rated higher win, from the lowest of five groups to the highest | 53, 59, 66, 74, and 84 of 100 fights | Not fought | – |

## What the agent decided

Nobody had asked the Game designer about these. Nothing of the game was decided.

| In the way of working | How it was done |
| --- | --- |
| The fights of the Combatants | None was fought. The approval had made them depend on every Attribute helping somewhere, and it did not. |
| Which Combat mode the report shows | Both, side by side. What holds only in one of them is always said. |
| How the causes were found | By having kept fights shown again, shot by shot. That fights nothing new and measures nothing new. |
| The mistake behind [the 32 fights that do not count](#what-a-second-count-corrected) | It is not repaired yet, because only the Game designer changes a [Fixed behaviour](../mandatory/combat-rating-evaluation.md#fixed-behaviours). |
| What counts as sure for an Attribute | The best of its 14 cells has to stand out [even as the best of 14](../mandatory/balance-pass.md#how-each-balance-target-is-measured). |
| How long the report may be | It has nine charts, because the Game designer wanted to see the fights from many sides. Whoever has only a minute reads the first paragraph and the questions. |

# What is still open

Four questions wait for the Game designer. "Yes to all" is a full answer, and it also approves the Balancing request below them.

| Letter | Question | What a yes leads to | What the agent recommends |
| --- | --- | --- | --- |
| BE | Do only the Simultaneous Rating duels count for the Balance targets of the Combat rating? See [suggestion 1](#suggested-changes). | The Balance targets count half as many fights, and the Turn-based ones are shown beside them. If the game keeps the Turn-based Combat mode one day, this has to be asked again. | Yes, because every Mission is Simultaneous, and no number can be right in both. |
| BF | Are [the eight corrections of the Rating duels](#what-would-change-in-the-rating-duels) right? | The agent makes them and has the Attributes checked again. Once each of them helps somewhere, it has the 400 pairs of Combatants fought. | Yes. Without the first, the second, and the seventh no Combatant can ever be judged. Each may also be refused by its number. |
| BG | May the agent try up to five other formulas for the Combat rating of a Weapon? See [suggestion 3](#suggested-changes). | The formulas are written down and judged by `r-utbg`, which takes seconds. The best one is confirmed by new Rating duels and then shown to the Game designer. It answers question AQ with fights. | Yes, because today's Combat ratings have no formula behind them. |
| BH | May a later Balance pass look at [why somebody who is shot at first in the open never comes up again](#in-the-open-the-first-shots-decide)? | The [Balance category](../mandatory/balancing.md#glossary) How a Combat works gets level 1. The agent writes down what it would change, and plays nothing for it. | Yes, because it makes a pistol for 6 money better in the open than a rifle for 800. |

The Balancing request that a "yes to all" approves:

| Part | What is asked for |
| --- | --- |
| Question | Does every Attribute help somewhere once the Rating duels are corrected, do Combatants who are rated higher win more, and which formula gives each Weapon the right Combat rating? |
| Levels | Level 2 for the formula of the Combat rating, i.e. Variants of it may be tried. Level 1 for Prices, What equipment does, and How a Combat works. Level 0 for everything else. |
| Variants | At most five formulas for Weapons. No other value changes. |
| Runs | 40,800 Rating duels for the Attributes. Where one of them still helps nowhere, the agent may move the numbers of its own correction further, and have all Attributes checked again at most twice. Then 24,000 for the Combatants, and 10,416 for the equipment with another seed. That is at most 156,816. |
| Time | About 30 minutes of the computer, and at most 60 |

Question AR, about the three Weapons with a laser, stays open in [TODOs](../../governance/process/todos.md#balance-the-campaign-with-tactical-combat), and would need a Balancing request of its own. The fights agree with it: in Simultaneous ones [the Laser pistol is too good for its price](#what-makes-no-sense-in-the-values).
