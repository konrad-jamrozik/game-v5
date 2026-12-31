import type { Table } from 'mdast'

import { tableText } from '../spec-linter/markdown.ts'

/** The documents whose every chart shows something of the game, so that it needs a Result basis. */
const STUDIES = 'docs/specs/implementation/autopilot-studies/'

const NONE = '–'

/** The columns after the first one, which names the part of the chart, and how an answer in each of them begins. */
const ANSWERS: readonly (readonly [column: string, starts: readonly string[]])[] = [
  ['Campaigns', ['Autopilot runs', 'Campaign estimator', 'Player', NONE]],
  ['Autopilot AI', ['Basic', NONE]],
  ['Missions', ['Tactical combats', 'Settled quickly', 'Mission dice', 'Assumed share', 'Quick combats', NONE]],
  ['Tactical AI', ['Simultaneous', 'Turn-based', NONE]],
  ['Combat rating', ['Baseline', 'Variant', NONE]],
  ['Values', ['Baseline', 'Variant']],
]

export function needsResultBasis(documentPath: string): boolean {
  return documentPath.startsWith(STUDIES)
}

/** What is wrong with a table that says on what a chart rests; RBASIS, What every result says. */
export function resultBasisProblems(table: Table): readonly string[] {
  const [[, ...columns] = [], ...rows] = tableText(table)
  const wanted = ANSWERS.map(([column]) => column)
  if (columns.join('|') !== wanted.join('|')) {
    return [`a Result basis has the columns ${wanted.join(', ')} after its first one.`]
  }
  return rows.flatMap(([part = '', ...cells]) =>
    ANSWERS.flatMap(([column, starts], index) => {
      const cell = cells[index] ?? ''
      // Whatever has to be known beside the name follows after a comma.
      return starts.some((start) => cell === start || (start !== NONE && cell.startsWith(`${start},`)))
        ? []
        : [
            `the Result basis of "${part}" has "${cell}" under "${column}", which begins with none of: ${starts.join('; ')}.`,
          ]
    }),
  )
}
