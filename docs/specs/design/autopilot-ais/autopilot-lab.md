# Autopilot Lab

| Metadata | Value |
| --- | --- |
| Spec ID | ALAB |
| Family | Autopilot AIs |
| Audience | Game designer, AI designer, Implementer |
| Owns | What the Autopilot Lab is for, why its runs are short and its findings can be played again in the game, and which questions its summary answers. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Autopilot Lab lets an agent study how an [Autopilot AI](../foundation/engine-contract.md#principals-and-access) plays and how balanced the game is, quickly enough that the Game designer waits for the answer rather than for the run. It plays many Campaigns with the [Basic Autopilot AI](basic-autopilot-ai.md) at once, compares variants on the same Campaigns, and returns one compact summary.

Two rules shape it. A run never takes more than fifteen minutes, so the agent sizes each experiment to fit and the Game designer never waits long. And every Campaign and every fight it reports carries a setup seed, so that the Game designer can play any finding again in the game, e.g. a Mission lost with a team that was rated stronger than the Enemies.

# Glossary

| Term | Definition |
| --- | --- |
| Autopilot Lab | The command-line tool `npm run autopilot:lab` of the specification repository, `tools/autopilot-lab/`, that makes Lab runs. |
| Lab run | One invocation of the Autopilot Lab: one or more Lab variants, each playing the same [Campaigns](../foundation/core-concepts.md#campaign-and-session), and the summary of them. |
| Lab variant | What plays the Campaigns of a Lab run: an Implementation clone, the [Autopilot AI](../foundation/engine-contract.md#principals-and-access) it offers, the [Tuning parameters](basic-autopilot-ai.md#glossary) that differ from that Autopilot AI's Game designer values, and the kind of [Combat](../mechanics/combat.md#combat-rounds-and-results) that decides the Missions. |
| Ready rating | Of a [Response Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) when it appears: the [Combat rating](../mechanics/combat.md#combat-rating) of the strongest [Deployable Agents](../mechanics/missions.md#glossary) within the free [Transport cap](../mechanics/domain-model.md#agency-and-agents) and its [Team limit](../mechanics/missions.md#glossary), as a share of the [Combat rating](../mechanics/combat.md#condition-and-strength-in-a-fight) of its Enemies. |
| Run time limit | The most wall-clock time a Lab run may take: fifteen minutes from its start. |

# What a Lab run plays

Every Lab variant of a Lab run plays the same Campaigns, so that a difference between variants comes from the variants and not from chance. Each Campaign is played as a player would play it with [Autopilot engaged](../foundation/autopilot.md), and the Lab reads it only through [Player API](../foundation/engine-contract.md#api-surfaces).

The [Tactical combats](../mechanics/tactical-combat.md#combat-map) of the Missions take most of the time of a Lab run. So a Lab variant can have them [fought as Quick combats](../mechanics/missions.md#quick-combat-of-a-mission), and a whole Campaign then takes seconds. What such a Lab run finds is an estimate, so a change that is to be kept is confirmed with Tactical combats. Two Lab variants that differ only in this show how far apart the two kinds of Combat lead a Campaign.

# Run time limit

A Lab run stops at its Run time limit, whatever it was asked to play, because the Game designer waits for each run. Its summary then covers the Campaigns that were finished and says how many were not. A larger experiment is made as several Lab runs.

# What a Lab run reports

The summary answers the questions of a study at a glance, for each Lab variant:

- **Does it win?** How the Campaigns ended and when, and how much was lost on the way to a Victory.
- **Where does it stand over time?** How e.g. [Panic](../mechanics/domain-model.md#campaign-standing), money, and the strength of the Agents develop, and how far the Campaigns differ in that.
- **What goes wrong, and why?** Which kinds of [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) are lost, where the [Panic](../mechanics/domain-model.md#campaign-standing) comes from, what the money is spent on, and how ready the [Agency](../mechanics/domain-model.md#agency-and-agents) was when a [Response Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) appeared, i.e. its Ready rating.
- **Is it a defect rather than balance?** The Campaigns that raised an error or show a pattern of a faulty Autopilot AI, e.g. the same Upgrade bought many times in one Turn.

Each Campaign also has a record of its own, from which a single Campaign is studied [Turn](../foundation/engine-contract.md#player-actions-and-turns) by Turn and [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) by Mission.

# Reproducing a finding

The Game designer must be able to see a finding in the game, so a finding quoted from a Lab run names the [Campaign setup seed](../foundation/configuration.md#glossary), and for the fight of a Mission also its [Tactical setup seed](../mechanics/tactical-combat.md#play). A Campaign created from that seed and played by the same Implementation with the same Autopilot AI and Tuning parameters goes exactly as in the Lab run, because [the same Player actions give the same Campaign](../foundation/determinism-and-randomness.md#determinism). The fight of a Mission is watched in that Campaign, or at once on the [Combat simulator V2](../ui/screens/combat-simulator-v2.md#glossary), where the same [Tactical combat](../mechanics/tactical-combat.md#combat-map) is fought again from its Tactical setup seed. The [Quick combat simulator](../ui/screens/quick-combat-simulator.md#glossary) does the same for a [Quick combat](../mechanics/quick-combat.md#glossary).
