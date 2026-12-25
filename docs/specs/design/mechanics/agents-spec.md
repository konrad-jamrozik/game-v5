# Agents

| Metadata | Value |
| --- | --- |
| Spec ID | AGENT |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What an Agent is and what they can do: the attributes that say how well they work and fight, their Assignments and Agent statuses with the transitions between them, how work wears them down and how they grow, and their name; why each works as it does; and what the AgentArchetype, NameList, and AgentParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Agents are the player's main resource: an [Agent](domain-model.md#agency-and-agents) is an operative of the [Agency](domain-model.md#agency-and-agents) who can do only one thing at a time, and changing what they do costs time. That one thing is their [Assignment](domain-model.md#agency-and-agents), e.g. Contracting to earn money or Training to gain base skill. Work away from the Agency's base begins and ends with a journey, so an Agent sent away is not at hand for a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions).

How well an Agent works and fights is their effective skill: their base skill, lowered by lost current health and by exhaustion. Training and Missions raise base skill; work and [Combats](domain-model.md#combat) wear the Agent down. So an Assignment trades present output against future strength, and no Agent can work without end.

An Agent is Serving until they are Killed in a Combat or Dismissed, and they are never removed, so their record outlasts their service.

Agents builds on [Domain Model](domain-model.md): Domain Model says how an Agent connects to the Agency and its work, and Agents says what one Agent is and how they work.

# Glossary

## Combatant attributes

What makes an [Agent](domain-model.md#agency-and-agents) or an [Enemy](domain-model.md#combat) able to work and to fight, and how worn down they are. The names follow one rule:

- **Base:** Base X is a lasting stored value, e.g. base skill, which only named rules change.
- **Effective:** Effective X is base X adjusted for the situation and is never stored, e.g. effective skill; effective max health is base health adjusted in this way.
- **Current:** Current X is a value that is used up and restored, e.g. current health. It is never stored: it is what is left of the most a [Combatant](domain-model.md#combat) can have after what they have lost.
- **GDR property:** A [GDR](../foundation/core-concepts.md#game-build-and-content) property `base_x` gives the starting value of base X, e.g. `base_health`.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Base skill | How capable a [Combatant](domain-model.md#combat) is at their work and in a [Combat](domain-model.md#combat), before their lost current health and their exhaustion reduce it. An Agent's base skill is a [Decimal quantity](../foundation/numbers.md#glossary), so Training can raise it by less than one point. | Skill, naming the stored value |
| Effective skill | A Combatant's base skill as reduced by their lost current health and their exhaustion; the value every rule uses when a Combatant works or fights. |  |
| Base health | The highest current health a Combatant can have before any [Upgrade](domain-model.md#agency-and-agents) raises it, as a stored whole number. | Maximum health; full health |
| Effective max health | The highest current health a Combatant can have now: their base health, raised for a Serving Agent by what the [Agency](domain-model.md#agency-and-agents)'s Upgrades add. |  |
| Health lost | The harm a Combatant has taken and not yet recovered, from zero up to their effective max health; the stored value behind current health. |  |
| Current health | How much more harm a Combatant can take now: their effective max health less their health lost; an Agent whose current health reaches zero is dead. | Hit points; hit-point; health, naming a Combatant value. Unqualified health remains valid in its general sense, e.g. Health recovery. |
| Exhaustion | How worn down a Combatant is, as a whole number of at least zero with no upper bound; beyond a free amount it lowers effective skill. The specifications that raise or lower it own accumulation and recovery. An Agent's exhaustion is their Exact exhaustion rounded up. | Fatigue |
| Exact exhaustion | The [stored value behind an Agent's exhaustion](#exhaustion-and-exact-exhaustion): a [Decimal quantity](../foundation/numbers.md#glossary) of at least zero, so that rest can lower it by less than one point. |  |
| Rested | Of an Agent: whose exhaustion is 0, so that rest can lower it no further, whatever their current health. | Fully rested |
| Base weapon damage | The typical current health a Combatant's hit removes, as a stored whole number, before any adjustment for the situation and before the random spread. | Weapon damage, naming the stored value |
| Effective weapon damage | A Combatant's base weapon damage as adjusted for the situation; the value around which a Combat rolls the damage outcome. A Combat [can replace it](combat.md#ammo-in-a-combat) for an Agent whose rounds run out. |  |
| Base armor | How much of the damage of hits a Combatant's armor absorbs in one Combat before their current health starts to fall, as a stored whole number of at least zero, before any adjustment for the situation. | Armor, naming the stored value |
| Effective armor | A Combatant's base armor as adjusted for the situation; the current armor they start every Combat with. |  |
| Current armor | How much more of the damage of hits a Combatant's armor can absorb in the current Combat, from zero up to their effective armor. It exists only while a Combat lasts, and losing it lowers neither current health nor effective skill. | Armor points |

## Assignments

The [Assignments](domain-model.md#agency-and-agents) that are neither an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) nor a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), the one that places an Agent in a Mission, and the two groups that decide whether a move between Assignments takes transit.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Standby | The Assignment of an Agent with no work. |  |
| Contracting | The Assignment of an Agent earning money for the Agency. |  |
| Training | The Assignment of an Agent gaining base skill. |  |
| Recovery | The Assignment of an Agent regaining current health. The player can neither assign an Agent to it nor assign a Recovering Agent elsewhere. |  |
| Deployed | Sent on a Mission at a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) as a member of its [Current team](domain-model.md#leads-investigations-mission-sites-and-missions), and fighting there in the next [Advance turn](../foundation/engine-contract.md#player-actions-and-turns). An Agent becomes Deployed the moment the player deploys them, without transit. That [Mission](missions.md#mission-lifecycle) and its [Mission site](missions.md#mission-site-lifecycle) are Deployed for as long as the Agent is. |  |
| Base Assignment | Standby or Training, the Assignments an Agent carries out in the Agency's base. Moving between them takes no transit, and only an Agent on one can be deployed or given an Away Assignment. |  |
| Away Assignment | Contracting or an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions), the Assignments an Agent carries out away from base. Every move to or from them starts [In transit](domain-model.md#agency-and-agents), and an Agent on one can only be recalled to Standby. |  |
| Work Assignment | Contracting, Training, or an Investigation, the Assignments on which an Agent works and so [gains exhaustion](#work-exhaustion). |  |
| Fit to start work | Of an Agent: unhurt and not too worn down, so that they [may start a Work Assignment](#start-work-gate). |  |
| Working Agent | In an Advance turn: an Agent whose Assignment is a Work Assignment and who is already [At assignment](domain-model.md#agency-and-agents) on it, so that they work in that Advance turn. An Agent [In transit to a Work Assignment](#transit-rule) is not a Working Agent. |  |
| Forced return | The [move of a Working Agent to Standby](#forced-return) that an Advance turn makes when their work has worn them down too far. |  |

## Agent statuses

Where an Agent stands toward their Assignment, whether they are in the Agency's base, and whether they still serve the Agency.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Recovering | The [Agent status](domain-model.md#agency-and-agents) of an Agent whose Assignment is Recovery and who has arrived there. |  |
| Killed | The Agent status of an Agent whose current health reached zero in a Combat. It is final. |  |
| Dismissed | The Agent status of an Agent the player dismissed. It is final. |  |
| Serving | Having the Agent status [At assignment](domain-model.md#agency-and-agents), [In transit](domain-model.md#agency-and-agents), or Recovering, i.e. still employed by the Agency. |  |
| Terminated | Having the Agent status Killed or Dismissed, i.e. no longer employed by the Agency. |  |
| In base | Of a Serving Agent: At assignment on a Base Assignment, or Recovering, whatever their current health and exhaustion. Every Serving Agent is either In base or Away. | At base |
| Away | Of a Serving Agent: not In base, i.e. In transit to any Assignment, Deployed, or At assignment on an Away Assignment, whatever their current health and exhaustion. | Out of base |

## Growth

How an Agent's base skill grows. Skill gain and Experience are separate ideas: an Agent gains skill from Training and from Experience, and they gain Experience only from the Missions they survive.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Skill gain | Base skill an Agent gains. It has exactly two sources: the Agent's [training skill gain](#training-growth), and their Experience, of which every point they gain [gives them exactly one point of base skill](#mission-growth). |  |
| Training skill gain | The base skill an Agent on Training [gains in one Advance turn](#training-growth) in which they gain any. Upgrades raise it. It is not Experience. |  |
| Experience | What an Agent learns from the Missions they survive, counted in whole points, which they [gain as Mission experience](#mission-growth). An Agent's Experience is the sum of every Mission experience they have gained. Every point of Experience an Agent gains is also a skill gain of exactly one point of base skill; this conversion is fixed by the rules and is no GDR value. | XP; experience points |
| Combat experience | The Experience one Agent [earns in one Combat](combat.md#combat-experience) from the attacks they made and the attacks made on them. The Agent [gains it only if they survive the Mission](#mission-growth). | Combat skill gain |
| Survival experience | The Experience an Agent earns for surviving a Mission, which [falls with the number of Missions they have survived](#mission-growth). | Survival bonus; survival skill gain |
| Mission experience | The Experience an Agent [gains from one Mission they survive](#mission-growth): their combat experience in the Mission's Combat plus their survival experience. | Mission skill gain |

# Agent GDRs

One AgentArchetype gives every new Agent their starting values, the NameLists give them their [Agent name](#agent-names), and AgentParameters holds the values that tune how Agents tire, work, and grow.

## AgentArchetype

An AgentArchetype is the [Archetype](../foundation/core-concepts.md#campaign-instances) of every Agent. A [Game build](../foundation/core-concepts.md#game-build-and-content) supplies exactly one.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind of Agent. |
| `base_skill` | The base skill of a new Agent. |
| `base_health` | The base health of a new Agent, which they keep for good. |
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

AgentParameters bundles the values that say how fast an Agent tires, when tiredness holds them back, and what they learn. Those about exhaustion in a Combat hold for every [Combatant](domain-model.md#combat) alike. Each value is a whole number of at least 0 unless its row says otherwise.

| Property | Meaning |
| --- | --- |
| `initial_roster_size` | How many Agents a new [Campaign](../foundation/core-concepts.md#campaign-and-session) starts with. It may be 0. |
| `female_name_percent` | The [Probability](../foundation/numbers.md#glossary), in percent, that an Agent name is a woman's: a [Percent value](../foundation/numbers.md#glossary) from 0 to 100. |
| `exhaustion_incapacitation` | The exhaustion from which a Combatant is too worn down to fight on in a Combat: at least 1. Raise it, and tired Combatants fight on longer. |
| `exhaustion_free_points` | The exhaustion up to which effective skill is not reduced. |
| `skill_penalty_pct_per_exhaustion` | How much effective skill each further point of exhaustion costs, as a percent of base skill: a Percent value. Raise it, and tiredness hurts more. |
| `exhaustion_per_attack` | The exhaustion a Combatant gains from each attack they make, hit or miss. |
| `exhaustion_per_defense` | The exhaustion a Combatant gains from each attack made on them, hit or miss. Together with `exhaustion_per_attack` it is at least 1, so that every attack tires someone. |
| `exhaustion_per_mission` | The exhaustion every survivor of a Mission gains besides that of the attacks. |
| `exhaustion_per_pct_killed` | The further exhaustion a survivor of a Mission gains for each percent of their team that was Killed. Raise it, and a costly Mission puts its survivors out of action for longer. |
| `exhaustion_per_contracting_turn` | The exhaustion an Agent gains in each [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) in which they work on Contracting. |
| `exhaustion_per_training_turn` | The same for Training. |
| `exhaustion_per_investigation_turn` | The same for an Investigation. |
| `exhaustion_work_start_max` | The highest exhaustion at which an Agent is Fit to start work. It is less than `exhaustion_work_limit`, so that an Agent who starts work has some work left in them. |
| `exhaustion_work_limit` | The exhaustion at which work gives an Agent a Forced return. It is at most `exhaustion_incapacitation`, so that work alone never wears an Agent down past the point at which they can still fight. |
| `training_skill_gain_per_turn` | The training skill gain before any [Upgrade](domain-model.md#agency-and-agents): the base skill an Agent on Training gains in an Advance turn in which they gain any. It is a [Decimal quantity](../foundation/numbers.md#glossary) of at least 0. |
| `experience_per_attack_hit` | The combat experience an Agent earns from each of their attacks that hits. |
| `experience_per_attack_miss` | The combat experience an Agent earns from each of their attacks that misses. |
| `experience_per_defense_hit` | The combat experience an Agent earns from each attack on them that hits. |
| `experience_per_defense_miss` | The combat experience an Agent earns from each attack on them that misses. |
| `experience_per_mission_survived` | The survival experience of an Agent's first, second, and each later Mission survived, as a list of one or more whole numbers. The last entry applies to every Mission beyond the list. |

# Agent status

An Agent's [Agent status](domain-model.md#agency-and-agents) says where they stand toward their Assignment and whether they still serve the Agency. A Serving Agent has exactly one Assignment and is [At assignment](domain-model.md#agency-and-agents) on it, [In transit](domain-model.md#agency-and-agents) to it, or, where the Assignment is Recovery, Recovering. A Terminated Agent, Killed or Dismissed, stays so: they have no Assignment and belong to no [Current team](domain-model.md#leads-investigations-mission-sites-and-missions).

In every [World state](../foundation/engine-contract.md#player-actions-and-turns), a Serving Agent whose Assignment is not Recovery is unhurt: their current health equals their effective max health. So lost current health never lowers what an Agent achieves at work, and costs them time on Recovery instead.

## Service record

An Agent who leaves the Agency keeps a record of how their service ended, what they achieved, and how strong they last were, so that the player can look back on it after the [Combat reports](domain-model.md#combat) that told the story are no longer kept in full. The record of a Terminated Agent never changes again, whatever Upgrades the Agency buys later and whatever becomes of the Weapon and the Armor the Agent wore.

The Agent's [Participation history](domain-model.md#agency-and-agents) lasts as well. It grows whenever the Agent leaves the team of an Investigation or of a Mission, however they leave, and nothing is ever removed from it.

# Attributes and effectiveness

An Agent's attributes say how capable the Agent is and how worn down they are, and together the attributes decide how well the Agent works and fights. A player plans around them, so nothing about an Agent is hidden.

Each attribute changes for few reasons, so that every change can be traced. Base skill only rises, by Training and by Missions. Current health falls only in a Combat and returns only on Recovery. Exhaustion rises by work, in a Combat, and by a Mission, and falls only by rest. How hard an Agent hits and how much their armor absorbs come from the Weapon and the Armor they wear, and not from their growth.

Health is kept as what a [Combatant](domain-model.md#combat) has lost, so that an Upgrade that raises the most they can have never wounds them. Armor absorbs the damage of hits before current health does and is whole again for every Combat, so it protects an Agent without the lasting wounds that lower their effective skill.

## Combatant Role Type

Agents and [Enemies](domain-model.md#combat) share these attributes, so one set of rules covers both. The [Combatant Role Type](domain-model.md#combat) is the [Role Type](../foundation/campaign-instances.md#role-types) that says so:

- **Adoption condition:** a [Campaign instance](../foundation/core-concepts.md#campaign-instances) [Type](../foundation/core-concepts.md#data-modeling) can adopt it if its Campaign instances have a base skill, a base health, health lost, and exhaustion, and are equipped with a Weapon and an Armor.
- **Adopters:** Agent and Enemy adopt the Combatant Role Type.
- **Gained properties:** every Combatant taking part in a Combat gains properties that mean something only while that Combat lasts, e.g. whether the Combatant is [Incapacitated](combat.md#glossary).

What outlasts a Combat is its [Combat report](domain-model.md#combat) and every change the Combat made to the attributes, e.g. lost current health.

The Combatant Role Type is not itself a Campaign instance Type, so a Combatant is never a Campaign instance separate from the Agent or Enemy. If a Combatant were, every Agent would be two Campaign instances with two [Instance IDs](../foundation/campaign-instances.md#glossary), and current health would belong to the second one instead of to the Agent. A Combat instead changes the participating Agent and Enemy Campaign instances themselves: the Agent changed by a Combat is the same Agent who returns to the Agency.

## Exhaustion and Exact exhaustion

Exhaustion makes the player rotate Agents between work and rest. Up to a free amount it costs nothing. Beyond that it lowers effective skill more with every point. The more of it an Agent has, the less the Agency can do with the Agent: first they may not start new work, then the work they are on ends by itself, and at last they are too worn down to fight.

Exhaustion is read rounded up from Exact exhaustion, so that everything that reads it deals in whole numbers, and an Agent counts as Rested only once the last point is gone entirely.

## Effective skill

A Combatant works and fights at their effective skill. An unhurt one whose exhaustion is within the free amount has their whole base skill. Current health they have lost lowers effective skill in proportion, and exhaustion beyond the free amount lowers it further, so a Combatant who is both hurt and worn down suffers from both at once. Enough exhaustion alone brings it to nothing.

# Assignments and transit

An Agent's Assignment says what they are doing, and transit is the price of changing it. An Agent In transit keeps the Assignment they are travelling to, so transit is not a second Assignment, and an Agent In transit to an Investigation already belongs to its Current team.

## Agents who can take orders

The player can change what an Agent does only once they have arrived at work they are free to leave. So an Agent can take orders while they are At assignment on Standby, Training, Contracting, or an Investigation, and not while they are In transit, Deployed, or Recovering. Where they may go depends on where they are:

- **From base:** an Agent on a Base Assignment can be given any Assignment the player can give.
- **From away:** an Agent on an Away Assignment can only be recalled to Standby, so every change of work away from base leads through the base.

## Start-work gate

An Agent worn down by work or by a Combat must rest, and heal, before they take on new work, so that tiredness builds up only as far as the player lets it. Only an Agent who is Fit to start work may be given a Work Assignment.

The gate applies only when the work starts: an Agent already on a Work Assignment keeps working until they are assigned elsewhere, their Investigation ends, or they have a Forced return. It does not apply to deploying, so the player may send even a worn-down Agent on a Mission.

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
| Deployed; At assignment | Recovery; In transit | They survive the Combat of their Mission hurt. |
| Deployed; At assignment | Standby; In transit | They survive the Combat of their Mission unhurt. |
| Recovery; Recovering | Standby; At assignment | Their current health is restored in full. |
| Deployed; At assignment | No Assignment; Killed | They die in the Combat of their Mission. |
| Standby; At assignment | No Assignment; Dismissed | The player dismisses them. |

Each box of the following diagram is one pair of Assignment and Agent status; Standby and Training form the base, and Contracting and Investigations are away. A Forced return follows the same arrow as recalling the Agent to Standby, or as moving them from Training to Standby.

![Agent Assignment transitions: Standby and Training, the Base Assignments, switch to each other at once and are the only Assignments an Agent can be deployed from; only an Agent on one can be ordered to Contracting or an Investigation, the Away Assignments, and an Agent on an Away Assignment can only be recalled to Standby; every move to or from an Away Assignment passes through In transit for one Advance turn, and an Agent In transit cannot take orders; Deployed and Recovering are left only by an Advance turn; Killed and Dismissed are final](../../../images/diagrams/agent-assignment-transitions.svg)

## Transit rule

Transit is the time an Agent spends travelling to a new Assignment before they start on it. Every transit takes one Advance turn, and arriving is all the Agent does in it: they do not work, fight, or recover until the next one.

Moves within the base take no transit, and neither does deploying, so an Agent on a Base Assignment can be deployed in the very [Turn](../foundation/engine-contract.md#player-actions-and-turns) in which a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) appears.

# Training growth

An Agent on Training gains base skill a little at a time. In each Advance turn of Training, whether they gain is a matter of chance: an Agent whose exhaustion is within the free amount gains for certain, and one more worn down gains the less often, the more their effective skill falls short of their base skill. So Training pays off in full only for an Agent who is not worn down. How much a gain brings does not depend on the Agent, and Upgrades raise it for every Agent.

# Mission growth

An Agent learns most from the Missions they live through: every attack they make or take teaches them something, whether it hits or misses, and surviving the Mission teaches them more, most of all in their first Missions. Every survivor gains this Experience, whether the Mission is Won or Lost.

A Killed Agent takes what they learned with them, so deploying a veteran improves the odds of a Mission but risks losing their Experience.

# Work exhaustion

Work wears an Agent down a little in every Advance turn, so an Agent cannot work without end: they must be rotated to Standby to rest. The work of an Advance turn counts in full before the exhaustion it causes, so a turn of work never lowers what that same turn achieves.

## Forced return

An Agent worn down too far stops working on their own, so that work never brings them to the point at which a Combat would find them unable to fight. They move to Standby, travelling there when they worked away from base, and an Agent who was on an Investigation leaves their team.

# Agent creation

However an Agent comes to the Agency, they start alike: unhurt, Rested, without Experience, and with the base values of the AgentArchetype. A hired Agent must first travel to Standby. The Agents of the initial roster are already there, so that they are at hand from the first Turn.

## Agent names

An Agent is a person to the player, so every Agent has a name of their own, a first name and a last name, shown in place of their Instance ID. A new Agent's name comes from one NameList, drawn by `weight`, and is a man's or a woman's by `female_name_percent`. E.g., the Polish NameList may give the Agent name "Jan Kowalski".

Naming an Agent changes no other random outcome, and an Agent who is hired again after an undo has the same name. Agent names need not be unique, and no rule of the game reads them or whether a name is a woman's.

# TODOs

- TODO (later): Career statistics beyond Participation history and the [Service record](#service-record).
- TODO (later): [Transit](#transit-rule) durations that differ between Assignments.
- TODO (later): Selection among several [AgentArchetypes](#agentarchetype).
