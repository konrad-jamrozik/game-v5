/**
 * Worker thread of server.ts. It loads the engine straight from the TypeScript source of the game-v5-impl-web clone,
 * so it runs the engine as it is on disk when the thread starts, and fights the probes server.ts hands it: each one
 * Quick combats of one team size at one Mission site, `session.combatSimulator.fightQuickCombats`. The search that
 * chooses the probes is in search.ts and runs in server.ts, so one site's search can use several threads at once.
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parentPort, workerData } from 'node:worker_threads'

import type { Person, Probe, ProbeResult } from './search.ts'

const impl = (workerData as { impl: string }).impl
const port = parentPort!

/** How many Quick combats are fought before it is asked whether the rest of them can still change the answer. */
const SLICE = 10

interface Totals {
  fought: number
  outcomes: Record<'Won' | 'Retreated' | 'Wiped', number>
  fallen: Record<'agents' | 'enemies', { dead: number; incapacitated: number }>
}

async function boot() {
  const { MemoryStorage, createEngine } = await import(pathToFileURL(path.join(impl, 'src/engine/index.ts')).href)
  const { RAW_GDR_FILES } = await import(pathToFileURL(path.join(impl, 'src/gdr/index.ts')).href)
  let id = 0
  /** A number as the raw GDRs hold it: one that is not whole by the digits it is written with. */
  const rawOf = (value: number) => (Number.isInteger(value) ? value : { $decimal: String(value) })
  /** An engine whose CombatParameters have the values given, and whose every other GDR is that of the clone. */
  const engineWith = (parameters: Record<string, number>) =>
    createEngine(
      {
        storage: new MemoryStorage(),
        newId: () => `id-${(id += 1)}`,
        randomNumbers: (n: number) => new Array<number>(n).fill(7),
      },
      {
        gdrFiles: (RAW_GDR_FILES as { path: string; gdrs: { type: string }[] }[]).map((file) => ({
          ...file,
          gdrs: file.gdrs.map((gdr) =>
            gdr.type === 'CombatParameters'
              ? { ...gdr, ...Object.fromEntries(Object.entries(parameters).map(([k, v]) => [k, rawOf(v)])) }
              : gdr,
          ),
        })),
      },
    )
  const first = await engineWith({})
  const created = await first.session.campaign.create({ seed: 'gdr-balance-bench' })
  if (!created.ok) {
    throw new Error(created.error.message)
  }
  const enabled = first.session.developer.enable()
  if (!enabled.ok) {
    throw new Error(enabled.error.message)
  }
  const levels = first.developer.queries.getInitiativeOperationLevels()
  if (!levels.ok) {
    throw new Error(levels.error.message)
  }
  // The engine of the CombatParameters that were asked for last, since an edit of them is followed by many probes.
  let held = { key: '', engine: first }
  return {
    async fight(
      parameters: Record<string, number>,
      setup: { agents: Person[]; enemies: Person[]; map: string; seed: string },
      count: number,
    ): Promise<{ error: string } | Totals> {
      const key = JSON.stringify(parameters)
      if (held.key !== key) {
        held = { key, engine: await engineWith(parameters) }
      }
      const result = held.engine.session.combatSimulator.fightQuickCombats(setup, count)
      return result.ok ? (result.value as Totals) : { error: result.error.message as string }
    },
    initiativeLevels: Object.fromEntries(
      levels.value.missionSiteArchetypes.map((item: { id: string; level: number | null }) => [item.id, item.level]),
    ),
  }
}

const booted = boot()
booted.then(
  (b) => port.postMessage({ type: 'ready', initiativeLevels: b.initiativeLevels }),
  (e: unknown) => port.postMessage({ type: 'error', message: e instanceof Error ? e.message : String(e) }),
)

/**
 * Fights one probe, ten Quick combats at a time: those of a team of `size` have the seed `<site>|<size>|<k>`, k counting
 * the tens, and so does a later run of the same probe. Unless `full`, it stops as soon as it is certain whether the
 * team reaches the target, so the rate is over the Quick combats fought.
 */
async function fight(probe: Probe): Promise<ProbeResult> {
  const engine = await booted
  const head = { type: 'probe', gen: probe.gen, id: probe.id, size: probe.size, full: probe.full } as const
  const needWins = Math.ceil((probe.target / 100) * probe.trials - 1e-9)
  const agents = Array.from({ length: probe.size }, (_, i) => ({ ...probe.agent, name: `Agent ${i + 1}` }))
  let fought = 0
  let won = 0
  let dead = 0
  for (let ten = 1; fought < probe.trials; ten += 1) {
    const totals = await engine.fight(
      probe.combatParameters,
      { agents, enemies: probe.enemies, map: probe.map, seed: `${probe.id}|${probe.size}|${ten}` },
      Math.min(SLICE, probe.trials - fought),
    )
    if ('error' in totals) {
      return { ...head, error: totals.error }
    }
    fought += totals.fought
    won += totals.outcomes.Won
    dead += totals.fallen.agents.dead
    if (!probe.full && (won >= needWins || fought - won > probe.trials - needWins)) {
      break
    }
  }
  return { ...head, fought, win: (won / fought) * 100, killed: dead / fought, pass: won >= needWins }
}

port.on('message', (probe: Probe) => {
  fight(probe).then(
    (result) => port.postMessage(result),
    (e: unknown) =>
      port.postMessage({
        type: 'probe',
        gen: probe.gen,
        id: probe.id,
        size: probe.size,
        full: probe.full,
        error: e instanceof Error ? e.message : String(e),
      }),
  )
})
