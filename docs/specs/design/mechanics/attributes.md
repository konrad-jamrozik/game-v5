# Attributes

| Metadata | Value |
| --- | --- |
| Spec ID | ATTR |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The twelve Attributes of a Combatant, and what each says of it; the CombatantArchetype GDRs, which hold the kinds of Combatant that fight a Tactical combat; and the TacticalCombatTeam GDRs, which hold teams of them. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

When one number says how good a Combatant is, every Combatant is a better or a worse copy of the next. The Attributes tell apart what each is good at, so that a light scout who runs far and goes unseen differs from a heavy gunner who carries much and stands firm when shot at, though neither is the better one.

Each Attribute answers one question about a Combatant, and none stands in for another. So an unusual mix, e.g. strong and soon out of breath, plays in a way of its own.

Nobody is drawn up Attribute by Attribute. A Combatant archetype is one whole kind of Combatant, with its Attributes and what it carries, and both sides of a fight are made of such kinds.

Today only a [Tactical combat](tactical-combat.md) reads any of this, and those who fight it are its own: no Agent and no Enemy of a Campaign has Attributes yet.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Attribute | One of twelve lasting numbers that each say how good a [Combatant](domain-model.md#combat) is at one thing, e.g. how fast it goes. | Stat; characteristic |
| Combatant archetype | One kind of Combatant of a [Tactical combat](tactical-combat.md), told by its Attributes and by what it carries: one CombatantArchetype [GDR](../foundation/core-concepts.md#game-build-and-content). | Class, naming a Combatant archetype; build; Attribute profile |

# The twelve Attributes

The twelve are four physical ones, four of what a Combatant has learned for a fight, and four of its mind and its senses. Each is a whole number from 1 to 1,000. `health` counts the harm a Combatant takes before it dies, in the measure of the damage of a [Weapon](combat.md#weapon), e.g. three hits that each take 10 kill one with a `health` of 30. Each other Attribute is measured against 100, which is what a trained soldier has.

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

# CombatantArchetype

Which kinds of Combatant there are is content, so that one is added or tuned without a change of rule. Each Combatant archetype is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatantArchetype, in `combatant_archetypes.yaml`, which serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter). It is complete by itself and takes nothing from an [AgentArchetype](agents-spec.md#agentarchetype) or an [EnemyArchetype](combat.md#enemyarchetype), so that a kind is tried in a [Tactical combat](tactical-combat.md) without a change to any [Campaign](../foundation/core-concepts.md#campaign-and-session). Both sides have the one Type, so that an [Agent](domain-model.md#agency-and-agents) and an [Enemy](domain-model.md#combat) are measured alike.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combatant archetype, e.g. "Heavy infantry". It is non-empty text, and no two have the same. |
| `description` | One line on what sets the Combatant archetype apart. It is non-empty text. |
| `side` | The side it is made for, `agents` or `enemies`. Each side has at least one, and no rule keeps a Combatant archetype from the other side. |
| `health`, `strength`, `speed`, `endurance`, `shooting_accuracy`, `throwing_accuracy`, `melee_skill`, `stealth`, `composure`, `willpower`, `reflexes`, `perception` | Each the Attribute of that name. |
| `terror` | Optional: how much the first sight of such a [Combatant](domain-model.md#combat) frightens an opponent: a whole number from 0 to 100, and 0 when absent. |
| `weapon` | A reference to the [Weapon](combat.md#weapon) it carries, one that a [WeaponHandling](tactical-combat.md#weaponhandling) names. |
| `armor` | A reference to the [Armor](combat.md#armor) it wears. |
| `explosives` | Optional: how many of which [Explosives](tactical-combat.md#explosive) it carries: a mapping from the identifier of each to a whole number from 1 to 9. It carries none when absent. |

# TacticalCombatTeam

Teams worth setting against each other are content too, so that a fight is tried at once. Each is one GDR of Type TacticalCombatTeam, in `tactical_combat_teams.yaml`, which serves the [Display content purpose](../foundation/game-data-records.md#gdr-purpose-display-content): no rule reads it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the team, e.g. "Patrol". It is non-empty text, and no two teams of one side have the same. |
| `side` | The side it is a team of, `agents` or `enemies`. Each side has at least one. |
| `combatants` | Who is in the team, in the order of its side: a mapping from the identifier of each Combatant archetype, whose `side` is that of the team, to how many of it there are, a whole number of at least 1. |

# TODOs

- TODO (later): The Combatant archetypes in a [Campaign](../foundation/core-concepts.md#campaign-and-session), in place of the AgentArchetype and the EnemyArchetypes, and how the Attributes of an [Agent](domain-model.md#agency-and-agents) grow.
- TODO (later): Attacks on the mind, which Willpower resists.
