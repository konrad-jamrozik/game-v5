# Variants

| Metadata | Value |
| --- | --- |
| Spec ID | VARIANT |
| Family | Foundation |
| Audience | Game designer, AI designer, Implementer |
| Owns | How the game is played with other values than its own while it stays as it is, what a Variant holds, and what makes its results worth comparing with those of the game. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether another value would make the game better shows only once the game is played with it. But most values that are tried are given up again, so the game itself must not change for a trial. That is what a Variant is for: it is the game as it is, but for the few values that the Variant names.

A Variant has a name, the reason why it is tried, and the changed values. That is little enough to be read at a glance, and it is the same for everybody. So what the Game designer tries on a screen is exactly what a command measures, and a result still says what it was played with after the game has moved on.

[Configuration](configuration.md) is what a player chooses for their own Campaign. A Variant changes what no player can choose, and a player never meets one.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Variant | The game with some of its values changed, so that it can be played with them while the game itself stays as it is. It has a name, the reason why it is tried, and the changed values. | Lab variant; Balance variant |

# What a Variant changes

A Variant names only what it changes. Everything else is as in the game, also after the game has changed, so an old Variant is always tried against the game of today.

It changes values and no rules. Whoever wants to try another rule changes the code in a copy of the Implementation and has that copy play. Its results name the [Game build](core-concepts.md#game-build-and-content) that played them, so that they are told apart from those of the game.

# The same Variant for everybody

The Game designer puts a Variant together on a screen, and whoever works for them, e.g. an LLM, writes one as a file. Both mean the same thing, because the same code plays both. A name or a value that the game does not have is refused. Otherwise somebody would play the game as it is and take it for the Variant that they meant.

Whatever was played with a Variant keeps the whole of it, and not only its name. So a result always says what it was played with, even when somebody changes the Variant later, or gives its name to another one.

# Beside the game

A result says something about a Variant only beside that of the game, because chance has a large part in both. So the two are played on the same seeds. Then each pair of [Campaigns](core-concepts.md#campaign-and-session) begins alike, and the two part only where the changed value first makes a difference. From there on chance may favour either of them, so one pair says little, and many pairs are played.

A Variant that changes nothing goes exactly as the game does. So whatever goes otherwise comes from the changed values, and from nothing else that playing a Variant brings with it.

# Variant file

A Variant is written as YAML, as every [GDR](core-concepts.md#game-build-and-content) is, so that it can be written by hand, read without any tool, and handed on.

| Property | Meaning |
| --- | --- |
| `variant` | The name by which everybody speaks of the Variant, in lowercase words and numbers joined by "-". |
| `why` | What the Variant is to show, in a few words, for whoever finds a result that was played with it. |
| `values` | The changed values, each group under the name of what it belongs to. The group `basic_autopilot_ai` holds [Tuning parameters](../autopilot-ais/basic-autopilot-ai.md#glossary) of the [Basic Autopilot AI](../autopilot-ais/basic-autopilot-ai.md#glossary) by their names, in lowercase letters and with "\_" in place of each space. |

E.g., with the following Variant the Basic Autopilot AI deploys weaker teams, and sooner:

```yaml
variant: bolder-teams
why: Whether a lower Combat margin wins more Campaigns
values:
  basic_autopilot_ai:
    combat_margin: 110
```

# TODOs

- TODO (later): The values of [GDRs](core-concepts.md#game-build-and-content) in a [Variant file](#variant-file).
