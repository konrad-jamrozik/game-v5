import { relative } from 'node:path/posix'

import {
  headingsWithSlugs,
  headingText,
  isHeading,
  parseDocument,
  sectionNodes,
  textOf,
  topLevelHeadings,
  type ParsedDocument,
} from '../spec-linter/markdown.ts'
import { FAMILY_ORDER } from '../spec-linter/overviews.ts'
import { directoryOf } from '../spec-linter/paths.ts'
import { TASK_LIST_PATH, taskHeadings, TODO_LIST_END, TODO_LIST_START, TODO_PREFIX } from '../spec-linter/task-list.ts'
import type { SpecificationCorpus } from '../spec-linter/types.ts'
import { formatMarkdown, type FormatterConfig } from './format-markdown.ts'
import { rewriteInlineLinks } from './generator.ts'

const NOTICE =
  '_Generated from the Set-aside tasks below and from the TODOs of all specifications by `npm run docs:generate`; do not edit between the markers._'

const WAITS_FOR_GAME_DESIGNER = 'the Game designer, who '

interface Task {
  /** The heading as a link to the task. */
  readonly link: string
  readonly added: string
  readonly waitsFor: string
}

interface TodoItem {
  /** `TODO (later):` is the only marker that asks for no decision. */
  readonly asks: boolean
  /** Without its marker, with links that lead from the task list. */
  readonly text: string
}

interface TodosOfDocument {
  readonly link: string
  readonly family: string
  readonly items: readonly TodoItem[]
}

function tasksOf(document: ParsedDocument): readonly Task[] {
  const slugs = new Map(headingsWithSlugs(document).map(({ heading, slug }) => [heading, slug]))
  return taskHeadings(document).map((heading) => {
    const [opening] = sectionNodes(document, heading)
    const bullets = opening?.type === 'list' ? opening.children.map((item) => textOf(item).trim()) : []
    const after = (label: string): string =>
      bullets.find((bullet) => bullet.startsWith(`${label}: `))?.slice(label.length + 2) ?? ''
    return {
      link: `[${headingText(heading)}](#${slugs.get(heading) ?? ''})`,
      added: after('Added').slice(0, 'YYYY-MM-DD'.length),
      waitsFor: after('Waits for'),
    }
  })
}

function todosOf(document: ParsedDocument): readonly TodoItem[] {
  const heading = topLevelHeadings(document)
    .slice(1)
    .find((candidate) => headingText(candidate) === 'TODOs')
  if (heading === undefined || !isHeading(heading)) return []
  return sectionNodes(document, heading)
    .flatMap((node) => (node.type === 'list' ? node.children : []))
    .flatMap((item) => {
      const position = item.children[0]?.position
      const source = document.content.slice(position?.start.offset, position?.end.offset)
      const marker = TODO_PREFIX.exec(source)?.[0]
      if (marker === undefined) return []
      return [
        {
          asks: marker !== 'TODO (later):',
          text: rewriteInlineLinks(source.slice(marker.length).trim(), document.path, TASK_LIST_PATH),
        },
      ]
    })
}

function todosByDocument(
  corpus: SpecificationCorpus,
  sources: ReadonlyMap<string, string>,
): readonly TodosOfDocument[] {
  return corpus.specifications
    .filter(({ path }) => path !== TASK_LIST_PATH)
    .toSorted(
      (left, right) =>
        FAMILY_ORDER.indexOf(left.family) - FAMILY_ORDER.indexOf(right.family) ||
        left.title.localeCompare(right.title, 'en-US'),
    )
    .flatMap(({ path, title, family }) => {
      const items = todosOf(parseDocument({ path, content: sources.get(path) ?? '' }))
      const link = `[${title}](${relative(directoryOf(TASK_LIST_PATH), path)}#todos)`
      return items.length === 0 ? [] : [{ link, family, items }]
    })
}

const upperFirst = (text: string): string => `${text.charAt(0).toUpperCase()}${text.slice(1)}`

function waitingLines(tasks: readonly Task[], documents: readonly TodosOfDocument[]): readonly string[] {
  const waiting = tasks.filter(({ waitsFor }) => waitsFor.startsWith(WAITS_FOR_GAME_DESIGNER))
  const others = tasks.filter((task) => !waiting.includes(task))
  const asked = documents.flatMap(({ link, items }) =>
    items.filter(({ asks }) => asks).map(({ text }) => `- ${link}: ${text}`),
  )
  return [
    '# What waits for the Game designer',
    '',
    `${waiting.length} Set-aside tasks and ${asked.length} TODOs go on only after the Game designer has decided or tried something.`,
    '',
    '## Tasks',
    '',
    ...(waiting.length === 0
      ? ['None.']
      : [
          '| Task | What the Game designer does | Added |',
          '| --- | --- | --- |',
          ...waiting.map(
            ({ link, waitsFor, added }) =>
              `| ${link} | ${upperFirst(waitsFor.slice(WAITS_FOR_GAME_DESIGNER.length))} | ${added} |`,
          ),
        ]),
    '',
    '## Decisions in the specifications',
    '',
    ...(asked.length === 0 ? ['None.'] : asked),
    '',
    '# What waits for something else',
    '',
    'These Set-aside tasks need nothing from the Game designer at the moment.',
    '',
    ...(others.length === 0
      ? ['None.']
      : [
          '| Task | Waits for | Added |',
          '| --- | --- | --- |',
          ...others.map(({ link, waitsFor, added }) => {
            const named = tasks.find((task) => waitsFor.includes(`"${task.link.slice(1, task.link.indexOf(']('))}"`))
            return `| ${link} | ${named?.link ?? upperFirst(waitsFor)} | ${added} |`
          }),
        ]),
  ]
}

function laterLines(documents: readonly TodosOfDocument[]): readonly string[] {
  const later = documents
    .map((document) => ({ ...document, items: document.items.filter(({ asks }) => !asks) }))
    .filter(({ items }) => items.length > 0)
  const count = later.reduce((sum, { items }) => sum + items.length, 0)
  const families = [...new Set(later.map(({ family }) => family))]
  return [
    '# What the specifications leave for later',
    '',
    `${count} TODOs are planned for later and ask for no decision. Each stands in the specification that it belongs to.`,
    ...families.flatMap((family) => [
      '',
      `## ${family}`,
      '',
      ...later
        .filter((document) => document.family === family)
        .flatMap(({ link, items }) => [`- ${link}`, ...items.map(({ text }) => `  - ${text}`)]),
    ]),
  ]
}

/** The task list with its generated part refreshed; nothing where there is no task list. */
export async function renderTodoList(
  corpus: SpecificationCorpus,
  sources: ReadonlyMap<string, string>,
  formatterConfig: FormatterConfig = {},
): Promise<ReadonlyMap<string, string>> {
  const content = sources.get(TASK_LIST_PATH)?.replace(/\r\n?/g, '\n')
  if (content === undefined) return new Map()
  const start = content.indexOf(TODO_LIST_START)
  const end = content.indexOf(TODO_LIST_END)
  if (start === -1 || end < start) throw new Error(`${TASK_LIST_PATH} is missing the markers of its generated part.`)
  const tasks = tasksOf(parseDocument({ path: TASK_LIST_PATH, content }))
  const documents = todosByDocument(corpus, sources)
  const spliced = [
    content.slice(0, start + TODO_LIST_START.length),
    '',
    NOTICE,
    '',
    ...waitingLines(tasks, documents),
    '',
    ...laterLines(documents),
    '',
    content.slice(end),
  ].join('\n')
  const formatted = await formatMarkdown(TASK_LIST_PATH, spliced, formatterConfig)
  return new Map([[TASK_LIST_PATH, `${formatted.replace(/\r\n?/g, '\n').trimEnd()}\n`]])
}
