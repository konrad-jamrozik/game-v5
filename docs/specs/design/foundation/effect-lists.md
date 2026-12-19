# Effect Lists

| Metadata | Value |
| --- | --- |
| Spec ID | EFFECT |
| Family | Foundation |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How game data declares the changes made on one occasion: what an Effect list is, how it is written, and what an Effect kind means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Much of a game follows one pattern: something happens, and a few values change because of it, e.g. a battle is won and the winner gains money. Which values change, and by how much, is a matter of content and balance, so it is game data that the Content designer authors, and a new reward or penalty needs no new rule.

A GDR states such changes as an Effect list: a plain list of Effects, each naming one Effect kind and giving it one value. Two specifications share every Effect list. The specification that owns a value defines the Effect kind that changes it, once, so the value changes in the same way wherever an Effect of that kind is applied. The specification that owns the GDR property says when its Effect list is applied and which Effect kinds it may hold.

An Effect list is deliberately plain. It holds no Effect inside another and no condition, and the order of its Effects never matters, so reading one shows exactly what will change.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Effect | One change to a [Campaign](core-concepts.md#campaign-and-session) that game data declares, e.g. a gain of money: one Effect kind together with one value. |  |
| Effect kind | A named kind of change that an Effect can declare, e.g. a change of money, together with what its value means. |  |
| Effect list | The Effects that game data declares for one occasion, e.g. for winning a battle, which are applied together. |  |

# Effect list format

An Effect list is written in the same way in every [GDR](core-concepts.md#game-build-and-content), so that a Content designer who has written one can write any other.

- **A list of Effects:** An Effect list is the value of one [Property](core-concepts.md#data-modeling) of a GDR. It is a list, possibly empty, and each of its entries is one Effect.
- **One Effect kind and one value:** Each Effect is a map with exactly one key. The key is the name of its Effect kind, and the value of that key is the Effect's value.
- **At most one Effect of each Effect kind:** No two Effects of one Effect list have the same Effect kind.
- **Order has no meaning:** Two Effect lists that hold the same Effects in a different order are the same Effect list.
- **Nothing else:** An Effect holds no Effect list, no other Effect, and no condition under which it applies.

E.g., an Effect list of two Effects, in the [GDR authoring format](game-data-records.md#gdr-authoring-format):

```yaml
on_victory:
  - money: 50
  - reputation: -2
```

# Effect kinds

An Effect kind belongs with the value it changes, so that one specification answers every question about how that value changes. The specification that owns the value names the Effect kind as an Effect list writes it, e.g. `money`, and says what the value of such an Effect is, e.g. a whole number that may be negative, and what applying it changes.

Some changes need more than the value an author writes, e.g. which participant of a battle gains the money. The rule that applies the Effect list supplies it, so the author does not write it.

Several Effects can change the same value at once, e.g. when two battles are won in one [Turn](engine-contract.md#player-actions-and-turns). Every Effect kind is made so that the result is the same in whichever order they are applied, and the game data alone shows what it will be.

Game data cannot add an Effect kind: a new one is a change of the [Game rules](core-concepts.md#game-build-and-content).

# Applying an Effect list

An Effect list changes nothing by being authored. The specification that owns the GDR property holding it says on which occasion it is applied, e.g. when a battle is won, and which Effect kinds it may hold. An omitted Effect list is an empty one.

On that occasion each Effect of the list is applied once, and the Effect list changes nothing besides what its Effects declare.
