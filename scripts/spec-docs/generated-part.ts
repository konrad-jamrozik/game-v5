/** A document with `lines` between its two markers, in place of what stood there. */
export function spliceGeneratedPart(
  content: string,
  path: string,
  [startMarker, endMarker]: readonly [string, string],
  lines: readonly string[],
): string {
  const normalized = content.replace(/\r\n?/g, '\n')
  const start = normalized.indexOf(startMarker)
  const end = normalized.indexOf(endMarker)
  if (start === -1 || end < start) throw new Error(`${path} is missing the markers of its generated part.`)
  return [normalized.slice(0, start + startMarker.length), '', ...lines, '', normalized.slice(end)].join('\n')
}
