# GDRs

| Metadata | Value |
| --- | --- |
| Spec ID | GDRS |
| Family | Content |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The intent that shapes the Game Data Records (GDRs) a Game build supplies for a complete Campaign, how they form the Victory path, what their authors follow, the files they are authored in, and the properties exempt from Compendium coverage. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

A [Campaign](../foundation/core-concepts.md#campaign-and-session) cannot be played without content, e.g. Agents to hire and a [Faction](../mechanics/domain-model.md#factions) to fight. The GDRs are the Game Data Records ([GDRs](../foundation/core-concepts.md#game-build-and-content)) that a [Game build](../foundation/core-concepts.md#game-build-and-content) supplies for a complete Campaign, from its creation to its ending.

The content offers one way to win and three ways to lose. Each of the three Factions, Red Dawn, Exalt, and Black Lotus, has a chain of [Leads](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that takes the [Agency](../mechanics/domain-model.md#agency-and-agents) ever deeper into it and ends by making it [Eliminated](../mechanics/domain-model.md#factions). Once all three are Eliminated, one last Lead wins the Campaign.

Meanwhile, every Faction not yet Eliminated creates [Response Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and each one ignored or lost raises [Panic](../mechanics/domain-model.md#campaign-standing). The Campaign is lost when Panic reaches its limit, when the Agency's money falls below zero, or when an existential Faction operation is not stopped.

# Glossary

| Term | Definition |
| --- | --- |
| Victory path | The chain of [Leads](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and [Initiative Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) by which the [Agency](../mechanics/domain-model.md#agency-and-agents) makes every [Faction](../mechanics/domain-model.md#factions) [Eliminated](../mechanics/domain-model.md#factions) and then completes the Lead that wins the [Campaign](../foundation/core-concepts.md#campaign-and-session) with the GDRs. |

# Scope

The GDRs supply every kind of [GDR](../foundation/core-concepts.md#game-build-and-content) the Game concepts of Domain Model require, and a GDR left out of them is kept as [Cut content](../foundation/game-data-records.md#glossary). They also supply what the user interface reads from game data: the [Background artwork](../ui/visual-design.md#glossary) of its views, the [Special events](../ui/screens/turn-summary.md#glossary), and the music files left out of the [Soundtrack](../ui/music.md#glossary).

A parameter GDR bundles the values that the rules of one specification read, e.g. a hire cost and an upkeep, instead of supplying each value as a GDR of its own. Its [Type](../foundation/core-concepts.md#data-modeling) name ends in "Parameters".

# Victory path

The Campaign is won by working through the Leads of all three Factions and then completing the Lead Peace on Earth. Each Faction has a Victory path of its own, the three are alike, and the Agency can pursue them in any order and at once.

Completing the Lead Criminal organizations discovers the first Lead of every Faction. From there the path of one Faction climbs six tiers. In each tier a locate Lead creates one Initiative Mission site, and a Won [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) there discovers the tier's follow-up Lead, whose completion discovers the locate Lead of the next tier. The number of a tier is the [Initiative operation level](../mechanics/leads-and-progression.md#glossary) of its locate Lead.

Every follow-up Lead questions a captured [Enemy](../mechanics/domain-model.md#combat), as a simplification of the story, whatever became of every such Enemy in the [Combat](../mechanics/domain-model.md#combat), e.g. `interrogate_red_dawn_handler`. From tier 2 on, that Enemy is the officer its tier first brings into play, and any Won Mission against the Faction where such an officer stood discovers the follow-up Lead, so a Won [Response Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can skip the Agency ahead along the path.

Between tiers 1 and 2 stands the profile Lead of the Faction: the follow-up Lead of tier 1 discovers it, and its completion discovers the locate Lead of tier 2. The follow-up Lead of tier 6 discovers the Terminate Lead of the Faction, whose completion makes the Faction Eliminated. Once all three Terminate Leads are completed, Peace on Earth is discovered, and its completion wins the Campaign.

![Victory path of one Faction of the GDRs, e.g. Red Dawn: Criminal organizations discovers Locate Red Dawn member; in each of six tiers a locate Lead creates an Initiative Mission site and a Won Mission there discovers a follow-up Lead, with the Red Dawn profile Lead between tiers 1 and 2; after tier 6, Terminate Red Dawn makes the Faction Eliminated, and once all three Factions are Eliminated, Peace on Earth wins the Campaign; throughout the Campaign, the Faction's operations create Response Mission sites whose expiration or loss raises Panic until the Campaign is lost, and an existential operation not stopped loses it outright](../../../images/diagrams/victory-path.svg)

# GDR catalog

The specification that owns a Type says what each of its properties means, and the GDR files hold the values. What neither shows is the intent that shapes a group of GDRs, e.g. why the Enemies form a ladder.

## Agents GDRs

Most [Agent](../mechanics/domain-model.md#agency-and-agents) names are men's.

The NameLists are the agent name lists of [The X-Com Files](https://github.com/SolariusScorch/XComFiles), a mod for OpenXcom by Solarius Scorch and its contributors, in its `AgentName` directory at commit `e43a98a7c235a8bd49bb2392e7dff144d332cde7`, used under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), the [Game license](../../implementation/mandatory/implementation-license.md#glossary). Each NameList is one `.nam` file, its `name` the file's name with a space between its words, e.g. "New Zealander" for `NewZealander.nam`, and its `weight` the file's `globalWeight`, so that nationalities keep the shares the mod gives them. Each list keeps the order of its names and every repeated entry, e.g. each "Nguyen" of the Vietnamese male first names, which make the most common family name as common as the mod meant. The Chinese and Vietnamese first names are family names and their last names given names, as in the mod, so those Agent names read family name first. The NameLists differ from the source in these ways only:

- **Format:** each file is one YAML document of `name_lists.yaml`, whose comment at the top credits the source.
- **Look:** the files' `lookWeights`, which choose an OpenXcom soldier's appearance, are left out.
- **Blank names:** a last name that is only spaces, e.g. one of those that give an Indonesian one name only, is the empty last name, and a space that ends a name is dropped, e.g. in the Tajik and Uzbek "Aliddin".
- **Too long:** a few female first names of `Spanish.nam`, e.g. "María de los Ángeles", are left out, because some last name of that list makes an [Agent name that is too long](../mechanics/agents-spec.md#namelist) with each.

## Economy and Upgrades GDRs

No [Upgrade](../mechanics/domain-model.md#agency-and-agents) of the GDRs is a [Max health Upgrade](../mechanics/economy-and-upgrades.md#glossary): Agents grow sturdier through armor, which costs them no [effective skill](../mechanics/agents-spec.md#combatant-attributes) when hit, rather than through more health.

## Equipment GDRs

The Agency's gear climbs the same ladder as its opponents: each [Item](../mechanics/equipment.md#glossary) is the Weapon or Armor of one rank of Enemy, and the interrogation of that rank's officer, of any Faction, [unlocks](../mechanics/equipment.md#unlocked-items) buying it, so better Armor is only ever bought, since it is never taken as spoils. The two pistols and their [Ammo](../mechanics/combat.md#ammo) are [Unlocked](../mechanics/equipment.md#glossary) from the start, and the Agency issues the combat pistol and the standard uniform to every [Agent](../mechanics/domain-model.md#agency-and-agents) of its initial roster, while an Agent it hires comes with only the knife, its [Fallback Weapon](../mechanics/combat.md#ammo), and the standard uniform, to be armed from [Storage](../mechanics/equipment.md#glossary).

## Leads and Progression GDRs

Every Lead but one lies on the Victory path. The exception is discovered from campaign creation and concerns no Faction, and its completion unlocks [Contracting](../mechanics/agents-spec.md#assignments).

The Agency can win a [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) from a locate Lead any number of times, because these Leads have `investigate_again` `always`. The exception is the locate Lead of the last tier: a Faction's headquarters is won only once. Every Lead that creates no Mission site is completed once.

## Missions GDRs

The three Factions share every MissionSiteArchetype, and each supplies only its own Leads, so no MissionSiteArchetype's `name` names a Faction, e.g. Raid safehouse.

Only a Terminate Lead makes a Faction Eliminated: no `on_win` of a MissionSiteArchetype holds an `eliminate_faction` [Effect](../foundation/effect-lists.md#glossary).

One ScheduledMissionSite opens every Campaign with a Foil recruitment push of Red Dawn, so that the Player meets a [Response Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) early and on a known [Turn](../foundation/engine-contract.md#player-actions-and-turns), before Red Dawn's first [Faction operation occurrence](../mechanics/domain-model.md#factions) can come.

## Combat GDRs

The EnemyArchetypes form a ladder, and each tier of the Victory path brings its next rungs into play. Among the rank and file, a soldier roughly matches a newly hired [Agent](../mechanics/domain-model.md#agency-and-agents), the initiate and the operative are weaker, and an elite is about twice as skilled as a soldier. Each has an officer: the handler leads initiates and operatives, the lieutenant leads soldiers, and the commander leads elites. Above them stand the high commander and the cult leader, who leads a Faction and is met only at its headquarters.

## Attributes GDRs

Each [Combatant archetype](../mechanics/attributes.md#glossary) of the Agents' side is one way to be good at a fight, bought with a weakness, e.g. the Explosive runner is the fastest and the first out of breath. Three of them instead differ in experience alone: the Recruit, the Regular, and the Veteran, whose minds harden far more than their bodies do.

Those of the [Enemies' side](../mechanics/combat.md#combatant-condition-in-a-combat) climb a ladder of ranks, and what rises most on it is the mind: a believer with a pistol runs when the fight goes badly, and a Cult leader never does. Beside the ladder stand four specialists, each a question that a team of Agents has to answer: the Gunner holds ground, the Watcher sees and hits from afar, the Enforcer must not come near, and the Zealot comes on through any fire.

The Regular and the Soldier have the same Attributes and carry the same, so that two such sides are even and every other Combatant archetype is measured against them. Each carries what its Attributes are good for, e.g. the Grenadier several [Explosives](../mechanics/tactical-combat.md#blasts) and the Heavy infantry a machine gun.

## Factions GDRs

The three Factions differ only in when they wake. Red Dawn skips the first [Faction activity level](../mechanics/factions.md#glossary), at which a Faction carries out no operations, so it threatens the Agency from the first [Turn](../foundation/engine-contract.md#player-actions-and-turns), while Exalt and Black Lotus stay at that level for a while.

Each [Faction operation level](../mechanics/factions.md#glossary), the existential one included, is served by three MissionSiteArchetypes of kind response.

## Compendium GDRs

Every AgentArchetype, EnemyArchetype, Weapon, Armor, AmmoType, Upgrade, FactionArchetype, Lead, and MissionSiteArchetype of the GDRs has a [Subject article](../mechanics/compendium.md#glossary). Each mechanic the Player meets has one Mechanics article, with the formulas of that mechanic.

An article has `visible_when` only where it would otherwise come before its subject: the article of a Faction waits until its profile Lead is completed, and the Contracting article until the Lead that unlocks Contracting is.

The identifier of a [Guide article](../mechanics/compendium.md#glossary) starts with `guide_`, that of a Mechanics article with `mechanics_`, and that of a Subject article is the identifier of its subject followed by `_article`, so that no article's identifier equals that of another GDR. The identifiers carry no meaning beyond that.

Every value of a GDR that an article states is a [Placeholder](../mechanics/compendium.md#glossary). Only a number that is part of a rule itself is written out, e.g. a constant of a formula.

# GDR files

The GDRs are authored in YAML files under the `content/` directory at the repository root. The [GDR file layout](../foundation/game-data-records.md#gdr-file-layout) gives each Type owner one directory and names each file after the Type whose GDRs it holds. The file of a GDR is the only place its values are recorded, and the [Cut content](../foundation/game-data-records.md#cut-content) under `content/cut/` is not part of the GDRs.

| Directory | Type owner | Files |
| --- | --- | --- |
| `content/configuration/` | [Configuration](../foundation/configuration.md) | `campaign_configurations.yaml`, `configuration_parameters.yaml` |
| `content/agents/` | [Agents](../mechanics/agents-spec.md) | `agent_archetypes.yaml`, `agent_parameters.yaml`, `name_lists.yaml` |
| `content/economy-and-upgrades/` | [Economy and Upgrades](../mechanics/economy-and-upgrades.md) | `agency_archetypes.yaml`, `economy_parameters.yaml`, `upgrades.yaml` |
| `content/leads-and-progression/` | [Leads and Progression](../mechanics/leads-and-progression.md) | `leads.yaml` |
| `content/investigations/` | [Investigations](../mechanics/investigations.md) | `investigation_archetypes.yaml`, `investigation_parameters.yaml` |
| `content/missions/` | [Missions](../mechanics/missions.md) | `mission_site_archetypes.yaml`, `mission_archetypes.yaml`, `scheduled_mission_sites.yaml` |
| `content/combat/` | [Combat](../mechanics/combat.md) | `enemy_archetypes.yaml`, `weapons.yaml`, `armors.yaml`, `ammo_types.yaml`, `combat_parameters.yaml` |
| `content/attributes/` | [Attributes](../mechanics/attributes.md) | `combatant_archetypes.yaml`, `tactical_combat_teams.yaml` |
| `content/tactical-combat/` | [Tactical Combat](../mechanics/tactical-combat.md) | `tactical_combat_parameters.yaml`, `weapon_handlings.yaml`, `explosives.yaml`, `piece_materials.yaml`, the directory `piece_kinds/`, with one file for each PieceKind, and the directory `combat_maps/`, with one file for each CombatMap |
| `content/tactical-detection/` | [Tactical Detection](../mechanics/tactical-detection.md) | `tactical_detection_parameters.yaml` |
| `content/tactical-strain/` | [Tactical Strain](../mechanics/tactical-strain.md) | `tactical_strain_parameters.yaml` |
| `content/tactical-ai/` | [Tactical AI](../mechanics/tactical-ai.md) | `tactical_ai_parameters.yaml` |
| `content/equipment/` | [Equipment](../mechanics/equipment.md) | `equipment_parameters.yaml` |
| `content/agent-recovery/` | [Agent Recovery](../mechanics/agent-recovery.md) | `recovery_parameters.yaml` |
| `content/factions/` | [Factions](../mechanics/factions.md) | `faction_archetypes.yaml`, `faction_activity_levels.yaml`, `faction_operation_levels.yaml` |
| `content/panic-and-endings/` | [Panic and Endings](../mechanics/panic-and-endings.md) | `ending_parameters.yaml` |
| `content/compendium/` | [Compendium](../mechanics/compendium.md) | The directory `compendium_articles/`, with one file for each Compendium article |
| `content/visual-design/` | [Visual Design](../ui/visual-design.md) | `background_artworks.yaml` |
| `content/gui/` | [Graphical User Interface](../ui/gui.md) | `ranks.yaml` |
| `content/turn-summary/` | [Turn Summary](../ui/screens/turn-summary.md) | `special_events.yaml` |
| `content/tutorials/` | [Tutorials](../ui/tutorials.md) | `tutorial_bubbles.yaml` |
| `content/map-generator/` | [Map Generation](../mechanics/map-generation.md) | The directory `biomes/`, with one file for each [Biome](../mechanics/map-generation.md#glossary) |

# Compendium coverage

Every property of a parameter GDR is either [explained by a Compendium article](../mechanics/compendium.md#coverage-of-parameter-gdrs) or exempt from that. The following properties are exempt, because none of them is part of a mechanic the Player plays with, and a Placeholder must not name an exempt property.

| GDR | Property | Why it is exempt |
| --- | --- | --- |
| `configuration_parameters` | `default_preset` | It names the preset that campaign creation starts from, which the Player sees while creating a Campaign. |
| `agent_parameters` | `female_name_percent` | It shapes only the [Agent names](../mechanics/agents-spec.md#agent-names), which no rule reads. |
| `equipment` | `starting_ammo` | It is a mapping, which no Placeholder can show, and the Player sees the rounds it gives in [Storage](../mechanics/equipment.md#glossary) from the first Turn. |
| `tactical_combat_parameters` | `cautious_step` | No Campaign has a [Tactical combat](../mechanics/tactical-combat.md#combat-map), which is fought only in a tool of the Game designer. |
| `tactical_combat_parameters` | `standard_step` | As for `cautious_step`. |
| `tactical_combat_parameters` | `sprint_step` | As for `cautious_step`. |
| `tactical_combat_parameters` | `door_opening_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `rotation_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `kneel_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `stand_up_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `lean_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `hip_shot` | As for `cautious_step`. |
| `tactical_combat_parameters` | `snap_shot` | As for `cautious_step`. |
| `tactical_combat_parameters` | `aimed_shot` | As for `cautious_step`. |
| `tactical_combat_parameters` | `scoped_shot` | As for `cautious_step`. |
| `tactical_combat_parameters` | `burst` | As for `cautious_step`. |
| `tactical_combat_parameters` | `full_auto` | As for `cautious_step`. |
| `tactical_combat_parameters` | `burst_interval` | As for `cautious_step`. |
| `tactical_combat_parameters` | `scoped_sight_angle` | As for `cautious_step`. |
| `tactical_combat_parameters` | `sight_range` | As for `cautious_step`. |
| `tactical_combat_parameters` | `reference_attribute` | As for `cautious_step`. |
| `tactical_combat_parameters` | `attribute_exponent` | As for `cautious_step`. |
| `tactical_combat_parameters` | `incapacitated_health_share` | As for `cautious_step`. |
| `tactical_combat_parameters` | `kneeling_aim_factor` | As for `cautious_step`. |
| `tactical_combat_parameters` | `kneeling_kick_factor` | As for `cautious_step`. |
| `tactical_combat_parameters` | `unseen_attacker_spread` | As for `cautious_step`. |
| `tactical_combat_parameters` | `unspotted_spread` | As for `cautious_step`. |
| `tactical_combat_parameters` | `unsteadiness_half_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `blow_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `blow_damage` | As for `cautious_step`. |
| `tactical_combat_parameters` | `strike_chance` | As for `cautious_step`. |
| `tactical_combat_parameters` | `least_strike_chance` | As for `cautious_step`. |
| `tactical_combat_parameters` | `greatest_strike_chance` | As for `cautious_step`. |
| `tactical_combat_parameters` | `throw_scatter` | As for `cautious_step`. |
| `tactical_combat_parameters` | `burn_interval` | As for `cautious_step`. |
| `tactical_combat_parameters` | `burn_damage` | As for `cautious_step`. |
| `tactical_combat_parameters` | `door_burn_time` | As for `cautious_step`. |
| `tactical_combat_parameters` | `time_limit` | As for `cautious_step`. |
| `tactical_ai_parameters` | `reaction_delay` | As for `cautious_step`. |
| `tactical_ai_parameters` | `unseen_reaction_delay` | As for `cautious_step`. |
| `tactical_ai_parameters` | `rethink_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `decision_interval` | As for `cautious_step`. |
| `tactical_ai_parameters` | `reach_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `most_candidate_tiles` | As for `cautious_step`. |
| `tactical_ai_parameters` | `fire_team_size` | As for `cautious_step`. |
| `tactical_ai_parameters` | `team_radius` | As for `cautious_step`. |
| `tactical_ai_parameters` | `shelter_field_of_fire` | As for `cautious_step`. |
| `tactical_ai_parameters` | `approach_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `field_of_fire_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `foresight_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `foresight_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bound_detour` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bound_harm_share` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bound_patience` | As for `cautious_step`. |
| `tactical_ai_parameters` | `firing_position_offence` | As for `cautious_step`. |
| `tactical_ai_parameters` | `flank_angle` | As for `cautious_step`. |
| `tactical_ai_parameters` | `flank_reach` | As for `cautious_step`. |
| `tactical_ai_parameters` | `stalled_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `stalled_offence` | As for `cautious_step`. |
| `tactical_ai_parameters` | `flank_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `flank_halt_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `flank_look_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `least_explosive_tokens` | As for `cautious_step`. |
| `tactical_ai_parameters` | `combatants_per_explosive_token` | As for `cautious_step`. |
| `tactical_ai_parameters` | `explosive_token_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `cover_value` | As for `cautious_step`. |
| `tactical_ai_parameters` | `hold_radius` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bounding_overwatch_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bound_reach` | As for `cautious_step`. |
| `tactical_ai_parameters` | `bound_pause` | As for `cautious_step`. |
| `tactical_ai_parameters` | `commitment_margin` | As for `cautious_step`. |
| `tactical_ai_parameters` | `fall_back_health_fraction` | As for `cautious_step`. |
| `tactical_ai_parameters` | `caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `wounded_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `advance_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `hold_position_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `fall_back_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `travel_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `route_exposure_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `pull_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `seen_step_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `spacing_penalty` | As for `cautious_step`. |
| `tactical_ai_parameters` | `spacing_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `shelter_bonus` | As for `cautious_step`. |
| `tactical_ai_parameters` | `shelter_reach` | As for `cautious_step`. |
| `tactical_ai_parameters` | `focus_bonus` | As for `cautious_step`. |
| `tactical_ai_parameters` | `friendly_fire_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `cautious_reach` | As for `cautious_step`. |
| `tactical_ai_parameters` | `body_offence_share` | As for `cautious_step`. |
| `tactical_ai_parameters` | `expected_burns` | As for `cautious_step`. |
| `tactical_ai_parameters` | `suppressed_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `ducking_threat` | As for `cautious_step`. |
| `tactical_ai_parameters` | `unspotted_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `suppression_value` | As for `cautious_step`. |
| `tactical_ai_parameters` | `stun_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_team_size` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_team_distance` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_spacing` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_opponents` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_places` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_bold_caution` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_patience` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_margin` | As for `cautious_step`. |
| `tactical_ai_parameters` | `plan_wait_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `watched_ground_weight` | As for `cautious_step`. |
| `tactical_ai_parameters` | `search_reach` | As for `cautious_step`. |
| `tactical_ai_parameters` | `search_listen_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `lost_contact_time` | As for `cautious_step`. |
| `tactical_ai_parameters` | `blind_fire_time` | As for `cautious_step`. |
| `tactical_detection_parameters` | `certain_distance` | As for `cautious_step`. |
| `tactical_detection_parameters` | `distance_fade` | As for `cautious_step`. |
| `tactical_detection_parameters` | `certain_angle` | As for `cautious_step`. |
| `tactical_detection_parameters` | `angle_fade` | As for `cautious_step`. |
| `tactical_detection_parameters` | `cautious_detection` | As for `cautious_step`. |
| `tactical_detection_parameters` | `standard_detection` | As for `cautious_step`. |
| `tactical_detection_parameters` | `sprint_detection` | As for `cautious_step`. |
| `tactical_detection_parameters` | `close_distance` | As for `cautious_step`. |
| `tactical_detection_parameters` | `far_distance` | As for `cautious_step`. |
| `tactical_detection_parameters` | `close_distance_per_perception` | As for `cautious_step`. |
| `tactical_detection_parameters` | `far_distance_per_perception` | As for `cautious_step`. |
| `tactical_detection_parameters` | `fire_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `sprint_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `standard_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `cautious_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `door_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `blow_noise` | As for `cautious_step`. |
| `tactical_detection_parameters` | `contact_time` | As for `cautious_step`. |
| `tactical_strain_parameters` | `carrying_capacity` | As for `cautious_step`. |
| `tactical_strain_parameters` | `armor_weight` | As for `cautious_step`. |
| `tactical_strain_parameters` | `energy_capacity` | As for `cautious_step`. |
| `tactical_strain_parameters` | `energy_recovery` | As for `cautious_step`. |
| `tactical_strain_parameters` | `cautious_energy` | As for `cautious_step`. |
| `tactical_strain_parameters` | `standard_energy` | As for `cautious_step`. |
| `tactical_strain_parameters` | `sprint_energy` | As for `cautious_step`. |
| `tactical_strain_parameters` | `throw_energy` | As for `cautious_step`. |
| `tactical_strain_parameters` | `blow_energy` | As for `cautious_step`. |
| `tactical_strain_parameters` | `winded_share` | As for `cautious_step`. |
| `tactical_strain_parameters` | `exertion_exhaustion` | As for `cautious_step`. |
| `tactical_strain_parameters` | `fight_exhaustion` | As for `cautious_step`. |
| `tactical_strain_parameters` | `exhaustion_free` | As for `cautious_step`. |
| `tactical_strain_parameters` | `recovery_loss` | As for `cautious_step`. |
| `tactical_strain_parameters` | `morale_loss` | As for `cautious_step`. |
| `tactical_strain_parameters` | `collapse_exhaustion` | As for `cautious_step`. |
| `tactical_strain_parameters` | `shot_suppression` | As for `cautious_step`. |
| `tactical_strain_parameters` | `suppression_radius` | As for `cautious_step`. |
| `tactical_strain_parameters` | `blast_suppression` | As for `cautious_step`. |
| `tactical_strain_parameters` | `blast_reach` | As for `cautious_step`. |
| `tactical_strain_parameters` | `suppression_fade` | As for `cautious_step`. |
| `tactical_strain_parameters` | `previous_shot_suppression` | As for `cautious_step`. |
| `tactical_strain_parameters` | `previous_suppression_fade` | As for `cautious_step`. |
| `tactical_strain_parameters` | `suppression_spread` | As for `cautious_step`. |
| `tactical_strain_parameters` | `suppression_slowdown` | As for `cautious_step`. |
| `tactical_strain_parameters` | `ducking_start` | As for `cautious_step`. |
| `tactical_strain_parameters` | `ducking_end` | As for `cautious_step`. |
| `tactical_strain_parameters` | `fall_morale` | As for `cautious_step`. |
| `tactical_strain_parameters` | `fall_morale_most` | As for `cautious_step`. |
| `tactical_strain_parameters` | `win_morale` | As for `cautious_step`. |
| `tactical_strain_parameters` | `win_morale_most` | As for `cautious_step`. |
| `tactical_strain_parameters` | `wound_morale` | As for `cautious_step`. |
| `tactical_strain_parameters` | `nerve_morale` | As for `cautious_step`. |
| `tactical_strain_parameters` | `unnerved_time` | As for `cautious_step`. |
| `tactical_strain_parameters` | `rally_morale` | As for `cautious_step`. |
| `tactical_strain_parameters` | `freezing_weight` | As for `cautious_step`. |
| `tactical_strain_parameters` | `fleeing_weight` | As for `cautious_step`. |
| `tactical_strain_parameters` | `firing_wildly_weight` | As for `cautious_step`. |
| `tactical_strain_parameters` | `blow_stun` | As for `cautious_step`. |
| `tactical_strain_parameters` | `stun_fade` | As for `cautious_step`. |
| `tactical_strain_parameters` | `waking_share` | As for `cautious_step`. |

So whoever adds a property to a parameter GDR also has an article explain it or exempts it here; `npm run compendium:check` reads the exemptions from this table.

# TODOs

- TODO (later): Faction suppression after a Won Mission. Affects [Faction activity](../mechanics/factions.md#faction-activity) in Factions.
- TODO (later): Partial success of a Lost Mission. Affects [Consequences](../mechanics/missions.md#consequences) in Missions.
- TODO (later): A Lead Deep state. Affects [Leads and Progression GDRs](#leads-and-progression-gdrs).
