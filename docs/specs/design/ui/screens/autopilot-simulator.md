# Autopilot Simulator

| Metadata | Value |
| --- | --- |
| Spec ID | ASIM |
| Family | UI |
| Audience | UI designer, AI designer, Implementer |
| Owns | What the Autopilot simulator is for, what it keeps of the Campaigns that are played on it, how the Game designer finds one of them again, what a Launch tells of all its Campaigns together and of its own speed, and how the Game designer learns from one Combat whether it had to end as it did. |
| Conventions | [Specification Conventions](../../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../../governance/conventions/design-spec-conventions.md) |

# Overview

How a whole [Campaign](../../foundation/core-concepts.md#campaign-and-session) goes shows only once it is played to its end, and that takes the Game designer a long time. The Autopilot simulator is a screen on which an [Autopilot AI](../../foundation/engine-contract.md#principals-and-access) plays whole Campaigns instead, from their first [Turn](../../foundation/engine-contract.md#player-actions-and-turns) to their [Campaign ending](../../mechanics/domain-model.md#campaign-standing). It plays many at once, because chance has a large part in a Campaign, so that a single one says little.

What is seen of a Campaign raises questions about single fights. Was a [Mission](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) lost because the team was too weak, or only by bad luck? So the Game designer goes through the [Combats](../../mechanics/combat.md#combat-rounds-and-results) of a Campaign, watches any of them, and has it fought again many times, to learn whether it had to end as it did.

Other questions are about the game as a whole, e.g. how often it is won, or what comes of another value. They need many Campaigns instead of one, so the Autopilot simulator also sums them up and lays them beside others. It is a tool of the Game designer and no part of playing the game.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Autopilot simulator | The screen of the GUI on which an [Autopilot AI](../../foundation/engine-contract.md#principals-and-access) plays whole [Campaigns](../../foundation/core-concepts.md#campaign-and-session), many at once, and on which each of their [Combats](../../mechanics/combat.md#combat-rounds-and-results) is watched and fought again. | Campaign simulator |
| Autopilot run | One Campaign that an Autopilot AI plays, on the Autopilot simulator or by a command, and what is kept of it. | Autopilot game; playthrough |
| Launch | The Autopilot runs that were started together. They are all played in the same way and differ only in their seeds. | Batch, naming a Launch; Lab run |
| Speed-up | The time that the Autopilot runs of a Launch would have taken one after the other, divided by the time that they took at once. | Acceleration, naming a Speed-up |
| Efficiency | The Speed-up of a Launch divided by the number of its Autopilot runs that went on at once. At 100% they did not slow each other down. |  |
| Ready odds | Of a [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) when it appears: the [Odds of a Mission](../../mechanics/odds-of-a-mission.md#glossary) of the strongest [Deployable Agents](../../mechanics/missions.md#glossary) within the free [Transport cap](../../mechanics/domain-model.md#agency-and-agents) and its [Team limit](../../mechanics/missions.md#glossary). |  |
| Recordings | The table, on the Autopilot simulator, of every Autopilot run that is kept, whoever launched it. |  |
| What-if | One Combat of an Autopilot run that is fought again many times at once, each time on another seed, and what came of these fights. | Rerun; experiment, naming a What-if |

# Opening the Autopilot simulator

The Autopilot simulator is a tool of the Game designer, so [the gate of the simulators](main-menu.md#simulators) hides it, and a test reaches it without the gate.

# Layout

The Game designer compares many Autopilot runs with each other and looks into one of them at the same time. That takes the whole of the wide monitor for which every [tool of the Game designer](../visual-design.md#tools-of-the-game-designer) is designed.

# Launch

The Game designer says how many Campaigns a Launch plays, e.g. 10 to look into each of them, or 500 to learn how often the game is won. Of a large Launch only some go on at once, and the others begin as soon as one of these has ended.

They also choose how the Missions are decided. With [Tactical combats](../../mechanics/tactical-combat.md#combat-map) a Campaign goes as the game plays it, and takes long. With [Modeled odds](../../mechanics/odds-of-a-mission.md#glossary) it takes seconds, and what comes of it is an estimate. That choice is not there for a [Variant](../../foundation/variants.md#glossary) that changes what happens in a fight, because such a one [has to be fought](../../foundation/variants.md#beside-the-game).

The [Campaign seed](../../foundation/determinism-and-randomness.md#glossary) of each Autopilot run is made from the one seed of the Launch. So the same Launch can be made again, e.g. with Tactical combats, or with [the Variant that is tried](main-menu.md#the-variant-that-is-tried) in place of the game as it is.

An Autopilot run goes on until its [Campaign ending](../../mechanics/domain-model.md#campaign-standing), because that is what the Game designer mostly wants to know. Where a question is only about the beginning of a Campaign, the whole Launch can end at an earlier [Turn](../../foundation/engine-contract.md#player-actions-and-turns), and then the answer comes much sooner. The Game designer can also stop an Autopilot run at any time, and what was played until then is kept like the others.

## Launched by a command

Whoever works for the Game designer, e.g. an LLM, launches Autopilot runs by a command. These stand in the same list as those of the Game designer, and each Launch says who made it and what for. So the Game designer can look into whatever a report tells them, e.g. watch the very Combat that it names.

The command plays by the same code as the screen, so the same seed and the same values give the same Autopilot run on both. It stops after a set time, so that nobody waits long for its answer, and keeps what was played until then.

## Speed-up

Autopilot runs that go on at once are done sooner than one after the other, but each of them goes slower than it would alone. How much it is worth to play many at once depends on the computer, so each Launch tells the time that it saved, its Speed-up, and its Efficiency. E.g., where one Autopilot run takes 60 seconds alone and three at once take 70 seconds, the Speed-up is 180 ÷ 70 = 2.57, and the Efficiency is 2.57 ÷ 3 = 86%. Where fewer threads of the computer worked than Autopilot runs went on, the Efficiency is also told for each thread.

How long an Autopilot run would have taken alone cannot be read from one that went on beside others. So the Autopilot simulator measures it once the whole Launch has ended and the computer has nothing else to do.

# An Autopilot run while it goes on

The Game designer should not have to wait for the end of an Autopilot run to learn something from it. So each one shows how its Campaign stands while it goes on: its Turn, what the [Agency](../../mechanics/domain-model.md#agency-and-agents) has, and every Combat at the Turn in which it was fought, by its [Combat outcome](../../mechanics/combat.md#combat-rounds-and-results). The one that is selected also shows its [Agency charts](charts-view.md#agency-charts) up to its present Turn, and its Combats can be watched and fought again at once.

# Summary of a Launch

One Campaign tells a story, and many together answer a question. So the summary of a Launch tells of all its Autopilot runs together, by what the Game designer asks of them:

- **Does the Autopilot AI win?** How the Campaigns ended and when, and how many Missions were not won on the way to a Victory.
- **Where does it stand over time?** How e.g. [Panic](../../mechanics/domain-model.md#campaign-standing), money, and the strength of the Agents develop from Turn to Turn, and how far the Campaigns differ in that.
- **What goes wrong, and why?** Which kinds of [Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) are lost, where the [Panic](../../mechanics/domain-model.md#campaign-standing) comes from, what the money is spent on, and how ready the [Agency](../../mechanics/domain-model.md#agency-and-agents) was when a [Response Mission site](../../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) appeared, i.e. its Ready odds.
- **Is it a defect rather than balance?** Which Autopilot runs failed or show a sign of a faulty Autopilot AI, e.g. the same [Upgrade](../../mechanics/domain-model.md#agency-and-agents) bought many times in one Turn. While there is one, the other answers say little.

An average hides the very Campaigns that are worth a look. So the summary also names single Autopilot runs and Combats, e.g. a Mission that was lost although its odds were good, and each name leads there. It also lays beside each other how many Missions should have been won by their odds and how many were.

Nobody knows how a Campaign would have ended that was stopped or that failed. So only those count that were played to their end, or to the Turn at which the whole Launch was to end, and the summary says how many it leaves out.

## Two Launches beside each other

What another value does shows only [beside the game as it is](../../foundation/variants.md#beside-the-game). So the summary can lay a second Launch beside the first, e.g. one with a Variant beside one without it, both on the same seed.

Two Launches always differ a little by chance. So the summary marks each number by which they differ more than chance explains, and more faintly one by which they hardly do. It tells so many numbers that chance alone marks a few of them now and then. So a mark says where to look, and another Launch on another seed says whether it holds.

# Keeping

An Autopilot run may take long, so it must not be lost with the browser tab. Each one is kept on disk as soon as it ends: in the browser, and in the [folder](../tactical-recordings.md#folder) into which the [Tactical recordings](../tactical-recordings.md#glossary) are written, where whoever works for the Game designer, e.g. an LLM, can read it. The Game designer finds it again on the Autopilot simulator at any later time, until they delete it.

Like a [Tactical recording](../tactical-recordings.md#what-is-recorded), an Autopilot run holds two things, because the rules change from one [Game build](../../foundation/core-concepts.md#game-build-and-content) to the next: what it is played again from, and what was seen of it, i.e. how its Campaign stood at every Turn, every [Player action](../../foundation/engine-contract.md#player-actions-and-turns) of the Autopilot AI, what came of each Turn, and each of its Combats from beginning to end. So the Game designer opens it and reads at once what the Autopilot AI did in any Turn, without a [Replay](#replay). It can be read, and its Combats watched, even when a later Game build would play it otherwise.

Nearly all the room that an Autopilot run takes on disk is taken by its Combats. So a large Launch keeps only those of its first Autopilot runs. And once all that are kept take too much, those of the oldest Autopilot runs make room for new ones. Everything else of these Autopilot runs stays, and such a Combat can still be fought again.

## Names and addresses

The Game designer has to tell somebody else, e.g. an LLM, which Campaign or which fight they mean. So each Launch, each Autopilot run, each Combat, and each What-if has a short name, e.g. `k3f9-7/12` for the twelfth Combat of the seventh Autopilot run of the Launch `k3f9`. An address that holds the name opens the Autopilot simulator there, and whoever reads the folder finds the same thing by the same name.

# Recordings

A report names a few Autopilot runs out of thousands, and the Game designer has to find them, see what each was played for, and look into it. So the Recordings show all of them in one table, with a line for each:

- **When and how long:** when it was played, how long that took, and how many [Turns](../../foundation/engine-contract.md#player-actions-and-turns) it had.
- **How it was played:** who played the [Campaign](../../foundation/core-concepts.md#campaign-and-session), what decided its Missions, and whether it was the game as it is or a [Variant](../../foundation/variants.md#glossary).
- **What it was played for:** in the words of whoever launched it, and, where it belongs to a larger piece of work, which step and which part of that work it was.
- **Notes:** what a report says of this very Autopilot run, or of one of its Combats. Whoever names one in a report also notes it here, so that the Game designer never has to look for the reason in another place.

The Game designer searches the table, e.g. by a name that a report gave them, and puts it in order by any column. They also filter it by any column, e.g. to see only the Autopilot runs of one step. And they set how wide each column is, which [no other table](../visual-design.md#tables) lets them do, because what an Autopilot run was played for may take a whole sentence. From the table they load an Autopilot run, i.e. they see it as it was played, and nothing is played again. They can also have it [played once more](#replay).

# Replay

[The same seed gives the same Campaign](../../foundation/determinism-and-randomness.md#determinism), so an Autopilot run can be played again and goes exactly as it went. Another Game build may play it otherwise, because a rule or the Autopilot AI has changed. So the Autopilot simulator compares the two Turn by Turn and Combat by Combat, and says from when on they differ. One that goes otherwise is kept beside the first, so that the Game designer sees what the change did.

An Autopilot run that was stopped is played again up to that Turn and then goes on, so that the Game designer can still learn how it ends.

A single Campaign may have gone as it did only by chance. So the Game designer can also have another one played with all the same but the [Campaign seed](../../foundation/determinism-and-randomness.md#glossary), and see whether it goes alike.

# Watching a Combat

The Combats of an Autopilot run are listed in the order in which they were fought. Each can be watched exactly as it went, as on the [Mission screen](mission-screen.md#glossary). The Game designer can also watch how the same teams fare on another seed. Where Modeled odds or [Assumed odds](../../foundation/variants.md#cheats) decided the Missions, nobody fought. Then there is nothing to watch of the Campaign itself, but the two teams can still be set against each other.

Another Game build may fight the same Combat otherwise, because a rule has changed. The Combat is still shown as it went, and the Autopilot simulator says whether the present Game build would fight it otherwise, and from when on. The Game designer can watch that fight as well. The fights of a [What-if](#what-if) always follow the rules of the present Game build.

# What-if

One more fight on another seed shows what else could have happened, but not how likely it was. So a What-if fights the same Combat up to 50 times at once, each time on another seed and always as a [Tactical combat](../../mechanics/tactical-combat.md#combat-map).

## Comparison

The question behind a What-if is whether the teams decided the fight or chance did. So the Autopilot simulator first says in words how far its fights differ: whether they ended in different ways, or always alike and only with a few Agents more or less hurt. Then it shows how the results are distributed, e.g. how many Agents died, with a mark for each fight and one for the Combat of the Autopilot run.

## Persist to disk

Most What-ifs answer a passing question, so a What-if lasts only until the Autopilot simulator is closed. The Game designer can persist one to disk, e.g. so that somebody else analyses what they saw. Its fights are then kept like the Combats of an Autopilot run, and the Game designer is given the name and the address of each, by which they say which ones they mean.

# TODOs

- TODO (later): A [Screenshot](../visual-design.md#glossary) of the Autopilot simulator.
