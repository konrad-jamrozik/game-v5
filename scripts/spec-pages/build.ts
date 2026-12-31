import { existsSync } from 'node:fs'
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { collectDocumentationFiles, readWordBudgets } from '../lint-specs.ts'
import { IMAGES_DIRECTORY } from '../spec-docs/generator.ts'
import { VISUALS_DIRECTORY } from '../spec-docs/visuals.ts'
import { analyzeSpecifications } from '../spec-linter/linter.ts'
import { buildSite, FONT_FILES, HEADINGS_SCRIPT, siteStyleSheet, type Site } from './site.ts'

/**
 * Builds the HTML pages of the specifications from the files under `docs`, which must be up to date.
 *
 * Usage: `npm run docs:pages [-- <directory>]`; the directory is `dist/pages` unless another one is given.
 */

export const DEFAULT_OUTPUT = 'dist/pages'
export const STYLE_SHEET = 'look/page.css'

/** The SVG files under `directory`, by their path from `root`. */
async function collectDrawings(root: string, directory: string): Promise<ReadonlyMap<string, string>> {
  const drawings = new Map<string, string>()
  for (const entry of await readdir(resolve(root, directory), { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.svg')) continue
    const path = resolve(entry.parentPath, entry.name)
    drawings.set(relative(root, path).replace(/\\/g, '/'), await readFile(path, 'utf8'))
  }
  return drawings
}

/** Builds the pages of the repository at `root`, and writes nothing. */
export async function siteOf(root: string): Promise<Site> {
  const files = await collectDocumentationFiles(root, resolve(root, 'docs'))
  const { corpus } = analyzeSpecifications({ files, wordBudgets: await readWordBudgets(root) })
  const drawings = new Map([
    ...(await collectDrawings(root, IMAGES_DIRECTORY)),
    ...(await collectDrawings(root, VISUALS_DIRECTORY)),
  ])
  return buildSite(files, corpus, drawings)
}

/** Removes the pages of an earlier run. A directory that holds anything else stays as it is, and stops the run. */
export async function removePages(output: string): Promise<void> {
  if (!existsSync(output)) return
  if ((await readdir(output)).length > 0 && !existsSync(resolve(output, STYLE_SHEET))) {
    throw new Error(`${output} holds other files. Name a new directory, or the one of an earlier run.`)
  }
  await rm(output, { recursive: true })
}

/** Writes every page of the repository at `root` into the directory `output`, and returns the number of pages. */
export async function buildPages(root: string, output: string): Promise<number> {
  const { pages, headings, assets } = await siteOf(root)
  const here = dirname(fileURLToPath(import.meta.url))
  const texts = new Map([
    ...pages,
    [STYLE_SHEET, siteStyleSheet(await readFile(resolve(here, 'page.css'), 'utf8'))],
    [HEADINGS_SCRIPT, headings],
    ['look/page.js', await readFile(resolve(here, 'page.js'), 'utf8')],
  ])
  await removePages(output)
  for (const directory of new Set([...texts.keys()].map((path) => dirname(resolve(output, path))))) {
    await mkdir(directory, { recursive: true })
  }
  await Promise.all([...texts].map(([path, text]) => writeFile(resolve(output, path), text, 'utf8')))
  await Promise.all([
    ...FONT_FILES.map((font) =>
      cp(
        resolve(root, 'node_modules/@fontsource', font.package, 'files', font.file),
        resolve(output, 'look/fonts', font.file),
      ),
    ),
    ...[...assets].map((path) => cp(resolve(root, path), resolve(output, path.slice('docs/'.length)))),
  ])
  return pages.size
}

async function main(): Promise<void> {
  const root = process.cwd()
  const output = resolve(root, process.argv[2] ?? DEFAULT_OUTPUT)
  const count = await buildPages(root, output)
  console.log(`Built ${String(count)} pages in ${relative(root, output).replace(/\\/g, '/')}.`)
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : undefined
if (invokedPath === fileURLToPath(import.meta.url)) await main()
