# Domain Model

| Metadata | Value |
| --- | --- |
| Spec ID | DOM |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | Game concepts, how they relate, and the structural invariants that span several concepts. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The game is a [Campaign](../foundation/core-concepts.md#campaign-and-session) in which the player runs one Agency against the Factions that oppose it. Everything the Agency does, its Agents do: each Agent is an operative who does one thing at a time, so sending it to one task always means taking it from another.

The concepts are arranged around where the Agency's work comes from and where it leads. The Agency finds work by investigating Leads, and the Factions create work through their operations. Either can lead to a Mission site, a place where Enemies are present for a limited time. Deploying a team of Agents to a Mission site creates a Mission, in which they fight those Enemies.

Every concept is modeled with the vocabulary of [Campaign State](../foundation/campaign-state.md). Domain Model says how the concepts connect, which every concept must agree on; how each one behaves is refined separately, e.g. by [Agents](agents-spec.md), so that one concept's rules can change without touching the others.

# Glossary

## Agency and Agents

The player-controlled organization, its Agents, what each Agent is doing, and what each has taken part in. [Economy and Upgrades](economy-and-upgrades.md) states what each Upgrade does and how the Agent cap is set.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Agency | The organization the player controls in a [Campaign](../foundation/core-concepts.md#campaign-and-session). It holds the money, funding, upgrades, and the Weapons, Armors, and rounds it [keeps in store](equipment.md#storage), and employs the Agents. |  |
| Agent | An operative employed by the Agency, whom the player assigns to Investigations and Missions. |  |
| Assignment | What an Agent is currently assigned to do, e.g. take part in a particular Investigation or Mission. | Current assignment. Assignable, of an Agent, because it names no Assignment: an Agent instead e.g. [can take orders](agents-spec.md#agents-that-can-take-orders), is [Fit to start work](agents-spec.md#glossary), or is a [Deployable Agent](missions.md#glossary). |
| Agent status | Where an Agent stands with respect to its Assignment and its employment, e.g. still travelling to its Assignment or no longer serving. [Agents](agents-spec.md) states the other Agent statuses. | Task phase; Agent lifecycle state |
| At assignment | The Agent status of an Agent carrying out its Assignment. |  |
| In transit | The Agent status of an Agent still travelling to its Assignment. |  |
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
| Combatant Role Type | What an Agent or an Enemy must have in order to be a Combatant, and what it gains while a Combat lasts. |  |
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

Each game concept has the following modeling role and multiplicity.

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

Every Campaign instance of the seven Campaign instance Types has the [four properties of a Campaign instance](../foundation/campaign-instances.md#campaign-instance-structure). A concept can include facts hidden from the player. Being a property of a concept does not determine whether a value is an [Authoritative value](../foundation/core-concepts.md#value-classification) or a [Derived value](../foundation/core-concepts.md#value-classification); e.g., an Agent's career statistics may be Derived values calculated from retained facts.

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

Campaign instances reference each other as follows. Every row holds in every [World state](../foundation/engine-contract.md#player-actions-and-turns). Each concept has further references, listed with its properties.

| From | To | How many | Reference |
| --- | --- | --- | --- |
| Agent | The Agency | Exactly one | Immutable reference |
| Agent, through its Assignment | An Investigation, or a Mission | At most one | Mutable reference |
| Investigation | The Lead GDR it investigates | Exactly one | Immutable reference |
| Mission site | The Faction it targets | Exactly one | Immutable reference |
| Initiative Mission site | Its origin: the Investigation whose completion created it | Exactly one | Immutable reference |
| Response Mission site | Its origin: the Faction operation occurrence that created it, which identifies the initiating Faction, or, for one that game data creates at a fixed turn number, the GDR that creates it | Exactly one; each Faction operation occurrence creates exactly one Response Mission site | Immutable reference |
| Mission | The Mission site at which it takes place | Exactly one; a Mission site has at most one Mission | Immutable reference |
| Enemy | The Mission site at which it is present | Exactly one | Immutable reference |

A Mission site is either an Initiative Mission site or a Response Mission site, so every Mission site has exactly one origin. An Initiative Mission site identifies, through its origin Investigation, the Lead that created it. A Faction operation occurrence that spans several Mission sites, or that has no Response Mission site, is out of scope.

# Effect kinds

Game data changes a Campaign through [Effect lists](../foundation/effect-lists.md#glossary), and each [Effect kind](../foundation/effect-lists.md#glossary) is defined once, by the Mechanics specification that details the concept it changes.

The game has the following Effect kinds.

| Effect kind | What an Effect of it changes | Defined under |
| --- | --- | --- |
| `money` | The Agency's money. | [Money and funding Effect kinds](economy-and-upgrades.md#money-and-funding-effect-kinds) in Economy and Upgrades |
| `funding` | The Agency's funding. | [Money and funding Effect kinds](economy-and-upgrades.md#money-and-funding-effect-kinds) in Economy and Upgrades |
| `panic` | Panic. | [Panic Effect kind](panic-and-endings.md#panic-effect-kind) in Panic and Endings |
| `eliminate_faction` | Whether a Faction is Eliminated. | [Elimination](factions.md#elimination) in Factions |
| `unlock_contracting` | Whether the Agency may hire its Agents out for money. | [Contracting Effect kind](economy-and-upgrades.md#contracting-effect-kind) in Economy and Upgrades |
| `defeat` | Whether the Campaign is lost in this Advance turn. | [Defeat Effect kind](panic-and-endings.md#defeat-effect-kind) in Panic and Endings |
| `win_campaign` | Whether the Campaign is won in this Advance turn. | [Victory Effect kind](panic-and-endings.md#victory-effect-kind) in Panic and Endings |
| `create_mission_site` | It creates one Initiative Mission site. | [Mission site Effect kind](missions.md#mission-site-effect-kind) in Missions |

The following GDR properties hold an Effect list, and the specification named for each says when it is applied and which Effect kinds it may hold.

| GDR property | Applied when | Stated under |
| --- | --- | --- |
| `on_completion` of a Lead | An Investigation of the Lead completes. | [Completion effect](leads-and-progression.md#completion-effect) in Leads and Progression |
| `on_win` of a MissionSiteArchetype | A Mission at an Initiative Mission site is Won. | [Consequences](missions.md#consequences) in Missions |
| `on_win` of a FactionOperationLevel | A Mission at a Response Mission site is Won. | [Consequences](missions.md#consequences) in Missions |
| `on_ignored_or_lost` of a FactionOperationLevel | A Mission at a Response Mission site is Lost, or the Response Mission site is Expired. | [Consequences](missions.md#consequences) in Missions |

Game data also asks questions about a Campaign through [Conditions](../foundation/conditions.md#glossary), and each [Condition kind](../foundation/conditions.md#glossary) is defined once in the same way. The game has the following Condition kinds.

| Condition kind | What a Condition of it asks | Defined under |
| --- | --- | --- |
| `mission_won` | Whether a Mission at a Mission site of one kind, targeting one Faction, has been Won. | [Mission won Condition kind](missions.md#mission-won-condition-kind) in Missions |
| `mission_won_with_enemy` | Whether a Mission at a Mission site holding an Enemy of one kind, targeting one Faction, has been Won. | [Mission won with Enemy Condition kind](missions.md#mission-won-with-enemy-condition-kind) in Missions |
| `lead_completed` | Whether an Investigation of one Lead has been Completed. | [Lead completed Condition kind](leads-and-progression.md#lead-completed-condition-kind) in Leads and Progression |

The following GDR properties hold a [Condition](../foundation/conditions.md#glossary).

| GDR property | What the Condition decides | Stated under |
| --- | --- | --- |
| `discovered_when` of a Lead | When the Lead becomes discovered. | [Lead discovery](leads-and-progression.md#lead-discovery) in Leads and Progression |
| `can_exist_when` of a MissionSiteArchetype | Whether an Initiative Mission site of that kind can exist. | [Whether a Mission site can exist](missions.md#whether-a-mission-site-can-exist) in Missions |

# Campaign and Agency

A Campaign contains one Agency, the current [Turn](../foundation/engine-contract.md#player-actions-and-turns), Panic and the Campaign ending, Agents, Factions, Investigations, Mission sites, and Missions. Campaign-wide properties, e.g. the current Turn and Panic, belong directly to Campaign state, not to the Agency.

## Agency per Campaign

Campaign state must contain exactly one Agency, because a Campaign has [exactly one player](../foundation/engine-contract.md#single-player-scope). Trading between Campaigns is out of scope.

## Initial Campaign state

Everything a new Campaign starts with is either game data, supplied as GDRs by the Game build, or the [Game rules](../foundation/core-concepts.md#game-build-and-content), stated in specifications. Among GDRs, only those serving the [Campaign configuration preset](../foundation/configuration.md#glossary) purpose can be overridden by the player before creation; every other GDR is fixed, e.g. a Faction's Archetype.

Which Campaign instances the initial Campaign state contains is the same for every new Campaign. No GDR serving the [Campaign configuration preset](../foundation/game-data-records.md#glossary) [purpose](../foundation/game-data-records.md#gdr-purpose-campaign-configuration-preset) adds, removes, or selects an initial Campaign instance; e.g., no preset changes the initial roster of Agents, the initial Factions, or the absence of initial Mission sites. A [Campaign configuration](../foundation/campaign-state.md#glossary) value can still supply an initial value of an initial Campaign instance, e.g. starting money becomes the Agency's initial money, and can influence which Campaign instances come into existence during play, e.g. a multiplier of how often Mission sites appear.

The initial Campaign state contains [exactly one Agency](#agency-per-campaign), exactly one Faction for each FactionArchetype the Game build supplies, and no Mission sites, and therefore no Missions and no Enemies. For each Campaign instance Type, the rule determining the initial Campaign instances of that Type and [the source of each of their initial values](../foundation/campaign-instances.md#campaign-instance-creation) is in the Mechanics specification that details it; e.g., [Initial Factions](factions.md#initial-factions) gives which values each initial Faction takes from its FactionArchetype.

## Campaign instance identity scope

Agency, Agent, Investigation, Mission site, Mission, Enemy, and Faction share one Instance ID scope, as [Campaign instance identity](../foundation/campaign-instances.md#campaign-instance-identity) requires: Instance IDs must be unique across all seven Types within one Campaign. A repeated Investigation of one Lead, or a second Mission site with the same Archetype, is therefore a distinct Campaign instance with its own Instance ID. A Mission and its Mission site have different Instance IDs. Each of the seven Types numbers its own Instance IDs, e.g. when a new Campaign starts with four Agents, they are agent-1 to agent-4 and its first Mission site is mission-site-1. The next Agent hired is agent-5, even after agent-2 dies, and when that hire is undone and an Agent is hired again, the new Agent is again agent-5.

# Current versus historical teams

The Current team of an Investigation or Mission must agree with Assignments: an Agent whose Assignment references Investigation I belongs to the Current team of I, and an Agent whose Assignment references Mission M belongs to the Current team of M, whatever its Agent status, e.g. an Agent still In transit to an Investigation belongs to its Current team. An Agent cannot belong to more than one Current team. In every World state, the Agent-side and team-side views of Current team membership agree, and no Assignment references an Investigation that is no longer Active or a Mission that is Won or Lost.

Participation history describes the same relationship for the past: an Agent's Participation history and the past participants of an Investigation or Mission are one relationship seen from opposite sides. Agents recorded in Participation history are not members of the Current team, and Participation history neither assigns nor reserves an Agent; e.g., a Won Mission retains an Agent's Participation history after that Agent is assigned elsewhere.
