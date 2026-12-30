---
name: spec-review
description: Review repository specifications, either all of them or a named subset such as specific files or one Family. Runs the deterministic spec checks as a preflight and has failures fixed first, then performs a deep semantic review for conflicting, stale, duplicate, verbose, meta-documentation, and terminology problems, cross-referenced against related documents. Use for any request to check, lint, validate, or review specifications, or to find drift between them.
---

# Specification review

The point of a review is the semantic check: finding statements that conflict, repeat, drift out of date, or belong in the code. Deterministic checks come first only as a preflight, so the semantic review never spends effort on problems a command can find.

The conventions are the authority for every rule this skill applies: [Specification Conventions](../../../docs/specs/governance/conventions/spec-conventions.md) and the specifications that build on it, all in `docs/specs/governance/conventions/`. Read the ones each Target follows, under [Following the conventions](../../../docs/specs/governance/conventions/spec-conventions.md#following-the-conventions), before reviewing; every rule in them is a review check. The generated [Specification Review Checklist](../../../docs/derived/review-checklist.md) lists every rule section of the conventions and marks those the linter already checks. The repository commands are the single executable authority for deterministic checks; do not copy the linter into this skill.

## Scope

A review runs in one of two modes:

- **Sweep:** every registered specification, as listed in the [derived specification catalog](../../../docs/derived/README.md).
- **Narrowed:** a set the user names, e.g. specific files, one or more Families, or "all Mechanics specifications". Resolve the description to an explicit list of files, the Targets, using the catalog and each file's metadata. If the description is ambiguous, ask instead of guessing.

In Sweep mode every specification is a Target. In both modes, documents outside the Targets are still read as context, as described in [Building the review set](#building-the-review-set).

Every Target is reviewed the same way: for its own quality, and for drift, i.e. whether it still holds against the current state of the documents around it.

## Preflight

1. Run `npm run lint:specs`, then `npm run docs:check`.
2. Exit code 1 means deterministic findings. Exit code 2 means an execution or parser failure: report it separately, do not describe the specifications as linted, and stop.
3. If either command reports findings, fix them before starting the semantic review, then run both commands again until they pass. Missing, stale, or unexpected derived views are fixed with `npm run docs:generate`.
4. Stop and ask the user instead of fixing when a fix needs a design decision, or lies in a file outside the Targets of a Narrowed review that the user may be editing elsewhere.
5. Report "preflight passed" separately from the semantic results. Passing the preflight never shows that a specification is correct.

## Building the review set

1. **Targets:** read each Target in full.
2. **Context documents:** for each Target, collect:
   - every specification it references, and every specification that references it, as the term links in their text show;
   - every specification it links in prose, including the owning Glossaries of the terms it uses;
   - the conventions the Target follows, in particular [Terminology Conventions](../../../docs/specs/governance/conventions/terminology-conventions.md), the [Prohibited synonyms](../../../docs/derived/glossary.md#prohibited-synonyms) collected in the derived glossary, and [Subject before document](../../../docs/specs/governance/conventions/spec-conventions.md#subject-before-document);
   - the [game design brief](../../../docs/game-design-brief.md), for checking intent only.
3. Read each Dependency in full. For each Dependent, read at least every passage that cites or relies on the Target.
4. Run `git log` on the Target and on each Dependency, and look closely at Dependencies that changed after the Target last did.

A Sweep, or any review with more than about ten documents, can be split across subagents, e.g. one per Family. Each subagent reviews its share against the anti-patterns and returns candidate findings with exact quotations. The main review then checks conflicts and duplicates across shares, which no single subagent can see, and verifies every candidate as described in [Verifying findings](#verifying-findings).

## Semantic review

The semantic review looks for the anti-patterns below. Review every Target against each one, and compare Targets with each other as well as with their context documents. Check every use in context, never by text search alone.

### Anti-patterns

1. **Conflicting information:** two statements that cannot both hold, within one document or across documents. This includes inconsistent information, e.g. one value or rule stated differently in two places, and stale information, e.g. a statement that still describes a design that has since changed, or that cites a removed or renamed section, term, or API name.
2. **Duplicate information:** a rule, definition, formula, parameter value, or API field stated in more than one place, even consistently, because [a rule is stated once](../../../docs/specs/governance/conventions/spec-conventions.md#one-owner-per-rule). This includes a second statement inside the same specification, e.g. a summary, a list of boundary cases that cites the sections stating them, or prose beside a transition table or a Visual that says the same, though never the [words of the Visual](../../../docs/specs/governance/conventions/visual-conventions.md#words-of-a-visual) themselves; a consequence of another specification's rule, e.g. what follows from the order in which rules apply, except an [invariant](../../../docs/specs/governance/conventions/design-spec-conventions.md#what-belongs-in-a-design-specification) stated once by the specification that owns the arrangement, which stays even though the arrangement implies it; and a value, a count, or a list of identifiers copied from the game data under `content/`. Propose which place keeps the statement; every other place links to it or drops it.
3. **Missing terminology:** a concept with no defined term, so documents describe it with repeated ad hoc phrases. This makes text verbose, and different documents describe it inconsistently, e.g. one says "the turn's closing bookkeeping" and another "end-of-turn updates" for the same step. Propose a term and the Glossary that should own it. Also flag a formal term used before or without its definition.
4. **Forbidden terms:** a Prohibited synonym used for the concept of its canonical term, e.g. "entry" for a GDR; a near-synonym or shortened form of a defined term, e.g. "instance" for Campaign instance; or a Non-term treated as a defined term. Each causes inconsistency because readers cannot tell whether two words mean one concept or two. A likely synonym that the owning Glossary does not record as a Prohibited synonym is also a finding.
5. **Meta documentation:** text about the document instead of its subject, as prohibited by Subject before document, e.g. "This section defines…", "X owns Y", or "This document details Z by specifying A, B, and C". This includes Overviews that inventory facts instead of orienting the reader, and topic sections without a lead sentence.
6. **Verbosity:** text that can be shortened or removed without losing a rule, definition, or explanation the reader needs, e.g. a paragraph that restates its own heading, or rationale padding inside a normative rule. Do not flag multi-angle worked examples of foundational or complex concepts; the project owner wants them kept. Do flag verbosity in ordinary rules and in examples of simple concepts.
7. **Text that belongs in the code:** statements that [the conventions of the Target's Specification kind do not admit](../../../docs/specs/governance/conventions/spec-conventions.md#what-belongs-in-a-specification). In a Design specification the test is whether a reader could recover the statement from the code or the game data. What they could recover goes, e.g. a formula, an exact condition, the order of steps, a value, a control of a screen, or an operation of the engine API. The documents and sections that [TODOs](../../../docs/specs/governance/process/todos.md#visual-language-quarantined-until-then) names as quarantined are left as they are.
8. **Missing terms, reasons, or meanings:** a concept of the game without a definition, a system whose reason no specification gives, or a property of the game data whose meaning no specification states. Silence on an exact rule is never a finding: the code decides it.

### Structural checks

These are semantic checks the linter deliberately cannot prove:

- reference truth: each linked first mention uses the term in the sense its owner defines, and a mention that only points elsewhere or illustrates a rule is marked as such rather than stated as a rule;
- a specification that details another preserves the contract of the one it builds on;
- each section, rule, and term sits in the specification that should own it, and a topic that has outgrown its specification is split;
- each Glossary group's name and description cover its terms;
- every example is introduced with "e.g." or sits under an explicit Examples label, and every illustrative enumeration has at most three items;
- an outline names every influence and its direction, agrees with the code, and worked examples agree with what they illustrate;
- an invariant meets all three conditions of [Invariants](../../../docs/specs/governance/conventions/design-spec-conventions.md#invariants), apart from the [Same-turn interactions](../../../docs/specs/design/mechanics/turn-advancement.md#same-turn-interactions), which the Game designer keeps as they are;
- whatever has a shape, an order, a place, or a size is [shown by a Visual](../../../docs/specs/governance/conventions/spec-conventions.md#showing-what-can-be-seen), unless its text has never had one, and each Visual of a Target is right and easy to read, which only a look at the pictures of `npm run docs:look -- <document>` can tell;
- every sentence a change adds is of one of the six kinds that belong in a Design specification, and a raised [word budget](../../../docs/specs/governance/conventions/spec-conventions.md#word-budgets) is matched by what the change adds.

## Severity

Assign each finding one severity:

| Severity | When |
| --- | --- |
| Blocking | A conflict, duplicate, forbidden term, missing term, or missing decision within the Targets or between a Target and any other document. |
| Minor | Meta documentation, verbosity, text that records no decision, and imprecise wording that does not change a rule's meaning. |

Every document may change, so for a conflict between two documents, say which side should change on the merits, never because of its current wording.

## Verifying findings

Before reporting, re-read the exact text at every location a finding cites, in both places for a conflict or duplicate, and discard any finding the text does not support. Prefer fewer, certain findings to many speculative ones. Label a finding "Uncertain" when it survives but depends on an interpretation.

## Report

Write the report in chat, in this order:

1. **Scope:** the mode, and for a Narrowed review the resolved list of Targets.
2. **Preflight:** passed, or what was fixed to make it pass.
3. **Verdict per Target:** Consistent, Minor issues only, or Has blocking issues. In a Sweep, list only Targets with findings, then a count of the rest.
4. **Findings,** grouped by severity, Blocking first. Each states the anti-pattern or check; the location, linked as the repository's `AGENTS.md` requires, and for a conflict or duplicate both locations; a short quotation; why it is a problem; and a concrete fix, e.g. replacement wording or the document that should own the rule.
5. **Not reviewed:** anything you could not read or check.

Introduce every example in the report with "e.g.".

## Fixing findings

A review changes no specification beyond the preflight fixes. Fix semantic findings only when the user asks. After fixing, run `npm run check:commit`, and before declaring the work complete run `npm run check`, as `AGENTS.md` requires. Follow `AGENTS.md` for committing.
