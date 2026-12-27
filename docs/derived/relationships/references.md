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
| 2 | EFFECT Effect Lists | CORE |
| 2 | ENG Engine Contract | CORE |
| 2 | GHPAGES GitHub Pages Deployment | CORE |
| 3 | CLI Command-Line Interface | ENG |
| 3 | COND Conditions | CORE, ENG |
| 3 | CSTATE Campaign State | CORE, ENG |
| 3 | DEPDIR Gameplay Dependency Direction | CORE, ENG |
| 3 | HEADLESS Headless First | CORE, ENG |
| 3 | NUMBERS Numbers | CORE, ENG |
| 3 | PAPI Player API | CORE, ENG |
| 4 | DETERM Determinism and Randomness | CORE, CSTATE, ENG |
| 4 | GDR Game Data Records | CORE, CSTATE, ENG |
| 4 | WHIST History and Turn Report | CORE, CSTATE, ENG |
| 5 | AUTO Autopilot | CORE, DETERM, ENG |
| 5 | CINST Campaign Instances | CORE, DETERM, ENG |
| 5 | DEV Developer Access | CORE, DETERM, ENG |
| 5 | SAVES Saves | CORE, CSTATE, DETERM, ENG |
| 6 | DOM Domain Model | CINST, COND, CORE, CSTATE, EFFECT, ENG |
| 6 | LIFE Campaign Lifecycle | CORE, ENG, SAVES |
| 6 | TIMELINE Timeline | CORE, CSTATE, ENG, SAVES |
| 7 | AGENT Agents | CINST, CORE, DOM, ENG, NUMBERS |
| 7 | ATTR Attributes | CORE, DOM |
| 7 | CONFIG Configuration | CORE, CSTATE, DETERM, ENG, GDR, LIFE, SAVES, TIMELINE |
| 7 | ENDING Panic and Endings | CORE, DOM, EFFECT, ENG |
| 7 | FACTION Factions | CORE, DOM, EFFECT, ENG |
| 7 | HVIEW History View | CORE, DOM, ENG |
| 7 | SCHEMA Storage Schema | CORE, CSTATE, ENG, SAVES, TIMELINE, WHIST |
| 7 | UVIEW Upgrades View | DOM |
| 8 | COMBAT Combat | AGENT, CORE, CSTATE, DOM, ENG, FACTION, LIFE |
| 8 | LEAD Leads and Progression | AGENT, COND, CORE, CSTATE, DOM, EFFECT, ENG |
| 9 | ECON Economy and Upgrades | AGENT, CORE, CSTATE, DOM, EFFECT, ENG, GDR, LEAD, NUMBERS |
| 9 | EQUIP Equipment | AGENT, COMBAT, CORE, DOM |
| 9 | INVSTG Investigations | AGENT, CORE, DOM, ENG, LEAD, NUMBERS |
| 9 | TCOMBAT Tactical Combat | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS |
| 9 | TURN Turn Advancement | AGENT, COMBAT, CONFIG, CORE, CSTATE, DETERM, DOM, ENDING, ENG, WHIST |
| 10 | BASICAI Basic Autopilot AI | AGENT, COMBAT, CORE, DOM, ECON, ENG, EQUIP, FACTION |
| 10 | COMP Compendium | COMBAT, COND, CORE, DOM, ENG, EQUIP |
| 10 | GUI Graphical User Interface | AGENT, CINST, CORE, DOM, ENG, INVSTG, LEAD, NUMBERS, TCOMBAT |
| 10 | LVIEW Leads View | DOM, ENG, INVSTG, LEAD |
| 10 | MAPGEN Map Generation | CORE, DOM, TCOMBAT |
| 10 | MISSION Missions | AGENT, COMBAT, COND, CORE, DOM, EFFECT, ENG, EQUIP, FACTION, WHIST |
| 10 | RECOVER Agent Recovery | AGENT, CORE, DOM, ECON, ENG, NUMBERS |
| 10 | STVIEW Storage View | COMBAT, DOM, EQUIP |
| 10 | TDETECT Tactical Detection | ATTR, CORE, DOM, NUMBERS, TCOMBAT |
| 10 | TSTRAIN Tactical Strain | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS, TCOMBAT |
| 11 | AVIEW Agents View | AGENT, COMBAT, CORE, DOM, EQUIP, GUI |
| 11 | COMPV Compendium View | COMP, CORE, DOM, INVSTG, LEAD |
| 11 | CRPLAY Combat Replay | AGENT, COMBAT, CORE, DOM, GUI |
| 11 | CVIEW Charts View | AGENT, COMBAT, CORE, DOM, ECON, ENDING, GUI |
| 11 | SITP Situation Panel | AGENT, CORE, DOM, ENG, GUI |
| 11 | TAI Tactical AI | ATTR, COMBAT, CORE, DOM, TCOMBAT, TSTRAIN |
| 12 | CSIM Combat Simulator | AGENT, COMBAT, CORE, CRPLAY, DOM, ENG, LIFE |
| 12 | MVIEW Missions View | AGENT, AVIEW, COMBAT, DOM, ENG, EQUIP, MISSION |
| 12 | TSUM Turn Summary | AGENT, CORE, CRPLAY, CSTATE, DOM, ENG, GUI |
| 13 | ALAB Autopilot Lab | BASICAI, COMBAT, CONFIG, CORE, CSIM, DOM, ENG |
| 13 | CSCR Campaign Screen | CORE, DOM, ENDING, ENG, GUI, SITP, TSUM |
| 13 | SOUNDS Sounds | CORE, CRPLAY, DOM, ENG, TCOMBAT, TSUM |
| 13 | TRVIEW Turn Report View | AGENT, COMBAT, CORE, CRPLAY, CSTATE, DOM, ENG, EQUIP, GUI, TSUM |
| 13 | TUTOR Tutorials | AGENT, COMBAT, COMP, CORE, DOM, ENG, GUI, TSUM |
| 13 | VIS Visual Design | AGENT, ATTR, COMBAT, CORE, CRPLAY, DOM, ECON, ENG, GUI, INVSTG, LEAD, LIFE, TCOMBAT, TSTRAIN, TSUM |
| 14 | AIEXPECT Autopilot AI Expectations | ALAB, BASICAI, COMBAT, CONFIG, CORE, DOM, ENG |
| 14 | AISTUDY1 Basic Autopilot AI Study, 2026-11-25 | AGENT, ALAB, BASICAI, COMBAT, CONFIG, CORE, DOM, ECON, ENG, EQUIP, FACTION, GDR |
| 14 | CSIM2 Combat Simulator V2 | AGENT, ATTR, COMBAT, CORE, DOM, ENG, TAI, TCOMBAT, TDETECT, TSTRAIN, VIS |
| 15 | AISTUDY4 Basic Autopilot AI Study, 2026-11-27, current AI | AGENT, AIEXPECT, BASICAI, COMBAT, CORE, DOM, ECON, ENG, GDR |
| 15 | MAPED Combat Map Editor | CORE, CSIM2, DOM, ENG, MAPGEN, TCOMBAT |
| 15 | MUSIC Music | CORE, CSIM2, ENG, GUI, LIFE |
| 15 | SSIM Shooting Simulator | COMBAT, CORE, CRPLAY, CSIM2, DOM, ENG, NUMBERS, TCOMBAT |
| 16 | PCAT Piece Catalogue | CORE, CSIM2, MAPED, TCOMBAT |
| 16 | PLACE Implementation Placement | CORE, MUSIC, SOUNDS, VIS |
| 16 | TSIM Tactics Simulator | ATTR, CORE, CSIM2, DOM, ENG, MAPED, TAI, TCOMBAT, TDETECT, VIS |
| 16 | WORKPLAN Work Plan | COMBAT, CORE, CRPLAY, CSIM2, CSTATE, DETERM, DOM, ENG, GUI, MUSIC, SOUNDS, TCOMBAT, TSUM, VIS |
| 17 | CTEST Campaign Tests | BASICAI, CORE, DOM, ENG, PLACE |
| 17 | GLOBE Globe Integration | CORE, ENG, GUI, PLACE |
| 17 | LICENSE Implementation License | PLACE |
| 17 | LOOP Development Loop | CORE, ENG, PLACE, VIS |
| 17 | PERF Implementation Performance | AGENT, ATTR, CORE, CSIM2, CSTATE, DOM, ENG, PLACE, SAVES, TAI, TCOMBAT |
| 17 | REUSE Rule Reuse | COMBAT, CORE, DOM, ENG, PLACE |
| 17 | TESTVAL Test Values | CORE, PLACE |
| 17 | TSCOPE Test Scope | PLACE |
| 17 | TSUITE Test Suite Screen | COMBAT, CORE, CSIM2, DOM, TAI, TCOMBAT, TSIM, VIS |
| 18 | GDRS GDRs | AGENT, ATTR, COMBAT, COMP, CORE, DOM, ECON, EFFECT, ENG, EQUIP, FACTION, GDR, LEAD, LICENSE, MAPGEN, MUSIC, TCOMBAT, TSUM, VIS |
| 18 | PERFLOG Performance Log | AGENT, BASICAI, COMBAT, COND, CORE, CSIM2, CSTATE, DOM, ECON, ENG, LIFE, MAPED, PCAT, PERF, PLACE, SAVES, SOUNDS, TAI, TCOMBAT, TSTRAIN, TSUITE, WHIST |
| 18 | TREC Tactical Recordings | COMBAT, CORE, CSIM2, DOM, TCOMBAT, TSIM, TSUITE |
| 19 | MENU Main Menu | CONFIG, CORE, CSIM, CSIM2, DETERM, ENG, LIFE, SSIM, TREC, TSIM, TSUITE |
| 19 | TAITEST Tactical AI Tests | COMBAT, CSIM2, DOM, PLACE, TAI, TCOMBAT, TREC, TSIM, TSTRAIN, TSUITE |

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
