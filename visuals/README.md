# Drawings of the specifications

Every drawing that a specification shows is made here. [Visual Conventions](../docs/specs/governance/conventions/visual-conventions.md) says which kind answers which question, what the colours mean, and what the words of a Visual have to say. This guide says how to make one.

## Making a drawing

1. **Sketch it first.** Write down the one question that it answers, and choose the kind. When the Game designer has seen it already, e.g. in an Artifact, begin from that picture and take the content from the specification of today.
2. **Write the file** `visuals/<document>/<drawing>.ts`, in which `<document>` is the name of the Markdown file without `.md`. Its default export returns the drawing. The names say what the drawing shows, e.g. `balance-pass/balance-pass-loop.ts`.
3. **Show it in the document,** in a paragraph of its own, as an image with an alternative text and a caption:

   ```markdown
   ![Two steps, one below the other. 1. Place the Order. 2. Pay for it.](../../../images/visuals/orders/two-steps.svg 'How an Order begins. A thick orange frame means that the customer decides.')
   ```

4. **Run `npm run docs:generate`,** which writes the image or says what is wrong, e.g. that a text does not fit into its box.
5. **Look at it** with `npm run docs:look -- <document>`, and once more with `--width 390`. The checks find a text that touches a line. They do not find a drawing that is ugly, crowded, or wrong.

## What a file looks like

```ts
import { Canvas, type Drawing } from '../kit/canvas.ts'
import { bottom, step, top } from '../kit/flow.ts'

export default function twoSteps(): Drawing {
  const canvas = new Canvas(520, 260)
  const place = step(canvas, { x: 20, y: 20, w: 480, h: 88, by: 'designer', title: '1. Place the Order', text: ['…'] })
  const pay = step(canvas, { x: 20, y: 150, w: 480, h: 88, by: 'agent', title: '2. Pay for it', text: ['…'] })
  canvas.arrow([bottom(place), top(pay)])
  return canvas.finish()
}
```

A drawing about 1,040 pixels wide fills a Specification page on a monitor. A narrower one keeps its size and stands in the middle.

## The kit

| File | What it holds |
| --- | --- |
| `kit/look.ts` | Every colour, text style, and shape style. A drawing names them, and a new one is added there and nowhere else. |
| `kit/canvas.ts` | `Canvas`, which draws texts, boxes, lines, arrows, dots, question marks, and any other shape, and finds what touches what. `wrap` splits a text into lines. |
| `kit/flow.ts` | Steps, lanes, and ends of a flow, the points at which a line leaves a box, and the legend that says who decides. |
| `kit/strip.ts` | Marks, boxes, and arrows on a line of time, with their legend. |
| `kit/chart.ts` | Scales, axes, curves, bars, dots, pairs of values, readouts, and the legend of a chart. |
| `kit/input.ts` | What a drawing is made from: `numbersOf` for the table of numbers below it, and `recordOf`, `nameOf`, and `textsIn` for the game data. |
| `kit/widths.ts` | How wide each letter is, because the drawings are made without a browser. |

A file whose name begins with `_` holds what several drawings share, mostly those of its folder.

## What to keep in mind

- **Every text is a statement.** The document must say it too, word for word, in the alternative text, the caption, or the section around the drawing. Mark as `silent` only what repeats a number of the table, a name or a value of the game data, a scale, or a legend.
- **Numbers of a chart come from its table.** Write the table below the image and its Detailed legend, with `<!-- visual: numbers -->` above it, and read it with `numbersOf`. A drawing can have several of them.
- **Every chart has a Detailed legend.** Write it as a table between the image and its numbers, with `<!-- visual: legend -->` above it, as [Visual Conventions](../docs/specs/governance/conventions/visual-conventions.md#detailed-legend) says. Each axis needs a title, which the legend repeats word for word.
- **Every chart about the game has a Result basis.** It is a table with `<!-- visual: basis -->` above it, between the image and the Detailed legend, as [Result Basis](../docs/specs/implementation/mandatory/result-basis.md#what-every-result-says) says.
- **Values of the game come from the game data.** Read them with `recordOf`, and let the drawing fail with a clear message when the record that it shows is gone.
- **A name that is defined elsewhere has a question mark.** Make the first cell of its row in the table of numbers a link to the definition. `numbersOf` gives that link among the `links`, and `question` of the canvas draws the mark. On a page it is a link, and its tooltip is the first paragraph below the heading to which it leads.
- **A tooltip only repeats.** Give a mark a `tip` where the exact value helps, and never hide something in it that stands nowhere else.
- **GitHub shows the image with other fonts.** The letters are then squeezed to the same width, so nothing moves.
