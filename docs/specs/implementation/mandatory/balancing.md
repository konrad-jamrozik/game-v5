# Balancing

| Metadata | Value |
| --- | --- |
| Spec ID | BALANCE |
| Family | Mandatory |
| Audience | Game designer, AI designer, Implementer |
| Owns | What an agent may measure, try out, and change of the balance of the game, how the Game designer approves it, and where the results go. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The Game designer decides the balance of the game. An agent helps them with measurements and suggestions, and by itself it changes nothing. It does not even try out another value, because a trial already decides which questions are asked and takes hours of the machine.

So everything that can be balanced is divided into categories, and each category is fixed until the Game designer opens it. They open it for one piece of work, and only as far as they choose: for comments, for trials, or for changes. Before each such piece of work the agent says what it wants to find out, what it wants to vary, what it will run, and for how long, and it waits for the answer.

So "Balance the Weapons" is all that the Game designer has to say, and what comes back first is the agent's request. When the game is balanced, and how the approved work brings it there, is the subject of [Balance Pass](balance-pass.md).

# Glossary

| Term | Definition |
| --- | --- |
| Balance category | One of the [groups of values and rules](#balance-categories) that the Game designer opens or keeps fixed as a whole, e.g. the prices. |
| Permission level | How far the Game designer has opened a Balance category to an agent: one of the four [levels](#permission-levels) from 0 to 3. |
| Balancing run | A run that measures or tunes the balance of the game or how well an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) plays, with or without a [Variant](../../design/foundation/variants.md#glossary), e.g. one that compares how many Campaigns are won with two sets of Tuning parameters, or how often two Weapons win the same Combats. |
| Balancing request | What an agent [asks the Game designer to approve](#balancing-request) before it makes a Balancing run. |

# Balance categories

The Game designer names these when they say what an agent may do, so each holds what they would open or keep fixed together.

| Balance category | What belongs to it |
| --- | --- |
| Prices | What Weapons, Armor, [Ammo](../../design/mechanics/combat.md#ammo), [Explosives](../../design/mechanics/tactical-combat.md#blasts), and [Upgrades](../../design/mechanics/domain-model.md#agency-and-agents) cost |
| Money | Rewards, funding, upkeep, and what [Contracting](../../design/mechanics/agents-spec.md#assignments) earns |
| [Attribute points](../../design/mechanics/attributes.md#glossary) | What Agents learn from Missions and from [Training](../../design/mechanics/agents-spec.md#assignments) |
| The clock of the Factions | When which [Faction](../../design/mechanics/domain-model.md#factions) operation comes |
| Panic | What adds to it, and what takes it away |
| Recovery and research | How long they take |
| The number of [Enemies](../../design/mechanics/domain-model.md#combatants) | How many are at each kind of [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) |
| The Enemies themselves | Their Attributes, Weapons, and Armor |
| What equipment does | What a Weapon, an Armor, or an Explosive does, e.g. its damage |
| [Combat maps](../../design/mechanics/tactical-combat.md#combat-map) and [Team limits](../../design/mechanics/missions.md#glossary) | The ground of each Combat, and how many Agents may go |
| How a Combat works | The rules and values of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map), e.g. of aiming, Composure, and sight |
| The [formula](../../../derived/formulas.md#combat-rating) of the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) | Its form and its numbers |
| The Odds of a Mission | How the [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary) and the [Aftermath model](../../design/mechanics/odds-of-a-mission.md#glossary) work out how a [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) goes, and from which Tactical combats they learn |
| The logic of [Quick combat](../../design/mechanics/quick-combat.md#glossary) | How a Quick combat is worked out, with its numbers. No [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) has one, so it is only opened for the sake of the simulators. |
| The Tactical AI | How the [Combatants](../../design/mechanics/domain-model.md#combatants) of a Tactical combat decide, with the values that they weigh |
| The Basic Autopilot AI | How it plays a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session), with its [Tuning parameters](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) |
| Upgrades and the start of a Campaign | What an Upgrade does and how often it can be bought, the [Agent cap](../../design/mechanics/domain-model.md#agency-and-agents) at the start, and how many Agents a Campaign starts with, in which Weapons and Armor. What an Upgrade costs belongs to the prices. |

What seems to belong to none of them is treated as a category of its own at level 0, and the agent asks the Game designer where it belongs. E.g., how good a new Agent is belongs to none of them.

Nobody chooses the numbers of the Odds model and of the Aftermath model, because they are found in Tactical combats. So no Permission level opens them for a change by hand. A Variant may hold them whatever the level of their Balance category is, but only as they were found in Tactical combats that were fought with the other values of the same Variant. What the Game designer opens with that Balance category is how the two models work.

# Permission levels

Every Balance category is at level 0 unless the Game designer has given it another level, in their own words and before the work starts.

| Permission level | Comment on it | Play Variants of it | Change the game |
| ---------------- | ------------- | ------------------- | --------------- |
| 0. Fixed         | No            | No                  | No              |
| 1. Comment       | Yes           | No                  | No              |
| 2. Try out       | Yes           | Yes, as approved    | No              |
| 3. Change        | Yes           | Yes, as approved    | Yes             |

- **0. Fixed:** the agent must take the category as given. It must not criticize it or suggest another value.
- **1. Comment:** the agent may say what looks wrong and suggest a value, from runs that were approved for another reason. The suggestion may be a guess, and must then be called one. The agent must not run anything to check it.
- **2. Try out:** the agent may play the approved [Variants](../../design/foundation/variants.md#glossary) and suggest what to change from their results. The Game designer decides whether the game is changed.
- **3. Change:** the agent may choose the best of the approved [Variants](../../design/foundation/variants.md#glossary), put it into the game, and go on from there within the approval. At the end it must tell the Game designer everything that it changed.

A changed rule is no value, so no Variant can hold it, and it is tried in [a copy of the Implementation](../../design/foundation/variants.md#what-a-variant-changes). Everything that is said here of a Variant holds for such a copy as well.

An approval holds for one Balancing request. Once that work is over, every Balance category is at level 0 again.

# Balancing request

An agent must not make a Balancing run before the Game designer has approved a Balancing request for it, also where the run changes no value. The request has five parts:

| Part | What it says | E.g. |
| --- | --- | --- |
| The question | What the Game designer will know afterwards | Why does the more expensive Weapon often win less? |
| The levels | The Permission level asked for each Balance category; whatever is not named stays at level 0 | Prices at level 2, what equipment does at level 1 |
| The Variants | What is varied, within which bounds, and how many of them there are at most | Up to 10, each with other prices of the rifles, from half to twice those of today |
| The runs | Which Combats or [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) are played, and how many | 200 Campaigns with [Modeled odds](../../design/mechanics/odds-of-a-mission.md#glossary) for each, then 12 with Tactical combats for the best two |
| The time | How long it takes at most | 3 hours |

- **What counts as approval:** the Game designer approves the request in chat. Approval of a plan, of a new tool, or of an earlier request is not approval of a run.
- **When nobody names a time:** it is two hours, after which the agent reports. One last run with Tactical combats may go on overnight, but only where the approval says so.
- **Nothing beyond it:** when the work needs another category, a higher level, another Variant, or more time, the agent must stop and ask again.
- **Variants of the Game designer:** the request lists each Variant that they want tried by its name. Their approval covers exactly the values that it holds, whatever the Permission level of their Balance categories is. It opens these categories for nothing else, so the agent still tries its own Variants only in those at level 2 or 3.
- **A change that the Game designer names:** when they ask for a certain change themselves, e.g. for a new price of one Weapon, that request approves exactly this change. It approves neither a run nor any other change.

## What needs no request

Two kinds of work play the game without asking what its balance should be.

- **Tests of the code:** an automated test and every other check of whether the code is right, e.g. `npm run check`, judge no balance and must not be used as a Balancing run.
- **Work on the Tactical AI:** when the Game designer asks for a change to the Tactical AI, e.g. with a Flag, that request approves changing how the Tactical AI decides, and the runs of [Tactical AI Tests](tactical-ai-tests.md#test-run) that this work needs. Every other Balance category stays at level 0, also when a [Tactical AI test](../../design/ui/screens/test-suite-screen.md#glossary) cannot be passed without it.

# Results

The results of a Balancing run go to the Game designer in chat, in an Artifact, in the [audit log of a Balance pass](balance-pass.md#every-balance-pass-and-balance-report-so-far), or in a study, which the [Autopilot Studies family](../autopilot-studies/about-autopilot-studies.md#documents) lists. A study is dated, and names the Implementation commit and the seeds that were played. Results must not go into any other specification, the code, a test, a commit message, a code comment, or a TODO, because a result recorded there goes stale with the next change of a value without saying when it was true.
