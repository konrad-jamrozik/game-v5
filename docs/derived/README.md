# Derived Specification Views

> **Generated — do not edit.** Run `npm run docs:generate` after changing registered specifications.

These informative views are derived from the registered Markdown specifications. The source specifications remain authoritative.

- [Alphabetical glossary](glossary.md)
- [Specification relationship graphs](relationships.md)
- [Compendium preview](compendium.md), derived from the game data under `content/`
- [Formulas of the Game](formulas.md), derived from the game data under `content/`

## Counts by family

| Specification kind | Family            | Specifications |
| ------------------ | ----------------- | -------------- |
| Governance         | Conventions       | 9              |
| Governance         | Process           | 2              |
| Design             | Foundation        | 18             |
| Design             | Mechanics         | 21             |
| Design             | Content           | 1              |
| Design             | Designer Tools    | 2              |
| Design             | UI                | 33             |
| Design             | Autopilot AIs     | 2              |
| Implementation     | Mandatory         | 13             |
| Implementation     | Guidance          | 6              |
| Implementation     | Recipes           | 2              |
| Implementation     | Autopilot Studies | 6              |

## Conventions

| ID | Document | Owns |
| --- | --- | --- |
| CONV | [Specification Conventions](../specs/governance/conventions/spec-conventions.md) | How every specification is written, whatever its Specification kind: layout, metadata, ownership, wording, and unspecified content. |
| DCONV | [Design Specification Conventions](../specs/governance/conventions/design-spec-conventions.md) | What a Design specification may state, what is left to the code and the game data, and how outlines, invariants, game data, and examples are written. |
| GLOSS | [Glossary Conventions](../specs/governance/conventions/glossary-conventions.md) | How a specification's Glossary is arranged and how its definitions are written. |
| ICONV | [Implementation Specification Conventions](../specs/governance/conventions/implementation-spec-conventions.md) | What an Implementation specification may state, and how its Binding decides its wording. |
| INDEX | [Game Specification Index](../specs/README.md) | Specification registration, navigation, and ownership summaries. |
| OVW | [Overview Conventions](../specs/governance/conventions/overview-conventions.md) | How the Overview of a specification and the overviews of Specification kinds and Families orient a reader. |
| REL | [Artifact Relationships](../specs/governance/conventions/artifact-relationships.md) | Term links, the References between specifications that they make, and the Reference graph's layering. |
| TERM | [Terminology Conventions](../specs/governance/conventions/terminology-conventions.md) | Canonical terms, Non-terms, and how Prohibited synonyms are recorded. |
| VCONV | [Visual Conventions](../specs/governance/conventions/visual-conventions.md) | Which Visual answers which question, the look that all Visuals share, what their words say, and what they are made from. |

## Process

| ID | Document | Owns |
| --- | --- | --- |
| LOOP | [Development Loop](../specs/governance/process/development-loop.md) | How the game is developed in a loop between the specifications and the Implementation, and the LLM skills that run it. |
| TODOS | [TODOs](../specs/governance/process/todos.md) | Everything that is still to be done or decided, and where each part of it is written. |

## Foundation

| ID | Document | Owns |
| --- | --- | --- |
| AUTO | [Autopilot](../specs/design/foundation/autopilot.md) | What Autopilot is for, what bounds and ends an Autopilot engagement, and what an Autopilot AI may know. |
| CINST | [Campaign Instances](../specs/design/foundation/campaign-instances.md) | How every thing in a Campaign's world is modeled as a Campaign instance, what identifies it, and what a Role Type adds to it. |
| COND | [Conditions](../specs/design/foundation/conditions.md) | How game data asks a yes-or-no question about a Campaign: what a Condition is, how it is written, and how Conditions combine. |
| CONFIG | [Configuration](../specs/design/foundation/configuration.md) | Which kinds of setting exist and where each lives, what each setting means, which value of a setting applies, and what a Campaign setup seed is for. |
| CORE | [Core Concepts](../specs/design/foundation/core-concepts.md) | The words that every other specification builds on, e.g. Campaign, Session, and Game build, and what sets Authoritative values apart from Derived ones. |
| CSTATE | [Campaign State](../specs/design/foundation/campaign-state.md) | What Campaign state is made of, which parts of it the Game rules read, and what a new Campaign starts with. |
| DETERM | [Determinism and Randomness](../specs/design/foundation/determinism-and-randomness.md) | The guarantee that a Campaign can be replayed exactly, how far it reaches, and what chance and unique identifiers are under it. |
| DEV | [Developer Access](../specs/design/foundation/developer-access.md) | Which powers beyond ordinary play the Session controller has, what each is for, and what keeps them apart from ordinary play. |
| EFFECT | [Effect Lists](../specs/design/foundation/effect-lists.md) | How game data declares the changes made on one occasion: what an Effect list is, how it is written, and what an Effect kind means. |
| ENG | [Engine Contract](../specs/design/foundation/engine-contract.md) | The engine as a whole: how it divides, who may ask what of it, which data it keeps and for how long, and what every part of it can be relied on for. |
| GDR | [Game Data Records](../specs/design/foundation/game-data-records.md) | What a GDR can be used for relative to the Game rules and Campaign state, with a worked example of each purpose, how an author writes a GDR, and what becomes of one that is cut. |
| LIFE | [Campaign Lifecycle](../specs/design/foundation/campaign-lifecycle.md) | What a Session is as opposed to a Campaign, how a Session comes to play a Campaign, and how it ceases to. |
| NUMBERS | [Numbers](../specs/design/foundation/numbers.md) | Why the numbers of the game are exact and how they are kept so: which quantities are whole and which decimal, and what a Percent value and a Probability are. |
| PAPI | [Player API](../specs/design/foundation/player-api.md) | Where the boundary lies between what the player may know of a Campaign and what stays hidden, and what whoever plays can rely on when acting. |
| SAVES | [Saves](../specs/design/foundation/saves.md) | What a Campaign save is, which Campaign saves the player makes and which the engine writes itself and why, how long each is kept, and which Game builds can load one. |
| TIMELINE | [Timeline](../specs/design/foundation/timeline.md) | What the Timeline is made of, how undo and redo go back and forward within a Turn and across Turns, and what returning to a World state guarantees. |
| VARIANT | [Variants](../specs/design/foundation/variants.md) | How the game is played with other values than its own, or with a Cheat, while it stays as it is, what a Variant holds, and what makes its results worth comparing with those of the game. |
| WHIST | [History and Turn Report](../specs/design/foundation/world-history.md) | What a Campaign remembers about its past, in which form and for how long, and what the player can look up of the present and the past. |

## Mechanics

| ID | Document | Owns |
| --- | --- | --- |
| AGENT | [Agents](../specs/design/mechanics/agents-spec.md) | What an Agent is and what they can do: what wears them down, their Assignments and Agent statuses with the transitions between them, what their work comes to, how they grow, and their name; why each works as it does; and what the AgentArchetype, NameList, and AgentParameters GDRs mean. |
| ATTR | [Attributes](../specs/design/mechanics/attributes.md) | The twelve Attributes of a Combatant, the Attribute level that says how good they are in each, what raises it, the Stats that follow from it, and what the TacticalCombatTeam and AttributeParameters GDRs mean. |
| COMBAT | [Combat](../specs/design/mechanics/combat.md) | What a Combat is, whichever of its two kinds is fought, what an Enemy is, what a Combat rating estimates and why, what damage does, how a Combat ends, and what the Combat GDRs mean. |
| COMP | [Compendium](../specs/design/mechanics/compendium.md) | What each kind of Compendium article is for, what the properties of a CompendiumArticle mean, how an author writes a Placeholder, when an article is Player-visible, and what the links between articles are for. |
| DOM | [Domain Model](../specs/design/mechanics/domain-model.md) | The concepts of the game, how many of each there are, how they relate, and which Effect kinds and Condition kinds game data can use. |
| ECON | [Economy and Upgrades](../specs/design/mechanics/economy-and-upgrades.md) | What the Agency earns and pays and why, the caps that limit how many Agents it has and where, what Upgrades improve, the money, funding, and unlock_contracting Effect kinds, and what the EconomyParameters, Upgrade, and AgencyArchetype GDRs and the Campaign configuration values of the economy mean. |
| ENDING | [Panic and Endings](../specs/design/mechanics/panic-and-endings.md) | What Panic stands for and what moves it, what ends a Campaign in Victory or Defeat, and what remains possible after a Campaign ending. |
| EQUIP | [Equipment](../specs/design/mechanics/equipment.md) | How the Agency comes to have Weapons, Armors, Explosives, and Ammo, who carries them, and what a Mission makes of them, why each works as it does, and what the EquipmentParameters GDR means. |
| FACTION | [Factions](../specs/design/mechanics/factions.md) | Why and how a Faction escalates and carries out operations, what eliminates it, what the Player may not know of it, and what the Faction GDRs mean. |
| INVSTG | [Investigations](../specs/design/mechanics/investigations.md) | What an Investigation is, how its progress grows and is lost, how it ends, what of it stays hidden from the player and why, and what the InvestigationArchetype and InvestigationParameters GDRs mean. |
| LEAD | [Leads and Progression](../specs/design/mechanics/leads-and-progression.md) | What a Lead is and what the Lead GDR means, how Leads are discovered, when one can be investigated and what completing it brings, what of it the player does not learn and why, and why the Initiative operation level and the Contracting cap growth exist and what drives them. |
| MAPGEN | [Map Generation](../specs/design/mechanics/map-generation.md) | What the Map generator is for, what the Generation methods and the Parcel kinds are each meant to be like, what makes a Combat map good to fight on, how part of one is remade, and what the Biome GDRs mean. |
| MISSION | [Missions](../specs/design/mechanics/missions.md) | Where a Mission site comes from, when it can exist, the lifecycles of the Mission site and the Mission, who can be deployed, how a Mission is decided with or without a fight and when the player can fight it again, what it leaves behind, the Consequences of winning, losing, and ignoring, and what the Mission GDRs mean. |
| ODDS | [Odds of a Mission](../specs/design/mechanics/odds-of-a-mission.md) | What the Odds of a Mission are, how the Odds model works them out, how it learns from Tactical combats and is tested by others, how exact the odds have to be, how they are told, how the game draws what a fight leaves behind that nobody fights, and what the OddsModel and AftermathModel GDRs mean. |
| QCOMBAT | [Quick Combat](../specs/design/mechanics/quick-combat.md) | What a Quick combat is for, how it goes without a Combat map, where the numbers of a Quick combat come from, and what the QuickCombatModel and QuickCombatGround GDRs mean. |
| RECOVER | [Agent Recovery](../specs/design/mechanics/agent-recovery.md) | How wounded and worn-down Agents regain the Health they have lost and lose exhaustion, where they must be for it, why it takes the time it takes, and what the RecoveryParameters GDR means. |
| TAI | [Tactical AI](../specs/design/mechanics/tactical-ai.md) | What the Tactical AI pursues and weighs when it decides for the Combatants of a Tactical combat, how the work is divided between the Tactician of a side, its Team leaders, and each Combatant, what it may know, where it is strong and weak, the terms for all of these, and what the TacticalAiParameters GDR means. |
| TCOMBAT | [Tactical Combat](../specs/design/mechanics/tactical-combat.md) | What a Tactical combat is and why it goes as it does, from the ground of its Combat map to its end and its result, and what the PieceKind, PieceMaterial, CombatMap, WeaponHandling, Explosive, and TacticalCombatParameters GDRs mean. |
| TDETECT | [Tactical Detection](../specs/design/mechanics/tactical-detection.md) | How one side of a Tactical combat comes to know of the Combatants of the other, by sight and by hearing, how that knowledge grows old, and what the TacticalDetectionParameters GDR means. |
| TSTRAIN | [Tactical Strain](../specs/design/mechanics/tactical-strain.md) | Why a Tactical combat wears on a Combatant besides wounding them, what their Load, their Energy, their exhaustion, Composure damage, Morale damage, and Stun do to them, what raises and lowers each of them, and what the TacticalStrainParameters GDR means. |
| TURN | [Turn Advancement](../specs/design/mechanics/turn-advancement.md) | The order of the Turn advancement steps and why it is as it is, what must come of the interactions between the steps, and what the Prologue is for. |

## Content

| ID | Document | Owns |
| --- | --- | --- |
| GDRS | [GDRs](../specs/design/content/gdrs.md) | The intent that shapes the Game Data Records (GDRs) a Game build supplies for a complete Campaign, how they form the Victory path, what their authors follow, the files they are authored in, and the properties exempt from Compendium coverage. |

## Designer Tools

| ID | Document | Owns |
| --- | --- | --- |
| DUEL | [Duels](../specs/design/designer-tools/duels.md) | What a Duel is, how the two Combatants of one are set up, on which ground and how it is fought, what is counted of many Duels, which Stats of the two are laid side by side, and how far the counts can be trusted. |
| ESTIM | [Campaign Estimator](../specs/design/designer-tools/campaign-estimator.md) | Which questions the Campaign estimator answers, why it works with averages, how each average is obtained, by which formulas it goes from Turn to Turn, and how far it can be trusted. |

## UI

| ID | Document | Owns |
| --- | --- | --- |
| ASIM | [Autopilot Simulator](../specs/design/ui/screens/autopilot-simulator.md) | What the Autopilot simulator is for, what it keeps of the Campaigns that are played on it, how the Game designer finds one of them again, what a Launch tells of all its Campaigns together and of its own speed, and how the Game designer learns from one Combat whether it had to end as it did. |
| AVIEW | [Agents View](../specs/design/ui/screens/agents-view.md) | What the Agents View of the Campaign screen is for, the terms of its arrangements of Agents, which question each of its tables and grids answers, and why it lets the Player order, equip, and look over Agents the way it does. |
| CLI | [Command-Line Interface](../specs/design/ui/cli.md) | What the command-line interface is for, and how far it reaches. |
| COMPV | [Compendium View](../specs/design/ui/screens/compendium-view.md) | What the Compendium View of the Campaign screen is for, how the Player finds an article and moves from one to the next, why its lists and its Data sheets are the way they are, and which names the section of an article may have. |
| CRPLAY | [Quick Combat Replay](../specs/design/ui/screens/quick-combat-replay.md) | What the Quick combat replay is for, how it draws the Combatants and their attacks on the Battlefield, what each way of playing it serves, and what its colours of an attack tell. |
| CRVIEW | [Combat Rating Viewer](../specs/design/ui/screens/combat-rating-viewer.md) | What the Combat rating viewer is for, how the Game designer finds a Rating duel run on it, and how its Rating pairs are shown, grouped, and watched, so that the Game designer sees for themselves where a Combat rating is right and where it is not. |
| CSCR | [Campaign Screen](../specs/design/ui/screens/campaign-screen.md) | What the Campaign screen of the graphical user interface is for, how the Player moves from one Detail view to another and back, and why its globe, its status bar, its Autopilot controls, and its Missions dialog show what they do. |
| CSIM | [Combat Simulator](../specs/design/ui/screens/combat-simulator.md) | What the Combat simulator is for, which questions about a Tactical combat it answers, how a Combat map is chosen for one, why its Map view and its Combat panel work as they do, how its Map view draws the Pieces, the Combatants, the Blasts, and the marks of a fight, and what the Demolition simulator is for. |
| CVIEW | [Charts View](../specs/design/ui/screens/charts-view.md) | What the Charts View of the Campaign screen is for, and which question of the Player each chart answers. |
| GUI | [Graphical User Interface](../specs/design/ui/gui.md) | Which screens the graphical user interface has and what each is for, how all of them show progress, numbers, Attributes, Agents, Enemies, and Mission sites, and why, what its settings and developer tools are for, and what the Rank GDRs mean. |
| HVIEW | [History View](../specs/design/ui/screens/history-view.md) | What the History View of the Campaign screen is for, and what it tells the Player of each Turn. |
| LVIEW | [Leads View](../specs/design/ui/screens/leads-view.md) | What the Leads View of the Campaign screen is for, and why it shows Leads and the Agents who may investigate them the way it does. |
| MAPED | [Combat Map Editor](../specs/design/ui/screens/combat-map-editor.md) | What the Map editor of the Combat simulator is for, what a Custom Combat map is and how it becomes content, and why Brushes, Strokes, Regions, and Stamps change a Combat map the way they do. |
| MENU | [Main Menu](../specs/design/ui/screens/main-menu.md) | What the Main menu screen of the graphical user interface is for, and why it offers Campaigns, Campaign saves, and the simulators the way it does. |
| MSCR | [Mission Screen](../specs/design/ui/screens/mission-screen.md) | What the Mission screen is for, what of the Combat simulator it has and what it leaves out, and what it tells the Player of the Enemies. |
| MUSIC | [Music](../specs/design/ui/music.md) | What the music of the graphical user interface is for and how it should feel, what the Soundtrack is and how a Track is added to it, when music plays, and what the Player decides about it. |
| MVIEW | [Missions View](../specs/design/ui/screens/missions-view.md) | What the Missions View of the Campaign screen is for, what its Deploy grid is, and why it shows Mission sites, their Combat maps, teams, and the Items open to a team the way it does. |
| OSIM | [One-on-one Simulator](../specs/design/ui/screens/one-on-one-simulator.md) | What the One-on-one simulator is for, how the two Combatants are set up on it, and what stands beside what, so that who is better and why read together. |
| PCAT | [Piece Catalogue](../specs/design/ui/screens/piece-catalogue.md) | What the Piece catalogue of the Combat simulator is for, what a kind of Piece is set against in it, and why a Piece is broken there as in a fight. |
| QSIM | [Quick Combat Simulator](../specs/design/ui/screens/quick-combat-simulator.md) | What the Quick combat simulator is for, why it stands apart from a Campaign, what it shares with the rest of the Combat simulator, how the teams it sets against each other come about, and what it tells of many Quick combats of the same teams. |
| SITP | [Situation Panel](../specs/design/ui/screens/situation-panel.md) | What the Situation panel of the Campaign screen keeps in the Player's view, and why. |
| SOUNDS | [Sounds](../specs/design/ui/sounds.md) | What the short sounds of the graphical user interface are for and how they should feel, what each Sound of the Sound set means, and when a Sound is worth playing and when not. |
| SSIM | [Shooting Simulator](../specs/design/ui/screens/shooting-simulator.md) | What the Shooting simulator is for, what it keeps the same so that shots compare, which questions about the Firing cone and the Hit chance each of its parts answers, and how tuned values become content. |
| STVIEW | [Storage View](../specs/design/ui/screens/storage-view.md) | What the Storage View of the Campaign screen is for, why it hides some Items, and why buying and selling are one trade. |
| TREC | [Tactical Recordings](../specs/design/ui/tactical-recordings.md) | What the game keeps of a Tactical combat by itself, what a Flag and a Cut-out are for, how the Game designer, and whoever works on the Tactical AI for them, come back to one moment of a fight, and where both find everything that was played for the Game designer. |
| TRVIEW | [Turn Report View](../specs/design/ui/screens/turn-report-view.md) | What the Turn Report View of the Campaign screen is for, why it orders what an Advance turn did the way it does, and how the Player learns from it how the fight of a Mission went and who has become better. |
| TSIM | [Tactics Simulator](../specs/design/ui/screens/tactics-simulator.md) | What the Tactics simulator is for, what a Drill keeps simple so that one behaviour shows, and what can be read back of the Tacticians. |
| TSUITE | [Test Suite Screen](../specs/design/ui/screens/test-suite-screen.md) | What the Test suite screen is for, what the Tactical AI test suite consists of, and what makes a fight that is watched on the screen the very fight that was judged. |
| TSUM | [Turn Summary](../specs/design/ui/screens/turn-summary.md) | What the Turn summary dialog of the Campaign screen is for, what a Summary event is, when the Turn summary is shown and why, and what the Special events are for and what the SpecialEvent GDRs mean. |
| TUTOR | [Tutorials](../specs/design/ui/tutorials.md) | How and why the graphical user interface teaches the Player: what the Tutorial intro and the Tutorial bubbles are for and how they should feel, when a Tutorial bubble is there, what the TutorialBubble GDRs mean, and where one may stand. |
| UVIEW | [Upgrades View](../specs/design/ui/screens/upgrades-view.md) | What the Upgrades View of the Campaign screen is for, and what it tells the Player of an Upgrade. |
| VALUES | [Values Screen](../specs/design/ui/screens/values-screen.md) | What the Values screen is for, why it shows the values of the game beside what follows from them, how it shows what a team is worth at every kind of Mission site, and how another formula of the Combat rating is tried on it. |
| VIS | [Visual Design](../specs/design/ui/visual-design.md) | How the graphical user interface looks: its visual direction, Design tokens, and the styling of its components and charts. |

## Autopilot AIs

| ID | Document | Owns |
| --- | --- | --- |
| AIEXPECT | [Autopilot AI Expectations](../specs/design/autopilot-ais/autopilot-ai-expectations.md) | How well the Basic Autopilot AI must play and why, with which odds the game tells the player that a team is good enough to be sent, and how the Game designer judges both. |
| BASICAI | [Basic Autopilot AI](../specs/design/autopilot-ais/basic-autopilot-ai.md) | What the Basic Autopilot AI pursues in a Campaign, which roles it gives its Agents, what it weighs when it deploys, researches, and buys, and what each Tuning parameter it is built with means. |

## Mandatory

| ID | Document | Owns |
| --- | --- | --- |
| BALANCE | [Balancing](../specs/implementation/mandatory/balancing.md) | What an agent may measure, try out, and change of the balance of the game, how the Game designer approves it, and where the results go. |
| BPASS | [Balance Pass](../specs/implementation/mandatory/balance-pass.md) | When the game is balanced, through which steps the Game designer and an agent bring it there, by which Combats and Campaigns that is measured, who chooses the Combat setups, how the agent itself is checked, and what a Balance pass keeps in its audit log. |
| BREP | [Balance Report](../specs/implementation/mandatory/balance-report.md) | What the agent reports to the Game designer in a Balance pass: the parts of the report and their order, its charts, how its suggestions are written, and in which forms it is kept. |
| CREVAL | [Combat Rating Evaluation](../specs/implementation/mandatory/combat-rating-evaluation.md) | How it is found out whether the Combat rating of a Weapon, an Armor, an Explosive, or a Combatant is right: by which fights of one against one, on which ground, what both do in them, and how their wins are counted. |
| CRPASS | [Combat Rating Pass](../specs/implementation/mandatory/combat-rating-pass.md) | Through which steps the formula of the Combat rating is judged and made right while the rest of the game stays as it is, how it is told whether the formula is wrong or something else in the game, and how another formula is tried. |
| CTEST | [Campaign Tests](../specs/implementation/mandatory/campaign-tests.md) | How much play an automated test or a verification run of an Implementation may simulate with an Autopilot AI, and what it may check. |
| LICENSE | [Implementation License](../specs/implementation/mandatory/implementation-license.md) | The license under which each Implementation is published, and the files that state it. |
| PLACE | [Implementation Placement](../specs/implementation/mandatory/implementation-placement.md) | Where each implementation and everything it needs reside, relative to the Spec repo, and which parts of it have a folder of their own. |
| RBASIS | [Result Basis](../specs/implementation/mandatory/result-basis.md) | Which Campaign modes and which Combat modes there are when something is measured or estimated, which step of a Balance pass uses which of them and what for, and how every result says which ones it rests on. |
| REUSE | [Rule Reuse](../specs/implementation/mandatory/rule-reuse.md) | That each Developer tool runs the code that play runs, that a rule which another rule reads runs as one implementation, and the tests that show it. |
| TAITEST | [Tactical AI Tests](../specs/implementation/mandatory/tactical-ai-tests.md) | How the Tactical AI of an Implementation is judged: by which fights, in which order, when, and how a fight is added once the Tactical AI does something wrong that none of them shows. |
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
| AISTUDY5 | [Basic Autopilot AI Study, 2026-12-31, Armor, idle money, and bankruptcy](../specs/implementation/autopilot-studies/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md) | What the study of 2026-12-31 found about three faults that the first Balance report had named, i.e. that the Basic Autopilot AI hardly ever buys an Armor, that it leaves money idle, and that it goes bankrupt: their causes, each form of each repair with what came of it, and the one repair that is in the game. |
| BPSTUDY1 | [Balance Pass Audit Log, 2026-12-29](../specs/implementation/autopilot-studies/balance-pass-2026-12-29.md) | What came of the first Balance pass, which is given up, and what its Balance report of 2026-12-29 measured of the game with unchanged values: how far it was from its Balance targets and why, how well the Combat rating and the Odds of a Mission foretold the winner, which changes the agent suggests, and where the time went. |
| BPSTUDY2 | [Balance Pass Audit Log, 2026-12-31](../specs/implementation/autopilot-studies/balance-pass-2026-12-31.md) | What came of the second Balance pass, and what its Balance report of 2026-12-31 measured of the game: how far it was from its Balance targets and why, what the changes since the first Balance report had brought, which further changes the agent suggests, and where the time went. |
| BPSTUDY3 | [Balance Pass Audit Log, 2027-01-01](../specs/implementation/autopilot-studies/balance-pass-2027-01-01.md) | What came of the first Combat rating pass, and what its Balance report of 2027-01-01 measured: how often whatever is rated higher or costs more also wins more, and why it sometimes does not, which Attributes help in no Rating duel, and what the agent suggests. |
