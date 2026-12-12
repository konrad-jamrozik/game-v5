# References Relationships

> **Generated — do not edit.** Run `npm run docs:generate` after changing registered specifications.

A → B means A is referenced by B: the text of B links to A. Layer 1 is drawn at the top and holds the specifications that reference no other specification in the diagram; every other specification is drawn in the layer below the lowest-drawn specification it references. Specifications that reference each other in a cycle share a layer. The table below each diagram lists the same layers and references as text, so a change to either shows in a diff.

[Back to the relationship graph index](../relationships.md)

[Back to the derived specification catalog](../README.md)

## Game specifications

![References relationships: Game specifications](../../images/diagrams/references-game.svg)

| Layer | Specification | References |
| --- | --- | --- |
| 1 | CORE Core Concepts |  |
| 2 | ENG Engine Contract | CORE |
| 2 | GHPAGES GitHub Pages Deployment | CORE |
| 3 | CLI Command-Line Interface | ENG |
| 3 | COND Conditions | CORE, ENG |
| 3 | CSTATE Campaign State | CORE, ENG |
| 3 | DEPDIR Gameplay Dependency Direction | CORE, ENG |
| 3 | EFFECT Effect Lists | CORE, ENG |
| 3 | HEADLESS Headless First | CORE, ENG |
| 3 | NUMBERS Numbers | CORE, ENG |
| 4 | DETERM Determinism and Randomness | CORE, CSTATE, ENG |
| 4 | GDR Game Data Records | CORE, CSTATE, ENG |
| 5 | AUTO Autopilot | CORE, DETERM, ENG |
| 5 | CINST Campaign Instances | CORE, DETERM, ENG |
| 5 | SAVES Saves | CORE, CSTATE, DETERM, ENG |
| 6 | LIFE Campaign Lifecycle | CORE, ENG, SAVES |
| 6 | TIMELINE Timeline | CORE, CSTATE, ENG, SAVES |
| 7 | DEV Developer Access | CINST, CORE, DETERM, ENG, SAVES, TIMELINE |
| 7 | WHIST History and Turn Report | CINST, CORE, CSTATE, ENG, TIMELINE |
| 8 | DOM Domain Model | CINST, COND, CORE, CSTATE, EFFECT, ENG, GDR, WHIST |
| 8 | SCHEMA Storage Schema | CORE, CSTATE, ENG, SAVES, TIMELINE, WHIST |
| 9 | AGENT Agents | CINST, CORE, CSTATE, DETERM, DOM, ENG, NUMBERS, WHIST |
| 9 | ATTR Attributes | CORE, DOM |
| 9 | ENDING Panic and Endings | CORE, CSTATE, DOM, EFFECT, ENG, NUMBERS, WHIST |
| 9 | FACTION Factions | CINST, CORE, CSTATE, DOM, EFFECT, ENG, NUMBERS, WHIST |
| 9 | PAPI Player API | CORE, CSTATE, DOM, ENG |
| 10 | COMBAT Combat | AGENT, CINST, CORE, CSTATE, DETERM, DOM, ENG, FACTION, LIFE, NUMBERS, WHIST |
| 10 | HVIEW History View | AGENT, CORE, CSTATE, DOM, ENG, WHIST |
| 10 | RECOVER Agent Recovery | AGENT, CINST, CORE, CSTATE, DOM, ENG, NUMBERS, WHIST |
| 11 | EQUIP Equipment | AGENT, CINST, COMBAT, COND, CORE, CSTATE, DOM, ENG, WHIST |
| 11 | TCOMBAT Tactical Combat | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS |
| 12 | COMP Compendium | COMBAT, COND, CORE, DOM, ENG, EQUIP |
| 12 | ECON Economy and Upgrades | AGENT, COMBAT, CORE, CSTATE, DOM, EFFECT, ENG, EQUIP, GDR, NUMBERS, WHIST |
| 12 | MAPGEN Map Generation | COMBAT, CORE, DOM, NUMBERS, TCOMBAT |
| 12 | MISSION Missions | AGENT, CINST, COMBAT, COND, CORE, CSTATE, DOM, EFFECT, ENG, EQUIP, FACTION, NUMBERS, WHIST |
| 12 | TDETECT Tactical Detection | COMBAT, CORE, DOM, TCOMBAT |
| 12 | TSTRAIN Tactical Strain | AGENT, COMBAT, CORE, DOM, NUMBERS, TCOMBAT |
| 13 | LEAD Leads and Progression | AGENT, COND, CORE, CSTATE, DOM, ECON, EFFECT, ENG, MISSION, WHIST |
| 13 | TAI Tactical AI | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS, TCOMBAT, TSTRAIN |
| 13 | UVIEW Upgrades View | AGENT, CORE, DOM, ECON |
| 14 | BASICAI Basic Autopilot AI | AGENT, CINST, COMBAT, CORE, DOM, ECON, ENG, EQUIP, FACTION, LEAD, MISSION |
| 14 | INVSTG Investigations | AGENT, CINST, CORE, CSTATE, DOM, ENG, LEAD, NUMBERS, WHIST |
| 15 | GUI Graphical User Interface | AGENT, CINST, COMP, CORE, CSTATE, DOM, ECON, ENG, INVSTG, LEAD, NUMBERS, TCOMBAT |
| 15 | TURN Turn Advancement | AGENT, COMBAT, CORE, CSTATE, DETERM, DOM, ENDING, ENG, EQUIP, FACTION, INVSTG, WHIST |
| 16 | COMPV Compendium View | AGENT, COMBAT, COMP, CORE, DOM, ECON, EFFECT, ENG, GUI, INVSTG, LEAD |
| 16 | CRPLAY Combat Replay | AGENT, COMBAT, CORE, DOM, GUI |
| 16 | CVIEW Charts View | AGENT, COMBAT, CORE, DOM, ECON, ENDING, ENG, GUI, MISSION, WHIST |
| 16 | LVIEW Leads View | AGENT, CINST, DOM, ECON, EFFECT, ENG, GUI, INVSTG, LEAD |
| 16 | SITP Situation Panel | AGENT, CORE, DOM, ECON, ENG, GUI |
| 16 | STVIEW Storage View | COMBAT, CORE, DOM, ENG, EQUIP, GUI |
| 17 | CSIM Combat Simulator | AGENT, COMBAT, CORE, CRPLAY, DOM, GUI, LIFE |
| 17 | TSUM Turn Summary | AGENT, COMBAT, CORE, CRPLAY, CSTATE, DOM, ECON, ENG, EQUIP, GUI, INVSTG, SITP |
| 18 | TRVIEW Turn Report View | AGENT, COMBAT, CSTATE, DOM, ENG, EQUIP, GUI, TSUM |
| 18 | TUTOR Tutorials | AGENT, COMBAT, COMP, COND, CORE, CSTATE, DOM, ENG, GUI, TSUM |
| 18 | VIS Visual Design | AGENT, COMBAT, CORE, CRPLAY, DOM, ECON, ENG, GUI, INVSTG, LEAD, LIFE, TCOMBAT, TDETECT, TSTRAIN, TSUM |
| 19 | CSIM2 Combat Simulator V2 | AGENT, ATTR, COMBAT, CORE, CRPLAY, DOM, ENG, LIFE, NUMBERS, TAI, TCOMBAT, TDETECT, TSTRAIN, TUTOR, VIS |
| 20 | AVIEW Agents View | AGENT, CINST, COMBAT, CORE, CSIM2, DOM, ECON, ENG, EQUIP, GUI, RECOVER, VIS |
| 20 | MAPED Combat Map Editor | COMBAT, CORE, CSIM2, ENG, GUI, MAPGEN, TCOMBAT, VIS |
| 20 | MUSIC Music | CORE, CSIM2, ENG, GUI, LIFE |
| 20 | SOUNDS Sounds | COMBAT, COMP, COMPV, CORE, CRPLAY, CSIM2, DOM, ENG, GUI, TCOMBAT, TSUM |
| 21 | CSCR Campaign Screen | AGENT, AUTO, CORE, CSTATE, DOM, ENDING, ENG, GUI, LIFE, SAVES, SITP, SOUNDS, TSUM |
| 21 | MVIEW Missions View | AGENT, AVIEW, CINST, COMBAT, DOM, ENG, EQUIP, FACTION, GUI, MISSION, WHIST |
| 21 | PCAT Piece Catalogue | CORE, CSIM2, DOM, MAPED, TCOMBAT |
| 21 | PLACE Implementation Placement | CORE, MUSIC, SOUNDS, VIS |
| 21 | WORKPLAN Work Plan | COMBAT, CORE, CRPLAY, CSTATE, DETERM, DOM, ENG, GUI, MUSIC, SOUNDS, TSUM, VIS |
| 22 | CTEST Campaign Tests | BASICAI, CORE, DOM, ENG, PLACE |
| 22 | GLOBE Globe Integration | CORE, ENG, GUI, PLACE |
| 22 | LICENSE Implementation License | PLACE |
| 22 | LOOP Development Loop | CORE, ENG, PLACE, VIS |
| 22 | PERF Implementation Performance | AGENT, ATTR, CORE, CSIM2, CSTATE, DOM, ENG, PLACE, SAVES, TAI, TCOMBAT |
| 22 | REUSE Rule Reuse | COMBAT, CORE, DOM, ENG, PLACE |
| 22 | SSIM Shooting Simulator | ATTR, COMBAT, CORE, CRPLAY, CSIM2, DOM, ENG, LIFE, NUMBERS, PCAT, TCOMBAT, TDETECT, TUTOR |
| 22 | TESTVAL Test Values | CORE, PLACE |
| 22 | TSCOPE Test Scope | PLACE |
| 23 | GDRS GDRs | AGENT, ATTR, COMBAT, COMP, CORE, DOM, ECON, EFFECT, ENG, EQUIP, FACTION, GDR, LEAD, LICENSE, MAPGEN, MUSIC, TCOMBAT, TSUM, VIS |
| 23 | PERFLOG Performance Log | AGENT, BASICAI, COMBAT, COND, CORE, CSIM2, CSTATE, DOM, ECON, ENG, PERF, PLACE, SAVES, SOUNDS, TAI, TCOMBAT, TSTRAIN, WHIST |
| 23 | TSIM Tactics Simulator | AGENT, ATTR, COMBAT, CORE, CSIM2, DOM, ENG, LIFE, MAPED, PCAT, SSIM, TAI, TCOMBAT, TDETECT, TSTRAIN, VIS |
| 24 | CONFIG Configuration | CORE, CRPLAY, CSIM, CSIM2, CSTATE, DETERM, ENG, GDR, GUI, MAPED, SAVES, SSIM, TIMELINE, TSIM, TUTOR, VIS, WHIST |
| 25 | ALAB Autopilot Lab | BASICAI, COMBAT, CONFIG, CORE, CSIM, DOM, ENG, FACTION, GDR |
| 25 | MENU Main Menu | CONFIG, CORE, CSIM, CSIM2, CSTATE, DETERM, DOM, ENG, GDR, GUI, LIFE, SAVES, SSIM, TSIM |
| 26 | AIEXPECT Autopilot AI Expectations | ALAB, BASICAI, COMBAT, CONFIG, CORE, DOM, ENG |
| 26 | AISTUDY1 Basic Autopilot AI Study, 2026-11-25 | AGENT, ALAB, BASICAI, COMBAT, CONFIG, CORE, DOM, ECON, ENG, EQUIP, FACTION, GDR |
| 27 | AISTUDY4 Basic Autopilot AI Study, 2026-11-27, current AI | AGENT, AIEXPECT, BASICAI, COMBAT, CORE, DOM, ECON, ENG, GDR |

## Governance specifications

![References relationships: Governance specifications](../../images/diagrams/references-governance.svg)

| Layer | Specification                                  | References |
| ----- | ---------------------------------------------- | ---------- |
| 1     | CONV Specification Conventions                 |            |
| 2     | LOOP Development Loop                          | CONV       |
| 2     | REL Artifact Relationships                     | CONV       |
| 2     | TERM Terminology Conventions                   | CONV       |
| 2     | WORKPLAN Work Plan                             | CONV       |
| 3     | DCONV Design Specification Conventions         | CONV, TERM |
| 3     | GLOSS Glossary Conventions                     | CONV, TERM |
| 3     | ICONV Implementation Specification Conventions | CONV, REL  |
| 3     | OVW Overview Conventions                       | CONV, REL  |
