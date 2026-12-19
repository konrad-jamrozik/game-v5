# Music

| Metadata | Value |
| --- | --- |
| Spec ID | MUSIC |
| Family | UI |
| Audience | UI designer, Implementer |
| Owns | What the music of the graphical user interface is for and how it should feel, what the Soundtrack is and how a Track is added to it, when music plays, and what the Player decides about it. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

From the moment the GUI opens, it plays quiet background music under every screen, so that watching the Earth from the command console feels like a covert operation under way. The music is meant to be heard and then forgotten: it plays the Tracks of the Soundtrack in a random order, fades smoothly from silence into each and out again, and never stops or restarts because the Player changes screen. The Player can turn it off, skip a Track, and see which Track is playing.

The music belongs to the [Graphical User Interface](gui.md) alone. It reads no game state, changes no [Campaign state](../foundation/core-concepts.md#campaign-and-session), and draws no random outcome of a [Campaign](../foundation/core-concepts.md#campaign-and-session); the [Command-Line Interface](cli.md) plays no music.

# Glossary

| Term | Definition |
| --- | --- |
| Soundtrack | The music that the [Game build](../foundation/core-concepts.md#game-build-and-content) supplies for the GUI to play, as a set of Tracks. |
| Track | One piece of music of the Soundtrack, supplied as one audio file. |
| Track title | The name by which the GUI shows a Track, [derived from the name of its file](#soundtrack). |
| Music on | The [Global configuration](../foundation/engine-contract.md#persisted-data) [setting](#music-settings) that says whether the GUI plays music. |
| Music volume | The Global configuration [setting](#music-settings) that says how loud the GUI plays music. |
| Music control | The [control](#music-control) through which the Player sets Music on and skips the current Track, and which shows its Track title. |
| Current Track | The Track that is [playing](#playback), or that is paused because Music on is false. |

# Soundtrack

The Soundtrack is authored as audio files, so that a composer adds a Track by adding a file and nothing else. It is every file directly in the `assets/music/tracks/` directory at the repository root in one of these formats:

- Ogg Opus, with the extension `.opus`, the preferred format because it is the smallest at the same quality.
- MP3, with the extension `.mp3`, for music whose source cannot export Ogg Opus.

The [Game build](../foundation/core-concepts.md#game-build-and-content) supplies every Track unchanged. A file the Game designer does not want played is removed from the directory, e.g. a Track rejected after review.

The Track title is the file name without its extension, so that the title the Player sees is the name of the file that holds the Track. E.g., the file `GEO-4.opus` is the Track titled "GEO-4". No two Tracks have the same Track title.

# Music settings

The Player decides whether music plays and how loud it is, by Music on and Music volume, two settings of [Global configuration](../foundation/configuration.md#global-configuration), so that the choice outlasts the [Session](../foundation/core-concepts.md#campaign-and-session). They are independent: turning music off keeps the Music volume for when it is turned on again.

## Loudness

The loudness of the music follows the Player's ear rather than the number on the slider, so that the lower half of the slider is as useful as the upper half.

# Playback

Music plays from the moment the GUI opens until the Session ends, whichever screen is shown, the [Main menu](../foundation/campaign-lifecycle.md#glossary) included, so that it is one continuous background rather than a sound tied to a screen. Creating, loading, or closing a [Campaign](../foundation/core-concepts.md#campaign-and-session) does not interrupt it, and neither does [Autopilot](../foundation/engine-contract.md#autopilot). Only when the Game designer opens the game straight at the [Combat Simulator V2](screens/combat-simulator-v2.md) does no music play, so that a tool opens quietly.

The Player should hear every Track before hearing any Track again, and should not hear the same Track twice in a row. So the Tracks are played in rounds, each of every Track once, in an order that chance decides anew.

A Track should never start or stop abruptly, so it fades in and out, also when the Player skips it or turns the music off. Music that is turned on again goes on where it stopped.

Music is never worth interrupting play for, so a Track that cannot be played is skipped, and no failure shows an error to the Player.

# Music control

The Player should be able to silence the music or skip a Track without leaving what they are doing, and to find out what is playing. The Music control does all of these. Setting the volume is rarer, so it has its place only in the [Settings panel](gui.md#settings-panel).

## Music control on the Globe stage

On the [Campaign Screen](screens/campaign-screen.md) the Music control stands on the [Globe stage](gui.md#glossary), as one of the globe's own controls, and leaves the room of the [Side panel](gui.md#glossary) to the [Situation panel](screens/situation-panel.md).

## Music control on the Map view

The Game designer may watch a fight in the [Combat Simulator V2](screens/combat-simulator-v2.md) for a long time, and that screen has no [Settings panel](gui.md#glossary), so the Music control stands over its [Map view](screens/combat-simulator-v2.md#glossary) too.

## Music control in the Settings panel

The Main Menu shows no Music control, so that it stays free of anything but starting and resuming Campaigns. The Player controls the music from there by the Settings panel, which holds the Music control as well.
