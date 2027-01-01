# About the Autopilot Studies family

> Informative overview. It owns no rules; each linked specification owns its content.

# What this family is for

How well an Autopilot AI plays can only be measured, and a measurement belongs to one Implementation at one time. The Autopilot Studies family keeps the studies of the Implementation's Autopilot AIs that the Game designer asks for, each on a branch of its own until the Game designer accepts it: what each measured, the root causes it found, which changes it tried and how they worked, and the balance issues it suggests. Like Guidance, it binds no Implementation; a study's suggestions become rules only through the specifications that own them, e.g. Basic Autopilot AI.

It also keeps the audit log of each Balance pass, which needs no acceptance, because it only records what was tried and decided.

# Documents

## Basic Autopilot AI Study, 2026-11-25

[Basic Autopilot AI Study, 2026-11-25](basic-autopilot-ai-study-2026-11-25.md) answers _why did the Basic Autopilot AI lose every Campaign, and what made it win?_ It found that the AI ignored a rung of each Faction's chain and that a team at 110% of the Enemies' Combat rating is not safe.

## Basic Autopilot AI Study, 2026-11-27, current AI

[Basic Autopilot AI Study, 2026-11-27, current AI](basic-autopilot-ai-study-2026-11-27-current-ai.md) answers how the Basic Autopilot AI fares after the exhaustion factor of the Combat rating and a Combat margin of 120%. It found that an existential site expires when the Strike team is planned for too few Agents.

## Balance Pass Audit Log, 2026-12-29

[Balance Pass Audit Log, 2026-12-29](balance-pass-2026-12-29.md) answers _how far is the game from its Balance targets, and why?_ It found that the Factions grow faster than the Agency, and that the Odds of a Mission can be trusted while the Combat rating cannot yet. This first Balance pass only measured, and the Game designer has given it up.

## Basic Autopilot AI Study, 2026-12-31, Armor, idle money, and bankruptcy

[Basic Autopilot AI Study, 2026-12-31, Armor, idle money, and bankruptcy](basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy.md) answers _which of three faults of the Basic Autopilot AI are worth a repair?_ It found that only the bankruptcy is. Buying Armor earlier makes the Agency weaker at the prices of today, and the idle money is too little to matter.

## Balance Pass Audit Log, 2026-12-31

[Balance Pass Audit Log, 2026-12-31](balance-pass-2026-12-31.md) answers _how far is the game from its Balance targets now that the first Missions teach the most, new Agents differ, and the Basic Autopilot AI no longer runs out of money?_ It found that a Campaign can be won now, but that the Factions are still ahead of the Agency when the first dangerous Mission sites come up. It suggests eight changes, and this second Balance pass waits for the answers of the Game designer.

## Balance Pass Audit Log, 2027-01-01

[Balance Pass Audit Log, 2027-01-01](balance-pass-2027-01-01.md) answers _does whatever is rated higher or costs more also win more, and does every Attribute matter?_ It found that the Combat rating of a Weapon is mostly right in Simultaneous fights and often wrong in Turn-based ones, and that three Attributes help in no Rating duel. This first Combat rating pass waits for the answers of the Game designer.

A study answers either a general question or one the Game designer names, e.g. whether to deploy more Agents on Missions. A further study is added as a document of its own, named by its date and by the subject of a named question, rather than by changing an earlier one, so that each stays the record of its time. Only the audit log of a Balance pass grows, with each further Balance report, until the Balance pass is done or given up.

# How they relate

A study measures the Autopilot AIs of the Autopilot AIs family with the Autopilot Simulator of the UI family, against their Autopilot AI Expectations, and makes Balancing runs under Balancing of the Mandatory family. The audit log of a Balance pass tells how the whole game, or only its Combat rating, was measured by the Balance targets, which Balance Pass of the Mandatory family owns. The Autopilot Lab that the studies of November 2026 name was the tool for it before the Autopilot Simulator.

<!-- generated:family-diagram:start -->

_Generated from the links between the specifications by `npm run docs:generate`; do not edit between the markers. An arrow runs from a specification to each specification that references it, i.e. links to it; layer 1 holds the specifications that reference no other specification of the Family, specifications that reference each other in a cycle share a layer, and dashed boxes stand for whole other Families._

## Within the family

No specification of this family links another specification of it.

## Across families

![Autopilot Studies family: relationships with other families](../../../images/diagrams/autopilot-studies-family-across.svg)

<!-- generated:family-diagram:end -->

# Why these boundaries

Studies are kept apart from the Design specifications because their numbers go stale with the next change of the game, while a Design specification states what stays true until it is changed. They are kept apart from Guidance because a suggestion of Guidance holds for any Implementation, while a study describes one.
