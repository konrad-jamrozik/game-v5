# Visual Conventions

| Metadata | Value |
| --- | --- |
| Spec ID | VCONV |
| Family | Conventions |
| Audience | Engine designer, Content designer, UI designer, AI designer, Implementer |
| Owns | Which Visual answers which question, the look that all Visuals share, what their words say, and what they are made from. |
| Conventions | [Specification Conventions](spec-conventions.md) |

# Overview

A specification has two kinds of readers. The Game designer sees at a glance in a drawing what they would have to work out from a page of prose, while an LLM reads the words and never the picture. A [Visual](spec-conventions.md#specifications) serves both, because it shows something and has words beside it that say the same.

A game that keeps changing needs many Visuals that stay right, and two things make that possible. All of them share one look, so whoever has learned to read one can read the next. And code draws each of them from a single source and takes the values from the game, so a Visual changes as easily as a sentence.

Visual Conventions builds on Specification Conventions: Specification Conventions says what has to be shown, and Visual Conventions says how. The two are separate because the look changes with the taste of the Game designer and with the tools, and the rules about words do not.

# Glossary

| Term | Definition |
| --- | --- |
| Detailed legend | The table below a chart that says of each line, colour, and axis [what it shows and where its values come from](#detailed-legend). |
| Specification page | The HTML page that is built from one document of the repository and shows it with its [Visuals](spec-conventions.md#specifications), for a person to read. |

# Kinds of Visuals

A Visual answers a question of the reader, and the question decides its kind.

![Ten small sketches, each beside the name of a kind and the question that it answers. Flow: Who does what, in which order, and which ways lead back? Matrix: What holds in which case? Time strip: What comes when, and how long does it take? Chart: How much is it, and how does it change? Ladder: Which levels does a scale have, and what is each called? Comparison: How do two things beside each other differ? Dependencies: What depends on what? Try-out: What happens when I move something myself? Scene: Who stands where, seen from above or from the side? Picture of a screen: How does the game itself look?](../../../images/visuals/visual-conventions/kinds.svg 'Ten kinds of Visual, each for one question. The sketches show the form alone.')

Each Visual answers one main question. A second one is answered along with it only where a few words in the drawing are enough, e.g. how long each step of a flow takes.

- **Chart:** it has one scale for each direction, never two, and every series is named at its line or in a legend.
- **Try-out:** it opens with a worked example, so that it says something before anybody touches it. Only those parts move whose movement teaches something.
- **Table:** a table in which the reader looks up one cell at a time stays a table and is no Visual. It becomes a matrix when the pattern of its cells says something too.

# One look

All Visuals look as if one hand had drawn them for this game. They share its dark ground, its typefaces, and its orange.

The colours, the sizes, and the kinds of lines stand once, in `visuals/kit/look.ts`. A drawing names them and never brings one of its own.

## Colours

A colour helps only a reader who knows what it means, so it has one meaning wherever it comes back in Visuals of the same kind.

![Five codes. A frame says who decides in a flow: a thick orange one means the Game designer, a dashed orange one means both together, i.e. the Game designer and an LLM, and a thin grey one means an LLM alone. A line says where it leads in a flow: a white one to the next step, while a blue one is a way back and a dashed grey one is only information. The ground of a cell says how strongly it holds in a matrix: gold is fully, dark gold is in part, and grey is not at all. A sign says how good it is in a table of results: a green circle is good, a yellow diamond means take care, and a red square is bad. The colour of a line says which series it is in a chart: blue is the first series, orange is the second series, and grey is the third series.](../../../images/visuals/visual-conventions/colour-codes.svg 'What a frame, a line, and a colour mean.')

One Visual uses the colours of one kind only, because e.g. the same orange stands for the Game designer in a flow and for the second series in a chart. What has a colour of its own in the game keeps it in every Visual.

No colour speaks alone. A word, a number, or a shape beside it says the same, so nobody has to tell two colours apart to understand a Visual.

## Sizes

A Visual is read on a large monitor and on a phone. No text in it is smaller than 13 pixels on either of them. A drawing that is too wide for the window scrolls in a frame of its own, and the page around it stays still.

# Words of a Visual

Whoever has only the words must learn from them what the picture shows, because an LLM that follows a [specification](spec-conventions.md#specifications) reads its Markdown file.

- **Caption:** its first sentence is the headline and says what there is to see. The rest says how to read it, e.g. what a thick line means.
- **Alternative text:** it says in sentences all that the drawing says: each label word for word, what stands where, and where each line leads.
- **Terms:** a label names a concept by its whole term, because a Specification page [links every term](artifact-relationships.md#on-a-specification-page) to its definition, also inside a drawing.
- **Numbers:** a chart is drawn from a table that stands directly below it, so that the two cannot differ. A Specification page keeps this table closed until the reader opens it.

## Detailed legend

A reader who comes back to a chart after a month no longer knows how it was made, and may trust a guess as if it had been measured. So every chart has a Detailed legend directly below it, before its numbers. Wherever a page shows it, also on an [Artifact](spec-conventions.md#artifacts), it can be opened and closed, and it is closed at first. It has one row for each line, area, kind of dot, and axis, with three columns:

- **What is drawn:** the colour and the form, with the name that the chart gives it.
- **What it shows:** the quantity in plain words, and how many values became one, e.g. the median of 200 runs.
- **Where it comes from:** whether it was measured, computed by a formula, estimated, assumed, or decided, and from how much of which run, with [a link to what shows it](spec-conventions.md#leading-to-the-source), e.g. to the formula. Where a run leaves something out or takes a shortcut, the row says so, e.g. that dice decided what is otherwise played.

Whoever does not know what a computed value means cannot read its chart. So its row says in plain words what it is computed from, at which moment, and who acts on it. Where the chart lays it beside what truly happened, a row says why the two differ. A word like "promised" or "expected" alone says none of that.

Its table is as wide as the chart or wider, and never stands in a narrow column beside something else, because a cell with two words in each line is hard to read. The same holds for every other table below a chart.

A last row says how far to trust the chart where a reader could be misled, e.g. because only a few runs last until its right end.

Some names in a chart stand for more than words can say in it, e.g. the name of a measure that is defined elsewhere. Such a name has a question mark in a circle right after it. It is a link to that definition, and pointing at it tells how the definition begins. So the reader finds it where the question comes up, and need not search a document for it.

Every axis also has its name in the chart itself, with its unit, and the Detailed legend repeats that name word for word. The same holds for a chart on an [Artifact](spec-conventions.md#artifacts). A chart with invented numbers needs no Detailed legend, and its caption says that they are invented.

## What does not exist yet

What a Visual shows although it does not exist yet stands on grey ground after the word "Planned", and loses both in the change that builds it.

# Coloured tables

A table that is to be seen as a whole stays a Markdown table, and only a Specification page colours it. An HTML comment directly above the table says how:

| Comment | What a Specification page makes of the table |
| --- | --- |
| `visual: matrix strong="Yes*" quiet="No"` | Each cell gets the colour of how strongly it holds. A text that is neither strong nor quiet holds in part. |
| `visual: verdicts good="Met" care="Close" bad="Missed"` | Each cell with one of these results gets its colour and its sign. |
| `visual: cards old="Today" new="Suggested"` | Each row becomes a card. Its first two cells are the heading, and the old stands beside the new. |
| `visual: gallery` | Each row becomes a card with a drawing of another document, which leads to that drawing. It is an example of how something looks, so it may be smaller than the drawing itself. |
| `visual: basis` | The table says in fixed columns how each part of the chart above it came about. It stands before the Detailed legend. |
| `visual: legend` | The table is the Detailed legend of the chart above it. |
| `visual: numbers` | The table holds the numbers of the chart above it. |

A `*` at the beginning or at the end of a text stands for anything, and a `|` separates several texts. E.g., what a customer may still do with an Order:

<!-- visual: matrix strong="Yes*" quiet="No" -->

| What the customer wants | Placed            | Paid               | Shipped        | Delivered      |
| ----------------------- | ----------------- | ------------------ | -------------- | -------------- |
| Change the address      | Yes               | Yes                | Only for a fee | No             |
| Cancel the Order        | Yes, free of cost | Yes, with a refund | No             | No             |
| Send the goods back     | No                | No                 | No             | Within 30 days |

# Making a Visual

No part of a Visual is drawn or typed twice, so that keeping it up to date takes no more work than it does for the text.

![Three sources stand on the left. Words and tables: a Markdown file per document. Drawings: a file of code for each. Values of the game: the game data itself. The drawings and the values lead to the step Draw, in which one command writes all images. The images and the Markdown files lead to the step Build, in which one command builds all pages. From there a line leads to the Specification page, which is what the Game designer reads, on any device. Another line leads from the words and tables straight to LLMs and checks, which read the Markdown file.](../../../images/visuals/visual-conventions/from-file-to-page.svg 'How a Specification page is made. The words and the tables are written once, and both kinds of readers get them.')

- **Drawings:** each has a file of its own, `visuals/<document>/<drawing>.ts`, written as `visuals/README.md` says. `npm run docs:generate` writes its image, which nobody edits.
- **Values:** a drawing that shows a value of the game reads it from the game data. Nobody types such a value into a drawing or into the words beside it.
- **Changes:** whoever changes what a specification says changes its Visuals in the same change.
- **Specification pages:** `npm run docs:pages` builds them, and each push to `main` publishes them at <https://konrad-jamrozik.github.io/game-v5/>. The [Game designer](spec-conventions.md#participants) reads them there, while links between documents lead from Markdown file to Markdown file. The search in the navigation of each page finds every document by its title and its Spec ID, and every heading at any depth.

# Deterministic validation

`npm run docs:check` rejects an image that is not what its file draws, a drawing that no document shows or that two show, a text that leaves its box or touches something else, a label that the words beside the drawing leave out, a comment that does not fit its table, a chart without a Detailed legend or with an axis whose name the words leave out, and a chart written in Mermaid.

# TODOs

- TODO (later): Try-outs, whose source and check are missing in [Making a Visual](#making-a-visual).
- TODO (later): Results of formulas that a drawing takes from the code of the [Implementation](spec-conventions.md#artifacts), in [Making a Visual](#making-a-visual).
