import { posix } from 'node:path'

import { escapeXml } from '../../visuals/kit/canvas.ts'

/**
 * The documents that have moved, by where they lay before. An address that somebody has kept, or that stands in a chat or on
 * an Artifact, leads on to the same place of the document as it is now.
 */
export const MOVED_DOCUMENTS: ReadonlyMap<string, string> = new Map([
  ['docs/specs/design/ui/campaign-estimator.md', 'docs/specs/design/designer-tools/campaign-estimator.md'],
])

/** The page at the old address `from`, which leads on to the page `to`, and to the same heading or row of it. */
export function movedPageHtml(from: string, to: string, title: string): string {
  const url = escapeXml(posix.relative(posix.dirname(from), to))
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeXml(title)}</title>
<script>location.replace('${url}' + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0; url=${url}"></noscript>
</head>
<body><p>This page has moved: <a href="${url}">${escapeXml(title)}</a></p></body>
</html>
`
}
