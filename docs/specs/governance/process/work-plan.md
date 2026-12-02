# Work Plan

| Metadata    | Value                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------ |
| Spec ID     | WORKPLAN                                                                                   |
| Family      | Process                                                                                    |
| Audience    | Game designer, Implementer                                                                 |
| Owns        | The work planned when development paused on 2026-12-01, and where each piece of it stands. |
| Conventions | [Specification Conventions](../conventions/spec-conventions.md)                            |

# Overview

Development of the game paused on 2026-12-01. Each topic section below is one line of work that a T3 thread started and left unfinished: what was done, what decision it waits on, and the next step. Work set aside before the pause stays in [TODOs](todos.md); it is planned work too.

None of the work below has changed the Implementation. Its prototypes are private claude.ai pages; their sources were written to temporary session folders and may be gone, so a resumed thread rebuilds from the published pages.

# Make Player actions in the GUI respond within the Responsiveness targets

Started on 2026-11-27 in the T3 thread `Weapon Assignment UI Lag`, ID `f952fe7d-076d-4fae-bf73-9002119903d9`.

Equipping an [Agent](../../design/mechanics/domain-model.md#agency-and-agents) with a Weapon at [Turn](../../design/foundation/engine-contract.md#player-actions-and-turns) 244 with 132 Agents took about 400 ms. The investigation measured why and recorded it in [Performance Log](../../implementation/guidance/performance-log.md#gui-player-action-investigation-2026-11-27), whose method and Responsiveness targets are in [Implementation Performance](../../implementation/guidance/implementation-performance.md). Its two earlier pages, "[Autopilot](../../design/foundation/engine-contract.md#autopilot) Speed-up Plan", <https://claude.ai/artifact/VFaA2KENgokxxsA68xjuFJ>, and "Autopilot Turn Growth", <https://claude.ai/artifact/Dp6eyvbNYzUvs15CdSTBFP>, were brought up to date with the log on 2026-12-01.

Waits on two decisions of the [Game designer](../conventions/spec-conventions.md#participants):

- Which of the eight Proposed rows of the GUI [Player action](../../design/foundation/engine-contract.md#player-actions-and-turns) investigation to carry out. The largest gains: engine queries cached by revision alone, about 70 of 105 ms; closing the Equipment picker in its own render, the first 200 ms as perceived; available actions without copies of the [World state](../../design/foundation/engine-contract.md#player-actions-and-turns), 25 ms to under 1 ms per refresh.
- Whether the Responsiveness targets are right. The agent wrote them; the Game designer never stated them.

The five Proposed rows of the Autopilot Turn investigation are also undecided, the largest being batched [Upgrade](../../design/mechanics/domain-model.md#agency-and-agents) purchases, which needs a [specification](../conventions/spec-conventions.md#specifications) change.

Next: run the `apply` skill for the chosen rows, then fill in their [Observed gain](../../implementation/guidance/implementation-performance.md#glossary) in the Performance Log.

# Add Motion to panels and dialogs

Started on 2026-11-29 in the T3 thread `Game UI Panel and Popup Animations`, ID `ef07f7be-74c5-4e30-bf19-4ee02325a90e`.

The proposal: a Motion section of the [Design tokens](../../design/ui/visual-design.md#glossary) in [Visual Design](../../design/ui/visual-design.md#design-tokens), with two or three durations and two easings; one rule for every view, which arrives by fading in and moving a few pixels and leaves faster than it arrived; no animation ever delays input; reduced motion replaces movement with an instant change or a plain fade; the [Screenshot](../../design/ui/visual-design.md#glossary) capture and the Playwright tests run with reduced motion. It rolls out in two passes: first the tokens, the reduced-motion rule and dialogs; then [Detail views](../../design/ui/gui.md#glossary), the [Settings panel](../../design/ui/gui.md#glossary), the open-Detail-view marker and numbers that count to their new value after Advance turn.

The "Motion Lab" page, <https://claude.ai/artifact/1zL8MjpfTWYEj3CA58Jjvi>, is a clickable mock of the [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) screen with variants for the [Turn summary](../../design/ui/screens/turn-summary.md#glossary), opening, closing and switching Detail views, the open-Detail-view marker, the Settings panel and Advance turn.

Waits on: the Game designer trying the variants in the Motion Lab and choosing one for each part of the screen.

Next: write the choices into Visual Design, adding the new token names to its Glossary, and build the first pass with the `apply` skill.

# Decide the future of the Prologue

Started on 2026-11-29 in the T3 thread `Showcase Campaign Prologue Tradeoffs`, ID `d16ff654-76bf-4bd6-93b8-396988680cbb`.

The [Prologue](../../design/mechanics/turn-advancement.md#prologue) exists so that every screen, and every Screenshot, shows content from the first moment. Replacing it with a richer [Initial Campaign state](../../design/mechanics/domain-model.md#initial-campaign-state) would break the rule that every Campaign has the same initial [Campaign instances](../../design/foundation/core-concepts.md#campaign-instances), leave the [History](../../design/foundation/campaign-state.md#glossary) empty, and risk [Campaign states](../../design/foundation/core-concepts.md#campaign-and-session) no play can reach. Removing it would drop about 1,070 lines of policy code that breaks when balance changes.

Two middle options keep the Initial Campaign state rule:

- Load a [Campaign save](../../design/foundation/engine-contract.md#persisted-data) generated once, e.g. by an Autopilot AI playthrough. It keeps a real History but goes stale when the [Game build](../../design/foundation/core-concepts.md#game-build-and-content) changes.
- Run the [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) for a fixed number of Turns on a fixed [Campaign seed](../../design/foundation/determinism-and-randomness.md#glossary). The content is then checked on that one seed instead of guaranteed on every seed.

Waits on: whether the Game designer wants either option drafted as a design change. Commit `4f5f196` since made the Prologue a value only the preset sets.

# Raise the art of Combatants in the Combat replay

Started on 2026-11-28 in two T3 threads: `Combat Replay Visual Upgrade Ideas`, ID `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`, and `Isometric Wireframe of Armored Soldier`, ID `5823a6e6-4870-4937-a243-f359390294cc`.

The goal is a step change in the [Combatants](../../design/mechanics/domain-model.md#combat) of the [Combat replay](../../design/ui/screens/combat-replay.md), toward a sober, tense, lived-in look, not a refinement of the current SVG figures. The Game designer approved the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>: three mood pillars, squared Agents against asymmetric Enemies, values before hues, one cold light, no outlines, full bodies with legs, and a look of its own for each [Faction](../../design/mechanics/domain-model.md#factions). Blender and other external 3D modelling tools are ruled out.

The Game designer chose the route: rigged models, made by this pipeline.

1. **Input art:** the Game designer's reference images and the art bible.
2. **Image generation:** an image model makes a concept image of each body and each Weapon.
3. **T-pose:** Tripo turns the concept image into a T-pose of the figure.
4. **Model and rigging:** Tripo builds the 3D model and rigs it as Humanoid with the Mixamo skeleton, exported as GLB at 1k or 2k textures.
5. **Post-processing by Claude:** code poses the bones to hold, aim and fire each Weapon, adds the hit, [Incapacitated](../../design/mechanics/combat.md#combatant-condition-in-a-combat) and dead poses, and brings the models into the [Combat replay](../../design/ui/screens/combat-replay.md#glossary).

The "Rigged Soldier Trial", <https://claude.ai/artifact/9WLrvy1xwtr4hWbZEWf94Q>, is where this stands: one soldier and one rifle made this way, which hold, aim and fire with recoil, a muzzle flash and sound. It found:

- **Works as delivered:** all 65 Mixamo bones arrive, fingers included, so the hands close on the grip and the handguard.
- **Short arms:** the arms are short for a 187 cm figure, so the torso turns far side-on to shoulder the rifle.
- **Armor bends like cloth:** the model is one skin, so plates stretch when the arms come up.
- **Per Weapon work:** each Weapon needs its grip, handguard, butt, muzzle and casing points set by hand.
- **Size:** 4.8 MB for the soldier and 3.2 MB for the rifle at 4k textures; covering the content takes 8 Agent bodies, 27 [Enemy](../../design/mechanics/domain-model.md#combat) bodies and 9 Weapons.

The earlier prototypes are superseded and remain only as reference: "Combatant Silhouettes", <https://claude.ai/artifact/AHLBGUConB9ysuWNciyicY>, for silhouettes told apart at 40 px; "Combatant Wireframes", <https://claude.ai/artifact/4KFEM2Lpwzheo6Y1KY9hYq>; and "Wireframe [Combat](../../design/mechanics/domain-model.md#combat) Feed", <https://claude.ai/artifact/HmwisNXiWCzWgG1gbdhb6W>, whose playback of three Combats the engine fought, with turning to face the target, aiming, flinching and falling, is the motion the rigged models take over.

Next: put the trial soldier on the [Battlefield](../../design/ui/screens/combat-replay.md#glossary) with 87 copies to measure the frame rate, as the trial recommends before more models are made; then add the missing poses; then the Game designer makes the remaining bodies and Weapons through the pipeline, and the new [Combat replay](../../design/ui/screens/combat-replay.md#glossary) art is specified with the `apply` skill.

# Write one art bible for images, Sounds and music

Requested on 2026-12-01 by the Game designer, from the "Combatant Art Bible", <https://claude.ai/artifact/Fo76KfRBekqjw7eDRFqjnJ>, which the T3 thread `Combat Replay Visual Upgrade Ideas`, ID `ad29d65a-3462-4ef4-91c7-ba2aca1ff431`, wrote and the Game designer approved on 2026-11-28.

The game has no single source for its mood. Visual Design holds only the tokens and components of the GUI; [Music](../../design/ui/music.md) says how the [Soundtrack](../../design/ui/music.md#glossary) plays, and its moods are only a list in `assets/music/music-taxonomy.md`; Sounds says when each [Sound](../../design/ui/sounds.md#glossary) plays, not how it should sound; and the prompts that made the [Background artwork](../../design/ui/visual-design.md#glossary) and the reference images are not recorded. The Combatant Art Bible covers only the Combatants of the Combat replay.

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

Next: once those are settled, write the art bible from the Combatant Art Bible, the music taxonomy, Sounds and Visual Design, and link it from each of them.
