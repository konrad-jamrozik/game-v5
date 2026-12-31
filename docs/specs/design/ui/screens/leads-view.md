# Leads View

| Metadata | Value |
| --- | --- |
| Spec ID | LVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Leads View of the Campaign screen is for, and why it shows Leads and the Agents who may investigate them the way it does. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Leads View is where the Player decides what to investigate and with whom. It shows every [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) the Player knows of, how far each [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has come, and what completing it would bring.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), and whatever tells the Player of a Lead leads to it, e.g. the [Turn Report View](turn-report-view.md) or the [Situation Panel](situation-panel.md).

# Lead list

The [Discovered Leads](../../mechanics/leads-and-progression.md#glossary) are grouped by what the Player can do about them: those under investigation first, then those that can be investigated, then those that cannot be for now, and last those that never can be again. The last group is folded away, and the [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) completed most recently leads it, so that what the Player just finished is found first.

How much progress a Lead may require is shown only once it is an [Assessed Lead](../../mechanics/investigations.md#glossary). Until then the list shows nothing in its place, because saying of every such Lead that the range is unknown tells the Player nothing.

For the selected Lead, the Player sees what its completion does, e.g. which [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) it creates and how many [Enemies](../../mechanics/domain-model.md#combatants) wait there, and whether it can be investigated again.

# Team

The Player staffs the [Investigation](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the selected [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) in the same view, adding [Agents](../../mechanics/domain-model.md#agency-and-agents) or recalling them. Only Agents who can start at once are offered. Each of them stands there with their [Average level](../../mechanics/attributes.md#glossary) and their [exhaustion](../../mechanics/agents-spec.md#condition-of-a-combatant), because these two decide how much they [contribute](../../mechanics/agents-spec.md#work-contribution). Their [Assignment](../../mechanics/domain-model.md#agency-and-agents) is not shown, because each of them can start the Investigation from the one they have.

While the Player picks Agents, the view works out [how much progress](../../../../derived/formulas.md#investigations--progress-each-turn) the whole team would make each [Turn](../../foundation/engine-contract.md#player-actions-and-turns). It leads to the [Agents View](agents-view.md) and back, so that the Player can look an [Agent](../../mechanics/domain-model.md#agency-and-agents) over, or rest or free others, before staffing.

# Screenshot

The Leads View as the game draws it:

![Leads View Screenshot, reached from the Turn Report View](../../../../images/screens/leads-view.png)

_Captured on 2026-12-28 02:17 UTC._
