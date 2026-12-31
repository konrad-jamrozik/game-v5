# Investigations

| Metadata | Value |
| --- | --- |
| Spec ID | INVSTG |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What an Investigation is, how its progress grows and is lost, how it ends, what of it stays hidden from the player and why, and what the InvestigationArchetype and InvestigationParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Investigating a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) takes Agents and time, and how much work it takes is known only roughly. An [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) is one team's effort on one Lead.

Its progress builds up over many [Advance turns](../foundation/engine-contract.md#player-actions-and-turns), faster with a better and a larger team, until it reaches a target the player never sees. Even the range in which that target lies is known only after part of the work is done, so nobody can say beforehand how long a new Lead will take. What has been learned sits in the heads of the team: whoever leaves takes a part of the progress along, and when the last member leaves, the work is lost.

A completed Investigation delivers what its Lead promises, e.g. an [Initiative Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), and gives its Agents back.

# Glossary

| Term | Definition |
| --- | --- |
| Required progress range | The whole numbers of [progress points](domain-model.md#leads-investigations-mission-sites-and-missions) from a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions)'s [Required progress](leads-and-progression.md#glossary) up to the maximum that InvestigationParameters allow, from which an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions)'s Actual required progress is drawn. |
| Actual required progress | The progress points an Investigation must reach to complete, drawn when it starts. It is hidden from the player. |
| Assessed | Whether an Investigation's progress has ever reached the [assessment threshold](#assessment) of its Lead. |
| Assessed Lead | A Lead with at least one Assessed Investigation. Its Required progress and Required progress range are Player-visible. |
| Working member | In an [Advance turn](../foundation/engine-contract.md#player-actions-and-turns): a member of an Investigation's [Current team](domain-model.md#leads-investigations-mission-sites-and-missions) who is a [Working Agent](agents-spec.md#assignments), i.e. who is already [At assignment](domain-model.md#agency-and-agents) on the Investigation. A member [In transit](domain-model.md#agency-and-agents) to the Investigation is not a Working member. |

# Investigation GDRs

Two [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling) shape Investigations: the InvestigationArchetype names them, and InvestigationParameters sets how their progress grows and when the player learns how much work a Lead takes.

## InvestigationArchetype

The InvestigationArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of every Investigation, and a [Game build](../foundation/core-concepts.md#game-build-and-content) supplies one. What distinguishes one Investigation from another is its Lead.

| Property | Meaning                                        |
| -------- | ---------------------------------------------- |
| `name`   | The display name of the kind of Investigation. |

## InvestigationParameters

InvestigationParameters bundles the values that shape how [Investigation progress](domain-model.md#leads-investigations-mission-sites-and-missions) grows and what the player knows of its target.

| Property | Meaning |
| --- | --- |
| `progress_per_agent` | The progress points that a Working member adds in one Advance turn while they are as good as an average new [Agent](domain-model.md#agency-and-agents) and get all their work done: a [Decimal quantity](../foundation/numbers.md#glossary) of at least 0. |
| `progress_per_level` | How much more a Working member adds for each [Attribute level](attributes.md#glossary) by which their [Average level](attributes.md#glossary) is above that of an average new Agent, and how much less for each one below it: a Decimal quantity of at least 0. Raise it, and better Agents are worth more on an Investigation, and worse ones less. |
| `team_efficiency_exponent` | How well a larger team works together: a [fractional GDR value](../foundation/numbers.md#whole-number-quantities) greater than 0 and at most 1. At 1 a team adds the sum of what its members would add alone. Lower it, and each further member adds less. |
| `required_progress_max_pct` | The greatest Actual required progress an Investigation can draw, as a percent of its Lead's [Required progress](leads-and-progression.md#glossary): a [Percent value](../foundation/numbers.md#glossary) of at least 100. Raise it, and how long an Investigation takes is less certain, and longer on average. |
| `assessment_threshold_pct` | The share of its Lead's Required progress that an Investigation must make to become Assessed: a Percent value from 1 to 100, so that every completed Investigation is Assessed. Raise it, and the player learns later how much work a Lead takes. |

# Investigation lifecycle

An Investigation is Active from the moment the player starts it with a team of at least one [Agent](domain-model.md#agency-and-agents), and it ends either Completed or Abandoned. While it is Active the player may add Agents to it, at no cost to its progress, and take them away. It has a team for exactly as long as it is Active.

| From   | To        | Trigger                                                              |
| ------ | --------- | -------------------------------------------------------------------- |
| Active | Completed | Its progress reaches its Actual required progress.                   |
| Active | Abandoned | [Its last member leaves](#leaving-an-investigation).                 |
| Active | Abandoned | [Its Lead can no longer be investigated](#lead-no-longer-available). |

## One Active Investigation per Lead

A Lead has at most one Active Investigation at a time, so that the work on it is never split between two teams. Once that one has ended, the player may start another if the Lead is still [available](domain-model.md#leads-investigations-mission-sites-and-missions). It starts again from nothing and has an Actual required progress of its own, whatever became of those before it.

# Investigation progress

In every [Advance turn](../foundation/engine-contract.md#player-actions-and-turns), an Active Investigation gains the [Work contribution](agents-spec.md#work) of each of its Working members. So a better Agent brings it on faster, and a worn-down one more slowly. A larger team adds more progress, but less for each member. The work of an Advance turn counts in full before the [exhaustion](agents-spec.md#condition-of-a-combatant) it causes.

The player plans around what a team will add, so the game shows it beforehand, both for a team at work and for one that the player is only thinking of.

How much work an Investigation takes is drawn when it starts, so that the player cannot know it in advance: the Lead sets only the least it can be, and the Actual required progress stays hidden for good. Reaching it, however, completes the Investigation for certain.

**Formulas:** [progress each turn](../../../derived/formulas.md#investigations--progress-each-turn), [what one Agent brings](../../../derived/formulas.md#investigations--what-one-agent-brings), [team efficiency](../../../derived/formulas.md#investigations--team-efficiency), and [the target, which is drawn](../../../derived/formulas.md#investigations--target).

## Assessment

Assessment is how the player learns how much work a Lead takes. Once an Investigation has made a set share of the Lead's Required progress, the Lead is an Assessed Lead, and the player sees the range in which the target of any Investigation of it lies. Nothing takes this knowledge away again: it outlasts the Investigation that brought it, even an Abandoned one, so a later Investigation of the Lead starts with the range known.

**Formula:** [when a Lead is assessed](../../../derived/formulas.md#investigations--assessment).

## Completion

A completed Investigation applies the [completion effect](leads-and-progression.md#completion-effect) of its Lead and gives its Agents back: every member of its [Current team](domain-model.md#leads-investigations-mission-sites-and-missions), even one who is still travelling to it, returns to [Standby](agents-spec.md#assignments).

# Leaving an Investigation

The members carry the current context of the work, and those who contribute most carry the most, so taking members away from an Active Investigation costs progress in proportion to the Work contribution that leaves with them. A member leaves when the player recalls them or when they have a [Forced return](agents-spec.md#assignments).

A member still [In transit](domain-model.md#agency-and-agents) to the Investigation carries none of the work yet. So an Investigation whose Working members all leave loses its whole progress, although a newcomer on their way keeps it Active.

An Investigation that has lost its whole team has nobody left who knows the work, so it becomes Abandoned.

**Formula:** [progress after removing Agents](../../../derived/formulas.md#investigations--progress-after-removing-agents).

# Lead no longer available

An Investigation of a Lead that can no longer be investigated is wasted work, e.g. because the [Faction](domain-model.md#factions) it concerns has been [Eliminated](domain-model.md#factions). So the game ends it at once: the Investigation becomes Abandoned, and its Agents return to Standby.

# TODOs

- TODO (later): Selection among several [InvestigationArchetypes](#investigationarchetype).
