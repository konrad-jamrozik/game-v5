# Numbers

| Metadata | Value |
| --- | --- |
| Spec ID | NUMBERS |
| Family | Foundation |
| Audience | Engine designer, Implementer |
| Owns | Why the numbers of the game are exact and how they are kept so: which quantities are whole and which decimal, and what a Percent value and a Probability are. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Every number in the game must come out exactly the same everywhere, e.g. on every machine and in every test. Nothing may depend on how a computer happens to approximate a fraction.

The guiding principle is that only whole numbers last. Every stored quantity is held as a whole number: a Whole quantity counts units, e.g. an amount of money or a count, and a Decimal quantity counts hundredths of a unit, e.g. 1.33 points of Health held as 133, so that a quantity can grow by less than one unit without any number being approximated. Any finer fraction exists only while one result is being calculated, and is rounded down or up on purpose before the result is kept.

A Probability is kept exact instead: it is a ratio of two whole numbers, never stored and never rounded, so whether a random outcome takes a stated value is decided identically on every machine. How chance stays reproducible is the subject of [Determinism and Randomness](determinism-and-randomness.md).

# Glossary

| Term | Definition |
| --- | --- |
| Whole quantity | A stored quantity that is a whole number of its unit, e.g. an amount of money or a count. Every stored quantity is one unless the specification that defines it names it a Decimal quantity. |
| Decimal quantity | A stored quantity with exactly two decimal places, i.e. a whole multiple of 0.01 of its unit, held as its whole number of hundredths. E.g., 1.33 points of Health are held as 133. |
| Round down | The operation that turns a number into the greatest whole number that is less than or equal to it. A number that is already whole is unchanged. It moves toward lower numbers, not toward zero. Round down to hundredths gives the greatest whole multiple of 0.01 instead. |
| Round up | The operation that turns a number into the least whole number that is greater than or equal to it. A number that is already whole is unchanged. It moves toward higher numbers, not away from zero. Round up to hundredths gives the least whole multiple of 0.01 instead. |
| Percent value | A number of percent, i.e. hundredths, expressed as a whole number unless the specification that defines it names it a Decimal quantity. A Percent value of 40 stands for 40 hundredths. |
| Probability | The chance that a random outcome takes a stated value, expressed as an exact ratio of two whole numbers whose divisor is greater than zero. It is never stored and never rounded. |

# Whole-number quantities

Most quantities of the game are counts of something the player can see, e.g. money or Agents, so a stored quantity is a Whole quantity unless the specification that defines it says otherwise. A stored quantity is any value that [Campaign state](core-concepts.md#campaign-and-session) holds, whatever it measures. It is at least 0 unless the specification that defines it says that it may be negative.

**Informative rationale:** The inherited game stored some quantities as numbers of differing precision and rounded at several different places. v5 replaces that with a single scheme: whole numbers that count either units or hundredths, named rounding, and exact evaluation, so that every result is exact. Whole quantities alone proved too coarse: a rate rounded to a whole unit in every [Turn](engine-contract.md#player-actions-and-turns) cannot rise by less than one unit, e.g. a recovery of 0.6 points of Health and one of 0.9 both became 1, so an Upgrade between them changed nothing.

# Decimal quantities

A Decimal quantity lets a quantity change by less than one unit while every number stays exact. Two decimal places is the only precision: no quantity has one, three, or more.

What the player sees is what is applied: an amount that is added [Turn](engine-contract.md#player-actions-and-turns) after Turn is the very amount that is shown, so three Turns of 0.67 add up to 2.01. A threshold is reached exactly at its value, e.g. 29.99 has not reached 30.

An author writes a Decimal quantity of a [GDR](core-concepts.md#game-build-and-content) in its unit, with at most two digits after the decimal point, e.g. `0.1`, `2.75`, or `3`.

# Exact evaluation

A result is calculated as if by hand with fractions: exactly, and rounded only where [its formula](../../../derived/formulas.md) says so, always down or always up, never to the nearest. So the order in which a computer happens to calculate makes no difference, and no small error builds up over a long [Campaign](core-concepts.md#campaign-and-session). A value that is a ratio rather than a quantity, e.g. a damage range of 0.5, is read as exactly what it is written as.

# Percent values

A percentage is a Percent value, a number of percent, e.g. 40 and not 0.4. It can mean two things, and the property or rule that holds it says which:

- **A share of another quantity:** e.g., 2 percent of 50 is 1.
- **Percentage points:** the quantity is itself measured in percent, and it changes by adding or taking away points. E.g., a quantity from 0 to 100 that rises by 3 goes from 40 to 43, and not by 3 percent of 40.

# Probabilities

A chance that is shown to the player must be exactly the chance that decides the random outcome, on every machine. A Probability therefore stays an exact ratio from the quantities it is formed from to the outcome it decides, and is rounded only where the rounded value is also the one that decides, e.g. a chance shown as 95.5% that is exactly 955 in 1000. A Probability of 0 never happens, and a Probability of 1 always does.

An estimate is something else, e.g. how likely a whole team is to win a fight that nobody has fought yet. It is not known exactly, so it must be told as an estimate, and rounded so that it looks no more exact than it is.

# Uniform whole-number outcomes

Where the game draws a whole number from a range, e.g. an amount of damage, every whole number of the range is equally likely, both ends included, unless the specification of that draw says otherwise. E.g., a range from 5 to 15 has 11 possible values, each as likely as the others.
