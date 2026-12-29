# Campaign Tests

| Metadata | Value |
| --- | --- |
| Spec ID | CTEST |
| Family | Mandatory |
| Audience | Engine designer, Implementer |
| Owns | How much play an automated test or a verification run of an Implementation may simulate with an Autopilot AI, and what it may check. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

Playing whole [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) with an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) is slow, the fights of its Missions most of all, and what such a Campaign reaches depends on balance, which the Game designer tunes rather than the implementer. A test that asserts an outcome, e.g. that the [Basic Autopilot AI](../../design/autopilot-ais/basic-autopilot-ai.md) wins most Campaigns, breaks with the next change of a GDR value or a [Tuning parameter](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) without any defect in the Implementation, and a run long enough to measure balance costs many minutes of every check. Every Implementation therefore plays Campaigns with an Autopilot AI only to show that play runs, in few short runs, and balance is studied apart, in [Balancing runs](balancing.md#glossary) that the Game designer has approved.

# Glossary

| Term | Definition |
| --- | --- |
| Campaign test | An automated test of the [Implementation repo](implementation-placement.md#glossary), or a run the implementer makes to verify a change, that plays [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) of a [Campaign](../../design/foundation/core-concepts.md#campaign-and-session) with an [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) making its [Player actions](../../design/foundation/engine-contract.md#player-actions-and-turns), e.g. under [Autopilot](../../design/foundation/autopilot.md) with the Basic Autopilot AI. |

# Limits

The limits bind every Campaign test. A test whose Player actions the test itself makes, e.g. one that advances Turns of a Campaign it set up until Panic reaches a [Defeat](../../design/mechanics/panic-and-endings.md#defeat), is not a Campaign test, and may check the rule it tests, including a Campaign ending.

- **At most two Campaigns:** A Campaign test must play at most 2 Campaigns.
- **At most 200 Turns:** A Campaign test must play each Campaign for at most 200 Turns. A Campaign that reaches a [Campaign ending](../../design/mechanics/domain-model.md#campaign-standing) earlier stops there, and the test passes whatever the ending.
- **Missions decided at once:** An automated Campaign test must have the [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) of its Missions decided at once by a stand-in of the test helpers, because a real one takes from seconds to minutes and a Campaign test meets many. The stand-in must bring about every [Combat outcome](../../design/mechanics/combat.md#combat-rounds-and-results) now and then, so that a Campaign test meets Won and Lost Missions alike. It must decide the same Tactical combat in the same way each time, so that a failure can be repeated. A script that plays a Campaign to measure its rules, e.g. how long an Advance turn takes, must use the same stand-in, so that it measures the rules and not the fights.
- **One test that fights:** The Implementation repo must keep one short test that plays a Campaign until the Tactical combat of a [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) has really been fought, and that fails unless the same Tactical combat, fought again from its [Tactical setup seed](../../design/mechanics/tactical-combat.md#play), comes to the same result. Without it, no Campaign test would show that the Missions of a Campaign can be fought at all.
- **Only that play runs:** A Campaign test must check only that play does not fail, e.g. that no error is raised, that the Autopilot AI does not fail, and that every invariant of the World state holds. It must not check whether a Campaign is won or lost, its [Campaign ending](../../design/mechanics/domain-model.md#campaign-standing), the Turn it ends in, or any other measure of balance, e.g. a win rate, a final roster size, or the money left. A Campaign test that fails because play failed shows a defect to fix, never a limit to raise.
- **No balancing in a Campaign test:** A Campaign test, and every run that verifies a change, must not be used as a [Balancing run](balancing.md#glossary).
