# Turn Advancement

| Metadata | Value |
| --- | --- |
| Spec ID | TURN |
| Family | Mechanics |
| Audience | Engine designer, AI designer, Implementer |
| Owns | The order of the Turn advancement steps and why it is as it is, what must come of the interactions between the steps, and what the Prologue is for. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Time in the game moves only when the player ends a [Turn](../foundation/engine-contract.md#player-actions-and-turns). Advance turn is the [Player action](../foundation/engine-contract.md#player-actions-and-turns) that does so, and everything that takes time happens in it at once, e.g. income, training, and the fights of [Missions](domain-model.md#leads-investigations-mission-sites-and-missions).

Advance turn is a fixed sequence of [Turn advancement steps](domain-model.md#turn-advancement-steps), each about one subject and each applied exactly once. The sequence matters, because a step sees what the earlier steps of the same Advance turn did. Within one step the opposite holds: the order in which e.g. [Agents](domain-model.md#agency-and-agents) are gone through never changes the result, but for [one exception](#values-a-step-uses). Only the [World state](../foundation/engine-contract.md#player-actions-and-turns) after the whole Advance turn is ever shown.

Each Mechanics specification says what happens in its own step. Turn Advancement says in which order the steps come and what must follow from it, in one place, so that the whole order can be read and checked at once.

# Turn advancement steps

The order of the steps decides who can still act, what still counts, and what is judged in one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns). Every step has its place for a reason, which a change to the order must respect.

| Turn advancement step | What it is about | Why it comes here |
| --- | --- | --- |
| Agency income | The [Agency](domain-model.md#agency-and-agents) receives its funding and what its Agents on [Contracting](agents-spec.md#assignments) earn. | First, so that it pays the funding as it stood during the [Turn](../foundation/engine-contract.md#player-actions-and-turns). |
| Upkeep | The Agency pays for its Agents. | Before the [Missions](domain-model.md#leads-investigations-mission-sites-and-missions) are resolved, so that an [Agent](domain-model.md#agency-and-agents) who dies in this Advance turn is still paid for. |
| Training | Agents on [Training](agents-spec.md#assignments) get better and tire. | Like all work, before Agent recovery, so that an Agent tires before they rest. |
| [Investigation progress](domain-model.md#leads-investigations-mission-sites-and-missions) | Each [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions) advances and may complete its [Lead](domain-model.md#leads-investigations-mission-sites-and-missions), which can create a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) or eliminate a [Faction](domain-model.md#factions). | Before [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) resolution, which then closes whatever has lost its reason to exist, and before Faction activity, so that a Faction it eliminates does nothing more. |
| Mission resolution | What came of every [Deployed](agents-spec.md#assignments) Mission applies, with its [Consequences](domain-model.md#leads-investigations-mission-sites-and-missions). Then the Mission sites and Investigations that have lost their reason to exist end. | Before Mission site expiration, so that a team deployed at the last moment still fights, and before Faction activity, for the same reason as Investigation progress. |
| Mission site expiration | Mission sites that nobody answered come closer to running out, or do. | Before Faction activity, so that the Mission sites which that step creates do not count down yet. |
| Faction activity | Factions grow more dangerous and carry out operations, each of which creates a Mission site, and so does what the story has [scheduled](missions.md#scheduled-mission-site-creation). | After everything that can eliminate a Faction. |
| Agent recovery | Agents at rest recover [Health](attributes.md#glossary) and lose [exhaustion](agents-spec.md#condition-of-a-combatant). | After all work and every Mission. |
| Previous turn transit arrivals | Agents who were already on their way arrive. | After every other step that concerns Agents, so that an Agent does nothing else in the Advance turn in which they arrive. |
| Panic | [Panic](domain-model.md#campaign-standing) changes by everything that happened in this Advance turn. | After every step that can raise or lower it. |
| Ending check | The [Campaign](../foundation/core-concepts.md#campaign-and-session) is won, is lost, or goes on. | After Panic and money have their final values. |
| Turn close | The Turn ends, and its number rises by one. A Campaign starts in Turn 1. | Last, whether or not the Campaign has ended. |

The player [plays each Mission, auto-resolves it, or settles it quickly](missions.md#mission-resolution). They may take their time for that, but nobody sees the world halfway through an Advance turn. So the Missions are decided before the first step, and Mission resolution applies what came of them. The steps before it touch neither a Deployed Agent nor the [Enemies](domain-model.md#combatants) whom they meet, so this makes no difference to a fight.

## Transit across the steps

An Agent [In transit](domain-model.md#agency-and-agents) is between two [Assignments](domain-model.md#agency-and-agents) and takes part in neither, so every transit costs one Advance turn in which the Agent neither works nor rests. The order of the steps must keep this:

- **Departure and arrival:** An Agent sent on their way arrives in the first Advance turn that begins with them In transit, never in the one that sent them. E.g., an Agent assigned to Contracting during Turn 5 arrives in the Advance turn that ends Turn 5 and earns their first income in the one that ends Turn 6.
- **A destination that ends:** When an Investigation ends while a member is still In transit to it, that member turns back with the rest of the [Current team](domain-model.md#leads-investigations-mission-sites-and-missions), which starts a new transit.
- **Upkeep counts every [Serving](agents-spec.md#agent-statuses) Agent:** Upkeep is a cost of the Agency, not something an Agent does, so it is paid for an Agent In transit too.
- **Deployment takes no transit:** Every Mission is decided at the end of the Turn of its deployment, and none waits for a later one.

## Same-turn interactions

Something that happens in one step of an Advance turn can change what another step of the same Advance turn does. What must come of each such meeting is decided, and the order of the steps is arranged to produce it; a change to the order must keep every statement.

- **A Mission site does not count down in the Advance turn that creates it:** Neither an [Initiative Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) nor a [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) [counts down](missions.md#mission-site-lifecycle) in that Advance turn, and no Mission is fought at either in it.
- **No [World state](../foundation/engine-contract.md#player-actions-and-turns) shows an Active Mission site that cannot exist:** A Mission site that cannot exist once the Missions of an Advance turn are resolved is Cancelled in that Advance turn, including one created in it, e.g. an Initiative Mission site whose target Faction a Mission Won in the same Advance turn made Eliminated.
- **No World state shows an Active Investigation whose Lead is not available:** An Investigation whose Lead stops being available during an Advance turn, e.g. because a Won Mission made its Faction Eliminated, is interrupted in that Advance turn, and the Investigation progress it gained in that Advance turn is lost with the rest.
- **A Deployed Mission is never cancelled:** Every Deployed Mission becomes Won or Lost, whatever else happens in its Advance turn, e.g. when another Won Mission makes its target Faction Eliminated.
- **A Deployed Mission site never expires:** A team deployed in the last Turn before a Mission site would be Expired fights its Mission, and the Mission site becomes Concluded, never Expired.
- **An Agent sent back does not recover in the same Advance turn:** A survivor of a Mission does not [recover](agent-recovery.md#which-agents-recover) in the Advance turn that resolved it. Neither does a member of an Investigation that completed or was interrupted, nor an Agent with a [Forced return](agents-spec.md#assignments) from Contracting or from an Investigation, in the Advance turn that sent them back.
- **Work exhaustion before recovery:** An Agent gains the work exhaustion of an Advance turn before any recovery of that Advance turn, so an Agent whose Forced return from Training puts them on [Standby](agents-spec.md#assignments), [At assignment](domain-model.md#agency-and-agents), recovers exhaustion in the same Advance turn.
- **Upkeep before casualties:** An Agent [Killed](agents-spec.md#agent-statuses) in an Advance turn is counted in the Upkeep of that Advance turn and of no later one, and they stop counting toward the [Transport cap](domain-model.md#agency-and-agents) when they are Killed.
- **A Faction [Eliminated](domain-model.md#factions) in an Advance turn does not act in it:** It neither escalates nor carries out an operation in that Advance turn, whether a Lead's Completion effect or a Won Mission made it Eliminated.
- **Funding changes affect income from the next Advance turn:** A [funding change](economy-and-upgrades.md#money-and-funding) made in an Advance turn first affects Agency income in the next Advance turn.
- **Panic changes once:** Every Panic increase and Panic reduction of an Advance turn joins its [Pending panic change](panic-and-endings.md#glossary), Panic changes once, by their sum, and the Ending check judges Panic after that change.
- **Money is judged once:** The Ending check judges the money that the whole Advance turn leaves, so money that falls below 0 during an Advance turn causes no Defeat when a later change of the same Advance turn, e.g. the reward of a Won Mission, raises it to 0 or more.
- **Turn close after a [Campaign ending](domain-model.md#campaign-standing):** When an Advance turn gives the Campaign its Campaign ending, Turn close still applies: both [Turn series](../foundation/world-history.md#glossary) of money are recorded and the turn number rises, so the [Ending turn](panic-and-endings.md#panic-and-campaign-ending-state) is one less than the turn number of the World state after that Advance turn.

# Values a step uses

The result of an Advance turn must not depend on how an implementation happens to order its work. A step therefore sees everything the earlier steps of the same Advance turn changed, while within one step every rule reads [Step-start values](domain-model.md#turn-advancement-steps). E.g., when two Agents train, neither gain depends on the other.

There is one exception, because what is shared must go to somebody first. The gravest operations are [spaced out across all Factions](factions.md#operation-level-spacing), so where two [Factions](domain-model.md#factions) would carry out such operations in one Advance turn, the second one's is milder.

# Prologue

A Campaign can begin already under way, so that every screen has something to show from the first moment, e.g. for pictures of the game. The preset property `prologue` decides it: 0 gives the player the Campaign as it is created, and 1 gives them one that has been played for a while. Only the preset sets it, and no [Preset edit](../foundation/configuration.md#glossary) can, because it decides what kind of Campaign the preset makes rather than tuning one.

The engine plays a Prologue by the same [Player actions](../foundation/engine-contract.md#player-actions-and-turns) that a player could take, so its Turns stand in the [History](../foundation/campaign-state.md#glossary) like any others. Only its luck may be arranged, so that it always reaches what it must show. Its Missions are not fought, and each ends as the Prologue needs it to. So nobody can watch one, and its [Tactical combat report](missions.md#tactical-combat-report) holds no [Tactical setup seed](tactical-combat.md#play).

Whatever the [Campaign seed](../foundation/determinism-and-randomness.md#glossary), the Campaign that the player then receives has not ended, and it holds something for every screen to show: Agents of several [Average levels](attributes.md#glossary) and in every condition, from fresh to exhausted, [Recovering](agents-spec.md#agent-statuses), and [Killed](agents-spec.md#agent-statuses); several Weapons and Armors in use and more [in store](equipment.md#glossary); a completed and an ongoing Investigation; Missions Won and Lost, Mission sites that ran out, and one that is still waiting; and an [Upgrade](domain-model.md#agency-and-agents) bought.
