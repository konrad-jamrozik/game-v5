# Agent Recovery

| Metadata | Value |
| --- | --- |
| Spec ID | RECOVER |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | How wounded and worn-down Agents recover current health and lose exhaustion, where they must be for it, why it takes the time it takes, and what the RecoveryParameters GDR means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A wounded or worn-down [Agent](domain-model.md#agency-and-agents) works and fights worse, so getting them back to full strength matters, and it takes time. A [Combat](domain-model.md#combat) therefore costs the [Agency](domain-model.md#agency-and-agents) more than the Agents it loses: those who come back hurt are out of action for a while.

Recovery is gradual and cannot be rushed. Current health returns only on [Recovery](agents-spec.md#assignments), where the Agent does nothing else, while exhaustion falls on [Standby](agents-spec.md#assignments) as well. So a tired Agent can rest at hand, and a hurt one cannot.

Agent Recovery builds on [Agents](agents-spec.md): Agents says what current health and exhaustion are and how they lower effective skill, and Agent Recovery says how they return over time.

# Glossary

| Term | Definition |
| --- | --- |
| Health recovery rate | The [current health](agents-spec.md#combatant-attributes), as a [Decimal quantity](../foundation/numbers.md#glossary), that one [Agent](domain-model.md#agency-and-agents) regains in each [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) in which they recover; it depends on the Agent's [effective max health](agents-spec.md#combatant-attributes). |
| Recovery turns remaining | The number of further Advance turns in which an Agent on [Recovery](agents-spec.md#assignments) will regain current health before their current health reaches their effective max health, counted from the first Advance turn in which the Agent is [Recovering](agents-spec.md#agent-statuses). |

# Recovery parameters

How fast Agents recover is content: one RecoveryParameters [GDR](../foundation/core-concepts.md#game-build-and-content) holds the starting value of each of the two rates, which a [Rate Upgrade](economy-and-upgrades.md#glossary) raises for every Agent.

| Property | Meaning |
| --- | --- |
| `health_recovery_pct_per_turn` | The percent of their effective max health that an Agent regains in one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns), before any [Upgrade](domain-model.md#agency-and-agents): a [Percent value](../foundation/numbers.md#glossary) and a [Decimal quantity](../foundation/numbers.md#glossary). It is greater than 0, because at 0 an Agent would never leave Recovery. |
| `exhaustion_recovery_per_turn` | The [Exact exhaustion](agents-spec.md#combatant-attributes) an Agent loses in one Advance turn of rest, before any Upgrade: a Decimal quantity of at least 0. At 0, [exhaustion](agents-spec.md#combatant-attributes) never falls. |

# Which Agents recover

Recovery is tied to where an [Agent](domain-model.md#agency-and-agents) is and what they are doing. Only an Agent who has arrived recovers; one [In transit](domain-model.md#agency-and-agents) recovers nothing.

| Assignment | Current health recovers | Exhaustion recovers |
| ---------- | ----------------------- | ------------------- |
| Recovery   | Yes                     | Yes                 |
| Standby    | No                      | Yes                 |
| Any other  | No                      | No                  |

A player plans around how long an Agent will be out, so nothing about recovery is hidden.

# Health recovery

In each [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) on [Recovery](agents-spec.md#assignments), an [Agent](domain-model.md#agency-and-agents) regains a share of their [effective max health](agents-spec.md#combatant-attributes). How long they are out therefore depends on the share of it that they have lost, and not on how much current health they can have.

Recovery ends by itself, and only once current health is restored in full. The Agent is then on [Standby](agents-spec.md#assignments) at once, without transit. The player cannot end Recovery sooner.

# Exhaustion recovery

[Exhaustion](agents-spec.md#combatant-attributes) falls by the same amount in each Advance turn of rest, whatever the attributes of the [Agent](domain-model.md#agency-and-agents), and as fast on Standby as on Recovery. How long an Agent must rest therefore depends only on how worn down they are.

# TODOs

- TODO (later): Recovery that depends on the kind of attack that took an Agent's current health.
