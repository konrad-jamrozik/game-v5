# Panic and Endings

| Metadata | Value |
| --- | --- |
| Spec ID | ENDING |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What Panic stands for and what moves it, what ends a Campaign in Victory or Defeat, and what remains possible after a Campaign ending. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The [Agency](domain-model.md#agency-and-agents) wins by completing the [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) that game data makes the objective of the [Campaign](../foundation/core-concepts.md#campaign-and-session), and it loses when the public's alarm or its own debts get out of hand, or when it fails to stop an operation that threatens its existence.

[Panic](domain-model.md#campaign-standing) measures that alarm, from 0% to 100%. It rises, e.g. when a [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) is ignored, and falls, e.g. after a Won [Initiative Mission](domain-model.md#leads-investigations-mission-sites-and-missions). Within an Advance turn it does not move with each event: everything that raises or lowers it is added up and applied at once, so the order of events never changes the result. Only then does the Advance turn decide whether the Campaign has a [Campaign ending](domain-model.md#campaign-standing).

# Glossary

| Term | Definition |
| --- | --- |
| Panic limit | The [Panic](domain-model.md#campaign-standing) at which the [Campaign](../foundation/core-concepts.md#campaign-and-session) is lost: the value of `defeat_at_panic_pct` in the EndingParameters [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR). |
| Pending panic change | Everything that has raised or lowered Panic so far in one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns), added up, which the [Turn advancement step](domain-model.md#turn-advancement-steps) Panic then applies. |
| Ending reason | What caused a [Campaign ending](domain-model.md#campaign-standing), recorded with it: Campaign objective achieved, Panic at the limit, Money below zero, or Existential operation not stopped. |
| Pending victory | Whether a `win_campaign` [Effect](../foundation/effect-lists.md#glossary) has been applied so far in one Advance turn, which the Ending check step then reads. |
| Pending defeat | Whether a `defeat` [Effect](../foundation/effect-lists.md#glossary) has been applied so far in one Advance turn; the Ending check step then reads it. |

# Panic and Campaign ending state

Panic and the Campaign ending describe the Campaign as a whole and not the [Agency](domain-model.md#agency-and-agents), because the public's alarm is a property of the world the Agency acts in, not of the organization. A new Campaign starts with Panic 0 and without a Campaign ending.

Panic never fades with time. A Panic decay, i.e. a small fall in every Advance turn so that [Response Mission sites](domain-model.md#leads-investigations-mission-sites-and-missions) ignored over a long Campaign would not pile up, was considered and rejected by the Game designer, so that Panic falls only through what the Agency achieves, e.g. a Won Initiative Mission.

A Campaign ending is Victory or Defeat, and it is final: nothing changes one into the other or takes it away. It records its Ending reasons and the Ending turn, i.e. the number of the [Turn](../foundation/engine-contract.md#player-actions-and-turns) whose Advance turn brought it. Only [returning to a World state](../foundation/timeline.md#returning-to-a-world-state) from before it, e.g. by loading a save, lets play go on from there.

**Formula:** [Panic after a turn](../../../derived/formulas.md#panic--panic-after-a-turn).

# EndingParameters

How much alarm the public bears is content, so that the pressure on the player is tuned without a change of rule.

| Property | Meaning |
| --- | --- |
| `defeat_at_panic_pct` | The Panic limit, a whole percentage from 1 to 100. Lower it, and the Campaign is lost sooner. |

# Panic Effect kind

Game data changes Panic through the [Effect kind](../foundation/effect-lists.md#glossary) `panic`. Its value is a number of percentage points of Panic, which may have a fraction and is never a percentage of the current Panic, and its sign says whether Panic rises or falls. E.g., `panic: 0.3` takes a Panic of 40% to 40.3%, and `panic: -5` takes it to 35%.

# Victory

A Campaign is won by achieving its one objective, and nothing else wins it; e.g., every Faction being [Eliminated](domain-model.md#factions) does not. Victory comes before Defeat: an Advance turn that achieves the objective wins the Campaign even when Panic or money would have lost it.

## Victory Effect kind

Game data sets the objective through the Effect kind `win_campaign`, whose value is always `true`, so that completing a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) can win the Campaign. Without such an Effect a Campaign can end only in Defeat.

# Defeat

A Campaign is lost for any of three Ending reasons, which can hold together and are then all recorded:

- **Panic at the limit:** Panic has reached the Panic limit.
- **Money below zero:** the Agency is in debt at the end of an Advance turn. Having no money left at all is not yet a Defeat.
- **Existential operation not stopped:** a `defeat` Effect was applied.

## Defeat Effect kind

Some losses end the Campaign outright, whatever Panic is, e.g. a Faction operation that destroys the Agency's headquarters. Game data writes such a loss as an Effect of the kind `defeat`, whose value is always `true`. It does not move Panic: the Campaign ends with the Panic it had.

# After a Campaign ending

A Campaign ending stops play and leaves everything readable. No [Player action](../foundation/engine-contract.md#player-actions-and-turns) is possible any more, Advance turn included, while everything about the Campaign can still be looked at, and the player can still save it or return to an earlier moment of it.

# Player-visible information

A player plans around how close the Campaign is to Defeat, so neither Panic, the Panic limit, nor anything about a Campaign ending is hidden.

# TODOs

- TODO (later): Effects of Panic other than Defeat, e.g. an effect on funding, in [Panic and Campaign ending state](#panic-and-campaign-ending-state).
