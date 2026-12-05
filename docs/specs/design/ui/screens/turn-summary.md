# Turn Summary

| Metadata | Value |
| --- | --- |
| Spec ID | TSUM |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | When the Turn summary dialog of the Campaign screen appears, which Summary events it shows, and how the Player steps through them; the Special events and the SpecialEvent GDRs. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Turn summary tells the Player, as soon as an Advance turn ends, what it did that the Player must know before going on, so that a won Mission or a new Mission site is not missed in the full Turn report, and leads from a new Mission site straight to deploying to it. It shows one Summary event at a time, each under a large picture with all its details, so that every event gets the Player's attention on its own, and the Player steps through them or jumps to the full Turn report. The Player can reopen it later in the Turn. It is a [dialog](../visual-design.md#dialogs) over the [Campaign Screen](campaign-screen.md).

# Glossary

| Term | Definition |
| --- | --- |
| Turn summary | The dialog that shows what an [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns) did, one [Summary event](#summary-events) at a time, shown after it only when it did something the Player must know. |
| Summary event | One thing an Advance turn did that the Turn summary [shows on its own](#summary-events), e.g. one Mission resolved or one new Mission site. |
| Event art | The [picture](#layout) at the top of the Turn summary that illustrates the Summary event shown. |
| Special event | A story beat that the GUI shows in the Turn summary's dialog when a [trigger](#special-events) of its own is met, rather than because an Advance turn did something, e.g. the welcome to a new Campaign. |

# Summary events

After an Advance turn that the Player requested through the GUI is committed, the GUI shows the Turn summary when that Advance turn has at least one Summary event other than an Expired [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), which the [Situation panel](situation-panel.md#glossary) [already shows](situation-panel.md#groups), and shows nothing otherwise. Once shown, or reopened, the Turn summary shows the Expired Mission sites as well. It reads every Summary event from the [Turn report](../../foundation/campaign-state.md#glossary) and the [Current world state](../../foundation/engine-contract.md#player-actions-and-turns).

The Summary events come in these kinds, in this order, and in the order of the Turn report within a kind; the Mission sites come first, as in the [Turn Report View](turn-report-view.md#sections). Each kind has a colour, which marks its [dot](#stepping-through-events) and the eyebrow above its title.

| Kind | One Summary event for each | Colour |
| --- | --- | --- |
| New Mission site | [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) [created in the Advance turn](../../mechanics/missions.md#turn-report) | Warning |
| Expired Mission site | Mission site that became Expired in the Advance turn; one that became Cancelled is left out | Danger deep |
| Mission | [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) resolved, Won or Lost | Accent when Won, Danger when Lost |
| Investigation completed | [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that [completed in the Advance turn](../../mechanics/investigations.md#turn-report) | Investigation |
| Lead discovered | [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) [discovered in the Advance turn](../../mechanics/leads-and-progression.md#turn-report) | Notice |
| Investigation interrupted | item of the [section of that name](turn-report-view.md#sections) in the Turn Report View | Text muted |

Each Summary event has a title, a tag beside its kind, a meta line under its title, and details, so that the Player needs the full Turn report only for what a Summary event does not hold:

- **Mission:** titled by the [Mission site title](../gui.md#glossary) of its Mission site, whose details form the meta line, with the number of Agents deployed. Its tag is "Won", or "Lost" with the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results), e.g. "Lost · Retreated". Its details are:
  - its [Consequences](../../mechanics/missions.md#consequences) as the [Consequences section](turn-report-view.md#sections) of the Turn Report View lists them for it, with its rise in the [Contracting cap](../../mechanics/economy-and-upgrades.md#glossary), e.g. "Reputation increased for first apprehension: our [Contracting](../../mechanics/agents-spec.md#assignments) network expands by 4";
  - its Recovered and Spent equipment as the [Equipment section](turn-report-view.md#sections) lists them, each with the number of [Items](../../mechanics/equipment.md#glossary), the number of rounds, and their [Sale value](../../mechanics/equipment.md#glossary), e.g. "Recovered: 3 Items, 11 rounds · worth 165", and each left out when empty;
  - its Agents: the number deployed, the Agents killed, by name, and the number sent to [Recovery](../../mechanics/agents-spec.md#assignments);
  - the Leads discovered that the Turn report credits to it, by `name`;
  - not among the details but at the right end of the title row, over the Event art, its [Watch Combat replay button](combat-replay.md#watch-combat-replay-button), 46 px tall, with a Raised fill, a 2 px Accent outline, and Accent text, and a play triangle before the label "Watch [Combat replay](combat-replay.md#glossary)", so that the Player who reads how a Mission ended cannot miss that its [Combat replay](combat-replay.md#glossary) is one click away.
- **Investigation completed:** titled by its Lead's `name`. Its tag is the number of [Turns](../../foundation/engine-contract.md#player-actions-and-turns) from its Turn started to the Turn the Advance turn ended, e.g. "After 4 Turns". Its details are its final [Investigation progress](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) over its Lead's [Required progress range](../../mechanics/investigations.md#glossary), the gain of the Advance turn, its [Progress bar](../gui.md#glossary), the Mission site its completion created, if any, and the Leads discovered that the Turn report credits to it, if any, counted and by `name`, e.g. "3 new Leads discovered: Locate Red Dawn member, Locate Exalt member, Locate Black Lotus member"; and, when its Lead's [Completion effect](../../mechanics/leads-and-progression.md#completion-effect) holds `unlock_contracting`, a line saying that Agents can now be assigned to [Contracting](../../mechanics/agents-spec.md#assignments) in the [Agents View](agents-view.md), e.g. "[Contracting unlocked](../../mechanics/economy-and-upgrades.md#glossary): assign Agents to it in the Agents View", which opens the Agents View when selected, so that the Player learns where the new work is started.
- **Lead discovered:** titled by its `name`, with its [Faction](../../mechanics/domain-model.md#factions), if any, on the meta line. Its tag names what discovered it, i.e. each Mission and each completed Investigation the Turn report credits it to, the Mission by its Mission site title and the Investigation by its Lead's `name`, e.g. "From Criminal organizations", and it has no tag when the Turn report credits it to none. Its details are its `description`, without its Required progress range, and a link that opens the [Leads View](leads-view.md).
- **New Mission site:** titled by its MissionSiteArchetype's `name`, tagged by its kind, with its Faction and its origin, i.e. the Lead of its origin Investigation or its target Faction, on the meta line. Its details are its Turns until expiration, its number of Enemies with their [Combat rating](../../mechanics/combat.md#combat-rating), its rewards and its penalties as [Consequences](../visual-design.md#consequences), and a link to [its Mission site](#links).
- **Expired Mission site:** titled by its MissionSiteArchetype's `name`, tagged by its kind, with its Faction on the meta line. Its details are its [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) and a link to [its Mission site](#links).
- **Investigation interrupted:** titled by its Lead's `name`, tagged "Interrupted", with no details beyond the reason, that its [Lead can no longer be investigated](../../mechanics/investigations.md#lead-no-longer-available).

Each Consequence is [coloured by whether it is good or bad for the Player](../visual-design.md#consequences), the rise in the Contracting cap in Positive, Recovered in Positive, Spent and each [Agent](../../mechanics/domain-model.md#agency-and-agents) killed in Danger.

# Layout

The Turn summary is 1120 px wide and 736 px tall in the [Reference window](../visual-design.md#reference-window), with 24 px above and below it, so that the Event art can take most of the screen. From top to bottom it holds:

1. **Event art,** 1120 × 480 px, i.e. 21:9, the widest standard ratio that leaves room for the details below it. Art for it is painted at 2240 × 960 px, so that it stays sharp on a display of twice the density. At its top left stand the title "Turn N summary" and "Now Turn N+1"; over its bottom, which fades into the Surface, stand the eyebrow, i.e. a dot in the colour of the Summary event's kind, the kind, and the tag, then the title, then the meta line. Until a picture exists, the Event art is a placeholder drawn in the colour of the kind, as the end of the page "Turn Summary Carousel", <https://claude.ai/artifact/VktR52J2zLVv7dcL2TdtUy>, shows for each kind.
2. **Details,** the rest of the height above the control row, in blocks side by side under Group headings, e.g. Consequences, Equipment, and Agents; they scroll when they do not fit.
3. **Control row,** 68 px tall: the "Open Turn report" button on the left, the [stepping controls](#stepping-through-events) in the centre, and "Continue", the primary button, on the right.

# Stepping through events

The Turn summary opens at its first Summary event. The stepping controls show where the Player is and let them move: a "‹" button that shows the previous Summary event, one dot for each Summary event in the colour of its kind, the number of the Summary event shown out of all of them, e.g. "3 / 7", and a "›" button that shows the next Summary event. The dots are evenly spaced whatever their kinds, and since the Summary events come in the order of their kinds, each run of one colour counts its kind. The dot of the Summary event shown is larger and ringed without moving any other dot, the dots of those already shown are brighter than those not yet shown, and selecting a dot shows its Summary event. "‹" is disabled on the first Summary event and "›" on the last. The Left and Right arrow keys do what "‹" and "›" do, and the Enter key does what Continue does.

# Showing and dismissing

Its primary button, "Continue", leads the Player through every Summary event before it dismisses the Turn summary: it shows the first Summary event after the one shown that was not yet shown, or else the first before it, and only once every Summary event was shown, dismisses the Turn summary and opens the full Turn report in the [Turn Report View](turn-report-view.md), so that pressing it never skips one and always ends on the whole of what happened. The Player dismisses the Turn summary at once, from any Summary event, with the Escape key, and its "Open Turn report" button opens the full Turn report in the [Turn Report View](turn-report-view.md). Opening a [Detail view](../gui.md#glossary) from the Turn summary closes it, and the [View trail](campaign-screen.md#view-trail) leads the Player back to it, at the Summary event it was showing.

The Turn summary is not shown after loading a [Campaign save](../../foundation/engine-contract.md#persisted-data), after undo, redo, or other [Timeline](../../foundation/timeline.md) navigation, nor for an Advance turn that [Autopilot](../../foundation/engine-contract.md#autopilot) requested, so that a long run of Advance turns does not open one Turn summary for each. The one exception is an engagement from the [Turns button](campaign-screen.md#autopilot-controls) with a count of 1: once it ends, the Turn summary of its Advance turn is shown as for one the Player requested, so that letting Autopilot play one Turn reads like playing it.

The Player [reopens the Turn summary](turn-report-view.md#turn-summary-button) from the Turn Report View, whenever the Turn report it shows has at least one Summary event, including after loading a Campaign save or after [Timeline](../../foundation/engine-contract.md#persisted-data) navigation. A reopened Turn summary opens at its first Summary event and reads the Current world state as it does when first shown, so a detail read from it, e.g. a new Mission site's Turns until expiration, shows its current value, not its value when the Advance turn ended.

# Links

A Summary event leads to where the Player acts on it. The Watch Combat replay button of a Mission opens the Turn Report View with that Mission's [Combat replay](combat-replay.md#glossary) shown, as its [Watch Combat replay button](combat-replay.md#watch-combat-replay-button) in the Turn Report View does, so that the Player who reads a Mission's outcome can watch how it came about. The link of a new or Expired Mission site opens the [Missions View](missions-view.md) with [that Mission site selected](missions-view.md#mission-site-list), so that the Player who reads of a new Mission site can deploy to it at once.

# Special events

A Special event sets the scene or marks a turning point of the story, so it reads as a page of its own rather than as a report. Each comes from a SpecialEvent [GDR](../../foundation/core-concepts.md#game-build-and-content), which serves the Display content purpose:

| Property | Meaning |
| --- | --- |
| `trigger` | When the GUI shows it: `campaign_start`, as soon as the GUI first shows a [Campaign](../../foundation/core-concepts.md#campaign-and-session) just created, before its first Advance turn; or `tutorial_intro`, right after it, as [Tutorials](../tutorials.md#tutorial-intro) states. No two SpecialEvent GDRs share one. |
| `title` | Its heading, e.g. "Situation Report". |
| `text` | Its text, one paragraph. A phrase between double asterisks is drawn in Special, without the asterisks, e.g. `**Continuity**`, so that the name a story beat turns on stands out. |
| `points` | Optional, only for `tutorial_intro`: an ordered list of points, each with a `heading`, a `text` of one or two sentences, and an `icon`, one of `agents`, `support`, `objective`, `bubble`, `records`, and `compendium`, which names the line drawing shown beside it. |

A Special event of `campaign_start` is shown on its own, in the dialog of the Turn summary, so that it reads as the opening page of the story rather than as a report:

- **Event art:** it fills the whole dialog above the control row, as a backdrop. The placeholder is drawn in Special, with its own glyph faint behind the text, and holds neither "Turn N summary", "Now Turn N+1", an eyebrow, nor a meta line.
- **Text:** its `title`, larger than a Section heading, then its `text`, larger than body text, both centred across the dialog and together centred from top to bottom on the Event art.
- **Tutorials checkbox:** a checkbox labelled "Tutorial" that shows and sets [Tutorials on](../tutorials.md#tutorials-settings), so that the Player chooses whether to be taught before play begins. It stands centred across the dialog, its middle halfway between the outer edge of the glyph's circle and the top of the control row, apart from the text.
- **Control row:** only "Continue", the primary button, centred. It, the Enter key, and the Escape key close the dialog.

It is not shown again on its own for that Campaign, e.g. after loading a [Campaign save](../../foundation/engine-contract.md#persisted-data) of its first Turn. The Player replays it, as it was first shown, from the [Turn summary button](turn-report-view.md#turn-summary-button) of the Turn Report View while the Campaign has no Turn report yet, so that the Player can read the opening again until the first Advance turn. What may follow it is stated in [Tutorials](../tutorials.md#tutorial-intro).

# Screenshot

The Turn Summary as the game draws it:

![Turn summary Screenshot](../../../../images/screens/turn-summary.png)

_Captured on 2026-12-05 13:18 UTC._

# TODOs

- TODO (later): A picture of [Event art](#layout) for each kind of Summary event.
