/** The messages between lab.ts and its worker threads, and what one Campaign reports. */

/** One Campaign to play: a variant's parameters on one seed. */
export interface LabTask {
  readonly variant: string
  readonly seed: string
  readonly turns: number
  /** Tuning parameters that differ from BASIC_AI_THRESHOLDS. */
  readonly params: Record<string, unknown>
  /** CSCR, Autopilot settings: whether each Mission is fought as a Quick combat in place of the full Tactical combat. */
  readonly quick: boolean
  /** Where to write the Campaign's record, or none. */
  readonly log: string | null
}

/** A few values at the start of each Turn after the AI played the one before it. */
export interface TurnRow {
  readonly turn: number
  readonly panic: number
  readonly money: number
  readonly funding: number
  readonly income: number
  readonly upkeep: number
  readonly agents: number
  readonly contracting: number
  readonly contractingCap: number
  readonly recovery: number
  readonly researchers: number
  /** The Projected progress gain of every Active Investigation, in progress points. */
  readonly research: number
  readonly strike: number
  readonly strikeRating: number
  readonly goal: number
  /** The mean Average level of the Serving Agents, e.g. 5.2. */
  readonly averageLevel: number
  readonly killed: number
  /** Player actions the AI made in the Turn, Advance turn excluded. */
  readonly actions: number
  /** The Strike team's mean weapon damage and armor, as worn. */
  readonly strikeWeapon: number
  readonly strikeArmor: number
  /** After the AI acted: the Transport cap, the Agents deployed, the Deployable Agents, and the Active Response sites. */
  readonly transportCap: number
  readonly deployed: number
  readonly deployable: number
  readonly activeResponses: number
}

export interface CampaignResult {
  readonly variant: string
  readonly seed: string
  /** CONFIG, Campaign setup seed: from which the game creates this Campaign again; none from an earlier Implementation. */
  readonly setupSeed: string | null
  readonly ending: { readonly ending: string; readonly reasons: readonly string[]; readonly turn: number } | null
  readonly turns: number
  readonly seconds: number
  readonly rows: readonly TurnRow[]
  /** By MissionSiteArchetype ID. */
  readonly missions: Record<
    string,
    {
      kind: string
      rating: number
      won: number
      lost: number
      expired: number
      firstWin: number | null
    }
  >
  /** Panic added by Lost and Expired Response Mission sites, by operation level, and taken away by Won Missions. */
  readonly panic: { readonly byLevel: Record<string, number>; readonly reduced: number }
  readonly leadsCompleted: number
  readonly leadsDiscovered: number
  readonly upgrades: Record<string, number>
  /**
   * The money the AI spent over the Campaign, by kind: `hire`, each Upgrade by ID, `ammo` and `items` for buyItems,
   * and `sold` for what sellItems brought, as a negative amount.
   */
  readonly spent: Record<string, number>
  /** The Combat margin that the Autopilot AI played with, in percent. */
  readonly combatMarginPct: number
  /**
   * For each Response Mission site, when it first appeared: its operation level, its Enemies' Combat rating, the
   * Combat rating of the strongest Deployable Agents within the free Transport cap and its Team limit, how many
   * Deployable Agents there were against how many its Enemies ask for, and what became of it.
   */
  readonly responses: readonly {
    // The Turn the Lab first saw it Active, and its Mission site archetype.
    readonly turn: number
    readonly archetype: string
    readonly level: number
    readonly rating: number
    readonly ready: number
    readonly deployable: number
    readonly needed: number
    readonly outcome: string
  }[]
  /** The Tactical combat of every Mission of the Campaign, or the Quick combat in its place, in the order fought. */
  readonly fights: readonly FightRecord[]
  readonly detectors: {
    /** The longest run of Turns with a Contracting cap above 0 and nobody on Contracting. */
    readonly contractingIdleTurns: number
    /** The first Upgrade bought 3 times or more in one Turn. */
    readonly repeatedPurchase: string | null
    /** Turns in which an Agent carries the Fallback Weapon while Storage holds a Weapon. */
    readonly strandedWeaponTurns: number
    /** The longest run of Turns in which the Strike team falls short of its Strike goal. */
    readonly strikeShortTurns: number
    /** The longest run of Turns with projected income below projected upkeep. */
    readonly negativeNetTurns: number
    readonly maxActionsPerTurn: number
  }
  /** Why play stopped before the Campaign ending or the last Turn, e.g. the AI failed. */
  readonly error: string | null
}

/** The Tactical combat of one Mission, or the Quick combat in its place, as its Tactical combat report gives it. */
export interface FightRecord {
  readonly turn: number
  readonly mission: string
  /** The kind of Mission site, Initiative or Response, and its MissionSiteArchetype. */
  readonly kind: string
  readonly archetype: string
  /** The Combat ratings of the two sides at its start. */
  readonly agentsRating: number
  readonly enemiesRating: number
  readonly agents: number
  readonly enemies: number
  readonly outcome: string
  /** How long it took, in Time Units. */
  readonly time: number
  readonly agentsDead: number
  readonly agentsIncapacitated: number
  readonly enemiesDead: number
  readonly enemiesIncapacitated: number
  /**
   * TCOMBAT, Tactical setup seed: from which it is fought again, a Quick combat by the Quick combat simulator; none for
   * one that the Prologue arranged.
   */
  readonly setupSeed: string | null
}

export type FromWorker =
  | { readonly type: 'ready' }
  | { readonly type: 'done'; readonly result: CampaignResult }
  | { readonly type: 'failed'; readonly variant: string; readonly seed: string; readonly message: string }
