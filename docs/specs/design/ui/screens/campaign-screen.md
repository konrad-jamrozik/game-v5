# Campaign Screen

| Metadata | Value |
| --- | --- |
| Spec ID | CSCR |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Campaign screen of the graphical user interface is for, how the Player moves from one Detail view to another and back, and why its globe, its status bar, its Autopilot controls, and its Missions dialog show what they do. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

While a [Campaign](../../foundation/core-concepts.md#campaign-and-session) is current, the GUI shows the Campaign screen, on which the Player plays it. Its idea is a command console over a view of the Earth: a globe fills most of the screen, and everything the Player reads or decides stands beside it or opens over it.

The screen therefore shows little by default and keeps the detail one step away. A status bar holds the values that decide whether the Campaign is going well. The Side panel keeps the Player aware, without searching, of what is under way and what waits for a decision, through the compact [Situation panel](situation-panel.md). Every detail is read, and every decision is made, in a Detail view that the Side panel opens. The [Turn summary](turn-summary.md), shown after an Advance turn, completes what the Situation panel keeps in view.

The Campaign screen is one of the screens that the [Graphical User Interface](../gui.md) lists, and it is drawn as [Visual Design](../visual-design.md) says.

# Globe devastation

The globe is a decoration: it offers no [Player action](../../foundation/engine-contract.md#player-actions-and-turns), and the screen is complete without it. It tells the Player one thing, which is how bad [Panic](../../mechanics/domain-model.md#campaign-standing) has become. Panic is only a number in the status bar until the Player sees what it stands for, so the Earth is wrecked as far as Panic has risen towards the [Panic limit](../../mechanics/panic-and-endings.md#glossary), with smoke, a fouled sky, scorched land, and fires.

The Game designer can set the devastation by hand, to judge how each level looks without playing towards it. The controls for this stay out of the Player's way: they are shown only in [Dev mode](../../foundation/engine-contract.md#principals-and-access), to whoever asks for them.

# Detail views

A [Detail view](../gui.md#glossary) opens over the globe and leaves the status bar and the [Side panel](../gui.md#glossary) in view, so that the Player keeps the [Situation panel](situation-panel.md#glossary) in sight while acting. One Detail view is open at a time. They form two groups, by what the Player comes for:

- **Operations,** in which the Player acts: the [Missions View](missions-view.md), the [Leads View](leads-view.md), the [Agents View](agents-view.md), the [Storage View](storage-view.md), and the [Upgrades View](upgrades-view.md).
- **Records,** in which the Player reads what has happened and how the game works: the [Turn Report View](turn-report-view.md), the [History View](history-view.md), the [Charts View](charts-view.md), and the [Compendium View](compendium-view.md).

## Navigation

The Player reaches every [Detail view](../gui.md#glossary) in one press, so the [Side panel](../gui.md#glossary) keeps a button for each of them in view at all times and folds none away, e.g. behind a tab. A Detail view added later costs the [Situation panel](situation-panel.md#glossary) room, and never costs the Player a press.

## Hiding the Side panel

The Player who reads a wide chart or a long table wants the whole width of the screen, so the [Side panel](../gui.md#glossary) can be put away. It stays away until the Player brings it back, whatever [Campaign](../../foundation/core-concepts.md#campaign-and-session) is loaded.

The [Agents View](agents-view.md), the [Compendium View](compendium-view.md), and the [Storage View](storage-view.md) go further and cover the status bar too. The Player comparing Agents, reading a reference, or weighing a trade across a wide table needs neither the values of the [Agency](../../mechanics/domain-model.md#agency-and-agents), nor the [Situation panel](situation-panel.md#glossary), nor the navigation. The key that would end the [Turn](../../foundation/engine-contract.md#player-actions-and-turns) does nothing meanwhile, so that no Turn ends behind a screen that hides how the Campaign stands.

The keys for undo and redo do nothing in the Compendium View and the Storage View either, because both hide the values that an undo or a redo would change. The Agents View shows these values in its own [title row](agents-view.md#title-row), so undo and redo work there.

# View trail

A [Detail view](../gui.md#glossary) often leads to another, e.g. a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) discovered in the [Turn Report View](turn-report-view.md) opens the [Leads View](leads-view.md). The Player who has read what they followed wants to be back where they were, not at the globe. The [View trail](../gui.md#glossary) therefore remembers the places the Player came through, and [going back](../sounds.md#glossary) retraces them one at a time, however many there are.

A place is what the Player was looking at, with everything they had selected, filtered, expanded, and scrolled to, so that going back shows it as they left it. Its values are the current ones, because the Player may have acted in between.

Opening something from inside the open Detail view is a **Follow**: it adds the place the Player leaves to the View trail. Two things empty the View trail instead:

- **A new direction:** the Player opens a Detail view from the [Side panel](../gui.md#glossary), and so has not followed a link.
- **A new [Turn](../../foundation/engine-contract.md#player-actions-and-turns):** the places showed a Turn that has passed.

What the Player opens from the [Turn summary](turn-summary.md#glossary) leads back to the Turn summary, because the Player means to come back to the rest of it.

E.g., the Player opens the Turn Report View from the Side panel, selects a discovered Lead in it, and starts an [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) in the Leads View that opens. Going back shows the Turn Report View as it was, and going back once more shows the globe. Had the Player instead chosen the Missions View in the Side panel, going back from there would have shown the globe at once.

# Status bar values

The status bar tells how the [Campaign](../../foundation/core-concepts.md#campaign-and-session) stands as a whole, e.g. the money and [Panic](../../mechanics/domain-model.md#campaign-standing), and leaves the details of every [Faction](../../mechanics/domain-model.md#factions) to the [Detail views](../gui.md#glossary). Of the Factions it tells only for how many [Turns](../../foundation/engine-contract.md#player-actions-and-turns) no [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has appeared, so that the Player senses how long they have been quiet without any of them being named.

The status bar offers no way to save, so that its values have room. The [Main menu](main-menu.md) offers it for the Campaign just left.

# Autopilot controls

[Autopilot](../../foundation/engine-contract.md#autopilot) is a tool for the Game designer and for testing, and it shows a Player how the game plays. Its controls hand play to an [Autopilot AI](../../foundation/engine-contract.md#principals-and-access) for a bounded stretch and take it back at any moment. They are in view until the Player hides them, and they keep what was last chosen, so that whoever uses them sets them up once rather than in every [Session](../../foundation/core-concepts.md#campaign-and-session).

The control that stops Autopilot cannot be hidden while Autopilot plays, because that is when it is needed. When Autopilot has finished, the screen gives no account of what it did, because the Player sees that in the [Campaign](../../foundation/core-concepts.md#campaign-and-session) itself.

The Missions of a Turn take longer than anything else that Autopilot does. So the controls tell meanwhile how many of them are fought already, and nobody takes the wait for a standstill. Whoever does not want to wait has them [settled quickly](../../mechanics/missions.md#settling-a-mission-quickly), which they choose here.

# Undo and redo

The Player undoes and redoes with one pair of buttons, within the current [Turn](../../foundation/engine-contract.md#player-actions-and-turns) and across Turns alike, so that they never manage [Campaign saves](../../foundation/engine-contract.md#persisted-data) to go back or forward. Each button names what it takes back or brings back: a single [Player action](../../foundation/engine-contract.md#player-actions-and-turns), a whole Turn, or what [Autopilot](../../foundation/engine-contract.md#autopilot) did. The Player who wants the last Turn back can skip the Player actions made since.

# Missions dialog

Nothing decides more of a [Turn](../../foundation/engine-contract.md#player-actions-and-turns) than its [Missions](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). So the Player who ends a Turn with a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) [Deployed](../../mechanics/agents-spec.md#assignments) is first asked [how it is decided](../../mechanics/missions.md#mission-resolution): whether they play it, auto-resolve it, or settle it quickly. Each Mission has a tab of its own, because each is fought on other ground and for other stakes. The Player who wants to play none of them answers for all at once, and is through in a moment.

- **Before a fight,** the dialog shows the [Combat map](../../mechanics/tactical-combat.md#combat-map) from above, the place where the Agents start, who stands on each side, and the [odds](../../mechanics/odds-of-a-mission.md#how-the-odds-are-told) of the team. By these the Player sees which Mission they had better play themselves.
- **While a Mission is auto-resolved,** the Player sees the fight from above, and by name who is out of it. So they see what becomes of their Agents, and not only a bar that fills.
- **When a Mission is settled quickly,** it is over at once, and the Player reads who is out of the fight.
- **After a fight,** the Player can watch it on the [Mission screen](mission-screen.md#glossary). They can also redo there every Mission that they did not play. So they can judge what came of it before its [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) reach the Campaign. The Turn goes on once every Mission is decided.

The question often reminds the Player of something they meant to do first. So a way leads back to the Turn as long as no Mission is decided.

The dialog does not appear while [Autopilot](../../foundation/engine-contract.md#autopilot) plays, because an [Autopilot AI](../../foundation/engine-contract.md#principals-and-access) plays no Mission.

# Screenshots

The Campaign Screen as the game draws it:

![Campaign Screenshot](../../../../images/screens/campaign-screen.png)

_Captured on 2026-12-28 02:17 UTC._

![Campaign Screenshot with the Missions View open](../../../../images/screens/campaign-screen-view.png)

_Captured on 2026-12-28 02:17 UTC._

![Missions dialog Screenshot](../../../../images/screens/missions-dialog.png)

_Captured on 2026-12-28 04:57 UTC._

![Settings Screenshot](../../../../images/screens/settings-panel.png)

_Captured on 2026-12-28 02:17 UTC._

![Side panel footer Screenshot with the Autopilot controls expanded](../../../../images/screens/autopilot-footer.png)

_Captured on 2026-12-12 04:11 UTC._

![Keyboard shortcuts Screenshot](../../../../images/screens/keyboard-shortcuts.png)

_Captured on 2026-12-12 04:11 UTC._
