import { relative } from 'node:path/posix'

import {
  headingsWithSlugs,
  headingText,
  isLink,
  parseDocument,
  sectionNodes,
  textOf,
  visit,
  type ParsedDocument,
} from '../spec-linter/markdown.ts'
import { directoryOf } from '../spec-linter/paths.ts'
import { formatMarkdown, type FormatterConfig } from './format-markdown.ts'
import { spliceGeneratedPart } from './generated-part.ts'

/** The specification that says how a Balance pass goes, and that lists every one so far. */
const BALANCE_PASS_PATH = 'docs/specs/implementation/mandatory/balance-pass.md'
export const BALANCE_PASSES_START = '<!-- generated:balance-passes:start -->'
export const BALANCE_PASSES_END = '<!-- generated:balance-passes:end -->'

/** An audit log is named by the day of its first Balance report, so the names sort by age. */
const AUDIT_LOG_PATH = /\/autopilot-studies\/balance-pass-\d{4}-\d{2}-\d{2}\.md$/
const REPORT_HEADING = /^The Balance report of (\d{4}-\d{2}-\d{2})$/
/** Where the Artifact lies on which the Game designer read a Balance report. */
const ARTIFACT_URL = /^https:\/\/claude\.ai\//

/** A comment, because a reader of the page looks for the reports and not for how their list is made. */
const NOTICE = '<!-- Generated from the audit logs by `npm run docs:generate`; do not edit between the markers. -->'

/** The paths of all audit logs among `paths`, the newest first. */
export function auditLogs(paths: Iterable<string>): readonly string[] {
  return [...paths]
    .filter((path) => AUDIT_LOG_PATH.test(path))
    .toSorted((left, right) => right.localeCompare(left, 'en'))
}

/** How a Balance pass ended, as its audit log says in the bold words that open "What came of it", e.g. "Given up". */
function stateOf(document: ParsedDocument): string {
  const heading = document.headings.find((candidate) => headingText(candidate) === 'What came of it')
  const [opening] = heading === undefined ? [] : sectionNodes(document, heading)
  const state = opening?.type === 'paragraph' ? opening.children[0] : undefined
  if (state?.type !== 'strong') {
    throw new Error(`${document.path} must open "What came of it" with its state in bold, e.g. "**Still open.**".`)
  }
  return textOf(state).replace(/\.$/, '')
}

function reportsOf(document: ParsedDocument, url: string): readonly string[] {
  return headingsWithSlugs(document)
    .flatMap(({ heading, slug }) => {
      const day = REPORT_HEADING.exec(headingText(heading))?.[1]
      if (day === undefined) return []
      const pages: string[] = []
      for (const node of sectionNodes(document, heading)) {
        visit(node, (part) => {
          if (isLink(part) && ARTIFACT_URL.test(part.url)) pages.push(part.url)
        })
      }
      const [page] = pages
      return [`[${day}](${url}#${slug})${page === undefined ? '' : `, also as [its page](${page})`}`]
    })
    .toReversed()
}

/** The specification of the Balance pass with its list of all Balance passes refreshed; nothing where it is missing. */
export async function renderBalancePasses(
  sources: ReadonlyMap<string, string>,
  formatterConfig: FormatterConfig = {},
): Promise<ReadonlyMap<string, string>> {
  const content = sources.get(BALANCE_PASS_PATH)
  if (content === undefined) return new Map()
  const rows = auditLogs(sources.keys()).map((path) => {
    const document = parseDocument({ path, content: sources.get(path) ?? '' })
    const [title] = document.headings
    const url = relative(directoryOf(BALANCE_PASS_PATH), path)
    return `| [${title === undefined ? path : headingText(title)}](${url}) | ${stateOf(document)} | ${reportsOf(document, url).join('; ')} |`
  })
  const table = ['| Audit log | How it stands | Its Balance reports |', '| --- | --- | --- |', ...rows]
  const spliced = spliceGeneratedPart(
    content,
    BALANCE_PASS_PATH,
    [BALANCE_PASSES_START, BALANCE_PASSES_END],
    [NOTICE, '', ...(rows.length === 0 ? ['None.'] : table)],
  )
  return new Map([[BALANCE_PASS_PATH, await formatMarkdown(BALANCE_PASS_PATH, spliced, formatterConfig)]])
}
