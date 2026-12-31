import { describe, expect, test } from 'vitest'

import {
  markNames,
  markProblems,
  numbersOfTable,
  tablesOfDrawing,
  parseVisualMark,
  type VisualMark,
} from '../scripts/spec-docs/visual-marks.ts'
import { renderVisuals, visualsOf, type VisualSources } from '../scripts/spec-docs/visuals.ts'
import { isTable, parseDocument } from '../scripts/spec-linter/markdown.ts'
import type { SpecificationCorpus } from '../scripts/spec-linter/types.ts'
import { Canvas, measure, wrap, type Drawing } from '../visuals/kit/canvas.ts'
import {
  column,
  nameOf,
  numberIn,
  numbersOf,
  recordOf,
  textsIn,
  type Draw,
  type GameRecord,
} from '../visuals/kit/input.ts'
import { allStyleNames, SMALLEST_TEXT, styleSheet, TEXT_LOOKS } from '../visuals/kit/look.ts'

/** A drawing of 400 by 200 pixels that holds what `fill` puts on it. */
function drawingOf(fill: (canvas: Canvas) => void): Drawing {
  const canvas = new Canvas(400, 200)
  fill(canvas)
  return canvas.finish()
}

function problemsOf(fill: (canvas: Canvas) => void): readonly string[] {
  return drawingOf(fill).problems
}

describe('the layout of a drawing', () => {
  const box = { x: 100, y: 50, w: 200, h: 80 }

  test('accepts a text that fits into its box, and a line that ends at the box', () => {
    expect(
      problemsOf((canvas) => {
        canvas.box(box, 'box')
        canvas.text(200, 95, 'A Parcel', 'body', { anchor: 'middle' })
        canvas.arrow(
          [
            { x: 20, y: 90 },
            { x: 100, y: 90 },
          ],
          'go',
        )
      }),
    ).toEqual([])
  })

  test('finds a text that is wider than its box', () => {
    const problems = problemsOf((canvas) => {
      canvas.box(box, 'box')
      canvas.text(120, 95, 'A Parcel that is far too heavy', 'body')
    })
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('"A Parcel that is far too heavy" does not fit into or beside the box at 100, 50')
  })

  test('finds texts that touch each other, and a text that leaves the drawing', () => {
    expect(
      problemsOf((canvas) => {
        canvas.text(20, 50, 'First', 'body')
        canvas.text(30, 55, 'Second', 'body')
        canvas.text(380, 150, 'Third', 'body')
      }),
    ).toEqual(['"First" touches "Second".', '"Third" leaves the drawing.'])
  })

  test('finds a line through a text and through a box, but not through a box that holds other boxes', () => {
    const through = [
      { x: 20, y: 90 },
      { x: 380, y: 90 },
    ]
    expect(
      problemsOf((canvas) => {
        canvas.line(through, 'go')
        canvas.text(20, 95, 'Struck', 'body')
      }),
    ).toEqual(['"Struck" touches a line.'])
    expect(
      problemsOf((canvas) => {
        canvas.line(through, 'go')
        canvas.box(box, 'box')
      }),
    ).toEqual(['The line from 20, 90 to 380, 90 runs through the box at 100, 50.'])
    expect(
      problemsOf((canvas) => {
        canvas.line(through, 'go')
        canvas.box(box, 'outline', { open: true })
      }),
    ).toEqual([])
  })

  test('finds a box and a line that leave the drawing', () => {
    expect(
      problemsOf((canvas) => {
        canvas.box({ x: 350, y: 10, w: 60, h: 20 }, 'box')
        canvas.line(
          [
            { x: 10, y: 150 },
            { x: 10, y: 210 },
          ],
          'go',
        )
      }),
    ).toEqual(['The line at 10, 210 leaves the drawing.', 'The box at 350, 10 leaves the drawing.'])
  })

  test('says each text once, all its lines together, and leaves out what is silent', () => {
    const { statements, smallestText } = drawingOf((canvas) => {
      canvas.text(20, 40, ['A Parcel', 'travels'], 'body')
      canvas.text(20, 120, '40 kg', 'tick', { silent: true })
    })
    expect(statements).toEqual(['A Parcel travels'])
    expect(smallestText).toBe(TEXT_LOOKS.tick.size)
  })

  test('keeps every text out of a question mark', () => {
    const withMarkAt = (x: number): readonly string[] =>
      problemsOf((canvas) => {
        canvas.text(20, 40, 'Late', 'body')
        canvas.question({ x, y: 34 }, 'Late', 'parcels.md#late')
      })
    expect(withMarkAt(80)).toEqual([])
    expect(withMarkAt(50)).toHaveLength(1)
  })

  test('breaks a text into lines that fit, and refuses a character that its fonts lack', () => {
    const lines = wrap('A Parcel that travels far costs more', 'body', 140)
    expect(lines.join(' ')).toBe('A Parcel that travels far costs more')
    expect(lines.length).toBeGreaterThan(1)
    for (const line of lines) expect(measure(line, 'body')).toBeLessThanOrEqual(140)
    expect(() => measure('重', 'body')).toThrow('have no "重"')
  })
})

describe('the look', () => {
  test('has no text smaller than the smallest one, and a style for every name that a drawing can use', () => {
    for (const look of Object.values(TEXT_LOOKS)) expect(look.size).toBeGreaterThanOrEqual(SMALLEST_TEXT)
    const sheet = styleSheet(allStyleNames())
    for (const name of allStyleNames()) expect(sheet).toContain(`.v-${name}{`)
    expect(() => styleSheet(['rainbow'])).toThrow('no style "rainbow"')
  })
})

/** A table of numbers with its mark, whose only cell holds `value`. */
function numbersTable(value: number): string {
  return `<!-- visual: numbers -->\n\n| Day |\n| --- |\n| ${String(value)} |`
}

/** The Detailed legend of a chart, with its mark. */
const legend = '<!-- visual: legend -->\n\n| What is drawn | What it shows |\n| --- | --- |\n| Line | Price |'

/** The Result basis of a chart, with its mark, in which `missions` says what decided the Missions. */
function basisWith(mode: string): string {
  return `<!-- visual: basis -->\n\n| Part | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |\n| --- | --- | --- | --- | --- | --- |\n| Line | Autopilot run, 200 Campaigns | Basic | ${mode} | – | Baseline |\n\n`
}

/** The files of drawings, as a run on the repository finds them. */
function sourcesOf(drawings: Readonly<Record<string, Draw>>): VisualSources {
  return {
    names: Object.keys(drawings),
    load: (name) => {
      const found = drawings[name]
      return found === undefined ? Promise.reject(new Error(`no ${name}`)) : Promise.resolve(found)
    },
  }
}

/** The mark of a comment that has to hold one. */
function markOf(comment: string): VisualMark {
  const mark = parseVisualMark(comment)
  if (mark === undefined) throw new Error(`${comment} holds no mark.`)
  return mark
}

describe('the mark of a table', () => {
  const matrix = markOf('<!-- visual: matrix strong="Again|*new" quiet="Only the*" -->')

  test('names a way to show the table, with its options', () => {
    expect(parseVisualMark('<!-- An ordinary comment. -->')).toBeUndefined()
    expect(matrix.name).toBe('matrix')
    expect(Object.fromEntries(matrix.options)).toEqual({ strong: ['Again', '*new'], quiet: ['Only the*'] })
    expect(() => parseVisualMark('<!-- visual: rainbow -->')).toThrow('"rainbow" is no way to show a table')
    expect(() => parseVisualMark('<!-- visual: numbers strong="1" -->')).toThrow('"numbers" has no option "strong"')
    expect(() => parseVisualMark('<!-- visual: matrix strong=Again -->')).toThrow('cannot be read as an option')
  })

  test('finds cells by their whole text, or by its start, its end, or a part', () => {
    expect(markNames(matrix, 'strong', 'Again')).toBe(true)
    expect(markNames(matrix, 'strong', 'Again and again')).toBe(false)
    expect(markNames(matrix, 'strong', 'All of it new')).toBe(true)
    expect(markNames(matrix, 'quiet', 'Only the lid')).toBe(true)
    expect(markNames(matrix, 'quiet', 'Again')).toBe(false)
    expect(markNames(markOf('<!-- visual: verdicts bad="*late*" -->'), 'bad', 'Two days late, twice')).toBe(true)
  })

  test('must fit its table', () => {
    const [table] = parseDocument({
      path: '',
      content: '| Part | Today | New |\n| --- | --- | --- |\n| Lid | Again | Only the hinge |',
    }).children
    if (table === undefined || !isTable(table)) throw new Error('The example has no table.')
    expect(markProblems(matrix, table)).toEqual(['the mark names "*new", which no cell of the table holds.'])
    expect(markProblems(markOf('<!-- visual: cards old="Today" new="Suggested" -->'), table)).toEqual([
      'the mark names the column "Suggested", which the table lacks.',
    ])
  })

  test('leads to the legend and every table of numbers directly below a drawing', () => {
    const { children } = parseDocument({
      path: '',
      content: ['![A](a.svg "B")', legend, numbersTable(1), numbersTable(2), 'A text.', numbersTable(3)].join('\n\n'),
    })
    const tables = tablesOfDrawing(children, 0)
    expect(tables.legend && numbersOfTable(tables.legend).rows).toEqual([['Line', 'Price']])
    expect(tables.numbers.map((table) => numbersOfTable(table))).toEqual([
      { columns: ['Day'], rows: [['1']], links: [undefined] },
      { columns: ['Day'], rows: [['2']], links: [undefined] },
    ])
  })

  test('tells where the first cell of each row leads', () => {
    const { children } = parseDocument({
      path: '',
      content:
        '| Measure | Value |\n| --- | --- |\n| [Late Parcels](parcels.md#late) | [2](two.md) |\n| Lost | [1](one.md) |',
    })
    const [table] = children
    if (table === undefined || !isTable(table)) throw new Error('The example has no table.')
    expect(numbersOfTable(table).links).toEqual(['parcels.md#late', undefined])
  })
})

describe('what a drawing is made from', () => {
  const bicycle: GameRecord = {
    id: 'vehicle.bicycle',
    type: 'vehicle',
    properties: { name: 'Bicycle', needs: [{ part: 'part.wheel' }, { part: 'part.bell', count: 1 }] },
  }

  test('takes values and names of the game from the game data', () => {
    const input = { records: new Map([[bicycle.id, bicycle]]) }
    expect(nameOf(recordOf(input, 'vehicle.bicycle'))).toBe('Bicycle')
    expect(textsIn(bicycle, 'needs')).toEqual(['part.wheel', 'part.bell'])
    expect(textsIn(bicycle, 'wings')).toEqual([])
    expect(() => recordOf(input, 'vehicle.tram')).toThrow('has no "vehicle.tram" any more')
    expect(() => nameOf({ ...bicycle, properties: {} })).toThrow('has no name')
  })

  test('takes other numbers from its tables', () => {
    const input = { numbers: [{ columns: ['Day', 'Parcels'], rows: [['1', 'about 1,801']] }] }
    expect(column(numbersOf(input), 'Parcels').map(numberIn)).toEqual([1801])
    expect(numberIn('−2.5 kg')).toBe(-2.5)
    expect(() => numberIn('none')).toThrow('holds no number')
    expect(() => column(numbersOf(input), 'Weight')).toThrow('no column "Weight"')
    expect(() => numbersOf(input, 1)).toThrow('needs a table of numbers')
  })
})

describe('the drawings of the documents', () => {
  const path = 'docs/specs/design/mechanics/parcels.md'
  const corpus: SpecificationCorpus = {
    specifications: [],
    relationships: [],
    glossary: [
      {
        term: 'Parcel',
        definitionMarkdown: 'A box that a customer sends.',
        prohibitedSynonymsMarkdown: 'Postal box, “cardboard thing”',
        ownerId: 'PARCEL',
        ownerPath: path,
        anchor: 'glossary',
      },
    ],
  }
  const draw: Draw = () =>
    drawingOf((canvas) => {
      canvas.box({ x: 100, y: 50, w: 200, h: 80 }, 'box')
      canvas.text(200, 95, 'Heavy, so slow', 'body', { anchor: 'middle' })
    })
  const image = '![The Parcel is heavy, so slow.](../../../images/visuals/parcels/weight.svg "A heavy Parcel")'

  async function findingsOf(
    content: string,
    drawings: Readonly<Record<string, Draw>> = { 'parcels/weight': draw },
  ): Promise<readonly string[]> {
    return (await renderVisuals([{ path, content }], corpus, sourcesOf(drawings))).findings
  }

  test('become files that say what they show and how to change them', async () => {
    const files = [{ path, content: `# Weight\n\nText.\n\n${image}\n` }]
    const { outputs, findings } = await renderVisuals(files, corpus, sourcesOf({ 'parcels/weight': draw }))
    expect(findings).toEqual([])
    expect([...outputs.keys()]).toEqual(['docs/images/visuals/parcels/weight.svg'])
    const svg = outputs.get('docs/images/visuals/parcels/weight.svg') ?? ''
    expect(svg).toContain('aria-label="The Parcel is heavy, so slow."')
    expect(svg).toContain('Change that file and run npm run docs:generate')
    expect(svg).toContain('.v-body{')
    expect(svg).not.toContain('.v-designer{')
  })

  test('may not say what neither their text nor their section says', async () => {
    const silent = image.replace('The Parcel is heavy, so slow.', 'A Parcel.')
    expect(await findingsOf(`# Weight\n\nIt is HEAVY; so slow.\n\n${silent}\n`)).toEqual([])
    expect(await findingsOf(`# Weight\n\nIt is quick.\n\n${silent}\n\n# Later\n\nHeavy, so slow.\n`)).toEqual([
      `${path}:5: the drawing "parcels/weight" says "Heavy, so slow", and neither its alternative text, its caption, nor its section does.`,
    ])
  })

  test('must have a text, a caption, a paragraph of their own, and a place in the folder of their document', async () => {
    const bare = '![](../../../images/visuals/parcels/weight.svg)'
    expect(await findingsOf(`# Weight\n\nHeavy, so slow.\n\n${bare}\n`)).toEqual([
      `${path}:5: the drawing "parcels/weight" needs an alternative text.`,
      `${path}:5: the drawing "parcels/weight" needs a caption, written as the title of the image.`,
    ])
    expect(await findingsOf(`# Weight\n\nSee ${image} here.\n`)).toEqual([
      `${path}:3: a drawing must stand in a paragraph of its own.`,
      'visuals/parcels/weight.ts: no document shows this drawing.',
    ])
    expect(await findingsOf(`# Weight\n\n${image.replace('visuals/parcels', 'visuals/letters')}\n`, {})).toEqual([
      `${path}:3: a drawing of this document must lie in docs/images/visuals/parcels/ and end in .svg.`,
    ])
  })

  test('stand in one document once, each with its file', async () => {
    expect(await findingsOf(`# Weight\n\n${image}\n\n${image}\n`)).toEqual([
      `${path}:5: the drawing "parcels/weight" is shown already in ${path}; link to it instead.`,
    ])
    expect(await findingsOf(`# Weight\n\n${image}\n`, {})).toEqual([
      `${path}:3: the drawing "parcels/weight" has no file visuals/parcels/weight.ts.`,
    ])
    expect(await findingsOf('# Weight\n\nText.\n')).toEqual([
      'visuals/parcels/weight.ts: no document shows this drawing.',
    ])
  })

  test('are reported when their layout is wrong or when they cannot be made', async () => {
    const crowded: Draw = () => drawingOf((canvas) => canvas.text(380, 95, 'Heavy, so slow', 'body'))
    const needy: Draw = (input) => {
      recordOf(input, 'vehicle.tram')
      return draw(input)
    }
    expect(await findingsOf(`# Weight\n\n${image}\n`, { 'parcels/weight': crowded })).toEqual([
      `${path}:3: the drawing "parcels/weight": "Heavy, so slow" leaves the drawing.`,
    ])
    expect(await findingsOf(`# Weight\n\n${image}\n`, { 'parcels/weight': needy })).toEqual([
      `${path}:3: the drawing "parcels/weight": the game data has no "vehicle.tram" any more, which it shows.`,
    ])
  })

  test('use no Prohibited synonym in their text and in their caption', async () => {
    const wrong = image.replace('A heavy Parcel', 'A heavy postal box')
    expect(await findingsOf(`# Weight\n\n${wrong}\n`)).toEqual([
      `${path}:3: the drawing "parcels/weight" says "Postal box", a Prohibited synonym of "Parcel".`,
    ])
  })

  test('need a Detailed legend when they are drawn from numbers', async () => {
    const [before, after] = [`${legend}\n\n${numbersTable(1)}`, `${numbersTable(1)}\n\n${legend}`]
    expect(await findingsOf(`# Weight\n\n${image}\n\n${before}\n`)).toEqual([])
    for (const tables of [numbersTable(1), after]) {
      expect(await findingsOf(`# Weight\n\n${image}\n\n${tables}\n`)).toEqual([
        `${path}:3: the chart "parcels/weight" needs a Detailed legend, i.e. a table marked "legend" directly below it.`,
      ])
    }
  })

  test('say in a study on what they rest, in answers that begin with a known name', () => {
    const study = 'docs/specs/implementation/autopilot-studies/parcels.md'
    const findingsWith = (tables: string) =>
      visualsOf(parseDocument({ path: study, content: `${image}\n\n${tables}${legend}\n\n${numbersTable(1)}` }))
        .findings
    const at = `${study}:1:`
    expect(findingsWith(basisWith('[Assumed odds](../mandatory/result-basis.md#assumed-odds), no losses'))).toEqual([])
    expect(findingsWith(basisWith('Assumed odds, no losses'))).toEqual([
      `${at} the Combat mode of "Line" must be a link to "result-basis.md#assumed-odds".`,
    ])
    expect(findingsWith('')).toEqual([
      `${at} the chart "parcels/weight" needs a Result basis, i.e. a table marked "basis" directly below it.`,
    ])
    expect(
      findingsWith(basisWith('[Tactical – Turn-based](../mandatory/result-basis.md#tactical), 3 Combats')),
    ).toEqual([])
    expect(findingsWith(basisWith('Dice'))).toEqual([
      `${at} the Result basis of "Line" has "Dice" under "Combat mode", which begins with none of: Tactical – Simultaneous; Tactical – Turn-based; Modeled odds; Assumed odds; Averages; –.`,
    ])
    expect(findingsWith(basisWith('–').replace('Combat rating', 'Rating'))).toEqual([
      `${at} a Result basis has the columns Campaign mode, Autopilot AI, Combat mode, Combat rating, Values after its first one.`,
    ])
  })

  test('take the place of every Mermaid chart, and a mark stands before its table', async () => {
    const chart = '```mermaid\nflowchart TD\n  A --> B\n```'
    expect(await findingsOf(`# Weight\n\n${image}\n\n${chart}\n`)).toEqual([
      `${path}:5: no page can show a Mermaid chart; draw it in visuals/ instead.`,
    ])
    expect(await findingsOf(`# Weight\n\n${image}\n\n<!-- visual: matrix -->\n\nText.\n`)).toEqual([
      `${path}:5: the mark of a table must stand directly before the table.`,
    ])
    expect(await findingsOf(`# Weight\n\n${image}\n\n<!-- visual: rainbow -->\n\nText.\n`)).toEqual([
      `${path}:5: "rainbow" is no way to show a table; there are basis, legend, numbers, matrix, cards, gallery, verdicts.`,
    ])
  })
})
