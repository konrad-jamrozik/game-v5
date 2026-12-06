# Missions View

| Metadata | Value |
| --- | --- |
| Spec ID | MVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Missions View of the Campaign screen shows, how its panes are arranged, and how it deploys Agents. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Missions View is where the Player answers [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions): it shows what waits at each one, what winning or losing it would change, and lets the Player send a team. It is the first of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md). Its two panes follow the order in which the Player decides: which Mission site, and then what is there and, under it, who goes, so that the selected Mission site has the width its details need. Its pane is no wider than what it shows, so that on a screen wider than the [Reference window](../visual-design.md#reference-window) the [Background artwork](../visual-design.md#glossary) shows beside it rather than under an empty panel.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Best kit | The button of the Deploy grid that gives every checked [Agent](../../mechanics/domain-model.md#agency-and-agents) the best Weapon and Armor available to the team. |  |
| Deploy grid | The arrangement of the Deploy table that shows the Deployable Agents as [Equip badges](agents-view.md#glossary) in a Team and a Deployable group, beside the [Item racks](agents-view.md#glossary). |  |

# Mission site list

The list shows, by default, two groups:

1. **Active [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions):** each Mission site whose [lifecycle state](../../mechanics/missions.md#mission-site-lifecycle) is Active, soonest to expire first, with its [MissionSiteArchetype](../../mechanics/missions.md#missionsitearchetype)'s `name`, its kind and target [Faction](../../mechanics/domain-model.md#factions), and its [Turns](../../foundation/engine-contract.md#player-actions-and-turns) until expiration.
2. **Deployed this Turn:** each [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) whose [lifecycle state](../../mechanics/missions.md#mission-lifecycle) is [Deployed](../../mechanics/agents-spec.md#assignments), with its Mission site's MissionSiteArchetype `name` and target Faction, and the number of [Agents](../../mechanics/domain-model.md#agency-and-agents) in its Team sent.

A toggle replaces both groups with one group, Concluded: the Mission sites in a [Final Mission site state](../../mechanics/missions.md#glossary), newest first, each with its MissionSiteArchetype's `name`, its target Faction, and the [final state it reached](#final-state). The toggle is one step away because those Mission sites need no decision. The title row shows the number of Active Mission sites, e.g. "2 Active", and the toggle is labelled with the number of Mission sites in a final state, e.g. "Concluded 31".

Every item of the list shows its Mission site's number after the `name`, because several Mission sites often share one MissionSiteArchetype. A Mission site's number is "#" followed by the number that ends its [Instance ID](../../foundation/campaign-instances.md#glossary), e.g. "#5" for mission-site-5.

When the Missions View opens, the first Active Mission site is selected, unless the Player opened it from an item of another view, e.g. an item of the [Situation Panel](situation-panel.md), which selects that item's Mission site. A Mission site so selected that is in a final state opens the View with the toggle on Concluded, so that the selected Mission site is in the list.

# Selected Mission site

The selected Mission site shows:

- Its MissionSiteArchetype's `name` and its number, its kind, its [origin](../../mechanics/missions.md#mission-site-properties), shown as the [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that created an [Initiative Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) or the [Faction operation level](../../mechanics/factions.md#glossary) that created a [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), its target Faction under the Label "Faction", never "Target", because a Response Mission site is the Faction's own operation rather than a target the [Agency](../../mechanics/domain-model.md#agency-and-agents) chose, its Turn created, under it the Turn its Mission was deployed, labelled "Turn deployed", once it has a Mission, its Turns until expiration while it is Active, and its lifecycle state, or for a Mission site in a final state the [final state it reached](#final-state).
- Its [Consequences](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), each change written as what it does, e.g. "+60 money", "Panic −0.50", or "Campaign lost", and [coloured by whom it favours](../visual-design.md#consequences). While the Mission site is Active or Deployed, they are its [Consequences for each final state](../../mechanics/missions.md#consequences): what a Won Mission changes, and what a Lost Mission or an Expired Mission site changes. Once it is in a final state, they are only the [Consequences that applied](../../mechanics/missions.md#turn-report), after the Label "Applied", from the [History entry](../../foundation/world-history.md#glossary) of the Turn its final state was reached in, or "none" when nothing applied.
- At the right of the items above, their heading level with its kind, so that the pane needs less height: its Enemies, with the [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat) of the [Enemies' side](../../mechanics/combat.md#combatant-condition-in-a-combat), counted by EnemyArchetype rather than listed one by one, so that a Mission site of many Enemies stays short: one line for each EnemyArchetype among them, with the number of its Enemies, its `name`, followed by "s" when that number is above 1, and the Combat rating of one of them, e.g. "17 Initiates · 80 CR each" or "1 Commander · 300 CR". The lines are in ascending order of that Combat rating, and those of equal Combat rating in the [EnemyArchetype order](../gui.md#enemyarchetype-order).

A Deployed Mission site also shows its Mission's Team sent and the Combat rating of its [Current team](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions).

## Concluded Mission site

A Concluded Mission site shows what its [Combat](../../mechanics/domain-model.md#combat) did to every participant, so that the Player sees, Turns later, what each Mission cost and won. Its values come from the reduced [Combat report](../../mechanics/combat.md#combat-report) in the History entry of the Turn its Mission's Combat was fought in, never from the participants' current values, which have changed since.

In place of the Enemies lines and of its Mission's Team sent, it shows a table of participants for each side, the Enemies and the Agents of the Team sent, each in its side's [fixed order](../../mechanics/combat.md#fixed-order-of-each-side) and with its side's Combat rating at [Combat start](../../mechanics/combat.md#combat-rounds-and-results) and at [Combat end](../../mechanics/combat.md#combat-rounds-and-results), e.g. "COMBAT RATING 240 → 0". Each table has these columns:

| Column | What it shows |
| --- | --- |
| Enemy or [Agent](../../mechanics/domain-model.md#agency-and-agents) | The [Enemy](../../mechanics/domain-model.md#combat)'s [Enemy label](../gui.md#glossary), or the Agent's [Agent name](../../mechanics/agents-spec.md#agent-names), which opens the [Agent's details](agents-view.md#agent-details) in the Agents View as a [Follow](campaign-screen.md#view-trail), a [Killed](../../mechanics/agents-spec.md#agent-statuses) Agent's included. |
| Skill | Its [effective skill](../../mechanics/agents-spec.md#combatant-attributes) at Combat start and at Combat end, e.g. "40 → 12". |
| Health | Its [current health](../../mechanics/agents-spec.md#combatant-attributes) at Combat start and at Combat end, e.g. "20 → 0". |
| Condition | Its final condition: "Killed" for a dead Agent, "Dead" for a dead Enemy, "[Incapacitated](../../mechanics/combat.md#combatant-condition-in-a-combat)", or nothing for one [able to fight](../../mechanics/combat.md#combatant-condition-in-a-combat). |

The row of a participant whose final condition is dead is in Danger, and the row of an Incapacitated one is in Warning, on both sides alike, because they are the end states the Player looks for first. An Agent's name keeps its row's colour.

Under the tables, under the heading "Equipment", it shows the Recovered and Spent lists of its Mission, from the same History entry, as the [Equipment section](turn-report-view.md#sections) of the Turn Report View shows them, so that the Player sees what the Mission brought back and used up without finding the Turn it was fought in; the heading is left out when both lists are.

## Final state

A Mission site in a final state shows the final state it reached, in the list and in place of its lifecycle state, coloured by whom it favours. A Concluded Mission site shows its Mission's outcome instead of "Concluded", because the outcome is what the Player wants to know: "Won" in Positive for a Won Mission, and the [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results) of a Lost Mission, "Retreated" or "Wiped", in Danger. An Expired Mission site shows "Expired" in Accent text, and a Cancelled one "Cancelled" in Text muted.

# Deployment

The deployment part of the selected Mission site, under its details and Enemies, weighs a team for it when it is Active, and is left out otherwise. It lists no Agents, because the Player picks the team in the [Deploy table](#deploy-table); it shows what the [Agency](../../mechanics/domain-model.md#agency-and-agents) can send at best, so that the Player sees at a glance whether the Agents ready now can answer the Mission site, or rested ones would.

It shows how many places of the [Transport cap](../../mechanics/domain-model.md#agency-and-agents) the [Deployed](../../mechanics/agents-spec.md#assignments) Agents take, against the Transport cap, e.g. "Transport 3 / 8". Under it, three lines each show the best team that the places left free hold: the [Deployable Agents](../../mechanics/missions.md#glossary) of the highest [Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), and of equal Combat rating by Instance ID, up to the number of free places, chosen among:

1. **[Rested](../../mechanics/agents-spec.md#combatant-attributes):** the Deployable Agents [Rested](../../mechanics/agents-spec.md#combatant-attributes).
2. **Exhaustion ≤ 30:** the Deployable Agents whose [exhaustion](../../mechanics/agents-spec.md#combatant-attributes) is at most `exhaustion_work_start_max` of [AgentParameters](../../mechanics/agents-spec.md#agentparameters), whose value the label names.
3. **Any exhaustion:** every [Deployable Agent](../../mechanics/missions.md#glossary).

Each line shows the number of Agents in its team against the number of Deployable Agents it is chosen from, and the Combat rating of its team taken as one side with its share of the Enemies' Combat rating, e.g. "Rested · 4 / 9 Agents · COMBAT RATING 1063 · 94%". The share is a whole percentage rounded down, coloured by how the team measures up: Danger below 95%, Accent text from 95% to 99%, Warning from 100% to 104%, Positive from 105% to 109%, and Positive bright from 110%. The share is left out while the Enemies' Combat rating is 0, and a line whose team is empty shows "no Agents". It shows no chance of winning.

The primary Deploy button opens the [Deploy table](#deploy-table). It is disabled while no Agent is Deployable or while the Deployed Agents take every place of the Transport cap. Under it, an Agents button opens the [Agents View](agents-view.md) as a [Follow](campaign-screen.md#view-trail), so that the Player can rest or re-equip Agents and come back by [going back](campaign-screen.md#view-trail). The two buttons stand at the right of the three lines rather than under them, so that the selected Mission site with its deployment part fits the [Reference window](../visual-design.md#reference-window) without scrolling.

# Deploy table

The Player picks the team where they can also re-equip it, so the Deploy button opens, as a [Follow](campaign-screen.md#view-trail), the [Equip table](agents-view.md#equip-table) of every Agent [In base](../../mechanics/agents-spec.md#agent-statuses), with a [selection checkbox](../visual-design.md#tables) on each row, covering the whole screen as the Equip table does. Only a Deployable Agent's checkbox can be checked, and checking one picks it for the team. Its default order is by Combat rating, highest first, so that the best Agents lead. The selection column sorts too, as any column does, by a click in its header beside the Select all checkbox: the checked Agents first, so that the team stands together however long the table is.

It is titled "Deploy", with the [Mission site title](../gui.md#glossary) after it on two lines, one above the other, so that the title row keeps room for its controls: the MissionSiteArchetype's `name` on the first, and its target Faction, kind, and number on the second. Its title row holds no row filters. It holds the Hide exhausted and Hide recovering [checkboxes](agents-view.md#row-filters), one above the other, which hide Agents as the Agent table's do and keep what the Player last chose, as the [Global configuration](../../foundation/configuration.md#global-configuration) settings Deploy table Hide exhausted and Deploy table Hide recovering, each on or off and off by default, apart from the Agents View's because picking a team calls for other Agents than looking the Agency over; how many places of the Transport cap the Deployed Agents and the checked Agents together take, against the Transport cap, in Danger when they exceed it, and under it the Combat rating of the checked Agents taken as one side with its share of the Enemies' Combat rating, coloured as in the deployment part, both in a box as wide as their widest values, "Transport 99 / 99" and a Combat rating of 99,999, far above what a team at the Transport cap reaches, with a share of 9,999%, so that the controls after it [stay still](../visual-design.md#alignment) however the team grows; the [Buy missing Ammo](agents-view.md#buy-missing-ammo) button; and the primary Deploy button, labelled with the number of checked Agents, e.g. "Deploy 3". That button [deploys](../../mechanics/missions.md#deploying-agents) the checked Agents, in the order they were checked, in one [Player action](../../foundation/engine-contract.md#player-actions-and-turns), after the [warning on deploying tired Agents](../gui.md#warning-on-deploying-tired-agents) when it applies, and then returns to the Missions View. It is disabled while no Agent is checked, while the checked Agents would exceed the Transport cap, or while the engine would refuse the deployment, with the reason.

An [Item](../../mechanics/equipment.md#glossary) that an Agent the Deploy table does not show wears, e.g. an Agent [Away](../../mechanics/agents-spec.md#agent-statuses) on an Investigation or one a Hide checkbox hides, counts as available to the Agents it shows, so that the Agency's best Items go to the Agents it sends. An Item an Agent it shows wears never moves unless the Player moves it, because the Player sees those Agents and equips them by hand. The [Equipment picker](agents-view.md#equipment-picker) lists every Item of its kind that [Storage](../../mechanics/equipment.md#glossary) holds or an Agent the table does not show wears, with both counts, e.g. "1 in store · 3 on others", where the others are only those Agents. Choosing one that Storage does not hold takes it off one of them, In base before [Away](../../mechanics/agents-spec.md#agent-statuses) and then by Instance ID, in one [`equipAgents`](../../mechanics/equipment.md#equipping-agents) Player action; that Agent wears in its place the Item the team member took off, or the [Fallback Weapon](../../mechanics/combat.md#ammo) or [Fallback Armor](../../mechanics/equipment.md#glossary) when it took off one of those. A right-click on a Weapon or Armor cell does the same with the Item it repeats.

## Deploy grid

While the [Agents View layout](agents-view.md#agent-grid) is Grid, the Deploy table stands as the Deploy grid: the [Equip grid](agents-view.md#equip-grid) of the Agents it can send. Its title row is the Deploy table's, with the Best kit button before the Deploy button. The title rows of the Deploy table and of the Deploy grid both show the Table and Grid switch of the Agents View, as the Equip table's does. Its [Equip badges](agents-view.md#glossary) stand in two groups in place of the [Assignment groups](agents-view.md#glossary), because only Deployable Agents matter here:

- **Team:** the checked Agents, then one [Free slot](agents-view.md#glossary) per place left under the Transport cap.
- **Deployable:** every other Deployable Agent that the Hide checkboxes leave; an Agent that is not Deployable has no Equip badge.

An Agent on [Recovery](../../mechanics/agents-spec.md#assignments) is never Deployable, so the Deploy grid's Hide recovering checkbox stands checked and disabled, its tooltip saying why, and leaves the setting Deploy table Hide recovering as the Player last chose it for the Deploy table.

Each group has the sort control of an Assignment group of the [Equip grid](agents-view.md#glossary), with four more orders, because picking a team weighs how fit and how able each Agent is: by exhaustion, lowest first; by effective skill; by [base skill](../../mechanics/agents-spec.md#combatant-attributes); and by [Experience](../../mechanics/agents-spec.md#growth); each highest first unless named otherwise. Its Equip badges are 52 px, so that the [Rank insignia](../gui.md#glossary), the exhaustion bar, and a 4 px vertical bar along the left edge have room. That bar fills the edge from the bottom by the Agent's value of the chosen order as a share of the highest value among the Agents the Deploy grid shows, so that the Player sees how far apart the Agents are, not only their order. It is drawn as a gradient of the [Merit scale](../visual-design.md#merit-scale), or for exhaustion of the [Danger scale](../visual-design.md#danger-scale), with the dark shade in place of the Text stop, from 0% at the bottom of the edge to 100% at its top, so that the colour at the bar's tip also tells the share. Dragging Equip badges from one group to the other checks or unchecks their Agents, as the selection checkboxes do, in place of moving them to another [Assignment](../../mechanics/domain-model.md#agency-and-agents). Selecting Equip badges and dragging [Item racks](agents-view.md#glossary) onto them work as in the Equip grid.

The team comes first: an Item that any Agent outside the team wears, Deployable ones included, counts as available to the team, so that the Player who picks a team need not first strip the others. The Item rack shows both counts, e.g. "2 + 5" over "store + others". An Item put on a team member that Storage does not hold is taken off one of those Agents as the Equipment picker takes it, Agents the Deploy grid does not show before the Deployable ones, each In base before Away and then by Instance ID. For an Agent outside the team, only Storage counts.

Best kit equips each team member, from the highest [effective skill](../../mechanics/agents-spec.md#combatant-attributes) down, with the Weapon of the highest `base_weapon_damage` and the Armor of the highest `base_armor` available to the team, each only when it beats what the member wears, in one `equipAgents` Player action, at once and without a confirmation, because Undo Action takes it back. It is disabled while no Agent is checked or no better Item is available.

# Combat ratings

The Player decides whom to send by comparing the Combat ratings of sides, so each Combat rating of a side stands out from the figures around it in Accent text, e.g. "COMBAT RATING 120". None is ever a [base Combat rating](../../mechanics/combat.md#combatant-condition-in-a-combat), which only the [Agent details](agents-view.md#agent-details) show, so that the Player weighs exactly the values the Combat weighs when its team considers retreating.

# Screenshots

The Missions View as the game draws it:

![Missions View Screenshot](../../../../images/screens/missions-view.png)

_Captured on 2026-12-05 13:18 UTC._

![Missions View Screenshot with the Concluded toggle on](../../../../images/screens/missions-view-concluded.png)

_Captured on 2026-12-05 13:18 UTC._
