# About Design specifications

> Informative overview. It owns no rules; each linked specification owns its content.

# What Design specifications are for

Design specifications describe the game itself, as far as the code cannot: what its terms mean, why its systems exist and what they depend on, what must stay true across them, and what each property of the game data means. The exact rules are in the code, and their values in the game data files.

# Families

The Design specifications divide into a game engine and what builds on it.

- [About the Foundation family](foundation/about-foundation.md): the vocabulary, engine guarantees, and data contracts that every other Design specification relies on.
- [About the Mechanics family](mechanics/about-mechanics.md): the game concepts and the outline of each game system.
- [About the Content family](content/about-content.md): what the GDRs are meant to bring to the game.
- [About the Designer Tools family](designer-tools/about-designer-tools.md): what the tools work out by which the Game designer judges the game, and how.
- [About the UI family](ui/about-ui.md): what each screen is for, and how the game looks and sounds.
- [About the Autopilot AIs family](autopilot-ais/about-autopilot-ais.md): what each Autopilot AI pursues.

# Why these boundaries

Foundation and Mechanics together form the game engine; Content, Designer Tools, UI, and Autopilot AIs build on it without changing it. That split lets content, tools, interfaces, and AIs vary independently of the rules: e.g., a new user interface needs no change to any Mechanics specification.
