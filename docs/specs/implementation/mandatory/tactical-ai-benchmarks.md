# Tactical AI Benchmarks

| Metadata | Value |
| --- | --- |
| Spec ID | TBENCH |
| Family | Mandatory |
| Audience | Engine designer, AI designer, Implementer |
| Owns | How the Tactical AI of an Implementation is judged: by which fights, in which order, when, and how a fight is added once the Tactical AI does something wrong that none of them shows. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A [Tactical AI](../../design/mechanics/tactical-ai.md#layers-of-command) that cannot get round one opponent at a window loses a large fight too, but there a hundred other things hide the reason. So the Tactical AI is judged by small fights first, each about one thing that it must do right, e.g. that one Combatant keeps an opponent down while another comes in by the back Door.

Every judgement is made by the same run, from the simplest fights to the hardest, and it goes no further once some of them go wrong: whatever fails at one window has nothing to show on a large Combat map. So two judgements can be compared, and nobody has to think up what to try.

The fights are also the memory of what the Tactical AI once did wrong. When it plays badly in a way that none of them shows, the missing fight is written first and the Tactical AI is changed afterwards, so that no mistake is made good twice.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical AI benchmark | A small [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) about one thing that the Tactical AI must do right, on ground of its own, with its [Combatants](../../design/mechanics/domain-model.md#combat) and its Benchmark expectations. | Tactical test; scenario, naming a Tactical AI benchmark |
| Benchmark expectation | One thing that must come of a Tactical AI benchmark or of a Normal map, and in what share of its fights. | Pass criterion; assertion, naming a Benchmark expectation |
| Nonsense | What a Combatant or a side does that no fight can call for, e.g. going to and fro between two Tiles. | Stupid behaviour; weird behaviour |
| Benchmark tier | One of the groups of Tactical AI benchmarks that are gone through in order, from the simplest to the hardest. | Benchmark level; stage, naming a Benchmark tier |
| Normal map | A [Combat map](../../design/mechanics/tactical-combat.md#combat-map) of the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) with two sides that fight on it, on which the Tactical AI is judged once it has passed every Benchmark tier. | Real map; full map |
| Benchmark run | The one way in which the Tactical AI of a [Combat mode](../../design/mechanics/tactical-combat.md#play) is judged: every Benchmark tier in order, and then the Normal maps. | Tuning run; test run, naming a Benchmark run |

# Tactical AI benchmarks

A Tactical AI benchmark shows one thing and leaves out whatever else could go wrong, so that a failure names its own reason. The Implementation holds them all, each with what it shows and what must come of it, and they are fought in both Combat modes.

- **Small:** its ground must be no larger, and its Combatants no more, than what it shows needs, so that a whole Benchmark tier takes seconds.
- **Plain:** it is a [Drill](../../design/ui/screens/tactics-simulator.md#glossary), so everything that it is not about is kept plain. The Combatants that the Tactical AI has to beat stay where the benchmark needs them.
- **The same every time:** it must be fought on the same seeds in every Benchmark run. Whoever may go where it wants starts a little elsewhere on each seed, so that nothing is passed by an arrangement that happens to suit it.

## Benchmark expectations

A benchmark passes when each of its Benchmark expectations holds in the stated number of its fights, and when these fights show no more Nonsense than is allowed. Otherwise it fails. This pass condition must be shown in full, with its numbers, wherever the benchmark is explained, and each Benchmark expectation must say exactly what is checked.

Who wins a small fight may be luck, so a Benchmark expectation says first of all what must be done in it. E.g., a Combatant comes in by the back Door while the opponent is still in the fight, and another keeps shooting at that opponent meanwhile.

Where chance has no say, it must hold in every fight. Where a good side may be unlucky, it must hold in a stated share of the fights, which is what the Game designer would accept of a good side and never what the present Tactical AI happens to reach.

## Nonsense

Some things are wrong in whichever fight they are seen, e.g. kneeling and standing up again and again, turning the back on an opponent, or walking into plain fire before having shot. Every fight of a Benchmark run must be searched for every kind of Nonsense, with a limit for each. A fight may be allowed more of one only where that takes no harm, e.g. standing close together in a small room, or where many Combatants fight, and always with the reason beside it.

# Benchmark tiers

Each Benchmark tier needs what the one before it asks for, so a failure in one makes everything after it worthless.

| Benchmark tier | What it asks for |
| --- | --- |
| 1 | What the rules of shooting allow: an exchange of fire lasts long enough for others to go round, fire keeps down whom it does not hit, and whoever has come up behind an opponent wins. |
| 2 | The sense of one Combatant: it takes cover, keeps out of a watched [Doorway](../../design/mechanics/tactical-combat.md#pieces), opens a [Door](../../design/mechanics/tactical-combat.md#pieces) with help beside it, falls back by turns with another, and does nothing where there is nothing to do. |
| 3 | One pins and one goes round: to the back Door of a house of one room, through a second room, and round a [Wall](../../design/mechanics/tactical-combat.md#pieces). |
| 4 | A [Fire team](../../design/mechanics/tactical-ai.md#tactician) at a building: who pins which window, how rooms are cleared, and how a house is attacked that is held on every side. |
| 5 | About twenty Combatants: Fire teams that spread over the Combat map and come at a building from both sides, and two large sides that meet in the field. |

No Tactical AI can flank where the fire is over before anybody could have gone round. So what fails in the first Benchmark tier must be put right in the rules and values of shooting and of [Suppression](../../design/mechanics/tactical-strain.md#the-nerve), and what fails in any other in the Tactical AI, unless the fight shows that a rule leaves it no choice.

## The benchmarks in pictures

![Every Tactical AI benchmark seen from above, by Benchmark tier](../../../images/tactical-ai-benchmarks.svg)

Each benchmark is drawn from above, with the Agents in blue and the Enemies in orange. The lines show the move paths of the Combatants, each from an open circle, and their shots. A page to be opened in a browser, [Tactical AI benchmarks in pictures](../../../tactical-ai-benchmarks.html), also explains each benchmark, states when it passes, lists the limits of Nonsense, and draws the Normal maps.

- **An example:** each drawing shows one fight, and the same benchmark plays out differently on another seed. A drawing does not tell whether the Tactical AI passes the benchmark.
- **Generated:** `npm run ai:benchmark:draw` in the [Implementation repo](implementation-placement.md#glossary) writes the picture and the page from the benchmarks themselves, and neither must be edited by hand.
- **When:** both must be generated again in the change that adds or changes a benchmark, a Normal map, or a limit of Nonsense.

# Benchmark run

The [Implementation repo](implementation-placement.md#glossary) holds one command that makes a Benchmark run, `npm run ai:benchmark -- --mode turnBased` or `--mode simultaneous`. It takes about a minute, and it belongs to no automated test, since it judges how well the Tactical AI fights, and not whether a rule holds or how fast the Tactical AI is.

- **When:** a Benchmark run must be made before a change is published that alters how the Tactical AI decides, or a rule or a value on which the course of a Tactical combat depends. It is made in the Combat mode that the change touches, and in both where it touches both.
- **In order:** the Benchmark tiers must be gone through one after another, and the run must stop after the first that is not passed whole. Nothing after it is played, by the run or by hand, until it is passed.
- **All of it:** a new Tactical AI must pass every Benchmark tier and every Normal map before it is published, without exception. Where the present one does not yet pass, a change must not make it fail what it passed before.
- **Nothing else:** the Tactical AI must not be judged by any other fight, seed, or measure, e.g. by a win rate on a few Combat maps chosen for the purpose.
- **Parts of it:** while the Tactical AI is being changed, the command plays one benchmark, one seed, or the first Benchmark tiers alone, or with another value than that of the content. That finds a mistake, and it judges nothing.
- **What it found:** the outcome is told to the Game designer in chat, also where it is not passed, and kept nowhere else, as that of a [Balancing run](campaign-tests.md#balancing-runs) is.

## Normal maps

Small fights do not show what comes of many things at once, so a Tactical AI that has passed every Benchmark tier must then fight on the Normal maps: always the same Combat maps, sides, and seeds. Who wins there is a question of balance, so little is asked: the fight is decided in time, and nobody does Nonsense.

## Watching a fight again

A Benchmark run names each thing that went wrong, with the benchmark, the seed, and the [Combat round](../../design/mechanics/combat.md#combat-rounds-and-results). The very same fight is then watched in the [Tactics simulator](../../design/ui/screens/tactics-simulator.md#glossary), where each benchmark stands among the Drills with its Benchmark expectations, or for a Normal map in the [Combat simulator V2](../../design/ui/screens/combat-simulator-v2.md#glossary), in the same Combat mode and with the same seed. The [Jobs](../../design/mechanics/tactical-ai.md#plan) marked there and the [Decision trace](../../design/mechanics/tactical-ai.md#deciding) tell what each Combatant was about.

# A mistake that no benchmark shows

A Tactical AI that passes every Benchmark run may still play badly, and that is then a gap in the benchmarks as much as a mistake of the Tactical AI. The Game designer names what they saw, e.g. by the Combat map, the seed, and the time, and the gap is closed in this order:

1. **Name it:** say in one sentence what the Combatant or the side did and what it should have done.
2. **Write it down as a fight:** make the smallest fight that brings it about, with a Benchmark expectation that it breaks, and put it into the Benchmark tier of what it needs. What would be wrong in every fight becomes a kind of Nonsense instead, so that every fight is searched for it.
3. **See it fail:** the present Tactical AI must fail the new benchmark for the reason that was named. One that it passes does not show the mistake, and is written anew.
4. **Put it right:** change the Tactical AI, or a rule, until the new benchmark is passed. The Tactical AI must not be changed for the mistake before this.
5. **Lose nothing:** make the whole Benchmark run, which must be passed as before.
6. **Publish both together,** with [the benchmarks in pictures](#the-benchmarks-in-pictures) generated again, and tell the Game designer which benchmark was added.

# Loosening a benchmark

A benchmark that is made easier until the Tactical AI passes it shows nothing any more. So neither the share of a Benchmark expectation nor the limit of a kind of Nonsense must be loosened, nor a benchmark removed or its ground changed, in order that a Tactical AI passes. One that turns out to ask for what a good side would not do, e.g. after a rule has changed, may be corrected, and the Game designer must be told what was changed and why.
