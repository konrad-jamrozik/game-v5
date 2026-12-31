# Specification Conventions

| Metadata | Value |
| --- | --- |
| Spec ID | CONV |
| Family | Conventions |
| Audience | Engine designer, Content designer, UI designer, AI designer, Implementer |
| Owns | How every specification is written, whatever its Specification kind: layout, metadata, ownership, wording, and unspecified content. |
| Related documents | [Spec index](../../README.md), [game design brief](../../../game-design-brief.md) |

# Overview

Specifications hold what the code cannot say about the game: what its words mean, why its systems exist, and what must stay true however the code is arranged. Where a specification states something, code and tests follow it; the exact rules, and everything else no specification states, are decided by the code. The [game design brief](../../../game-design-brief.md) explains intent and strategic tensions; the specifications turn those ideas into named concepts and outlined systems.

Every specification is written the same way, so a reader who knows one can find their way in any other: the same layout, one statement of every rule, exact wording, and visible marks for what is not settled. What a specification may contain differs by Specification kind, and further conventions add detail on one part of a specification or on one Specification kind.

# Glossary

## Specifications

What a specification is and how it is identified and classified.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Specification | A registered artifact that defines rules, contracts, game data, governance, or planned specification work. |  |
| Registered | Declared by its own metadata table, with a stable Spec ID, in a Markdown file under `docs/specs` that is not an overview of a Specification kind or a Family. |  |
| Specification kind | One of the three broad divisions of the specifications, Governance, Design, and Implementation, which differ in what their specifications govern. |  |
| Family | A subdivision of a Specification kind that is a specification's single ownership category, declared in metadata and mapped to its directory. |  |
| Design specification | A specification of the Design Specification kind, which describes the game itself. |  |
| Requirement | A normative statement with a stable identifier that defines implementable behavior or a constraint. |  |
| Visual | What a specification shows instead of telling it: a drawing, a chart, a coloured table, a try-out, or a picture of a screen of the game. |  |
| Set-aside task | One piece of work the Game designer has set aside for later, recorded in [TODOs](../process/todos.md) until it is done. Unlike a TODO, it need not be missing content of any one specification. | Work item; backlog item |

## Artifacts

What specifications describe and what is built and checked from them.

| Term           | Definition                                                                    | Prohibited synonyms |
| -------------- | ----------------------------------------------------------------------------- | ------------------- |
| Artifact       | An identified specification, requirement, implementation, test, or other item |                     |
| Implementation | An executable artifact intended to satisfy a specification or requirement     |                     |

## Participants

The kinds of participant in making, changing, or playing the game.

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Persona | A kind of participant in making, changing, or playing the game, defined by what the participant does with the game. The Personas are Game designer, Engine designer, Content designer, UI designer, AI designer, Implementer, and Player. | Audience; actor; user role. The Audience metadata row keeps its name, and ordinary uses of "role" remain valid. |
| Game designer | The Persona that does all the design of the game, encompassing what the Engine designer, Content designer, UI designer, and AI designer do. |  |
| Engine designer | The Persona that designs the engine and the rules of the game, decides which inputs to those rules game data supplies, and establishes these specification conventions. | Ruleset designer |
| Content designer | The Persona that authors game data within the structures the Engine designer exposes for content. |  |
| UI designer | The Persona that designs player-facing interfaces over the engine API. |  |
| AI designer | The Persona that designs an AI that plays the game. |  |
| Implementer | The Persona that implements specifications as code and tests. | Implementor |
| Player | The Persona that plays the game. |  |

# Specification kinds and Families

The specifications differ first in what they govern, and that difference decides what each may contain and who must obey it. Governance specifications govern how specifications are written and how work on them proceeds; Design specifications describe the game itself; Implementation specifications steer how an Implementation is built from the Design specifications. Each Specification kind is divided into Families, and each Family is a single ownership category. Neither is tied to authoring order.

Every registered specification declares exactly one of these Families in metadata, and its Specification kind follows from that Family. With the exception of the root index, its file must be a direct child of the directory the following table names for its Family, or of a subdirectory of that directory, one level deep, that groups specifications the Family's overview names together.

| Specification kind | Family | Directory | Ownership boundary | Builds on |
| --- | --- | --- | --- | --- |
| Governance | Conventions | `governance/conventions/` | How specifications are written, registered, and related | Nothing |
| Governance | Process | `governance/process/` | How the game is developed, and how work on the specifications is planned and tracked | Nothing |
| Design | Foundation | `design/foundation/` | Cross-cutting vocabulary, modeling, engine execution, numeric, undo and redo, and save contracts | Nothing |
| Design | Mechanics | `design/mechanics/` | Game concepts, the outline of each game system, the meaning of the game data it reads, and the invariants that hold across systems | Foundation |
| Design | Content | `design/content/` | Versioned game data, named parameters, catalogs, and starting configurations | Foundation, Mechanics |
| Design | Designer Tools | `design/designer-tools/` | What the tools work out, try out, and measure by which the Game designer judges the game, and how, whatever shows it | Foundation, Mechanics |
| Design | UI | `design/ui/` | Non-behavioural guidance on how user interfaces present the engine API to the Player and the tools to the Game designer | Foundation, Mechanics, Designer Tools |
| Design | Autopilot AIs | `design/autopilot-ais/` | The goals and priorities of each AI that plays the game for the player | Foundation, Mechanics |
| Implementation | Mandatory | `implementation/mandatory/` | Repository constraints that every Implementation must meet | Foundation, Mechanics, Content, Designer Tools, UI, Autopilot AIs |
| Implementation | Guidance | `implementation/guidance/` | Technical suggestions on matters the Design specifications leave open, e.g. architecture guidance | Foundation, Mechanics, Content, Designer Tools, UI, Autopilot AIs |
| Implementation | Recipes | `implementation/recipes/` | Suggested steps for carrying out one recurring implementation task, e.g. publishing an Implementation | Foundation, Mechanics, Content, Designer Tools, UI, Autopilot AIs, Mandatory |
| Implementation | Autopilot Studies | `implementation/autopilot-studies/` | What studies of an Implementation's Autopilot AIs found and suggest, e.g. why an Autopilot AI loses and which changes helped | Foundation, Mechanics, Content, Designer Tools, UI, Autopilot AIs, Mandatory |

The Builds on column states which Families a Family builds on. A specification depends only on specifications of its own Family, of the Families its Family builds on, and of the Families those build on in turn; every specification also follows Specification Conventions, as its Conventions metadata row shows. Foundation and Mechanics together form the game engine, which the other Design Families build on; every Implementation Family builds on all the Design Families, and Recipes and Autopilot Studies also build on Mandatory. The Conventions specifications rely on no Design or Implementation specification, because they govern them: they state their rules without the terms those specifications own and do not link them, and a writing rule about one such term belongs to the specification that owns it. [Family architecture](../../README.md#family-architecture) in the specification index shows a diagram generated from the links between the specifications, so it can be compared with this table.

The Game Specification Index has Family Conventions and remains at [`docs/specs/README.md`](../../README.md) as the navigation entry point. Family describes ownership; the Builds on column limits which Families a specification may depend on. Moving a specification between Families changes its declared ownership category and requires updating its metadata, path, and links together.

## A screen and what it shows

That a screen shows something is no reason to specify it in the UI Family. Whatever is seen on a screen has two sides, and each stands in its own specification:

| What is said | Where it stands |
| --- | --- |
| What something is, how it comes about, by which formula, and how far it can be trusted | In the Family that owns the subject, e.g. Mechanics for a rule of the game, and Designer Tools for what a tool works out. That holds even when one screen alone shows it. |
| Which question of the reader it answers on the screen, what stands beside it, and why | In UI. The specification of the screen links the other one, and repeats nothing of it. |

E.g., a sales forecast is worked out from the Orders of the last weeks. The way it is worked out belongs to Designer Tools. The specification of the screen says that the forecast is shown beside the stock, because both decide what is bought next.

To tell the two apart, think the screen away. Whatever would still be true, e.g. of a command that prints the same numbers, is no UI.

## What belongs in a specification

A statement belongs in a specification only when the conventions of its Specification kind admit it, and everything else is left out. [What a Design specification may state](design-spec-conventions.md#what-belongs-in-a-design-specification) and [what an Implementation specification may state](implementation-spec-conventions.md#what-belongs-in-an-implementation-specification) are decided by the conventions of each kind. A Governance specification states only how specifications are written, related, and registered, or how the work on them proceeds.

## Following the conventions

Some conventions hold for every specification and some only for one Specification kind, and every specification shows which ones it follows. Following Specification Conventions includes following every other Conventions specification, except [Design Specification Conventions](design-spec-conventions.md) and [Implementation Specification Conventions](implementation-spec-conventions.md), which apply only to their own Specification kind.

Every registered specification other than Specification Conventions and the Game Specification Index has a Conventions metadata row. The row links Specification Conventions; a Design specification's row also links Design Specification Conventions, and an Implementation specification's row also links Implementation Specification Conventions. The row links nothing else.

# Document lifecycle and ownership

A specification is written and read by different participants, keeps changing as the game is developed, and must keep one clear owner for everything it states throughout.

## Personas

A Persona describes what a participant does with the game, independently of whether a human or an LLM-based agent fills it; in this project, LLM-based agents fill the Implementer Persona. One participant may fill several Personas. A Persona grants no engine API authority. Most Personas write specifications within their area, following these conventions.

The last column of the Personas table names the [Families](#specification-kinds-and-families) each Persona mainly works with.

| Persona | Filled by | What the Persona does | Primary Families |
| --- | --- | --- | --- |
| Game designer | Human | Does all the design of the game, encompassing the Engine designer, Content designer, UI designer, and AI designer Personas, and decides how much of that work to delegate to LLMs. | All Families |
| Engine designer | Human | Designs the engine and the rules of the game, decides which inputs to those rules game data supplies and so become content, and establishes these specification conventions. | Conventions, Foundation, Mechanics |
| Content designer | Human or LLM | Authors game data, including the initial content and the articles of the in-game reference, within the structures the Engine designer exposes for content. | Foundation, Mechanics |
| UI designer | Human or LLM | Designs player-facing interfaces over the shared engine API. | UI, Foundation |
| AI designer | Human or LLM | Designs an AI that plays the game. | Autopilot AIs, Foundation |
| Implementer | LLM | Implements specifications as code and tests. | Foundation, Mechanics, UI, Autopilot AIs, Mandatory, Guidance, Recipes, Autopilot Studies |
| Player | Human or LLM | Plays the game. | None directly; plays through a user interface |

## Changing specifications

Every specification may change at any time, because the game is under active development. Its current wording, terms, API names, or the effort of changing it is never a reason to keep a design choice; justify proposals on their merits. Creating a document, generating tests, or successfully implementing it does not make it any less open to change.

A specification states the current contract only. Do not record who requested or approved a change, or when: add no approval or revision metadata rows, approval notices, or prose describing a change's request or approval history. Git history records changes. Do not describe a document's maturity, e.g. that it is a draft or awaiting review, in metadata, body paragraphs, notices, or TODOs; what it has not settled yet is recorded as [a TODO or an exclusion](#kinds-of-unspecified-content).

The TODOs section contains only TODO items. Do not list already stated rules merely to request review. Omit the section when it would have no item.

Each specification has a stable Spec ID, Family, title, Audience, Owns summary, and Conventions row. The Audience metadata row lists the [Personas](#personas) who mainly read or act on the document, separated by commas, in the order of the Personas table; at least one Persona is required. The [Overview describes the subject of the specification](overview-conventions.md#specification-overview); do not add a Scope row to metadata. The Owns metadata row is a one-sentence summary of what the specification owns; the generated catalog lists it for navigation.

## One owner per rule

A definition, an outline, an invariant, or the meaning of a property is stated once, in the specification that owns its subject. Nothing states it a second time: not another specification, not another section of the same specification, not a summary of what a section said, and not a copy that agrees with it. A copy that agrees today disagrees after the next change to one of the two.

What follows from a rule is not written down either. A specification that relies on a rule uses the rule's term, or links the words that rely on it, and leaves the consequence to the reader.

When a rule uses something another specification decides, link that section where the rule uses it. The link is the whole pointer, and any words of the sentence may carry it; the title of the section need not appear. Do not write a sentence or clause whose only content is that another specification owns something. The one exception is a place where a reader would conclude that a rule is missing from all specifications; there, one clause with a link is enough. E.g., write "the Order is cancelled when its payment fails" with "payment fails" linked to the section that decides it, not "Payments owns when a payment fails". A table column that names the owner of each row is data a reader looks up, not narration, and remains valid.

## Leading to the source

A reader who is told that something was worked out, counted, or decided wants to see how, and must never have to guess where to look. So wherever a specification says where a number, a result, or a choice comes from, the same sentence or table cell links the exact place that shows it:

| What is said | Where the link leads |
| --- | --- |
| Something is worked out, e.g. by a formula | To that very formula, or to the section that writes it out. Where several are needed, each has its link. |
| Something is worked out by a formula that stands elsewhere, but this document obtains what goes into it in a way of its own, e.g. as an average | To the place in this document that says how, and only from there to the formula. A link straight to the formula would leave out the half that is particular here. |
| Something was counted, measured, or learned | To what was counted, with its name and its day. The text beside it says from which numbers the result comes, e.g. "232 ÷ 262 = 88.5%", and which command shows them again. |
| Something was estimated, assumed, or adjusted by hand | To the list that holds the value, who assumed it, and why |
| A rule, a method, or an order of steps decides something | To the section that states it |
| Only the code holds how something is decided | To the file of the code |
| A kind of document is described of which some exist, e.g. a log or a report | To the list of all that exist, already in the Overview and in the Glossary. A list that would grow out of date is generated. |
| A document serves as an example, e.g. the log of one day | To that very document, and never only the name of its file |

Where no place shows it yet, that place is written first. A sentence that only says that there is a formula tells nothing, even when it is true.

A row of a table with a column "Formula" has an address of its own on the pages: that of its section, two hyphens, and the words of its first cell, e.g. `#refunds--part-that-is-paid-back`. So a link leads to one formula and not only to the table, and shows that formula as its tooltip.

# Predictable layout and allowed variation

Readers find their way through many specifications by knowing where everything sits. A specification has three parts, in this order:

1. Framing sections:
   1. `# Overview`, describing the subject of the specification
   2. `# Glossary`
2. Topic sections: one or more H1 sections, each named after a subject the specification owns; e.g., `# Order cancellation`. Topic sections state the specification's definitions, rules, requirements, and constraints, grouped by subject. Order them so that a topic follows the topics it builds on.
3. Closing section: `# TODOs`, containing every [TODO](#kinds-of-unspecified-content) of the specification

Overview is required. Every other section is present only when it applies to the document. Appendices follow the closing section.

No section collects boundary cases or failures. A boundary that was decided is stated in the topic section of the rule it bounds, and a boundary that was not decided is not stated.

Use a metadata table immediately below the document-title H1. All sections are unnumbered H1 headings. Subsections may nest from H2 through H6 when the hierarchy requires it, without skipping a heading level.

Name a topic section after its subject, never after its role in the document. Generic topic headings, e.g. "Concepts and contract", "Requirements", "Details", or "Specification", are prohibited. State a requirement in the topic it constrains rather than in a separate collection. Whether a section applies, and whether examples explain the contracts adequately, are semantic review concerns; the linter checks the order and content of the framing sections and the closing section, not applicability.

## One subject per specification

A specification has one subject, which its Overview can state in one sentence without joining unrelated nouns. When the Owns row or Overview needs a list of subjects that change for different reasons, e.g. "Order placement, product catalog structure, and customer accounts", split the specification so that each part has one subject.

## Subject before document

Write about the subject, not about the document. Do not announce what a section will say, summarize what it said, explain why a rule is placed where it is, except in the [statement of the subject's place](overview-conventions.md#specification-overview) in the Overview, or describe how the document treats game data values, examples, or other documents.

### Orientation before detail

Every topic section, and every subsection that states rules, opens with a lead: one to three sentences saying what the subject of the section is for or which problem its rules solve, before any list, table, Visual, subsection, or rule. E.g., a section on refunds opens "A refund returns money the store should not keep, e.g. for goods that never arrived," and then lists the rules; it does not open with "Refunds follow these rules:".

## Showing what can be seen

A drawing shows at a glance what a paragraph leaves the reader to work out. Whatever has a shape, an order, a place, or a size is therefore [shown by a Visual](visual-conventions.md#kinds-of-visuals), and the words say only what the Visual cannot.

What the Game designer has been shown as a Visual, e.g. on a page with a plan, goes into the specification as a Visual of the same quality or better, with the content of today. It is never turned into a plain table, a Mermaid chart, or a paragraph.

Text that has never had a Visual may stay without one until it is next rewritten.

## Handling sections that do not apply

Omit a section that does not apply. Do not keep its heading with a placeholder, e.g. "Not applicable", "N/A", or "None."; a present section is never empty.

A missing decision is not "not applicable": record the missing content as a [TODO](#kinds-of-unspecified-content) in the TODOs section, naming the section to be written. E.g., a specification can have no public function signatures while still defining inputs, outputs, and state changes.

# Requirement wording

A requirement is read by an LLM that takes every word literally, so its wording leaves no doubt about what is obligatory. Use plain English by default. **Must** and **must not** express requirements; **may** expresses a permitted alternative. Avoid "usually", "approximately", "appropriate", and "should" in implementation-critical rules unless their measurable meaning is defined. Rationale and suggestions belong in clearly labeled informative text.

Name each coherent requirement or contract with a descriptive section title, without a numbered requirement label or Spec ID prefix. E.g., a specification of a store uses the heading **Order total consistency**. Section titles replace numbered labels throughout specifications, examples, TODOs, and other authored documents. Document-level Spec IDs remain registry and metadata identifiers; they are not requirement-reference labels.

A section may combine complete obligations with explanation and clearly identified examples in a flowing narrative. State general constraints explicitly; example-specific choices must not silently become universal rules. Requirements belong in the topic sections they constrain. Follow the normal heading hierarchy and give sections distinct, descriptive titles within their document so references are unambiguous.

Reference a requirement or other specification section with a Markdown hyperlink to that section's heading anchor, placed on the words of the sentence that use it. E.g., write `the Order is cancelled when its [payment fails](payments.md#failed-payments)`. Do not add a clause that only names the section, e.g. "under Failed payments": the link already says where the rule is. Link each relevant section individually rather than using numbered labels, ranges, or a document-only link when a specific contract is meant. When a section is renamed or moves, update every anchor that points to it. When removing a section, remove or revise its references; Git history retains the historical record.

Content not yet written stays as descriptive TODOs in the TODOs section until concrete requirements can be written; do not reserve numbered labels for them.

Use relative Markdown links between specifications.

## Marking examples

Introduce every example with "e.g." so a reader never has to infer whether a statement is general or illustrative. This applies to whole example sentences, clauses, inline enumerations, bullet lists, and illustrative tables. Write "E.g., Orders can be redesigned without touching Store Model.", not a bare "Orders can be redesigned without touching Store Model." following a general statement. Do not use "for example" or "for instance" as the marker. "Such as", "including", and "illustrates" alone do not mark an example. A section, table, or list explicitly titled or labeled "Examples" or "Worked example" is already marked, and its items need no further "e.g.". This rule applies to every authored document in the repository, not only specifications.

## Illustrative and exhaustive enumerations

Every enumeration that is not whole must be [marked as an example](#marking-examples), with "e.g." or an "Examples" label. This applies to inline enumerations, bullet lists, and illustrative tables. Each illustrative list must contain at most three examples. Do not split one list into smaller lists merely to evade this limit. Use the fewest representative examples needed and link to the authoritative enumeration when readers need the full set.

An enumeration that is not so marked is whole, and nothing says that it is: do not write a sentence such as "this table is exhaustive" or "the following rules are complete". Maintain a whole enumeration in its one owner; elsewhere, link that owner rather than copying the list. Do not shorten a whole contract or procedure to fit the three-example limit, or relabel normative obligations as examples.

# Validation and unspecified content

Part of a specification's quality can be checked by a machine and the rest only by a reviewer, and whatever it has not settled yet must be visible rather than hidden.

## Word budgets

A rule against repeating needs judgement to apply, so a count backs it: a specification cannot grow unnoticed.

Every document under `docs/specs` has a word budget, recorded in `docs/specs/word-budgets.json`, and the linter rejects a document that exceeds its budget. A budget is the size of the document when the budget was last set, plus one tenth, so a correction fits and a new section does not. The [words of a Visual](visual-conventions.md#words-of-a-visual) count toward no budget, because they only repeat what it shows. Words are added to a specification only to state what [its Specification kind admits](#what-belongs-in-a-specification). When they do not fit, raise the budget in the same change with `npm run specs:budget -- raise <path>`, so that the growth is one visible line of that change. A new document receives its budget with `npm run specs:budget -- cut <path>`.

A document that the budgets file lists as awaiting its cut was written before the rules against repetition. The linter does not apply those rules to it, and its budget allows almost no growth. Once it is rewritten to follow them, `npm run specs:budget -- cut <path>` removes it from the list.

## Deterministic validation

Run `npm run lint:specs` to validate the complete registered specification corpus. The repository-owned, read-only linter parses Markdown structurally and reports stable diagnostics for:

- Metadata completeness, [Family directories](#specification-kinds-and-families), and the [Conventions row](#following-the-conventions).
- The required layout, including a [lead that opens each topic section](#orientation-before-detail) and the [TODO rules](#kinds-of-unspecified-content).
- Local links and anchors, and numbered requirement labels.
- [Linked first mentions of terms and cycles among the specifications](artifact-relationships.md#deterministic-validation), and links from a Conventions specification to a Design or Implementation specification.
- The presence, structure, and coverage of the [overviews of each Specification kind and Family](overview-conventions.md#family-overviews).
- Objectively prohibited terminology and the shape of the [Prohibited synonyms column](glossary-conventions.md#prohibited-synonyms-column).
- The length limit of the [Overview](overview-conventions.md#specification-overview), the phrases that describe the document in [any section](#subject-before-document), and a [Glossary that opens with anything but its terms](glossary-conventions.md#glossary-groups).
- [Word budgets](#word-budgets).
- A formula or an operation of the engine API in a Design specification, which [belong in the code](design-spec-conventions.md#what-belongs-in-a-design-specification). The word budgets file lists the documents exempt from this check, e.g. one for which the Game designer asked that a formula be specified.
- A paragraph or a table cell that names a formula and [leads to none](#leading-to-the-source), outside the Governance specifications and the reports of what was measured on one day.
- A file name in code formatting that [names a document](#leading-to-the-source) and does not lead to it.
- Repetition: the removed closing section for boundary cases, a phrase that claims a list is whole or that nothing happens, a clause that only names a section, and a sentence of twelve words or more that another place already holds.

It performs no network access and offers no automatic fixes.

A successful deterministic lint means only that every machine-checkable convention passed. It does not establish conceptual synonymy, formula correctness, the agreement of examples with rules, or gameplay correctness, and it finds a repeated rule only when the wording is repeated too. A review checks every rule of the [conventions that a specification follows](#following-the-conventions), including those the linter cannot check.

## Kinds of unspecified content

A specification marks something as unspecified in one of two ways. Silence is not one of them: what no specification states is not waiting to be specified, it is decided by the code, and nothing marks it.

| Kind | Meaning | Where it is written | How it is marked |
| --- | --- | --- | --- |
| TODO | It will be specified, but is not yet. | Only in the closing `# TODOs` section, one list item per TODO. Each item links the section it affects, when that section exists. | `TODO:` when the game cannot be built without the decision it asks for; `TODO (decide):` when the game can be built, but the Game designer has something to decide; `TODO (later):` when the specification is complete without it and the feature is to be added later. |
| Out of scope | It is not part of the game, and there is no plan to specify it. | Nowhere, unless a reader would expect the rule; then [one sentence in the topic section](design-spec-conventions.md#scope-exclusions). | The words "out of scope". |

No TODO text appears outside the TODOs section. A specification may omit a section whose content is not written yet, and the TODO item names the section to be written. A `TODO:` item marks content without which the section it affects cannot be implemented. The two others do not: without them, the specification is a complete contract for the game as it is now. A `TODO (decide):` item says what is to be decided, what follows from each answer, and what the agent recommends.

A TODO states what is missing and what a complete answer must include. E.g., prefer:

> TODO: Define the discount applied to a repeat Order, including its conditioning on earlier cancelled Orders, its upper limit, rounding, and a numerical example.

Avoid vague placeholders; e.g., "TODO: implement discounts." Documentation TODOs request decisions or contract content, not implementation. A `TODO (later):` item names the feature in one line, e.g. "TODO (later): Gift wrapping."

Do not invent a default to close a TODO unless it is explicitly labeled as a proposal.

## One list of everything open

The Game designer finds everything that is still to be done or decided in one place, which is [TODOs](../process/todos.md). Whatever is open is written once, where it belongs, and that list leads to it:

| What is open | Where it is written | How it gets into the list |
| --- | --- | --- |
| Something that a specification does not say yet, or a decision about it | A TODO in the TODOs section of that specification | By itself |
| Work that was set aside | A [Set-aside task](#set-aside-tasks) | By itself |
| A decision that the Game designer was asked for anywhere else, e.g. under "Decisions for you to make" on an Artifact, in a study, or at the end of a T3 thread | There, as long as it is not answered | Whoever asks adds a Set-aside task that leads to the question, or names it in the task to which it belongs |
| Work that is left in the code of an Implementation | A TODO or a Set-aside task, and never a comment in the code alone | By itself |

A question is added before the work that raised it ends, and it goes as soon as it is answered. So nothing waits for the Game designer without their finding it there.

`npm run docs:generate` writes the list between two markers in TODOs, and nobody edits it. What waits for the Game designer stands first, then what waits for something else, and then what is planned for later.

## Set-aside tasks

Work often surfaces in a T3 thread that is about something else, e.g. a question the Game designer wants to think over, or a step that has to wait a few days. Such work is recorded as a Set-aside task in [TODOs](../process/todos.md), completely enough that an agent or the Game designer can pick it up later without the thread's context.

A Set-aside task is added when the Game designer sets work aside, and removed in the change that does it, or when the Game designer drops it; Git history is the record. A task is never marked done.

- **Heading:** each Set-aside task is a topic section of TODOs of its own, whose heading names the work as an instruction, e.g. "Review the bench".
- **Opening bullets:** the section opens with four bullets, in this order: `Added:` followed by when the task was added, as `YYYY-MM-DD hh:mm PST`, in Pacific time on a 24-hour clock, e.g. `Added: 2026-11-24 22:19 PST`; `T3 thread:` followed by the name of the thread where the work was set aside; `T3 thread ID:` followed by its ID in backticks; and `Waits for:` followed by `the Game designer, who` and what they have to do, by `the task` and its heading in quotation marks, or by `nothing`.
- **Body:** after the four bullets, the section says what to do and what a finished task looks like, completely enough to act on without reading the thread, e.g. which questions are open and which recommendations are not yet applied.

The linter checks the four bullets. A Set-aside task needs no links to the terms it mentions, and its words count toward no word budget, because tasks come and go.
