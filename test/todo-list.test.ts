import { describe, expect, test } from 'vitest'

import { renderTodoList } from '../scripts/spec-docs/todo-list.ts'
import { TASK_LIST_PATH, TODO_LIST_END, TODO_LIST_START } from '../scripts/spec-linter/task-list.ts'
import type { SpecificationCorpus } from '../scripts/spec-linter/types.ts'

const PARCELS = 'docs/specs/design/mechanics/parcels.md'

const CORPUS: SpecificationCorpus = {
  specifications: [
    { id: 'PARCEL', family: 'Mechanics', title: 'Parcels', owns: 'How Parcels travel.', path: PARCELS },
    { id: 'TODOS', family: 'Process', title: 'TODOs', owns: 'Everything open.', path: TASK_LIST_PATH },
  ],
  relationships: [],
  glossary: [],
}

const task = (heading: string, waitsFor: string): string =>
  [
    `# ${heading}`,
    '',
    '- Added: 2026-11-24 22:19 PST',
    '- T3 thread: Parcels',
    '- T3 thread ID: `6664326e-82ae-4710-b1a5-24a101803ff6`',
    `- Waits for: ${waitsFor}`,
    '',
    'Do it.',
  ].join('\n')

const taskList = (between: string): string =>
  [
    '# TODOs',
    '# Overview',
    'Everything open.',
    TODO_LIST_START,
    between,
    TODO_LIST_END,
    task('Weigh the Parcels', 'the Game designer, who buys a scale'),
    task('Ship the Parcels', 'the task "Weigh the Parcels"'),
    '',
  ].join('\n\n')

const parcels = [
  '# Parcels',
  '# TODOs',
  [
    '- TODO: Say what a [Crate](crates.md#crate) holds.',
    '- TODO (decide): Whether a Parcel may be opened.',
    '- TODO (later): Parcels that fly.',
  ].join('\n'),
  '',
].join('\n\n')

async function render(between: string): Promise<string> {
  const sources = new Map([
    [PARCELS, parcels],
    [TASK_LIST_PATH, taskList(between)],
  ])
  return (await renderTodoList(CORPUS, sources)).get(TASK_LIST_PATH) ?? ''
}

/** The text of one generated section, up to the next heading of any level. */
const section = (content: string, heading: string): string =>
  content.split(`# ${heading}\n`)[1]?.split(/\n#+ |\n<!--/)[0] ?? ''

describe('the list of everything open', () => {
  test('begins with what waits for the Game designer, and leads to where each part is written', async () => {
    const content = await render('')
    expect(section(content, 'Tasks')).toContain('[Weigh the Parcels](#weigh-the-parcels)')
    expect(section(content, 'Tasks')).toContain('Buys a scale')
    expect(section(content, 'Tasks')).not.toContain('Ship the Parcels')

    const decisions = section(content, 'Decisions in the specifications')
    expect(decisions).toContain(
      '[Parcels](../../design/mechanics/parcels.md#todos): Say what a [Crate](../../design/mechanics/crates.md#crate) holds.',
    )
    expect(decisions).toContain('Whether a Parcel may be opened.')
    expect(decisions).not.toContain('Parcels that fly.')

    const others = section(content, 'What waits for something else')
    expect(others).toContain('[Ship the Parcels](#ship-the-parcels)')
    expect(others).toContain('[Weigh the Parcels](#weigh-the-parcels)')
    expect(section(content, 'Mechanics')).toContain('Parcels that fly.')
  })

  test('replaces an older list and stays as it is when nothing changed', async () => {
    const content = await render('- An old list.')
    expect(content).not.toContain('An old list.')
    expect(content).toBe(await render(''))
    const again = await renderTodoList(
      CORPUS,
      new Map([
        [PARCELS, parcels],
        [TASK_LIST_PATH, content],
      ]),
    )
    expect(again.get(TASK_LIST_PATH)).toBe(content)
  })

  test('is left out where there is no task list', async () => {
    expect((await renderTodoList(CORPUS, new Map([[PARCELS, parcels]]))).size).toBe(0)
  })
})
