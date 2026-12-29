# Autopilot AI Expectations

| Metadata | Value |
| --- | --- |
| Spec ID | AIEXPECT |
| Family | Autopilot AIs |
| Audience | Game designer, AI designer, Implementer |
| Owns | How well the Basic Autopilot AI must play and why, the share of the Enemies' strength that the game promises the player is enough, and how the Game designer judges both. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The [Basic Autopilot AI](basic-autopilot-ai.md) shows what the game asks of a player, so it must win as a sound player would, under the same rules of thumb the game teaches the player, and not by an edge a player cannot see. Three Expectations state this: it wins at least 80% of its Campaigns; it can still win a Campaign in which it wins no more than 70% of the Missions, as a human player can; and it judges a Mission site by the Required rating share the game promises the player.

An Expectations run checks them with many Campaigns, which the [Autopilot simulator](../ui/screens/autopilot-simulator.md#glossary) plays and sums up. An Expectation that is not met shows a defect of the Basic Autopilot AI, or a balance issue of the game, to be fixed; it is never met by changing the share the game promises.

# Glossary

| Term | Definition |
| --- | --- |
| Expectation | One of the three things the Basic Autopilot AI must do, as [Expectations](#expectations) states them. |
| Promised rating share | The [Required rating share](basic-autopilot-ai.md#glossary) the game promises the player: a team whose [Combat rating](../mechanics/combat.md#combat-rating) is at least 120% of the [Combat rating](../mechanics/combat.md#condition-and-strength-in-a-fight) of a [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions)'s Enemies, plus 5 percentage points for each Lost [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) at Mission sites of the same [MissionSiteArchetype](../mechanics/missions.md#missionsitearchetype), is one a player may expect to win. |
| Expectations run | A [Launch](../ui/screens/autopilot-simulator.md#glossary) that plays, with the Basic Autopilot AI and its Game designer values, at least 200 [Campaigns](../foundation/core-concepts.md#campaign-and-session) of the [Game build default preset](../foundation/configuration.md#glossary) on different seeds, each until its [Campaign ending](../mechanics/domain-model.md#campaign-standing) or for 400 [Turns](../foundation/engine-contract.md#player-actions-and-turns). |
| Loss share | Of a [Campaign](../foundation/core-concepts.md#campaign-and-session): the share of its [Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that Expired or whose [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Lost, among those that Expired or whose Mission is Won or Lost, Initiative and [Response Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) alike. |

# Expectations

The Basic Autopilot AI meets every Expectation in the same Expectations runs, so none is bought at the cost of another.

1. **Wins most Campaigns:** At least 80% of the Campaigns of an Expectations run end in Victory.
2. **Wins through losses:** At least one Campaign of an Expectations run that ends in Victory has a Loss share of at least 30%, because a human player who wins 70% of the Missions must still be able to win the Campaign. More than these 70% must never be needed, and fewer may be enough.
3. **Decides by the Promised rating share:** The Basic Autopilot AI meets Expectations 1 and 2 with a Combat margin of 120% and a Loss margin step of 5 percentage points, so that its Required rating share is the Promised rating share. The share decides whether and when a team goes: it deploys a team whenever one reaches that share, waits for no stronger one, and never deploys one below it, because a player who sees it wait for stronger teams cannot learn from it when to go.

Expectation 3 fixes the [Game designer values](basic-autopilot-ai.md#game-designer-values) of the Combat margin and the Loss margin step; every other [Tuning parameter](basic-autopilot-ai.md#glossary) is free to tune toward Expectations 1 and 2. Once a team reaches the Promised rating share, the Basic Autopilot AI may send more Agents than that share asks for, e.g. free Deployable Agents added to a team for a Mission site that cannot be tried again, as a player with Agents to spare would.

# Checking the Expectations

The Game designer judges the Expectations from Expectations runs, which an agent makes only when the Game designer has approved one. The Missions of an Expectations run are fought as [Quick combats](../mechanics/quick-combat.md#glossary), because so many Campaigns with [Tactical combats](../mechanics/tactical-combat.md#combat-map) would take days. A Quick combat only estimates how a Tactical combat ends. So before the Game designer relies on an Expectations run, a few Campaigns with Tactical combats have to confirm it. A failed Expectation is reported with the names of [Autopilot runs](../ui/screens/autopilot-simulator.md#glossary) that show it, so that the Game designer can look into them. Whether the Basic Autopilot AI decides by the Promised rating share shows in the [Ready ratings](../ui/screens/autopilot-simulator.md#glossary) of the Mission sites it deployed to and of those it left.
