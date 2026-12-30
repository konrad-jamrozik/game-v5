# Timeline

| Metadata | Value |
| --- | --- |
| Spec ID | TIMELINE |
| Family | Foundation |
| Audience | Engine designer, UI designer, Implementer |
| Owns | What the Timeline is made of, how undo and redo go back and forward within a Turn and across Turns, and what returning to a World state guarantees. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Design Specification Conventions](../../governance/conventions/design-spec-conventions.md) |

# Overview

Undo lets the player take back a decision and try another. The [Timeline](engine-contract.md#persisted-data) of a [Campaign](core-concepts.md#campaign-and-session) makes this possible: it keeps the [World state](engine-contract.md#player-actions-and-turns) the current [Turn](engine-contract.md#player-actions-and-turns) started in and, for each [Player action](engine-contract.md#player-actions-and-turns) since, a Timeline entry holding the action and the World state it produced. Undo and redo then only move the [Timeline pointer](engine-contract.md#persisted-data) between them, at no gameplay cost. The Game rules never read the Timeline beyond its Current world state.

The Turn divides undo and redo into two forms. [Action navigation](#action-navigation) moves the Timeline pointer within the current Turn and never leaves it. [Autosave navigation](#autosave-navigation) goes back and forward across Turns by loading the [Autosaves](saves.md#autosaves) of [Saves](saves.md). Either way, the Current world state becomes exactly the one the Campaign first reached, so play continued from there unfolds as if nothing had been undone, as long as the Campaign's settings stay unchanged.

# Glossary

| Term | Definition |
| --- | --- |
| Timeline entry | One [Player action](engine-contract.md#player-actions-and-turns) of the current [Turn](engine-contract.md#player-actions-and-turns), other than [Advance turn](engine-contract.md#player-actions-and-turns), together with the [World state](engine-contract.md#player-actions-and-turns) it produced, as the [Timeline](engine-contract.md#persisted-data) holds them after its [Turn-start state](engine-contract.md#player-actions-and-turns). |
| Undone action | A Timeline entry after the [Timeline pointer](engine-contract.md#persisted-data), which redo can reach again. The Undone actions are always the last Timeline entries of the Timeline, and committing a new action removes all of them. |
| Furthest progress Autosave | The [Autosave](saves.md#autosave-kinds) holding the furthest [World state](engine-contract.md#player-actions-and-turns) of the current line of play, which the [Session controller](engine-contract.md#principals-and-access) left by going back through [Autosave navigation](#autosave-navigation), so redo can return to it, e.g. to a Turn the player has not ended and that therefore has no Turn-end Autosave. |

# Timeline structure

The Timeline holds the [Turn-start state](engine-contract.md#player-actions-and-turns) of the current Turn, followed by that Turn's Timeline entries in the order they were committed. The [Timeline pointer](engine-contract.md#persisted-data) is always on the Turn-start state or on one Timeline entry, and the [Current world state](engine-contract.md#player-actions-and-turns) is the Turn-start state or the [World state](engine-contract.md#player-actions-and-turns) of that Timeline entry.

When the player commits a [Player action](engine-contract.md#player-actions-and-turns) other than [Advance turn](engine-contract.md#player-actions-and-turns), every Undone action is removed for good, because a new decision makes another future. The Player action and the World state it produced become the last Timeline entry, and the Timeline pointer moves to it.

The following two drawings show one example [Turn](engine-contract.md#player-actions-and-turns) with four Timeline entries. The first starts after the fourth Player action and shows undo.

![One Turn: the Turn-start state, which has no Timeline entry, then the four Player actions Hire an Agent, Assign Agents, Purchase an upgrade, and Assign Agents, the last of which gives the Current world state. The Turn-end Autosave, written on Advance turn, comes after them. Four arrows lead back one Timeline entry after another, and a fifth leads back to the Turn-start state all at once.](../../../images/visuals/timeline/undo-within-a-turn.svg 'Undo moves the Timeline pointer back, one Timeline entry at a time or all at once. It never leaves the Turn.')

The second drawing starts where the first one ends, at the Turn-start state, and shows redo.

![The same Turn after undo: the Turn-start state, which has no Timeline entry, is the Current world state, and the four Player actions after it, i.e. Hire an Agent, Assign Agents, Purchase an upgrade, and Assign Agents, are Undone actions. Four arrows lead forward one Undone action after another, and a fifth leads to the last one all at once. The Turn-end Autosave is written on Advance turn.](../../../images/visuals/timeline/redo-within-a-turn.svg 'Redo moves the Timeline pointer forward over the Undone actions, one at a time or all at once. A new Player action would remove them for good.')

The drawings read as follows:

- **The horizontal line:** the line is one Turn. It begins at the Turn-start state and ends where the player advances the Turn.
- **Circles:** each circle is one Timeline entry. An arrow ending at a circle means the Timeline pointer moves to that Timeline entry, so its World state becomes the Current world state.
- **The diamond on the left:** this is the Turn-start state, in which no Timeline entry has been committed. The Timeline itself holds it, so undo reaches it whether or not any [Campaign save](engine-contract.md#persisted-data) exists.
- **The diamond on the right:** this is the [Turn-end Autosave](saves.md#autosave-kinds), which [Saves](saves.md#autosaves) writes. It holds the [Campaign state](core-concepts.md#campaign-and-session) with the [Turn-end state](engine-contract.md#player-actions-and-turns) as its Current world state: the World state just before the player ends the Turn, and the one that is current when that Campaign save is loaded.
- **Dashed circles:** these are Undone actions.
- **Advance turn:** the rectangle is the engine applying Turn advancement. Advance turn is not a Timeline entry, and no World state lies inside it.

# History, Timeline, and Campaign save

Three things keep a [Campaign](core-concepts.md#campaign-and-session)'s past, for different purposes.

| Kept past | What it records | Read by the Game rules | Effect of undo within a Turn | Stated in |
| --- | --- | --- | --- | --- |
| [History](campaign-state.md#glossary) | What the end of each Turn writes, from the start of the Campaign | Yes | None | [World state and History](campaign-state.md#world-state-and-history) |
| Timeline | The Turn-start state and the Timeline entries of the current Turn | Only its Current world state | Moves the Timeline pointer back by one | [Timeline structure](#timeline-structure) |
| Campaign save | A persisted copy of the Campaign state | Never | None, except that the [Current Autosave](saves.md#autosave-kinds) is replaced to match | [Saves](saves.md) |

The History and the Timeline are independent. A game without undo would have no Timeline entries to navigate and would still need the History; e.g., a chart of money over past Turns reads a Turn series in the History. Starting a new Timeline, as [Advance turn does](#timeline-entries), never removes anything from the History.

# Timeline entries

Each committed Player action other than Advance turn is exactly one Timeline entry, whoever made it: a [Player cheat action](engine-contract.md#player-actions-and-turns) is undone like any other, and an [Autopilot engagement](engine-contract.md#autopilot) is not one undo unit, because each action of its [Autopilot AI](engine-contract.md#principals-and-access) is a Timeline entry of its own. What is no Player action is no Timeline entry, e.g. saving, or a change of [Campaign configuration](campaign-state.md#glossary).

Advance turn is a Player action and not a Timeline entry. It discards the Timeline of the Turn it ends, including its Undone actions, and starts that of the next Turn, which holds the new Turn-start state and no Timeline entry. Undo within a Turn therefore never reverses Advance turn.

The Timeline does not depend on any Campaign save: it holds its Turn-start state itself, so undo within the Turn works even when no [Autosave](saves.md#autosave-kinds) was kept. It has no length limit, and navigating it has no gameplay cost.

# Action navigation

Action navigation is undo and redo within the current Turn, one Timeline entry at a time or all of them at once. It changes nothing but the Timeline pointer: undo moves it back toward the Turn-start state and turns the Timeline entries it leaves into Undone actions, and redo moves it forward to the last Timeline entry. It never leaves the current Turn; going back to an earlier Turn, and forward again, is [Autosave navigation](#autosave-navigation).

# Autosave navigation

Autosave navigation is undo and redo across Turns. The Timeline of an ended Turn is gone, so going back to it means loading an [Autosave](saves.md#autosave-kinds). Each step loads the nearest Autosave on the current line of play that lies before or after the Current world state, i.e. the end of a Turn, or the start or the end of the latest Autopilot engagement.

Looking back is not yet a decision, so the player must not lose their place by it: before the first step back, the engine keeps where the player was as the Furthest progress Autosave, and going forward lands on the same Autosaves in reverse and ends there. Once the player makes a new Player action in the past, that future is abandoned, and its Autosaves are removed.

Some things about a step across Turns differ from what one might expect:

- **The present [Campaign configuration](campaign-state.md#glossary) stays:** Loading an Autosave this way keeps the Campaign configuration of the [Session](core-concepts.md#campaign-and-session), so that going back does not undo a change of difficulty. [Dev mode](engine-contract.md#principals-and-access) stays too.
- **Many actions at once:** A step can undo or redo at once many Player actions that an Autopilot AI made and the player did not choose, e.g. where an Autopilot engagement lasted longer than its Autosaves reach. The player is told before taking such a step.
- **Never by accident:** Undo within a Turn stops at the Turn-start state and does not go on into the Turn before. An interface may offer one control for both forms, but it then says which form the next use takes, because a step across Turns can undo far more.

The following two drawings show one example Campaign. The player played Turn 4, engaged [Autopilot](engine-contract.md#autopilot) at the start of Turn 5 with an [Autopilot Autosave limit](saves.md#limits) of 1, took over again at the start of Turn 9, ended Turn 9 after one action, and has committed three actions in Turn 10. The drawings leave out the Turns before Turn 4.

The first drawing shows five steps back.

![The Campaign from Turn 4 to Turn 10 with its Autosaves in their order: the Turn-end Autosave of Turn 4, the Engagement Autosave with which the Autopilot engagement begins, the Autopilot Autosave of Turn 8, the Disengagement Autosave with which Turn 9 begins, and the Turn-end Autosave of Turn 9. Autopilot also played Turns 5 to 7, and their Autosaves are gone. Five arrows lead back from the Current world state in Turn 10, each to the Autosave before it.](../../../images/visuals/timeline/back-across-turns.svg 'Autosave navigation goes back from one Autosave to the one before it. Step 4 crosses several Turns at once, because Autopilot played them.')

The second drawing starts where the first one ends and shows five steps forward.

![The same Campaign after five steps back: the Current world state is that of the Turn-end Autosave of Turn 4. Five arrows lead forward: to the Engagement Autosave, with which the Autopilot engagement begins, over Turns 5 to 7, as their Autosaves are gone, to the Autopilot Autosave of Turn 8, then to the Disengagement Autosave, to the Turn-end Autosave of Turn 9, and to the Furthest progress Autosave of Turn 10.](../../../images/visuals/timeline/forward-across-turns.svg 'Going forward lands on the same Autosaves in reverse. Step 5 loads the Furthest progress Autosave, so looking back costs no progress.')

The drawings read as follows:

- **Horizontal lines:** each line is one Turn, drawn as in [Timeline structure](#timeline-structure). Each circle is one Timeline entry.
- **Rectangles:** each rectangle is the engine applying a committed Advance turn.
- **Filled diamonds:** each is a Turn-end Autosave or an [Autopilot Autosave](saves.md#autosave-kinds), written just before the rectangle that follows it.
- **Squares:** the [Engagement Autosave](saves.md#autosave-kinds) is written where the Autopilot engagement begins, and the [Disengagement Autosave](saves.md#autosave-kinds) where it ends.
- **The Autopilot engagement:** the Autopilot AI ended Turns 5 to 8, and each got an [Autopilot Autosave](saves.md#autosave-kinds); with an Autopilot Autosave limit of 1, only that of Turn 8 is kept. One step therefore crosses the Turns from the Engagement Autosave to the Autopilot Autosave of Turn 8.
- **The triangle:** this is the Furthest progress Autosave. The first step back writes it in Turn 10, and the fifth step forward loads it.
- **After a step:** the loaded Autosave holds its own Turn's Timeline, so the player can then undo that Turn's Timeline entries one by one.

# Returning to a World state

Undo and redo restore, and never replay. After Action navigation, the Current world state is exactly the World state the Campaign reached when it first got there, and after Autosave navigation it is exactly the saved World state of the Autosave. So redo gives back what a Player action once produced, even when the Campaign configuration has changed since, and redoing what an Autopilot AI did does not ask any Autopilot AI to choose again.

A Player cheat action is undone and redone whether or not Dev mode is enabled, because doing so grants no [Developer API](engine-contract.md#api-surfaces) access.
