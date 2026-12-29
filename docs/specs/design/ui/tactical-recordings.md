# Tactical Recordings

| Metadata | Value |
| --- | --- |
| Spec ID | TREC |
| Family | UI |
| Audience | UI designer, AI designer, Implementer |
| Owns | What the game keeps of a Tactical combat by itself, what a Flag and a Cut-out are for, how the Game designer, and whoever works on the Tactical AI for them, come back to one moment of a fight, and where both find everything that was played for the Game designer. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Game designer sees the Tactical AI play badly while a fight goes on, and a moment later it is over. To tell somebody else which moment it was takes longer than it took to see it. So the game records every Tactical combat by itself, and one key puts a Flag at the moment that shows.

A Flag can be gone back to, by the Game designer and by whoever they send it to. There the fight is watched as it was, or fought again, or cut down to the few Combatants it was about. So a mistake that was seen once can be looked into for as long as that takes, and it can become a small fight that shows it every time.

The Combat simulator, the Tactics simulator, and the Test suite screen all record in this way, so that it makes no difference on which of them the fight was seen.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Tactical recording | What the game keeps of one [Tactical combat](../mechanics/tactical-combat.md#combat-map) by itself, so that the fight can be watched as it was, and fought again. | Fight recording; saved fight |
| Flag | One moment of a Tactical combat that the Game designer marked in order to come back to it, with their note on it. | Bookmark; marker, naming a Flag |
| Cut-out | A [Drill](screens/tactics-simulator.md#glossary) that is made from one moment of a Tactical recording: the ground around that moment, with everybody on it who was then [Able to fight](../mechanics/combat.md#condition-and-strength-in-a-fight), as they stood. | Snippet; excerpt, naming a Cut-out |

# What is recorded

Nobody knows beforehand which fight is worth a second look, so each is recorded without being asked for. The fight pays nothing for it: it goes the same way and at the same pace.

A Tactical recording holds two things, because the rules change from one [Game build](../foundation/core-concepts.md#game-build-and-content) to the next:

- **What the fight is fought again from:** its [Tactical setup seed](../mechanics/tactical-combat.md#play) and its Flags. That is little enough for a link, and in the same Game build the very same fight comes of it.
- **What was seen of it:** where everybody was, what they did, and what the Tactical AI had settled, over its whole time. So the fight can be read even when a later Game build would fight it otherwise.

Whoever watches a Tactical recording must know which of the two they see. So the screen names the Game build that fought it, and says from when on the present one fights it otherwise.

The Tactical combat of a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) can be [fought again](screens/turn-report-view.md#watching-the-tactical-combat-of-a-mission) from its Tactical setup seed, which the [Turn report](../foundation/campaign-state.md#glossary) holds, so the Player needs no Tactical recording of it. On the [Mission screen](screens/mission-screen.md#glossary) the game records, and Flags are set, only in [Dev mode](../foundation/engine-contract.md#principals-and-access), because both serve the Game designer. The same fight is kept only once, however often it is watched.

The newest Tactical recordings are kept, and older ones make room for them, so that they do not grow without end. One with a Flag stays until the Game designer deletes it. A fight of the [Tactical AI test suite](screens/test-suite-screen.md#glossary) can be played again by its test and its seed at any time, so it is recorded only once it has a Flag.

# Flags

A Flag is set while the fight goes on, and it must not cost the Game designer the next moment. So it takes one key, the fight does not stop, and the note can be written later. The Flag also keeps who was selected and what the [Map view](screens/combat-simulator.md#glossary) showed, which tells whom the note is about.

It is set only after something was seen. So the fight is watched from a little before the Flag, and all Flags of a fight are shown on its timeline.

# Coming back to a fight

The Tactical recordings are listed where the simulators are opened: what was fought, how it ended, and the Flags with their notes. The list also tells the [Nonsense](screens/test-suite-screen.md#glossary) that the game itself finds in each fight, so that it says which ones are worth a look even where nobody set a Flag.

From there a fight is taken up in one of three ways, each for a question of its own:

- **Watched:** what happened? The fight shows as it was, with the whole of it beside the moment that is watched. Where what was seen of it is not held, e.g. of a fight that a link brings, the game first has to fight it again from its Tactical setup seed, which takes seconds for a large one. Nobody waits for the end of that: what is fought already can be watched at once, while a bar tells how far the rest has come.
- **Fought again:** what would have come of something else? The same [Combatants](../mechanics/domain-model.md#combatants) stand on the same [Tiles](../mechanics/tactical-combat.md#combat-map) again, and the Game designer steers them, or lets them fight on another seed or with other values.
- **Opened as a Drill:** does it happen in a small fight too? The moment becomes a Cut-out on the [Tactics simulator](screens/tactics-simulator.md#glossary).

A link leads to one moment of a fight in any browser. It holds everything that is needed, so nothing is sent to a server, and whoever gets it needs nothing else.

# Cut-outs

What goes wrong in a large fight is easier to look into in a small one. So a Cut-out holds only the piece of the [Combat map](../mechanics/tactical-combat.md#combat-map) around those whom the moment is about, with everybody on it as hurt and as tired as they were, and with the same Equipment. It is the one Drill that is not kept plain, since it shows what a real fight led to. Whoever wants to know what the mistake depends on leaves out one thing after another from there.

A Cut-out begins a Tactical combat of its own. What the fight had done to anybody's nerve is gone, and so is what each side knew of the other. Where the mistake came of one of these, the Cut-out does not show it, and only the Tactical recording does.

# Folder

Whoever works for the Game designer, e.g. an LLM, cannot look into their browser, and the Game designer cannot see what a command has played. So whatever is played for the Game designer is kept in one folder on their computer, e.g. the Tactical recordings, the [Autopilot runs](screens/autopilot-simulator.md#glossary), and the [Test runs](screens/test-suite-screen.md#kept-test-runs), and with it the [Variants](../foundation/variants.md#glossary) that it is played with. The game writes there, and so do the commands. From then on a name is all that one has to tell the other, or that there is a new Flag.

The game finds the folder by itself where it is started on the computer that holds the folder. No browser lets a published page do so, and there the Game designer chooses the folder once, and is reminded until they have. Where the browser wants to be asked again before the game writes there, nothing is lost: everything stays in the browser until the Game designer allows it. A browser may also clear what it holds when the disk is full, so the game asks it not to.

# TODOs

- TODO (later): [Coming back to a fight](#coming-back-to-a-fight): a Tactical recording is also opened from its file, so that the Game designer can watch one that somebody sent them.
