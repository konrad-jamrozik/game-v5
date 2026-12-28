# Compendium View

| Metadata | Value |
| --- | --- |
| Spec ID | COMPV |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the Compendium View of the Campaign screen is for, how the Player finds an article and moves from one to the next, why its lists and its Data sheets are the way they are, and which names the `section` of an article may have. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

The Compendium View is where the Player looks something up without leaving the [Campaign](../../foundation/core-concepts.md#campaign-and-session), e.g. what an Attribute is good for or what a Soldier is armed with. It is one of the Records [Detail views](../gui.md#glossary) of the [Campaign Screen](campaign-screen.md), and it never shows an article about something the Player may not know yet.

It reads like a small reference work. The Player narrows from a category to an article, or searches by title, and then moves on through [Article links](../../mechanics/compendium.md#glossary) from one article to the next, with an Article history to return by.

The engine supplies each article with its values and links already in place, as the [Compendium](../../mechanics/compendium.md) says. The Compendium View adds one thing of its own: for a [Subject article](../../mechanics/compendium.md#glossary), a Data sheet of its subject.

# Glossary

| Term | Definition |
| --- | --- |
| Article history | The articles the Player has shown one after another in the Compendium View, with the place among them of the one shown now, through which the Previous article and Next article buttons move. |
| Article art | The picture of what an article is about, shown beside its text. |
| Data sheet | The rows of a subject's Player-visible values that the Compendium View shows below the description of a [Subject article](../../mechanics/compendium.md#glossary). |
| Subject order | The [order](#subject-order) in which the Compendium View lists Subject articles, from the least to the most of their kind. |

# Panes

The categories stay in view while the Player narrows the Compendium from a category to one article. The [Guide articles](../../mechanics/compendium.md#glossary) come first, and the Compendium View opens at them; the [Mechanics articles](../../mechanics/compendium.md#glossary) follow, and then a category for each kind of subject, e.g. Enemies.

A Mechanics article that gives an overview of a kind of thing, e.g. [Agents](../../mechanics/domain-model.md#agency-and-agents), leads on to the category of that name, because it would otherwise hide that a whole category holds the details.

# Article sections

A long list reads faster in a few named groups, so the articles of some categories are split into Article sections, e.g. those about [Mission sites](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) into Initiative and Response. Which Article section an article is in is read from its [GDRs](../../foundation/core-concepts.md#game-build-and-content) wherever they tell, so that a new article needs no list of its own to be placed.

An author decides it in two cases. One is the `section` of a [Mechanics article](../../mechanics/compendium.md#glossary), which is limited to these names:

| Mechanics article | Permitted `section` |
| --- | --- |
| Without `listed_under` | `Campaign` or `Leads and Missions`, one of which it must have. |
| With `listed_under: AgentArchetype` | `Agent mechanics`, `Attributes`, or `Assignments`. Without one, it is listed among the [Agent](../../mechanics/domain-model.md#agency-and-agents) properties. |
| With any other `listed_under` | None. |

The other is the identifier of a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions): the article about a Lead that creates no [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is listed among the Interrogations when the identifier of the Lead starts with `interrogate`.

# Subject order

The Player reads a list of things of one kind as a progression, so the Compendium View lists [Subject articles](../../mechanics/compendium.md#glossary) from the least to the most rather than by title. For most kinds this is the order in which the Game designer wrote the [GDRs](../../foundation/core-concepts.md#game-build-and-content) into their file, so a new [GDR](../../foundation/core-concepts.md#game-build-and-content) belongs there at its place in the progression. Two kinds are ordered by what they are instead: the kinds of [Enemy](../../mechanics/domain-model.md#combatants) by how strong they are, and the kinds of [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) by the level of the operation that creates them.

# Articles about an Attribute

The Player meets the word for an [Attribute level](../../mechanics/attributes.md#glossary) on every screen that shows a person, and the [Stats](../../mechanics/attributes.md#glossary) behind it only on request. So each [Attribute](../../mechanics/attributes.md#glossary) has an article that says what a word is worth, e.g. how many kilograms more a "Superb" Combatant carries than an "Average" one. Below its text stands a table of all Attribute levels that have a word of their own, with what the Stats of the Attribute come to at each.

The [icon of the Attribute](../visual-design.md#attribute-icons) is the Article art, so that the Player learns the icon where the Attribute is explained. The articles stand in the [order of the Attributes](../../mechanics/attributes.md#the-twelve-attributes) and not by title, because every other screen shows the Attributes in that order.

# Following links

Reading about one thing raises a question about the next, so every mention the engine has linked is one press from its article, and the way back is as short: the Article history takes the Player back to the article they came from, and forward again.

Moving from article to article stays within the Compendium View, so it adds nothing to the [View trail](campaign-screen.md#view-trail), which leads back to where the Player opened the Compendium View.

# Subject data sheets

A [Subject article](../../mechanics/compendium.md#glossary) describes its subject in words, and every value of the subject comes from the subject [GDR](../../foundation/core-concepts.md#game-build-and-content) itself, so that the Compendium never repeats a number that could go stale. The Data sheet shows those values, chosen and worded for each kind of subject instead of listed as raw properties, so that the Player reads at once what they mean, e.g. whether an effect helps or harms.

A Data sheet also leads on to what its subject has to do with, e.g. from a Weapon to the kinds of [Enemy](../../mechanics/domain-model.md#combatants) that carry it, as far as the Player may know them. It says that the [Required progress](../../mechanics/leads-and-progression.md#glossary) of a [Lead](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is unknown until the Lead is an [Assessed Lead](../../mechanics/investigations.md#glossary).

It describes a kind of thing and not how the [Campaign](../../foundation/core-concepts.md#campaign-and-session) stands, e.g. the [Upgrades View](upgrades-view.md) shows how often the [Agency](../../mechanics/domain-model.md#agency-and-agents) has bought an Upgrade, and the Data sheet does not.

# Screenshots

The Compendium View as the game draws it:

![Compendium View Screenshot with a Mechanics article](../../../../images/screens/compendium-view.png)

_Captured on 2026-12-28 02:17 UTC._

![Compendium View Screenshot with a Subject article](../../../../images/screens/compendium-view-subject.png)

_Captured on 2026-12-28 02:17 UTC._

# TODOs

- TODO (later): A picture of [Article art](#glossary) for each article, in place of the placeholder, painted at twice the size it is shown at, so that it stays sharp on a display of twice the density.
- TODO (later): Opening an article from elsewhere in the graphical user interface, e.g. from the word "exhaustion" in the Agents View.
- TODO (later): Searching the text of articles as well as their displayed titles.
- TODO (later): Values of the current [Campaign](../../foundation/core-concepts.md#campaign-and-session) in a [Data sheet](#subject-data-sheets), e.g. whether a Faction is Eliminated or how often an Upgrade was acquired.
