# Graphical User Interface

| Metadata | Value |
| --- | --- |
| Spec ID | GUI |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | Which screens the graphical user interface has and what each is for, how all of them show progress, numbers, Attributes, Agents, Enemies, and Mission sites, and why, what its settings and developer tools are for, and what the Rank GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Graphical User Interface (GUI) is where the Player plays the game through a graphical interface. It shows the game and acts on the Player's choices by calling the engine API of the [Engine Contract](../foundation/engine-contract.md).

Its screens follow the life of a [Session](../foundation/core-concepts.md#campaign-and-session) under [Campaign Lifecycle](../foundation/campaign-lifecycle.md): it opens at the [Main menu](../foundation/campaign-lifecycle.md#glossary), where no [Campaign](../foundation/core-concepts.md#campaign-and-session) is current yet, and once a Campaign is created or loaded it shows the screens for playing it. For every screen, the guiding question is what the Player needs to see by default and what can stay one step away. How each screen looks is owned by [Visual Design](visual-design.md).

# Glossary

| Term | Definition |
| --- | --- |
| Detail view | A panel of the [Campaign screen](screens/campaign-screen.md) for one part of the [Campaign](../foundation/core-concepts.md#campaign-and-session) that the Player looks at in detail or acts on, opened from the Side panel over the Globe stage. |
| Globe stage | The region of the Campaign screen that shows the globe and over which a Detail view opens. |
| Side panel | The region at the right of the Campaign screen that opens Detail views and holds the summary of the work waiting for the Player. |
| Missions dialog | The [dialog](screens/campaign-screen.md#missions-dialog) in which the Player who ends a [Turn](../foundation/engine-contract.md#player-actions-and-turns) says how each [Deployed](../mechanics/agents-spec.md#assignments) [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is resolved, and sees what comes of it. |
| Completion estimate | The range of [Advance turns](../foundation/engine-contract.md#player-actions-and-turns) within which an Active [Investigation](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) [may complete](#completion-estimate) if its projected progress gain stays as it is. |
| Progress bar | The [bar](#progress-bar) that shows an Investigation's progress against its [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions)'s required progress. |
| Progress circle | The [small circle](#progress-circle) that shows an Active Investigation's progress as a share of its Lead's [Required progress](../mechanics/leads-and-progression.md#glossary). |
| Settings panel | The [panel](#settings-panel), shown on both screens, through which the Player sets [Global configuration](../foundation/engine-contract.md#persisted-data). |
| Ctrl | The modifier key that a specification names Ctrl, e.g. in "Ctrl+click": the Ctrl key, and on a Mac also the Command key, so that every action held with Ctrl works with the key a Mac uses in its place. |
| View trail | The places that the Player came through to reach the one shown, most recent last, which [the Escape key retraces](screens/campaign-screen.md#view-trail). |
| Back control | The button of the open Detail view that [goes back to the last place of the View trail](screens/campaign-screen.md#view-trail), shown while the View trail is not empty. |
| Enemy label | The name by which the GUI shows an [Enemy](../mechanics/domain-model.md#combatants): their EnemyArchetype's name and [their number](#enemy-labels) among the Enemies of that EnemyArchetype at their [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), e.g. "initiate-2". |
| Short Enemy label | The [short form](#enemy-labels) of an Enemy label, by the EnemyArchetype's abbreviation, e.g. "init-2", used only where a full one has no room. |
| Mission site title | The [full name](#mission-site-titles) by which the GUI shows a Mission site wherever it reports what the Mission site's [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) brought, e.g. "Apprehend member · Red Dawn · Initiative · #3". |
| Standout Attribute | The [Attribute](../mechanics/attributes.md#glossary) that a person has the highest [Attribute level](../mechanics/attributes.md#glossary) in, where it lies at least one Attribute level above their [Average level](../mechanics/attributes.md#glossary). Somebody who is about as good at everything has none. |
| Rank | The [standing](#ranks) by which the GUI says how good an [Agent](../mechanics/domain-model.md#agency-and-agents) is, however hurt or tired they are, e.g. "Junior Agent". |
| Rank insignia | The mark of a Rank, e.g. one chevron, drawn beside the Rank's name and beside an Agent's figure in the [Quick combat replay](screens/quick-combat-replay.md#figures). |

# Screens

Each screen of the GUI has a specification of its own. Three are for playing the game:

- [Main Menu](screens/main-menu.md): the screen the GUI opens at, where no [Campaign](../foundation/core-concepts.md#campaign-and-session) is current yet.
- [Campaign Screen](screens/campaign-screen.md): the screen for playing the current Campaign. Its [Situation Panel](screens/situation-panel.md) and its [Turn Summary](screens/turn-summary.md) say what calls for the Player, and each Detail view, e.g. the [Missions View](screens/missions-view.md), is for one part of the Campaign.
- [Mission Screen](screens/mission-screen.md): the screen on which the Player plays the [Tactical combat](../mechanics/tactical-combat.md#combat-map) of a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), or watches how it went.

The others are tools of the Game designer, hidden until the Game designer asks for them and [designed for a wide monitor](visual-design.md#tools-of-the-game-designer) rather than for the laptop of a Player:

- [Autopilot Simulator](screens/autopilot-simulator.md): an [Autopilot AI](../foundation/engine-contract.md#principals-and-access) plays whole Campaigns, which are summed up together, and each [Combat](../mechanics/combat.md#combat-rounds-and-results) of them is watched and fought again.
- [Combat Rating Viewer](screens/combat-rating-viewer.md): the fights that judge the [Combat ratings](../mechanics/combat.md#condition-and-strength-in-a-fight) are looked through, from a chart down to a single fight.
- [Combat Simulator](screens/combat-simulator.md): two teams of the Game designer's choosing fight a [Tactical combat](../mechanics/tactical-combat.md#combat-map) on a [Combat map](../mechanics/tactical-combat.md#combat-map) in three dimensions, or [Quick combats](../mechanics/quick-combat.md#glossary) in its part for them, the [Quick Combat Simulator](screens/quick-combat-simulator.md). Its [Demolition simulator](screens/combat-simulator.md#demolition-simulator) shows how one [Combatant](../mechanics/domain-model.md#combatants) breaks the ground.
- [One-on-one Simulator](screens/one-on-one-simulator.md): two [Combatants](../mechanics/domain-model.md#combatants) of the Game designer's choosing are laid side by side, [Stat](../mechanics/attributes.md#glossary) by Stat, and fight [Duels](../designer-tools/duels.md#glossary).
- [Shooting Simulator](screens/shooting-simulator.md): the shots of one shooter at one target are measured and tuned.
- [Tactics Simulator](screens/tactics-simulator.md): the Game designer watches how the Tactical AI of each side fights in a small situation, and reads why.
- [Test Suite Screen](screens/test-suite-screen.md): every fight by which the Tactical AI is judged is listed and watched again.
- [Values Screen](screens/values-screen.md): the values of the game are reviewed and changed, beside what follows from them.

# Settings panel

The Player changes [Global configuration](../foundation/engine-contract.md#persisted-data) in one place, the Settings panel, which is the same on the Main Menu and on the Campaign Screen, so that a setting is found the same way wherever the Player is. What the Player rarely changes so stays one step away rather than in view. A setting that belongs to one task, e.g. how many [Turns](../foundation/engine-contract.md#player-actions-and-turns) Autopilot plays, is set where the Player does that task instead.

## Changed settings

A setting changed long ago, or in another place, is easy to forget. So the Settings panel lists every setting that differs from its [Game build default](../foundation/engine-contract.md#persisted-data), whatever control set it, and lets the Player take back one of them or all at once, e.g. to see the game as on opening it for the first time. [Campaign saves](../foundation/engine-contract.md#persisted-data) are not touched by that.

# Developer tools

The developer tools are for the Game designer and for testing, not for playing the game, so [Dev mode](../foundation/engine-contract.md#principals-and-access) gates all of them. The Game designer sets them up once rather than in every [Session](../foundation/core-concepts.md#campaign-and-session) or [Campaign](../foundation/core-concepts.md#campaign-and-session): two settings of [Global configuration](../foundation/configuration.md#global-configuration), Dev mode on and Reveal hidden content on, are off until the Game designer turns them on, and from then on the GUI applies them to every Campaign.

## Reveal hidden content

The Game designer checks content in play by turning on [Reveal hidden content](../foundation/developer-access.md#revealed-presentation), one of the developer tools.

# Warning before a deployment

The engine lets an [Agent](../mechanics/domain-model.md#agency-and-agents) be [deployed](../mechanics/missions.md#deploying-agents) who is tired, or who would have nothing to [shoot](../mechanics/tactical-combat.md#play) with because they have only a knife or no rounds are left for their Weapon. So the GUI makes sure the Player does it knowingly: it names each such Agent of the team and asks to confirm. It is a warning, not a block: whom to send stays the choice of the Player.

# Progress bar

A Progress bar shows how far an Investigation is from completing while its [Actual required progress](../mechanics/investigations.md#glossary) stays hidden, so it shows only what the Player knows:

- **[Assessed Lead](../mechanics/investigations.md#glossary):** the bar spans the whole [Required progress range](../mechanics/investigations.md#glossary) and marks the part of it in which the Investigation may complete in any [Advance turn](../foundation/engine-contract.md#player-actions-and-turns). It also shows how far the next Advance turn is expected to bring the Investigation.
- **Lead that is not an Assessed Lead:** the bar has no scale and does not grow with progress, so that its length gives nothing away. It says instead how much progress it takes until the Lead is assessed.

The scale of a bar never changes, so that every bar of one Lead reads alike, also once the Investigation has completed.

# Progress circle

A Progress circle lets the Player read in one glyph, on a line too short for a [Progress bar](#progress-bar), how far an Active Investigation has come. It fills by the share of the Required progress that has been reached, and for a Lead that is not an Assessed Lead it shows a question mark instead.

# Completion estimate

A Completion estimate tells the Player roughly when an Active Investigation will complete, so that a plan can be made without reading the Progress bar. It names the earliest and the latest Advance turn that the Required progress range allows if the progress made in each Advance turn stays as it is. Where nothing can be estimated it says why, e.g. because the Agents are still [In transit](../mechanics/domain-model.md#agency-and-agents) or the Lead is not an Assessed Lead.

| What | Formula |
| --- | --- |
| The earliest Advance turn | = (the [Required progress](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) − the [Investigation progress](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions)) ÷ the [progress of each turn](../../../derived/formulas.md#investigations--progress-each-turn), rounded up, at least 1 |
| The latest Advance turn | = (the most that the [target](../../../derived/formulas.md#investigations--target) can be − the Investigation progress) ÷ the progress of each turn, rounded up, at least 1 |

The GUI works it out from [Player-visible information](../foundation/engine-contract.md#api-surfaces) only, so it reveals nothing that the Player could not work out, and it is no [Derived value](../foundation/core-concepts.md#value-classification) of the engine.

# Digit grouping

Every large number has a comma between each group of three digits, wherever the GUI shows it, so that the Player reads its size at a glance, e.g. "45,817". An identifier, e.g. a [Campaign ID](../foundation/saves.md#identifiers) or a seed, is not a number and stays ungrouped.

# Decimal quantities shown

The rules read whole numbers, so the GUI shows a [Decimal quantity](../foundation/numbers.md#glossary) as a whole number. It is rounded so that it never reads as having reached a threshold it has not reached, and the Player can trust it at a glance: [exhaustion](../mechanics/agents-spec.md#exhaustion-and-exact-exhaustion) is rounded up and everything else down, e.g. so that an Agent still on [Recovery](../mechanics/agents-spec.md#assignments) never reads as having all of their [Health](../mechanics/attributes.md#glossary).

Decimals are shown only for what the Player watches creep toward the next whole number, because rounding would hide it, e.g. [Panic](../mechanics/domain-model.md#campaign-standing), an [Attribute level](#attributes), and the exhaustion in the [Agent details](screens/agents-view.md#agent-details).

# Attributes

The Player asks on many screens how good somebody is, so the [Attributes](../mechanics/attributes.md#the-twelve-attributes) read the same on all of them: in one order, in the same three groups, and by the same names and short names, e.g. "SHT" for Shooting accuracy.

An [Attribute level](../mechanics/attributes.md#glossary) is a word first, because "Superb" says more than a number. So where there is room the word stands large with the number small beside it, and in a [table](visual-design.md#tables) the number stands alone. The number has one decimal, rounded down, so that nobody reads as having reached a word before they have.

The [colour of an Attribute level](visual-design.md#colours) tells its range. It is the same for all twelve Attributes, so that the Player finds what somebody is good at without reading a number. The [Average level](../mechanics/attributes.md#glossary) has the same colours, and a column that shows it is headed "Level".

Where there is room for one mark only, e.g. on an [Agent badge](screens/agents-view.md#glossary), the GUI shows the Standout Attribute of an Agent, because what an Agent does best says what to send them for. An Agent without one has no mark, so that a mark always tells something.

The [Stats](../mechanics/attributes.md#glossary) are shown only when the Player asks for them. Words are enough to play by, and kilograms and degrees are there for whoever wants to check them.

# EnemyArchetype order

The Player meets the same few kinds of Enemy everywhere, so the GUI lists them in one canonical order, from the weakest to the strongest as the Game designer wrote them: the EnemyArchetype order is the [authored order](../foundation/game-data-records.md#gdr-file-layout) of the EnemyArchetypes in their [GDR](../foundation/core-concepts.md#game-build-and-content) file.

# Agent shown by name

The Player knows Agents as people, so the GUI names every [Agent](../mechanics/domain-model.md#agency-and-agents) by its [Agent name](../mechanics/agents-spec.md#agent-names). Because two Agents can share a name, the [Instance ID](../foundation/campaign-instances.md#glossary) of an Agent is shown where the Player needs to be certain which one is meant, i.e. in their [Agent details](screens/agents-view.md#agent-details) and before they are dismissed, and nowhere else.

# Enemy labels

The Player meets Enemies only a few at a time, at one [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and tells them apart by what they are. So the GUI shows every Enemy by their Enemy label, never by their [Instance ID](../foundation/campaign-instances.md#glossary), e.g. "soldier-2" for the second Soldier of their Mission site. An Enemy label is unique only within its Mission site, so wherever an Enemy is named outside the context of their Mission site, their Mission site is named beside them.

# Ranks

A Rank lets the Player pick out the veterans among the Agents without reading numbers, so it must not change as an Agent is worn down. It therefore follows from the Agent's [Average level](../mechanics/attributes.md#glossary) alone, which neither wounds nor [exhaustion](../mechanics/agents-spec.md#condition-of-a-combatant) lower. An Enemy has no Rank.

Which Average level earns which Rank is content rather than design, so the Ranks come from the Rank [GDRs](../foundation/core-concepts.md#game-build-and-content). An Agent has the highest Rank that their Average level earns, or none when it earns no Rank.

| Property | Meaning |
| --- | --- |
| `name` | The Rank's name, e.g. "Junior Agent". |
| `abbreviation` | The Rank's short name for tables, whose columns are narrow, e.g. "Jr Agent". No two Rank GDRs share one. |
| `min_level` | The least Average level that earns the Rank, at least 0. No two Rank GDRs share one. |
| `mark` | Optional. The kind of mark of which the Rank insignia is made: `chevron`, `bar`, or `star`. A Rank without it has no Rank insignia. |
| `count` | How many of the mark the Rank insignia holds, from 1 to 3. Present exactly when `mark` is. |

# Mission site titles

Several Mission sites of one MissionSiteArchetype can be met in one Campaign. So wherever the GUI reports what a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) brought, it names the Mission site by its Mission site title, which tells them apart: what kind of Mission site it was, against which [Faction](../mechanics/domain-model.md#factions), whether the Mission was an Initiative or a Response, and which of them in the Campaign it was.

# Links in tables

The Player who reads a name in a [table](visual-design.md#tables) often wants what lies behind it. So wherever a table names an [Agent](../mechanics/domain-model.md#agency-and-agents), a [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), or a [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), the name is a link to the [Detail view](#glossary) that shows it, and the Player can [go back](screens/campaign-screen.md#view-trail) from there.
