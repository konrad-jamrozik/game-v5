# Repository agent instructions

## Repository locations

- Spec repo (this repository): local clone at `~\repos\game-v5`; GitHub <https://github.com/konrad-jamrozik/game-v5>; GitHub Pages <https://konrad-jamrozik.github.io/game-v5/>.
- Current Implementation repo: local clone at `C:\Users\spawa\repos\game-v5-impl-web`; GitHub <https://github.com/konrad-jamrozik/game-v5-impl-web>; GitHub Pages <https://konrad-jamrozik.github.io/game-v5-impl-web/>.

Before running an npm script, verify that `node` and `npm` are available with `Get-Command` on Windows or `command -v` on POSIX systems. Do not discover a missing package manager by attempting the script. Follow the Agent environment setup in `README.md` when the toolchain is unavailable.

As of 2026-11-14, the environment for this repository is:

- Node is managed with nvm.
- Node version 26.13.1.

Choose verification commands as described in the [Verification](README.md#verification) section of `README.md`. Before declaring repository changes complete, run `npm run check` and report any failures.

## Which procedure for which request

When a request of the Game designer fits a line of this table, follow its procedure from the beginning, also when the request is as short as "Balance the Weapons":

| What the Game designer wants | Procedure |
| --- | --- |
| Something about the game changed, e.g. "the report shows the wrong damage" or "set the price of the rifle to 40" | The `apply` skill |
| The game balanced, or judged by how balanced it is, e.g. "Balance the Weapons" or "can a Campaign be won?" | The `balance-the-game` skill; a Balancing request comes first |
| Something changed in how a Balance pass reports, e.g. "show this chart too" | [Balance Report](docs/specs/implementation/mandatory/balance-report.md) |
| The Combat rating judged or made right while the rest of the game stays as it is, e.g. "this rifle is rated too low" or "balance the Combat rating" | The `balance-the-game` skill, with the steps of a [Combat Rating Pass](docs/specs/implementation/mandatory/combat-rating-pass.md); a Balancing request comes first |
| The Odds of a Mission made right, e.g. "the odds of strong teams are too low" | [Foretell the winner better](.claude/skills/foretell-the-winner.md); a Balancing request comes first |
| An Autopilot AI made better, or explained, e.g. "why does it lose?" or "is the new AI better?" | The `improve-autopilot-ai` skill; a Balancing request comes first |
| Another question that takes many Campaigns, e.g. "how soon does Panic end a Campaign?" | [Run a study](.claude/skills/run-a-study.md); a Balancing request comes first |
| The Tactical AI made better, e.g. "they run into the open" or "there is a new Flag" | [Tactical AI Tests](docs/specs/implementation/mandatory/tactical-ai-tests.md), as [Implementing the game](#implementing-the-game) says |
| The game or a tool made faster, e.g. "late Turns take too long" | [Implementation Performance](docs/specs/implementation/guidance/implementation-performance.md); no value and no result changes with it, so it needs no Balancing request |
| To know about something that was played, e.g. "what went wrong in `k3f9-7/12`?" | The command that reads [its name](#names-of-what-was-played) |
| The specifications reviewed | The `spec-review` skill |
| Something shown better in a specification, e.g. "this diagram is hard to read" | [Showing instead of telling](#showing-instead-of-telling) |
| New music in the game | The `add-new-music-track` skill |
| Something done later | [Setting work aside](#setting-work-aside) |

### Names of what was played

The Game designer names what they saw in the game, and so does an agent in chat. Reading it plays nothing, so it needs no approval. All of it lies in the folder `tactical_recordings` of the game's folder in the Game designer's OneDrive, beside `performance_traces`. The commands run in `game-v5-impl-web` and find the folder by themselves:

| Name, e.g. | What it names | Command |
| --- | --- | --- |
| `k3f9`, `k3f9-7`, `k3f9-7/12` | A Launch, its seventh Autopilot run, and the twelfth Combat of that run | `npm run autopilot:read -- <name>` |
| `p2w8`, `p2w8/T7` | A What-if, once the Game designer has persisted it to disk, and its seventh Tactical combat | `npm run autopilot:read -- <name>` |
| `m-k3f9` | A Match-up run | `npm run rating:compare -- <name>` |
| `r-k3f9`, `r-k3f9/12`, `r-k3f9/12/3` | A Rating duel run, its twelfth Rating pair, and the third fight of that pair | `npm run rating:duels -- <name>` |
| `o-k3f9` | An Odds sample | `npm run odds:compare -- <name>` |
| `b-k3f9` | A Balance pass | `npm run balance:pass -- <name>` |
| `t-k3f9` | A Test run of the Tactical AI | `npm run ai:test -- <name>` |
| `bolder-teams` | A Variant, i.e. the file `variants/bolder-teams.yaml` in the folder of all that is played | `--variant <name>` of any command that plays, or of `rating:compare` |

An [address of the Autopilot simulator](docs/specs/design/ui/screens/autopilot-simulator.md#names-and-addresses) is read like the name that it holds. `npm run ai:flag` lists the Flags and tells of one of them, and `npm run ai:flag -- <name or link>` tells more of a single Tactical combat or Tactical recording. `npm run ai:look -- "<link>"` tells every decision in a fight whose link was copied on the Test suite screen.

What was seen of a Combat stays as it was, but whatever is fought again follows the rules of today. To have a Combat fought by the rules of the Game build that played it, check out the Implementation commit at the end of the name of that Game build in a temporary `git worktree`, and run `npm run autopilot:read -- <name> --log` there.

## Editing files and running commands

These rules apply in this repository and in every Implementation repo:

- Never put multi-line text, or text with quotes or backticks, inside a shell command, e.g. a script passed with `python -c` or `node -e`, a heredoc, or a PowerShell here-string. The shell's quoting breaks it, e.g. with "unexpected EOF while looking for matching". Create or replace a file with the Write tool and change one with the Edit tool; when a change needs a script, e.g. one replacement repeated across many files, write the script to a file in the scratchpad first and run that file.
- Edit a file only against its current content. `npm run docs:link-terms`, `npm run docs:generate`, and the formatter rewrite files, e.g. they add links, join each paragraph onto one line, or re-pad the columns of a narrow table, so text copied before they ran no longer matches. Make all planned edits first, then run `npm run fix` once, review what it changed, e.g. the term links it added, and run `npm run check`. Read a section again before editing it after `npm run fix` ran. In an Implementation repo, use its own `fix` script when it has one, e.g. `npm run fix` in `game-v5-impl-web`.
- On Windows, Node's `execSync` and `exec` run a command string through `cmd.exe`, where `^` is the escape character and is silently dropped, e.g. `git checkout C^ -- tests` in a script checks out `C`'s own files instead of its parent's. In every command a script runs, write `C~1` instead of `C^`, or pass the arguments as an array to `execFileSync`.
- A temporary `git worktree` that shares a clone's `node_modules` through a junction or symbolic link must lose that link before the worktree is removed, e.g. with `cmd //c rmdir <worktree>\node_modules`, which removes only the link; `git worktree remove --force` follows the link and deletes the clone's real `node_modules`.
- To read or search a specification as prose rather than as link syntax, run `npm run docs:plain -- <file>`.
- The Screenshots in `docs/images/screens` are generated by the Implementation's capture script, `npm run screens:capture` in `game-v5-impl-web`, as [Screenshots](docs/specs/design/ui/visual-design.md#screenshots) describes. Never edit one by hand. When a Screenshot and the game differ, the game is right. A Screenshot may be up to 72 hours out of date: generate them again only when a change alters how a screen looks and that screen's Screenshot was captured more than 72 hours ago, by the capture time under it, and commit only the images whose content differs, with their new capture times.
- The drawings in `docs/images/visuals` and `docs/images/diagrams` are written by `npm run docs:generate`. Never edit one by hand; change its file under `visuals/` instead.
- Never use `git stash` to set work aside or to compare with an earlier commit; check the earlier commit out in a temporary `git worktree` instead.

## Other sessions' work

Several T3 Code threads may work in these clones at once. Whenever any request, not only a skill, meets work in its way that this session did not make, e.g. uncommitted files, unpushed commits, or a clone on another branch, follow [Session coordination](.claude/skills/session-coordination.md): find the thread that owns the work, and never sit idle waiting for it. Do as much of the work as possible in parallel in a Git worktree of the blocked clone, branched from `origin/main`, and merge it into `origin/main` at the end. Wait for the owner only for a step that a worktree cannot do, e.g. one that depends on the owner's unpublished result, and only after everything else is done. Stop and ask the user only where that file says, e.g. when such a step must wait and no thread owns the work.

## Showing instead of telling

What the Game designer has seen as a picture stays a picture. Whenever something goes from an Artifact, or from any other page that they have seen, into a specification, its drawings, its charts, and its coloured tables go along, with the content of today, as [Showing what can be seen](docs/specs/governance/conventions/spec-conventions.md#showing-what-can-be-seen) says. Never turn one of them into a plain table, a Mermaid chart, or prose.

[Visual Conventions](docs/specs/governance/conventions/visual-conventions.md) says what a Visual looks like and what its words have to say, and [`visuals/README.md`](visuals/README.md) says how to make a drawing. Every chart names its axes and has a [Detailed legend](docs/specs/governance/conventions/visual-conventions.md#detailed-legend) that says where each line comes from, also on an Artifact and in chat. Every chart or table of results of the game also has its [Result basis](docs/specs/implementation/mandatory/result-basis.md#what-every-result-says): who played, in which [Combat mode](docs/specs/implementation/mandatory/result-basis.md#combat-modes), and whether it is the Baseline or a Variant. Take pictures of the finished ones with `npm run docs:look -- <document>`, and look at them before you call the work complete, because no check tells whether a drawing is right or easy to read.

## Leading to the source

Never keep the Game designer guessing where something comes from. Whenever a specification, an Artifact, a report of the game, or a reply in chat says that something was worked out, counted, measured, assumed, or adjusted, the same sentence links the exact place that shows how, as [Leading to the source](docs/specs/governance/conventions/spec-conventions.md#leading-to-the-source) says. E.g., never write "worked out by a formula", but link the formula itself: every formula of the game has a row with an address of its own in [Formulas of the Game](docs/derived/formulas.md), and the page of it is <https://konrad-jamrozik.github.io/game-v5/derived/formulas.html>.

The same holds for documents. Whatever describes a kind of document, e.g. the audit log of a Balance pass, leads to those that exist, and never names one only by its file name. The [list of every Balance pass and Balance report so far](docs/specs/implementation/mandatory/balance-pass.md#every-balance-pass-and-balance-report-so-far) is generated.

## Implementing the game

When changing the Implementation, follow every specification in `docs/specs/implementation/mandatory/`, e.g. [Implementation Placement](docs/specs/implementation/mandatory/implementation-placement.md) and [Campaign Tests](docs/specs/implementation/mandatory/campaign-tests.md). No other instruction waives them.

To change the game, use the `apply` skill: it changes the specifications when a term, a system, or a dependency changes, changes the Implementation, and publishes both. The exact rules of the game are in the code and nowhere else, as [What belongs in a Design specification](docs/specs/governance/conventions/design-spec-conventions.md#what-belongs-in-a-design-specification) says. Which artifact is the truth for which question is stated under [Sources of truth](docs/specs/governance/process/development-loop.md#sources-of-truth).

To change the Tactical AI, or a rule or a value on which the course of a Tactical combat depends, follow [Tactical AI Tests](docs/specs/implementation/mandatory/tactical-ai-tests.md). Judge it by the Test run alone, e.g. `npm run ai:test -- --mode turnBased` in `game-v5-impl-web`, before any fight on a normal Combat map, and never by fights made up for the purpose. When the Game designer reports that the Tactical AI plays badly, first add a test that shows it and see it fail, and only then change the Tactical AI. When they say that there is a new Flag, read it with `npm run ai:flag` in `game-v5-impl-web`: it tells what happened at the moment they marked, and drafts the test, as [A mistake that no test shows](docs/specs/implementation/mandatory/tactical-ai-tests.md#a-mistake-that-no-test-shows) says. Between two Test runs, work as [Working on the Tactical AI](docs/specs/implementation/mandatory/tactical-ai-tests.md#working-on-the-tactical-ai) describes: it names the command that compares two versions, the one that shows why a Combatant decided something, and what to play after which change.

## Balancing the game

Never change the balance of the game, and never even try out another value, unless the Game designer has approved it beforehand in chat. Every category of values and rules, e.g. the prices or what a Weapon does, is fixed until they give it another Permission level, and a fixed one is not to be criticized either. Before any run that measures or tunes balance or an Autopilot AI, also with unchanged values, send them a Balancing request and wait for the answer. [Balancing](docs/specs/implementation/mandatory/balancing.md) lists the categories, the four levels, and what a request holds, and [Balance Pass](docs/specs/implementation/mandatory/balance-pass.md) says how the approved work goes.

The game is balanced when its [Balance targets](docs/specs/implementation/mandatory/balance-pass.md#balance-targets) hold and the Game designer likes to play it. `npm run balance:targets` in `game-v5-impl-web` lays them beside what was measured last. It plays nothing without `--play`, so it needs no approval without it. Once a Balancing request for a Balance pass is approved, play everything by [`npm run balance:pass`](docs/specs/implementation/mandatory/balance-pass.md#the-command-of-a-balance-pass), which holds that approval and refuses whatever goes further.

## Setting work aside

When the Game designer sets work aside for later, add it to [TODOs](docs/specs/governance/process/todos.md) as [Set-aside tasks](docs/specs/governance/conventions/spec-conventions.md#set-aside-tasks) says: one top-level section per task, opening with when it was added in Pacific time, then the T3 thread's name and ID, and for whom or for what it waits. Remove the task in the change that does it.

That document is the one place where the Game designer looks for everything that is still to be done or decided, as [One list of everything open](docs/specs/governance/conventions/spec-conventions.md#one-list-of-everything-open) says. A command gathers the TODOs of all specifications into it. Questions that stand anywhere else do not get there by themselves: before you end your work with a question that the Game designer has not answered, e.g. under "Decisions for you to make" on an Artifact or at the end of a reply, add it as a `TODO (decide):` to the specification that it is about, or as a Set-aside task that leads to it. Remove it as soon as it is answered. When the Game designer asks what is next or what they have to decide, answer from that document.

## Marking examples

In every document and in chat, introduce every example with "e.g.", as defined in [Marking examples](docs/specs/governance/conventions/spec-conventions.md#marking-examples). Never state an example as a bare sentence after a general statement; the reader must not have to infer whether a sentence is general or illustrative.

## Terminology

Be extremely precise about terminology and never use synonyms, as [Terminology Conventions](docs/specs/governance/conventions/terminology-conventions.md#canonical-terminology) defines. In every document, in the game's text, e.g. a heading, label, or Compendium section, and in chat, name a concept of the game only by the term that a specification Glossary defines for it, and never by a Prohibited synonym. Never coin a phrase that sounds like a term of the game, e.g. "Agent strength" when no Glossary defines it. Refer to a person of the game, e.g. an Agent, an Enemy, or a Combatant, as they/them/their and "who", never as "it" or "its". When a new term is needed, check that no defined term already names the concept, so that the new one is not a synonym, and add it to the Glossary of the specification that owns the concept before using it.

## Reply markers

In chat replies, mark these lines with an emoji at the start of the line or bullet, never mid-sentence. The markers are for chat only and never appear in committed files.

- ❓ A question to the user.
- ⌛ The one question or decision without which the work cannot continue. Use it at most once per reply, as the last line, and instead of ❓.
- ✅ A confirmation that a piece of work is complete, e.g. "✅ `npm run check` passes".
- 🚀 A push to the Spec repo or an Implementation repo, on the line that gives the commit link.
- 🔧 A fix that was not part of the plan, e.g. a resolved rebase conflict, a repaired failing check, or a reverted edit.
- 🚧 Work left for later, e.g. a deferred feature or a TODO added to a specification.
- 👟 The next step, every time it is mentioned, e.g. "👟 Next, run the `apply` skill".
- 🔍 The heading of the decisions for the user to review, once for the whole section rather than on each decision, e.g. "🔍 Decisions to review".

## Linking to documents in chat

When pointing the user at a document under `docs/` or at a section of it, link its [Specification page](docs/specs/governance/conventions/visual-conventions.md#glossary), where they read it with its drawings, e.g. `[Balance pass loop](https://konrad-jamrozik.github.io/game-v5/specs/implementation/mandatory/balance-pass.html#balance-pass-loop)`. The address is the path of the document without `docs/`, with `.html` in place of `.md`, followed by the heading anchor. Anchors are the lowercase, hyphenated heading text; verify the heading exists with `grep -n` first. A page shows what was pushed to `main`, a few minutes after the push.

For a file without a page, e.g. a skill, and for a change that is not pushed yet, use a Markdown link whose target is the file's absolute local path followed by a heading anchor, e.g. `[Campaign and Session](/abs/path/to/repo/docs/specs/foundation/core-concepts.md#campaign-and-session)`. Build the absolute path from the current working directory (the repository root), not from a remembered location. The Claude desktop app opens such links in its local Markdown preview pane at that anchor. Do not use relative paths, repository-root paths with a leading slash, plain `path:line` text, or URLs of files on github.com; these were tried and do not give the user a working anchored preview link.

## Asking the Game designer to decide

Whenever an Artifact needs answers from the Game designer, it ends with a section "Decisions for you to make". They must be able to answer it without searching for what a question means:

- **One question for each decision:** it has a letter, so that they can answer e.g. "G: yes, H: no". The letters go on from the last page on the same subject, so no letter means two things.
- **What each question says:** what is to be decided, what a yes leads to, and what you recommend and why. When a plain yes to every recommendation is enough, say that "Yes to all" is a full answer.
- **Everything named is a link:** each drawing, chart, table row, proposal, or term that a question names leads to the exact place that shows it, not to the top of a page. Give that place an `id` if it has none.
- **Names beside numbers:** never name a thing by its number or letter alone, e.g. write "suggestion 4, Faster recovery" and not "4".
- **Links look like links:** they have a colour of their own, in the light and in the dark theme, and are underlined.
- **Links that leave the page:** each has a small icon right after its words that says what it opens: a sheet of paper for a specification, a window for another Artifact, and a play sign for the game. The icon has no word beside it, to save space; the `title` of the link says it instead. The link opens in a new tab with `target="_blank" rel="noopener"`, so that the page with the questions stays open. A link within the page has no mark.

The rules for links hold for the whole Artifact, and not only for this section. In chat, the same rules hold for each question, except for the colour, the mark, and the new tab, which chat does not let you choose.

Every question that is not answered stands in the list of [everything open](#setting-work-aside) too.

Before you ask for the answers, check that each link within the page leads to an `id` that exists, and each other one to a page and a heading that exist.

## Committing and publishing changes

This section is standing authorization: once repository changes are complete and `npm run check` passes, commit and push them without asking the user for confirmation first. Commit and push directly to `main`; do not use feature or session branches unless the user asks. After pushing, give the user a link to the commit's diff view so they can see exactly what was committed, in the form `https://github.com/konrad-jamrozik/game-v5/commit/<full-sha>`.

Exceptions: do not commit or push, and leave the whole change set uncommitted in the working tree so the user can review the local diff first, when either:

- the user explicitly asks to review the local diff before it is committed; or
- the change set is so expansive that you judge the user should look at it before it is published, e.g. it rewrites large parts of several specifications or reverses an established design decision.

In either case, tell the user the change set is uncommitted and why.

The `improve-autopilot-ai` skill never uses this standing authorization: it commits only to local study branches and pushes nothing. The `balance-the-game` skill uses it for nothing but the study that it writes, because values go into the game only through the `apply` skill. The `apply` skill never uses this standing authorization for the Spec repo. It changes the Spec repo only as [Spec repo changes in a worktree](.claude/skills/spec-repo-worktree.md) directs: once the design is settled, it pushes to `main` from a worktree, resolves natural conflicts, reports the decisions for the user to review, and escalates only a far-reaching change. It has the user review the design first only when the user's request shows any uncertainty. Change the Implementation only when the user asks for a change to the game, e.g. by invoking the `apply` skill; a request to change or review specifications alone does not include it. The `add-new-music-track` skill is such a request: after pushing new tracks, it deploys them through the `apply` skill.
