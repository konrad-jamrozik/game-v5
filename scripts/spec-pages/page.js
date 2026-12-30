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

/** @type {Element | undefined} */
let shown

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
 * Shows the text of `target` next to the point, and never beyond the edge of the window.
 *
 * @param {Element} target
 * @param {number} x
 * @param {number} y
 */
function showTip(target, x, y) {
  if (shown !== target) {
    hideTip()
    shown = target
    target.classList.add('on')
    markLinks(target, true)
    tip.textContent = target.getAttribute('data-tip')
  }
  const { width, height } = tip.getBoundingClientRect()
  const left = Math.min(Math.max(12, x - width / 2), window.innerWidth - width - 12)
  const above = y - height - 14
  tip.style.transform = `translate(${left}px, ${above < 8 ? y + 22 : above}px)`
  tip.style.visibility = 'visible'
}

function hideTip() {
  if (shown) {
    shown.classList.remove('on')
    markLinks(shown, false)
  }
  shown = undefined
  tip.style.visibility = 'hidden'
}

// A label of a drawing lies on the shape that it names, so the text belongs to whatever is below the pointer.
document.addEventListener('pointermove', ({ target, clientX: x, clientY: y }) => {
  const inDrawing = target instanceof Element && target.closest('svg') !== null
  const candidates = inDrawing ? document.elementsFromPoint(x, y) : [target]
  const found = candidates
    .map((candidate) => (candidate instanceof Element ? candidate.closest('[data-tip]') : null))
    .find((candidate) => candidate !== null)
  if (found) showTip(found, x, y)
  else hideTip()
})
document.addEventListener('pointerleave', hideTip)
document.addEventListener('focusin', (event) => {
  const target = event.target instanceof Element ? event.target.closest('[data-tip]') : null
  if (!target?.matches(':focus-visible')) return
  const { left, top, width } = target.getBoundingClientRect()
  showTip(target, left + width / 2, top)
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

// The search hides every specification whose title or ID does not hold the words that were typed.
const search = document.querySelector('nav input')
const groups = [...document.querySelectorAll('nav details')]
const opened = new Set(groups.filter((group) => group.hasAttribute('open')))
search?.addEventListener('input', () => {
  const words = search instanceof HTMLInputElement ? search.value.toLowerCase().split(/\s+/).filter(Boolean) : []
  for (const entry of document.querySelectorAll('nav [data-find]')) {
    const text = entry.getAttribute('data-find') ?? ''
    entry.toggleAttribute(
      'hidden',
      words.some((word) => !text.includes(word)),
    )
  }
  for (const group of groups) {
    const found = group.querySelector('[data-find]:not([hidden])') !== null
    group.toggleAttribute('hidden', !found)
    group.toggleAttribute('open', words.length > 0 ? found : opened.has(group))
  }
})
search?.addEventListener('keydown', (event) => {
  if (!(event instanceof KeyboardEvent) || event.key !== 'Enter') return
  const first = document.querySelector('nav [data-find]:not([hidden]) > a')
  if (first instanceof HTMLAnchorElement) first.click()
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
