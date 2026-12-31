# Missions

| Metadata | Value |
| --- | --- |
| Spec ID | MISSION |
| Family | Mechanics |
| Audience | Engine designer, Content designer, AI designer, Implementer |
| Owns | Where a Mission site comes from, when it can exist, the lifecycles of the Mission site and the Mission, who can be deployed, how a Mission is decided with or without a fight and when the player can fight it again, what it leaves behind, the Consequences of winning, losing, and ignoring, and what the Mission GDRs mean. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Missions are where the [Agency](domain-model.md#agency-and-agents) confronts a [Faction](domain-model.md#factions) directly. Some it seeks out: an Initiative [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) comes from a completed [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions). Others are forced on it: a [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) comes from a [Faction operation occurrence](domain-model.md#factions), or at a turn number the story sets, and ignoring one has a price.

A Mission site is an opportunity that does not wait. It stays Active for a number of Advance turns, and the player may deploy one team of Agents to it, only once, which immediately creates its one [Mission](domain-model.md#leads-investigations-mission-sites-and-missions). When the player ends the Turn, it is decided whether the Mission is Won or Lost. The player leads their Agents in a [Tactical combat](tactical-combat.md) on the ground of the Mission site, has it fought without them, or settles the Mission quickly by its [odds](odds-of-a-mission.md). What is at stake depends on where the Mission site came from: only a Response Mission site can do harm, by raising [Panic](domain-model.md#campaign-standing) and cutting funding.

Missions builds on [Factions](factions.md): Factions says when a Faction operation occurs, and Missions says how the Agency can answer it.

# Glossary

| Term | Definition | Prohibited synonyms |
| --- | --- | --- |
| Final Mission site state | A [lifecycle state](#mission-site-lifecycle) of a [Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) that no transition leaves: Concluded, Expired, or Cancelled. A Mission site reaches one once its outcome is settled; its [Consequences](domain-model.md#leads-investigations-mission-sites-and-missions) then apply and it is [Retired](../foundation/world-history.md#glossary). |  |
| Unfinished Mission site | A Mission site whose lifecycle state is not a Final Mission site state, i.e. Active or [Deployed](agents-spec.md#assignments). |  |
| Team limit | The most Agents that can be deployed to one Mission site, because the place has room for no more. | Team size cap; map limit |
| Auto-resolve | To have the Tactical AI lead both sides in the [Tactical combat](tactical-combat.md#combat-map) of a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions), which is then fought at once and without a picture, in place of playing the Mission. | Auto-battle; skip a Mission |
| Settle quickly | To [decide a Mission without a fight](#settling-a-mission-quickly), in the [Combat mode](tactical-combat.md#play) [Modeled odds](odds-of-a-mission.md#glossary): one draw against its Odds of a Mission tells whether it is Won, and further draws tell its [Aftermath](odds-of-a-mission.md#glossary). A user interface may offer it under this name. | Quick combat, naming that of a Mission; to simulate or to skip a Mission |
| Redo of a Mission | The Tactical combat of a Mission that the player did not play, begun from its start with the player leading the Agents, so that what comes of it takes the place of the earlier outcome. It has nothing to do with the redo of a [Player action](../foundation/engine-contract.md#player-actions-and-turns). | Retry of a Mission; rematch |
| Tactical combat report | The [record of what the Tactical combat of one Mission came to](#tactical-combat-report), or of what was drawn where the Mission was settled quickly, kept as part of the [Turn report](../foundation/campaign-state.md#glossary) of the [Advance turn](../foundation/engine-contract.md#player-actions-and-turns) that resolved the [Mission](domain-model.md#leads-investigations-mission-sites-and-missions). | Combat report, naming that of a Mission; battle result |
| Loss severity | Of a Lost Mission: how much of its [Enemies](domain-model.md#combatants)' strength still stands when its fight ends, i.e. the [Attribute levels](attributes.md#glossary) of its Enemies still [able to fight](combat.md#condition-and-strength-in-a-fight), each lowered by the share of their [Health](attributes.md#glossary) that they have lost, as a share of the Attribute levels of all its Enemies. Their [exhaustion](agents-spec.md#condition-of-a-combatant) does not count. It is above 0 and at most 1. |  |
| Capable for deployment | Of an [Agent](domain-model.md#agency-and-agents): neither too badly wounded nor too exhausted to fight, so that they would not be [Incapacitated](combat.md#condition-and-strength-in-a-fight) as soon as their fight begins. |  |
| Scheduled Mission site | A [Response Mission site](domain-model.md#leads-investigations-mission-sites-and-missions) that a ScheduledMissionSite creates at a fixed turn number, rather than a [Faction operation occurrence](domain-model.md#factions), so that the story can bring a [Faction](domain-model.md#factions)'s operation at a set moment of every [Campaign](../foundation/core-concepts.md#campaign-and-session). |  |
| Scheduled origin | The origin of a Scheduled Mission site: its ScheduledMissionSite, together with the FactionOperationLevel that its MissionSiteArchetype serves. |  |
| Deployable Agent | A [Serving](agents-spec.md#agent-statuses) Agent whom the player could [deploy](#deploying-agents) now while the [Transport cap](domain-model.md#agency-and-agents) has a place left: they are [In base](agents-spec.md#agent-statuses), can take orders, and are Capable for deployment. A [Recovering](agents-spec.md#agent-statuses) Agent is In base but cannot take orders, so they are never a Deployable Agent. |  |

# Mission GDRs

A Mission site has a MissionSiteArchetype and a [Mission](domain-model.md#leads-investigations-mission-sites-and-missions) a MissionArchetype as its [Archetype](../foundation/core-concepts.md#campaign-instances); both are [Game Data Record](../foundation/core-concepts.md#game-build-and-content) (GDR) [Types](../foundation/core-concepts.md#data-modeling). A third GDR Type, the ScheduledMissionSite, creates a Scheduled Mission site.

## MissionSiteArchetype

A MissionSiteArchetype describes one kind of Mission site. It names no [Faction](domain-model.md#factions), so that several Factions can share one: which Faction a Mission site targets comes from what created it.

| Property | Meaning |
| --- | --- |
| `name` | The display name of the kind of Mission site. |
| `kind` | `initiative` for an [Initiative Mission site](domain-model.md#leads-investigations-mission-sites-and-missions), or `response` for a Response Mission site. |
| `expires_in_turns` | For how many [Advance turns](../foundation/engine-contract.md#player-actions-and-turns) a new Mission site waits for a team before it is Expired, at least 1, so that the player has as many [Turns](../foundation/engine-contract.md#player-actions-and-turns) in which to deploy. |
| `combat_map` | The identifier of the [CombatMap](tactical-combat.md#combatmap) on which a Mission there is fought. It shows what the Mission is about, e.g. a fenced outpost with the Enemies inside it. |
| `team_limit` | The Team limit of such a Mission site, a whole number of at least 1, by the room that the [Combat map](tactical-combat.md#combat-map) has. |
| `enemies` | Which [Enemies](domain-model.md#combatants) are present, and how many of each: a map from the identifier of an [EnemyArchetype](combat.md#enemyarchetype) to a count. Every Mission site has at least one [Enemy](domain-model.md#combatants). |
| `on_win` | Only for the `initiative` kind, and optional: an [Effect list](../foundation/effect-lists.md#glossary) that says what a Won Mission gives. It may hold `money` and `funding` of at least 0, `panic` of at most 0, and `eliminate_faction`. |
| `first_win_phrase` | Only for the `initiative` kind, and required: the words that name the first Won Mission at a Mission site of this MissionSiteArchetype, e.g. "first apprehension", where the player reads that this win lets more Agents work on [Contracting](agents-spec.md#assignments). |
| `can_exist_when` | Only for the `initiative` kind, and optional: a [Condition](../foundation/conditions.md#glossary) that must hold for such a Mission site to have a [reason to exist](#whether-a-mission-site-can-exist). It may ask `mission_won` and `lead_completed`. |
| `operation_level` | Only for the `response` kind, and required: the `level` of the [FactionOperationLevel](factions.md#factionoperationlevel) that the MissionSiteArchetype serves, which sets what is at stake. Every level at which a Faction can carry out an operation is served by at least one MissionSiteArchetype. |

## MissionArchetype

Every Mission has the one MissionArchetype as its Archetype. Every Mission behaves the same, and what distinguishes one from another is its Mission site and its team.

| Property | Meaning                                  |
| -------- | ---------------------------------------- |
| `name`   | The display name of the kind of Mission. |

## ScheduledMissionSite

A ScheduledMissionSite describes one Scheduled Mission site that every Campaign meets at the same turn number. A Faction has at most one for each turn number.

| Property | Meaning |
| --- | --- |
| `turn` | The number of the first [Turn](../foundation/engine-contract.md#player-actions-and-turns) in which the player can deploy to the Scheduled Mission site, at least 2. |
| `faction` | The identifier of the [FactionArchetype](factions.md#factionarchetype) whose Faction carries out the operation and is the target. |
| `mission_site_archetype` | The identifier of a MissionSiteArchetype whose `kind` is `response`. |

## FactionOperationLevel properties used by Missions

The stakes of a Response Mission site come from its [Faction operation level](factions.md#glossary) and not from its MissionSiteArchetype, so that all operations of one severity pay and cost the same. Two Effect lists of the FactionOperationLevel hold them.

| Property | Effect kinds it may hold |
| --- | --- |
| `on_win` | `money`, which the [Agency](domain-model.md#agency-and-agents) gains, and `funding`, by which its funding rises, each at least 0. |
| `on_ignored_or_lost` | `panic`, by which [Panic](domain-model.md#campaign-standing) rises, at least 0; `funding`, which is below 0 where the Agency loses funding; and `defeat`, which loses the Campaign. |

# Mission site creation

A Mission site comes into existence only during an Advance turn, and with it its Enemies, who belong to it alone. It targets one Faction, whose Enemies these are. It remembers where it came from and the [Combat rating](combat.md#condition-and-strength-in-a-fight) its Enemies had at first, so that how strong it was stays known after a fight has changed them. It is created in one of three ways:

- **From a completed [Investigation](domain-model.md#leads-investigations-mission-sites-and-missions):** completing a [Lead](domain-model.md#leads-investigations-mission-sites-and-missions) can create an Initiative Mission site, which targets the Faction of the Lead.
- **From a Faction operation occurrence:** each one creates one Response Mission site.
- **From a ScheduledMissionSite:** the story creates one Scheduled Mission site, unless the Faction is [Eliminated](domain-model.md#factions) by then.

## Mission site Effect kind

Game data creates an Initiative Mission site through the [Effect kind](../foundation/effect-lists.md#glossary) `create_mission_site`, whose value is the identifier of a MissionSiteArchetype of kind `initiative`. Completing the same Lead again creates another Mission site.

## Scheduled Mission site creation

A Scheduled Mission site comes alongside a Faction's own operations and changes nothing about them: neither when the next one comes, nor how severe it is, nor which one it is.

## MissionSiteArchetype selection

A Faction operation occurrence fixes how severe the operation is, not which operation it is. That is drawn at random, all alike, from the MissionSiteArchetypes of that severity, and a Faction does not carry out the same operation twice in a row when it has another.

# Whether a Mission site can exist

A Mission site is a place worth going to only while there is something there to act on. So it loses its reason to exist when the Faction it targets is Eliminated, or when the `can_exist_when` of its MissionSiteArchetype does not hold, and an Active Mission site without a reason to exist is closed, without reward or penalty. A Lead that would only create such a Mission site is not worth investigating either, so the [availability of a Lead](leads-and-progression.md#lead-availability) asks the same question before any Mission site exists.

## Mission won Condition kind

The [Condition kind](../foundation/conditions.md#glossary) `mission_won` asks whether a Mission of one kind has been Won, so that a win can open the way to what comes next. Its value is the identifier of a MissionSiteArchetype, of either kind. It asks of one Faction, e.g. that of the Lead whose discovery depends on it, so a win against another Faction does not count.

## Mission won with Enemy Condition kind

The Condition kind `mission_won_with_enemy` asks whether the Agency has won a Mission against the Faction where one kind of Enemy stood. Its value is the identifier of an EnemyArchetype. What follows from facing that Enemy, e.g. questioning what they knew, thus opens wherever the Agency faced them, whether at a Mission site it sought out or at one that a Faction operation brought. What became of the Enemy in the fight plays no part.

# Mission site lifecycle

A Mission site is Active from its creation and leaves that state once: when a team is deployed to it, when it runs out, or when it loses its reason to exist.

| From     | To        | When                                                         |
| -------- | --------- | ------------------------------------------------------------ |
| Active   | Deployed  | The player deploys a team to it.                             |
| Deployed | Concluded | Its Mission is resolved, whether Won or Lost.                |
| Active   | Expired   | No team was deployed to it in time.                          |
| Active   | Cancelled | It [can no longer exist](#whether-a-mission-site-can-exist). |

# Mission lifecycle

A Mission is one attempt at a Mission site: the team the player sent and what became of it. It is Deployed until it is decided in the next Advance turn, and then Won or Lost for good.

| From     | To   | When                                                              |
| -------- | ---- | ----------------------------------------------------------------- |
| Deployed | Won  | Its [Combat outcome](combat.md#combat-rounds-and-results) is Won. |
| Deployed | Lost | Its Combat outcome is Retreated or Wiped.                         |

A Mission is a [Campaign instance](../foundation/core-concepts.md#campaign-instances) of its own and not a part of its Mission site, because the two tell different stories: the Mission site's lifecycle describes the opportunity, and the Mission's lifecycle describes the attempt. A Mission also keeps who was sent, so that this stays known once the team is home again.

"Deployed" names three states that always hold together: that of a Mission that still has its [Current team](domain-model.md#leads-investigations-mission-sites-and-missions), that of its Mission site, and the [Assignment](domain-model.md#agency-and-agents) of each Agent in that team.

# Deploying Agents

The player deploys one team to an Active Mission site, at once and for good: nobody joins it later, and nobody can be called back. Only Agents on a [Base Assignment](agents-spec.md#assignments), i.e. on [Standby](agents-spec.md#assignments) or [Training](agents-spec.md#assignments), can go, so an Agent at work elsewhere must be recalled first.

Two limits hold beside each other. The [Transport cap](domain-model.md#agency-and-agents) says how many Agents can be out on all Missions together, and the Team limit how many of them can go to one Mission site. The Team limit is a limit of the place, and no hint how many Agents a Mission needs.

How likely a team is to win at this Mission site is told by the Odds of a Mission, so the player decides by them whom to send. The Combat rating of the team and that of the Enemies tell something else, i.e. who is stronger in general. Enemies who wait in rooms they know are harder to beat than the same Enemies on a street, and a Combat rating knows nothing of that. So a team that is as strong as the Enemies may well have poor odds.

A tired Agent can still be deployed, even one who is not [Fit to start work](agents-spec.md#assignments), because sending a tired team may be the only way to answer a Mission site. Only an Agent who could take no part in the fight, i.e. one who is not Capable for deployment, is never sent.

**Formulas:** [Transport cap](../../../derived/formulas.md#missions--transport-cap), [odds to win](../../../derived/formulas.md#odds-of-a-mission--odds-to-win), and [who is Able to fight](../../../derived/formulas.md#able-to-fight).

# Mission resolution

The end of a Turn resolves every deployment. Each Mission is a [Tactical combat](tactical-combat.md#combat-map) on the Combat map of its Mission site, in the [Simultaneous](tactical-combat.md#play) [Combat mode](tactical-combat.md#play), between the Agents and the Enemies as they are at that moment. For each the player decides whether they [play it](#playing-a-mission), [auto-resolve it](#auto-resolving-a-mission), or [settle it quickly](#settling-a-mission-quickly) without having it fought.

The Missions are resolved in the order in which the player deployed them, and none of them changes how another goes. All of them are decided before anything else of the Advance turn happens, so that nobody fights while they already know how the Turn went on. As long as none of them is decided, the player can still go back to the Turn.

## Playing a Mission

The player leads their Agents, and the [Tactical AI](tactical-ai.md) leads the Enemies. The Tactical AI also leads every Agent to whom the player gives no order, because nobody wants to order sixty Agents one by one. A player who orders nothing sees the very fight that auto-resolving the Mission would have brought.

The player sees what their Agents know of the Enemies, and no more. Once the fight is over, they see everything that both sides did.

The engine fights the Tactical combat itself, from the orders that the player gave, and takes a Combat outcome from nobody. So no user interface can make a Mission end as the rules would not.

A fight that is under way is no part of the [Campaign](../foundation/core-concepts.md#campaign-and-session), which knows only whole [Player actions](../foundation/engine-contract.md#player-actions-and-turns). So a player who leaves a fight halfway loses it. They then decide anew how the Mission is fought or, where they were redoing the Mission, keep its earlier outcome. A Mission that the player has played to its end stands, because a defeat that could be fought again and again would mean nothing.

## Auto-resolving a Mission

Not every fight is worth the player's time. An auto-resolved Mission is still fought shot by shot, by the same rules, and the player can watch it afterwards. So a team is worth the same whether or not the player leads it.

An [Autopilot AI](../foundation/engine-contract.md#principals-and-access) plays no Mission. The Missions of a Turn that it ends are all auto-resolved, as they would be for the player, unless somebody asked to have them [settled quickly](#settling-a-mission-quickly). So what an Autopilot AI shows about the balance holds for the player's own Campaigns too.

## Redoing a Mission

A player who does not play a Mission leaves its decisions to the game, and may then see a loss that they could have prevented. The Redo of a Mission gives them these decisions back. The Tactical combat of an auto-resolved Mission begins again from the same seed, so that only the orders of the player make it go otherwise. One that was settled quickly is fought for the first time.

- **When:** before the Turn goes on, and at any time in the next Turn.
- **How often:** as often as the player likes. The last outcome counts, also when it is the worse one.
- **Which Missions:** those that were auto-resolved or settled quickly at first. One that the player played from the beginning stands.
- **What it changes:** the Turn ends anew, with the new outcome of this Mission and the earlier outcome of every other. What the player has done in the next Turn is lost, because they decided it in a world that is gone.

To end the Turn anew, the engine goes back to the [Autosave](../foundation/saves.md#autosave-kinds) that holds its end. So a Mission cannot be redone where that Autosave is not kept, e.g. while the [Autosave limit](../foundation/saves.md#limits) is 0.

## Settling a Mission quickly

A large Tactical combat takes minutes, even when nobody watches it. So the player can also settle a Mission quickly, which takes no time. Nobody fights then. A single draw against the odds of the team decides whether the Mission is Won, and the game draws the [Aftermath](odds-of-a-mission.md#aftermath), i.e. what the fight would have left behind. All that follows from a fight follows from it in the same way.

Both the odds and the Aftermath were learned from Tactical combats. So in the long run a team wins as often and loses as many Agents as if all its Missions were auto-resolved, and settling them quickly saves time and nothing else. A single Mission may still end otherwise than its Tactical combat would have. And nobody can watch it afterwards, because there was no fight.

The Missions take most of the time of a Campaign that an [Autopilot AI](../foundation/engine-contract.md#principals-and-access) plays. So whoever engages [Autopilot](../foundation/engine-contract.md#autopilot) may have the Missions of all Turns that it ends settled quickly, e.g. to see within seconds how a whole Campaign goes. The game never does so unasked, because the odds are only an estimate, and what comes of them tells less about the balance of the game.

The Tactical combat report of such a Mission says that it was settled quickly, so that nobody looks for a fight that never was.

**Formulas:** [odds to win](../../../derived/formulas.md#odds-of-a-mission--odds-to-win) and [everything that is drawn afterwards](../../../derived/formulas.md#settling-a-mission-quickly).

## Resolving one Mission

When the fight is over, every Agent who is still alive comes home, whether the Mission was Won or Lost, and one who is Incapacitated too. Survivors who were hurt go to [Recovery](agents-spec.md#assignments), and the others to Standby. They are worn out, they have [grown](agents-spec.md#mission-growth) from what they lived through, and the [equipment of the team](equipment.md#mission-equipment) is settled. Last, the Consequences apply.

## Mission exhaustion

A Mission wears out its survivors beyond what the fight itself took out of them, and the more so the larger the share of the team that was [Killed](agents-spec.md#agent-statuses), so that a bloody Mission takes its survivors out of action for a long rest. Every survivor of a team tires alike by it, and whatever the Combat outcome, so that retreating is never a way to spare exhaustion.

**Formula:** [exhaustion of survivors](../../../derived/formulas.md#missions--exhaustion-of-survivors).

# Tactical combat report

A Tactical combat report tells the player what the fight of a Mission came to: its Combat outcome and how long it took, how each [Combatant](domain-model.md#combatants) began and ended it, who killed the dead, how much harm each did and took, and the Combat rating of each side at its start and at its end. It says nothing of single shots. Whoever wants to see those has the Tactical combat fought again from the [Tactical setup seed](tactical-combat.md#play) that the report holds, and sees exactly what happened, the orders of the player included. The report of a Mission that was settled quickly tells the same things, but there is no fight to see.

The Turn report keeps it in full until the next Advance turn. For the rest of the Campaign the [History](../foundation/campaign-state.md#glossary) keeps only how each Combatant began and ended the fight, and the Combat ratings.

# Consequences

What a Mission site changes in the end depends on its kind: an Initiative Mission site only rewards a win, while a Response Mission site rewards a win and punishes a loss and neglect.

| What happened | Initiative Mission site | Response Mission site |
| --- | --- | --- |
| Mission Won | The `on_win` of its MissionSiteArchetype. | The `on_win` of its Faction operation level. |
| Mission Lost | Nothing. | The `on_ignored_or_lost` of its Faction operation level, in part. |
| Expired | Nothing. | The same in full. |
| Cancelled | Nothing. | Nothing. |

## Loss scaling

A team that fails but wears its Enemies down spares the Campaign part of the harm, so that attempting a [Response Mission](domain-model.md#leads-investigations-mission-sites-and-missions) and failing differs materially from ignoring it, as [F. Mission commitment: force concentration, casualties, and partial success](../../../game-design-brief.md#f-mission-commitment-force-concentration-casualties-and-partial-success) in the game design brief requires. The loss of funding and the rise of Panic shrink in proportion to the Loss severity: the fewer and the weaker the Enemies left standing, the smaller both are. A `defeat` is never softened: whatever the team achieved, a Lost Mission of that kind loses the Campaign.

**Formulas:** [Loss severity](../../../derived/formulas.md#missions--loss-severity), [Panic after a Lost Mission](../../../derived/formulas.md#missions--panic-after-a-lost-mission), and [funding after a Lost Mission](../../../derived/formulas.md#missions--funding-after-a-lost-mission).

# Player-visible information

A player decides where to send a team from what stands at a Mission site and what its outcome would change, so nothing about a Mission site or a Mission is hidden, the strength of its Enemies and its Combat map included. Only three things are: the `can_exist_when` of a Mission site, where on the Combat map the Enemies start, and what the story has scheduled, until its Mission site is there.

The [Tactical setup seed](tactical-combat.md#play) of a Mission that is still to be fought tells more than the player may know, i.e. where the Enemies start, how the fight goes when nobody orders anything, and what is drawn when the Mission is settled quickly. A user interface needs it to have the Mission fought. So the [Session controller](../foundation/engine-contract.md#principals-and-access) receives it and shows the player nothing of this, and an Autopilot AI does not receive it.

# TODOs

- TODO (later): Faction suppression as one of the [Consequences](#consequences) of a Mission or a Mission site.
- TODO (later): A second attempt at a Mission site, as a transition of the [Mission site lifecycle](#mission-site-lifecycle).
