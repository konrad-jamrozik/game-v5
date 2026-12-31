# Variants

| Metadata | Value |
| --- | --- |
| Spec ID | VARIANT |
| Family | Foundation |
| Audience | Game designer, AI designer, Implementer |
| Owns | How the game is played with other values than its own, or with a Cheat, while it stays as it is, what a Variant holds, and what makes its results worth comparing with those of the game. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Whether another value would make the game better shows only once the game is played with it. But most values that are tried are given up again, so the game itself must not change for a trial. That is what a Variant is for: it is the game as it is, but for the few things that the Variant names.

A Variant has a name, the reason why it is tried, and what is different in it. That is little enough to be read at a glance, and it is the same for everybody. So what the Game designer tries on a screen is exactly what a command measures, and a result still says what it was played with after the game has moved on.

Most Variants change values, to find a better one. A few hold a Cheat instead, to find out what the game allows at the most.

[Configuration](configuration.md) is what a player chooses for their own Campaign. A Variant changes what no player can choose, and a player never meets one.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Variant | The game with some of its values changed, or with a Cheat, so that it can be played in this way while the game itself stays as it is. It has a name, the reason why it is tried, the changed values, and its Cheats. | Lab variant; Balance variant |
| Cheat | What a Variant settles beforehand where a rule of the game leaves it open, e.g. that every shot of the Agents hits. Unlike a [Player cheat action](engine-contract.md#player-actions-and-turns), which changes one [Campaign](core-concepts.md#campaign-and-session) at one moment, it holds for all that is played with the Variant. |  |
| Assumed odds | The Cheat by which [nobody fights](#cheats) and each [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is Won with one and the same chance, which somebody has assumed beforehand, whoever goes and wherever. | Mission dice; fixed odds |
| No aftermath | What a Mission with Assumed odds costs its Agents where the Variant asks for nothing else: nothing at all, Won or Lost. They come home as they went, and have used nothing. | No losses |
| Baseline | The game as it is, i.e. without any Variant, as one [Game build](core-concepts.md#game-build-and-content) plays it. A Variant is compared with it. |  |

# What a Variant changes

A Variant names only what it changes. Everything else is as in the game, also after the game has changed, so an old Variant is always tried against the game of today.

It can change every value of a [GDR](core-concepts.md#game-build-and-content), and the numbers by which the AIs of the game decide. It changes no rule, except by a Cheat. Whoever wants to try another rule changes the code in a copy of the Implementation and has that copy play. Its results name the [Game build](core-concepts.md#game-build-and-content) that played them, so that they are told apart from those of the game.

# Cheats

Some questions no value can answer, e.g. how much money there is at the most, or how much of a fight is decided by aim. The answer needs somebody who never loses, or who never misses, and a Cheat makes such a one. There are two:

- **Always hitting:** every shot of one side goes where it is aimed, e.g. every shot of the Agents. It misses only somebody who is no longer there to be hit, e.g. since they have gone behind a wall.
- **Assumed odds:** nobody fights, and one draw against odds that somebody has assumed beforehand decides each [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), e.g. so that 70% of them are Won. A [Combat](../mechanics/combat.md#combat-rounds-and-results) also decides who dies, who is hurt, and what is used up, so the Cheat settles that too: either there is No aftermath, or a [Modeled aftermath](../mechanics/odds-of-a-mission.md#glossary), such as a fight of this team would have that ends in this way. The share holds for the Missions on which a team goes. A [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) to which nobody goes Expires as in the game. This is not how a Mission is settled quickly: there the odds follow from the team and the Mission site, and here they are the same for all.

# The same Variant for everybody

The Game designer puts a Variant together on a screen, and whoever works for them, e.g. an LLM, writes one as a file. Both mean the same thing, because the same code plays both. A name or a value that the game does not have is refused. Otherwise somebody would play the game as it is and take it for the Variant that they meant.

Whatever was played with a Variant keeps the whole of it, and not only its name. So a result always says what it was played with, even when somebody changes the Variant later, or gives its name to another one. This holds for a single fight too: whoever watches it, or has it fought again, sees it by the values with which it was fought, whatever is being tried at that moment.

# Beside the game

A result says something about a Variant only beside that of the game, because chance has a large part in both. So the two are played on the same seeds. Then each pair of [Campaigns](core-concepts.md#campaign-and-session) begins alike, and the two part only where the changed value first makes a difference. From there on chance may favour either of them, so one pair says little, and many pairs are played.

A Variant that changes nothing goes exactly as the game does. So whatever goes otherwise comes from the changed values, and from nothing else that playing a Variant brings with it.

A Variant that changes what happens in a fight, e.g. the damage of a Weapon, has to be fought to show what it is worth. The [Odds of a Mission](../mechanics/odds-of-a-mission.md#glossary) were learned without it and [know nothing of it](../mechanics/odds-of-a-mission.md#when-it-has-to-learn-anew). So a Campaign with such a Variant is played with [Tactical combats](../mechanics/tactical-combat.md#combat-map), and none of its Missions is [settled quickly](../mechanics/missions.md#settling-a-mission-quickly).

# Variant file

A Variant is written as YAML, as every [GDR](core-concepts.md#game-build-and-content) is, so that it can be written by hand, read without any tool, and handed on.

| Property | Meaning |
| --- | --- |
| `variant` | The name by which everybody speaks of the Variant, in lowercase words and numbers joined by "-". |
| `why` | What the Variant is to show, in a few words, for whoever finds a result that was played with it. |
| `values` | The changed values, each group under the [name of what it belongs to](#groups-of-values). Not needed where the Variant has a Cheat. |
| `cheats` | Its [Cheats](#cheats): `always_hit`, the side whose every shot hits, `agents` or `enemies`, and `missions_by_dice`, with the percentage of the Missions that are `won`, and with `aftermath: modeled` where there is to be a Modeled aftermath. |

E.g., with the following Variant the Basic Autopilot AI deploys weaker teams, and sooner, and a Basic pistol costs more:

```yaml
variant: bolder-teams
why: Whether lower Least odds win more Campaigns
values:
  basic_autopilot_ai:
    least_odds: 60
  weapons.basic_pistol:
    price: 8
```

## Groups of values

Each value has the name that it has in the game, so that whoever knows the game finds it, and so that a value found right is written into the game as it stands in the file.

| Group | The values in it |
| --- | --- |
| The name of a GDR file without `.yaml`, a dot, and the `id` of a GDR in it, e.g. `weapons.basic_pistol` | The properties of that GDR. A file that holds a single GDR needs no `id`, e.g. `tactical_strain_parameters`. Of a property that holds others, e.g. one with a value for each side, only the changed ones are named. A list is given whole. What is to be missing is given as `null`, e.g. a kind of Enemy that a Mission site is to have no more. |
| `tactical_ai.weigh` and `tactical_ai.forecast` | The numbers by which the [Tactical AI](../mechanics/tactical-ai.md#layers-of-command) weighs what a [Combatant](../mechanics/domain-model.md#combatants) may do, and by which it looks ahead. They are in no GDR, so only the code tells what each means. |
| `basic_autopilot_ai` | The [Tuning parameters](../autopilot-ais/basic-autopilot-ai.md#glossary) of the [Basic Autopilot AI](../autopilot-ais/basic-autopilot-ai.md#glossary) by their names, in lowercase letters and with "\_" in place of each space. |
