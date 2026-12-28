# Situation Panel

| Metadata | Value |
| --- | --- |
| Spec ID | SITP |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Situation panel of the Campaign screen keeps in the Player's view, and why. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Situation panel keeps the work under way and the work waiting for the Player in view, so that nothing needs searching for. It is compact by design: each item says only what it is and the one thing the Player must know about it now, and every other detail is in the Detail view that the item opens. It sits in the [Side panel](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md).

# Glossary

| Term | Definition |
| --- | --- |
| Situation panel | The panel of the [Campaign](../../foundation/core-concepts.md#campaign-and-session) screen that lists [the work under way and the work waiting for the Player](#groups). |

# Groups

The Situation panel answers three questions, each with a group of its own. A group with nothing to show is left out.

- **Who can work?** How many [Agents](../../mechanics/domain-model.md#agency-and-agents) are [Rested](../../mechanics/agents-spec.md#condition-of-a-combatant), i.e. ready for the hardest work, and how many places for [Training](../../mechanics/agents-spec.md#assignments) are free.
- **What must be answered?** The [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) to which the Player can still deploy, with how long each will be there. The group counts only these, because only they wait for a decision.
- **What is under way?** The Active [Investigations](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), each with its [Progress circle](../gui.md#glossary) and its [Completion estimate](../gui.md#glossary).

## Mission site urgency

A [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) about to expire and one just lost both stand out from the others. The Player sees the first in time to deploy to it, and learns of the second here, because an Expired Mission site alone [opens no Turn summary](turn-summary.md#summary-events). So a lost Mission site stays in the Situation panel until the next [Advance turn](../../foundation/engine-contract.md#player-actions-and-turns).

# Screenshot

The Situation Panel as the game draws it:

![Situation Screenshot](../../../../images/screens/situation-panel.png)

_Captured on 2026-12-28 02:17 UTC._
