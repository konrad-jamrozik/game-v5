# Combat Rating Evaluation

| Metadata | Value |
| --- | --- |
| Spec ID | CREVAL |
| Family | Mandatory |
| Audience | Game designer, Engine designer, Implementer |
| Owns | How it is found out whether the Combat rating of a Weapon, an Armor, an Explosive, or a Combatant is right: by which fights of one against one, on which ground, and what both do in them. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A Combat rating says how good something is in general. Whether it is right shows when two things that differ only in what is judged fight each other, one against one, on ground that favours neither.

So there is a fixed list of such fights. Each has a small Combat map, which looks the same from both ends, and both Combatants follow a short list of rules. The Tactical AI decides nothing in them. Otherwise a better Tactical AI would change what a Weapon seems to be worth, although nothing about the Weapon has changed.

The fights only check. Every part of a Combat rating comes from [a formula](../../../derived/formulas.md#combat-rating) over the values of the game, and no number in it is ever taken from a fight.

# Glossary

| Term | Definition |
| --- | --- |
| Rating duel | A [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) of one [Combatant](../../design/mechanics/domain-model.md#combatants) against another on ground that favours neither, in which both follow a Fixed behaviour. It is fought only to check [Combat ratings](../../design/mechanics/combat.md#condition-and-strength-in-a-fight). |
| Fixed behaviour | A short list of rules that says everything a Combatant does in a Rating duel, in place of the Tactical AI. |

A Rating duel is no [Duel](../../design/designer-tools/duels.md#glossary): in a Duel the Tactical AI plays both sides, and the ground is always bare.

# What is judged, and what is not

A Combat rating can only be right or wrong where nothing else decides who wins:

- **One [Item](../../design/mechanics/equipment.md#glossary) or one Combatant:** only the Combat rating of a single Weapon, Armor, [Explosive](../../design/mechanics/tactical-combat.md#blasts), or Combatant has to be right.
- **No team:** the Combat rating of a side is the [sum over its Combatants](../../design/mechanics/combat.md#combat-rating) and nothing else. It promises nothing about who wins, because that depends on the [Combat map](../../design/mechanics/tactical-combat.md#combat-map). So it is not checked. Who wins at a [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) is told by the [Odds of a Mission](../../design/mechanics/odds-of-a-mission.md).
- **Not how well the Tactical AI uses it:** a Rating duel shows what a thing can do. Whether the Tactical AI makes something of it is another question, which [Tactical AI Tests](tactical-ai-tests.md) answer.

# Rules of every Rating duel

Whatever is not judged must help both equally, so that only what differs between the two decides:

- **The same for both:** the Combat map looks the same from both ends. Where the two have different parts, e.g. one keeps watch and the other creeps up, they are fought a second time with the parts exchanged, and both count.
- **Sides exchanged:** each of the two is on the Agents' side in half of the fights, because the rules treat the sides differently where both fall at once.
- **Both [Combat modes](../../design/mechanics/tactical-combat.md#play):** half of the fights are [Simultaneous](../../design/mechanics/tactical-combat.md#play) and half are [Turn-based](../../design/mechanics/tactical-combat.md#play), and in the Turn-based ones each of the two has the first [Phase](../../design/mechanics/combat.md#combat-rounds-and-results) equally often.
- **To the end:** nobody retreats. A fight that is not decided after 40 [Combat rounds](../../design/mechanics/combat.md#combat-rounds-and-results) counts as half a win for each.
- **In [Plain view](../../design/mechanics/tactical-detection.md#glossary):** neither can overlook the other, except in the two Rating duels that are there for [going unnoticed](#unnoticed). Somebody is looked for again only when somebody takes a step, so two who stand still and have overlooked each other would wait for ever.
- **Every other rule holds:** whoever is [Ducking](../../design/mechanics/tactical-combat.md#state-of-a-combatant), [Winded](../../design/mechanics/tactical-combat.md#state-of-a-combatant), [Unnerved](../../design/mechanics/tactical-combat.md#state-of-a-combatant), or [Unconscious](../../design/mechanics/tactical-combat.md#state-of-a-combatant) is so as in any Tactical combat.

# How to evaluate the Combat rating of equipment

Two Combatants who are alike in everything but one Item fight each other. Every Item of a kind meets every other one of its kind.

| What is judged | In which Rating duels | What both have besides |
| --- | --- | --- |
| Weapons that shoot | [In the open](#in-the-open) and [Behind half-walls](#behind-half-walls), at all three distances | No Explosives |
| Armors | The same | A Rifle |
| Explosives, one of them for each | [With Explosives](#with-explosives) | A Rifle |

Both have the same level in every [Attribute](../../design/mechanics/attributes.md#glossary): level 3 in a third of the fights, level 5 in a third, and level 8 in a third. In half of the fights with Weapons or Explosives both wear no Armor, and in the other half a Ballistic vest. Each Rating duel of the list counts the same.

**What has to hold:** of two Items of one kind, the one with the higher Combat rating wins more than half, over all of their Rating duels together. In a single one it may go otherwise, e.g. a pistol may be the better Weapon at 6 Tiles. Each report shows the three distances, with and without cover, apart, so that it is seen where an Item is good.

A Weapon that can only strike, e.g. the Knife, would lose each of these fights before it is near enough, so it is not judged by them.

# How to evaluate the Combat rating of a Combatant

Two different Combatants fight each other in every Rating duel of the [list](#list-of-the-rating-duels). At least 200 pairs are drawn. Their Attributes are uneven, e.g. one is good at Stealth and bad at throwing. Their Weapons, Armor, and Explosives differ too, and are what an [Agent](../../design/mechanics/domain-model.md#agency-and-agents) could have at the same time in a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session).

Each of the six groups of the list counts the same, and so does each Rating duel within its group. So three distances in the open do not outweigh Stealth.

**What has to hold:** the pairs are sorted by how many times the higher Combat rating is the lower one, and divided into five groups of equal size.

- In every group but the lowest, the one rated higher wins more than half.
- Each group wins more often than the one below it.

It holds on average. A single pair may go the other way.

## The check that every Attribute matters

Before any pair is judged, the list itself is checked. Two Combatants who are alike fight, and then one of them gets two levels more in a single Attribute. That one has to win more often in at least one Rating duel. This is done for each of the twelve Attributes. Both carry a Machine gun, a Battle suit, and two Frag grenades. So they have something to throw, and more than they can carry with ease, and throwing and Strength can show at all.

Without it, a wrong Combat rating could pass. E.g., if nobody in the list ever threw anything, [a formula](../../../derived/formulas.md#combat-rating) that counts Throwing accuracy for far too much would never be found out. So an Attribute that helps nowhere means that the list lacks a Rating duel, or that the rules of the game do not reward the Attribute. In both cases the Game designer is told, and no pair is judged before that is settled.

# List of the Rating duels

Each map is seen from above, and a square is one [Tile](../../design/mechanics/tactical-combat.md#combat-map) of 1 metre. Only the Game designer changes the list, because whoever chooses what is fought can make any Combat rating look right.

| Group | Rating duels | What it is mainly there for |
| --- | --- | --- |
| [In the open](#in-the-open) | Near, Middle, Far | Shooting accuracy, Reflexes, Toughness, and each Weapon at its distance |
| [Behind half-walls](#behind-half-walls) | Near, Middle, Far | Composure, and Shooting accuracy at a small target |
| [With Explosives](#with-explosives) | Throw in the open, Throw over half-walls | Throwing accuracy |
| [Unnoticed](#unnoticed) | Walking toward each other, Creeping up on a guard | Stealth, Perception |
| [At close quarters](#at-close-quarters) | Round the corner, Hand to hand | Melee skill, Speed, Reflexes |
| [Tired and out of breath](#tired-and-out-of-breath) | Race to cover, Shaken | Endurance, Strength, Speed, Willpower |

## In the open

The plainest fight there is. Each distance favours other Weapons, so there are three.

![Three maps of bare floor beside each other, with an Agent at the left of each and an Enemy at the right, who face each other. Near: 6 Tiles apart. Middle: 12 Tiles apart. Far: 20 Tiles apart.](../../../images/visuals/combat-rating-evaluation/in-the-open.svg 'In the open: nothing stands between the two.')

| Rating duel | Apart    | What both do                         |
| ----------- | -------- | ------------------------------------ |
| Near        | 6 Tiles  | [Stand and shoot](#fixed-behaviours) |
| Middle      | 12 Tiles | Stand and shoot                      |
| Far         | 20 Tiles | Stand and shoot                      |

## Behind half-walls

The same again, but both have the same cover. A Combatant who is [Kneeling](../../design/mechanics/tactical-combat.md#position-and-sight) sees and shoots over a half-wall, and only their head and shoulders show above it.

![The same three maps, with a half-wall right in front of each of the two. Near: 6 Tiles apart. Middle: 12 Tiles apart. Far: 20 Tiles apart.](../../../images/visuals/combat-rating-evaluation/behind-half-walls.svg 'Behind half-walls: both have the same cover.')

| Rating duel | Apart    | What both do                         |
| ----------- | -------- | ------------------------------------ |
| Near        | 6 Tiles  | [Kneel and shoot](#fixed-behaviours) |
| Middle      | 12 Tiles | Kneel and shoot                      |
| Far         | 20 Tiles | Kneel and shoot                      |

## With Explosives

Whoever throws more exactly harms the other more, before anybody has shot.

![Two maps beside each other, each with the two 12 Tiles apart and a circle round each of them, which shows how far the Blast of a Frag grenade reaches. Throw in the open: nothing stands between them. Throw over half-walls: a half-wall stands right in front of each.](../../../images/visuals/combat-rating-evaluation/with-explosives.svg 'With Explosives: each circle is the Blast of a Frag grenade that lands exactly on its target.')

| Rating duel           | Apart    | What both do                                     |
| --------------------- | -------- | ------------------------------------------------ |
| Throw in the open     | 12 Tiles | [Throw, then shoot](#fixed-behaviours), standing |
| Throw over half-walls | 12 Tiles | Throw, then shoot, Kneeling behind the half-wall |

When Combatants are judged, whoever has no Explosive shoots from the beginning.

## Unnoticed

Here somebody can hide. Whoever notices the other first has the first shot.

![Two maps below each other. Walking toward each other: two stand 30 Tiles apart on bare floor, and an arrow leads from each toward the other. Creeping up on a guard: one stands still at the right and looks to the left, 24 Tiles from the other, who goes from one half-wall to the next along a dashed line and stops behind the third, 8 Tiles from the guard.](../../../images/visuals/combat-rating-evaluation/unnoticed.svg 'Unnoticed: who notices the other first has the first shot.')

| Rating duel | Apart at the start | What they do |
| --- | --- | --- |
| Walking toward each other | 30 Tiles | Both [Walk and look](#fixed-behaviours) |
| Creeping up on a guard | 24 Tiles | One Keeps watch, and the other Creeps up. Then the parts are exchanged. |

**How Stealth decides the first one:** both come nearer by [Cautious steps](../../design/mechanics/tactical-combat.md#position-and-sight), and each notices the other at their own [Noticing distance](../../design/mechanics/tactical-detection.md#tacticaldetectionparameters). Each level of Perception makes it 2 Tiles longer, and each level of Stealth makes that of the other 2 Tiles shorter:

| The first has, more than the second | The first notices at | The second notices at | Who shoots first               |
| ----------------------------------- | -------------------- | --------------------- | ------------------------------ |
| Nothing                             | 16 Tiles             | 16 Tiles              | Either, by Reflexes and chance |
| 1 level of Perception               | 18 Tiles             | 16 Tiles              | The first                      |
| 2 levels of Perception              | 20 Tiles             | 16 Tiles              | The first                      |
| 2 levels of Stealth                 | 16 Tiles             | 12 Tiles              | The first                      |
| 2 levels of both                    | 20 Tiles             | 12 Tiles              | The first                      |

Whoever notices the other stops and aims, while the other walks on. At level 5 in everything else, 4 Tiles take the other about 20 [Time Units](../../design/mechanics/tactical-combat.md#play). That is long enough for an [Aimed shot](../../design/mechanics/tactical-combat.md#shots) with a Rifle, which takes 18. The shot gives the shooter away, and from then on both shoot. So two levels of Stealth are worth about one good shot before the fight begins.

In the second one, cover hides the one who creeps up as well, so a [Detection roll](../../design/mechanics/tactical-detection.md#glossary) decides at each half-wall whether the guard notices them.

## At close quarters

Some fights begin too suddenly for a careful shot, and some are fought without one.

![Two maps beside each other. Round the corner: two long walls run from opposite sides to beyond the middle, and each of the two walks along their own wall, hidden from the other, to the Tile just past its end. Hand to hand: bare floor of 7 by 5 Tiles, on which the two stand 2 Tiles apart.](../../../images/visuals/combat-rating-evaluation/at-close-quarters.svg 'At close quarters: a sudden meeting, and a fight without a shot.')

| Rating duel      | Apart                        | What both do                               |
| ---------------- | ---------------------------- | ------------------------------------------ |
| Round the corner | About 7 Tiles when they meet | [Come round the corner](#fixed-behaviours) |
| Hand to hand     | 2 Tiles                      | Strike                                     |

## Tired and out of breath

A long way and a long day wear on a Combatant, and the two fights here begin with that.

![Two maps below each other. Race to cover: two lanes of 60 Tiles, 12 Tiles apart, with a wall between them that ends 5 Tiles before the end. An arrow leads along each lane to a half-wall at its end. Shaken: two stand 12 Tiles apart on bare floor.](../../../images/visuals/combat-rating-evaluation/tired-and-out-of-breath.svg 'Tired and out of breath: a run with everything that they carry, and a fight that begins with tired nerves.')

| Rating duel | Apart | What both do |
| --- | --- | --- |
| Race to cover | 12 Tiles, after a run of 60 | [Run to cover](#fixed-behaviours) |
| Shaken | 12 Tiles | Stand and shoot. Both begin with an [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) of 80. |

- **Race to cover:** somebody with an Endurance of 5 has the breath for 50 [Sprint steps](../../design/mechanics/tactical-combat.md#position-and-sight), so the last Tiles are slower for them. Too heavy a [Load](../../design/mechanics/tactical-strain.md#the-body) slows them from the start. Whoever arrives first shoots from behind cover at somebody who is still running.
- **Shaken:** an exhaustion of 80 does 25 [Morale damage](../../design/mechanics/tactical-strain.md#the-nerve). With the wounds of the fight, somebody with a Willpower of 5 may lose their nerve. Rested, they never would in a fight of one against one.

# Fixed behaviours

Each is so short that a reader can say at every moment what the Combatant does next:

| Fixed behaviour | What the Combatant does |
| --- | --- |
| Stand and shoot | Stands still, faces the other, and shoots until one of the two is out of the fight. |
| Kneel and shoot | The same, Kneeling from the start. |
| Throw, then shoot | First sends every Explosive that they carry to the Tile of the other, one after another. Then shoots. |
| Walk and look | Goes straight toward the other by Cautious steps. As soon as they notice the other, or are shot at, they stop and shoot. |
| Keep watch | Stands still with the weapon raised and looks toward where the other comes from. Shoots as soon as they notice the other, or are shot at. |
| Creep up | Goes by Cautious steps from one half-wall to the next, along the line on the map. Behind the third they are Kneeling and shoot. When they are shot at on the way, they stop and shoot back. |
| Come round the corner | Goes along their wall by [Standard steps](../../design/mechanics/tactical-combat.md#position-and-sight). As soon as nothing stands between the two any more, they stop and shoot. At the end of their wall they stop in any case, and look toward the end of the other wall. |
| Strike | Goes to the Tile beside the other and strikes until one of the two is out of the fight. |
| Run to cover | Runs along their lane by Sprint steps while they have the breath, and otherwise goes by Standard steps. Behind the half-wall they are Kneeling, turn to the other, and shoot. |

Whenever somebody shoots, these rules hold:

- **Which [Shot type](../../design/mechanics/tactical-combat.md#shots):** the one of their Weapon that does the most damage in a Phase at this distance, worked out by [the rules of a shot](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/simulators/rating-duels/behaviours.ts). Whoever is Ducking in a Turn-based fight chooses as if they were up, because they come up to shoot. So each Weapon is used as well as it can be, and nobody has to choose for it.
- **Magazine:** when it is empty, they [Reload](../../design/mechanics/tactical-combat.md#play) where they are.
- **Out of sight:** when they no longer know where the other is, they look toward the last place they knew of and wait.

A Fixed behaviour is changed only by the Game designer. After a change, every earlier result of its Rating duels is worthless, and they are fought again.

# How to have them fought and watch them

Rating duels are fought by a command, and nobody starts it for a result before the Game designer has approved a [Balancing request](balancing.md#balancing-request). Everything else in this table needs no approval, because it only reads, counts, or shows:

| What is wanted | Command in the [Implementation repo](implementation-placement.md#glossary) |
| --- | --- |
| Have them fought | `npm run rating:duels -- --judge attributes,weapons,armors,explosives,combatants --why "<what for>"` |
| Only count how many it would be | The same with `--dry` |
| Read what a run told, e.g. `r-k3f9` | `npm run rating:duels -- r-k3f9` |
| Watch one of its fights in the game | `npm run rating:duels -- r-k3f9 --show 12/3` prints a link to the third fight of the twelfth pair |
| Look at one of the maps and at what both do on it | `npm run rating:duels -- --ground corner` prints a link to a fight of two who are alike |

A run is kept [in the folder](../../design/ui/tactical-recordings.md#folder) of everything that is played. After [a formula of the Combat rating](../../../derived/formulas.md#combat-rating) has changed, the same run can be read again, and tells at once how the new formula stands. A fight counts no longer once a value has changed that decides how it goes.

# TODOs

- TODO (decide): BA, whether the Rating duels may be fought for the first time, with the values of the game as they are. First [the check that every Attribute matters](#the-check-that-every-attribute-matters), which takes 36,000 Rating duels. Then, if each Attribute helps somewhere, 10,416 for the equipment and 24,000 for 400 pairs of Combatants. All of it takes about 10 minutes. A yes leads to the first answer to which Combat ratings are wrong. No value is changed or tried. The agent recommends yes.
- TODO (decide): BB, whether four corrections of the rules are right, which the agent made because some Rating duels were never decided without them. All but two Rating duels are in [Plain view](#rules-of-every-rating-duel). Whoever [comes round the corner](#fixed-behaviours) stops at the end of their wall. [Hand to hand](#at-close-quarters) has bare floor in place of a closed room, because no Combat map may have Tiles that nobody can reach. Whoever is Ducking in a Turn-based fight [chooses their shot](#fixed-behaviours) as if they were up. The agent recommends yes.
