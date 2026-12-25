# Domain Model

| Metadata | Value |
| --- | --- |
| Spec ID | DOM |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | The concepts of the game, how many of each there are, how they relate, and which Effect kinds and Condition kinds game data can use. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The game is a [Campaign](../foundation/core-concepts.md#campaign-and-session) in which the player runs one Agency against the Factions that oppose it. Everything the Agency does, its Agents do: each Agent is an operative who does one thing at a time, so sending them to one task always means taking them from another.

The concepts are arranged around where the Agency's work comes from and where it leads. The Agency finds work by investigating Leads, and the Factions create work through their operations. Either can lead to a Mission site, a place where Enemies are present for a limited time. Deploying a team of Agents to a Mission site creates a Mission, in which they fight those Enemies.

Every concept is modeled with the vocabulary of [Campaign State](../foundation/campaign-state.md). Domain Model says how the concepts connect, which every concept must agree on; how each one behaves is refined separately, e.g. by [Agents](agents-spec.md), so that one concept can change without touching the others.

# Glossary

## Agency and Agents

The player-controlled organization, its Agents, what each Agent is doing, and what each has taken part in. [Economy and Upgrades](economy-and-upgrades.md) states what each Upgrade does and how the Agent cap is set.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Agency | The organization the player controls in a [Campaign](../foundation/core-concepts.md#campaign-and-session). It holds the money, funding, upgrades, and the Weapons, Armors, and rounds it [keeps in store](equipment.md#storage), and employs the Agents. |  |
| Agent | An operative employed by the Agency, whom the player assigns to Investigations and Missions. |  |
| Assignment | What an Agent is currently assigned to do, e.g. take part in a particular Investigation or Mission. | Current assignment. Assignable, of an Agent, because it names no Assignment: an Agent instead e.g. [can take orders](agents-spec.md#agents-who-can-take-orders), is [Fit to start work](agents-spec.md#glossary), or is a [Deployable Agent](missions.md#glossary). |
| Agent status | Where an Agent stands with respect to their Assignment and their employment, e.g. still travelling to their Assignment or no longer serving. [Agents](agents-spec.md) states the other Agent statuses. | Task phase; Agent lifecycle state |
| At assignment | The Agent status of an Agent carrying out their Assignment. |  |
| In transit | The Agent status of an Agent still travelling to their Assignment. |  |
| Participation history | The permanent record of which Agents took part in which past Investigations and Missions. | Participation; agent history; past participation |
| Upgrade | A permanent improvement the Agency buys with money, any number of times. |  |
| Agent cap | The most Agents the Agency can employ when it hires another one. |  |
| Transport cap | The most Agents the Agency can send to Missions at the same time. |  |

## Leads, Investigations, Mission sites, and Missions

The work the Agency discovers and undertakes. [Investigations](investigations.md) states how Investigation progress grows, and [Leads and Progression](leads-and-progression.md) states when a Lead is discovered and when it is available.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Lead | A line of inquiry the Agency can investigate. Investigating it can open further Leads and Mission sites. | Opportunity. Ordinary uses, e.g. opportunity cost, remain valid. |
| Investigation | One effort by a team of Agents to investigate one Lead, from its start until it concludes. | Attempt. Attempts to execute commands or undertake Missions remain distinct. |
| Mission site | A place where Enemies of one Faction are present for a limited time, and to which the Agency can deploy one team of Agents. | Open Mission; available Mission; pending Mission, for which say Active Mission site; Mission template, for which say MissionSiteArchetype; expiry, for which say expiration; expiry, for which say expiration |
| Initiative Mission site | A Mission site the Agency found by completing an Investigation of a Lead. | Offensive mission |
| Response Mission site | A Mission site created by a Faction operation occurrence, or by game data at a fixed turn number, where the Agency can stop a Faction's operation. | Defensive mission |
| Mission | One deployment of a team of Agents to one Mission site, together with its outcome. | Mission deployment; deployment, as a thing; Mission definition, for which say MissionArchetype. Deployment as the ordinary act of deploying remains valid. |
| Initiative Mission | A Mission at an Initiative Mission site. |  |
| Response Mission | A Mission at a Response Mission site. |  |
| Consequences | What a Mission site and its Mission change in the Campaign once they reach a final state, e.g. the money a Won Mission brings or the Panic an ignored Response Mission site raises. | Rewards and penalties |
| Current team | The Agents currently assigned to a given Investigation or Mission. |  |
| Investigation progress | The work a team has done on an Investigation so far, counted in progress points. |  |
| Progress point | The unit in which Investigation progress, and the work a Lead takes to investigate, are counted. |  |
| Lead availability | Whether a Lead may be investigated now, as far as its discovery, its own earlier results, and its Faction allow. |  |

## Combat

A Combat, its participants, and its [retained](../foundation/world-history.md#glossary) results.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Combat | One armed clash between the Agents deployed to a Mission site and the Enemies there, fought in full within one [Advance turn](../foundation/engine-contract.md#player-actions-and-turns), or the same clash fought for a developer tool on Agents and Enemies it supplies. | Battle; skirmish; fight, as a noun. Ordinary verbs, e.g. "Agents fight Enemies", remain valid. |
| Combatant | An Agent or an Enemy as a participant in a Combat, or one of those who fight a [Tactical combat](tactical-combat.md). |  |
| Combatant Role Type | What an Agent or an Enemy must have in order to be a Combatant, and what they gain while a Combat lasts. |  |
| Enemy | An opponent present at one Mission site, whom the Agency's Agents fight in a Combat. |  |
| Combat report | The record of how a Combat went, kept as part of the [Turn report](../foundation/campaign-state.md#glossary) of the Advance turn that fought it and used to determine its Mission's Consequences. | Battle result |

## Factions

The opposing organizations and their operations. [Factions](factions.md) states when a Faction becomes Eliminated.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Faction | An organization that opposes the Agency and carries out operations in the world. |  |
| Faction operation occurrence | One operation carried out by a Faction, which creates one Response Mission site. |  |
| Eliminated | Permanently put out of action, e.g. by the completion of a Lead: an Eliminated Faction no longer escalates or carries out operations, and it stays Eliminated for the rest of the [Campaign](../foundation/core-concepts.md#campaign-and-session). | Defeated; defeat, naming the end of a Faction. Defeat remains the Campaign ending under [Panic and Endings](panic-and-endings.md). |

## Campaign standing

How the Campaign as a whole stands, which no single concept owns. [Panic and Endings](panic-and-endings.md) states how each changes.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Panic | How alarmed the public is, from 0% to 100%; the Campaign is lost when it gets high enough. |  |
| Campaign ending | How a Campaign finished: Victory or Defeat. A Campaign without one is still being played. |  |

## Turn advancement steps

The stages of Advance turn. [Turn Advancement](turn-advancement.md) states every step and their order.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Turn advancement step | One stage of Advance turn, in which the rules of one subject are applied, e.g. paying upkeep. Advance turn applies every step once, in order. |  |
| Step-start value | A value as it is when a Turn advancement step begins: after every earlier step of the same Advance turn, and before any rule of that step. |  |

# Game concepts

Some concepts come into being and change during a Campaign, some are game data that every Campaign shares, and some are only facts about another concept. Each has the following modeling role and multiplicity.

| Concept | Modeling role | Multiplicity within one Campaign | Detailed in |
| --- | --- | --- | --- |
| Agency | [Campaign instance](../foundation/core-concepts.md#campaign-instances) [Type](../foundation/core-concepts.md#data-modeling) | [Exactly one](#agency-per-campaign) | [Economy and Upgrades](economy-and-upgrades.md) |
| Agent | Campaign instance Type | Any number; the roster is [limited](economy-and-upgrades.md#agency-caps) | [Agents](agents-spec.md) |
| Investigation | Campaign instance Type | Any number; [at most one Active Investigation per Lead](investigations.md#one-active-investigation-per-lead) | [Investigations](investigations.md) |
| Mission site | Campaign instance Type | Any number; [none](#initial-campaign-state) in the initial [Campaign state](../foundation/core-concepts.md#campaign-and-session); [exactly one Response Mission site](#how-concepts-relate) per Faction operation occurrence, and one for each that game data creates at a fixed turn number | [Missions](missions.md) |
| Mission | Campaign instance Type | Any number; [at most one](#how-concepts-relate) per Mission site | [Missions](missions.md) |
| Enemy | Campaign instance Type | Any number, each [belonging to exactly one](#how-concepts-relate) Mission site | [Combat](combat.md) |
| Faction | Campaign instance Type | [Exactly one](#initial-campaign-state) per FactionArchetype supplied by the [Game build](../foundation/core-concepts.md#game-build-and-content) | [Factions](factions.md) |
| Combatant Role Type | [Role Type](../foundation/campaign-instances.md#glossary) adopted by Agent and Enemy; not a Campaign instance Type | No Campaign instances | [Combatant Role Type](agents-spec.md#combatant-role-type) in Agents |
| Lead | GDR serving the Referenced [GDR](../foundation/core-concepts.md#game-build-and-content) and Key for campaign facts [purposes](../foundation/game-data-records.md#purposes-of-gdrs) | Not a Campaign instance | [Leads and Progression](leads-and-progression.md) |
| Combat report | Part of the Turn report of the Advance turn in which its Combat was fought; not a Campaign instance and not part of any Mission | Exactly one per fought Combat, so at most one per Mission | [Combat report](combat.md#combat-report) in Combat |
| Faction operation occurrence | Values in the [Constants](../foundation/core-concepts.md#campaign-instances) of the Response Mission site it creates, whose [Instance ID](../foundation/campaign-instances.md#glossary) identifies it; not a Campaign instance | Exactly one per Response Mission site that game data did not create at a fixed turn number | [Faction operation occurrence generation](factions.md#faction-operation-occurrence-generation) in Factions |
| Weapon GDRs | GDRs | Not Campaign instances | [Weapon](combat.md#weapon) in Combat |
| Armor GDRs | GDRs | Not Campaign instances | [Armor](combat.md#armor) in Combat |
| AmmoType GDRs | GDRs | Not Campaign instances | [AmmoType](combat.md#ammotype) in Combat |
| DetachedCombatTeam GDRs | GDRs serving the Display content purpose | Not Campaign instances | [DetachedCombatTeam](combat.md#detachedcombatteam) in Combat |
| CombatantArchetype GDRs | GDRs serving the Calculation parameter purpose | Not Campaign instances | [CombatantArchetype](attributes.md#combatantarchetype) in Attributes |
| TacticalCombatTeam GDRs | GDRs serving the Display content purpose | Not Campaign instances | [TacticalCombatTeam](attributes.md#tacticalcombatteam) in Attributes |
| PieceKind GDRs | GDRs serving the Display content purpose | Not Campaign instances | [PieceKind](tactical-combat.md#piecekind) in Tactical Combat |
| PieceMaterial GDRs | GDRs serving the Display content purpose | Not Campaign instances | [PieceMaterial](tactical-combat.md#piecematerial) in Tactical Combat |
| CombatMap GDRs | GDRs serving the Display content purpose | Not Campaign instances | [CombatMap](tactical-combat.md#combatmap) in Tactical Combat |
| WeaponHandling GDRs | GDRs serving the Calculation parameter purpose | Not Campaign instances | [WeaponHandling](tactical-combat.md#weaponhandling) in Tactical Combat |
| Explosive GDRs | GDRs serving the Calculation parameter purpose | Not Campaign instances | [Explosive](tactical-combat.md#explosive) in Tactical Combat |
| Upgrade GDRs | GDRs | Not Campaign instances | [Upgrades](economy-and-upgrades.md#upgrades) in Economy and Upgrades |
| CompendiumArticle GDRs | GDRs serving the Display content purpose | Not Campaign instances | [CompendiumArticle](compendium.md#compendiumarticle) in Compendium |
| Archetypes of the seven Campaign instance Types | GDRs serving the [Archetype](../foundation/core-concepts.md#campaign-instances) purpose | Not Campaign instances; sharing an Archetype does not limit how many Campaign instances exist | The specification that details each Campaign instance Type |

A repeated Investigation of one Lead, or a second Mission site with the same Archetype, is a distinct Campaign instance, and so are a Mission and its Mission site. A concept can include facts hidden from the player.

```mermaid
flowchart TD
    CampaignState["Campaign state"] -->|contains one| Agency["Agency"]
    Agency -->|employs| Agents["Agents"]
    CampaignState -->|contains| Factions["Factions"]
    CampaignState -->|contains| Investigations["Investigations"]
    CampaignState -->|contains| MissionSites["Mission sites"]
    CampaignState -->|contains| Missions["Missions"]
    Investigations -->|each investigates| Lead["One Lead GDR"]
    Agents -->|each has| Assignment["Assignment and Agent status"]
    Assignment -->|can reference| Investigations
    Assignment -->|when Deployed, references| Missions
    Agents -->|each has| Participation["Participation history"]
    Participation -->|records past| Investigations
    Participation -->|records past| Missions
    MissionSites -->|each owns| Enemies["Enemies"]
    MissionSites -->|each retains| Origin["Investigation origin, Faction operation occurrence origin, or origin in game data"]
    Missions -->|each takes place at one| MissionSites
    Missions -->|each holds| Team["Current team"]
    CampaignState -->|Turn report holds one per Combat fought in the latest Advance turn| Result["Combat reports"]
    Result -->|each names its| Missions
```

Arrows show the labelled relationships, not inheritance.

## How concepts relate

Campaign instances reference each other as follows. Every row holds in every [World state](../foundation/engine-contract.md#player-actions-and-turns).

| From | To | How many | Reference |
| --- | --- | --- | --- |
| Agent | The Agency | Exactly one | Immutable reference |
| Agent, through their Assignment | An Investigation, or a Mission | At most one | Mutable reference |
| Investigation | The Lead GDR it investigates | Exactly one | Immutable reference |
| Mission site | The Faction it targets | Exactly one | Immutable reference |
| Initiative Mission site | Its origin: the Investigation whose completion created it | Exactly one | Immutable reference |
| Response Mission site | Its origin: the Faction operation occurrence that created it, which identifies the initiating Faction, or, for one that game data creates at a fixed turn number, the GDR that creates it | Exactly one; each Faction operation occurrence creates exactly one Response Mission site | Immutable reference |
| Mission | The Mission site at which it takes place | Exactly one; a Mission site has at most one Mission | Immutable reference |
| Enemy | The Mission site at which they are present | Exactly one | Immutable reference |

A Mission site is either an Initiative Mission site or a Response Mission site, so every Mission site has exactly one origin. An Initiative Mission site identifies, through its origin Investigation, the Lead that created it. A Faction operation occurrence that spans several Mission sites, or that has no Response Mission site, is out of scope.

# Effect kinds

Game data changes a Campaign through [Effect lists](../foundation/effect-lists.md#glossary), so that a new reward or penalty needs no new rule. Each [Effect](../foundation/effect-lists.md#glossary) of an Effect list names one of these [Effect kinds](../foundation/effect-lists.md#glossary) and gives it a value.

| Effect kind | What an Effect of it does | Defined under |
| --- | --- | --- |
| `money` | Gives the Agency money or takes it away. | [Money and funding Effect kinds](economy-and-upgrades.md#money-and-funding-effect-kinds) in Economy and Upgrades |
| `funding` | Raises or lowers the Agency's funding. | [Money and funding Effect kinds](economy-and-upgrades.md#money-and-funding-effect-kinds) in Economy and Upgrades |
| `panic` | Raises or lowers Panic. | [Panic Effect kind](panic-and-endings.md#panic-effect-kind) in Panic and Endings |
| `eliminate_faction` | Makes a Faction Eliminated. | [Elimination](factions.md#elimination) in Factions |
| `unlock_contracting` | Lets the Agency hire its Agents out for money. | [Contracting Effect kind](economy-and-upgrades.md#contracting-effect-kind) in Economy and Upgrades |
| `defeat` | Loses the Campaign in this Advance turn. | [Defeat Effect kind](panic-and-endings.md#defeat-effect-kind) in Panic and Endings |
| `win_campaign` | Wins the Campaign in this Advance turn. | [Victory Effect kind](panic-and-endings.md#victory-effect-kind) in Panic and Endings |
| `create_mission_site` | Creates one Initiative Mission site. | [Mission site Effect kind](missions.md#mission-site-effect-kind) in Missions |

An Effect list stands where the Agency has achieved something or failed to: in the `on_completion` of a Lead, in the `on_win` of a MissionSiteArchetype or a FactionOperationLevel, and in the `on_ignored_or_lost` of a FactionOperationLevel. Each of these properties takes only some of the Effect kinds, e.g. only completing a Lead can win the Campaign.

# Condition kinds

Game data also asks questions about a Campaign through [Conditions](../foundation/conditions.md#glossary), so that one thing can open the way to the next. Each [Condition](../foundation/conditions.md#glossary) asks a question of one of these [Condition kinds](../foundation/conditions.md#glossary) or combines several.

| Condition kind | What a Condition of it asks | Defined under |
| --- | --- | --- |
| `mission_won` | Whether a Mission at a Mission site of one kind, targeting one Faction, has been Won. | [Mission won Condition kind](missions.md#mission-won-condition-kind) in Missions |
| `mission_won_with_enemy` | Whether a Mission at a Mission site holding an Enemy of one kind, targeting one Faction, has been Won. | [Mission won with Enemy Condition kind](missions.md#mission-won-with-enemy-condition-kind) in Missions |
| `lead_completed` | Whether an Investigation of one Lead has been Completed. | [Lead completed Condition kind](leads-and-progression.md#lead-completed-condition-kind) in Leads and Progression |

A Condition decides e.g. when a Lead becomes discovered, as its `discovered_when`; whether an Initiative Mission site of one kind can exist, as the `can_exist_when` of its MissionSiteArchetype; and when an article of the Compendium can be read, as the `visible_when` of its CompendiumArticle.

# Campaign and Agency

A Campaign contains one Agency, the current [Turn](../foundation/engine-contract.md#player-actions-and-turns), Panic and the Campaign ending, Agents, Factions, Investigations, Mission sites, and Missions. What concerns the Campaign as a whole, e.g. the current Turn and Panic, belongs directly to [Campaign state](../foundation/core-concepts.md#campaign-and-session), not to the Agency.

## Agency per Campaign

Campaign state contains exactly one Agency, because a Campaign has exactly one player. Trading between Campaigns is out of scope.

## Initial Campaign state

The initial Campaign state holds exactly one Agency, its first Agents, and one Faction for each FactionArchetype the [Game build](../foundation/core-concepts.md#game-build-and-content) supplies. It holds no Mission sites, and therefore no Missions and no Enemies.

Which [Campaign instances](../foundation/core-concepts.md#campaign-instances) these are is the same for every new Campaign. Of the game data, the player can change only a [Campaign configuration preset](../foundation/configuration.md#glossary) before the Campaign is created. A preset tunes values, e.g. the money the Agency starts with, and never adds or removes an initial Campaign instance.

# Current versus historical teams

Who works on something now and who once did are two different facts, and each can be read from the Agent or from the Investigation or Mission.

The Current team of an Investigation or Mission is exactly the Agents whose Assignment is that Investigation or Mission, whatever their Agent status, e.g. an Agent still In transit to an Investigation belongs to its Current team. So an Agent never belongs to more than one Current team, and no Assignment names an Investigation or a Mission that is over.

Participation history describes the same relationship for the past. It neither assigns nor reserves an Agent, e.g. a Won Mission stays in an Agent's Participation history after that Agent is assigned elsewhere.
