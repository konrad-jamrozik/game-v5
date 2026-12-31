# Tactical AI Tests

| Metadata | Value |
| --- | --- |
| Spec ID | TAITEST |
| Family | Mandatory |
| Audience | Engine designer, AI designer, Implementer |
| Owns | How the Tactical AI of an Implementation is judged: by which fights, in which order, when, and how a fight is added once the Tactical AI does something wrong that none of them shows. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A [Tactical AI](../../design/mechanics/tactical-ai.md#layers-of-command) that cannot get round one opponent at a window loses a large fight too, but there a hundred other things hide the reason. So the Tactical AI is judged by small fights first, each about one thing that it must do right, e.g. that one Combatant keeps an opponent down while another comes in by the back Door.

Every judgement is made by the same run, from the simplest fights to the hardest, and it goes no further once some of them go wrong: whatever fails at one window has nothing to show on a large Combat map. So two judgements can be compared, and nobody has to think up what to try.

The fights are also the memory of what the Tactical AI once did wrong. When it plays badly in a way that none of them shows, the missing fight is written first and the Tactical AI is changed afterwards, so that no mistake is made good twice.

# Tactical AI tests

A [Tactical AI test](../../design/ui/screens/test-suite-screen.md#glossary) shows one thing and leaves out whatever else could go wrong, so that a failure names its own reason. The Implementation holds them all, each with what it shows and what must come of it, and they are fought in both [Combat modes](../../design/mechanics/tactical-combat.md#play) of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map).

- **Small:** its ground must be no larger, and its [Combatants](../../design/mechanics/domain-model.md#combatants) no more, than what it shows needs, so that a whole [Test tier](../../design/ui/screens/test-suite-screen.md#glossary) takes seconds.
- **Plain:** it is a [Drill](../../design/ui/screens/tactics-simulator.md#glossary), so everything that it is not about is kept plain. The Combatants whom the Tactical AI has to beat stay where the test needs them.
- **The same every time:** it must be fought on the same seeds in every [Test run](../../design/ui/screens/test-suite-screen.md#glossary). Combatants who may go where they want start a little elsewhere on each seed, so that nothing is passed by an arrangement that happens to suit the Tactical AI.

## Test expectations

A test passes when each of its [Test expectations](../../design/ui/screens/test-suite-screen.md#glossary) holds in the stated number of its fights, and when these fights show no more [Nonsense](../../design/ui/screens/test-suite-screen.md#glossary) than is allowed. Otherwise it fails. This pass condition must be shown in full, with its numbers, wherever the test is explained, and each Test expectation must say exactly what is checked.

Who wins a small fight may be luck, so a Test expectation says first of all what must be done in it. E.g., a Combatant comes in by the back Door while the opponent is still in the fight, and another keeps shooting at that opponent meanwhile.

Where chance has no say, it must hold in every fight. Where a good side may be unlucky, it must hold in a stated share of the fights, which is what the Game designer would accept of a good side and never what the present Tactical AI happens to reach.

## Nonsense

Some things are wrong in whichever fight they are seen, e.g. kneeling and standing up again and again, turning the back on an opponent, or walking into plain fire before having shot. Every fight of a Test run must be searched for every kind of Nonsense, with a limit for each. A fight may be allowed more of one only where that takes no harm, e.g. standing close together in a small room, or where many Combatants fight, and always with the reason beside it.

# Test tiers

Each Test tier needs what the one before it asks for, so a failure in one makes everything after it worthless.

| Test tier | What it asks for |
| --- | --- |
| 1 | What the rules of shooting allow: an exchange of fire lasts long enough for others to go round, fire keeps down whom it does not hit, and whoever has come up behind an opponent wins. |
| 2 | The sense of one Combatant: they take cover, keep out of a watched [Doorway](../../design/mechanics/tactical-combat.md#pieces), open a [Door](../../design/mechanics/tactical-combat.md#pieces) with help beside them, fall back by turns with another, and do nothing where there is nothing to do. |
| 3 | One pins and one goes round: to the back Door of a house of one room, through a second room, and round a [Wall](../../design/mechanics/tactical-combat.md#pieces). |
| 4 | A [Fire team](../../design/mechanics/tactical-ai.md#tactician) at a building: who pins which window, how rooms are cleared, and how a house is attacked that is held on every side. |
| 5 | About twenty Combatants: Fire teams that spread over the [Combat map](../../design/mechanics/tactical-combat.md#combat-map) and come at a building from both sides, and two large sides that meet in the field. |

No Tactical AI can flank where the fire is over before anybody could have gone round. So what fails in the first Test tier must be put right in the rules and values of shooting and of [Composure damage](../../design/mechanics/tactical-strain.md#the-nerve), and what fails in any other in the Tactical AI, unless the fight shows that a rule leaves it no choice. Such a rule or value is changed only as far as the Game designer has [opened it](balancing.md#permission-levels).

## The tests in pictures

Each test is drawn from above, with the Agents in blue and the [Enemies](../../design/mechanics/domain-model.md#combatants) in orange. The lines show the move paths of the Combatants, each from an open circle, and their shots. A page to be opened in a browser, [Tactical AI tests in pictures](../../../tactical-ai-tests.html), also explains each test, states when it passes, lists the limits of Nonsense, and draws the [Normal maps](../../design/ui/screens/test-suite-screen.md#glossary).

![Every Tactical AI test seen from above, by Test tier](../../../images/tactical-ai-tests.svg)

- **An example:** each drawing shows one fight, and the same test plays out differently on another seed. A drawing does not tell whether the Tactical AI passes the test.
- **Generated:** `npm run ai:test:draw` in the [Implementation repo](implementation-placement.md#glossary) writes the picture and the page from the tests themselves, and neither must be edited by hand.
- **When:** both must be generated again in the change that adds or changes a test, a Normal map, or a limit of Nonsense.

# Test run

The [Implementation repo](implementation-placement.md#glossary) holds one command that makes a Test run, `npm run ai:test -- --mode turnBased` or `--mode simultaneous`. It takes about a minute, and it is not one of the automated tests that `npm run check` runs, since it judges how well the Tactical AI fights, and not whether a rule holds or how fast the Tactical AI is.

- **When:** a Test run must be made before a change is published that alters how the Tactical AI decides, or a rule or a value on which the course of a [Tactical combat](../../design/mechanics/tactical-combat.md#combat-map) depends. It is made in the Combat mode that the change touches, and in both where it touches both.
- **In order:** the Test tiers must be gone through one after another, and the run must stop after the first that is not passed whole. Whoever changes the Tactical AI must play nothing after it, by the run or by hand, until it is passed.
- **All of it:** a new Tactical AI must pass every Test tier and every Normal map before it is published. Only the Game designer may decide that one is published which does not. Where the present one does not yet pass, a change must not make it fail what it passed before.
- **Nothing else:** the Tactical AI must not be judged by any other fight, seed, or measure, e.g. by a win rate on a few Combat maps chosen for the purpose.
- **Parts of it:** while the Tactical AI is being changed, the command plays one test, one seed, or the first Test tiers alone, or with a [Variant](../../design/foundation/variants.md#glossary). That finds a mistake, and it judges nothing. [Working on the Tactical AI](#working-on-the-tactical-ai) tells what else helps between two Test runs.
- **What it found:** the outcome is told to the Game designer in chat, also where it is not passed, with a link to the [Test suite screen](../../design/ui/screens/test-suite-screen.md#glossary), so that they can see every fight of the run for themselves. The command keeps every whole run [under a name](../../design/ui/screens/test-suite-screen.md#kept-test-runs), e.g. `t-k3f9`, and gives that link. The outcome is written down nowhere else, because it goes stale as [that of a Balancing run](balancing.md#results) does.

## Normal maps

Small fights do not show what comes of many things at once, so a Tactical AI that has passed every Test tier must then fight on the Normal maps: always the same Combat maps, sides, and seeds. Who wins there is a question of balance, so little is asked: the fight is decided in time, and nobody does Nonsense.

## Watching a fight again

A Test run names each thing that went wrong, with the test, the seed, and the [Combat round](../../design/mechanics/combat.md#combat-rounds-and-results). The very same fight is then watched on the Test suite screen, where the [Jobs](../../design/mechanics/tactical-ai.md#plan) marked on the ground and the [Decision trace](../../design/mechanics/tactical-ai.md#deciding) tell what each Combatant was about.

To try the fight with other values or orders, a test is opened in the [Tactics simulator](../../design/ui/screens/tactics-simulator.md#glossary), where it stands among the Drills, and a Normal map in the [Combat simulator](../../design/ui/screens/combat-simulator.md#glossary), in the same Combat mode and with the same seed.

# Working on the Tactical AI

A Test run judges the Tactical AI, but it does not tell why a test fails, and its 20 fights of a test are too few to tell a small improvement from luck. The Implementation repo therefore holds further commands for the work between two Test runs. They find mistakes and compare versions, and they judge nothing.

| Command | The question that it answers |
| --- | --- |
| `npm run ai:compare` | Is this version better than that one? It plays the tests with several versions on many seeds, and shows how likely each version passes a Test run. |
| `npm run ai:film` | Where does this fight go wrong? It draws one fight as a strip of pictures, one for every 50 [Time Units](../../design/mechanics/tactical-combat.md#play). |
| `npm run ai:flag` | What happened at the moment that the Game designer marked? It lists the [Flags](../../design/ui/tactical-recordings.md#glossary), tells what happened around one of them, and writes that moment as the draft of a Tactical AI test. |
| `npm run ai:look` | Why did this Combatant do that? It lists the decisions in one fight, each with what the Combatant knew, what they weighed, and what they foresaw. |
| `npm run ai:same` | Did this change alter anything? It plays the tests by the code here and by the code in another folder, in both Combat modes, and names every fight that goes otherwise. |
| `npm run perf:versus` | Is this version fast enough? It plays the large fight of the Tactical combat benchmark by the code here and by the code in another folder, and compares their times. |

`npm run ai:flag` and `npm run ai:look` also take a Tactical combat of the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md#names-and-addresses) by its name, and `npm run ai:look` takes a link that was copied on the Test suite screen. The comment at the top of each script explains its options. Each of them that plays fights also takes a [Variant](../../design/foundation/variants.md#variant-file). E.g., `npm run ai:compare -- --mode simultaneous --seeds 1-200 --tiers 1-4 --variant shorter-ways` compares the present Tactical AI with one that has the values of the Variant `shorter-ways`.

## From a failure to its cause

A failure is followed back, one fight at a time, to the decision that led to it:

1. **Take one fight:** a Test run names the seed and the Combat round in which something went wrong.
2. **See where it goes wrong:** draw that fight with `ai:film`. This matters most where many Combatants fight.
3. **See why:** read with `ai:look` what the Combatants decided shortly before. Look for something that they expected and that did not happen, e.g. that an opponent behind cover would surely lean out.
4. **Correct the cause:** change what a Combatant knows, what they expect, or what they can choose. A value must not be changed only because other seeds fail with it.
5. **Keep a switch:** while the work goes on, each new behaviour can be turned off by itself. When a test breaks, each is turned off in turn, which shows the one that broke it. The switches are removed before the change is published.

## What to play after a change

Each kind of change tends to break something of its own, so each has a quick run that shows it:

| After | What is played | How long it takes |
| --- | --- | --- |
| A change to how the Tactical AI decides | `ai:compare` on 60 seeds, with every test of the Test tiers that were passed so far | 1 minute |
| A change that looks like an improvement | The same on 200 seeds, beside the code from before the change | 4 minutes |
| A change to code that both Combat modes share, or one that is meant for one Combat mode alone | `ai:same` on 4 seeds | 1 minute |
| A cleanup or a speed-up | `ai:same` on 12 seeds, where every fight must go the same | 2 minutes |
| Several changes | The automated tests of the Tactical AI, i.e. `npx vp test run tests/mechanics/tactical`, and `perf:versus` against the published code | 2 minutes |
| The last change before publishing | `npm run check`, the browser tests, and the Test run in each Combat mode that is touched | 6 minutes |

It is never enough to play only the test that is being worked on. A change that puts one test right often breaks another, or the other Combat mode, and the longer that stays unseen, the harder it is to find out which change did it.

## Quick runs that can be trusted

Most of the time goes into waiting for fights to be played. What counts is how soon a command gives an answer that can be trusted:

- **One command at a time:** each command plays 12 fights at once and [waits](implementation-placement.md#playing-the-game-many-times) while another one plays. More fights at once would only slow each other, because they all wait for the memory of the machine: on the Game designer's machine 4 fights at once get 0.9 fights done in a second, 12 get 1.9, and 30 only 2.3. Each fight that is played at once takes about 0.4 GB of memory, so a command with 12 of them takes about 5 GB.
- **Enough seeds:** 60 seeds show a clear mistake, but it takes about 200 to show an improvement. E.g., the same version may go wrong in 13 fights on one lot of 200 seeds, and in 21 on another.
- **The chance to pass:** what counts is how likely a whole Test run passes, and not how often something holds. E.g., what holds in 90% of all fights passes "in at least 18 of 20 fights" in only two of three Test runs.
- **Going on meanwhile:** a command reads the code when it starts, so the next change can be written while it runs. With `--code` it plays the code in another folder, e.g. in a Git worktree of an earlier commit.
- **Times by turns:** the speed of the machine changes from minute to minute, so two versions are timed by turns, as `perf:versus` does.
- **The large fight early:** it is timed during the work and not only at its end. No test has nearly as many Combatants, so a Tactical AI that is fast in every test can still be ten times too slow in the large fight. A fight of a size between the two is timed as well, e.g. the HQ garrison against the Cell.
- **The pace in the browser:** this is the pace that the Game designer sees, and there the same work takes about half as long again as in a command. So the large fight is also played with `npm run perf:browser` and its `--teams` before a new Tactical AI is published.
- **Limits of a large fight:** no test has more than 26 Combatants. So what holds only in a larger fight leaves every test as it is, and `ai:same` shows at once that it broke nothing. Such a limit must not make Combatants wait longer for their decision, since whoever waits stands about and does nothing.

## When to stop

A correction is right when a Combatant expects more truly what then happens, or can choose what they could not choose before. When several right corrections in a row no longer bring the Tactical AI nearer to passing, its design is at its limit. More tuning then only changes which seeds fail. The work must stop there, and the Game designer is told what the design lacks and decides what comes next, e.g. another design, or that the Tactical AI is published as it is.

# A mistake that no test shows

A Tactical AI that passes every Test run may still play badly, and that is then a gap in the tests as much as a mistake of the Tactical AI. The Game designer marks what they saw with a [Flag](../../design/ui/tactical-recordings.md#glossary), or names it, e.g. by the Combat map, the seed, and the time. `npm run ai:flag` finds the Flag in the [folder](../../design/ui/tactical-recordings.md#folder) on their computer. The gap is closed in this order:

1. **Name it:** say in one sentence what the Combatant or the side did and what they should have done.
2. **Write it down as a fight:** make the smallest fight that brings it about, with a Test expectation that it breaks, and put it into the Test tier of what it needs. What would be wrong in every fight becomes a kind of Nonsense instead, so that every fight is searched for it. With `--cut-out`, `npm run ai:flag` drafts such a fight from the moment of a Flag. The draft still holds everybody who stood near, so whoever has nothing to do with the mistake is left out of it, and so is the ground that it does not need.
3. **See it fail:** the present Tactical AI must fail the new test for the reason that was named. One that it passes does not show the mistake, and is written anew.
4. **Put it right:** change the Tactical AI, or a rule that the Game designer has [opened](balancing.md#permission-levels), until the new test is passed. The Tactical AI must not be changed for the mistake before this.
5. **Lose nothing:** make the whole Test run, which must be passed as before.
6. **Publish both together,** with [the tests in pictures](#the-tests-in-pictures) generated again, and tell the Game designer which test was added.

# Loosening a test

A test that is made easier until the Tactical AI passes it shows nothing any more. So neither the share of a Test expectation nor the limit of a kind of Nonsense must be loosened, nor a test removed or its ground changed, in order that a Tactical AI passes. One that turns out to ask for what a good side would not do, e.g. after a rule has changed, may be corrected, and the Game designer must be told what was changed and why.
