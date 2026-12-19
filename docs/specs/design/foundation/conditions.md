# Conditions

| Metadata | Value |
| --- | --- |
| Spec ID | COND |
| Family | Foundation |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How game data asks a yes-or-no question about a Campaign: what a Condition is, how it is written, and how Conditions combine. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A game keeps asking whether something may happen yet, e.g. whether a door can be opened or a quest offered. When the answer depends on what the player has done so far, it is content, so it is game data that the Content designer authors, and a new requirement needs no new rule.

A GDR states such a question as a Condition, which holds or does not hold in each World state. A simple Condition names one Condition kind, a single fact that can be checked, and gives it one value. Conditions also combine, with "all", "any", and "not", to any depth, because asking changes nothing: however a Condition is built, evaluating it has no effect and no order to get wrong.

The work is shared as for Effect Lists, which this stands beside. The specification that owns a fact defines the Condition kind that checks it, once. The specification that owns the GDR property says what its Condition decides and which Condition kinds it may use.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Condition | A yes-or-no question about a [Campaign](core-concepts.md#campaign-and-session) that game data declares, e.g. whether a key was found, which holds or does not hold in each World state. |  |
| Condition kind | A named kind of single fact that a Condition can check, e.g. that a key was found, together with what its value means. |  |

# Condition format

A Condition is written in the same way in every [GDR](core-concepts.md#game-build-and-content), so that a Content designer who has written one can write any other.

A Condition is a map with exactly one key, and the key decides which of four forms it has.

| Key | Value | The Condition holds exactly when |
| --- | --- | --- |
| The name of a Condition kind | The value that the Condition kind asks for. | The fact the Condition kind checks is true for that value. |
| `all` | A list of Conditions, possibly empty. | Every Condition of the list holds. An empty list holds. |
| `any` | A list of Conditions, possibly empty. | At least one Condition of the list holds. An empty list does not hold. |
| `not` | One Condition. | That Condition does not hold. |

The Conditions inside `all`, `any`, and `not` have these same four forms, to any depth. The order of the Conditions in a list has no meaning.

E.g., a Condition that holds when the bronze key was found and not lost, or when the gate was already opened, in the [GDR authoring format](game-data-records.md#gdr-authoring-format):

```yaml
opens_when:
  any:
    - all:
        - item_found: bronze_key
        - not:
            item_lost: bronze_key
    - gate_opened: north_gate
```

# Condition kinds

A Condition kind belongs with the fact it checks, so that one specification answers every question about that fact. The specification that owns the fact names the Condition kind as a Condition writes it, e.g. `item_found`, and says what its value is, e.g. the identifier of an item, and when a Condition of the kind holds.

Some facts need more than the value an author writes, e.g. which character must hold the item. The rule that asks the question supplies it, so the author does not write it.

Game data cannot add a Condition kind: a new one is a change of the [Game rules](core-concepts.md#game-build-and-content).

# Evaluating a Condition

A Condition decides nothing by being authored. The specification that owns the GDR [Property](core-concepts.md#data-modeling) holding the Condition says what follows when it holds and when it does not, e.g. that a gate can be opened only while its Condition holds, and which Condition kinds it may use. An omitted Condition always holds.

A Condition asks about one [World state](engine-contract.md#player-actions-and-turns), not about the past, and asking changes nothing. So a Condition that holds now need not hold later, unless every fact it checks never stops being true and it uses no `not`. A rule that needs a lasting answer records it as an [Authoritative value](core-concepts.md#value-classification) when the Condition first holds.
