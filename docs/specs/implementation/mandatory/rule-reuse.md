# Rule Reuse

| Metadata | Value |
| --- | --- |
| Spec ID | REUSE |
| Family | Mandatory |
| Audience | Engine designer, Implementer |
| Owns | That each Developer tool runs the code that play runs, that a rule which another rule reads runs as one implementation, and the tests that show it. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A [Developer tool](../../design/foundation/engine-contract.md#api-surfaces) is worth something only while it agrees with play, e.g. a balancing tool that counts how often a team wins learns about the game only if its fights go exactly as those of the Missions do. [Developer tools](../../design/foundation/developer-access.md#developer-tools) in Developer Access requires that agreement of the engine's behavior. A second copy of the code would meet it on the day it is written and drift from it with the next change, so every Implementation must reach the agreement by running one implementation from both places.

The same holds within play wherever one rule is defined by another, e.g. when a precondition asks whether an Agent could take part in the fight of a Mission: the precondition is right only while it asks exactly what the fight does.

# Shared implementation

For every [Developer tool](../../design/foundation/engine-contract.md#api-surfaces), the following rules hold. A Developer tool that calls its own copy violates them even while its Agreement test passes, because a later change to one copy would make the two disagree.

- **One implementation:** The [Implementation repo](implementation-placement.md#glossary) must hold exactly one implementation of the part of the [Game rules](../../design/foundation/core-concepts.md#game-build-and-content) the Developer tool runs, e.g. one function that fights a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) to its end. The Developer tool and the step of play that runs that part, e.g. the Mission resolution step, must both call it.
- **No second copy:** The Developer tool must not run a copy, a re-implementation, or a simplified version of that part, and must not bypass any branch of it, e.g. by skipping its random outcomes. Recording less of the outputs is not bypassing, when the owning specification allows it, e.g. a [Quick combat](../../design/mechanics/quick-combat.md#glossary) of which only the Combat outcome is kept: the one implementation then still runs every step and only leaves out building what is not returned. A [Quick combat](../../design/mechanics/quick-combat.md#glossary) is itself no simplified version of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) in this sense, because it is a part of the Game rules of its own, with one implementation of its own.
- **Only inputs and outputs differ:** What the Developer tool adds around the shared implementation is limited to building its inputs from what the caller supplies, deriving its random outcomes from the caller's seed, returning its outputs instead of applying them to a [World state](../../design/foundation/engine-contract.md#player-actions-and-turns), choosing which of its outputs are recorded as the owning specification allows, and running it several times on one input, as a batch does.

# Agreement test

For every part of the Game rules that both play and a tool outside the [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) run, the Implementation repo must keep an automated test that runs it once through play and once through the tool, with equal inputs and equal values of every random outcome, and fails unless both produce equal outputs. E.g., the test has the Tactical combat of a Mission fought in an Advance turn, has it fought again from the Tactical setup seed that its Tactical combat report holds, and compares how everybody came out of it.

The same holds for a [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that is [settled quickly](../../design/mechanics/missions.md#settling-a-mission-quickly). For `developer.tools.fightQuickCombats(setup, count)`, which records less of each fight, a further test compares what many Quick combats came to with the same ones fought one by one.

# Rules read by other rules

Some rules of the [Design specifications](../../design/about-design.md) are defined by another rule rather than stated anew, e.g. [Deploying Agents](../../design/mechanics/missions.md#deploying-agents) in Missions rejects an Agent who would be [out of the fight](../../design/mechanics/tactical-combat.md#combatants-out-of-the-fight) as soon as it begins, which the start of a Tactical combat decides too. For every such pair of rules, the following rules hold:

- **One implementation:** The Implementation repo must hold exactly one implementation of the rule that is read, e.g. one function that decides whether a Combatant is Incapacitated, and both the rule that reads it and the rule that owns it must call it. E.g., the precondition of `deployAgents` and the start of a Tactical combat both call that function, with the Agent's values as a Combatant's.
- **No second copy:** The rule that reads must not evaluate a copy, a re-implementation, or a simplified version of the rule it reads, e.g. a check of their exhaustion alone that leaves out their Health.
- **Agreement test:** The Implementation repo must keep an automated test that gives both callers equal values and fails unless they decide alike. E.g., the test builds Agents on both sides of each limit, that of the Health they have left and that of their exhaustion, and checks that `deployAgents` rejects as not Capable for deployment exactly those who are Incapacitated as soon as a Tactical combat starts with the same values.

# Combat ratings of Enemies

Every [Combat rating](../../design/mechanics/combat.md#combat-rating) of Enemies that the engine reports is one rule read from several places, so that a player and an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) that compare one never compare two formulas. It is read by the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) of a [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions)'s Enemies and its Creation Combat rating, which a user interface shows, e.g. in the Missions view; by the [Combat rating of a MissionSiteArchetype's Enemies](../../design/mechanics/missions.md#player-visible-information), which an Autopilot AI reads to weigh a Mission site before one exists; by the Enemies' rating of a deployment preview; and by every Combat rating of a [Tactical combat report](../../design/mechanics/missions.md#glossary) and of a Quick combat that a tool has fought. For them, the following rules hold:

- **One implementation:** The Implementation repo must hold exactly one function that rates a side of [Combatants](../../design/mechanics/domain-model.md#combatants), and each of those values must call it.
- **Enemies as created:** The Combat rating of a MissionSiteArchetype's Enemies must rate the Enemies whom the one implementation of [Mission site creation](../../design/mechanics/missions.md#mission-site-creation) creates for that MissionSiteArchetype, with no copy of how an [Enemy](../../design/mechanics/domain-model.md#combatants) is created, e.g. one that leaves out their Weapon and Armor.
- **Agreement test:** The Implementation repo must keep an automated test that, for every MissionSiteArchetype of the [Game build](../../design/foundation/core-concepts.md#game-build-and-content), creates a Mission site of it and fails unless its Creation Combat rating equals the Combat rating that [Player API](../../design/foundation/engine-contract.md#api-surfaces) reports for the MissionSiteArchetype's Enemies.
