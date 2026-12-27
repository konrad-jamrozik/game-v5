# Attributes

| Metadata | Value |
| --- | --- |
| Spec ID | ATTR |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The twelve Attributes of a Combatant, the Attribute level that says how good they are in each, what raises it, the Stats that follow from it, and what the CombatantArchetype, TacticalCombatTeam, and AttributeParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

When one number says how good a Combatant is, every Combatant is a better or a worse copy of the next. The Attributes tell apart what each is good at, so that a light scout who runs far and goes unseen differs from a heavy gunner who carries much and stands firm when shot at, though neither is the better one.

Each Attribute answers one question about a Combatant, and its Attribute level answers it by one number and a word for it, e.g. "Average". So a [Player](../../governance/conventions/spec-conventions.md#participants) sees at once that somebody is average at most things and superb at one. Kilograms, Tiles, and degrees come second: they are Stats, each of which follows from an Attribute level and is looked up by whoever wants to know more.

An Attribute level has no top, and each costs more than the one before it, so that a beginner gets better soon and a master slowly.

Today only a [Tactical combat](tactical-combat.md) reads any of this, and those who fight it are its own: no Agent and no Enemy of a Campaign has Attributes yet.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Attribute | One of twelve lasting things that a [Combatant](domain-model.md#combat) can be good at, e.g. Speed. | Characteristic; ability |
| Attribute level | How good a Combatant is in one Attribute: a number from 0 up, whose whole part has a word, e.g. 5.2, which is Average. | Attribute value; Attribute score; grade |
| Average level | The average of the twelve Attribute levels of one Combatant, which says how good they are on the whole. | Overall level |
| Combat skill | One of the four Attributes that nobody has without having learned them: Shooting accuracy, Throwing accuracy, Melee skill, or Stealth. | Fighting Attribute |
| Attribute points | What raises an Attribute level: as many of them as the next one costs bring it there. | Skill points |
| Stat | One number of a Combatant that follows from their Attribute levels and that the rules of a [Tactical combat](tactical-combat.md) read, e.g. how many kilograms they carry with ease. | Derived Attribute; secondary Attribute |
| Health | The Stat that says how much harm a Combatant takes before they die, in the measure of the damage of a [Weapon](combat.md#weapon). | Hit points; HP |
| Level factor | What a time or an angle that the content states for a trained soldier is multiplied by for another Combatant: less than 1 for a better one, and more than 1 for a worse one. | Attribute factor; skill factor; Attribute modifier |
| Combatant archetype | One kind of Combatant, told by their Attribute level and by what they carry: one CombatantArchetype [GDR](../foundation/core-concepts.md#game-build-and-content). | Class, naming a Combatant archetype; build; Attribute profile |

# The twelve Attributes

The twelve are four of the body, the four Combat skills, and four of the mind and the senses. None stands in for another, so an unusual mix, e.g. strong and soon out of breath, plays in a way of its own.

| Group | Attribute | What it says of a Combatant |
| --- | --- | --- |
| Physical | Toughness | How much harm they take before they fall, i.e. their Health, and how much it takes to knock them out. |
| Physical | Strength | How much they carry with ease, and how far they throw. |
| Physical | Speed | How fast they go. |
| Physical | Endurance | How long they keep up hard exertion, and how soon they have their breath back. |
| Combat skills | Shooting accuracy | How near to where they aim their shots go. |
| Combat skills | Throwing accuracy | How near to where they throw something that comes down. |
| Combat skills | Melee skill | How well they strike hand to hand, and how well they ward off such a strike. |
| Combat skills | Stealth | How near they come unnoticed, and how little is heard of them. |
| Mental and sensory | Perception | How far they see, and how soon they notice or hear an opponent. |
| Mental and sensory | Composure | How much fire they bear before they keep their head down. |
| Mental and sensory | Willpower | How much loss and fear they bear before they may lose their nerve. |
| Mental and sensory | Reflexes | How soon they answer what happens, and how fast they bring a weapon to bear. |

**Informative rationale:** Composure and Willpower are two Attributes because a fight presses on a person in two ways. One who keeps calm when shot at may still lose heart when friends fall, and one who would never give up may still keep their head down while bullets fly.

# Attribute levels

An Attribute level is read as a word first and as a number beside it. The word belongs to the whole part of the number, and the rest tells how far the Combatant is on the way to the next word. The Combat skills have words of their own, because nobody is a professional at being strong, e.g. "Average professional" beside "Average". Both lists of words run along the same numbers, so that an Attribute level is equally good whichever word it has. Past the last word the list goes on by counting, e.g. "Superhuman II".

The rules read the Attribute level alone, never the word and never the Attribute points, and a part of an Attribute level brings a part of what a whole one does.

Attribute points raise it. Each Attribute level costs more of them than the one before it, so that the first come fast and the last take a career. Today they only tell how good an [Agent](domain-model.md#agency-and-agents) is who has survived a number of Missions, since each [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) brings the same Attribute points to all twelve Attributes.

# Stats

A Stat follows from an Attribute level by one short rule, so that a Player who asks can check it. The rules are of three kinds:

- **One Attribute level counts evenly.** Most Stats are of this kind, e.g. each Attribute level of Strength adds as many kilograms to the Carrying capacity.
- **Two Combatants are compared.** Where one works against another, only the difference between their Attribute levels counts, e.g. how far the Perception of one who looks is above the Stealth of one who hides. So one Attribute level more is worth the same wherever the two stand.
- **The content states it for a trained soldier.** What a Weapon does in the hands of one is told by its own numbers, and the Level factor makes them better or worse for everybody else, e.g. a shot straighter. It never makes them nothing, so that the best shooter still misses sometimes.

A trained soldier is as good as an [Enemy](domain-model.md#combat) who is a Soldier, and that is special for this and for nothing else.

# CombatantArchetype

Which kinds of Combatant there are is content, so that one is added or tuned without a change of rule. Each Combatant archetype is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CombatantArchetype, in `combatant_archetypes.yaml`. It takes nothing from an [AgentArchetype](agents-spec.md#agentarchetype) or an [EnemyArchetype](combat.md#enemyarchetype), so that a kind is tried in a [Tactical combat](tactical-combat.md) without a change to any [Campaign](../foundation/core-concepts.md#campaign-and-session). Both sides have the one Type, so that an [Agent](domain-model.md#agency-and-agents) and an [Enemy](domain-model.md#combat) are measured alike.

A Combatant archetype has one Attribute level for all twelve Attributes, so that one number tells how dangerous an Enemy is, and one Combatant archetype serves every Agent, whom their Missions tell apart.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the Combatant archetype, e.g. "Soldier", which no other has. |
| `description` | One line on what sets the Combatant archetype apart. |
| `side` | The side it is made for, `agents` or `enemies`. No rule keeps a Combatant archetype from the other side. |
| `level` | The Attribute level of the Combatant in each of the twelve Attributes, before what their Missions add. |
| `terror` | Optional: how much the first sight of such a [Combatant](domain-model.md#combat) shakes the will of an opponent to fight on: a whole number from 0 to 100, and 0 when absent. |
| `weapon` | A reference to the [Weapon](combat.md#weapon) it carries, one that a [WeaponHandling](tactical-combat.md#weaponhandling) names. |
| `armor` | A reference to the [Armor](combat.md#armor) it wears. |
| `explosives` | Optional: how many of which [Explosives](tactical-combat.md#explosive) it carries: a mapping from the identifier of each to a whole number from 1 to 9. It carries none when absent. |

# TacticalCombatTeam

Teams worth setting against each other are content too, so that a fight is tried at once. Each is one GDR of Type TacticalCombatTeam, in `tactical_combat_teams.yaml`, and serves only to be picked: no rule reads it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the team, e.g. "Patrol", which no other team of its side has. |
| `side` | The side it is a team of, `agents` or `enemies`. |
| `combatants` | Who is in the team, in the order of its side: a list of lines, each for some Combatants who are alike. |

Each line has these properties, and what it leaves out is as in the Combatant archetype:

| Property | Meaning |
| --- | --- |
| `archetype` | A reference to the Combatant archetype, whose `side` is that of the team. |
| `count` | How many of them there are: a whole number of at least 1. |
| `missions` | Optional: how many Missions each of them has survived, which raises their Attribute levels: a whole number, and 0 when absent. |
| `weapon`, `armor`, `explosives` | Optional: what each of them carries in place of what the Combatant archetype does. |

# AttributeParameters

How fast somebody gets better is content, so that a career is made longer or shorter without a change of rule. One GDR of Type AttributeParameters, in `attribute_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter).

| Property | Meaning |
| --- | --- |
| `level_cost` | The Attribute points that the first Attribute level costs. Raise it, and everybody gets better more slowly. |
| `level_cost_growth` | How many times as much each further Attribute level costs as the one before it: at least 1. Raise it, and the best pull ahead less. |
| `mission_points` | The Attribute points that a survived Mission brings to each of the twelve Attributes. |

# TODOs

- TODO (later): The Attributes of the [Agents](domain-model.md#agency-and-agents) and the [Enemies](domain-model.md#combat) of a [Campaign](../foundation/core-concepts.md#campaign-and-session), in place of the AgentArchetype and the EnemyArchetypes.
- TODO (later): Attacks on the mind, which Willpower resists.
