# Agents

| Metadata | Value |
| --- | --- |
| Spec ID | AGENT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What an Agent is and what they can do: what wears them down, their Assignments and Agent statuses with the transitions between them, what their work comes to, how they grow, and their name; why each works as it does; and what the AgentArchetype, NameList, and AgentParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Agents are the player's main resource: an [Agent](domain-model.md#agency-and-agents) is an operative of the [Agency](domain-model.md#agency-and-agents) who can do only one thing at a time, and changing what they do costs time. That one thing is their [Assignment](domain-model.md#agency-and-agents), e.g. Contracting to earn money or Training to get better. Work away from the Agency's base begins and ends with a journey, so an Agent sent away is not at hand for a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions).

How well an Agent works and fights follows from their twelve [Attributes](attributes.md). Training and Missions raise all of them, while work and fights wear the Agent down: a tired one gets less done, and a hurt one is out of action until they have recovered. So an Assignment trades present output against future strength, and no Agent can work without end.

An Agent is Serving until they are Killed in a Mission or Dismissed, and they are never removed, so their record outlasts their service.

Agents builds on [Attributes](attributes.md): Attributes says what a person can be good at, and Agents says how one of them lives and works.

# Glossary

## Condition of a Combatant

What fights and work have taken out of an [Agent](domain-model.md#agency-and-agents) or an [Enemy](domain-model.md#combatants).

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Health lost | How much of their [Health](attributes.md#glossary) a [Combatant](domain-model.md#combatants) has lost by harm and not yet regained, from zero up to all of it. An Agent who has lost all of it is dead. | Damage, naming what somebody has lost |
| Exhaustion | How worn down a Combatant is, as a whole number of at least zero with no upper bound: their Exact exhaustion, rounded up. | Fatigue |
| Exact exhaustion | The [stored value behind the exhaustion of a Combatant](#exhaustion-and-exact-exhaustion): a [Decimal quantity](../foundation/numbers.md#glossary) of at least zero, so that rest and a fight can change it by less than one point. |  |
| Rested | Of an Agent: whose exhaustion is 0, so that rest can lower it no further, whatever Health they have lost. | Fully rested |

## Assignments

The [Assignments](domain-model.md#agency-and-agents) that are neither an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) nor a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), the one that places an Agent in a Mission, and the two groups that decide whether a move between Assignments takes transit.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Standby | The Assignment of an Agent with no work. |  |
| Contracting | The Assignment of an Agent earning money for the [Agency](domain-model.md#agency-and-agents). |  |
| Training | The Assignment of an Agent getting better in all twelve Attributes. |  |
| Recovery | The Assignment of an Agent regaining the Health they have lost. The player can neither assign an Agent to it nor assign a Recovering Agent elsewhere. |  |
| Deployed | Sent on a Mission at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) as a member of its [Current team](domain-model.md#leads-investigations-mission-sites-and-missions), and fighting there in the next [Advance turn](../foundation/engine-contract.md#player-actions-and-turns). An Agent becomes Deployed the moment the player deploys them, without transit. That [Mission](missions.md#mission-lifecycle) and its [Mission site](missions.md#mission-site-lifecycle) are Deployed for as long as the Agent is. |  |
| Base Assignment | Standby or Training, the Assignments an Agent carries out in the Agency's base. Moving between them takes no transit, and only an Agent on one can be deployed or given an Away Assignment. |  |
| Away Assignment | Contracting or an Investigation, the Assignments an Agent carries out away from base. Every move to or from them starts [In transit](domain-model.md#agency-and-agents), and an Agent on one can only be recalled to Standby. |  |
| Work Assignment | Contracting, Training, or an Investigation, the Assignments on which an Agent works and so [gains exhaustion](#work-exhaustion). |  |
| Fit to start work | Of an Agent: unhurt and not too worn down, so that they [may start a Work Assignment](#start-work-gate). |  |
| Working Agent | In an Advance turn: an Agent whose Assignment is a Work Assignment and who is already [At assignment](domain-model.md#agency-and-agents) on it, so that they work in that Advance turn. An Agent [In transit to a Work Assignment](#transit-rule) is not a Working Agent. |  |
| Forced return | The [move of a Working Agent to Standby](#forced-return) that an Advance turn makes when their work has worn them down too far. |  |

## Agent statuses

Where an Agent stands toward their Assignment, whether they are in the Agency's base, and whether they still serve the Agency.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Recovering | The [Agent status](domain-model.md#agency-and-agents) of an Agent whose Assignment is Recovery and who has arrived there. |  |
| Killed | The Agent status of an Agent who died in a Mission. It is final. |  |
| Dismissed | The Agent status of an Agent the player dismissed. It is final. |  |
| Serving | Having the Agent status At assignment, In transit, or Recovering, i.e. still employed by the Agency. |  |
| Terminated | Having the Agent status Killed or Dismissed, i.e. no longer employed by the Agency. |  |
| In base | Of a Serving Agent: At assignment on a Base Assignment, or Recovering, whatever Health they have lost and however worn down they are. Every Serving Agent is either In base or Away. | At base |
| Away | Of a Serving Agent: not In base, i.e. In transit to any Assignment, Deployed, or At assignment on an Away Assignment, whatever Health they have lost and however worn down they are. | Out of base |

## Work

What the work of an Agent comes to.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Work capacity | The share of their work that an Agent gets done, which [exhaustion lowers](#work-capacity). | Effective skill, of an Agent |
| Work contribution | What one Agent adds to the work they are on in one Advance turn, by their [Average level](attributes.md#glossary) and their Work capacity. | Effective skill, naming what an Agent adds to their work |

## Growth

How an Agent gets better.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Growth | The rise of the [Attribute levels](attributes.md#glossary) of an Agent by the [Attribute points](attributes.md#glossary) that the Missions they survive and their Training bring, as many for each of the twelve Attributes. | Skill gain; Experience, naming what an Agent has learned; XP; experience points |
| Training gain | The Attribute points that an Advance turn of Training [brings to each of the twelve Attributes](#training-growth) of an Agent when it brings any. Upgrades raise it. | Training skill gain |

# Agent GDRs

One AgentArchetype says what new Agents are like and how much they differ, the NameLists give them their [Agent name](#agent-names), and AgentParameters holds the values that tune how Agents tire, work, and learn.

## AgentArchetype

An AgentArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of every Agent. A [Game build](../foundation/core-concepts.md#game-build-and-content) supplies exactly one.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind of Agent. |
| `description` | One line on who the Agents are. |
| `level` | The Attribute level that a new Agent has on average in each of the twelve Attributes, more than `level_spread`. |
| `level_spread` | By how many Attribute levels an [Attribute](attributes.md#glossary) of a new Agent can lie above or below the `level`: a whole number of at least 0. Raise it, and new Agents differ more from one another. At 0 they are all alike. |
| `weapon` | A reference to the [Weapon](combat.md#weapon) a new Agent starts with, except one who is hired, who [comes without it](equipment.md#equipment-of-new-and-departing-agents). |
| `armor` | A reference to the [Armor](combat.md#armor) that a new Agent wears. |

## NameList

A NameList holds the first names and last names of one nationality, from which [Agent names](#agent-names) are drawn. A Game build supplies at least one.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the nationality, e.g. "Polish". |
| `weight` | How often an Agent name is drawn from the NameList, against the `weight` of every other NameList, a whole number of at least 1. |
| `male_first_names` | The first names of men, a non-empty list. |
| `female_first_names` | The first names of women, a non-empty list. |
| `male_last_names` | The last names of men, a non-empty list. |
| `female_last_names` | Optional. The last names of women, for a nationality whose last names differ between men and women, e.g. "Kowalska" beside "Kowalski". A NameList without it gives women the `male_last_names`. |

A name may stand in a list more than once, and each entry counts, so a name listed twice is drawn twice as often. Only a last name may be empty, for a nationality in which many people have one name only, e.g. many Indonesians. Every Agent name that a NameList can give is at most 30 characters long, so that it fits the [column that shows it](../ui/visual-design.md#tables).

## AgentParameters

AgentParameters bundles the values that say how fast an Agent tires, when tiredness holds them back, and what Training brings them. Each value is a whole number of at least 0 unless its row says otherwise.

| Property | Meaning |
| --- | --- |
| `initial_roster_size` | How many Agents a new [Campaign](../foundation/core-concepts.md#campaign-and-session) starts with. It may be 0. |
| `female_name_percent` | The [Probability](../foundation/numbers.md#glossary), in percent, that an Agent name is a woman's: a [Percent value](../foundation/numbers.md#glossary) from 0 to 100. |
| `exhaustion_free_points` | The exhaustion up to which an Agent gets all their work done. |
| `exhaustion_penalty_pct` | What each further point of exhaustion takes off the Work capacity: a Percent value. Raise it, and tiredness costs more. |
| `exhaustion_per_mission` | The exhaustion every survivor of a Mission gains besides what the fight cost them. |
| `exhaustion_per_pct_killed` | The further exhaustion a survivor of a Mission gains for each percent of their team that was Killed. Raise it, and a costly Mission puts its survivors out of action for longer. |
| `exhaustion_per_contracting_turn` | The exhaustion an Agent gains in each Advance turn in which they work on Contracting. |
| `exhaustion_per_training_turn` | The same for Training. |
| `exhaustion_per_investigation_turn` | The same for an Investigation. |
| `exhaustion_work_start_max` | The highest exhaustion at which an Agent is Fit to start work. It is less than `exhaustion_work_limit`, so that an Agent who starts work has some work left in them. |
| `exhaustion_work_limit` | The exhaustion at which work gives an Agent a Forced return. It is at most the exhaustion at which a Combatant [drops in a fight](tactical-strain.md#exhaustion-of-a-fight), so that work alone never wears an Agent down past the point at which they can still fight. |
| `training_points_per_turn` | The Training gain before any [Upgrade](domain-model.md#agency-and-agents). Raise it, and Training makes up more for the Missions an Agent was not sent on. |

# Agent status

An Agent's Agent status says where they stand toward their Assignment and whether they still serve the Agency. A Serving Agent has exactly one Assignment and is At assignment on it, In transit to it, or, where the Assignment is Recovery, Recovering. A Terminated Agent, Killed or Dismissed, stays so: they have no Assignment and belong to no Current team.

In every [World state](../foundation/engine-contract.md#player-actions-and-turns), a Serving Agent whose Assignment is not Recovery is unhurt, i.e. they have no Health lost. So a wound never lowers what an Agent achieves at work, and costs them time on Recovery instead.

## Service record

An Agent who leaves the Agency keeps a record of how their service ended, what they achieved, and how good they last were, so that the player can look back on it after the [Turn reports](../foundation/campaign-state.md#glossary) that told the story are no longer kept in full. The record of a Terminated Agent never changes again, whatever becomes of the Weapon and the Armor they wore.

The Agent's [Participation history](domain-model.md#agency-and-agents) lasts as well. It grows whenever the Agent leaves the team of an Investigation or of a Mission, however they leave, and nothing is ever removed from it.

# Attributes and condition

How well an Agent works and fights follows from how good they are, by their [Attributes](attributes.md#the-twelve-attributes), and from how worn down they are, by the Health they have lost and by their exhaustion. A player plans around both, so nothing about an Agent is hidden.

Each of these changes for few reasons, so that every change can be traced. The Attribute levels only rise, by Training and by Missions. Health is lost only in a fight and comes back only on Recovery. Exhaustion rises by work and by Missions, and falls only by rest. How hard an Agent hits and how much their armor absorbs come from the Weapon and the Armor they wear, and not from their growth.

What an Agent does for the Agency besides fighting goes by their Average level, so that they are as good at one kind of work as at another. A fight reads each of the twelve Attributes for itself.

## Health

How much harm an Agent takes before they die is their Health, which follows from their Toughness. What is kept is the Health they have lost. So an Agent whose Toughness rises has more Health left than before and is never wounded by getting better, and what they have lost is still theirs to recover.

Armor absorbs the damage of hits before Health is lost, and it is whole again for every fight. So it protects an Agent without the lasting wounds that send them to Recovery.

**Formula:** [Health](../../../derived/formulas.md#health--health).

## Combatant Role Type

Agents and Enemies have the same Attributes and wear down in the same way, so one set of rules covers both. The [Combatant Role Type](domain-model.md#combatants) is the [Role Type](../foundation/campaign-instances.md#role-types) that says so:

- **Adoption condition:** a [Campaign instance](../foundation/core-concepts.md#campaign-instances) [Type](../foundation/core-concepts.md#data-modeling) can adopt it if its Campaign instances have an Attribute level in each of the twelve Attributes, Health lost, and exhaustion, and are equipped with a Weapon and an Armor.
- **Adopters:** Agent and Enemy adopt the Combatant Role Type.
- **Gained properties:** every Combatant taking part in a fight gains properties that mean something only while that fight lasts, e.g. whether the Combatant is [Incapacitated](combat.md#glossary).

What outlasts a fight is its [report](missions.md#tactical-combat-report) and every change it made to the Combatants, e.g. the Health they lost.

The Combatant Role Type is not itself a Campaign instance Type, so a Combatant is never a Campaign instance separate from the Agent or Enemy. If a Combatant were, every Agent would be two Campaign instances with two [Instance IDs](../foundation/campaign-instances.md#glossary), and the Health lost in a fight would belong to the second one instead of to the Agent. A fight instead changes the participating Agent and Enemy Campaign instances themselves: the Agent changed by a fight is the same Agent who returns to the Agency.

## Exhaustion and Exact exhaustion

Exhaustion makes the player rotate Agents between work and rest. Up to a free amount it costs nothing. Beyond that an Agent gets less done with every point. The more of it an Agent has, the less the Agency can do with the Agent: first they may not start new work, then the work they are on ends by itself, and at last they are too worn down to fight.

Work and the player read exhaustion in whole points, rounded up, and an Agent counts as Rested only once the last point is gone entirely. A fight reads the Exact exhaustion, since there it rises little by little.

**Formulas:** [Work capacity](../../../derived/formulas.md#exhaustion--work-capacity-the-share-of-their-work-that-an-agent-does), [when new work can start](../../../derived/formulas.md#exhaustion--new-work-can-start-at-most-at), [when work ends](../../../derived/formulas.md#exhaustion--work-ends-at), [when they cannot fight any more](../../../derived/formulas.md#exhaustion--unable-to-fight-at), and [what a Tactical combat adds](../../../derived/formulas.md#exhaustion--in-a-tactical-combat).

# Assignments and transit

An Agent's Assignment says what they are doing, and transit is the price of changing it. An Agent In transit keeps the Assignment they are travelling to, so transit is not a second Assignment, and an Agent In transit to an Investigation already belongs to its Current team.

## Agents who can take orders

The player can change what an Agent does only once they have arrived at work they are free to leave. So an Agent can take orders while they are At assignment on Standby, Training, Contracting, or an Investigation, and not while they are In transit, Deployed, or Recovering. Where they may go depends on where they are:

- **From base:** an Agent on a Base Assignment can be given any Assignment the player can give.
- **From away:** an Agent on an Away Assignment can only be recalled to Standby, so every change of work away from base leads through the base.

## Start-work gate

An Agent worn down by work or by a Mission must rest, and heal, before they take on new work, so that tiredness builds up only as far as the player lets it. Only an Agent who is Fit to start work may be given a Work Assignment.

The gate applies only when the work starts: an Agent already on a Work Assignment keeps working until they are assigned elsewhere, their Investigation ends, or they have a Forced return. It does not apply to deploying, so the player may send even a worn-down Agent on a Mission.

**Formula:** [the most exhaustion with which work can start](../../../derived/formulas.md#exhaustion--new-work-can-start-at-most-at).

## Assignment changes

An Agent changes what they are doing either because the player orders them or because an Advance turn moves them, e.g. when their Investigation completes. Each state in the table is an Assignment with an Agent status.

| From | To | Trigger |
| --- | --- | --- |
| Standby or Training; At assignment | The other of the two; At assignment | The player assigns them. |
| Standby or Training; At assignment | Contracting or an Investigation; In transit | The player assigns them. |
| Standby or Training; At assignment | Deployed; At assignment | The player deploys them. |
| Contracting or an Investigation; At assignment | Standby; In transit | The player recalls them, or they have a Forced return. |
| Training; At assignment | Standby; At assignment | They have a Forced return. |
| Any Assignment; In transit | The same Assignment; At assignment, or Recovering when the Assignment is Recovery | They arrive. |
| An Investigation; At assignment or In transit | Standby; In transit | The Investigation completes, or its [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) can no longer be investigated. |
| Deployed; At assignment | Recovery; In transit | They survive their Mission hurt. |
| Deployed; At assignment | Standby; In transit | They survive their Mission unhurt. |
| Recovery; Recovering | Standby; At assignment | They have regained all the Health they had lost. |
| Deployed; At assignment | No Assignment; Killed | They die in their Mission. |
| Standby; At assignment | No Assignment; Dismissed | The player dismisses them. |

![Three columns: the Base Assignments, i.e. Training and Standby; In transit, which takes one Advance turn; and the Away Assignments, i.e. Contracting and an Investigation. Between Training and Standby the player assigns them at once, and a Forced return leads from Training to Standby. From the Base Assignments the player assigns them to Contracting or to an Investigation, and after transit they arrive. From the Away Assignments the player recalls them to Standby, and they travel back. They travel back without an order as well: by a Forced return, or the Investigation ends, which also turns around those still In transit to it. From the Base Assignments the player deploys them at once, and they are Deployed. After the Mission they travel to Standby when unhurt, and to Recovery when hurt, from where they are back on Standby once healed; or they die, and are Killed. From Standby the player dismisses them, and they are Dismissed.](../../../images/visuals/agents-spec/assignment-changes.svg 'Every way to work away from base and back leads through one Advance turn In transit. Only an Agent on a Base Assignment or an Away Assignment can take orders.')

## Transit rule

Transit is the time an Agent spends travelling to a new Assignment before they start on it. Every transit takes one Advance turn, and arriving is all the Agent does in it: they do not work, fight, or recover until the next one.

Moves within the base take no transit, and neither does deploying, so an Agent on a Base Assignment can be deployed in the very [Turn](../foundation/engine-contract.md#player-actions-and-turns) in which a Mission site appears.

# Work of an Agent

Work pays by how good an Agent is and by how rested they are, and every Advance turn of it tires them a little. So an Agent cannot work without end: they must be rotated to Standby to rest.

## Work capacity

An Agent whose exhaustion is within the free amount gets all their work done. Each point beyond it takes the same share off, until nothing is left. Wounds play no part in it, since nobody works hurt.

**Formula:** [Work capacity](../../../derived/formulas.md#exhaustion--work-capacity-the-share-of-their-work-that-an-agent-does).

## Work contribution

An Agent as good as an average new one adds a fixed amount to their work. Each Attribute level by which their Average level lies above that adds as much more, and each one below takes as much off. Then their Work capacity takes its share off. Contracting counts it in [money](economy-and-upgrades.md#agency-income), and an Investigation in [progress points](investigations.md#investigation-progress), each by numbers of its own. So how much a better Agent is worth differs from one kind of work to the other.

**Formulas:** [income of one Agent on Contracting](../../../derived/formulas.md#contracting--income-of-one-agent-each-turn) and [what one Agent brings to an Investigation](../../../derived/formulas.md#investigations--what-one-agent-brings).

## Work exhaustion

The work of an Advance turn counts in full before the exhaustion it causes, so a turn of work never lowers what that same turn achieves.

**Formulas:** [a turn of Contracting](../../../derived/formulas.md#exhaustion--each-turn-of-contracting), [a turn of Training](../../../derived/formulas.md#exhaustion--each-turn-of-training), and [a turn on an Investigation](../../../derived/formulas.md#exhaustion--each-turn-on-an-investigation).

## Forced return

An Agent worn down too far stops working on their own, so that work never brings them to the point at which a fight would find them unable to go on. They move to Standby, travelling there when they worked away from base, and an Agent who was on an Investigation leaves their team.

**Formula:** [the exhaustion at which work ends](../../../derived/formulas.md#exhaustion--work-ends-at).

# Training growth

An Agent on Training gets better a little at a time, in all twelve Attributes alike. In each Advance turn of Training, whether it brings them the Training gain is a matter of chance: an Agent whose exhaustion is within the free amount has it for certain, and one more worn down has it the less often, the lower their Work capacity is. So Training pays off in full only for an Agent who is not worn down.

How much it brings does not depend on the Agent, and Upgrades raise it for every Agent. Since each Attribute level costs more than the one before it, Training soon lifts a new Agent and hardly lifts a veteran.

**Formulas:** [what a turn of Training brings](../../../derived/formulas.md#training--attribute-points-gained-each-turn), [the chance to gain it](../../../derived/formulas.md#training--chance-to-gain-them), and [the Attribute level that comes of it](../../../derived/formulas.md#growth--attribute-level).

# Mission growth

An Agent learns most from the Missions they live through, and most of all from the first ones. So a new Agent soon becomes somebody whom it hurts to lose, and a veteran gets better slowly. Each of the first Missions brings fewer Attribute points than the one before it, and from some Mission on each brings the same. How many of them an Agent has survived is all that counts. It does not matter whether the Mission is Won or Lost or what they did in it, and each of the twelve Attributes gets as many.

A Killed Agent takes what they learned with them, so with a veteran a team is more likely to win, but it risks losing all that made them one.

**Formula:** [what each Mission survived brings](../../../derived/formulas.md#growth--each-mission-survived).

# Agent creation

However an Agent comes to the Agency, they start unhurt and Rested. A hired Agent must first travel to Standby. The Agents of the initial roster are already there, so that they are at hand from the first Turn.

## Attributes of a new Agent

No two new Agents need be alike, so that each is a person of their own, and hiring is a small gamble. The player learns what an Agent is good at only once they have hired them, and pays the same for a good one as for a bad one.

Chance decides twice. First it decides how good the Agent is on the whole: most have an Average level near the `level` of the AgentArchetype, and one who is much better or much worse is rare. Then it decides which of the twelve Attributes they are better or worse at. Each ends at a whole number of Attribute levels from the `level`, and at most `level_spread` away from it.

As with their [Agent name](#agent-names), what an Agent is good at changes no other random outcome, and an Agent who is hired again after an undo is as good as before.

**Formula:** [how good a new Agent is](../../../derived/formulas.md#agents--how-good-a-new-agent-is).

## Agent names

An Agent is a person to the player, so every Agent has a name of their own, a first name and a last name, shown in place of their Instance ID. A new Agent's name comes from one NameList, drawn by `weight`, and is a man's or a woman's by `female_name_percent`. E.g., the Polish NameList may give the Agent name "Jan Kowalski".

Naming an Agent changes no other random outcome, and an Agent who is hired again after an undo has the same name. Agent names need not be unique, and no rule of the game reads them or whether a name is a woman's.

# TODOs

- TODO (later): Career statistics beyond Participation history and the [Service record](#service-record).
- TODO (later): [Transit](#transit-rule) durations that differ between Assignments.
- TODO (later): Selection among several [AgentArchetypes](#agentarchetype).
