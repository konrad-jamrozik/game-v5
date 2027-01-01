# TODOs

| Metadata    | Value                                                                                 |
| ----------- | ------------------------------------------------------------------------------------- |
| Spec ID     | TODOS                                                                                 |
| Family      | Process                                                                               |
| Audience    | Game designer                                                                         |
| Owns        | Everything that is still to be done or decided, and where each part of it is written. |
| Conventions | [Specification Conventions](../conventions/spec-conventions.md)                       |

# Overview

This is the one place to look for everything that is still open in the game, and first of all for what waits for the Game designer.

A command gathers the list below, so it is never out of date. It leads to two kinds of open work:

- **Set-aside tasks:** the sections after the list. Each is a piece of [work that was set aside](../conventions/spec-conventions.md#set-aside-tasks), with the T3 thread it came from.
- **TODOs:** what a specification does not say yet. Each stands in the specification that it belongs to.

<!-- generated:todo-list:start -->

_Generated from the Set-aside tasks below and from the TODOs of all specifications by `npm run docs:generate`; do not edit between the markers._

# What waits for the Game designer

18 Set-aside tasks and 12 TODOs go on only after the Game designer has decided or tried something.

## Tasks

| Task | What the Game designer does | Added |
| --- | --- | --- |
| [Move what the tools do out of the UI specifications](#move-what-the-tools-do-out-of-the-ui-specifications) | Says whether five more documents are split, question Z | 2026-12-31 |
| [Give the specifications the visuals of the artifacts](#give-the-specifications-the-visuals-of-the-artifacts) | Looks at the upgraded pages, says what they want changed, and whether it goes on | 2026-12-29 |
| [Decide what becomes of the page with the Tactical AI tests in pictures](#decide-what-becomes-of-the-page-with-the-tactical-ai-tests-in-pictures) | Chooses one of three ways | 2026-12-30 |
| [Look over what was built in late December](#look-over-what-was-built-in-late-december) | Tries out the Combat maps, the Flag, and the development tools, and decides about the Match-ups | 2026-12-29 |
| [Answer the small open offers](#answer-the-small-open-offers) | Says yes or no to each of five offers | 2026-12-29 |
| [Settle the open decisions from slimming the specifications](#settle-the-open-decisions-from-slimming-the-specifications) | Decides what still stands of the 14 decisions of a page, once an agent has checked them again | 2026-11-24 |
| [Let a quick shooter pay a smaller Shot cost](#let-a-quick-shooter-pay-a-smaller-shot-cost) | Says which Attribute makes a shot cheaper, and which part of it | 2026-12-23 |
| [Give the Tactical AI another design for real-time fights](#give-the-tactical-ai-another-design-for-real-time-fights) | Decides whether Turn-based stays and whether steps 1 and 2 begin | 2026-12-25 |
| [Tune the Turn-based Tactical combat](#tune-the-turn-based-tactical-combat) | Plays a Turn-based Tactical combat and says how it feels | 2026-12-23 |
| [Specify the Balance report and open it on the Values screen](#specify-the-balance-report-and-open-it-on-the-values-screen) | Says whether the Balance Report specification is right | 2026-12-29 |
| [Balance the Campaign with Tactical combat](#balance-the-campaign-with-tactical-combat) | Answers the ten questions below | 2026-12-28 |
| [Make the Combats of the game simpler than those of the simulators](#make-the-combats-of-the-game-simpler-than-those-of-the-simulators) | Looks at a Tactical combat at the size of the Reference window and names what is to go | 2026-12-29 |
| [Let Agents grow apart from one another](#let-agents-grow-apart-from-one-another) | Says what an Agent is to get better at, and by what | 2026-12-27 |
| [Add augmentations that raise Attributes](#add-augmentations-that-raise-attributes) | Says which augmentations there are and what they cost | 2026-12-30 |
| [Add Motion to panels and dialogs](#add-motion-to-panels-and-dialogs) | Tries the variants on the page "Motion Lab" and chooses one for each part of the screen | 2026-12-01 |
| [Decide the future of the Prologue](#decide-the-future-of-the-prologue) | Says whether one of two options is worked out | 2026-12-01 |
| [Decide whether to raise the art of the Quick combat replay](#decide-whether-to-raise-the-art-of-the-quick-combat-replay) | Drops this work or says what it is for | 2026-12-01 |
| [Write one art bible for images, Sounds and music](#write-one-art-bible-for-images-sounds-and-music) | Raises it again once they have decided on the art direction | 2026-12-01 |

## Decisions in the specifications

- [Autopilot](../../design/foundation/autopilot.md#todos): Define how an Autopilot AI becomes available beyond those the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) offers, e.g. whether the player can register one.
- [Configuration](../../design/foundation/configuration.md#todos): Define the inventory of Campaign configuration values that are adjustable during play, e.g. the values representing difficulty, and the Mechanics specification that introduces each. The values that exist so far, i.e. [starting money and starting funding](../../design/mechanics/economy-and-upgrades.md#campaign-configuration-values) and the [Prologue](../../design/mechanics/turn-advancement.md#prologue), are all fixed after Campaign creation, so none is adjustable during play.
- [Developer Access](../../design/foundation/developer-access.md#todos): Define the terms of the [Inspection contract](../../design/foundation/developer-access.md#inspection-contract) without duplicating shared definitions, and add them to the Glossary.
- [Developer Access](../../design/foundation/developer-access.md#todos): State which further [Player cheat actions](../../design/foundation/developer-access.md#player-cheat-actions) are needed beyond adding money and adding Agents.
- [Leads and Progression](../../design/mechanics/leads-and-progression.md#todos): Decide whether the [Turn report](../../design/foundation/campaign-state.md#glossary) holds the Faction that a Lead's completion made Eliminated, and the Campaign that a Lead's completion won, as it holds both for a Won Mission; today the player learns of them only from the Faction and from the [Campaign ending](../../design/mechanics/domain-model.md#campaign-standing).
- [One-on-one Simulator](../../design/ui/screens/one-on-one-simulator.md#todos): Whether a Duel can be watched on a [Map view](../../design/ui/screens/combat-simulator.md#glossary), as a fight of the [Test Suite Screen](../../design/ui/screens/test-suite-screen.md) is, so that the Game designer sees why a count came out as it did.
- [Values Screen](../../design/ui/screens/values-screen.md#todos): Which more drawings with sliders from earlier pages come to the Values screen:
- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos): AT, a better promise for the Combat rating. [The formula of how often a side should win](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth--combats-that-the-side-should-win) promises 50 wins of 100 to a team with the same Combat rating as the Enemies. In the kept Odds sample `o-d4o0` teams within 5% of that won 27 of 100, and a team needed 1.3 times their Combat rating to win every second Combat. Shall the formula become (S ÷ 1.3)⁴ ÷ (1 + (S ÷ 1.3)⁴)? Then [the largest gap](../../implementation/mandatory/balance-pass.md#combat-rating-largest-gap-in-points) falls from 27 points to 7 in the 567 Combats of the test, without any change to a Combat rating. The 1.3 was found in the other 2,293 Combats of that sample, so it is a number from fights. But it stands in no Combat rating and nothing in the game reads it, only the tools. The agent recommends yes.
- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos): AU, the exact numbers of a new [Balance target](../../implementation/mandatory/balance-pass.md#balance-targets), "what is rated higher wins more often". On 2026-12-31 the Game designer agreed to have it. The agent proposes for teams: sorted by their share of the Combat rating of the Enemies and divided into five groups of equal size, each group wins more often than the one below it. Today it would be met, with 7, 31, 58, 75, and 85 wins of 100. For Weapons, Armor, and Explosives: no pair in which the one that is rated higher wins less often in the [Match-ups](../../implementation/mandatory/balance-pass.md#match-ups).
- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos): AV, the exact numbers of a new [Balance target](../../implementation/mandatory/balance-pass.md#balance-targets), "of two Combatants, the one rated higher wins more often". On 2026-12-31 the Game designer asked for it: it has to hold on average, because one Combatant may be better in Stealth and worse in Throwing accuracy. The agent proposes [Duels](../../design/designer-tools/duels.md) of at least 200 different pairs, whose Attributes, Weapons, Armor, and Explosives differ, and who swap places, so that neither the ground nor the side decides. The pairs are sorted by how many times the higher Combat rating is the lower one, and divided into five groups of equal size. The one rated higher wins more than half in every group but the lowest, and each group wins more often than the one below it. A single pair may go the other way. How much more often they should win gets a number only after the first measurement, because [the formula of today](../../design/mechanics/combat.md#what-a-higher-combat-rating-is-worth--combats-that-the-side-should-win) was made for teams. The agent recommends yes.
- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos): AW, the [Combat setups](../../implementation/mandatory/balance-pass.md#combat-setups) of these Duels. Today a [Duel](../../design/designer-tools/duels.md#glossary) is fought on [bare ground](../../design/designer-tools/duels.md#ground), where the two begin facing each other, so Stealth is worth next to nothing. The agent proposes five Combat setups that count the same: facing each other in the open; both behind cover, with Explosives; one coming from the side or from behind, with cover on the way, and then the other; through rooms and [Doors](../../design/mechanics/tactical-combat.md#pieces); and three alike on each side after a long way, for Endurance and Willpower. A check belongs to them: each of the [twelve Attributes](../../design/mechanics/attributes.md#the-twelve-attributes), raised alone by two levels, has to win more often in at least one of them. The results are also told for each Combat setup and each [Attribute](../../design/mechanics/attributes.md#glossary), so that one that is rated wrongly shows. The agent recommends yes.
- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos): AX, whether the Tactical AI is to learn to use Stealth when the check of AW shows that Stealth hardly helps. The rules reward it, since each level more lets a Combatant come [2 Tiles nearer](../../design/mechanics/tactical-detection.md#tacticaldetectionparameters) before they are noticed. But the Tactical AI never reads the Stealth of anybody, and [nobody holds their fire until an opponent is near](../../design/mechanics/tactical-ai.md#strengths-and-weaknesses). So the Duels could call Stealth worthless only because it is played badly. It would be learned by [Tactical AI Tests](../../implementation/mandatory/tactical-ai-tests.md) first. The agent recommends yes.

# What waits for something else

These Set-aside tasks need nothing from the Game designer at the moment.

| Task | Waits for | Added |
| --- | --- | --- |
| [Bring the combat terms closer to military usage](#bring-the-combat-terms-closer-to-military-usage) | [Balance the Campaign with Tactical combat](#balance-the-campaign-with-tactical-combat) | 2026-12-29 |
| [Design a Faction suppression mechanic](#design-a-faction-suppression-mechanic) | [Balance the Campaign with Tactical combat](#balance-the-campaign-with-tactical-combat) | 2026-11-27 |
| [Make large Tactical combats faster without a screen](#make-large-tactical-combats-faster-without-a-screen) | [Balance the Campaign with Tactical combat](#balance-the-campaign-with-tactical-combat) | 2026-12-27 |
| [Let the agent balance the game alone](#let-the-agent-balance-the-game-alone) | [Balance the Campaign with Tactical combat](#balance-the-campaign-with-tactical-combat) | 2026-12-29 |

# What the specifications leave for later

68 TODOs are planned for later and ask for no decision. Each stands in the specification that it belongs to.

## Conventions

- [Visual Conventions](../conventions/visual-conventions.md#todos)
  - Try-outs, whose source and check are missing in [Making a Visual](../conventions/visual-conventions.md#making-a-visual).
  - Results of formulas that a drawing takes from the code of the [Implementation](../conventions/spec-conventions.md#artifacts), in [Making a Visual](../conventions/visual-conventions.md#making-a-visual).

## Foundation

- [Configuration](../../design/foundation/configuration.md#todos)
  - Allow Campaign-specific overrides of Global configuration preferences, see [Global configuration](../../design/foundation/configuration.md#global-configuration).
  - Store a selected preset or Preset edits beyond the Session, e.g. a player-saved custom preset or a remembered last selection, see [Preset selection and edits](../../design/foundation/configuration.md#preset-selection-and-edits).

## Mechanics

- [Agent Recovery](../../design/mechanics/agent-recovery.md#todos)
  - Recovery that depends on the kind of attack that took an Agent's Health.
- [Agents](../../design/mechanics/agents-spec.md#todos)
  - Career statistics beyond Participation history and the [Service record](../../design/mechanics/agents-spec.md#service-record).
  - [Transit](../../design/mechanics/agents-spec.md#transit-rule) durations that differ between Assignments.
  - Selection among several [AgentArchetypes](../../design/mechanics/agents-spec.md#agentarchetype).
- [Attributes](../../design/mechanics/attributes.md#todos)
  - Attacks on the mind, which Willpower resists.
- [Compendium](../../design/mechanics/compendium.md#todos)
  - Values of the current Campaign in an article, e.g. a rate after the Agency's Upgrades. Affects [Placeholders](../../design/mechanics/compendium.md#placeholders).
  - A way to keep one mention of an Article term from becoming an Article link. Affects [Article links](../../design/mechanics/compendium.md#article-links).
- [Economy and Upgrades](../../design/mechanics/economy-and-upgrades.md#todos)
  - Upgrade prices that rise with each [acquisition](../../design/mechanics/economy-and-upgrades.md#glossary).
  - Selling an [Upgrade](../../design/mechanics/economy-and-upgrades.md#upgrades).
  - Lowering a [cap](../../design/mechanics/economy-and-upgrades.md#agency-caps).
  - A refund on [dismissal](../../design/mechanics/economy-and-upgrades.md#dismissing-agents).
  - [Campaign configuration values](../../design/mechanics/economy-and-upgrades.md#campaign-configuration-values) of the Agency's economy that are adjustable during play.
- [Equipment](../../design/mechanics/equipment.md#todos)
  - Armor taken as spoils of war, e.g. a chance that an Enemy's Armor survives the fight.
- [Factions](../../design/mechanics/factions.md#todos)
  - Faction suppression of [Faction activity](../../design/mechanics/factions.md#faction-activity).
- [Investigations](../../design/mechanics/investigations.md#todos)
  - Selection among several [InvestigationArchetypes](../../design/mechanics/investigations.md#investigationarchetype).
- [Leads and Progression](../../design/mechanics/leads-and-progression.md#todos)
  - In [Lead availability](../../design/mechanics/leads-and-progression.md#lead-availability), Leads that expire and appear again while they are not investigated. The Game designer's notes are in [Lead repeatability](../../../design-notes/lead-repeatability.md).
  - Further Condition kinds that the `discovered_when` of a [Lead](../../design/mechanics/leads-and-progression.md#lead) may use, e.g. that the Agency holds an item.
  - Further [Effect kinds](../../design/foundation/effect-lists.md#glossary) for the [Completion effect](../../design/mechanics/leads-and-progression.md#completion-effect), e.g. a Lead completion that gives information, money, funding, Agent improvement, or a Campaign objective directly.
- [Missions](../../design/mechanics/missions.md#todos)
  - Faction suppression as one of the [Consequences](../../design/mechanics/missions.md#consequences) of a Mission or a Mission site.
  - A second attempt at a Mission site, as a transition of the [Mission site lifecycle](../../design/mechanics/missions.md#mission-site-lifecycle).
- [Panic and Endings](../../design/mechanics/panic-and-endings.md#todos)
  - Effects of Panic other than Defeat, e.g. an effect on funding, in [Panic and Campaign ending state](../../design/mechanics/panic-and-endings.md#panic-and-campaign-ending-state).
- [Tactical AI](../../design/mechanics/tactical-ai.md#todos)
  - Plans of several Fire teams that are made for each other, e.g. so that two of them go in at the same moment.
  - What a building offers, worked out from the Combat map, e.g. its rooms, its Doors, and the places from which each room is held or taken, and Combatants who go in as a team.
  - A command that whoever plays gives to a whole Fire team, e.g. to go round by the left, and for which its Team leader then settles the Jobs.
  - An [Explosive](../../design/mechanics/tactical-combat.md#blasts) that a Plan counts on, e.g. one that goes into a room before the Fire team does.
  - A personality of the Tactician of a side, which shapes the Stances of its Combatants and how boldly the side goes forward.
  - A Stance that engages from long range.
  - A Stance with which a Combatant waits unseen and holds their fire until an opponent is near.
  - How well a Combatant decides, as a value of the Combatant.
  - A Fire team that goes to look at a Contact while the rest of its side covers it, and a Combatant who goes round an opponent to strike them from behind.
  - The least Hit chance at which a decision gives the [Shoot](../../design/mechanics/tactical-combat.md#play). A decision gives it at any Hit chance, e.g. at one under 1%.
  - A Combatant who gets away from an Explosive under way, one who breaks a Piece to open a way or a [Line of fire](../../design/mechanics/tactical-combat.md#shots), and one who sets an Explosive.
  - A [Use explosive](../../design/mechanics/tactical-combat.md#play) weighed by where the Combatants will stand when its Explosive bursts. A decision weighs it by where they stand, so its Blast may harm one of its own side who has moved since.
- [Tactical Combat](../../design/mechanics/tactical-combat.md#todos)
  - A Combatant who lies prone.
  - A shot that goes through a Piece or a body, and a Voxel column that a shot breaks, e.g. the shot of a rail gun.
  - The look of a kind of Piece as a 3D model that the Game designer imports from Tripo as a glTF file, drawn over its Voxels.
- [Tactical Detection](../../design/mechanics/tactical-detection.md#todos)
  - A Combatant who knows only what they saw or heard themselves and what the others of their side told them.
  - Darkness and smoke, which hide a Combatant, and a light that shows the Combatant.
  - A Noise that tells only roughly where it came from.
- [Tactical Strain](../../design/mechanics/tactical-strain.md#todos)
  - Morale damage that an objective reached and the arrival of others of the side take off.
  - What becomes of an Unconscious [Enemy](../../design/mechanics/domain-model.md#combatants) whom the Agents leave with.

## Content

- [GDRs](../../design/content/gdrs.md#todos)
  - Faction suppression after a Won Mission. Affects [Faction activity](../../design/mechanics/factions.md#faction-activity) in Factions.
  - Partial success of a Lost Mission. Affects [Consequences](../../design/mechanics/missions.md#consequences) in Missions.
  - A Lead Deep state. Affects [Leads and Progression GDRs](../../design/content/gdrs.md#leads-and-progression-gdrs).

## UI

- [Autopilot Simulator](../../design/ui/screens/autopilot-simulator.md#todos)
  - A [Screenshot](../../design/ui/visual-design.md#glossary) of the Autopilot simulator.
- [Combat Simulator](../../design/ui/screens/combat-simulator.md#todos)
  - Making a new Combatant archetype in the setup, and not only changing one of the Game build.
  - A [Screenshot](../../design/ui/visual-design.md#glossary) of the Combat simulator.
  - A fight that stops by itself at the moments at which steering it is worth most, e.g. when an opponent comes into view or when a Combatant falls.
- [Compendium View](../../design/ui/screens/compendium-view.md#todos)
  - A picture of [Article art](../../design/ui/screens/compendium-view.md#glossary) for each article, in place of the placeholder, painted at twice the size it is shown at, so that it stays sharp on a display of twice the density.
  - Opening an article from elsewhere in the graphical user interface, e.g. from the word "exhaustion" in the Agents View.
  - Searching the text of articles as well as their displayed titles.
  - Values of the current [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) in a [Data sheet](../../design/ui/screens/compendium-view.md#subject-data-sheets), e.g. whether a Faction is Eliminated or how often an Upgrade was acquired.
- [Quick Combat Simulator](../../design/ui/screens/quick-combat-simulator.md#todos)
  - Limited [Ammo](../../design/mechanics/combat.md#ammo) in the Quick combat simulator, other than through a [Tactical setup seed](../../design/ui/screens/quick-combat-simulator.md#seed).
- [Tactical Recordings](../../design/ui/tactical-recordings.md#todos)
  - [Coming back to a fight](../../design/ui/tactical-recordings.md#coming-back-to-a-fight): a Tactical recording is also opened from its file, so that the Game designer can watch one that somebody sent them.
- [Tactics Simulator](../../design/ui/screens/tactics-simulator.md#todos)
  - A [Screenshot](../../design/ui/visual-design.md#glossary) of the Tactics simulator.
  - A Drill that the Game designer draws in the [Map editor](../../design/ui/screens/combat-map-editor.md#glossary) and saves.
- [Test Suite Screen](../../design/ui/screens/test-suite-screen.md#todos)
  - A [Screenshot](../../design/ui/visual-design.md#glossary) of the Test suite screen.
- [Turn Summary](../../design/ui/screens/turn-summary.md#todos)
  - A picture of [Event art](../../design/ui/screens/turn-summary.md#glossary) for each kind of Summary event, in place of the placeholder, painted at twice the size it is shown at, so that it stays sharp on a display of twice the density.
- [Tutorials](../../design/ui/tutorials.md#todos)
  - Tutorial bubbles for the [Detail views](../../design/ui/gui.md#glossary) other than the Agents View.

## Mandatory

- [Balance Pass](../../implementation/mandatory/balance-pass.md#todos)
  - The command of a Balance pass never has the Tactical combats fought in which one side always hits. It is to have them fought in step 5 when something about fights has changed, as [Limit cases](../../implementation/mandatory/balance-pass.md#limit-cases) says. Until then only `npm run balance:limits -- --always-hit` does.
- [Balance Report](../../implementation/mandatory/balance-report.md#todos)
  - The data of the report and the command that builds the page, in [Forms of the report](../../implementation/mandatory/balance-report.md#forms-of-the-report). Until then, the agent writes both by hand.
  - Suggestions as Variants, in [Suggestions](../../implementation/mandatory/balance-report.md#suggestions).
  - A Balance report that opens on the Values screen, in [Charts](../../implementation/mandatory/balance-report.md#charts) and in [Forms of the report](../../implementation/mandatory/balance-report.md#forms-of-the-report).
  - The part for each Variant, in [Variants that were tried](../../implementation/mandatory/balance-report.md#variants-that-were-tried).

<!-- generated:todo-list:end -->

# Move what the tools do out of the UI specifications

- Added: 2026-12-31 01:20 PST
- T3 thread: Pending plans and to-dos
- T3 thread ID: `09c52429-96f7-4471-bdd9-f3d196e26566`
- Waits for: the Game designer, who says whether five more documents are split, question Z

On 2026-12-31 the Game designer saw the formulas of the Campaign estimator under UI and called it a mistake: UI is to talk only about UI. The [Campaign Estimator](../../design/designer-tools/campaign-estimator.md) has moved to the Family Designer Tools since then, and [the rule](../conventions/spec-conventions.md#a-screen-and-what-it-shows) says which side of a tool stands where. An agent then held the other documents under UI against that rule, and these break it too:

| Document under UI | What in it is not about UI | Where the agent would put it |
| --- | --- | --- |
| [Tactical Recordings](../../design/ui/tactical-recordings.md) | All of it: what is kept of a fight, what a Flag and a Cut-out are, and the folder | The whole document in Designer Tools |
| [Autopilot Simulator](../../design/ui/screens/autopilot-simulator.md) | What an Autopilot run, a Launch, a Speed-up, and a What-if are, and how they are played, named, and kept | A new document Autopilot Runs in Designer Tools |
| [Test Suite Screen](../../design/ui/screens/test-suite-screen.md) | What a Tactical AI test, a Test tier, a Test expectation, and a Test run are, and how a Test run is kept | A new document Tactical AI Test Suite in Designer Tools |
| [Values Screen](../../design/ui/screens/values-screen.md) | What a Match-up is, and how it is measured how well the winner is foretold | A new document Match-ups in Designer Tools |
| [Tactics Simulator](../../design/ui/screens/tactics-simulator.md) | What a Drill is, and what makes one good | A new document Drills in Designer Tools |

Each screen keeps its document, which then says only what is seen there and why. The words move as they are, and no rule changes. One effect is that [Autopilot AI Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md) no longer builds on a screen, which the [table of Families](../conventions/spec-conventions.md#specification-kinds-and-families) does not allow.

It was not done at once because it takes five documents apart and makes four new ones, and because about 250 comments in the code of the Implementation name sections of these documents, which have to follow.

The [Completion estimate](../../design/ui/gui.md#completion-estimate) of the GUI has a small table of formulas as well. The agent would leave it, because only the GUI works it out and no tool does.

Finished when no document under UI says how something comes about that is no UI, every link and every comment leads to the new place, and each old address on the pages leads on to the new one.

# Give the specifications the visuals of the artifacts

- Added: 2026-12-29 23:30 PST
- T3 thread: HTML spec visual upgrade
- T3 thread ID: `0475fe3b-cb99-427c-acce-cfaab224c9a0`
- Waits for: the Game designer, who looks at the upgraded pages, says what they want changed, and whether it goes on

Bring the drawings, charts, and tables that the Game designer liked on the agent's claude.ai pages into the specifications that were written from those pages, as [Visual Conventions](../conventions/visual-conventions.md) says. The content comes from the specification of today, because the pages may be out of date, and only the visuals come from the page. A specification that never had such a page stays as it is.

The plan is on the page "Visual specs plan", <https://claude.ai/artifact/SA3PQEbdfaECZkMh4UAEkL>. It names 24 specifications, in five steps, and says for each from which page its visuals come and what in them has to be renewed. On 2026-12-30 the Game designer approved its four decisions, the groundwork, and step 1. Both are done: Visual Conventions, the pages at <https://konrad-jamrozik.github.io/game-v5/>, and [Balance Pass](../../implementation/mandatory/balance-pass.md) with its first study.

Now the Game designer looks at these pages, and says what they want changed and whether it goes on. Nothing more is upgraded before that. These steps are left:

1. Attributes, Tactical Detection, Tactical Strain, Agents, and Visual Design. The Game designer likes the pages "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, and "Detection redesign", <https://claude.ai/artifact/5wZPPEEAtanf4N2NXEq5D2>, most of all. This step is the first to need try-outs, results of formulas that a command takes from the code of the Implementation, and colours for the levels of an Attribute and for the two sides of a fight, which belong in Visual Design.
2. Tactical Combat, Tactical AI, and Missions.
3. Basic Autopilot AI, Domain Model, Effect Lists, Turn Advancement, Configuration, Engine Contract, and Odds of a Mission.
4. Values Screen, Campaign Estimator, Combat Simulator, Tactical Recordings, Agents View, Tutorials, and Performance Log.

Finished when every specification that the plan names is upgraded.

# Decide what becomes of the page with the Tactical AI tests in pictures

- Added: 2026-12-30 03:06 PST
- T3 thread: HTML spec visual upgrade
- T3 thread ID: `0475fe3b-cb99-427c-acce-cfaab224c9a0`
- Waits for: the Game designer, who chooses one of three ways

The page [Tactical AI tests in pictures](../../../tactical-ai-tests.html) is in use: [Tactical AI Tests](../../implementation/mandatory/tactical-ai-tests.md) leads to it, and `npm run ai:test:draw` in `game-v5-impl-web` writes it. It draws and explains each test, and leads to its fight in the game. But it is older than the Specification pages and does not fit among them:

- The menu of the pages does not list it.
- Its link back to Tactical AI Tests leads to a Markdown file, which the site does not have, so it is broken there.
- It has colours and typefaces of its own instead of those of [Visual Conventions](../conventions/visual-conventions.md).

The Game designer decides between three ways:

1. Its drawings and explanations move into Tactical AI Tests, and the page goes. The agent suggests this one, because everything about the tests is then in one place.
2. The page stays, with the common look, a right link, and a place in the menu.
3. The page goes without a replacement, and only the picture of all tests stays.

Finished when the chosen way is carried out, in the command that writes the page too.

# Bring the combat terms closer to military usage

- Added: 2026-12-29 23:30 PST
- T3 thread: Game terms vs military terms
- T3 thread ID: `c5944f79-ea19-4147-84e1-036f96b25baf`
- Waits for: the task "Balance the Campaign with Tactical combat"

Rename the combat terms that a military reader would misunderstand, and define the ones that are missing. The page "Military terms review", <https://claude.ai/artifact/MDyTS86xS7EKqWAzALzdVj>, compares the Glossaries with manuals of the US Army and the NATO glossary, and says what speaks against each change and how large it is. On 2026-12-27 the Game designer left this out of the integration of Tactical combat for the time being, as its step 10.

The page recommends seven renames:

| Now      | Proposed                                        |
| -------- | ----------------------------------------------- |
| Ducking  | Suppressed, which is a Prohibited synonym today |
| Pin      | Suppress                                        |
| Go round | Flank                                           |
| Go in    | Assault                                         |
| Watch    | Overwatch                                       |
| Stance   | Standing order                                  |
| Volley   | Shot process                                    |

It also recommends three new terms: Cover, Concealment, and Bound.

Open questions for the Game designer:

- **AC:** whether the first five renames and the three new terms are done, as one change. The page and the agent recommend yes. On 2026-12-31 the Game designer postponed this. It should come before the Tactical AI is worked on, whose code uses nearly all of these terms.
- Whether Stance becomes Standing order. It is the largest rename, with about 36 mentions in the specifications and up to 40 files of the Implementation.
- Whether Volley becomes Shot process, which is more accurate but sounds dry.
- Whether Cautious step becomes Glide step. The thread recommends to keep Cautious step.
- Whether any of the other four optional changes of the page is wanted, e.g. Full auto to Automatic fire.

Finished when the Game designer has decided about each, and the specifications, the game data, and the Implementation use the chosen terms.

# Look over what was built in late December

- Added: 2026-12-29 23:30 PST
- T3 thread: Simulator tooling cleanup
- T3 thread ID: `1d1f503f-7601-4bb6-b847-31a000e8c126`
- Waits for: the Game designer, who tries out the Combat maps, the Flag, and the development tools, and decides about the Match-ups

The Game designer looks over what agents built and decided alone between 2026-12-27 and 2026-12-29. An agent cannot do this for them, and only carries out what they want changed:

- **The 21 Combat maps:** play a Campaign, fight on them, and say whether they are right. What was built is on the page "Tactical combat integration plan", <https://claude.ai/artifact/DibwgaBKHApbrfthiBUz7Y>, with what the agent chose under "What I chose for you while I built".
- **The first Flag:** press F9 in a fight at a moment that they dislike, with Dev mode on. The agent makes a Tactical AI test of it.
- **The development tools:** the page "Development tools review", <https://claude.ai/artifact/23np5FAptYogKiY7AEicoF>, says which tools to open first and numbers 127 decisions of the agent. On 2026-12-29 nothing was marked on it yet.
- **The Match-ups:** say whether to fight them during one night, 4 to 5 hours for about 1,700 teams, after a look at the teams on the same page. They tell whether the Weapon, Armor, or Explosive that costs more also wins more often. They need an approved Balancing request. The other run that the page asks for is no longer needed, because the first Balance pass played the Limit cases and the Campaigns.

Finished when the Game designer has said what they want changed, or that it stays as it is, for each of the four.

# Answer the small open offers

- Added: 2026-12-29 23:30 PST
- T3 thread: Pending plans and to-dos
- T3 thread ID: `09c52429-96f7-4471-bdd9-f3d196e26566`
- Waits for: the Game designer, who says yes or no to each of five offers

Agents offered each of the following at the end of a T3 thread, and the Game designer has not answered yet. Each needs only a yes or a no, and is small enough for one change:

- **Show in the game which Tiles a Combatant weighed** in their last decision, each with the value of the best that they could do there, and a list of their best options. Today only the command `npm run ai:look` tells it. From the thread "Agent tooltip activity and gear", ID `c6c87c58-ff71-40ea-a0e8-14e11b85135a`.
- **Count more as cover in the Tactical AI tests:** the limit on stopping in plain sight counts cover only when it hides about two thirds of the body, so sandbags never count. The offer is to count half of the body. It applies to every test, so others may start to fail. From the same thread.
- **Show Time Units on the Test suite screen** in place of Combat rounds in the Simultaneous Combat mode. From the same thread.
- **Correct the label "If lost or expired"** in the Missions View. It suggests that both cost the same, but a Lost Mission usually costs less than an Expired one. From the thread "Compendium full formulas", ID `5008fb1a-ff53-4c0d-8ce5-86b96e48ec55`.
- **Add two invariants to the specifications:** an opponent of whom a side has no Contact changes nothing that this side decides; and the same setup, seed, and inputs always give the same Tactical combat. From the thread "Reducing Game Spec to High-Level", ID `2abd1f07-d3c5-4279-931a-8b79efa72072`.

Remove each one from this list once it is done or declined. Finished when none is left.

# Settle the open decisions from slimming the specifications

- Added: 2026-11-24 22:21 PST
- T3 thread: Merging Spec and Code Repositories
- T3 thread ID: `82296efa-3238-472a-9f0e-8ceb41fe87d2`
- Waits for: the Game designer, who decides what still stands of the 14 decisions of a page, once an agent has checked them again

Settle the open decisions left from slimming the specifications. The 14 decisions the code cannot settle are on the page "Fourteen open specification decisions", <https://claude.ai/artifact/PDobEiPRZ1Vvh3Gr6ix6Ru>, each with a recommendation. The page is of 2026-11-23, i.e. older than the cut of the Design specifications of 2026-12-18 and than Attributes in the Campaign, so check first whether each decision still stands, e.g. decision 36 is about Combat experience, which no Design specification mentions any more. Two changes are recommended, still stand, and are not yet applied:

- GDRs: say that each Faction operation level is served by at least three MissionSiteArchetypes of kind response, rather than exactly three.
- GDRs: rename the heading "GDR catalog" to "Content intent".

# Design a Faction suppression mechanic

- Added: 2026-11-27 07:21 PST
- T3 thread: Autopilot Full Team Share Impact
- T3 thread ID: `3261ab9d-3d64-43b7-a059-cdfe14153942`
- Waits for: the task "Balance the Campaign with Tactical combat"

Design and add a Faction suppression mechanic, so that a player who presses a Faction early is not overrun by its first existential operation. The Autopilot studies of 2026-11-27 found that every existential defeat came from a level 5 operation at about Turn 150, when no Agency the AI could field rated more than about 100% of its 99 Enemies.

The Game designer's design: winning an Initiative Mission against a Faction delays that Faction's next escalation of its Faction activity level, e.g. by 1 Turn for `raid_safehouse`, 3 for `raid_outpost`, 10 for `raid_logistics_hub`, and 20 for `raid_regional_stronghold`. Each further win of the same MissionSiteArchetype against the same Faction delays less, so that a player cannot suppress a Faction indefinitely.

Open questions for the specification:

- How the delay shrinks with each repeated win, e.g. halving, and whether a delay of less than one Turn rounds to none.
- Whether the delays are GDR values of each MissionSiteArchetype of kind `initiative`, as the Game designer's numbers suggest.
- What the player sees, e.g. a Faction's "escalates no sooner than Turn N", since a delay the player cannot see is not one they can plan around.
- How it interacts with the Basic Autopilot AI, which already farms Won rungs to lower Panic, and with Operation level spacing, which already keeps level 5 operations 20 Turns apart.

Before designing it, look at the numbers again: the studies above are older than Tactical combat in the Campaign, and in the first Balance pass most Campaigns were lost to Panic, around Turn 146. That Balance pass also suggests to let the Factions grow more slowly, which serves the same purpose, so decide about both together. See "Balance the Campaign with Tactical combat".

Finished when Factions specifies the mechanic with its GDR values, the Implementation follows it, and a Balancing run shows whether existential defeats near Turn 150 fall.

# Let a quick shooter pay a smaller Shot cost

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`
- Waits for: the Game designer, who says which Attribute makes a shot cheaper, and which part of it

Let a Combatant who is very good at fast shooting pay less for their shots in a Turn-based Tactical combat, e.g. a Shot cost 10% smaller, and perhaps raise their weapon or aim sooner. In a Phase every Combatant has the same time, and today only their Steps take less when they are quick: a Shot cost depends on the Weapon and the Shot type alone. The Game designer postponed this because it was not clear whether there is an Attribute for it.

Open questions:

- Which Attribute makes a shot cheaper. E.g., Shooting accuracy already narrows the Firing cone and Reflexes already decide who makes a Reaction shot, so either would count twice, and a new Attribute would be the thirteenth.
- Whether the whole Shot cost shrinks, or only a part of it that stands for raising the weapon or for the Aim. The game data holds only the whole.

Finished when Tactical Combat says what makes a shot cheaper and the Implementation follows it.

# Give the Tactical AI another design for real-time fights

- Added: 2026-12-25 22:45 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`
- Waits for: the Game designer, who decides whether Turn-based stays and whether steps 1 and 2 begin

Change the design of the Tactical AI so that it passes its whole Test run in the Simultaneous Combat mode as well. On 2026-12-25 the Game designer decided to publish it before it did, since more tuning no longer brought it nearer. The T3 thread "Tactical AI design options" proposes what to change, on the page "Smarter Tactical AI", <https://claude.ai/artifact/A5h2LmAZTPWWrZoK1DMXMi>: above all, the Tactical AI should know the rooms, Doors, and windows of a building as places, and send teams in together.

What was found while the present Tactical AI was built:

- What a Combatant foresees is about right for the next 10 Time Units. For any later time they expect far too little danger.
- They expect every opponent behind cover to lean out or to get up. Only about a quarter of them do so within the next 60 Time Units.
- They choose a Strike and a Use explosive by estimates alone, without looking ahead at what comes of it.
- Each decision looks ahead at many shots, which takes long. So in a fight of more than 26 Combatants each of them weighs much less, and the slowest Time Units of the large fight of the Tactical combat benchmark still take longer than its Responsiveness target allows.

The page "Smarter Tactical AI" proposes six steps, in this order. One can stop after any of them. Steps 1 to 4 serve both Combat modes:

1. **A finer judge:** give every Tactical AI test a score, e.g. Agents lost, beside pass or fail, so that two versions can be told apart.
2. **Places for each building:** work them out in advance and draw them over the Combat map, so that the Game designer can correct them by eye before the Tactical AI uses them. Build them together with the stored places of "Make large Tactical combats faster without a screen".
3. **Doors and teams:** a team waits beside a Door, goes in together, and spreads out inside.
4. **How many are sent:** at least enough for the known Enemies, and at most as many as there are places.
5. **Trying Plans in the engine:** only in the Turn-based Combat mode, which alone has the time for it.
6. **A small learned judge of Plans:** last, because a first trial showed no benefit over a count of heads and health.

Open questions for the Game designer:

- Whether the Turn-based Combat mode stays. Step 5 depends on it.
- Whether to begin with steps 1 and 2.

Finished when the Tactical AI passes its whole Test run in both Combat modes and the large fight meets its Responsiveness target.

# Make large Tactical combats faster without a screen

- Added: 2026-12-27 20:25 PST
- T3 thread: Combat V2 headless slowdown
- T3 thread ID: `ed536eb0-aa6c-49bc-984e-9a0d8bd21f85`
- Waits for: the task "Balance the Campaign with Tactical combat"

Make a large Tactical combat that is fought to its end without a screen, as in an Autopilot run, take far less time. The page "Large fight speed estimate", <https://claude.ai/artifact/BkhvUcWomGGmtC5n8G8XmZ>, says where the time goes, lists 15 nested loops with their place in the code, estimates what each change saves, and says what is easy to get wrong. By its estimates, the large fight of the Tactical combat benchmark takes 17 s on one core today. All of it is worked out by math: nothing was measured for it and nothing is built.

What the page proposes, in this order:

- Profile one large fight, since the shares of the Tactical AI are only estimated. The Game designer wanted no such run so far, so ask first.
- Shorten the loops that change no decision, to about 12.5 s.
- Share what a side has worked out about the Combat map, and weigh stored places in place of every Tile, to about 8 s. The places are also part of "Give the Tactical AI another design for real-time fights", so build them once for both.
- Look only briefly at most options and play only the best two ahead, to about 3.8 s.
- Use WebAssembly only if that is not enough.

The Game designer decided on 2026-12-27 that the cores of the machine go to many Autopilot runs at once, one core for each, and that no single fight is split over several cores.

What it would save in a Balance pass, by the fights that were kept on 2026-12-29. The Combatants of both sides are counted together:

- **Campaigns:** hardly anything is known. Of the 262 Tactical combats of 12 Campaigns, 258 had at most 26 Combatants, and the estimates of the page hold only for larger ones. These 12 Campaigns take 6 minutes, and 200 Campaigns with Modeled odds, which fight nothing, take 1.5 minutes.
- **The Odds sample:** much. It took 3 hours, and 88% of that went into fights of more than 26 Combatants. If they all became faster like the one large fight of the page, it would take about 2.4 hours with the shorter loops, 1.7 with the stored places too, and 1 with the brief look too.

The shorter loops change no decision, so everything that was fought stays valid. The stored places and the brief look change what Combatants decide, so the Odds sample has to be fought anew after them.

On 2026-12-31 the Game designer set the bar for the Tactical AI that comes out of this: it does at least as well as the present one in the Test run and in real time.

Open question for the Game designer:

- **AD:** whether the agent does the first three points after the values of the Campaign are settled, i.e. in step 4 of "Balance the Campaign with Tactical combat", and may profile one large and one small fight for it. The agent recommends yes. Before that it would save next to nothing. On 2026-12-31 the Game designer postponed this.

Finished when the Game designer is content with how long the large fight takes without a screen, and the Tactical AI does at least as well as before in its Test run and in real time.

# Tune the Turn-based Tactical combat

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`
- Waits for: the Game designer, who plays a Turn-based Tactical combat and says how it feels

Tune the values of a Turn-based Tactical combat once the Game designer has played it on the Combat simulator. They were set so that its systems make sense together, and not so that a fight is balanced: how much harm a shot does, how much Composure damage it does, and how much Energy a Sprint step takes are the same as in a Simultaneous one. The values to look at first are `phase_time` and `reaction_lead` in `tactical_combat_parameters.yaml` and the `shot_costs` of each Weapon in `weapon_handlings.yaml`. The Tactical AI must still pass its Test run with whatever they become.

Finished when the Game designer is content with how a Turn-based Tactical combat plays, with the values in the game data.

# Specify the Balance report and open it on the Values screen

- Added: 2026-12-29 23:30 PST
- T3 thread: Quick vs tactical combat
- T3 thread ID: `5ffe6be4-9fa6-4f33-b9cd-a9e63a994b92`
- Waits for: the Game designer, who says whether the Balance Report specification is right

Specify how the agent reports in a Balance pass, and let the Game designer try out its suggestions, and Variants of their own, on the Values screen. The proposal is the page "From balance report to Variants", <https://claude.ai/artifact/VxaEeY4VUojGuGJBocxRLn>. On 2026-12-29 the Game designer decided that this comes before any suggestion of the first report is applied. On 2026-12-31 they postponed it until after the next Balance pass.

On 2026-12-30 the Game designer said yes to the questions G to L of that page:

- G: the workflow diagram is right. Later on the same day they had it joined with the five stages into the [Balance pass loop](../../implementation/mandatory/balance-pass.md#balance-pass-loop). What of it is not built yet stands in the steps 3 to 5 below.
- H: the report is specified as the first one is, and they review the details in [Balance Report](../../implementation/mandatory/balance-report.md).
- I: the report is kept as data from which a command builds the page.
- J: the charts stand on the tabs of the Values screen where they belong.
- K: their yes to a Variant of their own counts whatever the Permission level of its category is, as [Balancing](../../implementation/mandatory/balancing.md#balancing-request) says.
- L: a suggestion may bring along an assumption for the Campaign estimator, which is always shown as one.

Step 1 is done. Its review by the Game designer and the next Balance pass come before step 2. None of the steps needs a Balancing run:

1. Done on 2026-12-30: [Balance Report](../../implementation/mandatory/balance-report.md) specifies the report.
2. Keep the report as data, with a command that builds the page. Build the first report again and compare it with the example.
3. Turn nine of the eleven suggestions of the first report into Variants. The other two, the repair of the Basic Autopilot AI and no more shots at nobody, change code, so they cannot be Variants.
4. Open a report on the Values screen, with its Variants and its charts, the measured ones beside the estimated ones.
5. Keep a list of the Game designer's own Variants, with a tick for those that the next Balance pass tries out.
6. Let the Balancing request and the command of a Balance pass take these Variants, and give the report a part for each.

Finished when the Game designer can open a report on the Values screen, save a Variant of their own, and have the next Balance pass try it out.

# Balance the Campaign with Tactical combat

- Added: 2026-12-28 01:10 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`
- Waits for: the Game designer, who answers the ten questions below

Balance the whole Campaign, together with the Game designer, now that every Mission is a Tactical combat. The `balance-the-game` skill carries it out, as a [Balance pass](../../implementation/mandatory/balance-pass.md#balance-pass-loop). The first one only measured, and on 2026-12-30 the Game designer gave it up. The second one is open. [Its audit log](../../implementation/autopilot-studies/balance-pass-2026-12-31.md) says how far the game is from each Balance target and why, and [which changes the agent suggests](../../implementation/autopilot-studies/balance-pass-2026-12-31.md#suggested-changes).

The Game designer wants to help with the balance, so do not go on alone. No suggestion may be played before they have answered and have approved a new Balancing request. [The end of the audit log](../../implementation/autopilot-studies/balance-pass-2026-12-31.md#what-is-still-open) says for each question what a yes leads to and what the agent recommends:

- **AH:** Which suggestions may go into the next Balancing request?
- **AJ:** May the three things about Tactical combats wait, i.e. the laser rifle, the shots at nobody, and the exhaustion in the odds?
- **AK:** Shall half of the Agents still wear Armor after Turn 100?
- **AL:** Shall what an Upgrade does and the start of a Campaign get a Balance category of their own?
- **AM:** When does the Game designer plant a mistake?

Two more came up on 2026-12-31, when the Game designer asked why the Basic Autopilot AI leaves so many Agents idle. The agent counted it in the 600 kept Campaigns `2ipn`, `82qk`, and `91e2`, and played nothing:

- **AN:** May the next Balancing request begin with a repair of the Basic Autopilot AI, so that idle Agents research Leads and raid outposts again? Until Turn 150 it raids an outpost where it had already won only 0.14 times in a Campaign, although each such raid pays 4,000 money. In Turns 101 to 125 on average 23 of its 73 Agents are on Standby or in Training. It lets only one Lead that creates a Mission site be investigated at a time, and until about Turn 150 it puts 3 Agents on an Investigation. The agent recommends yes, and before any value is changed.
- **AO:** Is it on purpose that a Player can raid outposts for ever, for 4,000 money each? The agent recommends to keep it until the repair of AN shows how much it brings.

The Game designer answered question AI on 2026-12-31: no. Every part of a Combat rating is worked out by a formula from the game's own values, e.g. from the damage of a weapon. No number in it comes from fights, of an earlier Game build or of the present one, because both sides of a fight decide by the Combat rating when to retreat. Fights may only check it. Today the Combat rating of each weapon and of each Explosive, and what a level of each Attribute adds, still come from fights, as [Combat rating](../../design/mechanics/combat.md#combat-rating) says. So three questions take the place of AI. [Weapon rating formula](https://claude.ai/artifact/VtxGfr9CRRZXPeGNpexBuX) says for each what a yes leads to, and shows the formula, the changes, and how the weapons were compared:

- **AQ:** Shall the Combat rating of a weapon come from [the formula over all of its shooting values](https://claude.ai/artifact/VtxGfr9CRRZXPeGNpexBuX#formula)? The agent recommends yes, and will then propose formulas for the Explosives and the Attributes as well.
- **AR:** Are [the changes of the Laser pistol, the Laser rifle, and the Augmented laser rifle](https://claude.ai/artifact/VtxGfr9CRRZXPeGNpexBuX#changes) the right ones to try? The agent recommends yes. They take the place of what AJ says about the laser rifle.
- **AS:** May the agent have them fought in Match-ups, as [the Balancing request](https://claude.ai/artifact/VtxGfr9CRRZXPeGNpexBuX#as) says? The agent recommends yes.

The work goes on in this order:

1. The agent repairs the Basic Autopilot AI. Done on 2026-12-31: one of three repairs is in the game, as [the study](../../implementation/autopilot-studies/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md) tells.
2. The agent measures the game anew and writes the new Balance report. Done on 2026-12-31.
3. The Game designer chooses what is tried next, and this goes round until they accept a Variant, which then goes into the game through the `apply` skill.
4. Whatever changes how fights go comes together: the faster Tactical AI of "Make large Tactical combats faster without a screen", and the three things of question AJ. Then the Odds model and the Modeled aftermath learn anew once, and not after each of them.

Finished when every Balance target holds, or the Game designer is content without that, with the values in the game data.

# Let the agent balance the game alone

- Added: 2026-12-29 20:30 PST
- T3 thread: Quick vs tactical combat
- T3 thread ID: `5ffe6be4-9fa6-4f33-b9cd-a9e63a994b92`
- Waits for: the task "Balance the Campaign with Tactical combat"

Let the agent do more of a Balance pass alone, step by step, as [How far the agent is trusted](../../implementation/mandatory/balance-pass.md#how-far-the-agent-is-trusted) says. It begins after the next Balance pass, and goes in this order:

1. The Game designer secretly spoils one value, and a new agent looks for what is wrong.
2. When the agent finds it, it goes round the loops overnight without the Game designer, within what they approved.
3. Only then decide whether a program that uses the Claude Agent SDK should carry out the Balance passes in place of a T3 thread. It is worth the work when a Balance pass has to go on for days without an open thread, or when several agents should work on one at once. The command `npm run balance:pass` stays the same either way.

Finished when the Game designer has decided about the last step.

# Make the Combats of the game simpler than those of the simulators

- Added: 2026-12-29 08:50 PST
- T3 thread: Simulator tooling cleanup
- T3 thread ID: `1d1f503f-7601-4bb6-b847-31a000e8c126`
- Waits for: the Game designer, who looks at a Tactical combat at the size of the Reference window and names what is to go

Take out of the Tactical combat of a Campaign the buttons and the information that a Player does not need there. In a Campaign it has to fit the Reference window, while the simulators, which only the Game designer uses, keep everything and have a much larger window. Its screen is apart from the simulators already, so nothing of these changes with it.

The Game designer wants to look at it in the game first, at the size of the Reference window, which Ctrl+X shows for every screen. So wait for what they say, and then take out what they name.

Finished when nothing is cut off at that size, and a Player can still lead a Tactical combat and follow it.

# Let Agents grow apart from one another

- Added: 2026-12-27 02:53 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`
- Waits for: the Game designer, who says what an Agent is to get better at, and by what

Make the growth of Agents more interesting. As the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, proposed, each Mission gives an Agent the same Attribute points in each of the twelve Attributes, so what they do on it makes no difference. The Game designer accepted this for now. Since 2026-12-31 new Agents differ from one another, but they still do not grow apart. What an Agent does on a Mission could decide what they get better at, e.g. more Shooting accuracy for one who shoots, and Training could do the same.

Finished when two Agents who began alike and survived as many Missions can differ in their Attributes because of what they did.

# Add augmentations that raise Attributes

- Added: 2026-12-30 02:08 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`
- Waits for: the Game designer, who says which augmentations there are and what they cost

Design augmentations, e.g. an implant or a power armor that raises Strength. The Game designer has decided one thing about them, on 2026-12-27 and for the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>: an augmentation adds a fixed number of Attribute points. Each level of an Attribute costs more points than the one before, so an augmentation mostly repairs a weak Attribute, and lifts a strong one only by a part of a level.

Everything else about them is open, e.g. which there are, what an Agent or the Agency pays for one, and whether an Agent can lose it.

Finished when Attributes says what an augmentation does, and the game has the first ones.

# Add Motion to panels and dialogs

- Added: 2026-12-01 17:06 PST
- T3 thread: Game UI Panel and Popup Animations
- T3 thread ID: `ef07f7be-74c5-4e30-bf19-4ee02325a90e`
- Waits for: the Game designer, who tries the variants on the page "Motion Lab" and chooses one for each part of the screen

The proposal: a Motion section of the [Design tokens](../../design/ui/visual-design.md#glossary) in [Visual Design](../../design/ui/visual-design.md#design-tokens), with two or three durations and two easings; one rule for every view, which arrives by fading in and moving a few pixels and leaves faster than it arrived; no animation ever delays input; reduced motion replaces movement with an instant change or a plain fade; the [Screenshot](../../design/ui/visual-design.md#glossary) capture and the Playwright tests run with reduced motion. It rolls out in two passes: first the tokens, the reduced-motion rule and dialogs; then [Detail views](../../design/ui/gui.md#glossary), the [Settings panel](../../design/ui/gui.md#glossary), the open-Detail-view marker and numbers that count to their new value after [Advance turn](../../design/foundation/engine-contract.md#player-actions-and-turns).

The "Motion Lab" page, <https://claude.ai/artifact/1zL8MjpfTWYEj3CA58Jjvi>, is a clickable mock of the [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) screen with variants for the [Turn summary](../../design/ui/screens/turn-summary.md#glossary), opening, closing and switching Detail views, the open-Detail-view marker, the Settings panel and Advance turn.

Waits on: the [Game designer](../conventions/spec-conventions.md#participants) trying the variants in the Motion Lab and choosing one for each part of the screen.

Next: write the choices into Visual Design, adding the new token names to its Glossary, and build the first pass with the `apply` skill.

The source of the Motion Lab may be gone, so rebuild it from its page if it is needed again.

Finished when both passes are in the game.

# Decide the future of the Prologue

- Added: 2026-12-01 17:06 PST
- T3 thread: Showcase Campaign Prologue Tradeoffs
- T3 thread ID: `d16ff654-76bf-4bd6-93b8-396988680cbb`
- Waits for: the Game designer, who says whether one of two options is worked out

The [Prologue](../../design/mechanics/turn-advancement.md#prologue) exists so that every screen, and every Screenshot, shows content from the first moment. Replacing it with a richer [Initial Campaign state](../../design/mechanics/domain-model.md#initial-campaign-state) would break the rule that every Campaign has the same initial [Campaign instances](../../design/foundation/core-concepts.md#campaign-instances), leave the [History](../../design/foundation/campaign-state.md#glossary) empty, and risk [Campaign states](../../design/foundation/core-concepts.md#campaign-and-session) no play can reach. Removing it would drop about 1,070 lines of policy code that breaks when balance changes.

Two middle options keep the Initial Campaign state rule:

- Load a [Campaign save](../../design/foundation/engine-contract.md#persisted-data) generated once, e.g. by an Autopilot AI playthrough. It keeps a real History but goes stale when the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) changes.
- Run the [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) for a fixed number of [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) on a fixed [Campaign seed](../../design/foundation/determinism-and-randomness.md#glossary). The content is then checked on that one seed instead of guaranteed on every seed.

Waits on: whether the Game designer wants either option drafted as a design change. Commit `4f5f196` since made the Prologue a value only the preset sets.

Finished when the Game designer has decided, and the Prologue is changed or stays.

# Decide whether to raise the art of the Quick combat replay

- Added: 2026-12-01 17:06 PST
- T3 thread: Combat Replay Visual Upgrade Ideas
- T3 thread ID: `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`
- Waits for: the Game designer, who drops this work or says what it is for

Decide whether this work is dropped, or whether it goes on for the figures of a Tactical combat. Since 2026-12-29 no Campaign has Quick combats, so the Quick combat replay is only seen in the simulators, and better art for it has lost most of its use. What follows is the plan as it stood on 2026-12-01. The sources of the prototypes lay in temporary folders and may be gone, so rebuild from the published pages. It also came from the T3 thread `Isometric Wireframe of Armored Soldier`, ID `5823a6e6-4870-4937-a243-f359390294cc`.

The goal is a step change in the [Combatants](../../design/mechanics/domain-model.md#combatants) of the [Quick combat replay](../../design/ui/screens/quick-combat-replay.md), toward a sober, tense, lived-in look, not a refinement of the current SVG figures. Its art direction is proposed in the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>, a private page that the Game designer has not yet reviewed: three mood pillars, squared Agents against asymmetric Enemies, values before hues, one cold light, no outlines, full bodies with legs, and a look of its own for each [Faction](../../design/mechanics/domain-model.md#factions). Blender and other external 3D modelling tools are ruled out.

The Game designer chose the route: rigged models, made by this pipeline.

1. **Input art:** the Game designer's reference images and the art bible.
2. **Image generation:** an image model makes a concept image of each body and each Weapon.
3. **T-pose:** Tripo turns the concept image into a T-pose of the figure.
4. **Model and rigging:** Tripo builds the 3D model and rigs it as Humanoid with the Mixamo skeleton, exported as GLB at 1k or 2k textures.
5. **Post-processing by Claude:** code poses the bones to hold, aim and fire each Weapon, adds the hit, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) and dead poses, and brings the models into the [Quick combat replay](../../design/ui/screens/quick-combat-replay.md#glossary).

The "Rigged Soldier Trial", <https://claude.ai/artifact/9WLrvy1xwtr4hWbZEWf94Q>, is where this stands: one soldier and one rifle made this way, which hold, aim and fire with recoil, a muzzle flash and sound. It found:

- **Works as delivered:** all 65 Mixamo bones arrive, fingers included, so the hands close on the grip and the handguard.
- **Short arms:** the arms are short for a 187 cm figure, so the torso turns far side-on to shoulder the rifle.
- **Armor bends like cloth:** the model is one skin, so plates stretch when the arms come up.
- **Per Weapon work:** each Weapon needs its grip, handguard, butt, muzzle and casing points set by hand.
- **Size:** 4.8 MB for the soldier and 3.2 MB for the rifle at 4k textures; covering the content takes 8 [Agent](../../design/mechanics/domain-model.md#agency-and-agents) bodies, 27 [Enemy](../../design/mechanics/domain-model.md#combatants) bodies and 9 Weapons.

The earlier prototypes are superseded and remain only as reference: "Combatant Silhouettes", <https://claude.ai/artifact/AHLBGUConB9ysuWNciyicY>, for silhouettes told apart at 40 px; "Combatant Wireframes", <https://claude.ai/artifact/4KFEM2Lpwzheo6Y1KY9hYq>; and "Wireframe Combat Feed", <https://claude.ai/artifact/HmwisNXiWCzWgG1gbdhb6W>, whose playback of three fights, with turning to face the target, aiming, flinching and falling, is the motion the rigged models take over.

Next: put the trial soldier on the [Battlefield](../../design/ui/screens/quick-combat-replay.md#glossary) with 87 copies to measure the frame rate, as the trial recommends before more models are made; then add the missing poses; then the Game designer makes the remaining bodies and Weapons through the pipeline, and the new [Quick combat replay](../../design/ui/screens/quick-combat-replay.md#glossary) art is specified with the `apply` skill.

Finished when the Game designer has dropped it, or has said what the rigged models are for and they are in the game.

# Write one art bible for images, Sounds and music

- Added: 2026-12-01 17:40 PST
- T3 thread: Combat Replay Visual Upgrade Ideas
- T3 thread ID: `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`
- Waits for: the Game designer, who raises it again once they have decided on the art direction

Requested on 2026-12-01 by the Game designer, from the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>, which the T3 thread `Combat Replay Visual Upgrade Ideas`, ID `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`, wrote on 2026-11-28.

Postponed on 2026-12-16 in the T3 thread `Reducing Game Spec to High-Level`, ID `2abd1f07-d3c5-4279-931a-8b79efa72072`, until the Game designer raises it: it needs art direction the Game designer has not decided, and the Combatant Art Bible is not yet reviewed. Until then nobody writes it or fills its gaps with invented direction.

The game has no single source for its mood. Visual Design holds only the tokens and components of the GUI; [Music](../../design/ui/music.md) says how the [Soundtrack](../../design/ui/music.md#glossary) plays, and its moods are only a list in `assets/music/music-taxonomy.md`; Sounds says when each [Sound](../../design/ui/sounds.md#glossary) plays, not how it should sound; and the prompts that made the [Background artwork](../../design/ui/visual-design.md#glossary) and the reference images are not recorded. The Combatant Art Bible covers only the Combatants of the Quick combat replay.

The art bible extends that page to every medium, so that a new image, Sound or Soundtrack track can be made from it without the threads' context:

- **Mood:** the Combatant Art Bible's three pillars, "light is rationed", "issued, worn, repaired" and "the threat stays partly unseen", stated once for all media, with the Soundtrack's "psychological tension and the fear of the unknown rather than action or heroism".
- **Images:** the value-first palette, the lighting script, the shape language of Agents against Enemies, the look of each Faction, and the list of what the art must never do, extended from Combatants to Background artwork, concept sheets and any future art.
- **Sounds:** the character of each kind, e.g. a shot, a hit, a click, and what they must never be, e.g. cartoonish or bright.
- **Music:** the moods, instruments and exclusions of the music taxonomy, as rules rather than an index of past prompts.
- **Prompts:** a tested prompt template for each tool in use, e.g. the image model of the reference images, Tripo for 3D models, and Suno for tracks, with the reference images each prompt should be given.
- **References:** the Game designer's reference images, with what each one is a reference for.

Open questions for the Game designer:

- Where it lives: a [Design specification](../conventions/spec-conventions.md#specifications) beside Visual Design and Sounds, which the `apply` skill keeps true, or a document under `assets/` beside the music taxonomy.
- Whether the reference images in OneDrive, e.g. the Exalt Liquidator and Black Lotus images, are copied into `assets/images/` so the art bible can link them.

- How Enemies of Black Lotus look, how images other than those of Combatants look, how each kind of Sound should feel, and which prompts are worth keeping as templates: nothing records them yet.

Finished when, once those are settled, the art bible is written from the Combatant Art Bible, the music taxonomy, Sounds and Visual Design, and each of them links it.

## Visual language quarantined until then

On 2026-12-16 the Design specifications were cut to [what the code cannot say](../conventions/design-spec-conventions.md#what-belongs-in-a-design-specification). The visual language was left out of that cut on purpose, so that nothing recorded about it is lost before the art bible exists. These texts are quarantined: they hold values, sizes, and the details of components that the conventions leave to the code, and they stay as they are until the art bible is written.

- [Visual Design](../../design/ui/visual-design.md), whole.
- In [Quick Combat Replay](../../design/ui/screens/quick-combat-replay.md), the sections on how the Battlefield, its figures, and its shots look.
- In [Combat Simulator](../../design/ui/screens/combat-simulator.md), the sections on how [Pieces](../../design/mechanics/tactical-combat.md#pieces), Combatants, and [Blasts](../../design/mechanics/tactical-combat.md#blasts) are drawn on the [Map view](../../design/ui/screens/combat-simulator.md#glossary).
- `assets/music/music-taxonomy.md`, which is no [specification](../conventions/spec-conventions.md#specifications).

Writing the art bible ends the quarantine, and the same change splits these texts by one question, who needs to read them:

- **Kept in Visual Design:** the visual direction, e.g. "a dark tactical command console"; what each colour means, and that each has one role; and the rules that all screens share, e.g. that text nested under a heading is never larger than the heading. A new screen is designed from them, and the code does not say them.
- **Moved to the art bible:** mood, shapes, lighting, the look of each [Faction](../../design/mechanics/domain-model.md#factions), what the art must never do, prompts, and references. Whoever makes an image, a Sound, or a [Track](../../design/ui/music.md#glossary) reads them, often an image or music model that never sees the code. The art palette and the prompts stay there with their exact values, because no code holds them.
- **Left to the code:** the exact colours and sizes of the interface, which `src/web/styles.css` of the [Implementation](../conventions/spec-conventions.md#artifacts) holds.
- **Deleted:** the styling of a single component, e.g. of a table or a slider, unless several screens share the rule.
