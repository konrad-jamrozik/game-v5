interface Window {
  /** The title and the anchor of each heading, by the path of its page, as `look/headings.js` tells them. */
  headingsOfPages?: Record<string, [title: string, slug: string][]>
}
