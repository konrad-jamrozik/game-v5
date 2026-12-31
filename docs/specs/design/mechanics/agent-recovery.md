# Agent Recovery

| Metadata | Value |
| --- | --- |
| Spec ID | RECOVER |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | How wounded and worn-down Agents regain the Health they have lost and lose exhaustion, where they must be for it, why it takes the time it takes, and what the RecoveryParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A wounded or worn-down [Agent](domain-model.md#agency-and-agents) works and fights worse, so getting them back to full strength matters, and it takes time. A [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) therefore costs the [Agency](domain-model.md#agency-and-agents) more than the Agents it loses: those who come back hurt are out of action for a while.

Recovery is gradual and cannot be rushed. [Health](attributes.md#glossary) returns only on [Recovery](agents-spec.md#assignments), where the Agent does nothing else, while exhaustion falls on [Standby](agents-spec.md#assignments) as well. So a tired Agent can rest at hand, and a hurt one cannot.

Agent Recovery builds on [Agents](agents-spec.md): Agents says how wounds and exhaustion wear an Agent down, and Agent Recovery says how both pass with time.

# Glossary

| Term | Definition |
| --- | --- |
| Health recovery rate | How much of the [Health they have lost](agents-spec.md#condition-of-a-combatant), as a [Decimal quantity](../foundation/numbers.md#glossary), one [Agent](domain-model.md#agency-and-agents) regains in each [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) in which they recover: a share of their [Health](attributes.md#glossary). |
| Recovery turns remaining | The number of further Advance turns in which an Agent on [Recovery](agents-spec.md#assignments) will regain Health before they have lost none any more, counted from the first Advance turn in which the Agent is [Recovering](agents-spec.md#agent-statuses). |

# Recovery parameters

How fast Agents recover is content: one RecoveryParameters [GDR](../foundation/core-concepts.md#game-build-and-content) holds the starting value of each of the two rates, which a [Rate Upgrade](economy-and-upgrades.md#glossary) raises for every Agent.

| Property | Meaning |
| --- | --- |
| `health_recovery_pct_per_turn` | The percent of their [Health](attributes.md#glossary) that an Agent regains in one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns), before any [Upgrade](domain-model.md#agency-and-agents): a [Percent value](../foundation/numbers.md#glossary) and a [Decimal quantity](../foundation/numbers.md#glossary). It is greater than 0, because at 0 an Agent would never leave Recovery. |
| `exhaustion_recovery_per_turn` | The [Exact exhaustion](agents-spec.md#condition-of-a-combatant) an Agent loses in one Advance turn of rest, before any Upgrade: a Decimal quantity of at least 0. At 0, [exhaustion](agents-spec.md#condition-of-a-combatant) never falls. |

# Which Agents recover

Recovery is tied to where an [Agent](domain-model.md#agency-and-agents) is and what they are doing. Only an Agent who has arrived recovers; one [In transit](domain-model.md#agency-and-agents) recovers nothing.

| Assignment | Health recovers | Exhaustion recovers |
| ---------- | --------------- | ------------------- |
| Recovery   | Yes             | Yes                 |
| Standby    | No              | Yes                 |
| Any other  | No              | No                  |

A player plans around how long an Agent will be out, so nothing about recovery is hidden.

# Health recovery

In each [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) on [Recovery](agents-spec.md#assignments), an [Agent](domain-model.md#agency-and-agents) regains a share of their [Health](attributes.md#glossary). How long they are out therefore depends on the share of it that they have lost, and not on how much Health they have.

Recovery ends by itself, and only once the Agent is unhurt. The Agent is then on [Standby](agents-spec.md#assignments) at once, without transit. The player cannot end Recovery sooner.

**Formulas:** [Health regained each turn](../../../derived/formulas.md#recovery--health-regained-each-turn) and [Turns until healed](../../../derived/formulas.md#recovery--turns-until-healed).

# Exhaustion recovery

[Exhaustion](agents-spec.md#condition-of-a-combatant) falls by the same amount in each Advance turn of rest, however good the [Agent](domain-model.md#agency-and-agents) is, and as fast on Standby as on Recovery. How long an Agent must rest therefore depends only on how worn down they are.

**Formula:** [Exhaustion lost each turn](../../../derived/formulas.md#recovery--exhaustion-lost-each-turn).

# TODOs

- TODO (later): Recovery that depends on the kind of attack that took an Agent's Health.
