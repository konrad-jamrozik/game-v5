# History and Turn Report

| Metadata | Value |
| --- | --- |
| Spec ID | WHIST |
| Family | Foundation |
| Audience | Engine designer, UI designer, AI designer, Implementer |
| Owns | What a Campaign remembers about its past, in which form and for how long, and what the player can look up of the present and the past. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

The game often needs to know not only how things are but how they were, e.g. to chart money over the last 200 [Turns](engine-contract.md#player-actions-and-turns) or to report how each [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) of the last Turn went. A past value usually cannot be recomputed from the present, so the [Campaign](core-concepts.md#campaign-and-session) must keep it.

What a Turn leaves behind is written once, when Advance turn ends it, into the [History](campaign-state.md#glossary): a record of every ended Turn, reduced to bound its size, and a Turn series for each value whose past is charted. The most recent Turn is also kept in full, as the Turn report. Nothing within a Turn writes there, so undo and redo never reach it; the current Turn is shown in the same reduced form, derived from the [Timeline](engine-contract.md#persisted-data). History and Turn Report builds on [Campaign State](campaign-state.md), which places the History and the Turn report in Campaign state and keeps whatever can change during a Turn in the World state instead.

# Glossary

| Term | Definition |
| --- | --- |
| Retained | Describes model data kept available for the [Game rules](core-concepts.md#game-build-and-content), [Player API](engine-contract.md#api-surfaces) queries, or reference resolution. Retained describes availability, not where the data is kept: it may be in the [History](campaign-state.md#glossary) or in a [World state](engine-contract.md#player-actions-and-turns), e.g. a Retired Campaign instance. Retention does not establish mutability or a lifecycle state. |
| Retired | Describes a [Campaign instance](core-concepts.md#campaign-instances) that has left play and is therefore in the [Retired world state](campaign-state.md#glossary), where it stays, with every property at its final value, in every later [World state](engine-contract.md#player-actions-and-turns). It never becomes part of the History. The specification owning each Campaign instance [Type](core-concepts.md#data-modeling) states when its Campaign instances become Retired. |
| Turn series | Retained data recording one value at stated moments of every [Turn](engine-contract.md#player-actions-and-turns) of the [Campaign](core-concepts.md#campaign-and-session), from campaign creation onward, [kept in the History](#turn-series) for every ended Turn. |
| History entry | Retained data in the History describing one ended Turn: a reduced form of its [Turn-start state](engine-contract.md#player-actions-and-turns), of its [Turn-end state](engine-contract.md#player-actions-and-turns), and of the [Turn report](campaign-state.md#glossary) of the [Advance turn](engine-contract.md#player-actions-and-turns) that ended it, together with its Action record in full. Reduced means holding only part of that information, to bound what is retained. |
| Open History entry | What the History entry of the current Turn would hold if Advance turn ended it at the [Current world state](engine-contract.md#player-actions-and-turns), without the Turn report part, [derived](#open-history-entry) from the [Timeline](engine-contract.md#persisted-data). It is neither a History entry nor part of the History, and it changes with every [Player action](engine-contract.md#player-actions-and-turns), undo, and redo. |
| Action record | The [list](#action-record) of the [Player actions](engine-contract.md#player-actions-and-turns) of one Turn other than Advance turn, in the order they were committed, that a History entry or the Open History entry holds. |

# Historical fact preservation

A past value cannot always be recovered from its current replacement. E.g., once enemy-1 has lost 3 of the 10 Health they had left, the 7 they have left now do not tell that they began the fight with 10. So whatever the [Game rules](core-concepts.md#game-build-and-content) or the player will need of the past must be kept as it was, and must not be overwritten with current calculations. A past calculation kept this way is an [Authoritative value](core-concepts.md#value-classification).

Not everything is worth keeping, e.g. not every intermediate result of a calculation. What is kept is decided value by value, e.g. a value whose past the player wants to see in a chart has a [Turn series](#turn-series). Whatever a kept record refers to is kept as well; e.g., once enemy-1 is Retired after the [Mission](../mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) in which they fought, a [Tactical combat report](../mechanics/missions.md#tactical-combat-report) that names enemy-1 still leads to them.

# Turn series

A Turn series keeps the past values of one value available for the whole Campaign, so that the Game rules and the player can use them long after the value has changed; e.g., a chart of money over the last 200 Turns.

A Turn series records its value at fixed moments of each Turn, e.g. at its start or at its end. It starts with the Campaign and is never shortened, merged, or replaced by a summary. Each recorded value is a historical fact, also when the value it records is a [Derived value](core-concepts.md#value-classification), so it is never recomputed from the present.

The [History](campaign-state.md#glossary) holds the recorded values of every ended Turn. Those of the current Turn can still change, so they are read off the [Timeline](engine-contract.md#persisted-data) instead, and a value recorded at the end of a Turn has none yet; e.g., during Turn 205 a Turn series recorded at the end of each Turn holds 204 values.

# Turn report and history

The Turn report and the History entries keep what happened in a Campaign: the Turn report in full for the most recent committed [Advance turn](engine-contract.md#player-actions-and-turns), and one reduced History entry for every ended Turn. Reducing the earlier Turns bounds how much a long Campaign has to keep.

Both are written only by the Advance turn that ends a Turn: it replaces the [Turn report](campaign-state.md#glossary) and adds the History entry of that Turn. Nothing else changes either, so undo within a Turn never reaches them, and a History entry is never rewritten. What the latest History entry holds of the Turn report agrees with the Turn report itself. Both are part of [Campaign state](core-concepts.md#campaign-and-session), so loading a [Campaign save](engine-contract.md#persisted-data) also brings back its past.

## Action record

The Action record keeps what the player did in each Turn, which neither the Turn-start state, the Turn-end state, nor the Turn report can tell, so that a past Turn can show both its decisions and their outcome.

It lists every [Player action](engine-contract.md#player-actions-and-turns) of the Turn that was not undone, whichever [Principal](engine-contract.md#principals-and-access) made it, a [Player cheat action](engine-contract.md#player-actions-and-turns) like any other. Each item tells what was done and to what, e.g. which Agents were deployed. The Action record of the current Turn is read off the Timeline, so it follows every undo and redo.

## Open History entry

The Open History entry shows the current Turn alongside the ended ones, as it would end if Advance turn were committed now, so that the player can compare what they did so far in this Turn with earlier Turns.

It is not kept but derived from the Timeline, so every Player action, undo, and redo changes it by itself; e.g., undoing the hiring of an Agent removes the hiring from the Action record and the Agent from the Turn-end part, and redoing it puts both back. It has no Turn report part, because no Advance turn has ended the Turn yet; e.g., it holds no Tactical combat report. When the player ends the Turn, it becomes the History entry of that Turn, together with the reduced form of the new Turn report.

# Current world state, Turn report, and history

The player can look up what is true now and what happened earlier, one query for each part of Campaign state. Every [Player-visible](engine-contract.md#api-surfaces) value is returned by exactly one of them, the query of the part that holds it.

| What is looked up | What it holds | Detail |
| --- | --- | --- |
| The [Live world state](campaign-state.md#glossary) of the [Current world state](engine-contract.md#player-actions-and-turns) | Everything in the world that can still change, e.g. every [Campaign instance](core-concepts.md#campaign-instances) still in play. | Full |
| The [Retired world state](campaign-state.md#glossary) of the Current world state | Everything that has left play, and every fact recorded once for the rest of the Campaign, e.g. that something was discovered. | Full |
| The [Campaign configuration](campaign-state.md#glossary) | The settings of the Campaign. | Full |
| The Turn report | What the most recent Advance turn did, or nothing in the first Turn. | Full |
| The History | Every [History entry](#glossary), in Turn order, followed by the [Open History entry](#glossary). | Reduced |

E.g., a Mission that has been fought is Retired, so it is found in the Retired world state, while its Tactical combat report is found in full in the Turn report after the Advance turn in which it was fought, and in reduced form in the History. After an undo, the first two show the earlier World state.

The following two drawings show one example Campaign, first in the middle of Turn 8 and then after the Advance turn that ends it.

![Turns 6 to 8 on a line of time, and below it what can be looked up after the second Player action of Turn 8. The History, reduced: the History entry of Turn 6, the History entry of Turn 7, and the Open History entry, which reaches from the Turn-start state of Turn 8 to the Current world state. The Turn report, in full: what this Advance turn did, namely the one that ended Turn 7. The Current world state, in full: Turn 8 as it stands now.](../../../images/visuals/world-history/during-a-turn.svg 'The last Turn and the present can be looked up in full, and everything before them only reduced. Below each part of the line stands what tells of it.')

![Turns 7 to 9 on the same line of time after the next Advance turn. The History, reduced, now holds the History entry of Turn 7 and the History entry of Turn 8, which was open before. Turn 9 has its own Open History entry, no Player action yet in it. The Turn report, in full, tells what this Advance turn did, namely the one that ended Turn 8; the one before it is gone. The Current world state, in full, is the Turn-start state of Turn 9.](../../../images/visuals/world-history/after-advance-turn.svg 'Advance turn moves everything on by one Turn at once. What the earlier Turn report told is left only in the History entry of its Turn, reduced.')
