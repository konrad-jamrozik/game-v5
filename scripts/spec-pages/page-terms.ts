import type { Element, ElementContent, RootContent } from 'hast'

import { escapeXml } from '../../visuals/kit/canvas.ts'
import { TEXT_LOOKS } from '../../visuals/kit/look.ts'
import { FAMILY_ORDER } from '../spec-linter/overviews.ts'
import {
  capitalizedTerms,
  definitionsByForm,
  mask,
  namePattern,
  normalizeTerm,
  ordinaryWords,
  prosePattern,
  startsSentence,
  termForms,
  type MentionSpecification,
  type TermDefinition,
} from '../spec-linter/term-mentions.ts'

/**
 * Makes every mention of a Glossary term on a Specification page a link to the term's Glossary, with the definition as
 * its tooltip. The Markdown holds such a link at the first mention only, so that it stays readable.
 */

/** The formula by which the game works out what a term names. */
export interface TermFormula {
  readonly text: string
  /** Where it stands: the path of the document, and the address in it. */
  readonly path: string
  readonly anchor: string
}

export interface PageTerm extends TermDefinition {
  /** The definition without its formatting. */
  readonly definition: string
  readonly formula: TermFormula | undefined
}

/** What the tooltip of a term says. */
export const tipOf = ({ definition, formula }: PageTerm): string =>
  formula === undefined ? definition : `${definition}\n\nFormula: ${formula.text}`

/** What a row tells, without a letter that stands for it, and without what is said about it after a colon. */
const bareLabel = (label: string): string =>
  normalizeTerm(label.replace(/^\S{1,3}, (?:the|their) /, '').replace(/:.*$/, ''))

/**
 * Finds the formula of a term among all rows that hold one: the row that is named like the term, or else the one that
 * tells it of somebody, e.g. "Combat rating of a Combatant".
 */
export function formulasOfTerms(
  rows: readonly { readonly label: string; readonly formula: string; readonly slug: string }[],
  path: string,
): (term: string) => TermFormula | undefined {
  const formulas = rows
    .filter(({ formula }) => formula.startsWith('='))
    .map(({ label, formula, slug }) => ({ name: bareLabel(label), found: { text: formula, path, anchor: slug } }))
  return (term) => {
    const name = normalizeTerm(term)
    const ofSomebody = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} of an? \\w+$`)
    return (formulas.find((each) => each.name === name) ?? formulas.find((each) => ofSomebody.test(each.name)))?.found
  }
}

interface Mention {
  readonly start: number
  readonly end: number
  readonly term: PageTerm
}

/** The documents that name each concept by its term only. Any other one, e.g. a brief, may use a word in its own way. */
const HELD_TO_TERMS = /^docs\/(?:specs|derived)\//

/** What follows a verb that opens a sentence, but hardly ever a noun, e.g. in "Lead a team" or "Aim at them". */
const TAKES_AN_OBJECT =
  /^\s+(?:the|an?|it|its|them|their|each|every|one|this|that|these|those|what|which|whether|how|all|any|no|only|more|at|to|into|up|down|off|out|back)\b/

/** All terms, and how to tell a mention of one of them from an ordinary word or from the name of a specification. */
export class PageTerms {
  readonly #byForm: ReadonlyMap<string, PageTerm>
  readonly #pattern: RegExp | undefined
  readonly #names: RegExp | undefined
  readonly #ordinary: ReadonlySet<string>
  /** For each specification, the terms that are no ordinary words in it. */
  readonly #capitalized: ReadonlyMap<string, ReadonlySet<string>>

  constructor(specifications: readonly MentionSpecification[], terms: readonly PageTerm[]) {
    this.#byForm = definitionsByForm(terms)
    this.#pattern = prosePattern(specifications, terms)
    this.#ordinary = ordinaryWords(specifications, terms)
    this.#capitalized = new Map(specifications.map((each) => [each.path, capitalizedTerms(each, terms)]))
    // The words of a title are no mentions, e.g. "Campaign" in "Campaign State", unless the title is a term or its plural.
    const spellings = new Set(
      terms.flatMap(({ term }) => termForms(term).flatMap((form) => [form, `${form}s`, `${form}es`])),
    )
    this.#names = namePattern(
      [...specifications.map(({ title }) => title), ...FAMILY_ORDER].filter((name) => !spellings.has(name)),
    )
  }

  /** The term that a whole text names, e.g. the text of a link, without regard to capitals. */
  named(text: string): PageTerm | undefined {
    const spelling = normalizeTerm(text.trim())
    return (
      this.#byForm.get(spelling) ??
      this.#byForm.get(spelling.replace(/s$/, '')) ??
      this.#byForm.get(spelling.replace(/es$/, ''))
    )
  }

  /**
   * Every mention in `text`, which stands after `before` in the document at `path`. A capitalized one-word term that
   * opens a sentence may be an ordinary word, e.g. "Turn the page", and is a mention only where that is unlikely.
   */
  mentions(text: string, before: string, path: string): readonly Mention[] {
    if (this.#pattern === undefined || !HELD_TO_TERMS.test(path)) return []
    const searched = this.#names === undefined ? text : mask(text, this.#names)
    return [...searched.matchAll(this.#pattern)].flatMap((match) => {
      const spelling = match[1] ?? ''
      const term = this.#byForm.get(normalizeTerm(spelling))
      if (term === undefined) return []
      const start = match.index
      const end = start + match[0].length
      const isOneWord = !/\s/.test(spelling) && /^\p{Lu}/u.test(spelling)
      if (isOneWord && startsSentence(before + text, before.length + start)) {
        const isWholeText = before === '' && text.trim() === match[0]
        const isTerm =
          !this.#ordinary.has(term.term) ||
          this.#capitalized.get(path)?.has(term.term) === true ||
          (isWholeText && term.ownerPath === path)
        if (!isTerm || TAKES_AN_OBJECT.test(text.slice(end))) return []
      }
      return [{ start, end, term }]
    })
  }
}

/** The elements that begin a text of their own. */
const BLOCKS: ReadonlySet<string> = new Set([
  'p',
  'li',
  'td',
  'th',
  'dt',
  'dd',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'b',
  'span',
])
/** The elements whose words are no mentions: a link leads elsewhere already, and a click on a summary opens it. */
const SKIPPED: ReadonlySet<string> = new Set(['a', 'code', 'pre', 'summary'])

export interface LinkingOptions {
  readonly terms: PageTerms
  /** The path of the document. */
  readonly path: string
  /** The URL on the page of the Glossary that defines a term. */
  readonly urlOf: (term: PageTerm) => string
  /** The URL on the page of an address in another document. */
  readonly urlOfPlace: (path: string, anchor: string) => string
}

/** Links every mention of a term on one page, in the order in which a reader comes to it. */
export class TermLinker {
  readonly #options: LinkingOptions
  /** What the reader has read of the present sentence, up to the text that is looked at. */
  #before = ''
  #inGlossary = false
  /** The anchor of the heading that is looked at; it does not lead to itself. */
  #anchor: unknown
  /** The term whose row of the Glossary is looked at; a definition does not lead to itself. */
  #defined: PageTerm | undefined

  constructor(options: LinkingOptions) {
    this.#options = options
  }

  /** The content of the page with a link at every mention that has none. Drawings stay as they are. */
  link(node: RootContent): RootContent[] {
    if (node.type === 'text') return this.#text(node.value)
    if (node.type !== 'element') return [node]
    return [this.#element(node)]
  }

  #children(node: Element): Element {
    return { ...node, children: node.children.flatMap((child): ElementContent[] => this.#content(child)) }
  }

  #content(node: ElementContent): ElementContent[] {
    if (node.type === 'text') return this.#text(node.value)
    return node.type === 'element' ? [this.#element(node)] : [node]
  }

  #element(node: Element): Element {
    if (node.tagName === 'h2') this.#inGlossary = textOf(node).startsWith('Glossary')
    if (BLOCKS.has(node.tagName)) {
      this.#before = ''
      this.#anchor = node.properties['id']
    }
    if (SKIPPED.has(node.tagName)) {
      const text = textOf(node)
      this.#before += text
      // Whatever names a term explains it, also where a click on it does something else.
      const term = node.tagName === 'a' || node.tagName === 'summary' ? this.#options.terms.named(text) : undefined
      if (term === undefined || node.properties['dataTip'] !== undefined) return node
      return { ...node, properties: { ...node.properties, dataTip: tipOf(term) } }
    }
    if (!this.#inGlossary || node.tagName !== 'tr') return this.#children(node)
    return this.#glossaryRow(node)
  }

  /** The first cell of a row names the term itself, and Prohibited synonyms are words to avoid. */
  #glossaryRow(row: Element): Element {
    const [first, ...others] = row.children
    if (first?.type !== 'element' || first.properties['scope'] !== 'row') return row
    this.#defined = this.#options.terms.named(textOf(first))
    const cells = others.map((cell) =>
      cell.type === 'element' && cell.properties['dataLabel'] !== 'Prohibited synonyms' ? this.#element(cell) : cell,
    )
    const formula = this.#defined?.ownerPath === this.#options.path ? this.#defined.formula : undefined
    this.#defined = undefined
    const [definition, ...rest] = cells
    if (formula === undefined || definition?.type !== 'element') return { ...row, children: [first, ...cells] }
    return { ...row, children: [first, this.#withFormula(definition, formula), ...rest] }
  }

  /** The definition of a term with the formula by which the game works it out below it. */
  #withFormula(definition: Element, { text, path, anchor }: TermFormula): Element {
    const link: Element = {
      type: 'element',
      tagName: 'a',
      properties: { href: this.#options.urlOfPlace(path, anchor) },
      children: [{ type: 'text', value: 'Formula' }],
    }
    const line: Element = {
      type: 'element',
      tagName: 'div',
      properties: { className: ['formula'] },
      children: [link, { type: 'text', value: ` ${text}` }],
    }
    return { ...definition, children: [...definition.children, line] }
  }

  #mentions(text: string, before: string): readonly Mention[] {
    const { terms, path } = this.#options
    return terms
      .mentions(text, before, path)
      .filter(({ term }) => term !== this.#defined && !(term.ownerPath === path && term.anchor === this.#anchor))
  }

  #text(text: string): (Element | { type: 'text'; value: string })[] {
    const result: (Element | { type: 'text'; value: string })[] = []
    let end = 0
    for (const mention of this.#mentions(text, this.#before)) {
      if (mention.start > end) result.push({ type: 'text', value: text.slice(end, mention.start) })
      result.push({
        type: 'element',
        tagName: 'a',
        properties: {
          href: this.#options.urlOf(mention.term),
          className: ['term'],
          dataTip: tipOf(mention.term),
        },
        children: [{ type: 'text', value: text.slice(mention.start, mention.end) }],
      })
      end = mention.end
    }
    if (end < text.length) result.push({ type: 'text', value: text.slice(end) })
    this.#before += text
    return result
  }

  /** The `<svg>` element of a drawing with a link at every mention in its texts, also one that runs over two lines. */
  drawing(markup: string): string {
    const lines = linesOf(markup)
    let result = ''
    let end = 0
    let index = 0
    while (index < lines.length) {
      let next = index + 1
      while (next < lines.length && continues(lines[next - 1], lines[next])) next += 1
      const group = lines.slice(index, next)
      const text = group.map((line) => line.text).join(' ')
      const mentions = this.#mentions(text, '')
      let offset = 0
      for (const line of group) {
        result += markup.slice(end, line.start) + this.#line(line.text, offset, mentions)
        end = line.end
        offset += line.text.length + 1
      }
      index = next
    }
    if (end === 0) return markup
    // Whoever cannot see the drawing can still reach what is inside of a group, but not what is inside of an image.
    return (result + markup.slice(end)).replace(' role="img"', ' role="group"')
  }

  /** The text of one line, whose first character is at `offset` of the text that `mentions` were found in. */
  #line(text: string, offset: number, mentions: readonly Mention[]): string {
    let result = ''
    let end = 0
    for (const mention of mentions) {
      const from = Math.max(0, mention.start - offset)
      const to = Math.min(text.length, mention.end - offset)
      if (from >= to) continue
      const href = escapeXml(this.#options.urlOf(mention.term))
      const tip = escapeXml(tipOf(mention.term))
      result += `${escapeXml(text.slice(end, from))}<a class="term" href="${href}" data-tip="${tip}">${escapeXml(text.slice(from, to))}</a>`
      end = to
    }
    return result + escapeXml(text.slice(end))
  }
}

interface Line {
  /** The names of its styles, e.g. "v-smallBody v-middle". */
  readonly style: string
  readonly x: number
  readonly y: number
  readonly text: string
  /** Where the content of its element begins and ends in the markup. */
  readonly start: number
  readonly end: number
}

function linesOf(markup: string): readonly Line[] {
  return [...markup.matchAll(/(<text class="([^"]*)" x="([\d.-]+)" y="([\d.-]+)"[^>]*>)([^<]*)<\/text>/g)].map(
    ([, open = '', style = '', x, y, content = ''], index, all) => {
      const start = (all[index]?.index ?? 0) + open.length
      return { style, x: Number(x), y: Number(y), text: unescapeXml(content), start, end: start + content.length }
    },
  )
}

/** Whether `line` goes on with the text of `before`, i.e. stands directly below it and looks the same. */
function continues(before: Line | undefined, line: Line | undefined): boolean {
  if (before === undefined || line === undefined || before.style !== line.style || before.x !== line.x) return false
  const [name] = line.style.replace(/\bv-/g, '').split(' ')
  const size = Object.entries(TEXT_LOOKS).find(([style]) => style === name)?.[1].size ?? 0
  const down = line.y - before.y
  return down > 0 && down < size * 1.6
}

export function unescapeXml(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
}

function textOf(node: ElementContent | Element): string {
  if (node.type === 'text') return node.value
  return node.type === 'element' ? node.children.map(textOf).join('') : ''
}
