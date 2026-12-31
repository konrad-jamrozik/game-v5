# Leads and Progression

| Metadata | Value |
| --- | --- |
| Spec ID | LEAD |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | What a Lead is and what the Lead GDR means, how Leads are discovered, when one can be investigated and what completing it brings, what of it the player does not learn and why, and why the Initiative operation level and the Contracting cap growth exist and what drives them. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Leads are how the [Agency](domain-model.md#agency-and-agents) closes in on a [Faction](domain-model.md#factions). A [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) is one line of inquiry, usually into one Faction, and completing an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) of it moves the [Campaign](../foundation/core-concepts.md#campaign-and-session) on, e.g. by finding a place to strike at that Faction or by uncovering the next Lead.

The Agency earns its knowledge step by step: a Lead stays hidden until an earlier Lead or a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) uncovers it, and once discovered it stays so. How far the Agency has come along such a chain is counted, and each new depth it reaches opens more paid work to its Agents.

The player is told what a Lead is and whether it can be investigated, and never why.

Leads and Progression stands beside [Investigations](investigations.md): Investigations says how the work on one Lead proceeds, and Leads and Progression says which Leads there are to work on and where they lead.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Required progress | The [progress points](domain-model.md#leads-investigations-mission-sites-and-missions) an [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) of a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) needs at least to complete, set by the Lead's `required_progress`. | Lead difficulty; resistance |
| Discovered Lead | A Lead the player has [learned of](#lead-discovery). Only a discovered Lead is Player-visible, and a Lead once discovered stays discovered. |  |
| Completed Lead | A Lead with at least one Completed Investigation. | Investigated Lead; successfully investigated Lead. An Abandoned or Active Investigation has also investigated its Lead. |
| Initiative operation level | How far into a [Faction](domain-model.md#factions)'s Initiative Missions a Lead or an [Initiative Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) lies: a whole number [derived](#initiative-operation-level) from the [Game build](../foundation/core-concepts.md#game-build-and-content)'s Leads. The first Initiative Mission site the [Agency](domain-model.md#agency-and-agents) can reach against a Faction has level 1, and each one reachable only after winning another has a higher level. | Initiative level; Mission site level |
| Contracting cap growth | How much the [Agency](domain-model.md#agency-and-agents)'s Won [Missions](domain-model.md#leads-investigations-mission-sites-and-missions) at [Initiative Mission sites](domain-model.md#leads-investigations-mission-sites-and-missions) add to the paid work open to its Agents: for each Initiative operation level, a [rise for each distinct Faction](#contracting-cap-growth) Won against at that level, smaller for each later Faction. | Initiative levels won |
| Lead status | The Player-visible summary of a discovered Lead's availability: [Available, Inactive, or Archived](#lead-status). |  |

# Lead GDRs

A Lead is one [GDR](../foundation/core-concepts.md#game-build-and-content), which never changes during a [Campaign](../foundation/core-concepts.md#campaign-and-session). Everything that changes about a Lead follows from the Investigations of it, the Missions it led to, its Faction, and whether it is discovered.

## Lead

A Lead describes one line of inquiry, from when the player learns of it to what completing it does.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Lead. |
| `description` | The display description of the Lead. |
| `faction` | Optional: the FactionArchetype of the [Faction](domain-model.md#factions) the Lead concerns. A Lead needs it when its completion creates a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) or makes a Faction [Eliminated](domain-model.md#factions), and when a Won [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) discovers it, because each of these is about one Faction. |
| `required_progress` | The Required progress of the Lead: a whole number of progress points of at least 1. |
| `discovered_when` | Optional: the [Condition](../foundation/conditions.md#glossary) that discovers the Lead. It may use the [Condition kinds](../foundation/conditions.md#glossary) `mission_won`, `mission_won_with_enemy`, and [`lead_completed`](#lead-completed-condition-kind); the first two ask about Missions against the Faction of the Lead. A Lead without it is discovered from the start of the Campaign. |
| `investigate_again` | Optional: `never`, `until_mission_won`, or `always`, i.e. whether the Lead [can be investigated again](#lead-availability) once an Investigation of it is Completed. `until_mission_won` is only for a Lead that creates a Mission site, because only such a Lead has a Mission to win. Absent, it is `until_mission_won` for a Lead that creates a Mission site and `never` for one that creates none. |
| `on_completion` | Optional: the [Effect list](../foundation/effect-lists.md#glossary) applied when an Investigation of the Lead completes. It may hold [Effects](../foundation/effect-lists.md#glossary) of the [kinds](#completion-effect) `create_mission_site`, `eliminate_faction`, `unlock_contracting`, and `win_campaign`. |

## Lead completed Condition kind

Game data asks whether a Lead has been completed through one [Condition kind](../foundation/conditions.md#glossary), so that one Lead can open the way to another.

The value of `lead_completed` is the identifier of a Lead, and the Condition holds once that Lead is a Completed Lead. E.g., `lead_completed: rumours` in the `discovered_when` of a Lead discovers it as soon as the Lead `rumours` is completed.

# Lead discovery

A Lead is hidden until the player has earned the knowledge of it, and what the player has learned is never taken away again. A discovered Lead stays discovered when what discovered it no longer holds, when its [Faction](domain-model.md#factions) becomes [Eliminated](domain-model.md#factions), and when it can never be investigated again.

The player never sees what discovers a Lead, and an undiscovered Lead is hidden completely: nothing tells that it exists, or how many more there are.

# Initiative operation level

The Agency reaches a Faction's harder [Initiative Mission sites](domain-model.md#leads-investigations-mission-sites-and-missions) by winning easier ones first, because a Won Mission discovers the Leads that lead on, unless a Won [Response Mission](domain-model.md#leads-investigations-mission-sites-and-missions) against an [Enemy](domain-model.md#combatants) met further along gives it a shortcut. The Initiative operation level counts the steps along the Leads, so that an interface, an [Autopilot AI](../foundation/engine-contract.md#principals-and-access), and balancing tools can tell how far along a Lead or a Mission site is without reading the [Conditions](../foundation/conditions.md#glossary) that discover Leads.

Only Initiative Missions that have to be Won on the way raise the level. A Lead that merely has to be completed adds nothing, and neither does a shortcut through a Response Mission, so the level says how deep into the Faction something lies and not by which way this Agency came. Where several ways lead to the same Lead, the shortest counts, and where several things are required at once, the furthest of them does. So the level is the earliest point at which the Agency can get there, which is what both prioritizing Leads and balancing the Enemies of a Mission site need.

The level follows from the Leads of the [Game build](../foundation/core-concepts.md#game-build-and-content) alone and is never written into them, so a Content designer who reorders a chain cannot leave a stale level behind. A Lead that requires itself can never be reached and has no level.

E.g., a Lead `rumours`, discovered from the start, creates no Mission site, so its level is 0. Completing it discovers `find_courier`, which creates the first Mission site, so that Lead and its Mission site have level 1. A Won Mission there discovers `question_courier`, which creates no Mission site and has level 1 too, and completing it discovers `find_depot`, whose Mission site is the second on the way, so both have level 2.

## Contracting cap growth

Each new depth the Agency reaches in its fight against the [Factions](domain-model.md#factions) opens more paid work to its Agents, so that pressing on pays. It brings the most the first time the Agency wins at that [Initiative operation level](#glossary) against any Faction, less for each further Faction beaten there, and nothing for beating the same Faction there twice. So beating every Faction at one level pays more than beating one, and winning the same easy Mission again pays nothing here.

**Formula:** [what each win adds](../../../derived/formulas.md#contracting--raising-the-contracting-cap).

# Lead availability

A Lead is available when it can be investigated now. It must be discovered, its `investigate_again` must still allow it, its Faction must not be [Eliminated](domain-model.md#factions), and, where it creates a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), the last one it created must be finished and its MissionSiteArchetype must allow another. So the Agency finishes with one Mission site of a Lead before it can seek the next.

Whether a Lead may be investigated again after a completed Investigation is up to its `investigate_again`:

| `investigate_again` | What it means for the player |
| --- | --- |
| `never` | The Lead is completed once. When it creates a Mission site, the player gets that one Mission site and one attempt at it, whatever becomes of it. |
| `until_mission_won` | After an Expired Mission site or a Lost Mission the Lead can be investigated again for a new Mission site; after a Won Mission it never can. |
| `always` | The Lead can be completed, and its Mission Won, any number of times. |

The player sees whether a Lead is available, and not which of these causes keeps it from being so.

# Lead status

Every discovered Lead has exactly one Lead status, which tells the player whether a Lead that cannot be investigated now is gone for good or only for now.

| Lead status | Meaning for the player |
| --- | --- |
| Available | The Lead can be investigated now. |
| Inactive | The Lead cannot be investigated now, e.g. because a Mission site it created is unfinished, and it may become Available again. |
| Archived | The Lead can never be investigated again, because its `investigate_again` rules it out or its Faction is [Eliminated](domain-model.md#factions), and neither ever ends. |

# Completion effect

Completing a Lead is what moves the Campaign on. Its `on_completion` says how, through [Effects](../foundation/effect-lists.md#glossary) of these kinds:

| Effect kind | What it does for a Lead |
| --- | --- |
| `create_mission_site` | It creates one [Initiative Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) targeting the Faction of the Lead. |
| `eliminate_faction` | It makes the Faction of the Lead [Eliminated](domain-model.md#factions). |
| `unlock_contracting` | It opens [Contracting](agents-spec.md#assignments) to the Agency. |
| `win_campaign` | It wins the Campaign. |

A Lead may do none of these and matter only because completing it discovers the next one, e.g. a Lead that questions a captured [Enemy](domain-model.md#combatants) and so finds out where to strike next.

# TODOs

- TODO: Decide whether the [Turn report](../foundation/campaign-state.md#glossary) holds the Faction that a Lead's completion made Eliminated, and the Campaign that a Lead's completion won, as it holds both for a Won Mission; today the player learns of them only from the Faction and from the [Campaign ending](domain-model.md#campaign-standing).
- TODO (later): In [Lead availability](#lead-availability), Leads that expire and appear again while they are not investigated. The Game designer's notes are in [Lead repeatability](../../../design-notes/lead-repeatability.md).
- TODO (later): Further Condition kinds that the `discovered_when` of a [Lead](#lead) may use, e.g. that the Agency holds an item.
- TODO (later): Further [Effect kinds](../foundation/effect-lists.md#glossary) for the [Completion effect](#completion-effect), e.g. a Lead completion that gives information, money, funding, Agent improvement, or a Campaign objective directly.
