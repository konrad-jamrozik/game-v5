# Basic Autopilot AI

| Metadata | Value |
| --- | --- |
| Spec ID | BASICAI |
| Family | Autopilot AIs |
| Audience | AI designer, Implementer |
| Owns | What the Basic Autopilot AI pursues in a Campaign, which roles it gives its Agents, what it weighs when it deploys, researches, and buys, and what each Tuning parameter it is built with means. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The Basic Autopilot AI is the [Autopilot AI](../foundation/engine-contract.md#principals-and-access) that a [Game build](../foundation/core-concepts.md#game-build-and-content) offers so that a [Campaign](../foundation/core-concepts.md#campaign-and-session) can be played without a human making every decision. Its goal is to grow strong enough to answer the [Factions](../mechanics/domain-model.md#factions) before their operations outgrow the Agency, because the Factions escalate on a clock the player cannot slow. It sends no team that is likely to lose, unless doing nothing would lose the Campaign for certain.

Its play follows from one idea: the Agency always has a next rung, and every decision closes the gap to it. The Strike team, its strongest Agents, stays in base to answer whatever comes next, and while it is too weak for that, money buys it Weapons, Armors, and room for more Agents. Every other Agent researches Leads or earns on Contracting.

It decides each [Player action](../foundation/engine-contract.md#player-actions-and-turns) from what a player would see at that moment, within what [Autopilot](../foundation/autopilot.md) lets any Autopilot AI receive, and keeps no plan across Turns.

# Glossary

| Term | Definition |
| --- | --- |
| Basic Autopilot AI | The [Autopilot AI](../foundation/engine-contract.md#principals-and-access) described by this document. |
| Roster size | The number of [Serving](../mechanics/agents-spec.md#agent-statuses) Agents of the [Agency](../mechanics/domain-model.md#agency-and-agents), whatever their [Assignment](../mechanics/domain-model.md#agency-and-agents) and [Agent status](../mechanics/agents-spec.md#agent-statuses). |
| Agent order | The order in which the Basic Autopilot AI ranks Serving Agents: the highest [Average level](../mechanics/attributes.md#glossary) first. |
| Rested strength | The [Odds strength](../mechanics/odds-of-a-mission.md#glossary) a set of [Agents](../mechanics/domain-model.md#agency-and-agents) would have if [Rested](../mechanics/agents-spec.md#condition-of-a-combatant) and unhurt, with what each of them carries and wears. |
| Threat | What the Basic Autopilot AI expects of the Factions next: the kind of [Response Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that asks for the strongest team, at a [Faction operation level](../mechanics/factions.md#glossary) somewhat above those the [Campaign](../foundation/core-concepts.md#campaign-and-session) has lately brought. It looks ahead so that the Strike team is ready before the next level's operations arrive, since a Response Mission site expires within a few [Turns](../foundation/engine-contract.md#player-actions-and-turns). |
| Next rung | Of one [Faction](../mechanics/domain-model.md#factions) that is not [Eliminated](../mechanics/factions.md#glossary): the weakest [MissionSiteArchetype](../mechanics/missions.md#missionsitearchetype) of kind `initiative` that is stronger than every one of that kind at which a [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) against that Faction is Won. One is stronger than another when a team needs more Odds strength there. A Won [Response Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) counts for no rung, so that answering a strong operation never skips the Faction's rungs and the [Leads](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) they discover. The weakest Next rung is the weakest of them over every such Faction. |
| Strike goal | The Odds strength the Strike team aims for: what gives it the [Least odds](#tuning-parameters) at the Threat or at the weakest Next rung, whichever asks for more. |
| Eligible Agent | A Serving [Agent](../mechanics/domain-model.md#agency-and-agents) who is not on an [Investigation](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), [In transit](../mechanics/domain-model.md#agency-and-agents) to one included. |
| Strike team size | How many Agents the Strike goal asks for: as few of the strongest as reach it, yet enough for the number of [Enemies](../mechanics/domain-model.md#combatants) of both the Threat and the weakest Next rung, so that a Threat of many weak Enemies keeps enough Agents in base even when a stronger rung sets the Strike goal. It is never more than the [Transport cap](../mechanics/domain-model.md#agency-and-agents), nor than the [Team limit](../mechanics/missions.md#glossary) of these two, whichever is larger. |
| Strike team | The first Eligible Agents in Agent order, as many as the Strike team size, but never so many that too few are left to fill the [Contracting cap](../mechanics/economy-and-upgrades.md#glossary) and one Investigation, so that the Agency keeps its income however many Agents it loses. Where the Money outlook would be below 0, it is smaller still, so that some of its Agents can earn. |
| Strength gap | Whether the Rested strength of the Strike team is below the Strike goal. |
| Required odds | The least [Odds of a Mission](../mechanics/odds-of-a-mission.md#glossary) with which the Basic Autopilot AI deploys a team to a [Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions). They start at the Least odds and rise by the Loss odds step with each Lost Mission at Mission sites of the same MissionSiteArchetype, but never so high that hardly any team could have them. |
| Winning team | A set of Agents who have the Required odds at a Mission site, who are enough for the number of its Enemies, and whom the Transport cap and the Team limit of the Mission site [allow to deploy](../mechanics/missions.md#deploying-agents). |
| Projected Agent | An Agent on [Standby](../mechanics/agents-spec.md#assignments), [Training](../mechanics/agents-spec.md#assignments), or [Recovery](../mechanics/agents-spec.md#assignments) as they would be after the Recovery lookahead, at the Agency's current rates of [Agent Recovery](../mechanics/agent-recovery.md). Whoever has only the [Fallback Weapon](../mechanics/combat.md#ammo) is none, because the Basic Autopilot AI sends nobody who has nothing to [shoot](../mechanics/tactical-combat.md#play) with. |
| Muster | The team that the Basic Autopilot AI [gathers](#deploying-and-mustering) for an [Initiative Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) that [Deployable Agents](../mechanics/missions.md#glossary) alone cannot win yet, from Projected Agents and Contractors. |
| Contractor | A Serving Agent whose Assignment is [Contracting](../mechanics/agents-spec.md#assignments), In transit to it included. |
| Researcher | A Serving Agent whose Assignment is an Investigation, In transit to it included. |
| Free Agent | An Agent who is [Fit to start work](../mechanics/agents-spec.md#assignments), [At assignment](../mechanics/domain-model.md#agency-and-agents) on Standby or Training, and neither of the Strike team nor of the Muster: the Agents the roles may send to work. |
| Equipping plan | Which Weapon and which Armor each Serving Agent [is to wear](#equipping) and which [Explosives](../mechanics/tactical-combat.md#blasts) they are to carry, with the rounds in [Storage](../mechanics/equipment.md#glossary) as they are. The Buying plan is the same with unlimited rounds of every [Unlocked](../mechanics/equipment.md#glossary) AmmoType. |
| Ammo need | Of an AmmoType: the rounds that keep it from being [Ammo short](../mechanics/equipment.md#ammo-short) for the Agents whom a plan gives a Weapon of that AmmoType. |
| Tuning parameter | One of [the values that the Basic Autopilot AI is built with](#tuning-parameters), e.g. the Least odds. |
| Money outlook | The [money](../mechanics/domain-model.md#campaign-standing) that the Agency would have after some [Turns](../foundation/engine-contract.md#player-actions-and-turns) if its Strike team stayed in base while every other Agent who can work filled the Contracting cap. The money lasts for as long as this is not below 0. |
| Savings floor | The money the Basic Autopilot AI keeps unspent, measured in [Turns](../foundation/engine-contract.md#player-actions-and-turns) of the [projected upkeep](../mechanics/economy-and-upgrades.md#upkeep) the Agency would have after a purchase. |

# Roles

Every Serving Agent has one role, and leaves it only as the role itself says:

1. **Strike team:** it stays in base, rests and trains, and is [Deployed](../mechanics/agents-spec.md#assignments). When it loses a member, the next strongest Agent takes the place, even one who was earning on Contracting.
2. **Researchers:** Free Agents join Investigations, those of the highest Average level first, so that the clock is answered by the most capable minds. A Researcher is never assigned elsewhere, so no Investigation [loses progress](../mechanics/investigations.md#leaving-an-investigation) by choice of the Basic Autopilot AI.
3. **Contractors:** Free Agents fill the [Contracting cap](../mechanics/economy-and-upgrades.md#glossary), and leave it only for the Strike team or a Muster.
4. **Everyone else** rests, and trains while the [Training cap](../mechanics/economy-and-upgrades.md#glossary) has a place. Where the money does not last although everybody works who can, the weakest of these Agents are [Dismissed](../mechanics/agents-spec.md#agent-statuses), as few as make it last.

Research and Contracting share the Free Agents. One Investigation is staffed first, so that research never stops, then Contracting, because its money pays for everything else, and then further Investigations.

# Turn routine

In each [Turn](../foundation/engine-contract.md#player-actions-and-turns) the Basic Autopilot AI does first what cannot wait. It equips its Agents before it deploys them, because a team must leave with its gear, and it deploys before it fills the roles, because a Mission site expires, while every role can be filled on a later Turn. What it buys and sells comes last.

**In the code:** [how it plays a Turn](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/ai/basic/basic-autopilot-ai.ts) and [how it reckons the Strike team](https://github.com/konrad-jamrozik/game-v5-impl-web/blob/main/src/ai/basic/strategy.ts).

## Equipping

The best gear goes to the Agents deployed to fight first and then to the strongest Agents, and returns to the strongest once the team is back. The best Weapon is the one that raises the Odds strength of an Agent most, and nobody gets an Armor that is too heavy for them beside what else they carry. An Agent carries a Weapon only when the Agency has the rounds that go with it.

The Explosives are given out in the same order. Where the Agency has some that stun and some that harm, each Agent takes one of either kind in turn, so that they can both stop opponents whom they cannot hit and hurt several at once.

## Deploying and mustering

The Basic Autopilot AI answers the most urgent Mission site first: a [Response Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) before an [Initiative Mission site](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), and among the former the one whose loss would cost most. It deploys a Winning team as soon as one can be formed, and nobody otherwise. It takes rested Agents first. The strongest of those who are Fit to start work and whom no other Mission site needs go along, as many as may go there, because a Mission teaches everybody on it and a larger team loses fewer. Each Lost Mission raises the Required odds, so that a kind of Mission site at which the odds promise too much is attempted only with ever stronger teams.

A Mission site whose loss loses the Campaign is an exception, because that loss can never be made good. It gets the strongest team there is, and on its last Turn the attempt is made even without a Winning team, since letting it expire loses the Campaign for certain. Contractors are called back for it at once when the money lasts until that Turn, and otherwise just in time for it, because an Agency that runs out of money loses the Campaign as well.

An Initiative Mission site waits longer, so the Basic Autopilot AI may gather a Muster for it: Agents who will soon have recovered, and as few Contractors as it can. The Contractors are called back only at the last moment, so that they earn until the team is ready, and only when the money lasts until they are back at work. It never musters for a Response Mission site, because that one expires before a recalled Agent arrives.

## Choosing Leads

Research is what the clock runs against, so the Basic Autopilot AI runs several Investigations at once, with larger teams once the Strength gap is closed, since the Agents the Strike goal no longer needs research faster than they would wait. It prefers [Leads](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) in this order:

1. **A Lead that creates no Mission site,** because its completion alone advances progression, e.g. an interrogation that unlocks gear.
2. **A Lead that creates a Mission site at the Next rung of its Faction.** The Basic Autopilot AI climbs every rung rather than skipping one through a shortcut, because each first win raises the Contracting cap and discovers the next interrogation.
3. **A Lead that creates a Mission site of a kind it has already won at,** to farm money, funding, [Attribute points](../mechanics/attributes.md#glossary) for its Agents, and a reduction of [Panic](../mechanics/domain-model.md#campaign-standing). It farms when no new rung is in reach, or when Panic has grown so high that it matters more than a new rung.

It investigates a Lead that creates a Mission site only when its Strike team could win there, and only one such Lead at a time, so that the Strike team answers one Mission site at a time.

# Purchases

The Basic Autopilot AI first keeps its Agents armed and its income growing, then buys strength, and then everything else. When it cannot afford the most important purchase yet, it saves for it and buys nothing less important in that Turn, and it always keeps the Savings floor.

- **Arms:** it keeps a reserve of rounds, a cheap Weapon for every Agent who would otherwise have only the Fallback Weapon, and Explosives for everyone who could be deployed together.
- **Hires:** it hires only while enough income is left after the [upkeep](../mechanics/economy-and-upgrades.md#upkeep) of the new Agent. So hires that fill places on Contracting always pay, while hires for the Strike team and for research stop where they would eat the income that buys strength. It raises the [Agent cap](../mechanics/domain-model.md#agency-and-agents) when that alone stops a hire.
- **Strength:** it buys whatever adds most Rested strength for its money: a Weapon, an Armor, or, for a Strike team that fills the [Transport cap](../mechanics/domain-model.md#agency-and-agents) where the Team limit leaves room for more, a higher Transport cap with the Agents to fill it. It buys for the Strike team while the Strength gap is open, and after that for everyone who could be deployed together.
- **[Upgrades](../mechanics/domain-model.md#agency-and-agents) of rates** come last and one at a time, so that money left over after strength is not spent all at once on rates that change little. Only while many Agents are recovering does a faster recovery of their [Health](../mechanics/attributes.md#glossary) come sooner.

It sells what nobody is to wear, but for a few [Items](../mechanics/equipment.md#glossary) kept as spares.

# Information

The Basic Autopilot AI decides each [Player action](../foundation/engine-contract.md#player-actions-and-turns) from the current [Player-visible information](../foundation/engine-contract.md#api-surfaces) alone, within [what an Autopilot AI receives](../foundation/autopilot.md#what-an-autopilot-ai-receives). It remembers nothing between Player actions: it derives its Threat, its Strike team, and its roles anew each time, so it takes over a Campaign that the player has played as readily as one it began itself. It leaves nothing to chance, so that the same Player-visible information always yields the same Player actions.

# Tuning parameters

The [Game build](../foundation/core-concepts.md#game-build-and-content) offers the Basic Autopilot AI with one fixed set of Tuning parameters, and a player cannot change them.

| Tuning parameter | What it sets |
| --- | --- |
| Least odds | The Required odds, in percent, before any Mission at a Mission site of the same MissionSiteArchetype is Lost, and the odds that the Strike goal is to give. Raise them, and the Basic Autopilot AI deploys stronger teams, and later. |
| Loss odds step | How many percentage points each Lost Mission at a Mission site of the same MissionSiteArchetype adds to the Required odds. Raise it, and it is slower to try again where it lost. |
| Enemies per Agent | How many Enemies one Agent of a Winning team answers for; it may be fractional. Raise it, and smaller teams go against many Enemies. |
| Recovery lookahead | Over how many [Advance turns](../foundation/engine-contract.md#player-actions-and-turns) a Projected Agent is projected. Raise it, and a Muster waits for Agents who recover later. |
| Threat window | Over how many past Turns the Threat reads the operations of the Factions. Raise it, and the Threat follows a change in them more slowly. |
| Threat levels ahead | How many Faction operation levels above those seen the Threat looks. Raise it, and the Strike team prepares for stronger operations, earlier. |
| Research team size | How many Agents each Investigation is given while the Strength gap is open. |
| Late research team size | How many Agents each Investigation is given once the Strength gap is closed. |
| Most Investigations | The most Investigations the Basic Autopilot AI runs at once. |
| Farming Panic | The Panic, in percent, from which it farms a Won rung even while a new rung is in reach. Raise it, and it farms later. |
| Ammo reserve | How many rounds of each AmmoType it keeps bought, as a multiple of the Ammo need. |
| Sidearm price | The most that a Weapon bought for an Agent with the Fallback Weapon may cost, in [money](../mechanics/domain-model.md#campaign-standing). |
| Explosives each | How many Explosives an Agent is to carry. Raise it, and more money goes into Explosives before the Basic Autopilot AI hires anybody. |
| Spare Items | How many Items of each Weapon and Armor that no Agent is to wear are kept rather than sold. |
| Rest share | The share of the Serving Agents, in percent, expected to be resting or on Recovery. Raise it, and the Basic Autopilot AI hires more Agents for the same work. |
| Least net income | The least income in money each Turn, after upkeep, that a hire may leave. Raise it, and the Agency grows more slowly and has more to spend on strength. |
| Recovery share | The share of the Serving Agents on Recovery, in percent, above which a faster recovery of their Health is worth buying. |
| Money outlook | For how many Turns ahead the money has to last. Raise it, and more of the Strike team earn on Contracting when money gets short, and sooner. |
| Savings floor | How many Turns of projected upkeep the Basic Autopilot AI keeps as money. Raise it, and it is safer from running out of money and slower to grow. |

## Game designer values

The Game designer sets the value that each Tuning parameter has in the Game build. A study may play Campaigns with other values in their place, and only the Game designer makes one of them a value of the Game build.
