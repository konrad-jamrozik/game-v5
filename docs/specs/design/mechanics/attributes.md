# Attributes

| Metadata | Value |
| --- | --- |
| Spec ID | ATTR |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The twelve Attributes of a Combatant, what each says of it, and the AttributeProfile GDRs, which hold the kinds of Combatant there are. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

When one number says how good a Combatant is, every Combatant is a better or a worse copy of the next. The Attributes tell apart what each is good at, so that a light scout who runs far and goes unseen differs from a heavy gunner who carries much and stands firm when shot at, though neither is the better one.

Each Attribute answers one question about a Combatant, and none stands in for another. So an unusual mix, e.g. strong and soon out of breath, plays in a way of its own.

Attributes stand apart from how a fight reads them. Today only a [Tactical combat](tactical-combat.md) does, and no Agent of a Campaign has them.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Attribute | One of twelve lasting numbers that each say how good a [Combatant](domain-model.md#combat) is at one thing, e.g. how fast it goes. | Stat; characteristic |
| Attribute profile | One kind of Combatant, told by its Attributes: one AttributeProfile [GDR](../foundation/core-concepts.md#game-build-and-content). | Class, naming an Attribute profile; build |

# The twelve Attributes

The twelve are four physical ones, four of what a Combatant has learned for a fight, and four of its mind and its senses. Each is a whole number from 1 to 1,000. `health` counts the harm a Combatant takes before it falls. Each other Attribute is measured against 100, which is what a trained soldier has.

| Category | Attribute | Property | What it says of a Combatant |
| --- | --- | --- | --- |
| Physical | Health | `health` | How much harm it takes before it falls, and how much it takes to knock it out. |
| Physical | Strength | `strength` | How much it carries with ease, and how far it throws. |
| Physical | Speed | `speed` | How fast it goes. |
| Physical | Endurance | `endurance` | How long it keeps up hard exertion, and how soon it has its breath back. |
| Fighting | Shooting accuracy | `shooting_accuracy` | How near to where it aims its shots go, and how fast it settles its weapon. |
| Fighting | Throwing accuracy | `throwing_accuracy` | How near to where it throws something that comes down. |
| Fighting | Melee skill | `melee_skill` | How well it strikes hand to hand, and how well it wards off such a strike. |
| Fighting | Stealth | `stealth` | How long it goes unnoticed. |
| Mental and sensory | Composure | `composure` | How little the fire of its opponents holds it down. |
| Mental and sensory | Willpower | `willpower` | How little its own wounds and the fall of others shake its will to fight on. |
| Mental and sensory | Reflexes | `reflexes` | How soon it reacts to what happens around it. |
| Mental and sensory | Perception | `perception` | How soon it notices an opponent. |

**Informative rationale:** Composure and Willpower are two Attributes because a fight presses on a person in two ways. One who keeps calm when shot at may still lose heart when friends fall, and one who would never give up may still keep their head down while bullets fly.

# AttributeProfile

Which kinds of Combatant there are is content, so that one is added or tuned without a change of rule. Each Attribute profile is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) AttributeProfile, in `attribute_profiles.yaml`, which serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). It holds every Attribute but `health` and `shooting_accuracy`, which whoever sends a Combatant into a fight supplies apart from its Attribute profile.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Attribute profile, e.g. "Heavy infantry". It is non-empty text. |
| `enemy_archetype` | Optional: a reference to the [EnemyArchetype](combat.md#enemyarchetype) whose [Enemies](domain-model.md#combat) have the Attribute profile. Each EnemyArchetype is named by exactly one Attribute profile. |
| `strength`, `speed`, `endurance`, `throwing_accuracy`, `melee_skill`, `stealth`, `composure`, `willpower`, `reflexes`, `perception` | Each the Attribute of that name. |
| `terror` | Optional: how much the first sight of such a [Combatant](domain-model.md#combat) frightens an opponent: a whole number from 0 to 100, and 0 when absent. |

# TODOs

- TODO (later): The Attributes of an [Agent](domain-model.md#agency-and-agents) in a [Campaign](../foundation/core-concepts.md#campaign-and-session), and how they grow.
- TODO (later): Attacks on the mind, which Willpower resists.
