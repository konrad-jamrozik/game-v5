import { describe, expect, test } from 'vitest'

import { BALANCE_PASSES_END, BALANCE_PASSES_START, renderBalancePasses } from '../scripts/spec-docs/balance-passes.ts'

const PATH = 'docs/specs/implementation/mandatory/balance-pass.md'
const LOGS = 'docs/specs/implementation/autopilot-studies'

function auditLog(day: string, state: string, ...reports: readonly string[]): [string, string] {
  const sections = reports.map((report) => `# The Balance report of ${report}\n\nText.`)
  return [
    `${LOGS}/balance-pass-${day}.md`,
    [`# Audit Log, ${day}`, `# What came of it\n\n${state} Why.`, ...sections].join('\n\n'),
  ]
}

/** The rows of the generated table for these audit logs. */
async function rowsOf(...logs: readonly [string, string][]): Promise<readonly string[]> {
  const list = `# Balance Pass\n\n${BALANCE_PASSES_START}\n\nOld.\n\n${BALANCE_PASSES_END}\n\nMore.\n`
  const rendered = (await renderBalancePasses(new Map([[PATH, list], ...logs]))).get(PATH) ?? ''
  expect(rendered).not.toContain('Old.')
  expect(rendered).toContain('More.')
  return rendered
    .split('\n')
    .filter((line) => line.startsWith('| ['))
    .map((line) => line.replace(/\s+/g, ' '))
}

describe('the list of all Balance passes', () => {
  test('holds every audit log with its state and its Balance reports, each the newest first', async () => {
    const [path, content] = auditLog('2026-01-02', '**Given up.**', '2026-01-02')
    const withPage = `${content}\n\nRead on [its page](https://claude.ai/artifact/abc).`
    const rows = await rowsOf([path, withPage], auditLog('2026-03-04', '**Still open.**', '2026-03-04', '2026-03-09'), [
      `${LOGS}/study-2026-05-06.md`,
      '# Study',
    ])
    const newest = '../autopilot-studies/balance-pass-2026-03-04.md'
    const oldest = '../autopilot-studies/balance-pass-2026-01-02.md'
    expect(rows).toEqual([
      `| [Audit Log, 2026-03-04](${newest}) | Still open | [2026-03-09](${newest}#the-balance-report-of-2026-03-09); [2026-03-04](${newest}#the-balance-report-of-2026-03-04) |`,
      `| [Audit Log, 2026-01-02](${oldest}) | Given up | [2026-01-02](${oldest}#the-balance-report-of-2026-01-02), also as [its page](https://claude.ai/artifact/abc) |`,
    ])
  })

  test('cannot be made from an audit log that does not say how its Balance pass stands', async () => {
    await expect(rowsOf(auditLog('2026-01-02', 'Given up.'))).rejects.toThrow('with its state in bold')
  })
})
