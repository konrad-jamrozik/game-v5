# Design Specification Conventions

| Metadata | Value |
| --- | --- |
| Spec ID | DCONV |
| Family | Conventions |
| Audience | Engine designer, Content designer, UI designer, AI designer, Implementer |
| Owns | What a Design specification may state, what is left to the code and the game data, and how outlines, invariants, game data, and examples are written. |
| Conventions | [Specification Conventions](spec-conventions.md) |

# Overview

A [Design specification](spec-conventions.md#specifications) says what the code cannot: what the words of the game mean, why a system exists, what it depends on, and what must stay true however the code is arranged. The exact rules live in one place, the code of the [Implementation](spec-conventions.md#artifacts), and their values in the game data files. A second copy of them in prose would make every change twice and would be wrong whenever one of the two is late.

So a Design specification is short, and it changes only when a system, a term, or a dependency changes. Tuning a value, rearranging code, or moving a button leaves it as it is. Whoever needs an exact rule reads the code, or asks an LLM to explain it from the code.

Design Specification Conventions builds on Specification Conventions: Specification Conventions says how any specification is written, and Design Specification Conventions says what a Design specification states.

# What belongs in a Design specification

One question decides what belongs: could a reader recover it from the code or the game data? What they could recover is left out, however important it is.

A statement belongs in a [Design specification](spec-conventions.md#specifications) when it is one of these:

1. **A term:** the name and the definition of a concept of the game, in a Glossary.
2. **A reason:** why a system exists, or why it works the way it does.
3. **The outline of a system:** what it does, what it depends on, and in which direction, e.g. that a heavier parcel costs more to send and a regular customer pays less.
4. **An invariant:** something the [Player](spec-conventions.md#participants) would notice if it broke, that holds only because several rules work together, and that the [Game designer](spec-conventions.md#participants) has confirmed. [Invariants](#invariants) says how each condition is meant.
5. **The meaning of a property of game data:** what it is, its unit, what raising it does, and any limit on it that carries meaning. A reader must be able to author a game data file without opening the code.
6. **The structure of the game:** its layers, its core concepts, and the [Visuals](spec-conventions.md#specifications) and worked examples that explain them.

A statement is left to the code, or to the game data files, when it is one of these:

1. **Arithmetic:** a formula, its rounding, its thresholds, and its tie-breaks. The outline [leads to it](#leading-to-the-formulas) instead.
2. **Procedure:** the order of steps, the exact conditions under which something happens, and how an AI decides.
3. **A value:** it lives in the game data file that holds it.
4. **The details of a screen:** its controls, keys, layout, and wording.
5. **Technical shape:** how state is stored, the operations of the engine API, and how errors are reported.

A Visual may show a value of the game all the same, when [its drawing reads the value from the game data](visual-conventions.md#making-a-visual). Tuning the value then changes the drawing without an edit, and the words beside it still leave the value out.

## When it is not clear

Specifications grow back one reasonable sentence at a time, so doubt is settled against the sentence.

- **Leave it out.** That the Game designer asked for something is no reason to specify it: what they ask for goes into the code, and into a [specification](spec-conventions.md#specifications) only when it is one of the six kinds above.
- **The edit test:** when tuning a value or rearranging code would force an edit of the statement, the statement is too detailed.
- **The Game designer may overrule this** for one rule by asking for it to be specified. Only then does a formula or an exact condition go into a Design specification.

# Writing an outline

An outline lets a reader predict how a system behaves without working anything out. It opens with the reason the system exists, then says what the system does, and then what it depends on, naming for each influence whether more of it helps or hurts. It stands in the Overview when it fits there, and otherwise in topic sections, each a paragraph or two on one part of the system.

An outline names influences, not numbers, and consequences, not conditions. E.g., write "Sending a parcel costs more the heavier it is and the farther it goes, and a regular customer pays less", not the formula of the price, the weight from which it applies, or the step in which it is charged.

## Leading to the formulas

An outline says what a result depends on, and whoever wants the number needs the formula. So a section that outlines something the game works out ends with a line that begins with "**Formulas:**" and [links each of them](spec-conventions.md#leading-to-the-source) in [Formulas of the Game](../../../derived/formulas.md). That page is generated from the game data, so it always shows the values of today, and nobody has to copy a formula.

A tool that has formulas of its own, which are no part of the game, writes them into its specification in [Designer Tools](spec-conventions.md#a-screen-and-what-it-shows), and never into that of a screen, in a table with the columns "What" and "Formula". They say in words what is taken times what, and link every formula of the game that they use.

## Structure of a game concept

Some facts about a concept are part of its outline although they look technical, because every other specification builds on them: how many of it there are and in what scope, when it comes into existence, which states it passes through, and which other concepts it belongs to. State them in prose, in a table, or by a Visual, once, in the specification that owns the concept.

The states of a concept and the transitions between them may be given as a transition table or by a Visual, e.g. that an Order is placed, then paid, then shipped. The exact condition of a transition is left to the code.

## Invariants

An invariant guards what no single rule guarantees, so that a rearrangement of the rules can be checked against it. All three conditions hold for every invariant a Design specification states:

- **The Player would notice if it broke.** It is about the game, and not about the data of the code.
- **It depends on several rules together.** Someone could change one of them and break it without noticing. What a single rule guarantees is left to that rule.
- **The Game designer confirmed it.** An LLM may propose an invariant and never adds one on its own.

E.g., "an Order placed in one pass over the Orders is not also shipped in that pass" is an invariant, because it depends on how placing, paying, and shipping are ordered. "A price is never negative" is none, because the one rule that computes the price guarantees it.

An invariant is stated once, by the [specification](spec-conventions.md#specifications) that owns the arrangement of the rules, even while the present arrangement already implies it.

# Writing the meaning of game data

Game data exists twice, as a meaning and as values. A Design specification holds only the meaning, in a table of the properties that its subject reads, and the values stay in the game data files.

Each row stands alone: it says what the property is, its unit, and what raising it does when the name does not already say so, e.g. "Over how many kilometres beyond `free_distance` the price of sending rises to its full rate. Raise it, and far customers pay less." It names no formula, and it does not name the rule that reads it. A limit is stated when it carries meaning, e.g. that one property is allowed only together with another, or that one must not be below another. What merely rejects a malformed file is left to the code.

A table never states the value of a property, a count of records, or a list of record identifiers. A name or a number that appears only inside an example is not implied game data.

# User interfaces and AIs

Some Design specifications describe how the engine API is used rather than how the game behaves, so that a user interface or an AI that plays the game can be designed without changing any rule. They add no gameplay information, engine API operation, or game data.

- **A screen:** its specification says what the screen is for, which questions of the Player it answers or which decisions it serves, and how it relates to the other screens, and it holds the terms the screen introduces. A picture of the screen, where there is one, shows the rest.
- **An AI:** its specification says what the AI pursues, what it weighs against what, and where it is meant to be strong or weak, and it holds the terms and the meaning of the values it is tuned by. How it decides is left to the code.

# Scope exclusions

Something is out of scope when it is not part of the game and there is no plan to add it. State it only where a reader would otherwise expect it, in the topic section where they would look for it, as one sentence. Do not collect exclusions in Overview or in a list. Something that is planned for later is not out of scope; it is a [TODO](spec-conventions.md#kinds-of-unspecified-content).

Name each exclusion with its [canonical term](terminology-conventions.md#glossary), or with the title of the specification or section that owns it. Do not [coin a descriptive phrase](terminology-conventions.md#canonical-terminology) for an exclusion; an exclusion that no defined term or owning section names is rarely worth stating.

E.g., the section on placing an Order says in one sentence that gift wrapping is out of scope. The Overview of that specification says nothing about what the specification does not cover.

# Examples and conformance

An example shows what a concept or an outline means. It introduces no rule, uses invented numbers rather than the present values of game data, and stays in the specification whose concept it illustrates. A specification of the Foundation [Family](spec-conventions.md#specifications) may show one concept through several examples, each from a different angle, because other specifications build on its concepts.

When the code or a test disagrees with what a Design specification states, the code or the test is wrong. Do not rewrite a specification merely to bless existing behaviour. Where the specifications are silent there is nothing to disagree with: the code decides, and its tests keep what it decided.

Every statement of a Design specification is normative unless it is labelled **Informative rationale** or stands in a section or appendix that declares itself informative. A statement carries no label of its own, and in particular none that records where it came from or whether it has been reviewed.

When a concept changes, its outline, its examples, the meaning of the game data it reads, and the specifications that link to it change in the same change.
