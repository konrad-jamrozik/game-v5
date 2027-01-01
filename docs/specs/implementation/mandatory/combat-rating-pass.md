# Combat Rating Pass

| Metadata | Value |
| --- | --- |
| Spec ID | CRPASS |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | Through which steps the formula of the Combat rating is judged and made right while the rest of the game stays as it is, how it is told whether the formula is wrong or something else in the game, and how another formula is tried. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A [Balance pass](balance-pass.md) asks whether the whole game is balanced, and that takes days. Often the question is smaller: does the [Combat rating](../../design/mechanics/combat.md#combat-rating) tell the truth about the game as it is? A Combat rating pass answers it. Everything else is taken as given, e.g. the prices, what each Weapon does, and the rules of a fight. Only [the formula](../../../derived/formulas.md#combat-rating) that turns all of this into one number is judged, and only it may change.

It is quick, because it needs neither [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) nor the Tactical AI. Its fights are [Rating duels](combat-rating-evaluation.md), of which the computer fights hundreds in a second. And no fight depends on a Combat rating, so the same fights judge every way to work it out.

It also shows what is wrong elsewhere. The Combat rating says what something should be worth, and the fights say what it is worth. Where the two disagree, [the formula](../../../derived/formulas.md#combat-rating) may be wrong, but just as well a price, a Weapon, or a rule. It repairs only the formula, and reports everything else.

[Balancing](balancing.md) and [Balance Pass](balance-pass.md) hold for it wherever this document says nothing else, and it stands in the [list of every Balance pass](balance-pass.md#every-balance-pass-and-balance-report-so-far).

# Glossary

| Term | Definition |
| --- | --- |
| Combat rating pass | A [Balance pass](balance-pass.md#glossary) in which only [the formula](../../../derived/formulas.md#combat-rating) of the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) is judged and may change, while everything else in the game stays as it is. |

# Steps

The Game designer is needed at the beginning and at the end, and the agent works alone in between, as in every [Balance pass loop](balance-pass.md#balance-pass-loop):

![Nine steps from top to bottom. 1. Approve, by the Game designer: is the formula only judged, or may others be tried? What goes to the agent, alone from here on, is the approved Balancing request. 2. Check the Attributes, in minutes: does more of each Attribute win more often in at least one Rating duel? Each of them matters somewhere. 3. Fight, in minutes: every Item meets every other one of its kind, and many pairs of Combatants meet. It hands on a Rating duel run. 4. Look: who is rated higher and does not win more? Against whom, and on which ground? It hands on what is out of order. 5. Find the cause: is the formula wrong, or something else in the game? The formula is wrong, and others may be tried. 6. Try other formulas, in seconds: the same fights judge each of them. Nothing new is fought. It hands on the simplest formula that holds. 7. Confirm, in minutes: does it hold in new Rating duels too? It does. The Balance report follows, with everything that is out of order, and the formula that the agent suggests. 8. Look and decide, by the Game designer: they look at the pairs and watch the fights in the Combat rating viewer. Which formula is right? Yes: this formula, or that of today. 9. Finish, by the agent: the formula goes into the game, and the audit log is written. With both of them: Combat rating pass done. Three ways lead back. From step 2 to step 1. It helps nowhere: a fight is missing in the list, or a rule is wrong. From step 7 to step 6. It does not hold: only chance liked this formula. From step 8 to step 1. Not yet: another formula, or other fights. One way leads from step 5 past steps 6 and 7 to the Balance report. Something else: a price, a Weapon, or a rule is wrong.](../../../images/visuals/combat-rating-pass/combat-rating-pass.svg 'From the approved request to the right formula. An orange frame means that the Game designer does it. Whatever else turns out to be wrong is only reported.')

| Step | Who | What they do | It goes on when |
| --- | --- | --- | --- |
| 1. Approve | The Game designer | Answers the [Balancing request](#what-is-approved), and says whether [the formula](../../../derived/formulas.md#combat-rating) is only judged or whether others may be tried | The request is approved |
| 2. Check the Attributes | The agent | Has [the check that every Attribute matters](combat-rating-evaluation.md#the-check-that-every-attribute-matters) fought | More of each [Attribute](../../design/mechanics/attributes.md#glossary) helps in at least one [Rating duel](combat-rating-evaluation.md#glossary). Otherwise the Game designer is asked first, because no [Combatant](../../design/mechanics/domain-model.md#combatants) can be judged then. |
| 3. Fight | The agent | Has every [Item](combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-equipment) and many pairs of [Combatants](combat-rating-evaluation.md#how-to-evaluate-the-combat-rating-of-a-combatant) fight, as one [Rating duel run](combat-rating-evaluation.md#glossary) | All of them have fought |
| 4. Look | The agent | Goes through the run [by the command](combat-rating-evaluation.md#how-to-have-them-fought-and-watch-them) or on the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md), and finds which [Rating pairs](combat-rating-evaluation.md#glossary) are out of order, on which ground, and how sure that is | Each Rating pair that is out of order for sure is known |
| 5. Find the cause | The agent | Finds out for each of them [whether the formula is wrong or something else](#what-is-wrong-the-formula-or-something-else) | Each has a cause, or is said to have none that is known |
| 6. [Try other formulas](#how-another-formula-is-tried) | The agent | Judges each of them by the same fights, where the approval allows it | One of them meets the [Balance targets](balance-pass.md#items-that-are-rated-higher-and-do-not-win-more) of the Combat rating, or none of those that were approved does |
| 7. Confirm | The agent | Has a second run fought with another seed, and judges [the formula of today](../../../derived/formulas.md#combat-rating) and the new one by it | The new one holds there too |
| 8. Look and decide | The Game designer | Reads the [Balance report](#the-report), looks at the Rating pairs themselves, and watches the fights that surprise them | They say [which formula](../../../derived/formulas.md#combat-rating) is right. With "not yet", it begins anew. |
| 9. Finish | The agent | Puts [the formula](../../../derived/formulas.md#combat-rating) into the game by the `apply` skill, and completes the [audit log](balance-pass.md#balance-pass-audit-log) | Both are published |

A Combat rating pass is also done when [the formula of today](../../../derived/formulas.md#combat-rating) turns out to be right, or when the Game designer decides that it stays. Nothing goes into the game then, and the audit log says so.

# What is approved

The [Balancing request](balancing.md#balancing-request) opens hardly anything, because nearly everything stays as it is:

| [Balance category](balancing.md#balance-categories) | [Permission level](balancing.md#permission-levels) |
| --- | --- |
| [The formula of the Combat rating](../../../derived/formulas.md#combat-rating) | 1 when it is only to be judged, and 2 when others may be tried |
| Prices, what equipment does, and whatever else the Game designer wants to hear about | 1, so that the agent may say what looks wrong there |
| Everything else | 0 |

- **No other [Variant](../../design/foundation/variants.md#glossary):** besides [another formula](#how-another-formula-is-tried), a Combat rating pass must try nothing, e.g. no other price, no other Weapon, and no other rule. Whatever it finds there becomes the question of a Balance pass of its own.
- **How much is fought:** step 3 takes one Rating duel run, and step 7 one more. `npm run rating:duels` [only counts](combat-rating-evaluation.md#how-to-have-them-fought-and-watch-them) them with `--dry`, so that the request can name the exact number.
- **By which command:** `npm run balance:pass` plays all of it, as [in every Balance pass](balance-pass.md#the-command-of-a-balance-pass). Rating duels are its [Balance tier](balance-pass.md#glossary) 1.

# What is wrong: the formula, or something else

Something is out of order when the one that is rated higher does not win more. That alone does not say what has to be repaired. Whoever corrects [the formula](../../../derived/formulas.md#combat-rating) where a price is wrong makes the Combat rating wrong too.

## Two Items

For two [Items](../../design/mechanics/equipment.md#glossary) of one kind, the price helps to tell. It is a second opinion on what an Item should be worth, which has nothing to do with its Combat rating. Say that A is the one that costs more:

| Costs more | Rated higher | Wins more | What is probably wrong |
| --- | --- | --- | --- |
| A | A | A | Nothing |
| A | B | A | [The formula](../../../derived/formulas.md#combat-rating). The price and the fights agree, and only the Combat rating says something else. |
| A | B | B | The price. The Combat rating and the fights agree. |
| A | A | B | What one of the two does. It was meant to be the better one and is not. |

Then it has to be seen where the one wins and where the other does. A Weapon that loses on average but wins at 20 [Tiles](../../design/mechanics/tactical-combat.md#combat-map) may be just what the Game designer wants. That is no reason to change what it does, but the Combat rating still has to say that it is worth less on average.

## Other signs

The fights show more than who wins. Before anything is called wrong by one of these signs, chance must be ruled out. Of fifty pairs that are all right, two or three look wrong [by chance alone](balance-pass.md#how-many-runs--how-far-chance-moves-a-share).

| What the fights show | What is probably wrong |
| --- | --- |
| More of an Attribute helps in no Rating duel | The rules do not reward it, or the [list of the Rating duels](combat-rating-evaluation.md#list-of-the-rating-duels) lacks a fight in which it matters |
| Of two with the same Combat rating, the one with more of an Attribute wins more often | [The formula](../../../derived/formulas.md#combat-rating) counts [that Attribute](combat-rating-evaluation.md#what-each-difference-is-worth) for too little. When they win less often, it counts it for too much. |
| One Weapon beats every other one, at each distance | What it does, because nobody needs the others any more |
| A Weapon is at its best at a distance for which it is not made | What it does, e.g. how fast it aims |
| The same two end otherwise in [Simultaneous](../../design/mechanics/tactical-combat.md#play) fights than in [Turn-based](../../design/mechanics/tactical-combat.md#play) ones | A rule of one of the two [Combat modes](../../design/mechanics/tactical-combat.md#play) |
| Whoever is on the Agents' side wins more often | A mistake in the rules or in the Rating duels, because both sides are alike there |
| Many fights end without a winner | A rule, or a [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours) that keeps the two apart |
| One of the two never attacks, or a fight lasts far longer than the others | A [Fixed behaviour](combat-rating-evaluation.md#fixed-behaviours) that cannot go on. Look for such fights before anything is counted, and watch one of them, because they say nothing about a Combat rating. |

# How another formula is tried

Another [formula](../../../derived/formulas.md#combat-rating) is tried only where [the approval](#what-is-approved) allows it. Five rules hold for it, so that it is right and not only fits the fights:

- **No number from a fight:** every part of it must follow from the values of the game, as [Combat rating](../../design/mechanics/combat.md#combat-rating) says, e.g. from the damage of a Weapon and from how long it takes to shoot. The fights only say whether it is right. So nobody may move a number until it fits them, and `npm run rating:fit`, which does just that, must not be used.
- **Written down first:** each one is written out with one case that is worked out, before it is judged. A Player has to be able to follow it, because the Compendium shows it.
- **The simplest first:** there are at most five of them, from the simplest to the most exact. Of those that meet the [Balance targets](balance-pass.md#glossary), the agent suggests the simplest.
- **Each is a [Variant](../../design/foundation/variants.md#glossary):** so the command and the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md#glossary) judge the same Rating duel run by any of them, at once and without a new fight, e.g. with `npm run rating:duels -- r-k3f9 --variant <name>`. One of a form that no Variant can hold is tried in [a copy of the Implementation](../../design/foundation/variants.md#what-a-variant-changes).
- **Confirmed on new fights:** whoever tries five of them on the same fights may end with the one that chance liked best. So the chosen one is judged once more by a run with another seed, in which other Combatants are drawn as well.

# The report

The [Balance report](balance-report.md) of a Combat rating pass has the usual parts in the usual order. Two things are different:

- **Its charts are those of the [Combat rating viewer](../../design/ui/screens/combat-rating-viewer.md#charts).** The charts about the odds and about [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) are left out, because neither was played.
- **The Game designer looks at the run itself.** The report names the Rating duel run, and each finding leads to its [Rating pair](combat-rating-evaluation.md#glossary) in the viewer, e.g. `r-k3f9/12`. So it needs no page of its own besides the audit log.

What is wrong besides [the formula](../../../derived/formulas.md#combat-rating) stands under "What makes no sense", each with the Rating pairs that show it and with the Balance pass that it calls for.
