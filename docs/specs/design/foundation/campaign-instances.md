# Campaign Instances

| Metadata | Value |
| --- | --- |
| Spec ID | CINST |
| Family | Foundation |
| Audience | Engine designer, Content designer, Implementer |
| Owns | How every thing in a Campaign's world is modeled as a Campaign instance, what identifies it, and what a Role Type adds to it. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Most of a [Campaign](core-concepts.md#campaign-and-session)'s world is made of things that come and go, e.g. Agents are hired and lost, and [Mission sites](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) appear and expire. The engine models every such thing the same way, as a [Campaign instance](core-concepts.md#campaign-instances). Its Instance ID never changes, and its [Archetype](core-concepts.md#campaign-instances) is the shared [Game Data Record](core-concepts.md#game-build-and-content) (GDR) it was made from; its [Constants](core-concepts.md#campaign-instances) stay fixed for its life, and its [State](core-concepts.md#campaign-instances) is what play changes.

Because every thing has this one shape, any of them can be created, referenced, and inspected in the same terms. A Campaign instance can also take on a shared capability through a Role Type, e.g. taking part in combat, without changing that shape. Campaign Instances builds on [Campaign State](campaign-state.md), which places every Campaign instance in [World state](engine-contract.md#player-actions-and-turns).

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Instance ID | The identifier of one [Campaign instance](core-concepts.md#campaign-instances), unique within a declared identity scope and stable for the Campaign instance's lifetime, [made](#campaign-instance-identity) from its Campaign instance [Type](core-concepts.md#data-modeling) and the order of creation. It is a [Campaign-scoped identifier](determinism-and-randomness.md#glossary). | ID; Entity ID. GDR identifiers, Spec IDs, and other identifiers keep their own names. |
| Role Type | A [Type](core-concepts.md#data-modeling) that Campaign instance Types can adopt. It states the properties a Campaign instance Type must have to adopt it, and the properties its Campaign instances gain for a stated duration. |  |

# Campaign instance structure

Every thing in a [Campaign](core-concepts.md#campaign-and-session)'s world is described in the same terms, so any two of them can be compared, inspected, and referenced alike. A Campaign instance Type always has exactly four properties: Instance ID, an [Archetype](core-concepts.md#campaign-instances) reference, [Constants](core-concepts.md#campaign-instances), and [State](core-concepts.md#campaign-instances). E.g., the singleton [Agency](../mechanics/domain-model.md#agency-and-agents) is not exempt: its Archetype reference is required like that of any other Campaign instance.

The four-property shape is the ubiquitous language for Campaign instances, chosen for uniformity and ease of reasoning. It is a design decision, and it must not be removed or weakened as an implementation detail.

# Campaign instance creation

A Campaign instance comes into being when its Campaign is created or during play, e.g. when the player hires an Agent. Its Instance ID, its Archetype, and its Constants are settled then for good, and its State receives its initial values. Each of these values has a source, e.g. its Archetype, another [GDR](core-concepts.md#game-build-and-content), or a value of [Campaign state](core-concepts.md#campaign-and-session).

# Campaign instance identity

A Campaign instance must stay recognizable as the same thing for its whole life, including when play is undone and redone.

An Instance ID names its Campaign instance Type and counts within it, in the order of creation, so that it reads well wherever it is shown. A number is not given again after its Campaign instance has left play, but an undone creation never happened, so it frees its number. E.g., the first three Campaign instances of a Type named Field unit are field-unit-1 to field-unit-3, and the fourth is field-unit-4 even when field-unit-2 no longer takes part in play. When the creation of field-unit-4 is undone and another Field unit is created, it is again field-unit-4.

# Role Types

A Role Type describes a capability that several Campaign instance Types share; e.g., a Role Type for taking part in combat, adopted by every Campaign instance Type whose Campaign instances can fight. It says which properties a Type must have to adopt it, and which properties each Campaign instance of that Type gains for a while, e.g. as long as a fight lasts.

Adopting a Role Type keeps the [four-property shape](#campaign-instance-structure): it adds no fifth property and creates no Campaign instance. A Role Type has no Campaign instances of its own, so a reference always names the Campaign instance that adopted it.

# References

Campaign instances can point at one another and at [GDRs](core-concepts.md#game-build-and-content), e.g. an [Investigation](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) at its [Lead](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). A reference that can change belongs in State, and a fixed one in Constants.

In every [World state](engine-contract.md#player-actions-and-turns), every reference leads to a target of its expected Type: a Campaign instance of the same Campaign, also one that has left play, or a [GDR](core-concepts.md#game-build-and-content) of the current [Game build](core-concepts.md#game-build-and-content). A relationship must not be inferred from a display name or from the text of an identifier.
