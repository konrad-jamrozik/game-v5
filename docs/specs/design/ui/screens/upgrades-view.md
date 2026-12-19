# Upgrades View

| Metadata | Value |
| --- | --- |
| Spec ID | UVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Upgrades View of the Campaign screen is for, and what it tells the Player of an Upgrade. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Upgrades View, one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), is where the Player spends money on the [Agency](../../mechanics/domain-model.md#agency-and-agents) itself. It answers two questions for each [Upgrade](../../mechanics/domain-model.md#agency-and-agents): what one more purchase changes, and whether the Agency can afford it.

# Upgrade cards

An [Upgrade](../../mechanics/domain-model.md#agency-and-agents) is bought one purchase at a time, so its card shows the value it raises as it is now and as it would be after one more purchase, beside the price. It also shows how often the Upgrade has been bought, and how often it can be where there is a limit. When the Player cannot buy it, the card says why: the limit is reached, or money is missing, and then how much.

# Screenshot

The Upgrades View as the game draws it:

![Upgrades View Screenshot](../../../../images/screens/upgrades-view.png)

_Captured on 2026-12-12 04:11 UTC._
