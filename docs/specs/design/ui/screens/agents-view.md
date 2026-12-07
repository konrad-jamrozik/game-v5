# Agents View

| Metadata | Value |
| --- | --- |
| Spec ID | AVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Agents View of the Campaign screen shows and how it hires, dismisses, and assigns Agents. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Agents View is where the Player manages the roster: who serves, what each [Agent](../../mechanics/domain-model.md#agency-and-agents) is doing, and how fit each is for the next task. It is the third of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md). Unlike the [Missions View](missions-view.md) and the [Leads View](leads-view.md), it is one table, because the Player compares Agents with one another and acts on several at once, or, at the Player's choice, the Agent grid, which shows a hundred Agents at once and moves them by dragging. It is also where the Player equips Agents, in its [Equip table](#equip-table), so that what an Agent wears is weighed beside how well it fights.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Agent badge | The square of the Agent grid that stands for one [Serving](../../mechanics/agents-spec.md#agent-statuses) [Agent](../../mechanics/domain-model.md#agency-and-agents) and shows, without text, its [effective skill](../../mechanics/agents-spec.md#combatant-attributes), [exhaustion](../../mechanics/agents-spec.md#combatant-attributes), [Rank](../gui.md#glossary), and whether it is [In transit](../../mechanics/domain-model.md#agency-and-agents) or on [Recovery](../../mechanics/agents-spec.md#assignments). |  |
| Agent grid | The arrangement of the Agents View that, in place of the Agent table, shows each Serving Agent as an Agent badge in an Assignment group, so that the Player moves Agents between [Assignments](../../mechanics/domain-model.md#agency-and-agents) by dragging them. |  |
| Assignment group | A panel of the Agent grid that holds the Agent badges of every Agent on one kind of Assignment, and the Free slots of its cap. |  |
| Equip badge | The square of the Equip grid that stands for one Serving Agent and shows, without text, its CR, Weapon, Armor, Rank, and exhaustion, and whether its Weapon is [Ammo short](../../mechanics/equipment.md#ammo-short). |  |
| Equip grid | The arrangement of the Equip table that shows each Agent as an Equip badge in its Assignment group, beside the Item racks, so that the Player equips Agents by dragging [Items](../../mechanics/equipment.md#glossary) onto them. |  |
| Free slot | An empty square of an Assignment group that stands for one place still free under its cap. |  |
| Item rack | A row of the Equip grid for one Weapon or Armor, with how many of it are available, which the Player drags onto Equip badges. |  |
| Assignment filter | The toggle after each button of Assign to that, while on, [lets the Player select only the Agents that button can assign](#assignment-filters) and orders the table so that they come first. | selection filter |
| Missing Ammo | Of each [AmmoType](../../mechanics/combat.md#ammotype) that is [Ammo short](../../mechanics/equipment.md#ammo-short) and [Unlocked](../../mechanics/equipment.md#glossary), the fewest rounds whose purchase ends its [Ammo short](../../mechanics/equipment.md#glossary), i.e. `ammo_short_rounds_per_agent × N` less its count in [Storage](../../mechanics/equipment.md#storage), with N as Ammo short counts it. |  |

# Header

The header shows how many places are still free under the caps, so that the Player sees how much room is left to hire, to train, and to contract:

1. **Agent spots:** the [Agent cap](../../mechanics/domain-model.md#agency-and-agents) minus the number of [Serving](../../mechanics/agents-spec.md#agent-statuses) Agents, against the Agent cap.
2. **Training spots:** the [Training cap](../../mechanics/economy-and-upgrades.md#glossary) minus the number of Agents counted against it, against the Training cap.
3. **Contracting spots:** the [Contracting cap](../../mechanics/economy-and-upgrades.md#glossary) minus the number of Agents counted against it, against the Contracting cap. It is shown only while the Contracting cap is at least 1.

Each has its [cap bar](../visual-design.md#cap-bars). A free count is never shown below 0, and the cap bar of a cap of 0 is an empty track.

The [column of controls](#agent-table) holds, under the Equip and Memorial buttons, these controls:

1. **Hire,** labelled with `hire_cost`, which [hires 1 Agent](../../mechanics/economy-and-upgrades.md#hiring-agents) in one [Player action](../../foundation/engine-contract.md#player-actions-and-turns).
2. **Assign to,** the buttons **[Standby](../../mechanics/agents-spec.md#assignments),** **[Training](../../mechanics/agents-spec.md#assignments),** and **[Contracting](../../mechanics/agents-spec.md#assignments),** each with its Assignment filter. Contracting and its Assignment filter are shown only while the Contracting cap is at least 1, so that, until a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) unlocks Contracting, the Player sees no way to start it. Each button [assigns the selected Agents](../../mechanics/agents-spec.md#assigning-agents) to that [Assignment](../../mechanics/domain-model.md#agency-and-agents) in one Player action, at once and without a confirmation, because Undo Action takes it back. Then no [Agent](../../mechanics/domain-model.md#agency-and-agents) is selected, so that the Player's next order starts from no selection rather than from Agents already given work.
3. **Dismiss,** a destructive button, which [dismisses the selected Agents](../../mechanics/economy-and-upgrades.md#dismissing-agents) in one Player action, after the Player confirms the Agents it names. The confirmation names each [Agent](../../mechanics/domain-model.md#agency-and-agents) by its Agent name followed by the number of its [Instance ID](../../foundation/campaign-instances.md#campaign-instance-identity) in parentheses, e.g. "Roshan Singh (1)" for agent-1, so that the Player can tell apart two selected Agents that share a name before dismissing them for good.

Under them, the column shows how many Agents are selected and, while at least one is selected, the [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) of the selected Agents taken as one side, in the [shared Combat rating style](missions-view.md#combat-ratings), so that the Player can gather a team strong enough for a [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) before opening the Missions View.

A button is enabled only when pressing it would succeed with the current selection, i.e. when [Action preview](../../foundation/player-api.md#action-preview) reports that the engine would accept the Player action it makes, so that no button repeats a precondition of the action. E.g., with an Agent on Standby and an Agent on Training selected, Standby and Training are disabled, because one of the selected Agents already has that Assignment, and so is Dismiss, because one of them is not on Standby.

# Filters

The Agents View has two kinds of filter: one decides which Agents the table shows, and the other decides which of the shown Agents can be selected.

## Row filters

Four row filters, each with its count, need no Label, because their names say what they filter: All, [Rested](../../mechanics/agents-spec.md#combatant-attributes), [In base](../../mechanics/agents-spec.md#agent-statuses), and [Away](../../mechanics/agents-spec.md#agent-statuses) stand in the title row after the spots. The Equip button and the Memorial button, which open the [Equip table](#equip-table) and the [Memorial](#memorial), stand in the [column of controls](#agent-table) at the right of the table, under the checkboxes. Each of the three groups, the row filters, Equip with Memorial, and the [checkboxes](#row-filters), stands on a [Control backdrop](../visual-design.md#colours), so that the [Background artwork](../visual-design.md#glossary) does not blur them. Exactly one row filter is on at a time, and All is on whenever the Agents View opens.

- **All:** every Serving [Agent](../../mechanics/domain-model.md#agency-and-agents).
- **Rested:** every Agent Rested, i.e. whose [exhaustion](../../mechanics/agents-spec.md#combatant-attributes) is 0, so that the Player finds the Agents ready for the hardest work.
- **[In base](../../mechanics/agents-spec.md#agent-statuses):** every Agent In base.
- **[Away](../../mechanics/agents-spec.md#agent-statuses):** every Agent Away.

At the top of the column of controls, two checkboxes, one above the other, hide more Agents from the table that the row filter shows, so that the Player can keep in view only the Agents ready for work:

- **Hide exhausted:** hides every Agent too exhausted to start work, i.e. every Agent whose [exhaustion](../../mechanics/agents-spec.md#combatant-attributes) is above `exhaustion_work_start_max` of [AgentParameters](../../mechanics/agents-spec.md#agentparameters), so that it is not [Fit to start work](../../mechanics/agents-spec.md#start-work-gate) whatever its health. Its short label leaves that rule unsaid, so its tooltip states it with the value, e.g. "Hides every Agent whose exhaustion is above 30, i.e. too exhausted to start work".
- **Hide recovering:** hides every Agent whose Assignment is [Recovery](../../mechanics/agents-spec.md#assignments), whether it is [Recovering](../../mechanics/agents-spec.md#agent-statuses) or [In transit](../../mechanics/domain-model.md#agency-and-agents).

Each keeps what the Player last chose, whatever [Campaign](../../foundation/core-concepts.md#campaign-and-session) is loaded and in every later [Session](../../foundation/core-concepts.md#campaign-and-session), so that the Player sets them once: they are the [Global configuration](../../foundation/configuration.md#global-configuration) settings Agents View Hide exhausted and Agents View Hide recovering, each on or off and off by default. The [Equip table](#equip-table) shows and sets the same two, since it lists the Agents the Agent table shows. They change no count of the row filters.

The [Equip table](#equip-table) shows the same five row filters in its title row after its title, and the two checkboxes after them in the same row, each group on a Control backdrop, so that the Player can narrow the Agents to equip without going back and the table keeps every row of height below the title row. They are the Agent table's own: a change in either table holds in the other.

## Assignment filters

At most one Assignment filter is on at a time: turning one on turns off the one that was on, and pressing the one that is on turns it off. No Assignment filter is on whenever the Agents View opens.

While an Assignment filter is on, the table keeps showing every Agent its row filter shows, but an Agent can be selected only when the filter's button would succeed with that Agent alone selected, as Action preview reports it; e.g., with the Standby Assignment filter on, an Agent on Contracting can be selected and an Agent In transit cannot. While no Assignment filter is on, every shown Serving Agent can be selected.

Whenever the Assignment filter, the row filter, a checkbox of the [row filters](#row-filters), or the [Current world state](../../foundation/engine-contract.md#player-actions-and-turns) changes, every selected Agent that can no longer be selected, or is no longer shown, is no longer selected. A row does not leave the table because its Agent was just assigned: e.g., after assigning the selected Agents to Contracting with the Contracting Assignment filter on, their rows stay, muted, with "In transit" as [the reason they cannot be selected](#agent-table).

# Agent table

The table lists one row per Serving [Agent](../../mechanics/domain-model.md#agency-and-agents) that the row filter shows and its checkboxes do not hide, with a selection checkbox and these columns: [Agent name](../../mechanics/agents-spec.md#agent-names), [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) headed CR, [Rank](../gui.md#ranks), [current health](../../mechanics/agents-spec.md#combatant-attributes) against [effective max health](../../mechanics/agents-spec.md#combatant-attributes), exhaustion, and Assignment with its [Agent status](../../mechanics/agents-spec.md#agent-statuses). The table's default order is by [Instance ID](../../foundation/campaign-instances.md#glossary), and its column headers [sort it](../visual-design.md#tables). Current health and exhaustion take the colours of their [Agent condition](../visual-design.md#agent-condition).

The controls of the Agents View below its title row, i.e. the checkboxes, the Equip and Memorial buttons, and the controls that hire, assign, and dismiss, stand in one column at the right of the table, [top to bottom](../visual-design.md#detail-views-and-navigation), with the buttons of Assign to one under another, so that the table takes the whole height under the title row and shows as many Agents as it can. The table scrolls down on its own, and its header row [stays in view](../visual-design.md#tables) while it does. On a screen wider than the [Reference window](../visual-design.md#reference-window), i.e. in a wider window while the [Screen limit](../visual-design.md#screen-limit) is off, e.g. with the [Side panel](../gui.md#glossary) hidden on a wide monitor, the table stands centred in the [Detail view](../gui.md#glossary) together with that column, and so do the [Equip table](#equip-table) and the [Memorial](#memorial), whose Mission site column then takes the width the other columns leave only up to 300 px, enough for the longest Mission site name. On a screen no wider than the [Reference window](../visual-design.md#glossary), the tables stand at the [Detail view](../gui.md#glossary)'s left edge.

The CR cell shows the Combat rating alone. The [Rank](../gui.md#glossary) cell shows the Rank's `abbreviation` followed by its [Rank insignia](../gui.md#glossary), e.g. "Jr Agent" and one chevron, with its `name` in the tooltip, and the column sorts by [base skill](../../mechanics/agents-spec.md#combatant-attributes).

The Assignment cell reads:

- for an [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), "Investigating", without its [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions)'s `name`;
- for a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), "[Deployed](../../mechanics/agents-spec.md#assignments)", without its Mission site's `name`;
- for Recovery, "Recovery" and the Agent's [Recovery turns remaining](../../mechanics/agent-recovery.md#glossary), e.g. "Recovery · 3 T left";
- for any other Assignment, its name.

An Agent In transit is marked by the [In transit icon](../visual-design.md#icons) after the Assignment, never by words, e.g. "Contracting ✈", so that the Assignment column stays narrow. The cell is in Accent text for Recovery, in Text muted for Standby or In transit, and in Positive otherwise. The Assignment column never [cuts its value short](../visual-design.md#tables) with "…". Pressing "Investigating" or "Deployed" opens the [Leads View](leads-view.md) with the Investigation's Lead selected or the [Missions View](missions-view.md) with the Mission's Mission site selected, as a [Follow](campaign-screen.md#view-trail), so that the Player can go from an Agent to the work it is on, and the pointer resting on it shows that Lead's or Mission site's `name`.

While an Assignment filter is on, a [locked](../visual-design.md#tables) first sort tier puts the Agents that can be selected first, and the tiers the Player chooses order the Agents within each of the two groups. When the Assignment filter is turned off, that tier is dropped, and the tiers the Player chose stay.

A row whose Agent cannot be selected has its checkbox disabled and its text in Text muted, except the colours of current health and exhaustion. The tooltip of its checkbox says why, as the first of these that applies:

1. **Deployed:** its Assignment is [Deployed](../../mechanics/agents-spec.md#assignments).
2. **Recovering:** its Assignment is Recovery, whether it is Recovering or In transit.
3. **In transit:** it is In transit.
4. **On assignment:** it is on Contracting or an Investigation and the Assignment filter that is on is for Contracting or Training.
5. **Already on Standby, Contracting, or Training:** the Assignment filter that is on is for the Assignment it has.
6. **Too exhausted:** it is not [Fit to start work](../../mechanics/agents-spec.md#assignments) and the Assignment filter that is on is for Contracting or Training.
7. **Training full:** the Training Assignment filter is on and the Training cap has no place left.
8. **Contracting full:** the Contracting Assignment filter is on and the Contracting cap has no place left.
9. **Otherwise:** the message of the rejection that Action preview reports.

# Agent grid

A table shows a dozen Agents at a time, so the Agent grid shows the whole roster as Agent badges and moves Agents by dragging them between Assignment groups. A Table and Grid switch in the title row, after the row filters, chooses which of the two stands under the title row; the choice is the [Global configuration](../../foundation/engine-contract.md#persisted-data) setting Agents View layout, Table or Grid, Table by default, which also chooses between the Equip table and the [Equip grid](#equip-grid), and how the [Deploy table](missions-view.md#deploy-table) of the Missions View stands, so that the Player who works by dragging does so everywhere. The column of controls stays at the right of the Agent grid, without the Assignment filters, because the Agent grid shows by its Assignment groups where each Agent can go, and its buttons act on the Agents selected in the Agent grid. The row filters and both checkboxes apply as they do to the Agent table: an Agent they hide has no Agent badge.

## Assignment groups

The Assignment groups stand in two columns, In base on the left and Away on the right, each a panel headed by its name, its count against its cap where it has one, e.g. "3 / 8", and its sort control:

| Assignment group | Column | Its Agents | Its Free slots |
| --- | --- | --- | --- |
| Standby | In base | On Standby | One per free Agent spot, i.e. the Agent cap minus the number of Serving Agents |
| Training | In base | On Training | One per place free under the Training cap |
| Recovery | In base | On Recovery | None |
| Contracting | Away | On Contracting; shown only while the Contracting cap is at least 1 | One per place free under the Contracting cap |
| Investigating | Away | On an Investigation | None |
| Deployed | Away | Deployed | One per place free under the [Transport cap](../../mechanics/domain-model.md#agency-and-agents) |

Investigating holds one bordered cluster of Agent badges per Active Investigation, and Deployed one per Deployed Mission, followed by its Free slots, by Instance ID and without the name of the Lead or Mission site, so that the Agent grid stays compact. The headers of Investigating and Deployed end with a New target, onto which the Player drops Agents to start an Investigation or to deploy a team. While no Mission site is Active, no drop can deploy a team, so Deployed shows no Free slots and its header ends with "No Mission sites" in Text muted in place of the New target; its clusters and its count against the Transport cap stay.

The sort control orders the Agent badges of its Assignment group, or of each cluster, by effective skill, highest first, by default; by exhaustion, lowest first; or, in Recovery only, by Recovery turns remaining, fewest first. Pressing the chosen order again reverses it. A separate Hold button, the last of the sort control, marked by a no-sort icon, holds the order the Player last chose: the Agent badges stay where it last put them and are not ordered again, so that none moves while the Player changes Agents, e.g. equips them, and an Agent that joins the group goes last. Pressing Hold again, or any order, orders again, the chosen order keeping its direction. Ties go by Instance ID, and each Assignment group keeps its order for the Session.

## Agent badges

An Agent badge is a 36 px square without text, so that a hundred fit the Reference window:

- **Tint:** Positive mixed into Raised, from 0% at effective skill 0 up to 82% at effective skill 500 and above, so that a stronger Agent stands out brighter.
- **Rank insignia:** centred near the top, in light ink with a dark outline, so that it reads on every tint; an Agent without a Rank shows none.
- **Exhaustion bar:** a 5 px bar along the bottom edge whose length is the exhaustion as a share of 100, in the colour of its [Agent condition](../visual-design.md#agent-condition). Above 100, a second layer of Danger mixed 55% into Danger deep grows over it from the left and fills it at 200.
- **In transit:** dark diagonal hatching over the whole square.
- **Recovery:** in place of the tint, the colour of its current health under Agent condition at 30% over Raised, with one to four dots in Accent text for its Recovery turns remaining: one up to 3, two up to 10, three up to 25, and four above.
- **Selected:** a 2 px Accent outline.

A line under the title row names what the pointer rests on, so that no Agent badge needs text: the Agent badge's Agent name, Rank, effective skill and [base skill](../../mechanics/agents-spec.md#combatant-attributes), each named in full, exhaustion, current health against effective max health while on Recovery, and Assignment as the Assignment cell reads it. A "?" in the bottom right corner of the Agents View, clear of the title row, which a wide screen fills with row filters and cap figures, like the Help of the [Combat simulator V2](combat-simulator-v2.md#glossary), opens a note that shows each look of an Agent badge beside what it stands for, e.g. the tint at effective skill 0, 125, 250, 375, and 500.

## Selecting and dragging

Only the Agent badge of an Agent that can take orders can be selected or dragged; the line under the title row says why another cannot, e.g. "In transit".

- **Click:** adds the Agent to the selection, or removes it when it is selected, so that the Player picks many Agents without holding a key.
- **Drag from the empty Agent grid:** draws a rectangle that adds every Agent badge it touches.
- **[Ctrl](../gui.md#glossary)-click:** opens the [Agent details](#agent-details) of that Agent as a Follow, whether or not it can take orders, without changing the selection.
- **Assignment group name:** pressing it selects every Agent of that Assignment group that can take orders.
- **Escape, or a click on the empty Agent grid:** clears the selection.

Dragging a selected Agent badge drags the whole selection, and dragging another drags its Agent alone, with the pointer or by touch. While it lasts, each drop target that would accept the Agents, as Action preview reports, has a dashed Accent border, and every other one fades and shows the reason Action preview reports. Dropping on one makes its Player action, at once and without a confirmation, because Undo Action takes it back, and then no Agent is selected:

| Drop target | Player action |
| --- | --- |
| Standby, Training, or Contracting | Assigning them to that Assignment |
| An Investigation's cluster | Assigning them to that Investigation |
| The New target of Investigating | Starting an Investigation of the Lead chosen from a picker of the Leads that Action preview accepts |
| The New target or a Free slot of Deployed | None yet: the [Deploy table](missions-view.md#deploy-table) of the Mission site chosen from a picker of the Active Mission sites that Action preview accepts opens as a Follow with them checked, so that the Player equips the team before its Deploy button deploys it |

# Equip table

What an Agent wears and every number behind how well it fights need more width than the Agents View has, so they are one press away: the Equip button, in the column of controls at the right of the Agent table, before the Memorial button, shows the Equip table one step away, in place of the Agent table, as a [Follow](campaign-screen.md#view-trail), titled "Equip". It covers the whole screen as the [Combat replay](combat-replay.md#whole-screen) does, i.e. the status bar, the [Side panel](../gui.md#glossary), and the [Globe stage](../gui.md#glossary), and the [Campaign](../../foundation/core-concepts.md#campaign-and-session) screen takes no keyboard shortcut but Escape meanwhile; the [Back control](../gui.md#glossary) and the Escape key return to the Agent table.

The Equip table lists the Agents that the Agent table shows, in the order of its own [sort](../visual-design.md#tables), by default by Instance ID, without selection checkboxes, because the Player equips one Agent at a time; only the [Deploy table](missions-view.md#deploy-table) of the Missions View adds them, to pick a team. It is condensed, so that every column fits the [Reference window](../visual-design.md#glossary) without scrolling sideways: its text is a step smaller, 13 px, and its rows and cells are tighter than in other tables. Its columns are the Agent name; CR; the [Equipment Combat rating](../../mechanics/combat.md#rested-and-equipment-combat-ratings) headed Equip.; Rank; [effective skill](../../mechanics/agents-spec.md#combatant-attributes) headed Skill; [base skill](../../mechanics/agents-spec.md#combatant-attributes) headed Base; [Experience](../../mechanics/agents-spec.md#growth) headed Exp.; current health; exhaustion; Weapon; Armor; and Assignment, each read as in the Agent table. The Equip. cell shows the Equipment Combat rating with its sign, e.g. "+56", "0", or "−25": in Positive when it is above 0, in Danger when it is below 0, and in Text muted at 0. The tooltip of the Equip. header says that this is the part of CR that the Agent's Weapon and Armor add over the issued kit, already counted in CR and not added to it, so that the Player does not add the two. Selecting an Agent name opens the [Agent details](#agent-details) in place of the Equip table.

Equipping and trading go hand in hand, so a neutral [Storage](../../mechanics/equipment.md#glossary) button at the right end of the title row, before the Back control, opens the [Storage View](storage-view.md) as a [Follow](campaign-screen.md#view-trail), and the [Storage View's Equip button](storage-view.md#equip-button) leads back the same way. The Player who finds an [Item](../../mechanics/equipment.md#glossary) missing buys it there and returns with the Back control, "‹ Equip". While the Back control already returns to the Storage View, the Storage button is not shown, so that two controls never lead to the same place.

## Equip grid

A table shows a dozen Agents at a time, so while the Agents View layout is Grid, the Equip table stands as the Equip grid: the Agents the Agent table shows, as Equip badges in the Assignment groups of the [Agent grid](#agent-grid), in its two columns, and at their right the Item racks, so that the Player equips the whole roster by dragging Items. The title rows of the Equip table and of the Equip grid both show the Table and Grid switch of the Agents View, which sets the same setting, so that the Player switches either way where they stand. The Equip grid's title row keeps the Storage button and Buy missing [Ammo](../../mechanics/combat.md#ammo). Each Assignment group has its own sort control, as in the Agent grid, which orders its Equip badges by CR, by default; by Equipment Combat rating; by the Weapon's `base_weapon_damage`; or by the Armor's `base_armor`; each highest first, reversed when pressed again and held by its Hold button as in the Agent grid, ties by Instance ID, and kept for the Session. Assignment groups hold no Free slots or New target here, because the Agent grid starts Investigations and deploys teams.

An Equip badge is a 40 px square without text:

- **Tint:** Positive mixed into Raised, from 0% at the lowest CR among the Agents the grid shows up to 82% at the highest, in proportion in between, so that the Player tells the strongest from the weakest at any stage of the Campaign; 82% for every Equip badge when all these CRs are equal.
- **Weapon glyph:** in the upper part, the silhouette of its Weapon's kind, i.e. knife, pistol, submachine gun, shotgun, rifle, or machine gun, in light ink with a dark outline; a laser Weapon adds a ring at the muzzle, and an augmented one a sight in Accent.
- **Armor shield:** in the lower right, a shield outline filled from the bottom by its Armor's `base_armor` as a share of 50; the [Fallback Armor](../../mechanics/equipment.md#glossary)'s is dashed and empty.
- **Rank insignia:** in the lower left, drawn as on an Agent badge.
- **Exhaustion bar:** a 4 px bar along the bottom edge, drawn as on an Agent badge.
- **Ammo short:** a corner triangle in Warning at the top right.
- **In transit:** dark diagonal hatching over the whole square, as on an Agent badge, so that an Agent that has not yet arrived where its Assignment group says is told apart.
- **Selected:** a 2 px Accent outline.

The Item racks list every Weapon whose count in Storage is at least 1 or that an Agent wears, from the highest `base_weapon_damage` down, then the [Fallback Weapon](../../mechanics/combat.md#ammo), then the Armors likewise and the Fallback Armor. Each shows its glyph, `name`, number, a Weapon's AmmoType with its rounds in Storage, in Danger while Ammo short, and its count in Storage, or "∞" for a Fallback Item; a rack with none to give is faded. The pointer resting on an Item rack outlines the Equip badge of every Agent that wears its Item.

Selecting Equip badges works as selecting Agent badges does, except that every Agent's can be selected, because an Agent of any Assignment can be equipped. Dragging an Item rack onto an Equip badge equips that Agent with its Item, and onto a selected Equip badge every selected Agent; pressing an Item rack equips every selected Agent. Each is one `equipAgents` Player action, at once and without a confirmation, because Undo Action takes it back, for as many of those Agents as the count lasts, skipping those that already wear it; the line under the title row then says how many Agents got one and how many went without. While an Item rack is dragged, each Equip badge shows the change of CR its Item would make, e.g. "+42" in Positive or "−18" in Danger, and the line under the title row sums it over the Agents the drop would equip.

Dragging Equip badges moves their Agents as dragging Agent badges does, so that the Player reassigns Agents without leaving the Equip grid: onto Standby, Training, or Contracting, or onto an Investigation's cluster, each drop target marked and its Player action made as in the Agent grid. A dragged Agent that cannot take orders makes Action preview reject every drop target, with its reason.

The line under the title row names what the pointer rests on, i.e. the Agent name, Rank, CR with the Equipment Combat rating, effective skill and base skill, each named in full, exhaustion, Weapon, Armor, and Assignment. A "?" in the bottom right corner, as in the Agent grid, opens a note whose first column says how to select, equip one Agent, equip many at once, and move Agents, and whose second column shows each look of an Equip badge beside what it stands for.

## Buy missing Ammo

The warning icons of the [Weapon cells](#weapon-and-armor-cells) tell the Player that rounds are short, so the title row also offers to end that in one press: the Buy missing [Ammo](../../mechanics/combat.md#ammo) button, on its own [Control backdrop](../visual-design.md#colours) after the checkboxes, [buys](../../mechanics/equipment.md#buying-items) all Missing Ammo in one [Player action](../../foundation/engine-contract.md#player-actions-and-turns), at once and without a confirmation, because Undo Action takes it back. Its label is "Buy missing Ammo" alone. While there is Missing Ammo, a text to its right, on the same Control backdrop, names each number it states on a line of its own, so that the title row stays narrow, i.e. the rounds of Missing Ammo, the cost, and the [Agency](../../mechanics/domain-model.md#agency-and-agents)'s [money](../../mechanics/economy-and-upgrades.md#glossary) after the purchase, e.g. "Count: 60", "Price: 120", and "Money left: 3,880" one above the other, so that the Player sees what the purchase brings and costs before pressing; the button's tooltip names each AmmoType with its rounds, e.g. "9mm: 40 rounds". Missing Ammo counts every [Serving](../../mechanics/agents-spec.md#agent-statuses) Agent, as Ammo short does, not only the Agents the row filters leave in view, so that the button clears every warning icon.

The button is enabled only when [Action preview](../../foundation/player-api.md#action-preview) reports that the engine would accept the purchase, as the [header](#header) buttons are. Its tooltip says why it is disabled: "No Ammo is missing." when there is no Missing Ammo, or the cost against the Agency's money, e.g. "Costs 120; the Agency has 80.", when the money is short. An AmmoType that is Ammo short but not Unlocked has no Missing Ammo, because it cannot be bought, and the tooltip names it as not Unlocked, so that the Player knows why its warning icon stays.

## Weapon and Armor cells

The Weapon cell shows the `name` of the Agent's Weapon and its `base_weapon_damage` with the sword icon, e.g. "Combat pistol 10 ⚔", and the Armor cell the `name` of its Armor and its `base_armor` with the shield icon, e.g. "Ballistic vest 20 🛡"; each column sorts by the number. While the [AmmoType](../../mechanics/combat.md#ammotype) of the Agent's Weapon is [Ammo short](../../mechanics/equipment.md#ammo-short), the Weapon cell shows the warning icon in Warning, with the tooltip "[Ammo short](../../mechanics/equipment.md#glossary)".

Pressing a Weapon or Armor cell opens the [Equipment picker](#equipment-picker) for it.

## Equipment picker

The Equipment picker is a dropdown that lists what the Agent can wear in place of what it wears: the Weapon or Armor it wears, marked as worn, then every [Item](../../mechanics/equipment.md#glossary) of that kind whose count in [Storage](../../mechanics/equipment.md#storage) is at least 1, from the highest `base_weapon_damage` or `base_armor` down, and last the [Fallback Weapon](../../mechanics/combat.md#ammo) or the [Fallback Armor](../../mechanics/equipment.md#glossary) unless the Agent wears it. Each row shows the `name` and the number with its icon, and a stored Item's row how many [Storage](../../mechanics/equipment.md#glossary) holds; a Weapon's row also shows its AmmoType's `name` and its rounds in Storage, or "no ammo" for a Weapon without an AmmoType, with the warning icon while that AmmoType is [Ammo short](../../mechanics/equipment.md#glossary). Choosing a row other than the worn one [equips the Agent](../../mechanics/equipment.md#equipping-agents) with it in one [Player action](../../foundation/engine-contract.md#player-actions-and-turns), at once and without a confirmation, and closes the picker.

The Player often equips Agent after Agent with the same Item, so a right-click on a Weapon or Armor cell equips that Agent, without opening the picker, with the Item last chosen in an Equipment picker of that kind in the [Session](../../foundation/core-concepts.md#campaign-and-session), in one Player action. The cell's tooltip names that Item, e.g. "Right-click: equip Rifle". When the engine rejects the Player action, e.g. because Storage holds no more of that Item, the GUI shows the reason it reports, as for every Player action it rejects; before any Item of that kind was chosen, a right-click says to choose one in the picker first.

## Assignment picker

The Player often gives one Agent new work, so its Assignment cell offers that work without selecting the Agent first. Pressing the Assignment in the [Assignment cell](#agent-table), or, after "Investigating" or "Deployed", which open their Lead or Mission site, the caret "▾", opens the Assignment picker, a dropdown drawn as the [Equipment picker](#equipment-picker) is. It lists the buttons of [Assign to](#header) that are shown, the Agent's own Assignment among them marked as current. A row is enabled only when its button would succeed with that Agent alone selected, as [Action preview](../../foundation/player-api.md#action-preview) reports it; a disabled row is in Text muted and shows the reason Action preview reports, so that the Player learns why without trying. For an Agent that cannot [take orders](../../mechanics/agents-spec.md#agents-that-can-take-orders), whose reason Action preview words for a list of Agents, every row instead names what keeps this Agent from them, e.g. "In transit Agent cannot be ordered." Choosing an enabled row [assigns the Agent](../../mechanics/agents-spec.md#assigning-agents) to it in one [Player action](../../foundation/engine-contract.md#player-actions-and-turns), at once and without a confirmation, and closes the picker; which Agents are selected does not change. The Assignment cells of the Agent table, of the [Equip table](#equip-table), and of the [Agent details](#agent-details) of a Serving Agent open it.

# Memorial

The Memorial remembers the Agents who have left the [Agency](../../mechanics/domain-model.md#agency-and-agents) and how their service ended. The Memorial button, after the Equip button, shows it one step away, in place of the Agent table, as a [Follow](campaign-screen.md#view-trail), titled "Memorial", covering the whole screen as the [Equip table](#equip-table) does, so that Mission site has room for a long Mission site name; the Back control and the Escape key return to the Agent table. It holds its table alone, under a title row with only the Back control and the close control, because no control of the Agents View acts on a former Agent. The table lists one row per [Terminated](../../mechanics/agents-spec.md#agent-statuses) Agent, by default newest [Turn](../../foundation/engine-contract.md#player-actions-and-turns) terminated first and then by Instance ID, and its column headers sort it. Its rows have no selection checkbox. Its columns are:

- **Agent name,** **[Rank](../gui.md#ranks)** as the [Agent table](#agent-table) shows it, **[base skill](../../mechanics/agents-spec.md#combatant-attributes),** and **[Experience](../../mechanics/agents-spec.md#growth),** headed Exp.
- **Turn terminated,** headed Ended.
- **Cause:** for a [Dismissed](../../mechanics/agents-spec.md#agent-statuses) Agent, "Dismissed" in Text muted; for a [Killed](../../mechanics/agents-spec.md#agent-statuses) one, "Killed by" and the [Enemy](../../mechanics/domain-model.md#combat) that its Killed by references, by its [Enemy label](../gui.md#glossary), in Danger text, e.g. "Killed by initiate-2".
- **Missions:** the number of Missions in its [Participation history](../../mechanics/domain-model.md#agency-and-agents).
- **Turns with the Agency,** headed Turns: its Turn terminated minus its Turn hired.
- **Enemies killed,** headed Kills: the Enemies killed of its [Service record](../../mechanics/agents-spec.md#service-record).
- **Mission site:** the Mission site that its Killed by references, a [link](../gui.md#links-in-tables), by its [Archetype](../../foundation/core-concepts.md#campaign-instances)'s `name` followed by "#" and the number that ends its Instance ID, e.g. "Apprehend member #5" for mission-site-5; empty for a Dismissed Agent.

# Agent details

Selecting an Agent's name, in the table of Serving Agents or in the Memorial, opens its details one step away, in place of the table, as a [Follow](campaign-screen.md#view-trail). They show its Agent name as their title, its [Instance ID](../../foundation/campaign-instances.md#glossary) labelled "ID", the one place where the GUI [shows it](../gui.md#agent-shown-by-name), under it its [Rank](../gui.md#ranks) labelled "Rank", its `name` followed by its Rank insignia, its AgentArchetype's `name`, its [Turn](../../foundation/engine-contract.md#player-actions-and-turns) hired, its Turns served under it, i.e. the current Turn minus its Turn hired, or its Turns with the Agency for a Terminated Agent, as the [Memorial](#memorial) counts them, its Weapon and its Armor as their [cells](#weapon-and-armor-cells) show them, its base skill labelled "Base skill", its [effective skill](../../mechanics/agents-spec.md#combatant-attributes) labelled "Effective skill" under it, its Experience, under it the base skill it gained on Training labelled "[Training skill gain](../../mechanics/agents-spec.md#growth)", i.e. its base skill less the [AgentArchetype](../../mechanics/agents-spec.md#agentarchetype) `base_skill` and less its Experience, because [Skill gain](../../mechanics/agents-spec.md#growth) has no other source, its current health against its effective max health, its exhaustion, its Assignment as the [Assignment cell](#agent-table) reads it, its Combat ratings, and its [Participation history](#participation-history). The Weapon and the Armor of a Serving Agent each open the [Equipment picker](#equipment-picker) when pressed. The Combat ratings line shows its Combat rating, its [Rested Combat rating](../../mechanics/combat.md#rested-and-equipment-combat-ratings) labelled max, and its [Equipment Combat rating](../../mechanics/combat.md#rested-and-equipment-combat-ratings) with its sign labelled equipment, e.g. "COMBAT RATING 136 · max 149 · equipment +56"; its effective skill, which is its [base Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), is not repeated there. Its base skill, current health, and exhaustion are shown [with two decimals](../gui.md#decimal-quantities-shown).

The Agent details are the one place that shows the [Rested Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) beside the Combat rating, so that the Player can see what rest and equipment are worth for this Agent. A Terminated Agent's details show its Weapon with its [Final](../../mechanics/agents-spec.md#service-record) weapon damage and its Armor with its Final armor, e.g. "Ballistic vest · armor 20", and its Final max health in place of its current health against its effective max health; they show no effective skill, no exhaustion, and no Combat rating, and its Weapon and Armor open no picker.

## Participation history

The Agent details list the Agent's [Participation history](../../mechanics/domain-model.md#agency-and-agents) in its order, one row per Investigation or [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions):

| Column | What it shows |
| --- | --- |
| Name | "Investigation" and its Lead's `name`, or "Mission" and its Mission site's MissionSiteArchetype `name`, e.g. "Mission · Raid outpost". |
| Faction | The [Faction](../../mechanics/domain-model.md#factions) of an Investigation's Lead, or nothing for a Lead without one, or the target Faction of a Mission's Mission site. |
| Turn | An Investigation's Turn started, or a Mission's Turn deployed, e.g. "Turn 42". |
| Outcome | The Investigation's or the Mission's final lifecycle state: Completed or Won in Positive, Lost in Danger, and Abandoned in Text muted. |

Each row leads to what it records, so that the Player can see how each Mission the Agent served in went. Pressing a Mission's row opens the Missions View with its Mission site selected, and pressing an Investigation's row opens the Leads View with its Lead selected, each as a Follow.

# Screenshots

The Agents View as the game draws it:

![Agents View Screenshot](../../../../images/screens/agents-view.png)

_Captured on 2026-12-05 13:18 UTC._

![Memorial Screenshot](../../../../images/screens/agents-memorial.png)

_Captured on 2026-12-05 13:18 UTC._

![Agent details Screenshot](../../../../images/screens/agent-details.png)

_Captured on 2026-11-27 01:19 UTC._
