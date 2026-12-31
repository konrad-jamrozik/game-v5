import type { Table } from 'mdast'

import { isLink, tableText, visit } from '../spec-linter/markdown.ts'

/** The documents whose every chart shows something of the game, so that it needs a Result basis. */
const STUDIES = 'docs/specs/implementation/autopilot-studies/'

const NONE = '–'

/** The column whose every name is a link to the section that defines it. */
const MODE = 'Combat mode'

/** The columns after the first one, which names the part of the chart, and how an answer in each of them begins. */
const ANSWERS: readonly (readonly [column: string, starts: readonly string[]])[] = [
  ['Campaign mode', ['Autopilot run', 'Campaign estimator', 'Player', NONE]],
  ['Autopilot AI', ['Basic', NONE]],
  [MODE, ['Tactical – Simultaneous', 'Tactical – Turn-based', 'Modeled odds', 'Mission dice', 'Assumed share', NONE]],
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
  return [
    ...rows.flatMap(([part = '', ...cells]) =>
      ANSWERS.flatMap(([column, starts], index) => {
        const cell = cells[index] ?? ''
        // Whatever has to be known beside the name follows after a comma.
        return starts.some((start) => cell === start || (start !== NONE && cell.startsWith(`${start},`)))
          ? []
          : [
              `the Result basis of "${part}" has "${cell}" under "${column}", which begins with none of: ${starts.join('; ')}.`,
            ]
      }),
    ),
    ...unlinked(table),
  ]
}

/** The rows whose Combat mode does not lead to the section that defines it, e.g. "#modeled-odds". */
function unlinked(table: Table): readonly string[] {
  const at = ANSWERS.findIndex(([column]) => column === MODE) + 1
  const names = ANSWERS[at - 1]?.[1].filter((name) => name !== NONE) ?? []
  return tableText(table).flatMap(([part = '', ...cells], index) => {
    const [name = ''] = (cells[at - 1] ?? '').split(',')
    const cell = table.children[index]?.children[at]
    if (index === 0 || !names.includes(name) || cell === undefined) return []
    // Both Tactical ones share a section.
    const [group = ''] = name.split(' – ')
    const anchor = `result-basis.md#${group.toLowerCase().replaceAll(' ', '-')}`
    let found = false
    visit(cell, (node) => {
      if (isLink(node) && node.url.endsWith(anchor)) found = true
    })
    return found ? [] : [`the Combat mode of "${part}" must be a link to "${anchor}".`]
  })
}
