// What moves on a page: the tooltips, the search in the navigation, and the mark of the section that is being read.

const tip = document.createElement('div')
tip.id = 'tip'
tip.setAttribute('role', 'tooltip')
document.body.append(tip)

// A browser shows the title of a shape late and in small letters, so the page shows it itself.
for (const title of document.querySelectorAll('.v-tip > title')) {
  title.parentElement?.setAttribute('data-tip', title.textContent)
  title.remove()
}

/** What the tooltip is about: a term or a shape, or a term and the shape that it stands on. @type {Element[]} */
let shown = []

/** In a drawing of what depends on what, the lines of the box `target` stand out as long as its text is shown. */
function markLinks(/** @type {Element} */ target, /** @type {boolean} */ on) {
  const drawing = target.closest('svg')
  const id = target.getAttribute('data-id')
  if (drawing === null || id === null) return
  const ends = drawing.querySelectorAll(`[data-ends~="${CSS.escape(id)}"]`)
  for (const link of ends) link.classList.toggle('on', on)
  drawing.classList.toggle('pointed', on && ends.length > 0)
}

/**
 * Shows the texts of `targets` next to the point, and never beyond the edge of the window.
 *
 * @param {Element[]} targets
 * @param {number} x
 * @param {number} y
 */
function showTip(targets, x, y) {
  if (shown.length !== targets.length || targets.some((target, index) => target !== shown[index])) {
    hideTip()
    shown = targets
    for (const target of targets) {
      target.classList.add('on')
      markLinks(target, true)
    }
    tip.textContent = targets.map((target) => target.getAttribute('data-tip')).join('\n\n')
  }
  const { width, height } = tip.getBoundingClientRect()
  const left = Math.min(Math.max(12, x - width / 2), window.innerWidth - width - 12)
  const above = y - height - 14
  tip.style.transform = `translate(${left}px, ${above < 8 ? y + 22 : above}px)`
  tip.style.visibility = 'visible'
}

function hideTip() {
  for (const target of shown) {
    target.classList.remove('on')
    markLinks(target, false)
  }
  shown = []
  tip.style.visibility = 'hidden'
}

// A label of a drawing lies on the shape that it names, so the text belongs to whatever is below the pointer. A term in
// the label has a text of its own, which comes first.
document.addEventListener('pointermove', ({ target, clientX: x, clientY: y }) => {
  const inDrawing = target instanceof Element && target.closest('svg') !== null
  const candidates = inDrawing ? document.elementsFromPoint(x, y) : [target]
  const found = candidates.flatMap((candidate) =>
    candidate instanceof Element ? (candidate.closest('[data-tip]') ?? []) : [],
  )
  const [first] = found
  const below = first?.matches('a') ? found.find((candidate) => !candidate.matches('a')) : undefined
  if (first) showTip(below ? [first, below] : [first], x, y)
  else hideTip()
})
document.addEventListener('pointerleave', hideTip)
document.addEventListener('focusin', (event) => {
  const target = event.target instanceof Element ? event.target.closest('[data-tip]') : null
  if (!target?.matches(':focus-visible')) return
  const { left, top, width } = target.getBoundingClientRect()
  showTip([target], left + width / 2, top)
})
document.addEventListener('focusout', hideTip)
document.addEventListener('scroll', hideTip, { capture: true, passive: true })

const navigation = document.querySelector('nav')
const button = document.querySelector('.bar button')
button?.addEventListener('click', () => {
  const open = navigation?.classList.toggle('open') ?? false
  button.setAttribute('aria-expanded', String(open))
  window.scrollTo(0, 0)
})
navigation?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('a')) return
  navigation.classList.remove('open')
  button?.setAttribute('aria-expanded', 'false')
})

// The search finds every specification by its title and its ID, and every heading of every specification.
const search = document.querySelector('nav input')
const nothing = document.querySelector('nav .nothing')
const groups = [...document.querySelectorAll('nav details')]
const opened = new Set(groups.filter((group) => group.hasAttribute('open')))

const headingsOfPages = window.headingsOfPages ?? {}
const script = document.querySelector('script[src$="look/page.js"]')
const home = script instanceof HTMLScriptElement ? new URL('..', script.src).pathname : '/'
const entries = [...document.querySelectorAll('nav [data-find]')].map((element) => {
  const link = element.querySelector('a')
  const address = link?.href.split('#')[0] ?? ''
  const path = new URL(address, location.href).pathname.slice(home.length).replace(/(^|\/)$/, '$1index.html')
  const headings = (headingsOfPages[path] ?? []).map(([title, slug]) => ({
    title,
    text: title.toLowerCase(),
    url: `${address}#${slug}`,
  }))
  const results = document.createElement('ul')
  results.className = 'found'
  return { element, text: element.getAttribute('data-find') ?? '', headings, results }
})

function typedWords() {
  return search instanceof HTMLInputElement ? search.value.toLowerCase().split(/\s+/).filter(Boolean) : []
}

/** The headings of a specification that hold the words, alone or together with its title. */
function headingsWith(/** @type {typeof entries[number]} */ { text, headings }, /** @type {string[]} */ words) {
  const left = words.filter((word) => !text.includes(word))
  return headings.filter((heading) => (left.length > 0 ? left : words).every((word) => heading.text.includes(word)))
}

function find() {
  const words = typedWords()
  const isSearching = words.length > 0
  navigation?.classList.toggle('searching', isSearching)
  for (const entry of entries) {
    const found = isSearching ? headingsWith(entry, words) : []
    const isNamed = words.every((word) => entry.text.includes(word))
    entry.element.toggleAttribute('hidden', !isNamed && found.length === 0)
    entry.results.replaceChildren(
      ...found.map(({ title, url }) => {
        const link = document.createElement('a')
        link.href = url
        link.textContent = title
        const item = document.createElement('li')
        item.append(link)
        return item
      }),
    )
    if (found.length > 0) entry.element.append(entry.results)
    else entry.results.remove()
  }
  for (const group of groups) {
    const found = group.querySelector('[data-find]:not([hidden])') !== null
    group.toggleAttribute('hidden', !found)
    group.toggleAttribute('open', isSearching ? found : opened.has(group))
  }
  // The name of a part goes with everything below it, up to the next one.
  for (const part of document.querySelectorAll('nav h2')) {
    let isEmpty = true
    for (let next = part.nextElementSibling; next !== null && next.tagName !== 'H2'; next = next.nextElementSibling) {
      if (next.querySelector('[data-find]:not([hidden])') !== null) isEmpty = false
    }
    part.toggleAttribute('hidden', isEmpty)
  }
  nothing?.toggleAttribute('hidden', !entries.every(({ element }) => element.hasAttribute('hidden')))
}
search?.addEventListener('input', find)
// A browser that goes back to a page may fill in again what was typed there.
window.addEventListener('pageshow', find)
search?.addEventListener('keydown', (event) => {
  if (!(event instanceof KeyboardEvent) || event.key !== 'Enter') return
  const first = entries.find(({ element }) => !element.hasAttribute('hidden'))
  // Where only a heading holds the words, it is what was looked for, and not the top of its page.
  const words = typedWords()
  const isNamed = words.every((word) => first?.text.includes(word))
  const link = isNamed ? first?.element.querySelector('a') : first?.results.querySelector('a')
  link?.click()
})

// The section that is being read is the last one whose heading has passed the upper part of the window.
const links = new Map(
  [...document.querySelectorAll('nav .current li a')].map((link) => [link.getAttribute('href')?.slice(1), link]),
)
const headings = [...document.querySelectorAll('main > :is(h2, h3)')].filter((heading) => links.has(heading.id))

function markSection() {
  const passed = headings.filter((heading) => heading.getBoundingClientRect().top < window.innerHeight * 0.3)
  const current = links.get(passed.at(-1)?.id)
  for (const link of links.values()) link.classList.toggle('now', link === current)
}

document.addEventListener('scroll', markSection, { passive: true })
markSection()

/** @param {Element} element */
function topOf(element) {
  return element.getBoundingClientRect().top
}

// The navigation opens at the Family of the page, or at the page itself where the Family is long.
const page = document.querySelector('nav .current')
const family = page?.closest('details')
const site = document.querySelector('nav .site')
if (navigation && page && family && site) {
  const near = topOf(page) - topOf(family) < navigation.clientHeight / 2
  navigation.scrollTop += topOf(near ? family : page) - topOf(navigation) - site.getBoundingClientRect().height
}
