import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm } from 'node:fs/promises'
import { basename, dirname, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { buildPages, DEFAULT_OUTPUT } from './build.ts'
import { pagePath } from './site.ts'

/**
 * Takes a picture of every drawing and every coloured table of a document, as its Specification page shows them, so
 * that whoever changed one can look at it. No check tells whether a drawing is right.
 *
 * Usage: `npm run docs:look -- <document> [--only <drawing>] [--width <pixels>]`, e.g.
 * `npm run docs:look -- balance-pass --only balance-pass-loop --width 390` for how a phone shows it. The pictures lie in
 * `dist/look` afterwards. A browser is started by the Playwright of the Implementation repo beside this one.
 */

const OUTPUT = 'dist/look'
const IMPLEMENTATION = 'game-v5-impl-web'
/** Everything on a page that this command takes a picture of. */
const SHOWN = 'main > :is(figure.drawing, .matrix, .verdicts, .cards, .gallery)'

interface Locator {
  all(): Promise<readonly Locator[]>
  getAttribute(name: string): Promise<string | null>
  screenshot(options: { readonly path: string }): Promise<unknown>
}

interface Page {
  goto(url: string): Promise<unknown>
  evaluate(expression: string): Promise<unknown>
  locator(selector: string): Locator
}

interface Browser {
  newPage(options: { readonly viewport: { readonly width: number; readonly height: number } }): Promise<Page>
  close(): Promise<void>
}

interface Playwright {
  readonly chromium: { launch(): Promise<Browser> }
}

function isPlaywright(module: unknown): module is Playwright {
  return typeof module === 'object' && module !== null && 'chromium' in module
}

/** The Playwright of the Implementation repo, which lies beside the main clone also when this is a worktree of it. */
async function loadPlaywright(root: string): Promise<Playwright> {
  const common = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd: root })
  const beside = resolve(dirname(common.toString().trim()), '..', IMPLEMENTATION)
  const path = resolve(beside, 'node_modules/playwright/index.mjs')
  if (!existsSync(path))
    throw new Error(`No Playwright in ${beside}. Clone the Implementation repo there and run npm ci.`)
  const module: unknown = await import(pathToFileURL(path).href)
  if (!isPlaywright(module)) throw new Error(`${path} is no Playwright.`)
  return module
}

/** The path of the one document that `name` means, which is a path or the name of a file without ".md". */
async function documentOf(root: string, name: string): Promise<string> {
  const wanted = name.replace(/\\/g, '/')
  const documents = (await readdir(resolve(root, 'docs'), { recursive: true }))
    .map((path) => `docs/${path.replace(/\\/g, '/')}`)
    .filter((path) => path.endsWith('.md'))
  const found = documents.filter((path) => path === wanted || basename(path, '.md') === wanted)
  const [first] = found
  if (first === undefined) throw new Error(`There is no document "${name}" under docs.`)
  if (found.length > 1) throw new Error(`"${name}" may be ${found.join(' or ')}. Name its path.`)
  return first
}

async function main(): Promise<void> {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { only: { type: 'string' }, width: { type: 'string', default: '1440' } },
  })
  const [name] = positionals
  if (name === undefined) throw new Error('Name a document, e.g. npm run docs:look -- balance-pass')
  const root = process.cwd()
  const document = await documentOf(root, name)
  const { chromium } = await loadPlaywright(root)
  const pages = resolve(root, DEFAULT_OUTPUT)
  await buildPages(root, pages)
  const output = resolve(root, OUTPUT)
  await rm(output, { recursive: true, force: true })
  await mkdir(output, { recursive: true })

  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: Number(values.width), height: 1000 } })
    await page.goto(pathToFileURL(resolve(pages, pagePath(document))).href)
    await page.evaluate('document.fonts.ready.then(() => undefined)')
    const extra = await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
    if (extra !== 0) console.log(`The page is ${String(extra)} pixels wider than the window.`)
    let count = 0
    for (const shown of await page.locator(SHOWN).all()) {
      count += 1
      const drawing = (await shown.getAttribute('id'))?.replace(/^drawing-/, '')
      if (values.only !== undefined && drawing !== values.only) continue
      const file = resolve(output, `${basename(document, '.md')}-${String(count)}-${drawing ?? 'table'}.png`)
      await shown.screenshot({ path: file })
      console.log(relative(root, file).replace(/\\/g, '/'))
    }
    if (count === 0) console.log(`${document} has no drawing and no coloured table.`)
  } finally {
    await browser.close()
  }
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : undefined
if (invokedPath === fileURLToPath(import.meta.url)) await main()
