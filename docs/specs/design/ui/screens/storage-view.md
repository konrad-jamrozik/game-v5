# Storage View

| Metadata | Value |
| --- | --- |
| Spec ID | STVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Storage View of the Campaign screen is for, why it hides some Items, and why buying and selling are one trade. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Storage View is where the Player manages the gear of the [Agency](../../mechanics/domain-model.md#agency-and-agents) in one place: what it owns, how much of it the Agents have on them, what it is worth, and what can be bought and sold.

It is one of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), and it [covers the whole screen](campaign-screen.md#hiding-the-side-panel), so that the gear and the trade stand side by side. What is bought here is put on Agents in the [Agents View](agents-view.md).

# Items not yet Unlocked

Finding new gear is part of what the Player discovers, as finding new [Compendium](../../mechanics/compendium.md) articles is. So the Storage View shows an [Item](../../mechanics/equipment.md#glossary) or an AmmoType only once it is [Unlocked](../../mechanics/equipment.md#glossary) or the [Agency](../../mechanics/domain-model.md#agency-and-agents) owns it, and nothing tells the Player which interrogation would unlock one.

What the Agency owns without its being Unlocked, e.g. from [Spoils of war](../../mechanics/equipment.md#glossary), can be sold here but not bought.

# Trading

Buying and selling one [Item](../../mechanics/equipment.md#glossary) are the two directions of one count, so each Item has one control for both. The counts of all Items and [Ammo](../../mechanics/combat.md#ammo) are gathered into one trade, so that the Player can sell and buy several kinds at once and see what the trade brings and costs before committing. The sale is made first, so that its money pays for the purchase. A trade needs no confirmation, because it can be undone. Rounds are traded as many at a time as the `price` of their AmmoType pays for, since one round alone is worth next to nothing.

Selling takes nothing off an [Agent](../../mechanics/domain-model.md#agency-and-agents) unless the Player allows it, anew each time they open the view, and then they see which Agents lose what. The worth of everything the [Agency](../../mechanics/domain-model.md#agency-and-agents) owns therefore stands beside the worth of what is in [Storage](../../mechanics/equipment.md#glossary), i.e. of what can be sold without taking anything off an Agent.

# Equip button

Trading and equipping go hand in hand, so the Storage View and the [Equip table](agents-view.md#equip-table) lead to each other: the Player puts what was just bought on the [Agents](../../mechanics/domain-model.md#agency-and-agents) and comes back. Two controls never lead to the same place, so a Player who came from the Equip table is offered only the way back to it.

# Screenshot

The Storage View as the game draws it:

![Storage View Screenshot](../../../../images/screens/storage-view.png)

_Captured on 2026-12-28 02:17 UTC._
