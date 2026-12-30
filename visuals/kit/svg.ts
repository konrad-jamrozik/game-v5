import { escapeXml, type Drawing } from './canvas.ts'
import { COLORS, styleSheet } from './look.ts'

/** The SVG document of a drawing. Its comment tells whoever opens the file how to change it. */
export function svgDocument(drawing: Drawing, alt: string, comment: string): string {
  const width = String(drawing.width)
  const height = String(drawing.height)
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(alt)}" data-smallest-text="${String(drawing.smallestText)}">`,
    `<!-- ${comment} -->`,
    `<style>\n${styleSheet(drawing.styles)}\n</style>`,
    `<rect width="${width}" height="${height}" fill="${COLORS.ground}"/>`,
    drawing.body,
    '</svg>',
    '',
  ].join('\n')
}
