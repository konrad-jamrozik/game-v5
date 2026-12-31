# About the Designer Tools family

> Informative overview. It owns no rules; each linked specification owns its content.

# What this family is for

The Game designer judges the game by more than playing it: tools work out, try out, and measure what no single Campaign shows. The Designer Tools family says what such a tool answers, how its results come about, and how far they can be trusted. Formulas that a tool has and the game does not stand here too, e.g. the [formulas of the Campaign estimator](campaign-estimator.md#how-a-turn-is-worked-out).

How a tool looks on a screen is no matter of this family. The UI family says that, and leads here for everything that the screen shows but does not decide.

# Documents

## Campaign Estimator

[Campaign Estimator](campaign-estimator.md) answers _how does a Campaign go on average with these values?_ It says how each average is obtained, how the estimate goes [from Turn to Turn](campaign-estimator.md#how-a-turn-is-worked-out), and how far it can be trusted.

## Duels

[Duels](duels.md) answers _which of two Combatants is the better one, and why?_ It says how the two are set up, on which ground they fight, what is counted of many Duels, and which Stats of the two are laid side by side.

# How they relate

A tool works out its results by the rules of the game, so this family builds on Foundation and Mechanics. The UI family builds on it in turn: the Values Screen shows what the Campaign Estimator works out, and the One-on-one Simulator what Duels count. The specifications of a Balance pass, in the Mandatory family, say when which tool is used.

<!-- generated:family-diagram:start -->

_Generated from the links between the specifications by `npm run docs:generate`; do not edit between the markers. An arrow runs from a specification to each specification that references it, i.e. links to it; layer 1 holds the specifications that reference no other specification of the Family, specifications that reference each other in a cycle share a layer, and dashed boxes stand for whole other Families._

## Within the family

No specification of this family links another specification of it.

## Across families

![Designer Tools family: relationships with other families](../../../images/diagrams/designer-tools-family-across.svg)

<!-- generated:family-diagram:end -->

# Why these boundaries

One tool can be reached in several ways, e.g. on a screen and by a command, and all of them must tell the same. So what the tool works out is written once and apart from each of them. Then a screen can be arranged anew while its numbers stay the same, and a number can be worked out in a better way while the screen stays as it is.

The game does not need these tools, so they stand apart from Mechanics as well. Mechanics says what the rules of the game are, and a tool only studies them.
