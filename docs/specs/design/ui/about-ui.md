# About the UI family

> Informative overview. It owns no rules; each linked specification owns its content.

# What this family is for

The UI family says what the game's user interfaces (UIs) are for: which screens the Player needs, which questions of the Player each one answers, and why it answers them as it does. The controls, the layout, and the wording of a screen are left to the code, and its Screenshot shows them. A UI only presents what the engine API already offers, so the family adds no gameplay information.

The same holds for the screens of the Game designer. What a tool works out, and how, stands in the [Designer Tools family](../designer-tools/about-designer-tools.md), even where one screen alone shows it.

It also says how the graphical user interface looks as a whole, so that a new screen fits beside the others.

# Documents

## Command-Line Interface

[Command-Line Interface](cli.md) answers _how is the whole game played from a terminal, without graphics?_ It serves a person at a terminal and a program that plays the game alike.

## Graphical User Interface

[Graphical User Interface](gui.md) answers _which screens does the graphical user interface have, and what do they share?_ It lists the screens and holds what they share, e.g. the Progress bar and how numbers are shown.

## Visual Design

[Visual Design](visual-design.md) answers _what does the graphical user interface look like?_ It owns the visual direction, the Design tokens, and the styling of components and charts, and the Screenshots that show each screen as the game draws it.

## Music

[Music](music.md) answers _what does the graphical user interface sound like?_ It says what the Soundtrack is meant to feel like and when it plays.

## Sounds

[Sounds](sounds.md) answers _how does the graphical user interface answer the Player's clicks?_ It says what each Sound tells the Player, and when a Sound is worth playing.

## Tutorials

[Tutorials](tutorials.md) answers _how does the graphical user interface teach the Player?_ It says what the Tutorial intro and the Tutorial bubbles are for and what game data they are made from.

## Tactical Recordings

[Tactical Recordings](tactical-recordings.md) answers _how does the Game designer come back to a moment of a fight?_ It says what the game keeps of every Tactical combat by itself, and what a Flag is for.

## Screens

The `screens/` directory groups one specification per screen, panel, or dialog of the graphical user interface, so that each answers _what is this part for, and why is it as it is?_ next to its Screenshot. The [Main Menu](screens/main-menu.md) is where the GUI opens, and the [Campaign Screen](screens/campaign-screen.md) is where a Campaign is played. The parts of the Campaign screen that need more than a line have their own: the [Situation Panel](screens/situation-panel.md), the [Turn Summary](screens/turn-summary.md), and each Detail view, i.e. the [Missions View](screens/missions-view.md), [Leads View](screens/leads-view.md), [Agents View](screens/agents-view.md), [Storage View](screens/storage-view.md), and [Upgrades View](screens/upgrades-view.md), in which the Player acts, and the [Turn Report View](screens/turn-report-view.md), [History View](screens/history-view.md), [Charts View](screens/charts-view.md), and [Compendium View](screens/compendium-view.md), in which the Player reads what has happened and how the game works. The [Mission Screen](screens/mission-screen.md) is where the Player plays or watches the Tactical combat of a Mission. The [Autopilot Simulator](screens/autopilot-simulator.md) is a screen for the Game designer, on which an Autopilot AI plays whole Campaigns, which are summed up together, and each Combat of them is watched and fought again. The [Combat Rating Viewer](screens/combat-rating-viewer.md) is the one on which the fights that judge the Combat ratings are looked through. The [Combat Simulator](screens/combat-simulator.md) is another, on which a Combat map is seen in three dimensions and, with the [Combat Map Editor](screens/combat-map-editor.md), drawn, and where the [Piece Catalogue](screens/piece-catalogue.md) shows each kind of Piece for review. A part of it, the [Quick Combat Simulator](screens/quick-combat-simulator.md), has teams of any making fight Quick combats, and the [Quick Combat Replay](screens/quick-combat-replay.md) plays one back. The [One-on-one Simulator](screens/one-on-one-simulator.md) is the one on which two Combatants are laid side by side and fight Duels, the [Shooting Simulator](screens/shooting-simulator.md) the one on which the shots of one shooter at one target are measured and tuned, the [Tactics Simulator](screens/tactics-simulator.md) the one on which the Tactical AI of each side is watched in small situations, forced, and read back, the [Test Suite Screen](screens/test-suite-screen.md) the one on which every fight by which the Tactical AI is judged is watched again, and the [Values Screen](screens/values-screen.md) the one on which the values of the game are reviewed and changed, beside what follows from them.

# How they relate

Both interfaces present the same engine API and neither depends on the other. The Graphical User Interface lists the screen specifications, and the Situation Panel, the Turn Summary, and every Detail view specification are parts of the Campaign Screen. Every screen specification uses Visual Design for its look and the Mechanics specifications that detail the concepts it shows. Music and Sounds each use Configuration for their settings. Tactical Recordings is shared by the screens on which a Tactical combat is tried or watched, and the Main Menu leads to what was recorded there. The Values Screen shows what the Campaign Estimator of the Designer Tools family works out, the One-on-one Simulator what its Duels count, and the Combat Rating Viewer what the fights of the Combat Rating Evaluation tell.

<!-- generated:family-diagram:start -->

_Generated from the links between the specifications by `npm run docs:generate`; do not edit between the markers. An arrow runs from a specification to each specification that references it, i.e. links to it; layer 1 holds the specifications that reference no other specification of the Family, specifications that reference each other in a cycle share a layer, and dashed boxes stand for whole other Families._

## Within the family

![UI family: references within the family](../../../images/diagrams/ui-family-within.svg)

## Across families

![UI family: relationships with other families](../../../images/diagrams/ui-family-across.svg)

<!-- generated:family-diagram:end -->

# Why these boundaries

UI guidance is kept apart from Foundation and Mechanics so that changing how the game is presented never changes the Game rules. E.g., Agents and Missions say which Agents are ready for a Mission; a UI specification only says what helps the Player choose among them.
