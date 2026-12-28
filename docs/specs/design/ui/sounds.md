# Sounds

| Metadata | Value |
| --- | --- |
| Spec ID | SOUNDS |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the short sounds of the graphical user interface are for and how they should feel, what each Sound of the Sound set means, and when a Sound is worth playing and when not. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The GUI answers the Player's clicks with short sounds, so that the command console feels like a responsive instrument and the Player hears that an order was taken without looking for its effect. Each Sound has one meaning: one Sound answers a Main click, which does something, another answers a Select click, which only chooses what to look at or act on, a third answers a Go back, which leaves or cancels something, and a fourth announces that an Advance turn brought news worth a Turn summary.

The Quick combat replay and the Combat simulator V2 are where the GUI plays Sounds for what it shows rather than for a click: a fight is watched there, so each shot, Blow, and Blast is heard as it is seen, with Sounds for the Weapon and for the hit.

Sounds belong to the [Graphical User Interface](gui.md) alone, like the [Music](music.md) they play over. They read no game state beyond what the GUI already shows, change no [Campaign state](../foundation/core-concepts.md#campaign-and-session), and draw no random outcome of a [Campaign](../foundation/core-concepts.md#campaign-and-session); the [Command-Line Interface](cli.md) plays no sounds. Their two settings are part of [Global configuration](../foundation/engine-contract.md#persisted-data), so a choice the Player makes once applies in every later [Session](../foundation/core-concepts.md#campaign-and-session).

# Glossary

| Term | Definition |
| --- | --- |
| Sound | One short sound that the GUI plays in answer to the Player, for an attack of the [Quick combat replay](screens/quick-combat-replay.md#glossary), or for a shot, a [Blow](../mechanics/tactical-combat.md#shots), or a [Blast](../mechanics/tactical-combat.md#blasts) of a [Tactical combat](../mechanics/tactical-combat.md#combat-map), [supplied as one audio file](#sound-set) and named by its Sound name. |
| Quick combat replay Sound | A Sound that the GUI plays [for an attack that the Quick combat replay plays](#quick-combat-replay-sounds), e.g. `shot-rifle`. |
| Tactical combat Sound | A Sound that the GUI plays [for a shot, a Blow, or a Blast of a Tactical combat that the Map view shows](#tactical-combat-sounds), e.g. `hit-energy`. |
| Sound name | The name of a Sound, which is the name of its file without the extension, e.g. `main-click`. |
| Sound set | The [Sounds](#sound-set) that the [Game build](../foundation/core-concepts.md#game-build-and-content) supplies for the GUI to play. |
| Main click | A Player input that [does something](#main-click), e.g. opens a Detail view, advances the Turn, or hires Agents. |
| Select click | A Player input that [selects or clears an item, or chooses which items are shown](#select-click), without doing anything else, e.g. checking the selection checkbox of an Agent, selecting a Lead in the Leads View, or turning on a filter. |
| Go back | A Player input that [leaves what the Player is looking at or cancels what they were about to do](#go-back), without doing anything else, e.g. the Escape key. |
| Sounds on | The [Global configuration](../foundation/engine-contract.md#persisted-data) [setting](#sound-settings) that says whether the GUI plays Sounds. |
| Sounds volume | The Global configuration [setting](#sound-settings) that says how loud the GUI plays Sounds. |

# Sound set

The Sound set is authored as audio files, so that a sound designer replaces a Sound by replacing its file and nothing else. Each Sound is one audio file directly in the `assets/sounds/` directory at the repository root, named by its Sound name, as WAV (`.wav`), Ogg Opus (`.opus`), or MP3 (`.mp3`). The [Game build](../foundation/core-concepts.md#game-build-and-content) supplies every Sound unchanged.

Each Sound means one thing:

| Sound name | What it tells the Player |
| --- | --- |
| `main-click` | That an order was taken: the sound of every [Main click](#main-click). |
| `select-click` | That something was chosen or cleared: the sound of every [Select click](#select-click). |
| `go-back-click` | That something was left or cancelled: the sound of every [Go back](#go-back). |
| `interesting-turn-summary` | That an [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) [brought news](#turn-summary). |
| `shot-` followed by a kind of shot with a hyphen for each underscore, e.g. `shot-light-pistol` | That a Weapon of that kind fires. |
| `hit-blade`, `hit-kinetic`, `hit-energy` | That a shot of that kind hits somebody. |
| `miss-kinetic-1`, `miss-kinetic-2`, `miss-kinetic-3` | That a kinetic shot passes its target. The three differ in pitch, so that one miss after another does not repeat the same Sound. |
| `hit-blow`, `miss-blow` | That a [Blow](../mechanics/tactical-combat.md#shots) hits a [Combatant](../mechanics/domain-model.md#combatants), or hits none. |
| `release-thrown`, `release-launched`, `release-set` | That an [Explosive](../mechanics/tactical-combat.md#blasts) with that `delivery` is on its way. |
| `blast-` followed by a `blast` of an Explosive, e.g. `blast-frag` | That an Explosive with that `blast` bursts. |
| `break-wood`, `break-metal`, `break-glass` | That a Blast breaks what is made of wood, of metal, or of glass. |
| `rubble` | That a Blast makes a [Piece](../mechanics/tactical-combat.md#pieces) fall. |
| `flames` | That the ground burns after a Blast. |

# When Sounds play

A Sound answers what the Player did, never what the game does on its own, so an [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) that [Autopilot](../foundation/engine-contract.md#autopilot) requests is silent. Only a fight that the Player watches is heard without a click. A key that does what a button does sounds as the button does, and an input that only changes how something is shown, or prepares a later one, e.g. sorting a table or typing text, plays no Sound.

A Sound is never worth interrupting play for. It plays over the music without changing it, and one that cannot be played is left out without a word to the Player.

## Main click

A Main click does something: it opens a view or a dialog, asks the engine for a [Player action](../foundation/engine-contract.md#player-actions-and-turns), confirms a choice, or changes a setting. Its Sound comes with the press rather than with the answer of the engine, so that the Player hears at once that the order was taken.

## Select click

A Select click only chooses what the Player looks at or what a later Main click acts on, e.g. a row of a table, an article, or a filter. Its Sound is heard also when the choice changes nothing, so that every press is answered.

## Go back

A Go back leaves what the Player is looking at or cancels what they were about to do, whether by the Escape key or by a control. Where there is nothing to leave or cancel, there is no Go back and no Sound.

## Turn summary

An Advance turn that brought news enough for a [Turn summary](screens/turn-summary.md#glossary) is announced with a Sound of its own, so that the news is heard before it is read. It takes the place of the Sound of the Main click, so the Player learns by ear whether there is something to read. Opening the same Turn summary again brings no news and sounds as a Main click.

## Quick combat replay Sounds

The [Quick combat replay](screens/quick-combat-replay.md) is watched rather than operated, so its Sounds follow what the Player sees: each shot is heard as the Weapon fires, and then as it hits or passes its target. A missed blade or energy shot is heard only as it is made. An Explosive is heard as it is used, and then as it bursts.

Many attacks may play at once, and a wall of Sounds would say less than a few, so only a few play at the same time. Each attack sounds a little higher or lower than authored, so that a Weapon fired again and again does not sound like a machine, and the same attack always sounds the same.

## Tactical combat Sounds

A [Tactical combat](../mechanics/tactical-combat.md#combat-map) is heard as a [Quick combat](../mechanics/quick-combat.md#glossary) is in the Quick combat replay, by the same Sounds and within the same limits, with Sounds of its own for a Blow and for what a Blast breaks. Two things differ:

- **A shot that hits nobody** is heard only as it is fired, because most shots of a Tactical combat hit nobody, and their Sounds would drown the others.
- **A Blast** is what a fight turns on, so it is heard however many other Sounds are playing.

# Sound settings

The Player decides whether Sounds play and how loud they are, by Sounds on and Sounds volume, two settings of [Global configuration](../foundation/configuration.md#global-configuration) that outlast the [Session](../foundation/core-concepts.md#campaign-and-session). They are independent of the [settings of the music](music.md#music-settings), so the Player can silence the music and keep the Sounds, or the reverse.

The Sounds are authored to be heard over the music at their own level, so they play as authored by default, and the Player turns them down from there. The Sounds volume follows the Player's ear as the [Music volume](music.md#loudness) does, and setting it plays a Sound, so that the Player hears the level they chose.
