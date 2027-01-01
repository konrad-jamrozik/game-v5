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
| 7 | ATTR Attributes | CORE, DOM |
| 7 | CONFIG Configuration | CORE, CSTATE, DETERM, ENG, GDR, LIFE, SAVES, TIMELINE |
| 7 | ENDING Panic and Endings | CORE, DOM, EFFECT, ENG |
| 7 | FACTION Factions | CORE, DOM, EFFECT, ENG |
| 7 | HVIEW History View | CORE, DOM, ENG |
| 7 | SCHEMA Storage Schema | CORE, CSTATE, ENG, SAVES, TIMELINE, WHIST |
| 7 | UVIEW Upgrades View | DOM |
| 8 | AGENT Agents | ATTR, CINST, CORE, CSTATE, DOM, ENG, NUMBERS |
| 9 | COMBAT Combat | AGENT, ATTR, CORE, DOM |
| 9 | LEAD Leads and Progression | AGENT, COND, CORE, CSTATE, DOM, EFFECT, ENG |
| 10 | ECON Economy and Upgrades | AGENT, ATTR, CORE, CSTATE, DOM, EFFECT, ENG, GDR, LEAD, NUMBERS |
| 10 | INVSTG Investigations | AGENT, ATTR, CORE, DOM, ENG, LEAD, NUMBERS |
| 10 | TCOMBAT Tactical Combat | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS |
| 11 | EQUIP Equipment | AGENT, ATTR, COMBAT, CORE, DOM, TCOMBAT |
| 11 | LVIEW Leads View | AGENT, ATTR, DOM, ENG, INVSTG, LEAD |
| 11 | MAPGEN Map Generation | CORE, DOM, TCOMBAT |
| 11 | ODDS Odds of a Mission | AGENT, ATTR, COMBAT, CORE, DOM, TCOMBAT |
| 11 | RECOVER Agent Recovery | AGENT, ATTR, CORE, DOM, ECON, ENG, NUMBERS |
| 11 | TDETECT Tactical Detection | ATTR, CORE, DOM, NUMBERS, TCOMBAT |
| 11 | TSTRAIN Tactical Strain | AGENT, ATTR, COMBAT, CORE, DOM, NUMBERS, TCOMBAT |
| 11 | TURN Turn Advancement | AGENT, ATTR, CONFIG, CORE, CSTATE, DETERM, DOM, ENDING, ENG, TCOMBAT, WHIST |
| 12 | COMP Compendium | ATTR, COMBAT, COND, CORE, DOM, ENG, EQUIP, TCOMBAT |
| 12 | DUEL Duels | AGENT, ATTR, COMBAT, DOM, TCOMBAT, TSTRAIN |
| 12 | MISSION Missions | AGENT, ATTR, COMBAT, COND, CORE, CSTATE, DOM, EFFECT, ENG, FACTION, ODDS, SAVES, TCOMBAT, WHIST |
| 12 | STVIEW Storage View | COMBAT, DOM, EQUIP |
| 12 | TAI Tactical AI | ATTR, COMBAT, CORE, DOM, TCOMBAT, TSTRAIN |
| 13 | BASICAI Basic Autopilot AI | AGENT, ATTR, COMBAT, CORE, DOM, ECON, ENG, EQUIP, FACTION, MISSION, ODDS, TCOMBAT |
| 13 | COMPV Compendium View | ATTR, COMP, CORE, DOM, INVSTG, LEAD |
| 13 | CREVAL Combat Rating Evaluation | AGENT, ATTR, COMBAT, CORE, DOM, DUEL, EQUIP, TCOMBAT, TDETECT, TSTRAIN |
| 13 | QCOMBAT Quick Combat | AGENT, ATTR, COMBAT, CORE, DOM, TAI, TCOMBAT, TSTRAIN |
| 14 | AISTUDY1 Basic Autopilot AI Study, 2026-11-25 | AGENT, BASICAI, COMBAT, CONFIG, CORE, DOM, ECON, ENG, EQUIP, FACTION, GDR |
| 14 | GUI Graphical User Interface | AGENT, ATTR, CINST, COMBAT, CORE, DOM, ENG, INVSTG, LEAD, NUMBERS, QCOMBAT, TCOMBAT |
| 14 | VARIANT Variants | BASICAI, CORE, DOM, ENG, ODDS, TCOMBAT |
| 15 | AVIEW Agents View | AGENT, ATTR, COMBAT, CORE, DOM, EQUIP, GUI, TCOMBAT, TSTRAIN |
| 15 | CRPLAY Quick Combat Replay | ATTR, COMBAT, DOM, GUI, QCOMBAT, TCOMBAT, TSTRAIN |
| 15 | CVIEW Charts View | AGENT, COMBAT, CORE, DOM, ECON, ENDING, GUI |
| 15 | ESTIM Campaign Estimator | AGENT, ATTR, COMBAT, CORE, DOM, ECON, ENG, EQUIP, FACTION, MISSION, ODDS, TCOMBAT, VARIANT |
| 15 | SITP Situation Panel | AGENT, CORE, DOM, ENG, GUI |
| 15 | TSUM Turn Summary | AGENT, CORE, CSTATE, DOM, ENG, GUI |
| 16 | MVIEW Missions View | AGENT, ATTR, AVIEW, COMBAT, DOM, ENG, EQUIP, MISSION, TCOMBAT |
| 16 | SOUNDS Sounds | CORE, CRPLAY, DOM, ENG, QCOMBAT, TCOMBAT, TSUM |
| 16 | TUTOR Tutorials | AGENT, COMP, CORE, DOM, ENG, GUI, TSUM |
| 16 | VIS Visual Design | AGENT, ATTR, COMBAT, CORE, CRPLAY, DOM, ECON, ENG, GUI, INVSTG, LEAD, LIFE, TCOMBAT, TSTRAIN, TSUM |
| 17 | CSIM Combat Simulator | AGENT, ATTR, COMBAT, CORE, DOM, ENG, QCOMBAT, SOUNDS, TAI, TCOMBAT, TDETECT, TSTRAIN, VIS |
| 18 | MAPED Combat Map Editor | CORE, CSIM, DOM, ENG, MAPGEN, TCOMBAT |
| 18 | MSCR Mission Screen | CORE, CSIM, DOM, ENG, TCOMBAT, VIS |
| 18 | MUSIC Music | CORE, CSIM, ENG, GUI, LIFE |
| 18 | OSIM One-on-one Simulator | AGENT, ATTR, CORE, CSIM, DOM, DUEL, ENG, TCOMBAT, VARIANT |
| 18 | QSIM Quick Combat Simulator | COMBAT, CORE, CRPLAY, CSIM, DOM, QCOMBAT, TCOMBAT |
| 18 | SSIM Shooting Simulator | COMBAT, CORE, CRPLAY, CSIM, DOM, ENG, NUMBERS, TCOMBAT |
| 19 | CSCR Campaign Screen | AGENT, CORE, DOM, ENDING, ENG, GUI, MSCR, SITP, TCOMBAT, TSUM |
| 19 | PCAT Piece Catalogue | CORE, CSIM, MAPED, TCOMBAT |
| 19 | PLACE Implementation Placement | CORE, MUSIC, SOUNDS, TCOMBAT, VIS |
| 19 | TRVIEW Turn Report View | AGENT, ATTR, CORE, CSTATE, DOM, ENG, EQUIP, GUI, MISSION, MSCR, TCOMBAT, TSUM |
| 19 | TSIM Tactics Simulator | ATTR, CSIM, DOM, ENG, MAPED, TAI, TCOMBAT, TDETECT, VIS |
| 20 | CTEST Campaign Tests | COMBAT, CORE, DOM, ENG, PLACE, TCOMBAT |
| 20 | GLOBE Globe Integration | CORE, ENG, GUI, PLACE |
| 20 | LICENSE Implementation License | PLACE |
| 20 | LOOP Development Loop | CORE, ENG, PLACE, VARIANT, VIS |
| 20 | REUSE Rule Reuse | COMBAT, CORE, DOM, ENG, PLACE, QCOMBAT, TCOMBAT |
| 20 | TESTVAL Test Values | CORE, PLACE |
| 20 | TSCOPE Test Scope | PLACE |
| 20 | TSUITE Test Suite Screen | COMBAT, CORE, DOM, TAI, TCOMBAT, TSIM, VARIANT, VIS |
| 21 | BALANCE Balancing | AGENT, ATTR, BASICAI, COMBAT, CORE, DOM, ENG, MISSION, ODDS, QCOMBAT, TCOMBAT, TSUITE, VARIANT |
| 21 | GDRS GDRs | AGENT, ATTR, COMBAT, COMP, CORE, DOM, EFFECT, ENG, EQUIP, FACTION, GDR, LEAD, LICENSE, MAPGEN, MISSION, MUSIC, TCOMBAT, TSUM, VIS |
| 21 | PERF Implementation Performance | AGENT, ATTR, CORE, CSIM, CSTATE, CTEST, DOM, ENG, PLACE, SAVES, TAI, TCOMBAT |
| 21 | TREC Tactical Recordings | COMBAT, CORE, CSIM, CSTATE, DOM, ENG, MSCR, TCOMBAT, TSIM, TSUITE |
| 22 | ASIM Autopilot Simulator | COMBAT, CORE, DETERM, DOM, ENG, MISSION, MSCR, ODDS, TCOMBAT, TREC, VARIANT, VIS |
| 22 | PERFLOG Performance Log | AGENT, BASICAI, COMBAT, COND, CORE, CSIM, CSTATE, DOM, ECON, ENG, LIFE, MAPED, PCAT, PERF, PLACE, SAVES, SOUNDS, TAI, TCOMBAT, TSTRAIN, TSUITE, WHIST |
| 22 | TAITEST Tactical AI Tests | COMBAT, CSIM, DOM, PLACE, TAI, TCOMBAT, TREC, TSIM, TSTRAIN, TSUITE, VARIANT |
| 23 | AIEXPECT Autopilot AI Expectations | ASIM, BASICAI, CONFIG, CORE, DOM, ENG, ODDS, TCOMBAT |
| 23 | CRVIEW Combat Rating Viewer | ASIM, ATTR, COMBAT, CORE, CREVAL, CSIM, DOM, ENG, TCOMBAT, TREC, VIS |
| 24 | AISTUDY4 Basic Autopilot AI Study, 2026-11-27, current AI | AGENT, AIEXPECT, BASICAI, COMBAT, CORE, DOM, ECON, ENG, GDR |
| 24 | VALUES Values Screen | AGENT, ATTR, COMBAT, CORE, CREVAL, CRVIEW, DOM, ENG, EQUIP, TCOMBAT, TDETECT, VARIANT |
| 25 | BPASS Balance Pass | AGENT, AIEXPECT, ASIM, ATTR, BALANCE, COMBAT, CORE, CREVAL, DOM, ENG, EQUIP, ESTIM, FACTION, MISSION, ODDS, PLACE, QCOMBAT, TCOMBAT, TSUITE, VALUES, VARIANT |
| 25 | MENU Main Menu | ASIM, CONFIG, CORE, CRVIEW, CSIM, DETERM, ENG, LIFE, OSIM, SSIM, TREC, TSIM, TSUITE, VALUES, VARIANT |
| 26 | AISTUDY5 Basic Autopilot AI Study, 2026-12-31, Armor, idle money, and bankruptcy | AGENT, AIEXPECT, ASIM, ATTR, BALANCE, BASICAI, BPASS, COMBAT, CONFIG, CORE, DOM, ENG, EQUIP, FACTION, ODDS, TCOMBAT |
| 26 | CRPASS Combat Rating Pass | ATTR, BPASS, COMBAT, CORE, CREVAL, CRVIEW, DOM, EQUIP, TCOMBAT, VARIANT |
| 26 | RBASIS Result Basis | AGENT, ASIM, ATTR, BPASS, COMBAT, CORE, CREVAL, DOM, ENG, ESTIM, ODDS, QCOMBAT, TCOMBAT, TSUITE, VALUES, VARIANT |
| 27 | BPSTUDY1 Balance Pass Audit Log, 2026-12-29 | AGENT, ASIM, ATTR, BALANCE, BPASS, COMBAT, CORE, DOM, ENG, EQUIP, ESTIM, FACTION, MISSION, ODDS, QCOMBAT, RBASIS, TCOMBAT, VARIANT |
| 27 | BPSTUDY2 Balance Pass Audit Log, 2026-12-31 | AGENT, ASIM, ATTR, BALANCE, BASICAI, BPASS, COMBAT, CORE, DOM, ENG, EQUIP, FACTION, ODDS, RBASIS, TCOMBAT, VARIANT |
| 27 | BPSTUDY3 Balance Pass Audit Log, 2027-01-01 | AGENT, ATTR, BALANCE, BPASS, COMBAT, CORE, CREVAL, CRPASS, CRVIEW, DOM, RBASIS, TCOMBAT, TSTRAIN, VARIANT |
| 27 | BREP Balance Report | ASIM, BPASS, COMBAT, CORE, DOM, ENG, EQUIP, ESTIM, ODDS, RBASIS, TCOMBAT, VALUES, VARIANT |

## Governance specifications

![References relationships: Governance specifications](../../images/diagrams/references-governance.svg)

| Layer | Specification                                  | References  |
| ----- | ---------------------------------------------- | ----------- |
| 1     | CONV Specification Conventions                 |             |
| 2     | LOOP Development Loop                          | CONV        |
| 2     | TERM Terminology Conventions                   | CONV        |
| 2     | VCONV Visual Conventions                       | CONV        |
| 3     | DCONV Design Specification Conventions         | CONV, TERM  |
| 3     | GLOSS Glossary Conventions                     | CONV, TERM  |
| 3     | REL Artifact Relationships                     | CONV, VCONV |
| 4     | ICONV Implementation Specification Conventions | CONV, REL   |
| 4     | OVW Overview Conventions                       | CONV, REL   |
