# Storage View

| Metadata | Value |
| --- | --- |
| Spec ID | STVIEW |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Storage View of the Campaign screen shows of the Agency's Items and Ammo and of what it can buy, and how it sells and buys them. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Storage View is where the Player manages the agency's gear in one place: what it owns, who wears it, what it is worth, what it can buy, and what it buys and sells. It covers the whole screen, as [Hiding the Side panel](campaign-screen.md#hiding-the-side-panel) says, so that the table and the trade stand side by side. It is the fourth of the Operations [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md). Its header shows the agency's money and what a value is, as the share of the price that [`sale_price_fraction`](../../mechanics/equipment.md#selling-items) gives, in words where it is a half and as a percentage otherwise, e.g. "Value is half the price" or "Value is 40% of the price".

Finding new gear is part of what the Player discovers, as finding new [Compendium](../../mechanics/compendium.md) articles is, so the Storage View shows an Item only once it is [Unlocked](../../mechanics/equipment.md#unlocked-items) or owned, and nothing says which interrogation would unlock one.

# Equip button

Trading and equipping go hand in hand, so a neutral Equip button at the right end of the title row, before the [Back control](../gui.md#glossary), opens the [Equip table](agents-view.md#equip-table) of the [Agents View](agents-view.md) as a [Follow](campaign-screen.md#view-trail). The Player puts what was just bought on the Agents and returns with the Back control, "‹ [Storage](../../mechanics/equipment.md#glossary)"; the Equip table's Storage button leads back the same way. While the Back control already returns to the Equip table, the Equip button is not shown, so that two controls never lead to the same place.

# Totals

The header ends with what all the gear is worth, so that the totals cost the table below no height: the [Sale value](../../mechanics/equipment.md#glossary) of everything the agency owns, and of what is in [Storage](../../mechanics/equipment.md#storage), i.e. what selling all of it without taking anything off an [Agent](../../mechanics/domain-model.md#agency-and-agents) would bring, e.g. "Owned worth 157.50 · Available worth 102.50", each with two decimals when it is not whole.

# Storage table

The [Storage](../../mechanics/equipment.md#glossary) table lists every [Item](../../mechanics/equipment.md#glossary) and [AmmoType](../../mechanics/combat.md#ammotype) that is [Unlocked](../../mechanics/equipment.md#glossary) or whose [Owned count](../../mechanics/equipment.md#glossary) is above 0, in three groups, Weapons, [Ammo](../../mechanics/combat.md#ammo), and Armor, each under a group row that sums its category's counts: the Owned count, the [Equipped count](../../mechanics/equipment.md#glossary), and the count in Storage. Within a group, the rows are in the order the [Game build](../../foundation/core-concepts.md#game-build-and-content) supplies them; a group with no row says "Nothing yet". The columns are:

| Column | What it shows |
| --- | --- |
| Item | The `name` of the Item or the AmmoType. |
| Stats | For a Weapon, its `base_weapon_damage` with the sword icon and its AmmoType's `name`, e.g. "14 ⚔ Rifle ammo"; for an Armor, its `base_armor` with the shield icon, e.g. "20 🛡"; for an AmmoType, its count in Storage against the rounds [Ammo short](../../mechanics/equipment.md#ammo-short) asks for, e.g. "95 / 130", with the number of Agents that Ammo short counts for it in its tooltip. While the AmmoType is [Ammo short](../../mechanics/equipment.md#glossary), its Stats are in Accent text with the warning icon in Warning, whose tooltip names the AmmoType, its rounds in Storage, and the rounds it falls short of, e.g. "Pistol ammo 69, below 70 for 7 Agents". |
| Owned, Equip., Avail. | The Owned count, the Equipped count, or "–" for an AmmoType, and the count in Storage. |
| Price | Its `price`, for one Item or one round; empty for an Item that is not Unlocked. |
| Value | The Sale value of one, [with two decimals](../gui.md#decimal-quantities-shown) when it is not whole, e.g. "0.50". |
| Sell · Buy | The row's trade count, which sells when below 0 and buys when above 0. The header reads "Sell" over the left of the column and "Buy" over its right, the directions its arrows move the count. |

## Trade count

Buying and selling one Item are the two directions of one count, so each row has one control for both, its trade count, which starts at 0. The header names the directions, so the control spends no width on words:

- **Arrows:** the left arrow "◀" moves the count one step towards selling and the right arrow "▶" one step towards buying, 10 with Shift and 100 with [Ctrl](../gui.md#glossary), as a stepper does; e.g. from "+22" the left arrow gives "+21", i.e. buys one fewer, rather than selling an equipped Item. The left arrow is disabled only once the count reaches the sale limit, i.e. minus the count in Storage, or minus the Owned count while Allow selling equipped is checked; the right arrow only once the count reaches 0 for an Item that is not Unlocked.
- **The count:** a number field between them that shows the count with its sign and its direction's colour, e.g. "−5" in Positive, because a sale brings money, and "+10" in Accent text, because a purchase spends it, or "0" in Text muted, with the tooltip "Sell 5" or "Buy 10". Typing a number below 0 sells and above 0 buys.
- **"all":** before the left arrow, it sets the count to the sale limit.

# Trading

A trade panel on the right of the table, running the height of the view and taking all the width the table leaves, gathers the trade counts into one trade, so that the Player can sell and buy several kinds of Items and Ammo at once and see what the trade brings and costs before committing, without the trade taking height from the table. Its parts run from its top, the lists last, so that adding to them never moves the controls:

1. **What it brings and costs:** the [Sale value](../../mechanics/equipment.md#selling-items) of the sale, rounded down once as the action rounds it, the [cost](../../mechanics/equipment.md#buying-items) of the purchase, and the money after both, e.g. "Earns +155 · Costs 120 · Money after 4,435". While the cost is above the money and the Sale value together, the cost is in Danger and the panel says how much money is missing.
2. **Allow selling equipped:** a checkbox, unchecked whenever the Storage View opens. While it is unchecked, no Item sells more than its count in Storage. While it is checked and the sale takes Items off [Agents](../../mechanics/domain-model.md#agency-and-agents), the panel says how many, e.g. "3 Agents lose equipment", with one line per such Agent in its tooltip in the order [Selling Items](../../mechanics/equipment.md#selling-items) takes them, e.g. "Jan Kowalski loses Rifle → Knife".
3. **Reset,** which sets every trade count to 0, and the primary **Trade,** which makes one [`sellItems`](../../mechanics/equipment.md#selling-items) of what is sold, with the checkbox as `takeEquipped`, when anything is, and then one [`buyItems`](../../mechanics/equipment.md#buying-items) of what is bought when anything is, so that the sale's money pays for the purchase. It acts at once and without a confirmation, because Undo Action takes each [Player action](../../foundation/engine-contract.md#player-actions-and-turns) back once the Storage View is closed. Both are disabled while every count is 0, and Trade also while the cost is above the money and the Sale value together.
4. **What is sold and bought:** each Item and AmmoType whose trade count is below 0, one per line, by how many and `name`, under the label "Selling", and each whose trade count is above 0 under the label "Buying", e.g. "2 Rifles" under Selling and "100 Pistol ammo" under Buying. The two lists stand side by side, and a list longer than the panel has room for scrolls inside it.

After a trade every count is 0 again, and what was bought is in Storage, ready to [equip](agents-view.md#equipment-picker).

# Screenshot

The Storage View as the game draws it:

![Storage View Screenshot](../../../../images/screens/storage-view.png)

_Captured on 2026-11-27 01:19 UTC._
