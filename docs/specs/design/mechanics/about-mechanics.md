# About the Mechanics family

> Informative overview. It owns no rules; each linked specification owns its content.

# What this family is for

Mechanics specifications say what each system of the game is for, how it behaves in outline, and what its game data means. [Domain Model](domain-model.md) defines the game's concepts and how they relate, and each other specification details one system built on them. The values are Game Data Records (GDRs), and [Turn Advancement](turn-advancement.md) says in which order the systems act during Advance turn.

# Documents

## Domain Model

[Domain Model](domain-model.md) answers _what exists in this game?_ It defines each concept briefly and says how the concepts relate; each other Mechanics specification details one of them.

## Panic and Endings

[Panic and Endings](panic-and-endings.md) answers _how does a Campaign end?_

## Attributes

[Attributes](attributes.md) answers _what is each Combatant good at?_ Agents and Enemies are measured alike.

## Agents

[Agents](agents-spec.md) answers _what can an Agent be assigned to do, what does it come to, and how do they get better?_

## Agent Recovery

[Agent Recovery](agent-recovery.md) answers _how does an Agent get back to full strength?_

## Economy and Upgrades

[Economy and Upgrades](economy-and-upgrades.md) answers _where does the Agency's money come from and go?_

## Equipment

[Equipment](equipment.md) answers _what does each Agent carry into a fight, and where does it come from?_

## Leads and Progression

[Leads and Progression](leads-and-progression.md) answers _what becomes available, and when?_

## Investigations

[Investigations](investigations.md) answers _how does pursuing a Lead progress and complete?_

## Combat

[Combat](combat.md) answers _how strong is a side, and what holds in every fight?_ Every fight is a Combat, of one of two kinds: a Tactical combat or a Quick combat.

## Tactical Combat

[Tactical Combat](tactical-combat.md) answers _what ground is a Mission fought on, and what can a Combatant do, see, and hit on it as time passes?_

## Tactical Detection

[Tactical Detection](tactical-detection.md) answers _what does each side of a Tactical combat know of the other, and how does it come to know it?_

## Tactical Strain

[Tactical Strain](tactical-strain.md) answers _what does a Tactical combat do to a Combatant besides wounding them?_

## Tactical AI

[Tactical AI](tactical-ai.md) answers _what does a Combatant of a Tactical combat do when nobody tells them?_ A side decides in three layers, from what all of it is to do down to each Combatant, and chooses only among what Tactical Combat lets a Combatant do.

## Quick Combat

[Quick Combat](quick-combat.md) answers _how is the same fight worked out by numbers alone, within milliseconds?_ Its numbers are measured from Tactical combats.

## Odds of a Mission

[Odds of a Mission](odds-of-a-mission.md) answers _will this team win here, and what does it cost?_ It estimates both from thousands of Tactical combats that were fought in advance.

## Map Generation

[Map Generation](map-generation.md) answers _how is a Combat map made by a program rather than by hand?_ It builds on Tactical Combat, whose valid Combat maps it makes.

## Missions

[Missions](missions.md) answers _what happens at a place where Enemies are present, and what follows from its result?_ Its subjects are the Mission site and the Mission that deploying Agents to it creates.

## Factions

[Factions](factions.md) answers _how do the opponents push back?_

## Compendium

[Compendium](compendium.md) answers _what can the player look up about the game?_ Its articles are Display content that no rule reads.

## Turn Advancement

[Turn Advancement](turn-advancement.md) answers _what happens during Advance turn, and in which order?_

# How they relate

The family is arranged in layers with Domain Model as the base. Every Mechanics document builds on the Foundation family and supplies the meanings that Game Data Records (GDRs) fill with values.

## The layer rule

A document's layer is one after the latest layer among the Mechanics documents it references, i.e. whose terms its rules use; a document that references no Mechanics document is in layer 1. The first diagram below shows each document's layer, and the layers are also the order in which to read the documents.

A document in an earlier layer states what its things are and what can happen to them. A document in a later layer states when it happens and by how much. A document may link to those later details, but never depends on them.

E.g., Agents states that an Agent can lose Health and regain it. Tactical Combat states how a fight takes it from them, and Agent Recovery states how it comes back.

A document therefore uses only the terms it owns and terms owned in earlier layers. A term that documents of several layers use belongs in Domain Model, e.g. Agent status or Upgrade.

E.g., Missions uses terms of Tactical Combat, so Missions is in a later layer than Tactical Combat.

<!-- generated:family-diagram:start -->

_Generated from the links between the specifications by `npm run docs:generate`; do not edit between the markers. An arrow runs from a specification to each specification that references it, i.e. links to it; layer 1 holds the specifications that reference no other specification of the Family, specifications that reference each other in a cycle share a layer, and dashed boxes stand for whole other Families._

## Within the family

![Mechanics family: references within the family](../../../images/diagrams/mechanics-family-within.svg)

## Across families

![Mechanics family: relationships with other families](../../../images/diagrams/mechanics-family-across.svg)

<!-- generated:family-diagram:end -->

# Why these boundaries

- **Agents versus the documents that change an Agent:** what an Agent is and has is told in Agents alone, so no higher document gives an Agent anything more.
- **Combat versus Tactical Combat and Quick Combat:** what a Weapon, an Armor, and a Combat rating are is the same however a fight is worked out, so Combat states it once. Tactical Combat adds the ground and the time, and Quick Combat the numbers that stand for them.
- **Combat versus Odds of a Mission:** a Combat rating says how strong somebody is in general, and has to be simple enough to read. The odds say how likely one team is to win at one place, and have to be right. No single number can do both.
- **Tactical Combat versus Missions:** how a fight goes is kept separate from its Consequences, so that it can be tested and tuned without the Campaign around it.
- **Leads and Progression versus Investigations:** what is available is separated from how the player pursues it, so the progression graph can change without touching how an Investigation progresses.
- **Panic and Endings versus the rest:** campaign-wide state (panic and the ending predicates) belongs to no single system.
- **Domain Model versus the other Mechanics documents:** Domain Model holds each concept's definition and the rules relating one concept to another; what a single concept has and does on its own belongs to the Mechanics document that details it. E.g., that an Agent's Assignment places the Agent in a Current team is in Domain Model, and the Agent statuses are in Agents. A statement belongs where the first of these questions that answers yes places it:
  1. Does it say what a word means? It is a Glossary definition in Domain Model, unless the word is about a single concept only.
  2. Does it say how a concept is modeled, or how many exist? It is a row of the Game concepts table in Domain Model.
  3. Does it say which concept references which, how many, and whether the reference can change? It is a row of the How concepts relate table in Domain Model.
  4. Is it about the Campaign as a whole, with no single concept to own it? It is a short section of Domain Model, e.g. Campaign instance identity scope.
  5. Anything else describes one concept on its own and belongs to the Mechanics document that details that concept.
- **Turn Advancement versus the rest:** many systems act during Advance turn, and the order in which they do changes outcomes. Turn Advancement states that order and why it is so, and depends on every document whose system it orders; those documents only point to it, and are corrected when they contradict it.
- **Meanings versus values:** each document says what a property of its game data means; the numbers are GDRs, so balancing changes no specification.
