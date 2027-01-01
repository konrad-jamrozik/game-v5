# Combat Rating Viewer

| Metadata | Value |
| --- | --- |
| Spec ID | CRVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Combat rating viewer is for, how the Game designer finds a Rating duel run on it, and how its Rating pairs are shown, grouped, and watched, so that the Game designer sees for themselves where a Combat rating is right and where it is not. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Rating duel run](../../../implementation/mandatory/combat-rating-evaluation.md#glossary) has tens of thousands of fights of one against one. A command sums them up in a few numbers, e.g. how many Weapons are rated higher and do not win more. The Game designer wants to see what lies behind such a number: who met whom, what differed between the two, on which ground, and who won how often. The Combat rating viewer shows that. The Game designer loads a Rating duel run, looks at it from different sides, and goes down from a chart to a single [Rating pair](../../../implementation/mandatory/combat-rating-evaluation.md#glossary), and from there to a single fight, which they can watch.

The screen only shows what was fought. Which fights these are, and how their wins are counted, is told by [Combat Rating Evaluation](../../../implementation/mandatory/combat-rating-evaluation.md). When they are fought, and what follows from them, is told by [Combat Rating Pass](../../../implementation/mandatory/combat-rating-pass.md).

Nothing is fought from this screen. Each Rating duel run needs an approved [Balancing request](../../../implementation/mandatory/balancing.md#balancing-request), so whoever wants a new one asks for it in chat.

# Glossary

| Term | Definition |
| --- | --- |
| Combat rating viewer | The screen of the GUI on which the Game designer loads a [Rating duel run](../../../implementation/mandatory/combat-rating-evaluation.md#glossary) and sees who won how often in it, against whom, and on which ground. |

# Opening the Combat rating viewer

The Combat rating viewer is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

An address can also name a Rating duel run or one of its [Rating pairs](../../../implementation/mandatory/combat-rating-evaluation.md#glossary), e.g. `r-k3f9/12`. So whoever reports about a run leads the Game designer to exactly what they mean. The screen shows the same name beside each Rating pair, so that the Game designer can name it in return.

# Layout

From left to right the screen goes from the whole to the single fight: the Rating duel runs, the charts, the table, and the Rating pair that is chosen. In the [window of the Game designer](../visual-design.md#tools-of-the-game-designer) all four are in sight at once, so that a dot in a chart, its row, and its fights are seen together. Whatever is chosen in one of them is marked in the others.

Each kind of thing that is judged has a tab: the Attributes, the Weapons, the Armors, the [Explosives](../../mechanics/tactical-combat.md#blasts), and the [Combatants](../../mechanics/domain-model.md#combatants). Before these stands a tab that sums up the whole run.

# Finding a run

All Rating duel runs of the [folder](../tactical-recordings.md#folder) stand in one table, the newest first, as the [Recordings](autopilot-simulator.md#recordings) of the [Autopilot simulator](autopilot-simulator.md#glossary) do. Each says what it was to show, when it was fought and [for which Balance pass](../../../implementation/mandatory/balance-pass.md#every-balance-pass-and-balance-report-so-far), what it judges, and how many [Rating duels](../../../implementation/mandatory/combat-rating-evaluation.md#glossary) it has. Pressing one loads it. The newest one is loaded at first, because that is the one the Game designer was told about last.

# The whole run

The first question is whether the [Combat rating](../../mechanics/combat.md#condition-and-strength-in-a-fight) is right. So the first tab lays each [Balance target](../../../implementation/mandatory/balance-pass.md#balance-targets) that Rating duels measure beside what came out. One chart shows every Rating pair as a dot, by how often the one who is rated higher won. So it is seen at once how many lie on the wrong side of a half, and how far.

Beside it stands what is out of order, the surest first. Each line leads to the tab on which it is seen, with just these fights.

# Groups

Nobody reads 70,000 rows. So the table begins with a few groups, e.g. by how many times as high the higher of the two Combat ratings is. Each group opens into smaller ones, and these into their Rating pairs. For each row the table says how often one side won and how far chance may move that. Beside it stands what helps to explain it, e.g. how often that side attacked first and how many of its shots hit.

The Game designer chooses three things, and the charts follow them as the table does, so that both always tell of the same fights:

- **By what it is grouped:** whatever can decide a fight, in up to three steps. That is the ground, e.g. the distance, the [Combat mode](../../mechanics/tactical-combat.md#play), and how the two differ, e.g. in their Weapon or in how many levels of Stealth one of them has more.
- **What is left out:** the same things can each be narrowed down, e.g. to the fights at 20 Tiles.
- **Whose wins are counted:** usually those of whoever is rated higher. Whoever asks whether Stealth is worth enough wants to see something else: among two with about the same Combat rating, how often the one with more Stealth wins.

Choosing all three takes a while, and most questions come again and again. So the screen offers the usual questions by their name, e.g. "Same Combat rating, more Stealth", and one press sets everything for one of them. The Game designer goes on from there.

# Charts

Each chart answers one question:

| Chart | On the tabs of | The question |
| --- | --- | --- |
| What a higher Combat rating is worth | Weapons, Armors, Explosives, and Combatants | Does somebody who is rated twice as high win much more than somebody who is rated a little higher? Each dot is a Rating pair, and a line shows how the wins rise on average. There can be several lines, e.g. one for each distance. |
| Each against each | Weapons, Armors, and Explosives | Which one beats which? They stand in the order of their Combat ratings, so that whatever is out of order stands out by its colour. |
| Where each one is good | Weapons, Armors, and Explosives | How often does each win at each distance, or with and without cover, beside its Combat rating and its price? |
| Where each [Attribute](../../mechanics/attributes.md#glossary) helps | Attributes | In which Rating duels does [more of it](../../../implementation/mandatory/combat-rating-evaluation.md#the-check-that-every-attribute-matters) win more often? |
| What two levels more are worth | Attributes | Does the Attribute for which the Combat rating rises the most also bring the most wins? |
| What each difference is worth | Combatants | How much does [each Attribute bring](../../../implementation/mandatory/combat-rating-evaluation.md#what-each-difference-is-worth) in the fights, and how much does the Combat rating count it for? |

The colour of a share of wins is the same in every chart and table. At a half it is neutral, above that it follows the [Merit scale](../visual-design.md#merit-scale), and below it the [Danger scale](../visual-design.md#danger-scale). Every chart has its [Detailed legend](../../../governance/conventions/visual-conventions.md#detailed-legend), and all of them together one [Result basis](../../../implementation/mandatory/result-basis.md#what-every-result-says), because they rest on the same fights.

# A Rating pair and its fights

The two stand side by side, with their Combat ratings and with everything in which they differ. So the Game designer sees at once e.g. that the one has three levels more of Stealth and the other the better Armor. Below that stands who won how often in each Rating duel, and the name of each leads to [its map](../../../implementation/mandatory/combat-rating-evaluation.md#list-of-the-rating-duels).

Each single fight is a small square in the colour of whoever won it. Pointing at a square tells in a few words how the fight went, e.g. who attacked first. Pressing it has the same fight fought again from its seed and shows it in the [Map view](combat-simulator.md#glossary), as a [Tactical recording](../tactical-recordings.md#glossary) is shown. Closing it leads back to the Rating pair.

# When the game has changed since

No fight depends on a [Combat rating](../../mechanics/combat.md#combat-rating), so the fights of a run also judge [a formula](../../../../derived/formulas.md#combat-rating) that came later. So the screen works out the Combat ratings with the game of today or with [the Variant that is tried](main-menu.md#the-variant-that-is-tried), and the Game designer sees at once how another formula stands.

Where a value has changed that decides how a fight goes, that fight no longer counts for the game of today. It is then left out, and the screen says how many these are. The Game designer can also see the run as it was reported, with all of its fights and with the Combat ratings of its own day.

A fight that is watched goes by the rules of today. Where it therefore goes otherwise than it did, the screen says so.

# Values

The run that is loaded, the tab, and what is chosen on it are kept for the next [Session](../../foundation/core-concepts.md#campaign-and-session) in a [Global configuration](../../foundation/engine-contract.md#persisted-data) setting of the screen's own.

# TODOs

- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Combat rating viewer.
