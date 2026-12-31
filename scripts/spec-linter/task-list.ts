import type { Heading, RootContent } from 'mdast'

import type { SourceFile } from './types.ts'
import { headingText, lineOf, topLevelHeadings, type ParsedDocument } from './markdown.ts'

/**
 * The one specification that lists Set-aside tasks and gathers the TODOs of all others. Every topic section of it after
 * its generated part is one task: it opens with bullets, e.g. when it was added and its T3 thread, instead of a lead,
 * and its words count toward no word budget and need no Term links, since tasks come and go.
 */
export const TASK_LIST_PATH = 'docs/specs/governance/process/todos.md'
export const TODO_LIST_START = '<!-- generated:todo-list:start -->'
export const TODO_LIST_END = '<!-- generated:todo-list:end -->'

/** How each item of a TODOs section begins. */
export const TODO_PREFIX = /^TODO(?: \((?:later|decide)\))?:/

const NO_TASKS: readonly string[] = ['Overview', 'Relationships', 'Glossary', 'TODOs']

/**
 * The file with its generated part blank where it is the task list. That part repeats what other documents say, so the
 * checks of a text do not apply to it. Every line and every offset stays where it is.
 */
export function withoutGeneratedTodoList(file: SourceFile): SourceFile {
  if (file.path !== TASK_LIST_PATH) return file
  const start = file.content.indexOf(TODO_LIST_START) + TODO_LIST_START.length
  const end = file.content.indexOf(TODO_LIST_END)
  if (start < TODO_LIST_START.length || end < start) return file
  const blank = file.content.slice(start, end).replace(/[^\r\n]/g, ' ')
  return { ...file, content: file.content.slice(0, start) + blank + file.content.slice(end) }
}

/** The two markers of the generated part, where both are there in the right order. */
export function todoListMarkers(
  document: ParsedDocument,
): { readonly start: RootContent; readonly end: RootContent } | undefined {
  const marker = (text: string): RootContent | undefined =>
    document.children.find((node) => node.type === 'html' && node.value.trim() === text)
  const [start, end] = [marker(TODO_LIST_START), marker(TODO_LIST_END)]
  return start && end && lineOf(start) < lineOf(end) ? { start, end } : undefined
}

/** The top-level sections of the task list that are Set-aside tasks; none in any other specification. */
export function taskHeadings(document: ParsedDocument): readonly Heading[] {
  if (document.path !== TASK_LIST_PATH) return []
  const generatedUntil = lineOf(todoListMarkers(document)?.end)
  return topLevelHeadings(document)
    .slice(1)
    .filter((heading) => lineOf(heading) > generatedUntil && !NO_TASKS.includes(headingText(heading)))
}
