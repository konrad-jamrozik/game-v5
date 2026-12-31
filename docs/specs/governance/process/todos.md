# TODOs

| Metadata    | Value                                                           |
| ----------- | --------------------------------------------------------------- |
| Spec ID     | TODOS                                                           |
| Family      | Process                                                         |
| Audience    | Game designer                                                   |
| Owns        | The work the Game designer has set aside for later.             |
| Conventions | [Specification Conventions](../conventions/spec-conventions.md) |

# Overview

Each topic section below is one [Set-aside task](../conventions/spec-conventions.md#set-aside-tasks): work the Game designer has set aside for later, with the T3 thread it came from.

# Give the specifications the visuals of the artifacts

- Added: 2026-12-29 23:30 PST
- T3 thread: HTML spec visual upgrade
- T3 thread ID: `0475fe3b-cb99-427c-acce-cfaab224c9a0`

Bring the drawings, charts, and tables that the Game designer liked on the agent's claude.ai pages into the specifications that were written from those pages, as [Visual Conventions](../conventions/visual-conventions.md) says. The content comes from the specification of today, because the pages may be out of date, and only the visuals come from the page. A specification that never had such a page stays as it is.

The plan is on the page "Visual specs plan", <https://claude.ai/artifact/SA3PQEbdfaECZkMh4UAEkL>. It names 24 specifications, in five steps, and says for each from which page its visuals come and what in them has to be renewed. On 2026-12-30 the Game designer approved its four decisions, the groundwork, and step 1. Both are done: Visual Conventions, the pages at <https://konrad-jamrozik.github.io/game-v5/>, and [Balance Pass](../../implementation/mandatory/balance-pass.md) with its first study.

Now the Game designer looks at these pages, and says what they want changed and whether it goes on. Nothing more is upgraded before that. These steps are left:

1. Attributes, Tactical Detection, Tactical Strain, Agents, and Visual Design. The Game designer likes the pages "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, and "Detection redesign", <https://claude.ai/artifact/5wZPPEEAtanf4N2NXEq5D2>, most of all. This step is the first to need try-outs, results of formulas that a command takes from the code of the Implementation, and colours for the levels of an Attribute and for the two sides of a fight, which belong in Visual Design.
2. Tactical Combat, Tactical AI, and Missions.
3. Basic Autopilot AI, Domain Model, Effect Lists, Turn Advancement, Configuration, Engine Contract, and Odds of a Mission.
4. Values Screen, Campaign Estimator, Combat Simulator, Tactical Recordings, Agents View, Tutorials, and Performance Log.

Finished when every specification that the plan names is upgraded.

# Decide what becomes of the page with the Tactical AI tests in pictures

- Added: 2026-12-30 03:06 PST
- T3 thread: HTML spec visual upgrade
- T3 thread ID: `0475fe3b-cb99-427c-acce-cfaab224c9a0`

The page [Tactical AI tests in pictures](../../../tactical-ai-tests.html) is in use: [Tactical AI Tests](../../implementation/mandatory/tactical-ai-tests.md) leads to it, and `npm run ai:test:draw` in `game-v5-impl-web` writes it. It draws and explains each test, and leads to its fight in the game. But it is older than the Specification pages and does not fit among them:

- The menu of the pages does not list it.
- Its link back to Tactical AI Tests leads to a Markdown file, which the site does not have, so it is broken there.
- It has colours and typefaces of its own instead of those of [Visual Conventions](../conventions/visual-conventions.md).

The Game designer decides between three ways:

1. Its drawings and explanations move into Tactical AI Tests, and the page goes. The agent suggests this one, because everything about the tests is then in one place.
2. The page stays, with the common look, a right link, and a place in the menu.
3. The page goes without a replacement, and only the picture of all tests stays.

Finished when the chosen way is carried out, in the command that writes the page too.

# Bring the combat terms closer to military usage

- Added: 2026-12-29 23:30 PST
- T3 thread: Game terms vs military terms
- T3 thread ID: `c5944f79-ea19-4147-84e1-036f96b25baf`

Rename the combat terms that a military reader would misunderstand, and define the ones that are missing. The page "Military terms review", <https://claude.ai/artifact/MDyTS86xS7EKqWAzALzdVj>, compares the Glossaries with manuals of the US Army and the NATO glossary, and says what speaks against each change and how large it is. On 2026-12-27 the Game designer left this out of the integration of Tactical combat for the time being, as its step 10.

The page recommends seven renames:

| Now      | Proposed                                        |
| -------- | ----------------------------------------------- |
| Ducking  | Suppressed, which is a Prohibited synonym today |
| Pin      | Suppress                                        |
| Go round | Flank                                           |
| Go in    | Assault                                         |
| Watch    | Overwatch                                       |
| Stance   | Standing order                                  |
| Volley   | Shot process                                    |

It also recommends three new terms: Cover, Concealment, and Bound.

Open questions for the Game designer:

- Whether the first five renames and the three new terms are done, as one change. The page recommends it.
- Whether Stance becomes Standing order. It is the largest rename, with about 36 mentions in the specifications and up to 40 files of the Implementation.
- Whether Volley becomes Shot process, which is more accurate but sounds dry.
- Whether Cautious step becomes Glide step. The thread recommends to keep Cautious step.
- Whether any of the other four optional changes of the page is wanted, e.g. Full auto to Automatic fire.

Finished when the Game designer has decided about each, and the specifications, the game data, and the Implementation use the chosen terms.

# Look over what was built in late December

- Added: 2026-12-29 23:30 PST
- T3 thread: Simulator tooling cleanup
- T3 thread ID: `1d1f503f-7601-4bb6-b847-31a000e8c126`

The Game designer looks over what agents built and decided alone between 2026-12-27 and 2026-12-29. An agent cannot do this for them, and only carries out what they want changed:

- **The 21 Combat maps:** play a Campaign, fight on them, and say whether they are right. What was built is on the page "Tactical combat integration plan", <https://claude.ai/artifact/DibwgaBKHApbrfthiBUz7Y>, with what the agent chose under "What I chose for you while I built".
- **The first Flag:** press F9 in a fight at a moment that they dislike, with Dev mode on. The agent makes a Tactical AI test of it.
- **The development tools:** the page "Development tools review", <https://claude.ai/artifact/23np5FAptYogKiY7AEicoF>, says which tools to open first and numbers 127 decisions of the agent. On 2026-12-29 nothing was marked on it yet.
- **The Match-ups:** say whether to fight them during one night, 4 to 5 hours for about 1,700 teams, after a look at the teams on the same page. They tell whether the Weapon, Armor, or Explosive that costs more also wins more often. They need an approved Balancing request. The other run that the page asks for is no longer needed, because the first Balance pass played the Limit cases and the Campaigns.

Finished when the Game designer has said what they want changed, or that it stays as it is, for each of the four.

# Answer the small open offers

- Added: 2026-12-29 23:30 PST
- T3 thread: Pending plans and to-dos
- T3 thread ID: `09c52429-96f7-4471-bdd9-f3d196e26566`

Agents offered each of the following at the end of a T3 thread, and the Game designer has not answered yet. Each needs only a yes or a no, and is small enough for one change:

- **Show in the game which Tiles a Combatant weighed** in their last decision, each with the value of the best that they could do there, and a list of their best options. Today only the command `npm run ai:look` tells it. From the thread "Agent tooltip activity and gear", ID `c6c87c58-ff71-40ea-a0e8-14e11b85135a`.
- **Count more as cover in the Tactical AI tests:** the limit on stopping in plain sight counts cover only when it hides about two thirds of the body, so sandbags never count. The offer is to count half of the body. It applies to every test, so others may start to fail. From the same thread.
- **Show Time Units on the Test suite screen** in place of Combat rounds in the Simultaneous Combat mode. From the same thread.
- **Correct the label "If lost or expired"** in the Missions View. It suggests that both cost the same, but a Lost Mission usually costs less than an Expired one. From the thread "Compendium full formulas", ID `5008fb1a-ff53-4c0d-8ce5-86b96e48ec55`.
- **Add two invariants to the specifications:** an opponent of whom a side has no Contact changes nothing that this side decides; and the same setup, seed, and inputs always give the same Tactical combat. From the thread "Reducing Game Spec to High-Level", ID `2abd1f07-d3c5-4279-931a-8b79efa72072`.

Remove each one from this list once it is done or declined. Finished when none is left.

# Settle the open decisions from slimming the specifications

- Added: 2026-11-24 22:21 PST
- T3 thread: Merging Spec and Code Repositories
- T3 thread ID: `82296efa-3238-472a-9f0e-8ceb41fe87d2`

Settle the open decisions left from slimming the specifications. The 14 decisions the code cannot settle are on the page "Fourteen open specification decisions", <https://claude.ai/artifact/PDobEiPRZ1Vvh3Gr6ix6Ru>, each with a recommendation. The page is of 2026-11-23, i.e. older than the cut of the Design specifications of 2026-12-18 and than Attributes in the Campaign, so check first whether each decision still stands, e.g. decision 36 is about Combat experience, which no Design specification mentions any more. Two changes are recommended, still stand, and are not yet applied:

- GDRs: say that each Faction operation level is served by at least three MissionSiteArchetypes of kind response, rather than exactly three.
- GDRs: rename the heading "GDR catalog" to "Content intent".

# Design a Faction suppression mechanic

- Added: 2026-11-27 07:21 PST
- T3 thread: Autopilot Full Team Share Impact
- T3 thread ID: `3261ab9d-3d64-43b7-a059-cdfe14153942`

Design and add a Faction suppression mechanic, so that a player who presses a Faction early is not overrun by its first existential operation. The Autopilot studies of 2026-11-27 found that every existential defeat came from a level 5 operation at about Turn 150, when no Agency the AI could field rated more than about 100% of its 99 Enemies.

The Game designer's design: winning an Initiative Mission against a Faction delays that Faction's next escalation of its Faction activity level, e.g. by 1 Turn for `raid_safehouse`, 3 for `raid_outpost`, 10 for `raid_logistics_hub`, and 20 for `raid_regional_stronghold`. Each further win of the same MissionSiteArchetype against the same Faction delays less, so that a player cannot suppress a Faction indefinitely.

Open questions for the specification:

- How the delay shrinks with each repeated win, e.g. halving, and whether a delay of less than one Turn rounds to none.
- Whether the delays are GDR values of each MissionSiteArchetype of kind `initiative`, as the Game designer's numbers suggest.
- What the player sees, e.g. a Faction's "escalates no sooner than Turn N", since a delay the player cannot see is not one they can plan around.
- How it interacts with the Basic Autopilot AI, which already farms Won rungs to lower Panic, and with Operation level spacing, which already keeps level 5 operations 20 Turns apart.

Before designing it, look at the numbers again: the studies above are older than Tactical combat in the Campaign, and in the first Balance pass most Campaigns were lost to Panic, around Turn 146. That Balance pass also suggests to let the Factions grow more slowly, which serves the same purpose, so decide about both together. See "Balance the Campaign with Tactical combat".

Finished when Factions specifies the mechanic with its GDR values, the Implementation follows it, and a Balancing run shows whether existential defeats near Turn 150 fall.

# Let a quick shooter pay a smaller Shot cost

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Let a Combatant who is very good at fast shooting pay less for their shots in a Turn-based Tactical combat, e.g. a Shot cost 10% smaller, and perhaps raise their weapon or aim sooner. In a Phase every Combatant has the same time, and today only their Steps take less when they are quick: a Shot cost depends on the Weapon and the Shot type alone. The Game designer postponed this because it was not clear whether there is an Attribute for it.

Open questions:

- Which Attribute makes a shot cheaper. E.g., Shooting accuracy already narrows the Firing cone and Reflexes already decide who makes a Reaction shot, so either would count twice, and a new Attribute would be the thirteenth.
- Whether the whole Shot cost shrinks, or only a part of it that stands for raising the weapon or for the Aim. The game data holds only the whole.

Finished when Tactical Combat says what makes a shot cheaper and the Implementation follows it.

# Give the Tactical AI another design for real-time fights

- Added: 2026-12-25 22:45 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Change the design of the Tactical AI so that it passes its whole Test run in the Simultaneous Combat mode as well. On 2026-12-25 the Game designer decided to publish it before it did, since more tuning no longer brought it nearer. The T3 thread "Tactical AI design options" proposes what to change, on the page "Smarter Tactical AI", <https://claude.ai/artifact/A5h2LmAZTPWWrZoK1DMXMi>: above all, the Tactical AI should know the rooms, Doors, and windows of a building as places, and send teams in together.

What was found while the present Tactical AI was built:

- What a Combatant foresees is about right for the next 10 Time Units. For any later time they expect far too little danger.
- They expect every opponent behind cover to lean out or to get up. Only about a quarter of them do so within the next 60 Time Units.
- They choose a Strike and a Use explosive by estimates alone, without looking ahead at what comes of it.
- Each decision looks ahead at many shots, which takes long. So in a fight of more than 26 Combatants each of them weighs much less, and the slowest Time Units of the large fight of the Tactical combat benchmark still take longer than its Responsiveness target allows.

The page "Smarter Tactical AI" proposes six steps, in this order. One can stop after any of them. Steps 1 to 4 serve both Combat modes:

1. **A finer judge:** give every Tactical AI test a score, e.g. Agents lost, beside pass or fail, so that two versions can be told apart.
2. **Places for each building:** work them out in advance and draw them over the Combat map, so that the Game designer can correct them by eye before the Tactical AI uses them. Build them together with the stored places of "Make large Tactical combats faster without a screen".
3. **Doors and teams:** a team waits beside a Door, goes in together, and spreads out inside.
4. **How many are sent:** at least enough for the known Enemies, and at most as many as there are places.
5. **Trying Plans in the engine:** only in the Turn-based Combat mode, which alone has the time for it.
6. **A small learned judge of Plans:** last, because a first trial showed no benefit over a count of heads and health.

Open questions for the Game designer:

- Whether the Turn-based Combat mode stays. Step 5 depends on it.
- Whether to begin with steps 1 and 2.

Finished when the Tactical AI passes its whole Test run in both Combat modes and the large fight meets its Responsiveness target.

# Make large Tactical combats faster without a screen

- Added: 2026-12-27 20:25 PST
- T3 thread: Combat V2 headless slowdown
- T3 thread ID: `ed536eb0-aa6c-49bc-984e-9a0d8bd21f85`

Make a large Tactical combat that is fought to its end without a screen, as in an Autopilot run, take far less time. The page "Large fight speed estimate", <https://claude.ai/artifact/BkhvUcWomGGmtC5n8G8XmZ>, says where the time goes, lists 15 nested loops with their place in the code, estimates what each change saves, and says what is easy to get wrong. By its estimates, the large fight of the Tactical combat benchmark takes 17 s on one core today. All of it is worked out by math: nothing was measured for it and nothing is built.

What the page proposes, in this order:

- Profile one large fight, since the shares of the Tactical AI are only estimated. The Game designer wanted no such run so far, so ask first.
- Shorten the loops that change no decision, to about 12.5 s.
- Share what a side has worked out about the Combat map, and weigh stored places in place of every Tile, to about 8 s. The places are also part of "Give the Tactical AI another design for real-time fights", so build them once for both.
- Look only briefly at most options and play only the best two ahead, to about 3.8 s.
- Use WebAssembly only if that is not enough.

The Game designer decided on 2026-12-27 that the cores of the machine go to many Autopilot runs at once, one core for each, and that no single fight is split over several cores.

Finished when the Game designer is content with how long the large fight takes without a screen, and the Tactical AI passes its Test run at least as well as before.

# Tune the Turn-based Tactical combat

- Added: 2026-12-23 18:54 PST
- T3 thread: Turn-based vs real-time AI
- T3 thread ID: `e507a598-b2c6-440c-add3-4ea6fde69552`

Tune the values of a Turn-based Tactical combat once the Game designer has played it on the Combat simulator. They were set so that its systems make sense together, and not so that a fight is balanced: how much harm a shot does, how much Composure damage it does, and how much Energy a Sprint step takes are the same as in a Simultaneous one. The values to look at first are `phase_time` and `reaction_lead` in `tactical_combat_parameters.yaml` and the `shot_costs` of each Weapon in `weapon_handlings.yaml`. The Tactical AI must still pass its Test run with whatever they become.

Finished when the Game designer is content with how a Turn-based Tactical combat plays, with the values in the game data.

# Specify the Balance report and open it on the Values screen

- Added: 2026-12-29 23:30 PST
- T3 thread: Quick vs tactical combat
- T3 thread ID: `5ffe6be4-9fa6-4f33-b9cd-a9e63a994b92`

Specify how a Balance pass reports, and let the Game designer try out its suggestions, and Variants of their own, on the Values screen. The proposal is the page "From balance report to Variants", <https://claude.ai/artifact/VxaEeY4VUojGuGJBocxRLn>. On 2026-12-29 the Game designer decided that this comes before any suggestion of the first report is applied.

It waits for the Game designer's answers to the questions G to L at the end of the page. "Yes to all" is a full answer:

- G: whether the workflow diagram is right. [Balance Pass](../../implementation/mandatory/balance-pass.md#the-entire-process) already has it, and marks as planned what is not built yet. Each of the steps 3 to 5 below that builds such a part removes its mark.
- H: whether the report may be specified as it is now, for them to review the details afterwards.
- I: whether the report is kept as data from which a command builds the page.
- J: whether the charts stand on the tabs of the Values screen where they belong, and not all on one new tab.
- K: whether their yes to a Variant of their own counts whatever the Permission level of its category is.
- L: whether a suggestion may bring along an assumption for the Campaign estimator, which does not work out Recovery or how long a Mission site lasts.

The steps after that, none of which needs a Balancing run:

1. Specify the report as the first one is. Its example can be the [study of the first Balance pass](../../implementation/autopilot-studies/balance-pass-2026-12-29.md), which has all of its charts, each with its Result basis and its Detailed legend. The charts on the Autopilot simulator and on the Values screen show their [Result basis](../../implementation/mandatory/result-basis.md#what-every-result-says) from then on too.
2. Keep the report as data, with a command that builds the page. Build the first report again and compare it with the example.
3. Turn nine of the eleven suggestions of the first report into Variants. The other two, the repair of the Basic Autopilot AI and no more shots at nobody, change code, so they cannot be Variants.
4. Open a report on the Values screen, with its Variants and its charts, the measured ones beside the estimated ones.
5. Keep a list of the Game designer's own Variants, with a tick for those that the next Balance pass tries out.
6. Let the Balancing request and the command of a Balance pass take these Variants, and give the report a part for each.

Finished when the Game designer can open a report on the Values screen, save a Variant of their own, and have the next Balance pass try it out.

# Balance the Campaign with Tactical combat

- Added: 2026-12-28 01:10 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Balance the whole Campaign, together with the Game designer, now that every Mission is a Tactical combat. The `balance-the-game` skill carries it out. It begins with the study of the first [Balance pass](../../implementation/mandatory/balance-pass.md#rounds-of-a-balance-pass), [Balance Pass Study, 2026-12-29](../../implementation/autopilot-studies/balance-pass-2026-12-29.md). That Balance pass only measured and changed nothing. Its study says how far the game is from each Balance target and why, and which changes the agent suggests.

The Game designer wants to help with the balance, so do not start it alone. On 2026-12-29 they liked the report but did not want its suggestions applied yet, so "Specify the Balance report and open it on the Values screen" comes first. After that it goes on in this order:

1. They read the study, or the page "First balance report", <https://claude.ai/artifact/WrPDtj61i5b9fA7nPqyPkr>, which tells the same with charts. At its end the page asks them six questions, A to F, which wait until then.
2. They say which suggestions may be tried out, and give the Permission levels for them.
3. They also decide whether the Basic Autopilot AI is repaired before the values are tuned. On 2026-12-28 they wanted it to wait, and the study gives a reason to begin with it.
4. The next Balance pass tries out what they approved, and what they accept goes into the game through the `apply` skill.

Finished when every Balance target holds, or the Game designer is content without that, with the values in the game data.

# Let the agent balance the game alone

- Added: 2026-12-29 20:30 PST
- T3 thread: Quick vs tactical combat
- T3 thread ID: `5ffe6be4-9fa6-4f33-b9cd-a9e63a994b92`

Let the agent do more of a Balance pass alone, step by step, as [How far the agent is trusted](../../implementation/mandatory/balance-pass.md#how-far-the-agent-is-trusted) says. It begins after the next Balance pass, and goes in this order:

1. The Game designer secretly spoils one value, and a new agent looks for what is wrong.
2. When the agent finds it, a Balance pass goes on overnight without the Game designer, within what they approved.
3. Only then decide whether a program that uses the Claude Agent SDK should carry out the Balance passes in place of a T3 thread. It is worth the work when a Balance pass has to go on for days without an open thread, or when several agents should work on one at once. The command `npm run balance:pass` stays the same either way.

Finished when the Game designer has decided about the last step.

# Make the Combats of the game simpler than those of the simulators

- Added: 2026-12-29 08:50 PST
- T3 thread: Simulator tooling cleanup
- T3 thread ID: `1d1f503f-7601-4bb6-b847-31a000e8c126`

Take out of the Tactical combat of a Campaign the buttons and the information that a Player does not need there. In a Campaign it has to fit the Reference window, while the simulators, which only the Game designer uses, keep everything and have a much larger window. Its screen is apart from the simulators already, so nothing of these changes with it.

The Game designer wants to look at it in the game first, at the size of the Reference window, which Ctrl+X shows for every screen. So wait for what they say, and then take out what they name.

Finished when nothing is cut off at that size, and a Player can still lead a Tactical combat and follow it.

# Let Agents grow apart from one another

- Added: 2026-12-27 02:53 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Make the growth of Agents more interesting. As the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>, proposed, each Mission gives an Agent the same Attribute points in each of the twelve Attributes, so all Agents who survived as many Missions are alike. The Game designer accepted this for now. What an Agent does on a Mission could decide what they get better at, e.g. more Shooting accuracy for one who shoots, and Training could do the same.

Finished when two Agents who survived as many Missions can differ in their Attributes because of what they did.

# Add augmentations that raise Attributes

- Added: 2026-12-30 02:08 PST
- T3 thread: Attribute scale redesign
- T3 thread ID: `560977c0-fe1a-4087-8a3f-21f059983ba4`

Design augmentations, e.g. an implant or a power armor that raises Strength. The Game designer has decided one thing about them, on 2026-12-27 and for the page "Attribute ladder", <https://claude.ai/artifact/Q5ne29StntJwZa6h4yPk52>: an augmentation adds a fixed number of Attribute points. Each level of an Attribute costs more points than the one before, so an augmentation mostly repairs a weak Attribute, and lifts a strong one only by a part of a level.

Everything else about them is open, e.g. which there are, what an Agent or the Agency pays for one, and whether an Agent can lose it.

Finished when Attributes says what an augmentation does, and the game has the first ones.

# Add Motion to panels and dialogs

- Added: 2026-12-01 17:06 PST
- T3 thread: Game UI Panel and Popup Animations
- T3 thread ID: `ef07f7be-74c5-4e30-bf19-4ee02325a90e`

The proposal: a Motion section of the [Design tokens](../../design/ui/visual-design.md#glossary) in [Visual Design](../../design/ui/visual-design.md#design-tokens), with two or three durations and two easings; one rule for every view, which arrives by fading in and moving a few pixels and leaves faster than it arrived; no animation ever delays input; reduced motion replaces movement with an instant change or a plain fade; the [Screenshot](../../design/ui/visual-design.md#glossary) capture and the Playwright tests run with reduced motion. It rolls out in two passes: first the tokens, the reduced-motion rule and dialogs; then [Detail views](../../design/ui/gui.md#glossary), the [Settings panel](../../design/ui/gui.md#glossary), the open-Detail-view marker and numbers that count to their new value after [Advance turn](../../design/foundation/engine-contract.md#player-actions-and-turns).

The "Motion Lab" page, <https://claude.ai/artifact/1zL8MjpfTWYEj3CA58Jjvi>, is a clickable mock of the [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) screen with variants for the [Turn summary](../../design/ui/screens/turn-summary.md#glossary), opening, closing and switching Detail views, the open-Detail-view marker, the Settings panel and Advance turn.

Waits on: the [Game designer](../conventions/spec-conventions.md#participants) trying the variants in the Motion Lab and choosing one for each part of the screen.

Next: write the choices into Visual Design, adding the new token names to its Glossary, and build the first pass with the `apply` skill.

The source of the Motion Lab may be gone, so rebuild it from its page if it is needed again.

Finished when both passes are in the game.

# Decide the future of the Prologue

- Added: 2026-12-01 17:06 PST
- T3 thread: Showcase Campaign Prologue Tradeoffs
- T3 thread ID: `d16ff654-76bf-4bd6-93b8-396988680cbb`

The [Prologue](../../design/mechanics/turn-advancement.md#prologue) exists so that every screen, and every Screenshot, shows content from the first moment. Replacing it with a richer [Initial Campaign state](../../design/mechanics/domain-model.md#initial-campaign-state) would break the rule that every Campaign has the same initial [Campaign instances](../../design/foundation/core-concepts.md#campaign-instances), leave the [History](../../design/foundation/campaign-state.md#glossary) empty, and risk [Campaign states](../../design/foundation/core-concepts.md#campaign-and-session) no play can reach. Removing it would drop about 1,070 lines of policy code that breaks when balance changes.

Two middle options keep the Initial Campaign state rule:

- Load a [Campaign save](../../design/foundation/engine-contract.md#persisted-data) generated once, e.g. by an Autopilot AI playthrough. It keeps a real History but goes stale when the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) changes.
- Run the [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) for a fixed number of [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) on a fixed [Campaign seed](../../design/foundation/determinism-and-randomness.md#glossary). The content is then checked on that one seed instead of guaranteed on every seed.

Waits on: whether the Game designer wants either option drafted as a design change. Commit `4f5f196` since made the Prologue a value only the preset sets.

Finished when the Game designer has decided, and the Prologue is changed or stays.

# Decide whether to raise the art of the Quick combat replay

- Added: 2026-12-01 17:06 PST
- T3 thread: Combat Replay Visual Upgrade Ideas
- T3 thread ID: `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`

Decide whether this work is dropped, or whether it goes on for the figures of a Tactical combat. Since 2026-12-29 no Campaign has Quick combats, so the Quick combat replay is only seen in the simulators, and better art for it has lost most of its use. What follows is the plan as it stood on 2026-12-01. The sources of the prototypes lay in temporary folders and may be gone, so rebuild from the published pages. It also came from the T3 thread `Isometric Wireframe of Armored Soldier`, ID `5823a6e6-4870-4937-a243-f359390294cc`.

The goal is a step change in the [Combatants](../../design/mechanics/domain-model.md#combatants) of the [Quick combat replay](../../design/ui/screens/quick-combat-replay.md), toward a sober, tense, lived-in look, not a refinement of the current SVG figures. Its art direction is proposed in the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>, a private page that the Game designer has not yet reviewed: three mood pillars, squared Agents against asymmetric Enemies, values before hues, one cold light, no outlines, full bodies with legs, and a look of its own for each [Faction](../../design/mechanics/domain-model.md#factions). Blender and other external 3D modelling tools are ruled out.

The Game designer chose the route: rigged models, made by this pipeline.

1. **Input art:** the Game designer's reference images and the art bible.
2. **Image generation:** an image model makes a concept image of each body and each Weapon.
3. **T-pose:** Tripo turns the concept image into a T-pose of the figure.
4. **Model and rigging:** Tripo builds the 3D model and rigs it as Humanoid with the Mixamo skeleton, exported as GLB at 1k or 2k textures.
5. **Post-processing by Claude:** code poses the bones to hold, aim and fire each Weapon, adds the hit, [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) and dead poses, and brings the models into the [Quick combat replay](../../design/ui/screens/quick-combat-replay.md#glossary).

The "Rigged Soldier Trial", <https://claude.ai/artifact/9WLrvy1xwtr4hWbZEWf94Q>, is where this stands: one soldier and one rifle made this way, which hold, aim and fire with recoil, a muzzle flash and sound. It found:

- **Works as delivered:** all 65 Mixamo bones arrive, fingers included, so the hands close on the grip and the handguard.
- **Short arms:** the arms are short for a 187 cm figure, so the torso turns far side-on to shoulder the rifle.
- **Armor bends like cloth:** the model is one skin, so plates stretch when the arms come up.
- **Per Weapon work:** each Weapon needs its grip, handguard, butt, muzzle and casing points set by hand.
- **Size:** 4.8 MB for the soldier and 3.2 MB for the rifle at 4k textures; covering the content takes 8 [Agent](../../design/mechanics/domain-model.md#agency-and-agents) bodies, 27 [Enemy](../../design/mechanics/domain-model.md#combatants) bodies and 9 Weapons.

The earlier prototypes are superseded and remain only as reference: "Combatant Silhouettes", <https://claude.ai/artifact/AHLBGUConB9ysuWNciyicY>, for silhouettes told apart at 40 px; "Combatant Wireframes", <https://claude.ai/artifact/4KFEM2Lpwzheo6Y1KY9hYq>; and "Wireframe Combat Feed", <https://claude.ai/artifact/HmwisNXiWCzWgG1gbdhb6W>, whose playback of three fights, with turning to face the target, aiming, flinching and falling, is the motion the rigged models take over.

Next: put the trial soldier on the [Battlefield](../../design/ui/screens/quick-combat-replay.md#glossary) with 87 copies to measure the frame rate, as the trial recommends before more models are made; then add the missing poses; then the Game designer makes the remaining bodies and Weapons through the pipeline, and the new [Quick combat replay](../../design/ui/screens/quick-combat-replay.md#glossary) art is specified with the `apply` skill.

Finished when the Game designer has dropped it, or has said what the rigged models are for and they are in the game.

# Write one art bible for images, Sounds and music

- Added: 2026-12-01 17:40 PST
- T3 thread: Combat Replay Visual Upgrade Ideas
- T3 thread ID: `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`

Requested on 2026-12-01 by the Game designer, from the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>, which the T3 thread `Combat Replay Visual Upgrade Ideas`, ID `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`, wrote on 2026-11-28.

Postponed on 2026-12-16 in the T3 thread `Reducing Game Spec to High-Level`, ID `2abd1f07-d3c5-4279-931a-8b79efa72072`, until the Game designer raises it: it needs art direction the Game designer has not decided, and the Combatant Art Bible is not yet reviewed. Until then nobody writes it or fills its gaps with invented direction.

The game has no single source for its mood. Visual Design holds only the tokens and components of the GUI; [Music](../../design/ui/music.md) says how the [Soundtrack](../../design/ui/music.md#glossary) plays, and its moods are only a list in `assets/music/music-taxonomy.md`; Sounds says when each [Sound](../../design/ui/sounds.md#glossary) plays, not how it should sound; and the prompts that made the [Background artwork](../../design/ui/visual-design.md#glossary) and the reference images are not recorded. The Combatant Art Bible covers only the Combatants of the Quick combat replay.

The art bible extends that page to every medium, so that a new image, Sound or Soundtrack track can be made from it without the threads' context:

- **Mood:** the Combatant Art Bible's three pillars, "light is rationed", "issued, worn, repaired" and "the threat stays partly unseen", stated once for all media, with the Soundtrack's "psychological tension and the fear of the unknown rather than action or heroism".
- **Images:** the value-first palette, the lighting script, the shape language of Agents against Enemies, the look of each Faction, and the list of what the art must never do, extended from Combatants to Background artwork, concept sheets and any future art.
- **Sounds:** the character of each kind, e.g. a shot, a hit, a click, and what they must never be, e.g. cartoonish or bright.
- **Music:** the moods, instruments and exclusions of the music taxonomy, as rules rather than an index of past prompts.
- **Prompts:** a tested prompt template for each tool in use, e.g. the image model of the reference images, Tripo for 3D models, and Suno for tracks, with the reference images each prompt should be given.
- **References:** the Game designer's reference images, with what each one is a reference for.

Open questions for the Game designer:

- Where it lives: a [Design specification](../conventions/spec-conventions.md#specifications) beside Visual Design and Sounds, which the `apply` skill keeps true, or a document under `assets/` beside the music taxonomy.
- Whether the reference images in OneDrive, e.g. the Exalt Liquidator and Black Lotus images, are copied into `assets/images/` so the art bible can link them.

- How Enemies of Black Lotus look, how images other than those of Combatants look, how each kind of Sound should feel, and which prompts are worth keeping as templates: nothing records them yet.

Finished when, once those are settled, the art bible is written from the Combatant Art Bible, the music taxonomy, Sounds and Visual Design, and each of them links it.

## Visual language quarantined until then

On 2026-12-16 the Design specifications were cut to [what the code cannot say](../conventions/design-spec-conventions.md#what-belongs-in-a-design-specification). The visual language was left out of that cut on purpose, so that nothing recorded about it is lost before the art bible exists. These texts are quarantined: they hold values, sizes, and the details of components that the conventions leave to the code, and they stay as they are until the art bible is written.

- [Visual Design](../../design/ui/visual-design.md), whole.
- In [Quick Combat Replay](../../design/ui/screens/quick-combat-replay.md), the sections on how the Battlefield, its figures, and its shots look.
- In [Combat Simulator](../../design/ui/screens/combat-simulator.md), the sections on how [Pieces](../../design/mechanics/tactical-combat.md#pieces), Combatants, and [Blasts](../../design/mechanics/tactical-combat.md#blasts) are drawn on the [Map view](../../design/ui/screens/combat-simulator.md#glossary).
- `assets/music/music-taxonomy.md`, which is no [specification](../conventions/spec-conventions.md#specifications).

Writing the art bible ends the quarantine, and the same change splits these texts by one question, who needs to read them:

- **Kept in Visual Design:** the visual direction, e.g. "a dark tactical command console"; what each colour means, and that each has one role; and the rules that all screens share, e.g. that text nested under a heading is never larger than the heading. A new screen is designed from them, and the code does not say them.
- **Moved to the art bible:** mood, shapes, lighting, the look of each [Faction](../../design/mechanics/domain-model.md#factions), what the art must never do, prompts, and references. Whoever makes an image, a Sound, or a [Track](../../design/ui/music.md#glossary) reads them, often an image or music model that never sees the code. The art palette and the prompts stay there with their exact values, because no code holds them.
- **Left to the code:** the exact colours and sizes of the interface, which `src/web/styles.css` of the [Implementation](../conventions/spec-conventions.md#artifacts) holds.
- **Deleted:** the styling of a single component, e.g. of a table or a slider, unless several screens share the rule.
