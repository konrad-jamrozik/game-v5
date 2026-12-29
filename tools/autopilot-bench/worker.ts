/**
 * Worker thread of server.ts. It loads the engine and the Basic Autopilot AI straight from the TypeScript source of the
 * game-v5-impl-web clone, as it is on disk when the thread starts, and plays the Campaigns server.ts gives it. Each
 * Campaign has an engine of its own, i.e. a Session of its own, whose only Autopilot AI is the Basic Autopilot AI built
 * with that Campaign's parameters, and its Turns are played by ordinary Autopilot engagements with the Autopilot limit
 * `turnAdvancements`. Everything the thread reports is read through Player API queries.
 */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { parentPort, workerData } from 'node:worker_threads'

import type { CampaignStats, MissionRecord, ToWorker, UpgradeInfo } from './protocol.ts'

const impl = (workerData as { impl: string }).impl
const port = parentPort!

/** How often a Campaign that is playing reports its progress, and its stats, in milliseconds. */
const REPORT_MS = 250

type Result<T> = { ok: true; value: T } | { ok: false; error: { code: string; message: string } }
// The engine's own types live in the Implementation repo, which this file does not import types from.
type Any = any

function ok<T>(result: Result<T>): T {
  if (!result.ok) {
    throw new Error(`${result.error.code}: ${result.error.message}`)
  }
  return result.value
}

interface Campaign {
  readonly id: string
  readonly engine: Any
  /** Whether Autopilot fights each Mission as a Quick combat. */
  readonly quickCombats: boolean
  /** The Agents the Campaign started with, so that the rest are the Agents hired. */
  readonly initialAgents: number
  /** The active Autopilot engagement, while a run is playing. */
  engagementId: string | null
  lastReport: number
  /** The last Missions fought, the latest first, and the Turn of the last Turn report read for them. */
  recentMissions: MissionRecord[]
  missionsReadTurn: number
  /** How many History entries have been reported to server.ts. */
  sentEntries: number
  /** The Tuning parameters the Campaign plays with, for deriving the AI's plan. */
  readonly thresholds: unknown
}

/** How many of the last Missions fought a Campaign keeps. */
const RECENT_MISSIONS = 4

/**
 * Reads the Missions the latest Advance turn fought from its Turn report, once per Turn report, so that a Campaign
 * keeps its last Missions although each Turn report holds only one Advance turn.
 */
function readMissions(campaign: Campaign) {
  const report = ok<Any>(campaign.engine.player.queries.getTurnReport())
  if (report === null || report.turn === campaign.missionsReadTurn) {
    return
  }
  campaign.missionsReadTurn = report.turn
  for (const mission of report.missions as Any[]) {
    const fight = (report.tacticalCombats as Any[]).find((c) => c.mission === mission.mission)
    const agents = ((fight?.combatants ?? []) as Any[]).filter((one) => one.side === 'agent')
    campaign.recentMissions.unshift({
      mission: mission.mission,
      turn: report.turn,
      name: statsData.archetypes.get(mission.missionSiteArchetype)?.name ?? mission.missionSiteArchetype,
      kind: mission.kind,
      result: mission.result,
      outcome: fight?.outcome ?? null,
      agents: agents.length,
      agentsRating: fight?.ratingsStart.agents ?? null,
      enemiesRating: fight?.ratingsStart.enemies ?? null,
      killed: (mission.killed as Any[]).length,
      incapacitated: agents.filter((one) => one.final.condition === 'incapacitated').length,
    })
  }
  campaign.recentMissions.length = Math.min(campaign.recentMissions.length, RECENT_MISSIONS)
}

/** The Implementation's `chartEntryOf`, which reduces a History entry to what the Agency charts read. */
let chartEntryOf: (entry: Any) => unknown = () => null

/**
 * The Implementation's `statsOf`, which reads how a Campaign stands, and `statsData`, what it needs of the Game build
 * beside the Campaign. The Autopilot simulator of the game shows the same stats, so the bench holds no copy of them.
 */
let statsOf: (player: Any, data: Any, thresholds: unknown, initialAgents: number) => Any = () => ({})
let statsData: Any = null

async function boot() {
  const load = (file: string): Promise<Any> => import(pathToFileURL(path.join(impl, file)).href)
  const { MemoryStorage, createEngine } = await load('src/engine/index.ts')
  const { BASIC_AI_THRESHOLDS, createBasicAutopilotAi } = await load('src/ai/index.ts')
  chartEntryOf = (await load('src/simulators/runs/turn-entry.ts')).chartEntryOf
  const stats = await load('src/simulators/runs/run-stats.ts')
  statsOf = stats.statsOf
  statsData = await stats.statsDataOfGameBuild()
  const chartData = {
    ranks: (statsData.game.ranks as Any[]).map((r) => ({ name: r.name as string, minLevel: r.minLevel as number })),
    agentParameters: statsData.game.agentParameters as Record<string, number>,
  }
  const upgrades = statsData.upgrades as UpgradeInfo[]
  return { MemoryStorage, createEngine, BASIC_AI_THRESHOLDS, createBasicAutopilotAi, upgrades, chartData }
}

const booted = boot()
const campaigns = new Map<string, Campaign>()

/** What the page shows of a Campaign, from Player API queries alone. */
function shownOf(campaign: Campaign): CampaignStats {
  const player = campaign.engine.player
  const live = ok<Any>(player.queries.getCurrentLiveWorldState())
  const retired = ok<Any>(player.queries.getCurrentRetiredWorldState())
  // The per-Turn charts read the History, as the game's Agency charts do: the History entries not yet reported, and the
  // Open History entry for the Current Turn.
  const history = ok<Any>(player.queries.getHistory())
  const moneyAt = new Map<number, number>(
    (history.turnSeries.moneyAtStartOfTurn as Any[]).map((v) => [v.turn as number, v.value as number]),
  )
  const fresh = (history.entries as Any[]).slice(campaign.sentEntries)
  campaign.sentEntries += fresh.length
  const open = history.openEntry
  return {
    ...statsOf(player, statsData, campaign.thresholds, campaign.initialAgents),
    series: fresh.map((entry) => ({ entry: chartEntryOf(entry), moneyAtStart: moneyAt.get(entry.turn) ?? null })),
    current: {
      open: { turn: open.turn, turnStart: open.turnStart, turnEnd: open.turnEnd },
      moneyAtStart: moneyAt.get(open.turn) ?? null,
    },
    sites: [...(live.missionSites as Any[]), ...(retired.missionSites as Any[])].map((s) => ({
      id: s.id as string,
      turnCreated: s.turnCreated as number,
      creationCombatRating: s.creationCombatRating as number,
    })),
    recentMissions: [...campaign.recentMissions],
  }
}

function report(campaign: Campaign, force: boolean) {
  const now = Date.now()
  if (!force && now - campaign.lastReport < REPORT_MS) {
    return
  }
  campaign.lastReport = now
  port.postMessage({ type: 'stats', id: campaign.id, stats: shownOf(campaign) })
}

async function create(message: Extract<ToWorker, { type: 'create' }>) {
  const { id, seed, params, quickCombats } = message
  const b = await booted
  const thresholds = { ...b.BASIC_AI_THRESHOLDS, ...(params as object) }
  let n = 0
  const holder: { campaign: Campaign | null } = { campaign: null }
  const engine = await b.createEngine(
    {
      storage: new b.MemoryStorage(),
      newId: () => `${id}-${(n += 1)}`,
      randomNumbers: (count: number) => Array.from({ length: count }, (_, i) => i * 7 + 1),
      // Between two steps of the Autopilot AI, i.e. after each Turn it plays: report progress, and let the other
      // Campaigns of this thread and the messages from server.ts run.
      yieldToHost: async () => {
        const campaign = holder.campaign
        if (campaign !== null && campaign.engagementId !== null) {
          readMissions(campaign)
          report(campaign, false)
        }
        await new Promise((resolve) => setImmediate(resolve))
      },
    },
    { autopilotAis: [b.createBasicAutopilotAi(thresholds)] },
  )
  ok(await engine.session.globalConfiguration.set('autosaveLimit', 0))
  ok(await engine.session.campaign.create({ seed }))
  const live = ok<Any>(engine.player.queries.getCurrentLiveWorldState())
  const initialAgents = live.agents.length
  const campaign: Campaign = {
    id,
    engine,
    quickCombats,
    initialAgents,
    engagementId: null,
    lastReport: 0,
    recentMissions: [],
    missionsReadTurn: 0,
    sentEntries: 0,
    thresholds,
  }
  holder.campaign = campaign
  campaigns.set(id, campaign)
  report(campaign, true)
}

/** Plays `turns` Turns in one Autopilot engagement, or fewer when the Campaign ends or the run is stopped. */
async function play(campaign: Campaign, turns: number) {
  const engine = campaign.engine
  if (ok<Any>(engine.player.queries.getCurrentLiveWorldState()).ending !== null) {
    port.postMessage({ type: 'done', id: campaign.id, reason: 'campaignEnded', detail: null, stats: shownOf(campaign) })
    return
  }
  const engaged = ok<Any>(
    await engine.session.autopilot.engage(
      'basic',
      { kind: 'turnAdvancements', count: turns },
      { quickCombats: campaign.quickCombats },
    ),
  )
  campaign.engagementId = engaged.engagementId
  const result = ok<Any>(await engine.session.autopilot.whenDisengaged(engaged.engagementId))
  campaign.engagementId = null
  readMissions(campaign)
  port.postMessage({
    type: 'done',
    id: campaign.id,
    reason: result.reason,
    detail: result.detail ?? null,
    stats: shownOf(campaign),
  })
}

async function handle(message: ToWorker) {
  if (message.type === 'create') {
    await create(message)
    return
  }
  const campaign = campaigns.get(message.id)
  if (campaign === undefined) {
    throw new Error(`No Campaign ${message.id} on this thread.`)
  }
  if (message.type === 'play') {
    await play(campaign, message.turns)
  } else if (message.type === 'stop') {
    if (campaign.engagementId !== null) {
      ok(await campaign.engine.session.autopilot.disengage(campaign.engagementId))
    }
  } else if (message.type === 'remove') {
    if (campaign.engagementId !== null) {
      await campaign.engine.session.autopilot.disengage(campaign.engagementId)
    }
    campaigns.delete(message.id)
  }
}

booted.then(
  (b) =>
    port.postMessage({
      type: 'ready',
      defaults: b.BASIC_AI_THRESHOLDS,
      upgrades: b.upgrades,
      chartData: b.chartData,
    }),
  (e: unknown) => port.postMessage({ type: 'error', message: e instanceof Error ? (e.stack ?? e.message) : String(e) }),
)

port.on('message', (message: ToWorker) => {
  handle(message).catch((e: unknown) => {
    port.postMessage({
      type: 'failed',
      id: 'id' in message ? message.id : null,
      message: e instanceof Error ? e.message : String(e),
    })
  })
})
