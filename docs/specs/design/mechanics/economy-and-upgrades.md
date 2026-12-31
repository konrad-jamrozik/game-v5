# Economy and Upgrades

| Metadata | Value |
| --- | --- |
| Spec ID | ECON |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What the Agency earns and pays and why, the caps that limit how many Agents it has and where, what Upgrades improve, the money, funding, and unlock_contracting Effect kinds, and what the EconomyParameters, Upgrade, and AgencyArchetype GDRs and the Campaign configuration values of the economy mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Money is how the [Agency](domain-model.md#agency-and-agents) turns what it earns today into strength tomorrow, and keeping the Agency running costs money every [Turn](../foundation/engine-contract.md#player-actions-and-turns). It receives its funding and what its Agents earn on [Contracting](agents-spec.md#assignments), and it pays upkeep for every [Serving](agents-spec.md#agent-statuses) [Agent](domain-model.md#agency-and-agents), so an idle Agent costs as much as a working one.

What is left over, the player spends in three ways: hiring adds Agents, [Upgrades](domain-model.md#agency-and-agents) improve the Agency for good, and [Items](equipment.md#glossary) equip its Agents.

Money alone does not decide how large the Agency grows. Caps limit how many Agents it may employ and how many may do the same thing at once. Most of them are raised with money, but the Contracting cap is earned only by progress against the [Factions](domain-model.md#factions).

Economy and Upgrades builds on [Domain Model](domain-model.md): Domain Model says that the Agency holds money and employs Agents, and Economy and Upgrades says how that money is earned and spent.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Acquisitions | For one [Upgrade](domain-model.md#agency-and-agents), the number of times the [Agency](domain-model.md#agency-and-agents) has purchased it. |  |
| Increment | How much one acquisition of an Upgrade raises the value it improves: the Upgrade's `increment`. |  |
| Upgrade bonus | For one effect identifier, what all Acquisitions of the Upgrades with that effect together add to the starting value of the value they improve. |  |
| Cap Upgrade | An Upgrade that raises the [Agent cap](domain-model.md#agency-and-agents), the [Transport cap](domain-model.md#agency-and-agents), or the Training cap. | Cap effect |
| Rate Upgrade | An Upgrade that raises one rate every [Agent](domain-model.md#agency-and-agents) shares: the [Training gain](agents-spec.md#growth), the recovery of [exhaustion](agents-spec.md#condition-of-a-combatant), or that of [Health](attributes.md#glossary). |  |
| Training cap | The most Agents the Agency can have assigned to [Training](agents-spec.md#assignments) at the same time. |  |
| Contracting cap | The most Agents the Agency can have assigned to [Contracting](agents-spec.md#assignments) at the same time. | Contracting spots |
| Contracting unlocked | Whether Contracting is open to the Agency at all; until it is, the [Contracting cap](#contracting-cap) is 0. |  |

# Economy GDRs

The prices, rates, and starting caps of the Agency's economy are game data, held in [Game Data Records](../foundation/core-concepts.md#game-build-and-content) (GDRs) of three [Types](../foundation/core-concepts.md#data-modeling), so that they can be rebalanced without changing a rule.

## EconomyParameters

EconomyParameters bundles the values that hiring, upkeep, the Agency's income, and the caps read. Each is a whole number of at least 0, except `contracting_cap_per_initiative_level`, a non-empty list of them.

| Property | Meaning |
| --- | --- |
| `hire_cost` | The money one hire costs. |
| `upkeep_per_agent` | The money each [Serving](agents-spec.md#agent-statuses) Agent costs in one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns). |
| `contracting_income_per_agent` | The money that an Agent working on Contracting earns in one Advance turn while they are as good as an average new Agent and get all their work done. |
| `contracting_income_per_level` | How much more an Agent earns for each [Attribute level](attributes.md#glossary) by which their [Average level](attributes.md#glossary) is above that of an average new Agent, and how much less for each one below it. Raise it, and better Agents are worth more on Contracting, and worse ones less. |
| `base_agent_cap` | The [Agent cap](domain-model.md#agency-and-agents) before any Upgrade. |
| `base_transport_cap` | The [Transport cap](domain-model.md#agency-and-agents) before any Upgrade. |
| `base_training_cap` | The Training cap before any Upgrade. |
| `base_contracting_cap` | The Contracting cap once Contracting is unlocked, before any win raises it. |
| `contracting_cap_per_initiative_level` | By how much the Contracting cap rises with the first win at one [Initiative operation level](leads-and-progression.md#glossary) against a first, a second, and each later distinct [Faction](domain-model.md#factions), one entry for each in that order. The same list holds at every level, and a Faction beyond its last entry brings nothing. |

## Upgrade

Each Upgrade the Agency can buy is one [GDR](../foundation/core-concepts.md#game-build-and-content) of Type Upgrade.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Upgrade. |
| `price` | The money one acquisition of the Upgrade costs, the same for each: a whole number of at least 0. |
| `effect` | What the Upgrade improves: one of the [effect identifiers](#upgrade-effects). Several Upgrades may share one, and what they add then adds up. |
| `increment` | The Upgrade's Increment, at least 0: a [Decimal quantity](../foundation/numbers.md#glossary) where the Upgrade has Agents recover faster, and otherwise a whole number. |
| `max_acquisitions` | Optional: the most Acquisitions the Agency can have of the Upgrade, a whole number of at least 1. Absent, the Agency can buy it any number of times. |

## AgencyArchetype

An AgencyArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of the Agency, and display content only.

| Property | Meaning                         |
| -------- | ------------------------------- |
| `name`   | The display name of the Agency. |

# Campaign configuration values

What the Agency starts with is chosen with the [Campaign configuration preset](../foundation/game-data-records.md#glossary), so that it can differ between [Campaigns](../foundation/core-concepts.md#campaign-and-session). Both [Campaign configuration](../foundation/campaign-state.md#glossary) values are fixed once the Campaign is created.

| Preset property    | Meaning                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `starting_money`   | Starting money: the money the Agency of a new Campaign has, a whole number of at least 0.     |
| `starting_funding` | Starting funding: the funding the Agency of a new Campaign has, a whole number of at least 0. |

# Money and funding

Money is what the Agency has, and funding is the recurring part of what it receives. The [Consequences](domain-model.md#leads-investigations-mission-sites-and-missions) of [Mission sites](domain-model.md#leads-investigations-mission-sites-and-missions) raise and lower both, but the two run out differently. Funding never falls below 0, however large a penalty is. Money may run out: no [Player action](../foundation/engine-contract.md#player-actions-and-turns) spends more than the Agency has, so as long as a Campaign has no [Campaign ending](domain-model.md#campaign-standing) its money is at least 0, but an [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) that leaves it below 0 loses the Campaign.

Nothing about the Agency's economy is hidden, because the player plans hires and purchases around it.

**Formulas:** [money after a turn](../../../derived/formulas.md#money-and-funding--money-after-a-turn) and [funding after a turn](../../../derived/formulas.md#money-and-funding--funding-after-a-turn).

## Money and funding Effect kinds

Game data changes the Agency's money and funding through two [Effect kinds](../foundation/effect-lists.md#glossary), so that every reward and every penalty changes them in the same way.

| Effect kind | Value | What it changes |
| --- | --- | --- |
| `money` | A whole number of money: positive, zero, or negative. | The value is added to the Agency's money, which may fall below 0 by it. |
| `funding` | A whole number of money: positive, zero, or negative. | The value is added to the Agency's funding, which never falls below 0. |

## Contracting Effect kind

Game data opens Contracting to the Agency through one Effect kind, so that a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) can be the way in to it. The Effect kind `unlock_contracting` has the value `true`, and what it unlocks stays unlocked for the rest of the Campaign.

# Agency caps

A cap limits how many Agents the Agency has in one situation. Each cap but the Contracting cap starts from a value in EconomyParameters and grows only when the Agency buys a Cap Upgrade.

| Cap | What it limits |
| --- | --- |
| Agent cap | The Serving Agents, whatever they are doing. |
| Transport cap | The [Deployed](agents-spec.md#assignments) Agents, over every [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) together. |
| Training cap | The Agents whose [Assignment](domain-model.md#agency-and-agents) is Training. |
| Contracting cap | The Agents whose Assignment is Contracting, those still travelling to it included. |

A cap stops additions and never takes anything away: where the Agency has more Agents than a cap allows, e.g. through a [Player cheat action](../foundation/engine-contract.md#player-actions-and-turns), it keeps them and can only add no more.

**Formulas:** [Agent cap](../../../derived/formulas.md#hiring-and-upkeep--agent-cap), [Transport cap](../../../derived/formulas.md#missions--transport-cap), [Training cap](../../../derived/formulas.md#training--training-cap), and [Contracting cap](../../../derived/formulas.md#contracting--contracting-cap).

## Contracting cap

The Agency finds paid work for its Agents only once it has learned where to look, and each new depth it reaches in its fight against the [Factions](domain-model.md#factions) opens more of it. So the Contracting cap is 0 until a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) unlocks Contracting, and from then on it rises with the [Contracting cap growth](leads-and-progression.md#glossary). Wins that came before Contracting was unlocked count as well. No Upgrade raises it.

**Formulas:** [Contracting cap](../../../derived/formulas.md#contracting--contracting-cap) and [what raises it](../../../derived/formulas.md#contracting--raising-the-contracting-cap).

# Agency income and upkeep

In every [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) the Agency earns money and pays for its Agents, and the difference decides whether it can afford to grow. The player sees what the next Advance turn will earn and cost before committing to it.

## Agency income

The Agency's income is its funding and the [Work contribution](agents-spec.md#work) of each Agent working on Contracting. So Contracting pays more for a better Agent and less for a worn-down one. Chance plays no part in it, so that it is a dependable source of money.

**Formulas:** [income](../../../derived/formulas.md#money-and-funding--income), [Contracting income](../../../derived/formulas.md#contracting--contracting-income), and [income of one Agent on Contracting](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn).

## Upkeep

Every Serving Agent costs the same in each Advance turn, whether or not they are working. Upkeep is always paid in full, even when the Agency cannot afford it.

**Formula:** [upkeep each turn](../../../derived/formulas.md#hiring-and-upkeep--upkeep-each-turn).

# Hiring Agents

Hiring turns money into Agents at a fixed price for each, up to the Agent cap. A hired Agent costs upkeep from the next Advance turn on, before they have done any work, because they must first [travel](agents-spec.md#transit-rule) to the Agency's base.

# Dismissing Agents

Dismissing an Agent ends their service, and with it their upkeep. Only an Agent who has arrived on [Standby](agents-spec.md#assignments) can be [Dismissed](agents-spec.md#agent-statuses), and this brings no money back. The player may dismiss every Agent: an Agency that employs none is valid.

# Upgrades

Upgrades let the Agency spend money on lasting improvements instead of on more Agents.

## Upgrade effects

Every Upgrade improves exactly one value, which its `effect` names, for the whole Agency and from the moment it is bought. No Upgrade makes an Agent better or tougher by itself: that takes [Missions and Training](agents-spec.md#growth). Nor does one raise the damage of an Agent's Weapon or their armor, which their [equipment](equipment.md#equipping-agents) gives them.

| Effect identifier | Kind | The value one acquisition raises by the Upgrade's Increment |
| --- | --- | --- |
| `agent_cap` | Cap Upgrade | The Agent cap. |
| `transport_cap` | Cap Upgrade | The Transport cap. |
| `training_cap` | Cap Upgrade | The Training cap. |
| `training_gain` | Rate Upgrade | The Training gain: how many [Attribute points](attributes.md#glossary) an Agent on Training earns at a time for each of the twelve Attributes. |
| `exhaustion_recovery` | Rate Upgrade | The [exhaustion](agents-spec.md#condition-of-a-combatant) an Agent loses in each Advance turn of rest. |
| `health_recovery` | Rate Upgrade | The percent of their [Health](attributes.md#glossary) that an Agent on [Recovery](agents-spec.md#assignments) regains in each Advance turn. |

An Upgrade that improves the Agents improves all of them alike, those hired after the purchase included.

**Formula:** [what an Upgrade adds in all](../../../derived/formulas.md#upgrades--what-an-upgrade-adds-in-all).

# TODOs

- TODO (later): Upgrade prices that rise with each [acquisition](#glossary).
- TODO (later): Selling an [Upgrade](#upgrades).
- TODO (later): Lowering a [cap](#agency-caps).
- TODO (later): A refund on [dismissal](#dismissing-agents).
- TODO (later): [Campaign configuration values](#campaign-configuration-values) of the Agency's economy that are adjustable during play.
