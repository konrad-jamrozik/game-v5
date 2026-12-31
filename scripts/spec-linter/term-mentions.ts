import type { Link, Text } from 'mdast'
import type { Node } from 'unist'

import {
  headingText,
  isHeading,
  isLink,
  isParent,
  isTable,
  type ParsedDocument,
  tableRows,
  textOf,
} from './markdown.ts'
import { FAMILY_KIND, FAMILY_ORDER } from './overviews.ts'
import { decodeUrlPart, isExternalUrl, resolvePath, splitUrl } from './paths.ts'
import type { SpecificationFamily } from './types.ts'

/**
 * Finds, in each specification's rule text, the first mention of every Glossary term another specification owns. That
 * mention must link to the term's Glossary group in its owning specification, and each such mention makes the
 * specification reference the owner. Rule text excludes the Overview, sections titled as examples,
 * and examples introduced with "e.g.". A term spelled like its owner's title names that specification, e.g.
 * "GDRs", so it points to the specification rather than using a term of it, and does not count.
 */

export interface MentionSpecification {
  readonly path: string
  readonly title: string
  readonly family: SpecificationFamily
  readonly document: ParsedDocument
}

export interface TermDefinition {
  readonly term: string
  readonly ownerPath: string
  /** The anchor a link to the term uses: its Glossary group heading, or the Glossary heading. */
  readonly anchor: string
}

export interface TermMention {
  readonly specificationPath: string
  readonly term: string
  readonly ownerPath: string
  readonly anchor: string
  readonly line: number
  readonly column: number
  /** Source offsets of the mention, for rewriting it into a link; absent when the text cannot be mapped to source. */
  readonly start: number | undefined
  readonly end: number | undefined
  /** The mention as written, e.g. "Agents". */
  readonly text: string
  /** How the mention is linked: to the owner at the right anchor, to the owner elsewhere, or not at all. */
  readonly link: 'correct' | 'other anchor' | 'none'
  /** Source offsets of the existing link that holds the mention, when it is linked. */
  readonly linkStart: number | undefined
  readonly linkEnd: number | undefined
}

/** Top-level sections that are not rule text. */
const SKIPPED_SECTIONS: ReadonlySet<string> = new Set(['Overview'])

/** Headings of sections that hold only examples. */
const EXAMPLE_SECTION = /^(?:Examples?|Worked examples?)\b/i

/** An example introduced with "e.g.": up to the end of its sentence, its table cell, its paragraph, or its list item. */
const EXAMPLE_CLAUSE = /\be\.g\.[\s\S]*?(?=[.!?](?:\s|$)|\||\n\s*\n|\n\s*[-*+]\s|$)/gi

/**
 * A block that opens with "e.g." is one example, however many sentences it runs to; one labeled as informative
 * rationale explains a choice and states no rule.
 */
const OPENS_WITH_EXAMPLE = /^(?:[-*+]\s+|\d+\.\s+)?[*_]*(?:e\.g\.|Informative rationale)/i

/** Where a link leads, e.g. "](agents-spec.md#growth)", whose words nobody reads. */
const LINK_TARGET = /\]\([^()\s]*/g

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function normalizeTerm(value: string): string {
  return value.toLocaleLowerCase('en-US').replace(/\s+/g, ' ')
}

/**
 * The spellings that mention a term: the term itself, or for a term written with its abbreviation, e.g.
 * "Game Data Record (GDR)", either the full name or the abbreviation. A term that opens with what it is one of, e.g.
 * "Combat mode – Averages", is also mentioned by the rest of it alone, e.g. "Averages". A plural is a spelling of its own
 * where it is more than the term with "s" or "es", e.g. "Enemies".
 */
export function termForms(term: string): readonly string[] {
  const abbreviated = /^(.+?)\s+\((.+)\)$/.exec(term)
  const short = /^.+? – (.+)$/.exec(term)?.[1]
  const forms =
    abbreviated?.[1] && abbreviated[2] ? [abbreviated[1], abbreviated[2]] : [term, ...(short ? [short] : [])]
  return forms.flatMap((form) => (/[^aeiou]y$/.test(form) ? [form, form.replace(/y$/, 'ies')] : [form]))
}

/** Replaces each match of a pattern with spaces, keeping every other character where it was. */
export function mask(text: string, pattern: RegExp): string {
  return text.replace(pattern, (match) => ' '.repeat(match.length))
}

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ')
}

function isText(node: Node): node is Text {
  return node.type === 'text'
}

/**
 * Maps a range of a text node's value to source offsets. The value can differ from the source, e.g. a list item's
 * continuation lines lose their indentation and escapes lose their backslash, so the two are aligned character by
 * character, skipping source characters the value does not contain. Returns undefined when they cannot be aligned.
 */
function sourceRange(
  content: string,
  sourceStart: number,
  value: string,
  start: number,
  end: number,
): { readonly start: number; readonly end: number } | undefined {
  let source = sourceStart
  let mapped: number | undefined
  for (let index = 0; index < end; index += 1) {
    while (source < content.length && content[source] !== value[index]) source += 1
    if (source >= content.length) return undefined
    if (index === start) mapped = source
    source += 1
  }
  if (mapped === undefined) return undefined
  return collapseWhitespace(content.slice(mapped, source)) === collapseWhitespace(value.slice(start, end))
    ? { start: mapped, end: source }
    : undefined
}

/**
 * Whether source offset `start` begins a sentence, a list item, or a table cell. Emphasis markers and whitespace before
 * it are ignored, e.g. in "**Fixed:** The".
 */
export function startsSentence(content: string, start: number): boolean {
  const raw = content.slice(Math.max(0, start - 200), start)
  // A blank line before the text starts a new paragraph.
  if (/\n[ \t]*\n[\s*_]*$/.test(raw)) return true
  const before = raw.replace(/[\s*_]+$/, '')
  return before === '' || /[.!?:|]$/.test(before) || /(?:^|\n)\s*(?:[-+]|\d+\.)$/.test(before)
}

/** One pattern for names that are written exactly like this, longest first. */
export function namePattern(names: readonly string[]): RegExp | undefined {
  if (names.length === 0) return undefined
  const alternatives = names.toSorted((left, right) => right.length - left.length).map(escapeRegExp)
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:${alternatives.join('|')})(?![\\p{L}\\p{N}])`, 'gu')
}

/**
 * One pattern for all terms, longest first so a longer term wins over a term it contains. A lowercase term may start a
 * sentence capitalized; a capitalized term must keep its capital. A plural "s" or "es" may follow.
 */
function termPattern(terms: readonly string[]): RegExp | undefined {
  if (terms.length === 0) return undefined
  const alternatives = terms
    .toSorted((left, right) => right.length - left.length)
    .map((term) => {
      const first = term[0] ?? ''
      const rest = escapeRegExp(term.slice(1)).replace(/ /g, '\\s+')
      return first === first.toLowerCase() && first !== first.toUpperCase()
        ? `[${first}${first.toUpperCase()}]${rest}`
        : escapeRegExp(first) + rest
    })
  return new RegExp(`(?<![\\p{L}\\p{N}])(${alternatives.join('|')})(?:s|es)?(?![\\p{L}\\p{N}])`, 'gu')
}

function lowerFirst(value: string): string {
  return (value[0]?.toLowerCase() ?? '') + value.slice(1)
}

interface SpellingCount {
  lower: number
  upper: number
}

/**
 * How often the specifications write each term with a lowercase and with a capital first letter, or, with `ownOnly`, how
 * often its owner does. Uses that open a sentence, and uses inside a longer term, e.g. "state" inside "Campaign state",
 * inside a name written with underscores, or inside the target of a link, are not counted.
 */
function countSpellings(
  specifications: readonly MentionSpecification[],
  byForm: ReadonlyMap<string, TermDefinition>,
  { ownOnly }: { readonly ownOnly: boolean },
): ReadonlyMap<string, SpellingCount> {
  const anyCase = termPattern([...byForm.keys()])
  const counts = new Map<string, SpellingCount>()
  if (!anyCase) return counts
  for (const specification of specifications) {
    const content = mask(specification.document.content, LINK_TARGET)
    for (const match of content.matchAll(anyCase)) {
      const definition = byForm.get(normalizeTerm(match[1] ?? ''))
      if (definition === undefined || (ownOnly && definition.ownerPath !== specification.path)) continue
      if (startsSentence(content, match.index)) continue
      // A word of a name written with underscores, e.g. "advance" in `advance_caution`, is no use of the term.
      const end = match.index + match[0].length
      if (/[\p{L}\p{N}]_$/u.test(content.slice(0, match.index)) || /^_[\p{L}\p{N}]/u.test(content.slice(end, end + 2)))
        continue
      const count = counts.get(definition.term) ?? { lower: 0, upper: 0 }
      if (/^\p{Ll}/u.test(match[0])) count.lower += 1
      else count.upper += 1
      counts.set(definition.term, count)
    }
  }
  return counts
}

/**
 * The terms written in prose with a lowercase first letter, e.g. "current health", although a Glossary table starts
 * every term with a capital. A term of several words is one of them when its owner's own text writes it lowercase more
 * often than capitalized; a one-word term, when at least five times as often. Every other term keeps its capital, so
 * that ordinary words, e.g. "turn", are not read as the term "Turn".
 */
function lowercaseTerms(
  specifications: readonly MentionSpecification[],
  definitions: readonly TermDefinition[],
  byForm: ReadonlyMap<string, TermDefinition>,
): ReadonlySet<string> {
  const counts = countSpellings(specifications, byForm, { ownOnly: true })
  return new Set(
    definitions
      .filter((definition) => {
        const count = counts.get(definition.term)
        if (count === undefined) return false
        // A one-word term may also be an ordinary word, e.g. "state", so its owner must write it lowercase far more often.
        return /\s/.test(definition.term) ? count.lower > count.upper : count.lower >= 5 * Math.max(count.upper, 1)
      })
      .map((definition) => definition.term),
  )
}

/**
 * The one-word terms that are ordinary words more often than terms, e.g. "Step", because the specifications mostly write
 * them with a lowercase first letter.
 */
export function ordinaryWords(
  specifications: readonly MentionSpecification[],
  definitions: readonly TermDefinition[],
): ReadonlySet<string> {
  const counts = countSpellings(specifications, definitionsByForm(definitions), { ownOnly: false })
  return new Set([...counts].flatMap(([term, { lower, upper }]) => (!/\s/.test(term) && lower > upper ? [term] : [])))
}

/** The terms that a specification writes with a capital first letter only, so that it never means the ordinary word. */
export function capitalizedTerms(
  specification: MentionSpecification,
  definitions: readonly TermDefinition[],
): ReadonlySet<string> {
  const counts = countSpellings([specification], definitionsByForm(definitions), { ownOnly: false })
  return new Set([...counts].flatMap(([term, { lower }]) => (lower === 0 ? [term] : [])))
}

/** Each term by each of its spellings, without regard to capitals. */
export function definitionsByForm<Definition extends TermDefinition>(
  definitions: readonly Definition[],
): ReadonlyMap<string, Definition> {
  return new Map(
    definitions.flatMap((definition) =>
      termForms(definition.term).map((form) => [normalizeTerm(form), definition] as const),
    ),
  )
}

/** The pattern that finds every term as prose writes it. Its first group is the spelling without the plural. */
export function prosePattern(
  specifications: readonly MentionSpecification[],
  definitions: readonly TermDefinition[],
): RegExp | undefined {
  const lowercase = lowercaseTerms(specifications, definitions, definitionsByForm(definitions))
  return termPattern(
    definitions.flatMap(({ term }) => termForms(term).map((form) => (lowercase.has(term) ? lowerFirst(form) : form))),
  )
}

interface LinkContext {
  readonly path: string | undefined
  readonly anchor: string | undefined
  readonly node: Link
}

export function findFirstMentions(
  specifications: readonly MentionSpecification[],
  definitions: readonly TermDefinition[],
): readonly TermMention[] {
  const titleByPath = new Map(specifications.map((specification) => [specification.path, specification.title]))
  const byForm = definitionsByForm(definitions)
  const spellings = new Set(definitions.flatMap((definition) => termForms(definition.term)))
  // A title or Family name spelled differently from every term names a specification or a Family, e.g. "Campaign
  // State" is not the term "State", and "Autopilot AIs" is not the plural of the term "Autopilot AI".
  const titles = [...specifications.map((specification) => specification.title), ...FAMILY_ORDER].filter(
    (title) => !spellings.has(title),
  )
  const titlePattern = namePattern(titles)
  const kindByPath = new Map(
    specifications.map((specification) => [specification.path, FAMILY_KIND[specification.family]]),
  )
  const pattern = prosePattern(specifications, definitions)
  // The anchors that land in an owner's Glossary; any other anchor of the owner is one of its sections.
  const glossaryAnchors = new Map<string, Set<string>>()
  for (const definition of definitions) {
    const anchors = glossaryAnchors.get(definition.ownerPath) ?? new Set<string>(['glossary'])
    anchors.add(definition.anchor)
    glossaryAnchors.set(definition.ownerPath, anchors)
  }
  if (!pattern) return []
  const mentions: TermMention[] = []

  for (const specification of specifications) {
    const kind = FAMILY_KIND[specification.family]
    const seen = new Set<string>()
    const { content } = specification.document
    let examples: { start: number; end: number }[] = []
    const inExample = (offset: number): boolean => examples.some((range) => offset >= range.start && offset < range.end)

    const linkContext = (node: Link): LinkContext => {
      if (isExternalUrl(node.url)) return { path: undefined, anchor: undefined, node }
      const parts = splitUrl(node.url)
      const path = decodeUrlPart(parts.path)
      return {
        path: path ? resolvePath(specification.path, path) : specification.path,
        anchor: parts.fragment ? (decodeUrlPart(parts.fragment) ?? parts.fragment) : undefined,
        node,
      }
    }

    const scanText = (node: Text, link: LinkContext | undefined): void => {
      const nodeStart = node.position?.start.offset
      const text = titlePattern ? mask(node.value, titlePattern) : node.value
      for (const match of text.matchAll(pattern)) {
        const definition = byForm.get(normalizeTerm(match[1] ?? ''))
        if (!definition) continue
        const key = definition.term
        if (seen.has(key) || definition.ownerPath === specification.path) continue
        // Specifications outside Governance follow the Governance conventions without linking their terms.
        if (kindByPath.get(definition.ownerPath) === 'Governance' && kind !== 'Governance') continue
        if (link && link.path !== definition.ownerPath) continue
        // A link to the owner as a whole or to one of its sections names that document or section, not the term, e.g.
        // "[Killed and Incapacitated](…)"; only a link into the owner's Glossary is a term link.
        if (link && (link.anchor === undefined || !glossaryAnchors.get(definition.ownerPath)?.has(link.anchor)))
          continue
        const range =
          nodeStart === undefined
            ? undefined
            : sourceRange(content, nodeStart, node.value, match.index, match.index + match[0].length)
        // A capitalized one-word term opening a sentence may be an ordinary word, e.g. "State what…"; it does not count.
        const oneCapitalizedWord = !/\s/.test(match[1] ?? '') && /^\p{Lu}/u.test(match[1] ?? '')
        if (oneCapitalizedWord && range && startsSentence(content, range.start)) continue
        if (range && inExample(range.start)) continue
        // A term spelled like its owner's title points to that specification instead of using a term of it.
        if (definition.term === titleByPath.get(definition.ownerPath)) continue
        seen.add(key)
        const before = node.value.slice(0, match.index)
        const lineBreaks = before.split('\n').length - 1
        mentions.push({
          specificationPath: specification.path,
          term: definition.term,
          ownerPath: definition.ownerPath,
          anchor: definition.anchor,
          line: (node.position?.start.line ?? 1) + lineBreaks,
          column:
            lineBreaks === 0
              ? (node.position?.start.column ?? 1) + match.index
              : match.index - before.lastIndexOf('\n'),
          start: range?.start,
          end: range?.end,
          text: match[0],
          link: !link ? 'none' : link.anchor === definition.anchor ? 'correct' : 'other anchor',
          linkStart: link?.node.position?.start.offset,
          linkEnd: link?.node.position?.end.offset,
        })
      }
    }

    const walk = (node: Node, link: LinkContext | undefined): void => {
      if (node.type === 'inlineCode' || node.type === 'code' || node.type === 'html') return
      if (isLink(node)) {
        for (const child of node.children) walk(child, linkContext(node))
        return
      }
      if (isText(node)) {
        scanText(node, link)
        return
      }
      if (isParent(node)) for (const child of node.children) walk(child, link)
    }

    let started = false
    let skipping = false
    let inGlossary = false
    let exampleDepth = 0
    // A paragraph that opens with "e.g." and ends with a colon introduces the block after it as the same example.
    let introducedExample = false
    for (const child of specification.document.children) {
      const introduced = introducedExample
      introducedExample = false
      if (isHeading(child)) {
        if (exampleDepth > 0 && child.depth <= exampleDepth) exampleDepth = 0
        if (child.depth === 1) {
          // The first H1 is the title; it and the metadata table below it name no terms.
          skipping = !started || SKIPPED_SECTIONS.has(headingText(child))
          started = true
          inGlossary = headingText(child) === 'Glossary'
        } else if (EXAMPLE_SECTION.test(headingText(child))) {
          exampleDepth = child.depth
        }
        continue
      }
      if (skipping || exampleDepth > 0 || introduced) continue
      examples = []
      if (child.position) {
        const start = child.position.start.offset ?? 0
        const source = content.slice(start, child.position.end.offset)
        if (OPENS_WITH_EXAMPLE.test(source)) {
          examples.push({ start, end: start + source.length })
          introducedExample = child.type === 'paragraph' && source.trimEnd().endsWith(':')
        }
        for (const match of source.matchAll(EXAMPLE_CLAUSE)) {
          examples.push({ start: start + match.index, end: start + match.index + match[0].length })
        }
      }
      if (isTable(child) && !inGlossary) {
        // A table's header row names its columns, not terms; a column headed as an example holds only examples.
        const rows = tableRows(child)
        const exampleColumns = new Set(
          (rows[0] ?? []).flatMap((cell, index) => (EXAMPLE_SECTION.test(textOf(cell).trim()) ? [index] : [])),
        )
        for (const row of rows.slice(1)) {
          for (const [index, cell] of row.entries()) if (!exampleColumns.has(index)) walk(cell, undefined)
        }
        continue
      }
      if (inGlossary && isTable(child)) {
        // A Glossary row's Term cell names the term itself, and its Prohibited synonyms cell names words to avoid.
        for (const row of tableRows(child).slice(1)) {
          const definition = row[1]
          if (definition) walk(definition, undefined)
        }
        continue
      }
      walk(child, undefined)
    }
  }
  return mentions
}
