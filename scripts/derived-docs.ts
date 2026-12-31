import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { collectContentFiles } from './compendium-check.ts'
import {
  COMPENDIUM_PREVIEW_PATH,
  FORMULAS_PATH,
  loadCompendium,
  loadGameData,
  renderCompendiumPreview,
  renderFormulas,
  type GameData,
} from './compendium/compendium.ts'
import { collectDocumentationFiles, readWordBudgets } from './lint-specs.ts'
import { renderBalancePasses } from './spec-docs/balance-passes.ts'
import {
  IMAGES_DIRECTORY,
  renderDerivedDiagramFiles,
  renderDerivedDocumentation,
  renderFamilyDiagramFiles,
  renderFamilyOverviews,
  type FurtherView,
} from './spec-docs/generator.ts'
import { loadFormatterConfig, type FormatterConfig } from './spec-docs/format-markdown.ts'
import { renderReviewChecklist } from './spec-docs/review-checklist.ts'
import { renderTodoList } from './spec-docs/todo-list.ts'
import { drawingNames, loadDrawing, renderVisuals, VISUALS_DIRECTORY, type VisualSources } from './spec-docs/visuals.ts'
import { analyzeSpecifications, formatDiagnostic, lintSectionReferences } from './spec-linter/linter.ts'
import { addressesIn, columnOf, isLink, lineOf, parseDocument, visit } from './spec-linter/markdown.ts'
import { decodeUrlPart, isExternalUrl, resolvePath, splitUrl } from './spec-linter/paths.ts'
import type { SourceFile, WordBudgets } from './spec-linter/types.ts'

export interface DerivedDocsIO {
  readonly actualOutputs: ReadonlyMap<string, string>
  readonly writeOutputs: (outputs: ReadonlyMap<string, string>) => Promise<void>
  readonly writeError: (message: string) => void
}

function normalizeLineEndings(value: string): string {
  return value.replace(/\r\n?/g, '\n')
}

export function derivedOutputFindings(
  expected: ReadonlyMap<string, string>,
  actual: ReadonlyMap<string, string>,
): readonly string[] {
  const expectedPaths: ReadonlySet<string> = new Set(expected.keys())
  const findings: string[] = []
  for (const path of actual.keys()) {
    if (!expectedPaths.has(path)) {
      findings.push(`${path}: unexpected generated documentation file; remove or relocate it.`)
    }
  }
  for (const path of expectedPaths) {
    const expectedContent = expected.get(path)
    const actualContent = actual.get(path)
    if (expectedContent === undefined) {
      throw new Error(`Expected output is missing from the renderer: ${path}.`)
    }
    if (actualContent === undefined) {
      findings.push(`${path}: generated documentation is missing; run npm run docs:generate.`)
    } else if (normalizeLineEndings(actualContent) !== normalizeLineEndings(expectedContent)) {
      findings.push(`${path}: generated documentation is stale; run npm run docs:generate.`)
    }
  }
  return findings.toSorted()
}

export function derivedLinkFindings(
  sourceFiles: readonly SourceFile[],
  outputs: ReadonlyMap<string, string>,
): readonly string[] {
  const documents = new Map(
    sourceFiles
      .filter((file) => file.path.endsWith('.md'))
      .map((file) => [file.path.replace(/\\/g, '/'), parseDocument(file)]),
  )
  for (const [path, content] of outputs) documents.set(path, parseDocument({ path, content }))
  // A file that is not Markdown, e.g. a page of the Implementation, has no headings to check a fragment against.
  const otherFiles = new Set(
    sourceFiles.map((file) => file.path.replace(/\\/g, '/')).filter((path) => !path.endsWith('.md')),
  )
  const casePaths = new Map([...documents.keys()].map((path) => [path.toLowerCase(), path]))
  const slugCache = new Map<string, ReadonlySet<string>>()
  const findings: string[] = []
  for (const [path] of outputs) {
    const document = documents.get(path)
    if (!document) continue
    visit(document.tree, (node) => {
      if (!isLink(node) || isExternalUrl(node.url)) return
      const parts = splitUrl(node.url)
      const decodedPath = decodeUrlPart(parts.path)
      const decodedFragment = parts.fragment === undefined ? undefined : decodeUrlPart(parts.fragment)
      const location = `${path}:${lineOf(node)}:${columnOf(node)}`
      if (decodedPath === undefined || (parts.fragment !== undefined && decodedFragment === undefined)) {
        findings.push(`${location}: generated local link "${node.url}" is not valid percent-encoding.`)
        return
      }
      const destinationPath = decodedPath ? resolvePath(path, decodedPath) : path
      const destination = documents.get(destinationPath)
      if (!destination) {
        if (otherFiles.has(destinationPath)) return
        const actualPath = casePaths.get(destinationPath.toLowerCase())
        findings.push(
          actualPath
            ? `${location}: generated local link path casing differs from "${actualPath}".`
            : `${location}: generated local link destination "${destinationPath}" does not exist.`,
        )
        return
      }
      if (!decodedFragment) return
      let slugs = slugCache.get(destinationPath)
      if (!slugs) {
        slugs = addressesIn(destination)
        slugCache.set(destinationPath, slugs)
      }
      if (!slugs.has(decodedFragment)) {
        findings.push(
          `${location}: generated local link anchor "#${decodedFragment}" does not exist in "${destinationPath}".`,
        )
      }
    })
  }
  return findings.toSorted()
}

export interface DerivedOutputs {
  readonly expected: ReadonlyMap<string, string>
  readonly overviews: ReadonlyMap<string, string>
  readonly sources: ReadonlyMap<string, string>
}

/** The Compendium preview and the formulas of `gameData`, or the findings that prevent rendering them. */
function compendiumViews(gameData: GameData): readonly FurtherView[] | { readonly findings: readonly string[] } {
  const compendium = loadCompendium(gameData)
  if (compendium.findings.length > 0) return { findings: compendium.findings }
  return [
    {
      path: COMPENDIUM_PREVIEW_PATH,
      catalogEntry: '[Compendium preview](compendium.md), derived from the game data under `content/`',
      content: renderCompendiumPreview(compendium, gameData.gdrs),
    },
    {
      path: FORMULAS_PATH,
      catalogEntry: '[Formulas of the Game](formulas.md), derived from the game data under `content/`',
      content: renderFormulas(compendium, gameData.gdrs),
    },
  ]
}

/**
 * Renders every derived output, or returns the findings that prevent rendering a consistent set. The Compendium
 * preview is rendered only when `contentFiles`, the YAML files under `content/`, is given, and the drawings that the
 * documents show only when `visualSources` is.
 */
export async function renderDerivedOutputs(
  givenFiles: readonly SourceFile[],
  formatterConfig: FormatterConfig = {},
  contentFiles?: readonly SourceFile[],
  wordBudgets?: WordBudgets,
  visualSources?: VisualSources,
): Promise<DerivedOutputs | { readonly findings: readonly string[] }> {
  const gameData = contentFiles ? loadGameData(contentFiles) : undefined
  const furtherViews = gameData ? compendiumViews(gameData) : []
  if ('findings' in furtherViews) return furtherViews
  // The specifications link single formulas, so their links are checked against the formulas of today.
  const views = new Set(furtherViews.map(({ path }) => path))
  const files = [...givenFiles.filter((file) => !views.has(file.path.replace(/\\/g, '/'))), ...furtherViews]
  const analysis = analyzeSpecifications(wordBudgets ? { files, wordBudgets } : { files })
  if (analysis.diagnostics.length > 0) return { findings: analysis.diagnostics.map(formatDiagnostic) }
  const visuals = visualSources
    ? await renderVisuals(files, analysis.corpus, visualSources, gameData?.gdrs)
    : { outputs: new Map<string, string>(), findings: [] }
  if (visuals.findings.length > 0) return { findings: visuals.findings }
  const sources = new Map(files.map((file) => [file.path.replace(/\\/g, '/'), file.content]))
  // The documents that hold a generated part between two markers, beside what somebody wrote.
  const overviews = new Map([
    ...(await renderFamilyOverviews(analysis.corpus, sources, formatterConfig)),
    ...(await renderTodoList(analysis.corpus, sources, formatterConfig)),
    ...(await renderBalancePasses(sources, formatterConfig)),
  ])
  const checklist = await renderReviewChecklist(analysis.corpus, sources, formatterConfig)
  const expectedMarkdown = new Map([
    ...(await renderDerivedDocumentation(analysis.corpus, formatterConfig, furtherViews)),
    ...overviews,
    ...checklist,
  ])
  const expected = new Map([
    ...expectedMarkdown,
    ...renderDerivedDiagramFiles(analysis.corpus),
    ...renderFamilyDiagramFiles(analysis.corpus, sources),
    ...visuals.outputs,
  ])
  const linkFindings = derivedLinkFindings(files, expectedMarkdown)
  if (linkFindings.length > 0) return { findings: linkFindings }
  const sectionDiagnostics = lintSectionReferences(
    {
      files: [
        ...files.filter(
          (file) => !file.path.startsWith('docs/derived/') && !overviews.has(file.path.replace(/\\/g, '/')),
        ),
        ...[...expectedMarkdown].map(([path, content]) => ({ path, content })),
      ],
    },
    true,
  )
  if (sectionDiagnostics.length > 0) return { findings: sectionDiagnostics.map(formatDiagnostic) }
  return { expected, overviews, sources }
}

function unexpectedOutputFindings(
  expected: ReadonlyMap<string, string>,
  actualOutputs: ReadonlyMap<string, string>,
): readonly string[] {
  return [...actualOutputs.keys()]
    .filter((path) => !expected.has(path))
    .toSorted()
    .map((path) => `${path}: unexpected generated documentation file; remove or relocate it.`)
}

/** Compares rendered outputs with the files on disk; unexpected files are reported before stale or missing ones. */
export function checkDerivedOutputs(
  outputs: DerivedOutputs,
  actualOutputs: ReadonlyMap<string, string>,
): readonly string[] {
  const unexpected = unexpectedOutputFindings(outputs.expected, actualOutputs)
  if (unexpected.length > 0) return unexpected
  const actual = new Map([
    ...actualOutputs,
    ...[...outputs.overviews.keys()].map((path) => [path, outputs.sources.get(path) ?? ''] as const),
  ])
  return derivedOutputFindings(outputs.expected, actual)
}

export async function runDerivedDocumentation(
  files: readonly SourceFile[],
  arguments_: readonly string[],
  io: DerivedDocsIO,
  formatterConfig: FormatterConfig = {},
  contentFiles?: readonly SourceFile[],
  wordBudgets?: WordBudgets,
  visualSources?: VisualSources,
): Promise<0 | 1 | 2> {
  const mode = arguments_[0]
  if (arguments_.length !== 1 || (mode !== 'generate' && mode !== 'check')) {
    io.writeError('Derived documentation command requires exactly one argument: generate or check.')
    return 2
  }
  try {
    const rendered = await renderDerivedOutputs(files, formatterConfig, contentFiles, wordBudgets, visualSources)
    if ('findings' in rendered) {
      for (const finding of rendered.findings) io.writeError(finding)
      return 1
    }
    if (mode === 'generate') {
      const unexpected = unexpectedOutputFindings(rendered.expected, io.actualOutputs)
      if (unexpected.length > 0) {
        for (const finding of unexpected) io.writeError(finding)
        return 1
      }
      await io.writeOutputs(rendered.expected)
      return 0
    }
    const findings = checkDerivedOutputs(rendered, io.actualOutputs)
    for (const finding of findings) io.writeError(finding)
    return findings.length === 0 ? 0 : 1
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    io.writeError(`Derived documentation command failed: ${message}`)
    return 2
  }
}

async function collectOutputFiles(root: string, directory: string): Promise<ReadonlyMap<string, string>> {
  let entries
  try {
    entries = await readdir(directory, { withFileTypes: true })
  } catch (error: unknown) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') return new Map()
    throw error
  }
  const output = new Map<string, string>()
  for (const entry of entries) {
    const path = resolve(directory, entry.name)
    if (entry.isDirectory()) {
      for (const [childPath, content] of await collectOutputFiles(root, path)) output.set(childPath, content)
    } else if (entry.isFile()) {
      output.set(relative(root, path).replace(/\\/g, '/'), await readFile(path, 'utf8'))
    }
  }
  return output
}

async function main(): Promise<void> {
  const root = process.cwd()
  const docsDirectory = resolve(root, 'docs')
  const outputDirectory = resolve(root, 'docs', 'derived')
  const [files, contentFiles, derivedOutputs, diagramOutputs, visualOutputs, formatterConfig] = await Promise.all([
    collectDocumentationFiles(root, docsDirectory),
    collectContentFiles(root),
    collectOutputFiles(root, outputDirectory),
    collectOutputFiles(root, resolve(root, IMAGES_DIRECTORY)),
    collectOutputFiles(root, resolve(root, VISUALS_DIRECTORY)),
    loadFormatterConfig(root),
  ])
  const actualOutputs = new Map([...derivedOutputs, ...diagramOutputs, ...visualOutputs])
  process.exitCode = await runDerivedDocumentation(
    files,
    process.argv.slice(2),
    {
      actualOutputs,
      writeOutputs: async (outputs) => {
        await mkdir(outputDirectory, { recursive: true })
        await Promise.all(
          [...outputs].map(async ([path, content]) => {
            const absolutePath = resolve(root, path)
            await mkdir(dirname(absolutePath), { recursive: true })
            await writeFile(absolutePath, content, 'utf8')
          }),
        )
      },
      writeError: console.error,
    },
    formatterConfig,
    contentFiles,
    await readWordBudgets(root),
    { names: await drawingNames(root), load: (name) => loadDrawing(root, name) },
  )
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : undefined
if (invokedPath === fileURLToPath(import.meta.url)) {
  try {
    await main()
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`Derived documentation command failed: ${message}`)
    process.exitCode = 2
  }
}
