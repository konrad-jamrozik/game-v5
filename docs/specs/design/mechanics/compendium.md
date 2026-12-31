# Compendium

| Metadata | Value |
| --- | --- |
| Spec ID | COMP |
| Family | Mechanics |
| Audience | Engine designer, Content designer, UI designer, Implementer |
| Owns | What each kind of Compendium article is for, what the properties of a CompendiumArticle mean, how an author writes a Placeholder, when an article is Player-visible, and what the links between articles are for. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Player learns the game by playing it, but needs somewhere to look things up: what to do first, what an Attribute is good for, or what an Enemy is. The Compendium is that reference, written by the Game designer as game data. It is a set of Compendium articles, each a [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) that serves only the [Display content purpose](../foundation/game-data-records.md#gdr-purpose-display-content): no rule of the game reads an article, so adding, removing, or rewriting one never changes gameplay.

Two principles shape every article. An article never states a value of the game itself: where its text needs one, a Placeholder names the GDR property that holds it, so no article can disagree with the game data. And an article never tells the Player more than the Player may know: an article about one GDR, its subject, becomes Player-visible only when its subject does, e.g. once a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) is discovered, and nothing in another article gives away that it exists.

# Glossary

| Term | Definition |
| --- | --- |
| Compendium article | One entry of the Compendium, a [GDR](../foundation/core-concepts.md#game-build-and-content) of [Type](../foundation/core-concepts.md#data-modeling) CompendiumArticle: a Guide article, a Mechanics article, or a Subject article. |
| Guide article | A Compendium article that gives a new Player short orientation on how to play. |
| Mechanics article | A Compendium article that explains one mechanic of the game: a short introduction followed by its [formulas in full](#formulas-in-full). |
| Subject article | A Compendium article that describes one GDR of the game, its subject, e.g. one kind of Enemy. |
| Placeholder | A marker in the text of a Compendium article that names a GDR property and is replaced by the value of that property. |
| Article term | A word or phrase that names a Compendium article, so that its first mention in another article links to that article. |
| Article link | A link from a mention of an Article term, or from a See also entry, to the Compendium article it names. |
| Met subject | An EnemyArchetype, Weapon, Armor, [Explosive](tactical-combat.md#blasts), or AmmoType that the Player [has faced or can foresee facing](#met-subjects) in a [World state](../foundation/engine-contract.md#player-actions-and-turns). |
| Revealed Compendium | Every Compendium article of the [Game build](../foundation/core-concepts.md#game-build-and-content), each shown [as though every article were Player-visible](#revealed-compendium). |

# Compendium article GDRs

An article is authored once, as a GDR, and everything the Player sees of it comes from that GDR and the rest of the game data.

## CompendiumArticle

Each Compendium article is one GDR of [Type](../foundation/core-concepts.md#game-build-and-content) CompendiumArticle. Nothing in the game needs an article of its own.

| Property | Meaning |
| --- | --- |
| `category` | `guide`, `mechanics`, or `subject`: whether the article is a Guide article, a Mechanics article, or a Subject article, which decides [what it is made of](#article-categories). |
| `title` | Only for a Guide article or a Mechanics article, and required: the title the Player sees. No two articles have the same title, so that a title identifies one article. A Subject article is titled with the `name` of its subject instead, so that the name of a GDR is authored once. |
| `body` | The introduction of a Guide article or a Mechanics article, or the description of a Subject article, as templated text. Every article has one. |
| `subject` | Only for a Subject article, and required: the identifier of the GDR the article is about, which has a `name`. No two articles have the same subject. |
| `formulas` | Only for a Mechanics article, and required: the rows of its table, in their order. Each row has a `label` and a `text`, both templated text: what the row is about, and its [formula or effect](#formulas-in-full). |
| `terms` | Optional: the Article terms of the article, each a word or phrase, e.g. the singular and the plural of its subject. Upper and lower case make no difference, and no two articles share an Article term. Without it, no other article links to the article by itself. |
| `see_also` | Optional: the identifiers of other Compendium articles to which the article points the Player although its text does not mention them, in their order. |
| `listed_under` | Optional, only for a Guide article or a Mechanics article: where a user interface lists the article instead of with the other articles of its `category`. It is the name of a Type about whose GDRs there are Subject articles, e.g. `AgentArchetype`, to list the article with those, or `combat`, to list it with the other articles on how a fight goes. The article keeps the shape of its `category`. |
| `section` | Only for a Mechanics article, and required for one without `listed_under`: the name of the group of related mechanics in which a user interface lists the article, e.g. `Campaign`. The user interface sets which names there are, and there are none for `combat`. |
| `attribute` | Optional, only for a Mechanics article: the [Attribute](attributes.md#glossary) that the article explains, by its name in lower case with underscores, e.g. `shooting_accuracy`. A user interface can then add what each [Attribute level](attributes.md#glossary) of it brings. No two articles explain the same one. |
| `visible_when` | Optional: a [Condition](../foundation/conditions.md#glossary) that must hold for the article to be Player-visible, e.g. that the Lead which profiles a Faction has been completed. It may ask only `lead_completed`. |

Templated text is plain text that may contain [Placeholders](#placeholders). An article contains no other markup: no headings, lists, emphasis, or links.

E.g., a Mechanics article and a Subject article as YAML, with illustrative text:

```yaml
id: mechanics_exhaustion
type: CompendiumArticle
category: mechanics
title: Exhaustion
terms: [exhaustion, exhausted]
body: Exhaustion measures how tired an Agent is. Work and fighting raise it, and rest lowers it.
formulas:
  - label: Each Mission survived
    text: '+{agent_parameters.exhaustion_per_mission}'
  - label: Work capacity
    text: '{agent_parameters.exhaustion_penalty_pct}% less for each point above {agent_parameters.exhaustion_free_points}'
see_also: [mechanics_recovery]
---
id: soldier_article
type: CompendiumArticle
category: subject
subject: soldier
terms: [Soldier, Soldiers]
body: A seasoned fighter, and clearly better than a newly hired Agent.
```

## Article categories

The three categories serve three readers: a new Player who wants to know what to do, a Player who wants to know exactly how a mechanic works, and a Player who has met something in the game and wants to know what it is. The category decides what the article is made of.

| `category` | Article | What the Player sees after the title |
| --- | --- | --- |
| `guide` | Guide article | The `body`, as an introduction. |
| `mechanics` | Mechanics article | The `body`, as an introduction, and then the rows of `formulas`. |
| `subject` | Subject article | The `body`, as a description, and then the values of the subject that the Player may know, which a user interface presents. |

## Placeholders

A Placeholder keeps a value of the game out of authored text: the article says where the value lives, and the game data supplies it. It is written in templated text in one of these forms:

| Form | It is replaced by |
| --- | --- |
| `{gdr_id.property}` | The value of the property `property` of the GDR whose identifier is `gdr_id`. |
| `{gdr_id.property.N}` | Entry N of the list that is the value of that property, where entry 1 is the first. |
| `{gdr_id.property.key}` | The entry under the key `key` of the mapping that is the value of that property. |
| `{subject.property}`, `{subject.property.N}`, and `{subject.property.key}` | The same, read from the subject of the Subject article that contains the Placeholder. |

A Placeholder shows a number, a text, or, for a reference to another GDR, the `name` of that GDR; it cannot show a whole list or a whole mapping. It calculates nothing and adds no unit, so the author writes every unit and operator around it, e.g. `{recovery.health_recovery_pct_per_turn}%`, or `{equipment.sale_price_fraction} × the price` for a fraction. A brace that is to appear as a brace is written twice.

The value is always that of the game data and never that of the [Campaign](../foundation/core-concepts.md#campaign-and-session) being played. E.g., `{recovery.health_recovery_pct_per_turn}` shows the Health recovery before any [Upgrade](domain-model.md#agency-and-agents), whatever Upgrades the Agency has bought.

### Placeholder sources

A Placeholder may show only what the Player may know wherever the article is shown. So a Placeholder of any form may name the properties of a Type whose Forms cell is Any, while those of the other Types may be named only by `{subject.…}` in a Subject article whose subject is the GDR.

| Type | Properties a Placeholder may name | Forms |
| --- | --- | --- |
| AgentArchetype | Every property | Any |
| AgentParameters | Every property | Any |
| RecoveryParameters | Every property | Any |
| EnemyArchetype | Every property | Any |
| Weapon | `name`, `base_weapon_damage`, `combat_rating`, `price`, `ammo_type` | Any |
| Armor | `name`, `base_armor`, `price` | Any |
| AmmoType | Every property | Any |
| Explosive | `name`, `damage`, `stun`, `blast_radius`, `burn_radius`, `combat_rating`, `weight`, `price` | Any |
| WeaponHandling | `blow_damage`, `pellets`, `pellet_spread` | Any |
| EquipmentParameters | Every property | Any |
| CombatParameters | Every property | Any |
| CombatRatingParameters | Every property | Any |
| AttributeParameters | Every property | Any |
| TacticalCombatParameters | Every property | Any |
| TacticalDetectionParameters | Every property | Any |
| TacticalAiParameters | `reaction_delay`, `unseen_reaction_delay`, `least_explosive_tokens`, `combatants_per_explosive_token`, `explosive_token_time` | Any |
| OddsModel | Every property | Any |
| AftermathModel | Every property | Any |
| TacticalStrainParameters | Every property | Any |
| EconomyParameters | Every property | Any |
| Upgrade | Every property | Any |
| InvestigationParameters | Every property | Any |
| EndingParameters | Every property | Any |
| FactionArchetype | `name` | `{subject.…}` only |
| Lead | `name`, `description` | `{subject.…}` only |
| MissionSiteArchetype | `name`, `expires_in_turns` | `{subject.…}` only |

A GDR of the last three Types may still be hidden from the Player, and then so is the Subject article about it, which is why only that article may name its properties. A property that the Player learns later than the GDR itself, or never, is in no row, e.g. the `required_progress` of a Lead and the `unlocked_by` of a Weapon.

# Article visibility

Which articles the Player can read depends on what the Player has learned so far. A Guide article or a Mechanics article can be read from the start, and a Subject article from when its subject is Player-visible, unless a `visible_when` holds either back longer.

An article that the Player cannot read yet is absent, never shown as missing: no list holds it, no mention of it becomes an Article link, and no search for its Article terms finds it. Otherwise the gap itself would tell the Player that something is still to come.

## Met subjects

The Player may know the values of every kind of [Enemy](domain-model.md#combatants), Weapon, Armor, [Explosive](tactical-combat.md#blasts), and [Ammo](combat.md#ammo) at any time, so that a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) or a [Tactical combat report](missions.md#tactical-combat-report) can always name them. An article about each of them from the first [Turn](../foundation/engine-contract.md#player-actions-and-turns) would still tell too much, e.g. which Enemy, with which Weapon and Armor, waits at the end of the Campaign.

So the article about one waits until the Player has met its subject. An Enemy is met once the Player knows of a kind of Mission site where they stand. A Weapon, an Armor, or an Explosive is met once a met Enemy carries it, or once the [Agency](domain-model.md#agency-and-agents) can buy it or has one, while those of a new [Agent](domain-model.md#agency-and-agents), the [Fallback Weapon](combat.md#ammo), and the [Fallback Armor](equipment.md#glossary) are met from the start. Ammo is met with a Weapon that fires it.

# Article links

Links between articles are found by rule, as in a reference work in which the first mention of a topic links to its page: an author writes no link, and a new article is linked from every article that mentions it. So an article only lists the Article terms by which others mention it, and where one Article term contains another, e.g. "Mission site" and "Mission", the longer one counts. What a Placeholder inserts is never a mention.

A user interface can use the Article terms in the same way to link a word of its own to the article that explains it, e.g. the label "Health" of a table.

# Formulas in full

A Player who looks up a mechanic wants to be able to work its numbers out by hand. So wherever a Mechanics article tells what a number comes to, it gives the whole formula, and never only what raises or lowers that number, e.g. not "it grows with the Health". A generated page holds [all of them together](../../../derived/formulas.md).

- The `label` of the row names the result, and its `text` starts with "=" and gives the calculation, with its rounding and its limits.
- A formula too long to read at once is split into sub-formulas, each a row of its own below the formula that uses it, e.g. [that of the Combat rating](../../../derived/formulas.md#combat-rating), with a row for each of its letters. A single letter may stand for a part that no Glossary names.
- Everything that a row reckons with is a number, a value that the Player sees in the game, a row of the same article, or the subject of another article that explains it. A value that differs for each GDR of a Type, e.g. for each Weapon, is on the Data sheet of its Subject article.

A row that states no number, e.g. who may be deployed, says exactly when it holds.

# Coverage of parameter GDRs

A reference is only useful if it is complete: a Player who wants to know how a mechanic works must find every number behind it.

So at least one article names, in a Placeholder, each property of every parameter GDR, i.e. every GDR whose Type name ends in "Parameters", except those that [GDRs exempts](../content/gdrs.md#compendium-coverage) because they describe no mechanic of the game. This is a requirement on the GDRs as authored, which the repository check `npm run compendium:check` enforces.

# Revealed Compendium

A Game designer who writes or checks articles needs to read every one of them, without playing until each is revealed. The Revealed Compendium serves [Revealed presentation](../foundation/developer-access.md#revealed-presentation) in Developer Access: it is the Compendium as it would be if every article were Player-visible, links included, and it tells which articles the Player can read by now.

# TODOs

- TODO (later): Values of the current Campaign in an article, e.g. a rate after the Agency's Upgrades. Affects [Placeholders](#placeholders).
- TODO (later): A way to keep one mention of an Article term from becoming an Article link. Affects [Article links](#article-links).
