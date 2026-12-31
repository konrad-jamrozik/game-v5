# Development Loop

| Metadata | Value |
| --- | --- |
| Spec ID | LOOP |
| Family | Process |
| Audience | Game designer, Implementer |
| Owns | How the game is developed in a loop between the specifications and the Implementation, and the LLM skills that run it. |
| Conventions | [Specification Conventions](../conventions/spec-conventions.md) |

# Overview

The [Game designer](../conventions/spec-conventions.md#participants) delegates as much of the game's development to LLMs as possible, but no more: LLMs write the specifications and the code, while the Game designer keeps every creative and design decision. That is how the game can be developed fast and still be tightly designed and fun to play, rather than generic.

The split rests on one rule: each fact about the game has one home. The code of the [Implementation](../conventions/spec-conventions.md#artifacts) holds the exact rules, the game data files hold their values, and the specifications hold what neither can say, e.g. what a term means and why a system exists. So most changes go straight to the code, and a specification changes only when a system, a term, or a dependency does. Playing the Implementation shows the Game designer what to change next, which becomes Designer feedback, and the loop repeats.

# Glossary

| Term | Definition |
| --- | --- |
| Development loop | The repeating cycle in which the [Game designer](../conventions/spec-conventions.md#participants) says what should change, the [specifications](../conventions/spec-conventions.md#specifications) and the [Implementation](../conventions/spec-conventions.md#artifacts) are changed to match, and playing the result shows what to change next. |
| Designer feedback | What the [Game designer](../conventions/spec-conventions.md#participants) finds wrong, or wants changed, after playing or reviewing an Implementation. |
| LLM skill | A packaged set of instructions that an LLM agent loads to carry out one recurring task of the Development loop. |

# Sources of truth

Each question about the game has one source of truth, and no other artifact answers it. There is one Implementation, it is never rebuilt from the specifications, and so the specifications do not have to describe everything it does: they hold [what the code cannot say](../conventions/design-spec-conventions.md#what-belongs-in-a-design-specification), and the code holds the rest.

| Question | Source of truth |
| --- | --- |
| What does a term mean, why does a system exist, what does it depend on, and what must stay true across systems? | The specifications, each stated once |
| How exactly does a rule work, e.g. its formula, its conditions, or its place in the order of steps? | The code and tests of the Implementation. [Formulas of the Game](../../../derived/formulas.md) shows every formula as the game tells it to the [Player](../conventions/spec-conventions.md#participants), with the values of today. |
| What is a value, e.g. a cost or a rate? | The game data under `content/`; a specification says what a property means and never repeats its value |
| How does a screen look? | The Implementation; a [Screenshot](../../design/ui/visual-design.md#glossary) generated from it shows the screen in its specification |
| What does a generated view say, e.g. the derived glossary or the Compendium preview? | Whatever it is generated from; a file under `docs/derived/` is never edited and decides nothing. Of these files only [Formulas of the Game](../../../derived/formulas.md) is [linked by the specifications](../conventions/design-spec-conventions.md#leading-to-the-formulas). |
| What was the intent behind the design? | The [game design brief](../../../game-design-brief.md), which decides no rule |

When two artifacts disagree, the source of truth for the question stands and the other one changes:

| Disagreement                                                 | What changes                                        |
| ------------------------------------------------------------ | --------------------------------------------------- |
| A specification states something and the code does otherwise | The code                                            |
| A specification repeats a value and `content/` holds another | The specification, which loses the copy             |
| A Screenshot and the Implementation show different things    | The Screenshot, once it is more than 72 hours old   |
| The specifications are silent                                | Nothing: the code decides, and it may change freely |

The answer to a question the specifications are silent on is added to them only when it is [something a Design specification states](../conventions/design-spec-conventions.md#what-belongs-in-a-design-specification), e.g. a new term. That the Game designer decided it is not enough: a decision about an exact rule is carried out in the code, whose commit message says what was decided and why.

These artifacts take part in the Development loop:

| Artifact | What it holds | Who changes it |
| --- | --- | --- |
| Governance specifications | How every specification is written, under [Specification Conventions](../conventions/spec-conventions.md), and how the Development loop runs | An LLM at the Game designer's request, or the Game designer |
| [Design specifications](../conventions/spec-conventions.md#specifications) | The game in outline: its terms, its concepts, what each system, user interface, and [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) is for, and the meaning of its game data | An LLM at the Game designer's request, or the Game designer |
| Implementation specifications | How the one Implementation is placed, tested, licensed, and published | An LLM at the Game designer's request, or the Game designer |
| Implementation | Code and tests that hold the exact rules, within what the specifications state, together with its copies of the game data and assets | An LLM at the Game designer's request |

# Rounds of the Development loop

Development proceeds in rounds, each starting from something the Game designer wants and ending with the game changed. A round takes these steps, in this order:

1. **Say what should change:** the Game designer names a new feature, a design change, or Designer feedback on the game as played.
2. **Change the specifications**, when the change adds, removes, or redefines a term, a system, a dependency, an invariant, or a property of the game data; every other change skips this step.
3. **Change the Implementation:** its code and tests carry out the change, and its commit names the commit of the [Spec repo](../../implementation/mandatory/implementation-placement.md#glossary) that it now follows.
4. **Play and review:** the Game designer plays the Implementation, which forms the next Designer feedback.

![Four steps, one below the other. 1. Say what should change (the Game designer), e.g. a new feature, or Designer feedback. 2. Change the specifications (an LLM), only when a term, a system, a dependency, an invariant, or a property of the game data changes; a second line shows that every other change skips step 2. 3. Change the Implementation (an LLM), i.e. its code and its tests. 4. Play and review (the Game designer): Is it what they want? If so, the end is reached: The game is as they want it. If not, a line of Designer feedback leads from step 4 back to step 1. Beside step 2 stands what the specifications hold: what a term means, why a system exists, and what it depends on. Beside step 3 stands what the code holds: how exactly a rule works.](../../../images/visuals/development-loop/rounds.svg 'The Game designer decides and plays, and an LLM carries out. Most rounds skip step 2, because the exact rules stand only in the code.')

## Designer feedback

Designer feedback is the Game designer's judgement of the game as played. What the Game designer's observation changes depends on what the specifications already say about it:

- **The specifications say otherwise:** the Implementation does not conform. The specifications stay as they are and the Implementation is brought back into conformance with them. When ambiguous wording invited the mistake, the wording is also clarified.
- **The specifications say what the Implementation does:** the Implementation is right and the design is not what the Game designer wants. The Game designer changes the specifications, and an update follows.
- **The specifications are silent,** so the code decided, as it does for every exact rule: the code changes, and the specifications stay silent, unless the change brings in something [a Design specification states](../conventions/design-spec-conventions.md#what-belongs-in-a-design-specification).

One observation usually involves several [Families](../conventions/spec-conventions.md#specifications) of the Design specifications at once, e.g. a missing [Mission site](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) involves the rule that creates it, the [GDR](../../design/foundation/core-concepts.md#game-build-and-content) that supplies it, and the screen that shows it. The case is therefore decided for each [Family](../conventions/spec-conventions.md#specifications) involved, and a change goes to the Family that falls short, not to the first one found. This table says where a change that the specifications must follow goes:

| Where the specifications fall short | What changes |
| --- | --- |
| The game has a new system, concept, or dependency, or a [GDR](../../design/foundation/core-concepts.md#game-build-and-content) has a new property | Foundation or Mechanics first, then Content for the GDRs the new rule reads |
| The rule exists, but its GDR is missing or has the wrong values | Content only |
| A screen is added, removed, or serves another purpose, or the visual language that several screens share changes | UI, including its visual design |
| What an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) pursues changes | Autopilot AIs |

# LLM skills and workflows

Several tasks of the Development loop recur, and each needs the same few specifications and the same order of steps. An LLM skill captures one such task, so that an LLM agent does not have to rediscover what matters for it each time. LLM skills are kept in `.claude/skills/` of the Spec repo, beside the specifications they serve. An LLM skill states no rule of its own: it points to the specifications that own the rules, and the specifications win when the two disagree.

| LLM skill | Task |
| --- | --- |
| `apply` | Carries one change through a round: [sorts it as Designer feedback](#designer-feedback), changes the specifications when a term, a system, or a dependency changes, changes the Implementation, and publishes both. |
| `balance-the-game` | Carries out a [Balance pass](../../implementation/mandatory/balance-pass.md#balance-pass-loop), from the request for approval until a [Variant](../../design/foundation/variants.md#glossary) is in the game. |
| `improve-autopilot-ai` | Studies in many [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) how an Autopilot AI plays, and proposes what would make it play better. |
| `spec-review` | Checks specifications against Specification Conventions and against each other. |
| `add-new-music-track` | Puts the music tracks the Game designer added in order, completing their records and backup, and deploys them through `apply`. |

A change to the game is one run of `apply`. A change to the specifications alone, e.g. a rewording that changes no decision, is checked with `spec-review` and needs no change to the Implementation; the next run of `apply` reads the commits the Implementation has not followed yet and carries over whatever they changed about the game.

# Appendix: Rationale

This appendix is informative.

## How much to delegate

The Game designer faces one guiding question: how much of the work to hand to an LLM. Delegating nothing means doing everything by hand, which is too slow and wastes what LLMs do well. Delegating everything beyond a short prompt means the game is whatever the LLM produces, which offers no unique value and is no fun to make for long. The Development loop puts the line between the two in one place: the Game designer decides what the game is and judges it by playing it, the specifications keep the ideas that make it coherent, and everything that only carries them out is delegated.

## Why each part exists

**Why does the Implementation live outside the Spec repo?** To make the line between the ideas and the code that carries them out physical, so that a reader finds the ideas without meeting the code.

**How is a decision told from an accident of the code?** By its tests, by the comment that says why a rule is as it is, by the commit that brought it in, and, where several rules must work together, by an [invariant](../conventions/design-spec-conventions.md#invariants). Where none of them answers, the Game designer does.

**Why do the specifications not state the exact rules?** Because they did, and it did not pay. They grew larger than the code that carries the rules out, every change was made twice, and they still could not be trusted, because the code and its description were published hours apart. A rule limited to what the Game designer would object to did not hold them back either, since the Game designer would object to nearly every change of what they asked for.

**Why are there Specification Conventions?** Because the Game designer delegates writing the specifications too, and an LLM must be taught to write them well. The same conventions serve the readers: a predictable layout, one term for each concept, and explicit marks for what is left open make the specifications unambiguous to the LLMs that implement them, and let a command check part of them mechanically.
