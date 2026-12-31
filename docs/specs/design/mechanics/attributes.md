# Attributes

| Metadata | Value |
| --- | --- |
| Spec ID | ATTR |
| Family | Mechanics |
| Audience | Engine designer, Content designer, Implementer |
| Owns | The twelve Attributes of a Combatant, the Attribute level that says how good they are in each, what raises it, the Stats that follow from it, and what the TacticalCombatTeam and AttributeParameters GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

When one number says how good a Combatant is, every Combatant is a better or a worse copy of the next. The Attributes tell apart what each is good at, so that a light scout who runs far and goes unseen differs from a heavy gunner who carries much and stands firm when shot at, though neither is the better one.

Each Attribute answers one question about a Combatant, and its Attribute level answers it by one number and a word for it, e.g. "Average". So a [Player](../../governance/conventions/spec-conventions.md#participants) sees at once that somebody is average at most things and superb at one. Kilograms, Tiles, and degrees come second: they are Stats, each of which follows from an Attribute level and is looked up by whoever wants to know more.

An Attribute level has no top, and each costs more than the one before it, so that a beginner gets better soon and a master slowly.

Agents and Enemies are measured alike, so that a Player can weigh one against the other. [Agents](agents-spec.md) says how an Agent earns what raises their Attribute levels, and [Tactical Combat](tactical-combat.md) what the Stats do in a fight.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Attribute | One of twelve lasting things that a [Combatant](domain-model.md#combatants) can be good at, e.g. Speed. | Characteristic; ability |
| Attribute level | How good a Combatant is in one Attribute: a number from 0 up, whose whole part has a word, e.g. 5.2, which is Average. | Attribute value; Attribute score; grade |
| Average level | The average of the twelve Attribute levels of one Combatant, which says how good they are on the whole. | Overall level; skill or base skill, naming how good an Agent or an Enemy is on the whole |
| Combat skill | One of the four Attributes that nobody has without having learned them: Shooting accuracy, Throwing accuracy, Melee skill, or Stealth. | Fighting Attribute |
| Attribute points | What raises an Attribute level: as many of them as the next one costs bring it there. | Skill points |
| Stat | One number of a Combatant that follows from their Attribute levels and that the rules read, e.g. how many kilograms they carry with ease. | Derived Attribute; secondary Attribute |
| Health | The Stat that says how much harm a Combatant takes before they die, in the measure of the damage of a [Weapon](combat.md#weapon). | Hit points; HP; max health; base health; current health, for which say the Health they have left |
| Level factor | What a time or an angle that the content states for a trained soldier is multiplied by for another Combatant: less than 1 for a better one, and more than 1 for a worse one. | Attribute factor; skill factor; Attribute modifier |
| Combatant archetype | One kind of Combatant, told by their Attribute level and by what they carry: the [AgentArchetype](agents-spec.md#agentarchetype) or one [EnemyArchetype](combat.md#enemyarchetype). | Class, naming a Combatant archetype; build; Attribute profile |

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

The two lists stand side by side, the highest Attribute level at the top, as on a ladder. Beside each Attribute level stand the Combatant archetypes whose Attribute level it is, so that a Player who reads a word knows whom it matches: an average new [Agent](domain-model.md#agency-and-agents) stands where the AgentArchetype stands, and each kind of [Enemy](domain-model.md#combatants) where their EnemyArchetype stands.

![A ladder of the Attribute levels from 0 at the bottom to 13 at the top. Each row gives the Attribute level, the word of a Combat skill, the word of any other Attribute, and who stands there, i.e. the Combatant archetypes of the game data whose Attribute level it is. Thick lines part the four ranges of colour: 0 to 3, 4 to 7, 8 and 9, and 10 and more.](../../../images/visuals/attributes/attribute-ladder.svg 'The words of the Attribute levels, in the colours in which the game shows them, and who stands there in the game data of today.')

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| The number at the left of a row | The whole part of an Attribute level | Decided: every whole number from 0 up has a word, and the ladder ends at the last word |
| The two words of a row, in the colour of its range | The word of a Combat skill, and the word of any other Attribute, at that Attribute level | Decided by the Game designer, and listed in the table below |
| The colour of a row, and the four boxes at the bottom | The range of the Attribute level: 0 to 3, 4 to 7, 8 and 9, and 10 and more | The colours in which the game shows an Attribute level on every screen |
| The names at the right of a row | Who stands there: each Combatant archetype whose `level` is that Attribute level | Read from the game data of today, i.e. the [AgentArchetype](agents-spec.md#agentarchetype) and each [EnemyArchetype](combat.md#enemyarchetype) |

<!-- visual: numbers -->

| Attribute level | Word of a Combat skill | Word of any other Attribute |
| --------------- | ---------------------- | --------------------------- |
| 0               | Nonexistent            | Abysmal                     |
| 1               | Dabbling               | Feeble                      |
| 2               | Amateur                | Poor                        |
| 3               | Aspirant               | Weak                        |
| 4               | Junior professional    | Subpar                      |
| 5               | Average professional   | Average                     |
| 6               | Solid professional     | Solid                       |
| 7               | Superb professional    | Superb                      |
| 8               | Elite                  | Elite                       |
| 9               | Super-elite            | Super-elite                 |
| 10              | Master                 | World-class                 |
| 11              | Grandmaster            | Epic                        |
| 12              | Legend                 | Legendary                   |
| 13              | Superhuman             | Superhuman                  |

The rules read the Attribute level alone, never the word and never the Attribute points, and a part of an Attribute level brings a part of what a whole one does.

Attribute points raise it. Each Attribute level costs more of them than the one before it, so that the first come fast and the last take a career. An [Agent](domain-model.md#agency-and-agents) earns them [by the Missions they live through](agents-spec.md#mission-growth) and [by learning at the base](agents-spec.md#training-growth), as many for each of the twelve Attributes. An [Enemy](domain-model.md#combatants) earns none and stays as good as their kind is.

**Formulas:** [Attribute level](../../../derived/formulas.md#growth--attribute-level), [Attribute points from one level to the next](../../../derived/formulas.md#growth--attribute-points-from-a-whole-attribute-level-to-the-next), and [Average level](../../../derived/formulas.md#attributes--average-level).

# Stats

A Stat follows from an Attribute level by one short rule, so that a Player who asks can check it. The rules are of three kinds:

- **One Attribute level counts evenly.** Most Stats are of this kind, e.g. each Attribute level of Strength adds as many kilograms to the Carrying capacity.
- **Two Combatants are compared.** Where one works against another, only the difference between their Attribute levels counts, e.g. how far the Perception of one who looks is above the Stealth of one who hides. So one Attribute level more is worth the same wherever the two stand.
- **The content states it for a trained soldier.** What a Weapon does in the hands of one is told by its own numbers, and the Level factor makes them better or worse for everybody else, e.g. a shot straighter. It never makes them nothing, so that the best shooter still misses sometimes.

A trained soldier is as good as an [Enemy](domain-model.md#combatants) who is a Soldier, and that is special for this and for nothing else.

**Formulas of the Stats that follow from each Attribute:** [Toughness](../../../derived/formulas.md#toughness), [Strength](../../../derived/formulas.md#strength), [Speed](../../../derived/formulas.md#speed), [Endurance](../../../derived/formulas.md#endurance), [Shooting accuracy](../../../derived/formulas.md#shooting-accuracy), [Throwing accuracy](../../../derived/formulas.md#throwing-accuracy), [Melee skill](../../../derived/formulas.md#melee-skill), [Stealth](../../../derived/formulas.md#stealth), [Perception](../../../derived/formulas.md#perception), [Composure](../../../derived/formulas.md#composure), [Willpower](../../../derived/formulas.md#willpower), and [Reflexes](../../../derived/formulas.md#reflexes).

# Combatant archetypes

A Combatant archetype has one Attribute level for all twelve Attributes, so that one number tells how dangerous an [Enemy](domain-model.md#combatants) of a kind is. Each kind of Enemy has a Combatant archetype of its own. One serves every [Agent](domain-model.md#agency-and-agents) and stands for an average new one. What tells two Agents apart is [what they were good at when they came](agents-spec.md#attributes-of-a-new-agent), and what they have lived through and learned since.

A fight that a simulator starts reads the same Combatant archetypes as a [Campaign](../foundation/core-concepts.md#campaign-and-session) does, so that what is found out there holds for a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions).

# TacticalCombatTeam

Teams worth setting against each other are content, so that a fight is tried at once. Each is one [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) TacticalCombatTeam, in `tactical_combat_teams.yaml`, and serves only to be picked in a simulator: no rule reads it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the team, e.g. "Patrol", which no other team of its side has. |
| `side` | The side it is a team of, `agents` or `enemies`. |
| `combatants` | Who is in the team, in the order of its side: a list of lines, each for some Combatants who are alike. |

Each line has these properties, and what it leaves out is as in the Combatant archetype:

| Property | Meaning |
| --- | --- |
| `archetype` | A reference to the Combatant archetype: the AgentArchetype where the `side` of the team is `agents`, and an EnemyArchetype where it is `enemies`. |
| `count` | How many of them there are: a whole number of at least 1. |
| `level` | Optional: the Attribute level of each of them in all twelve Attributes, more than 0, in place of that of the Combatant archetype. With it a team stays as good as it is when the Combatant archetype changes, so that what was found out in its fights still counts. |
| `weapon`, `armor`, `explosives` | Optional: what each of them carries in place of what the Combatant archetype does. |

# AttributeParameters

How fast somebody gets better is content, so that a career is made longer or shorter without a change of rule. One GDR of Type AttributeParameters, in `attribute_parameters.yaml`, bundles these numbers. It serves the [Calculation parameter purpose](../foundation/game-data-records.md#gdr-purpose-calculation-parameter).

| Property | Meaning |
| --- | --- |
| `level_cost` | The Attribute points that the first Attribute level costs. Raise it, and everybody gets better more slowly. |
| `level_cost_growth` | How many times as much each further Attribute level costs as the one before it: at least 1. Raise it, and the best pull ahead less. |
| `mission_points` | The Attribute points that a Mission brings to each of the twelve Attributes of an Agent who survives it: a non-empty list of whole numbers of at least 0. The first entry is for the first Mission that the Agent survives, the second for the second, and so on, and the last entry also holds for every Mission after it. |

# TODOs

- TODO (later): Attacks on the mind, which Willpower resists.
