# Derived Specification Views

> **Generated — do not edit.** Run `npm run docs:generate` after changing registered specifications.

These informative views are derived from the registered Markdown specifications. The source specifications remain authoritative.

- [Alphabetical glossary](glossary.md)
- [Specification relationship graphs](relationships.md)
- [Compendium preview](compendium.md), derived from the game data under `content/`

## Counts by family

| Specification kind | Family            | Specifications |
| ------------------ | ----------------- | -------------- |
| Governance         | Conventions       | 8              |
| Governance         | Process           | 3              |
| Design             | Foundation        | 17             |
| Design             | Mechanics         | 19             |
| Design             | Content           | 1              |
| Design             | UI                | 26             |
| Design             | Autopilot AIs     | 3              |
| Implementation     | Mandatory         | 6              |
| Implementation     | Guidance          | 6              |
| Implementation     | Recipes           | 2              |
| Implementation     | Autopilot Studies | 2              |

## Conventions

| ID | Document | Owns |
| --- | --- | --- |
| CONV | [Specification Conventions](../specs/governance/conventions/spec-conventions.md) | How every specification is written, whatever its Specification kind: layout, metadata, ownership, wording, and unspecified content. |
| DCONV | [Design Specification Conventions](../specs/governance/conventions/design-spec-conventions.md) | What a Design specification may state, and how exactly it states rules, formulas, game data, and examples. |
| GLOSS | [Glossary Conventions](../specs/governance/conventions/glossary-conventions.md) | How a specification's Glossary is arranged and how its definitions are written. |
| ICONV | [Implementation Specification Conventions](../specs/governance/conventions/implementation-spec-conventions.md) | What an Implementation specification may state, and how its Binding decides its wording. |
| INDEX | [Game Specification Index](../specs/README.md) | Specification registration, navigation, and ownership summaries. |
| OVW | [Overview Conventions](../specs/governance/conventions/overview-conventions.md) | How the Overview of a specification and the overviews of Specification kinds and Families orient a reader. |
| REL | [Artifact Relationships](../specs/governance/conventions/artifact-relationships.md) | Term links, the References between specifications that they make, and the Reference graph's layering. |
| TERM | [Terminology Conventions](../specs/governance/conventions/terminology-conventions.md) | Canonical terms, Non-terms, and how Prohibited synonyms are recorded. |

## Process

| ID | Document | Owns |
| --- | --- | --- |
| LOOP | [Development Loop](../specs/governance/process/development-loop.md) | How the game is developed in a loop between the specifications and the Implementation, and the LLM skills that run it. |
| TODOS | [TODOs](../specs/governance/process/todos.md) | The work the Game designer has set aside for later. |
| WORKPLAN | [Work Plan](../specs/governance/process/work-plan.md) | The work planned when development paused on 2026-12-01, and where each piece of it stands. |

## Foundation

| ID | Document | Owns |
| --- | --- | --- |
| AUTO | [Autopilot](../specs/design/foundation/autopilot.md) | Autopilot limits, what an Autopilot AI receives, and Autopilot engagement lifecycle. |
| CINST | [Campaign Instances](../specs/design/foundation/campaign-instances.md) | How every thing in a Campaign's world is modeled as a Campaign instance. |
| COND | [Conditions](../specs/design/foundation/conditions.md) | How game data declares a yes-or-no question about a Campaign: Conditions, Condition kinds, and how Conditions combine. |
| CONFIG | [Configuration](../specs/design/foundation/configuration.md) | Kinds of setting, Global configuration, the configuration cascade, and the Campaign setup seed. |
| CORE | [Core Concepts](../specs/design/foundation/core-concepts.md) | Shared vocabulary for modeling and engine execution, e.g. Campaign, Session, and Game build. |
| CSTATE | [Campaign State](../specs/design/foundation/campaign-state.md) | What Campaign state is made of, what the Game rules read of it, and how Campaign initialization produces it. |
| DETERM | [Determinism and Randomness](../specs/design/foundation/determinism-and-randomness.md) | The determinism guarantee, the Campaign seed, rules for every random outcome, and unique identifiers under replay. |
| DEV | [Developer Access](../specs/design/foundation/developer-access.md) | Dev mode, full Campaign state inspection, Player cheat actions, random outcome overrides, the rules every Developer tool follows, and Reveal hidden content. |
| EFFECT | [Effect Lists](../specs/design/foundation/effect-lists.md) | How game data declares the changes the Game rules make on one occasion: Effects, Effect kinds, and Effect lists. |
| ENG | [Engine Contract](../specs/design/foundation/engine-contract.md) | The engine as a whole: how it divides, who may call what, and the guarantees every engine subsystem keeps. |
| GDR | [Game Data Records](../specs/design/foundation/game-data-records.md) | The purposes a GDR can serve relative to the Game rules and Campaign state, with a worked example of each. |
| LIFE | [Campaign Lifecycle](../specs/design/foundation/campaign-lifecycle.md) | Session start and end, creating, loading, selecting, and closing the Current campaign, and Session status. |
| NUMBERS | [Numbers](../specs/design/foundation/numbers.md) | That every stored quantity is held as a whole number, of units or of hundredths, the rounding operations, how percentages and probabilities are computed, and exact evaluation. |
| PAPI | [Player API](../specs/design/foundation/player-api.md) | What the player can see of a Campaign, and how gameplay actions change it. |
| SAVES | [Saves](../specs/design/foundation/saves.md) | Campaign save contents, saving, loading, Autosaves, deleting Campaign saves, the Save size limit, and Game build compatibility. |
| TIMELINE | [Timeline](../specs/design/foundation/timeline.md) | The structure of the Timeline, undo and redo of the Player actions of the current Turn, undo and redo across Turns, and what returning to a World state guarantees. |
| WHIST | [History and Turn Report](../specs/design/foundation/world-history.md) | What a Campaign remembers about its past, and for how long, including the Turn report and what Player API returns of the past. |

## Mechanics

| ID | Document | Owns |
| --- | --- | --- |
| AGENT | [Agents](../specs/design/mechanics/agents-spec.md) | What an Agent has, the Combatant Role Type, Agent status, Assignments and the transit rule, effective skill, Training, Mission growth and Experience, work exhaustion, the start-work gate and Forced return, Agent creation and the initial roster, Agent names and the NameLists, and the assignAgents and addAgents actions. |
| ATTR | [Attributes](../specs/design/mechanics/attributes.md) | The twelve Attributes of a Combatant, and what each says of it; the CombatantArchetype GDRs, which hold the kinds of Combatant that fight a Tactical combat; and the TacticalCombatTeam GDRs, which hold teams of them. |
| COMBAT | [Combat](../specs/design/mechanics/combat.md) | Enemies and the Combat GDRs, how a Combat is fought in Combat rounds, attacks and their random outcomes, Ammo spent in a Combat, Incapacitated, Combat rating with base Combat rating, rating factor, exhaustion factor, and team size factor, the Rested and Equipment Combat ratings, Combat outcomes, the Combat report, and the Combat setup seed. |
| COMP | [Compendium](../specs/design/mechanics/compendium.md) | The CompendiumArticle GDR, how the Placeholders and Article links of a Compendium article are resolved, when a Compendium article is Player-visible, including which EnemyArchetypes, Weapons, Armors, and AmmoTypes are Met subjects, what Player API reports of it, and the Revealed Compendium. |
| DOM | [Domain Model](../specs/design/mechanics/domain-model.md) | Game concepts, how they relate, and the structural invariants that span several concepts. |
| ECON | [Economy and Upgrades](../specs/design/mechanics/economy-and-upgrades.md) | The Agency's money, funding, and Upgrade Acquisitions, Agency income and upkeep, the Agent cap, Transport cap, Training cap, and Contracting cap, the unlock_contracting Effect kind, Upgrade effects, the money change in each Action record, and the hireAgents, dismissAgents, purchaseUpgrade, and addMoney actions. |
| ENDING | [Panic and Endings](../specs/design/mechanics/panic-and-endings.md) | Panic and how this Turn's changes to it are applied, the conditions that end a Campaign in Victory or Defeat, and what remains possible after a Campaign ending. |
| EQUIP | [Equipment](../specs/design/mechanics/equipment.md) | Items, the Storage of the Agency, which Items are Unlocked, equipping Agents, buying and selling Items, Ammo short, Mission equipment losses and Spoils of war, the EquipmentParameters GDR, and the equipAgent, equipAgents, buyItems, and sellItems actions. |
| FACTION | [Factions](../specs/design/mechanics/factions.md) | What a Faction has, its creation, its escalation through Faction activity levels, Faction operation occurrence generation, and elimination. |
| INVSTG | [Investigations](../specs/design/mechanics/investigations.md) | What an Investigation has, the InvestigationArchetype and InvestigationParameters GDRs, the Investigation lifecycle, the startInvestigation and assignAgentsToInvestigation actions, leaving, Progress loss, and abandonment, Investigation progress, Assessment, completion, and the Team progress estimate query. |
| LEAD | [Leads and Progression](../specs/design/mechanics/leads-and-progression.md) | What a Lead GDR describes, Lead discovery, Lead availability, Lead status, the effect of completing a Lead, the Initiative operation level, and the Contracting cap growth that Initiative wins bring. |
| MAPGEN | [Map Generation](../specs/design/mechanics/map-generation.md) | The Map generator: the Biomes and their GDRs, the Generation methods and Parcel kinds by which it lays out and fills a Combat map, the Map score by which it keeps the best of its Drafts, and how it remakes a rectangle of Tiles of a Combat map to fit the ground around it. |
| MISSION | [Missions](../specs/design/mechanics/missions.md) | What a Mission site and a Mission have, Mission site creation, the Mission site and Mission lifecycles, the deployAgents action, Mission resolution, expiration, and the Consequences for the Campaign. |
| RECOVER | [Agent Recovery](../specs/design/mechanics/agent-recovery.md) | Health recovery and exhaustion recovery of Agents, and the RecoveryParameters GDR. |
| TAI | [Tactical AI](../specs/design/mechanics/tactical-ai.md) | The Tactical AI: for which Combatants of a Tactical combat it decides, and when; the Stance of a Combatant and its Task; the Tactician of a side, with its Fire teams, its Pathfinder, and its Search Tile; the Tile score and its terms; the Tactical order that a decision gives; the retreat it starts for the Agents' side; the Tactical inputs that steer it; and the TacticalAiParameters GDR. |
| TCOMBAT | [Tactical Combat](../specs/design/mechanics/tactical-combat.md) | Tactical combat: the Combat map it is fought on, with its Tiles, Edges, Pieces, and Starting areas; Placement; its time in Ticks and Time Units; the Tactical actions that take time, the Tactical orders that string them together, and the Tactical inputs that steer it; Voxels, the body of a Combatant, Kneeling, and the Lean; Line of sight, i.e. what a Combatant has in sight; Line of fire; what a side knows of its opponents, i.e. its Contacts; what an Attribute of a Combatant counts for; the parts of a shot, the Shot types, the Spread, Unsteadiness, the Aim point, what a shot hits, its Hit chance, and what it does; the Strike; Explosives, the Release, the Throw scatter, the Blast, the Voxel columns it breaks, the harm it does, and Burning Tiles; what being Winded, Ducking, Unnerved, or Unconscious keeps a Combatant from; when one is Incapacitated; how a Tactical combat ends; the Tactical log; and the PieceKind GDRs, the PieceMaterial GDRs, the CombatMap GDRs, the WeaponHandling GDRs, the Explosive GDRs, and the TacticalCombatParameters GDR. |
| TDETECT | [Tactical Detection](../specs/design/mechanics/tactical-detection.md) | How one side of a Tactical combat comes to know of the Combatants of the other: how one is noticed by sight, what gives it away at once, and who hears it; when a Contact begins, changes, and ends; the setting in which nothing is hidden; and the TacticalDetectionParameters GDR. |
| TSTRAIN | [Tactical Strain](../specs/design/mechanics/tactical-strain.md) | What a Tactical combat does to a Combatant besides wounding it: what it carries and what that costs; its Energy and the exhaustion that exertion brings; the Suppression of incoming fire; its Morale, the Nerve check, and what it does when it loses its nerve; its Stun; and the TacticalStrainParameters GDR. |
| TURN | [Turn Advancement](../specs/design/mechanics/turn-advancement.md) | The canonical order of Turn advancement steps, which values each step uses, and the Prologue. |

## Content

| ID | Document | Owns |
| --- | --- | --- |
| GDRS | [GDRs](../specs/design/content/gdrs.md) | The intent that shapes the Game Data Records (GDRs) a Game build supplies for a complete Campaign, the files they are authored in, the properties exempt from Compendium coverage, and how those GDRs form the Victory path. |

## UI

| ID | Document | Owns |
| --- | --- | --- |
| AVIEW | [Agents View](../specs/design/ui/screens/agents-view.md) | What the Agents View of the Campaign screen shows and how it hires, dismisses, and assigns Agents. |
| CLI | [Command-Line Interface](../specs/design/ui/cli.md) | Guidance on the command-line interface, the headless interface that makes the whole engine API playable from a terminal. |
| COMPV | [Compendium View](../specs/design/ui/screens/compendium-view.md) | What the Compendium View of the Campaign screen shows of a Compendium article, the data sheet of each kind of subject, and how the Player finds an article and follows the links between articles. |
| CRPLAY | [Combat Replay](../specs/design/ui/screens/combat-replay.md) | How the Combat replay opens from the Turn Report View and covers its screen, how it draws the Combatants and their attacks on the Battlefield, and how the Player steps and plays it. |
| CSCR | [Campaign Screen](../specs/design/ui/screens/campaign-screen.md) | The regions of the Campaign screen of the graphical user interface, its Side panel, its Detail views and the View trail through them, its status bar values and controls, its Autopilot controls, the devastation its globe shows and its Globe devastation controls, and its keyboard shortcuts view. |
| CSIM | [Combat Simulator](../specs/design/ui/screens/combat-simulator.md) | The Combat simulator screen of the graphical user interface: how it opens, how the Game designer sets up the two teams, and how the Combat it fights is shown. |
| CSIM2 | [Combat Simulator V2](../specs/design/ui/screens/combat-simulator-v2.md) | The Combat simulator V2 screen of the graphical user interface: how it opens, how its Map view draws a Combat map and is turned, zoomed, and moved, and its Combat panel, in which a Tactical combat is set up, placed, run, and steered. |
| CVIEW | [Charts View](../specs/design/ui/screens/charts-view.md) | Which charts the Charts View of the Campaign screen shows, what each Agency chart and Faction chart counts, and in which order. |
| GUI | [Graphical User Interface](../specs/design/ui/gui.md) | Which screens the graphical user interface has, the progress indicators that several of them show, the warnings it gives, its developer tools, how it names an Agent, an Enemy, and a Mission site, and the Ranks of Agents. |
| HVIEW | [History View](../specs/design/ui/screens/history-view.md) | What the History View of the Campaign screen shows and in which order: its columns, the events of each Turn with the links from its Missions to their Mission sites, and the list of each Turn's Player actions. |
| LVIEW | [Leads View](../specs/design/ui/screens/leads-view.md) | What the Leads View of the Campaign screen shows, how its panes are arranged, and how it starts and staffs Investigations. |
| MAPED | [Combat Map Editor](../specs/design/ui/screens/combat-map-editor.md) | The Map editor of the Combat simulator V2: its Brushes and Strokes, finding, picking, and filling with a Brush, Regions and Stamps and what is done with them, undo, the checks and Measures it shows, and the Custom Combat maps it makes, with the setting that keeps them and their export and import as text. |
| MENU | [Main Menu](../specs/design/ui/screens/main-menu.md) | What the Main menu screen of the graphical user interface shows and how it is laid out. |
| MUSIC | [Music](../specs/design/ui/music.md) | The music of the graphical user interface: the Soundtrack, how it is played, its settings, and the Music control. |
| MVIEW | [Missions View](../specs/design/ui/screens/missions-view.md) | What the Missions View of the Campaign screen shows, how its panes are arranged, and how it deploys Agents. |
| PCAT | [Piece Catalogue](../specs/design/ui/screens/piece-catalogue.md) | The Piece catalogue of the Combat simulator V2: what it shows of each kind of Piece, how a Piece is broken in it, and what it keeps. |
| SITP | [Situation Panel](../specs/design/ui/screens/situation-panel.md) | What the Situation panel of the Campaign screen shows. |
| SOUNDS | [Sounds](../specs/design/ui/sounds.md) | The short sounds the graphical user interface plays in answer to the Player, for the attacks of the Combat replay, and for the shots, the Blows, and the Blasts of a Tactical combat: the Sound set, when each Sound plays, and its settings. |
| SSIM | [Shooting Simulator](../specs/design/ui/screens/shooting-simulator.md) | The Shooting simulator screen of the graphical user interface: how it opens, the ground it builds, how it places a shooter, its target, and a Second Agent, what it shows of the Spread and of the Hit chance, its charts, its editor of the values of shooting, and its Fire mode. |
| STVIEW | [Storage View](../specs/design/ui/screens/storage-view.md) | What the Storage View of the Campaign screen shows of the Agency's Items and Ammo and of what it can buy, and how it sells and buys them. |
| TRVIEW | [Turn Report View](../specs/design/ui/screens/turn-report-view.md) | What the Turn Report View of the Campaign screen shows of the most recent Turn report, and how it opens a Combat report or reopens the Turn summary. |
| TSIM | [Tactics Simulator](../specs/design/ui/screens/tactics-simulator.md) | The Tactics simulator screen of the graphical user interface: how it opens, the Drills it offers and the Combat maps it builds for them, the Tactics panel with its Tactician, Decisions, Values, and Combatant archetypes tabs, and what its Map view marks of the Tacticians and of a decision. |
| TSUM | [Turn Summary](../specs/design/ui/screens/turn-summary.md) | When the Turn summary dialog of the Campaign screen appears, which Summary events it shows, and how the Player steps through them; the Special events and the SpecialEvent GDRs. |
| TUTOR | [Tutorials](../specs/design/ui/tutorials.md) | How the graphical user interface teaches the Player: the Tutorials settings, the Tutorial intro, the Tutorial bubbles and the TutorialBubble GDRs, Tutorial progress, and when a Tutorial bubble disappears. |
| UVIEW | [Upgrades View](../specs/design/ui/screens/upgrades-view.md) | What the Upgrades View of the Campaign screen shows and how it purchases Upgrades. |
| VIS | [Visual Design](../specs/design/ui/visual-design.md) | How the graphical user interface looks: its visual direction, Design tokens, and the styling of its components and charts. |

## Autopilot AIs

| ID | Document | Owns |
| --- | --- | --- |
| AIEXPECT | [Autopilot AI Expectations](../specs/design/autopilot-ais/autopilot-ai-expectations.md) | How well the Basic Autopilot AI must play, the Required rating share it must decide by, and the Expectations run that checks both. |
| ALAB | [Autopilot Lab](../specs/design/autopilot-ais/autopilot-lab.md) | What the Autopilot Lab plays and reports, its time limit, and what it records so that every Campaign and Combat it reports can be played again in the game. |
| BASICAI | [Basic Autopilot AI](../specs/design/autopilot-ais/basic-autopilot-ai.md) | How the Basic Autopilot AI measures the strength it needs, which Agents form its Strike team and which work, how it equips, deploys, and musters, which Leads it investigates, what it buys and sells and in which order, and the Tuning parameters it is built with. |

## Mandatory

| ID | Document | Owns |
| --- | --- | --- |
| CTEST | [Campaign Tests](../specs/implementation/mandatory/campaign-tests.md) | How much play an automated test or a verification run of an Implementation may simulate with an Autopilot AI, what it may check, and when Campaigns may be played to study balance. |
| LICENSE | [Implementation License](../specs/implementation/mandatory/implementation-license.md) | The license under which each Implementation is published, and the files that state it. |
| PLACE | [Implementation Placement](../specs/implementation/mandatory/implementation-placement.md) | Where each implementation and everything it needs reside, relative to the Spec repo. |
| REUSE | [Rule Reuse](../specs/implementation/mandatory/rule-reuse.md) | That each Developer tool runs the code that play runs, that a rule which another rule reads runs as one implementation, and the tests that show it. |
| TESTVAL | [Test Values](../specs/implementation/mandatory/test-values.md) | Where an automated test of an Implementation takes the values it checks against. |
| TSCOPE | [Test Scope](../specs/implementation/mandatory/test-scope.md) | Which automated tests an Implementation keeps, and what becomes of a test that a change makes fail. |

## Guidance

| ID | Document | Owns |
| --- | --- | --- |
| DEPDIR | [Gameplay Dependency Direction](../specs/implementation/guidance/gameplay-dependency-direction.md) | Non-behavioural guidance keeping gameplay code from reaching Campaign state beyond its necessary inputs. |
| HEADLESS | [Headless First](../specs/implementation/guidance/headless-first.md) | Guidance that an Implementation becomes fully playable headlessly, through its Command-Line Interface, before work on its Graphical User Interface begins. |
| PERF | [Implementation Performance](../specs/implementation/guidance/implementation-performance.md) | Why play slows down as a Campaign grows, the responsiveness the Implementation is suggested to keep, how a Performance change is measured and recorded, and the profiling of a Tactical combat. |
| PERFLOG | [Performance Log](../specs/implementation/guidance/performance-log.md) | The record of every Performance change considered for the current Implementation and its tools, with its status, reasons, Estimated and Observed gains, and commits, so that each Applied one can be reverted. |
| SCHEMA | [Storage Schema](../specs/implementation/guidance/storage-schema.md) | Non-behavioural guidance on the physical layout of everything the game persists. |
| TFOCUS | [Test Focus](../specs/implementation/guidance/test-focus.md) | Non-behavioural guidance on which properties of an Implementation its automated tests are best spent on. |

## Recipes

| ID | Document | Owns |
| --- | --- | --- |
| GHPAGES | [GitHub Pages Deployment](../specs/implementation/recipes/github-pages-deployment.md) | Guidance on publishing an Implementation to a public GitHub repository that deploys every push to GitHub Pages and checks the Implementation once a day. |
| GLOBE | [Globe Integration](../specs/implementation/recipes/globe-integration.md) | Guidance on carrying the reference globe of the Spec repo into an Implementation and showing it in its graphical user interface. |

## Autopilot Studies

| ID | Document | Owns |
| --- | --- | --- |
| AISTUDY1 | [Basic Autopilot AI Study, 2026-11-25](../specs/implementation/autopilot-studies/basic-autopilot-ai-study-2026-11-25.md) | What the Autopilot Lab study of the Basic Autopilot AI of 2026-11-25 measured, the root causes of its defeats it found, the changes it tried and how each worked, and the balance issues it suggests, with retreat and in a follow-up without it. |
| AISTUDY4 | [Basic Autopilot AI Study, 2026-11-27, current AI](../specs/implementation/autopilot-studies/basic-autopilot-ai-study-2026-11-27-current-ai.md) | What the Autopilot Lab study of 2026-11-27 measured of the Basic Autopilot AI after the exhaustion factor of the Combat rating, a Combat margin of 120%, and 2 Enemies per Agent, the root causes of its defeats and of its highest-rated losses, and the change it proposes. |
