import { Canvas, type Drawing } from '../kit/canvas.ts'
import { column, nameOf, numberIn, numbersOf, type GameRecord, type VisualInput } from '../kit/input.ts'
import type { ColorName, ShapeStyle } from '../kit/look.ts'

const WIDTH = 1040
const TOP = 70
const ROW = 42
const LEFT = 24
const COMBAT_SKILL = 150
const OTHER = 470
const WHO = 740

/** The colour in which the game shows an Attribute level, by its range. */
function colorOf(level: number): ColorName {
  if (level >= 10) return 'orange'
  if (level >= 8) return 'blue'
  if (level >= 4) return 'trained'
  return 'untrained'
}

/** The four ranges of colour, each by its lowest level, its fill, and what the legend says of it. */
const RANGES: readonly (readonly [from: number, fill: ShapeStyle, text: string])[] = [
  [0, 'untrainedFill', '0 to 3'],
  [4, 'trainedFill', '4 to 7'],
  [8, 'eliteFill', '8 and 9'],
  [10, 'legendFill', '10 and more'],
]

/** The names of the Combatant archetypes of the game data whose level is the whole number given, in order of the data. */
function archetypesAt(input: VisualInput, level: number): readonly string[] {
  const records: readonly GameRecord[] = [...(input.records?.values() ?? [])]
  const archetypes = records.filter((record) => record.type === 'AgentArchetype' || record.type === 'EnemyArchetype')
  if (!archetypes.some((record) => record.type === 'AgentArchetype')) {
    throw new Error('the game data has no AgentArchetype any more, which it shows.')
  }
  return archetypes
    .filter((record) => Math.floor(Number(record.properties['level'])) === level)
    .toSorted((first, second) => (first.type === second.type ? 0 : first.type === 'AgentArchetype' ? -1 : 1))
    .map(nameOf)
}

export default function attributeLadder(input: VisualInput): Drawing {
  const words = numbersOf(input)
  const levels = column(words, 'Attribute level').map(numberIn)
  const combatSkills = column(words, 'Word of a Combat skill')
  const others = column(words, 'Word of any other Attribute')
  const rows = levels.map((level, index) => ({
    level,
    combatSkill: combatSkills[index] ?? '',
    other: others[index] ?? '',
  }))
  const canvas = new Canvas(WIDTH, TOP + rows.length * ROW + 70)

  canvas.text(LEFT, 36, 'Attribute level', 'note', { silent: true })
  canvas.text(COMBAT_SKILL, 36, 'Word of a Combat skill', 'note', { silent: true })
  canvas.text(OTHER, 36, 'Word of any other Attribute', 'note', { silent: true })
  canvas.text(WHO, 36, 'Who stands there', 'note')

  // The highest level stands at the top, as on a ladder.
  for (const [place, row] of rows.toReversed().entries()) {
    const y = TOP + place * ROW
    const color = colorOf(row.level)
    const isRangeTop = RANGES.some(([from]) => from - 1 === row.level) || place === 0
    canvas.line(
      [
        { x: LEFT, y },
        { x: WIDTH - LEFT, y },
      ],
      isRangeTop ? 'join' : 'grid',
    )
    const baseline = y + 29
    canvas.text(LEFT + 6, baseline, String(row.level), 'title', { color, silent: true })
    canvas.text(COMBAT_SKILL, baseline, row.combatSkill, 'name', { color, silent: true })
    canvas.text(OTHER, baseline, row.other, 'name', { color, silent: true })
    const who = archetypesAt(input, row.level)
    if (who.length > 0) canvas.text(WHO, baseline - 2, who.join(', '), 'smallNote', { silent: true })
  }

  const legendY = TOP + rows.length * ROW + 44
  for (const [index, [, fill, text]] of RANGES.entries()) {
    const x = LEFT + index * 200
    canvas.area({ x, y: legendY - 13, w: 30, h: 14 }, fill)
    canvas.text(x + 40, legendY, text, 'smallNote', { silent: true })
  }
  return canvas.finish()
}
