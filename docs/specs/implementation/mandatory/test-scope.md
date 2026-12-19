# Test Scope

| Metadata | Value |
| --- | --- |
| Spec ID | TSCOPE |
| Family | Mandatory |
| Audience | Engine designer, Implementer |
| Owns | Which automated tests an Implementation keeps, and what becomes of a test that a change makes fail. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

A test is paid for again at every change: a change to a rule must read each test that touches the rule, and repair or replace each one that it breaks. Where three tests check one rule, or a test checks how a screen is drawn or how the code is written, that price buys nothing, because such a test fails when the design moves and not when the Implementation is wrong. Every Implementation therefore keeps a thin layer of tests, each of which checks a rule of the game that no other test checks, and a change deletes the tests it makes pointless instead of carrying them along.

# Tests an Implementation keeps

The following rules bind every automated test of the [Implementation repo](implementation-placement.md#glossary).

- **Only rules of the game:** A test must check a rule of the game, an invariant that a specification states, or a limit of the game data, and must check it as play meets it, e.g. through an operation of the [Session API](../../design/foundation/engine-contract.md#glossary) or a control of a screen. The specifications only outline most rules, so the code and its tests are the only record of how exactly a rule works, and a rule that no specification states is no reason to delete its test. A test must not check how the code is built, e.g. the result of a helper function, the shape of an internal record, or the order in which the code does its work where the Player cannot tell it apart.
- **Each case once:** No two tests must check the same case of the same rule, where a case is one outcome that the Player can tell apart, e.g. hiring an Agent with enough money and with too little. A rule is checked where it is carried out, and must not be checked again in each layer of code that it passes through, e.g. once in the engine and once more in the screen that shows its result.
- **Worked examples first:** Where a specification gives a worked example of a rule, a test of the rule must check that example, and a case that the example covers must have no other test.
- **Play that runs:** For each kind of play that an AI makes alone, e.g. a Campaign under an [Autopilot AI](../../design/foundation/engine-contract.md#glossary), the Implementation must keep one test that plays it and checks only that play does not fail, within the [Limits](campaign-tests.md#limits) where it is a [Campaign test](campaign-tests.md#glossary). Such a test catches what no test of a single rule does.
- **Nothing of how the game looks or reads:** A test must not check how something is drawn or worded, e.g. a mesh, a texture, a colour, a place on the screen, an animation, or the wording of a label, a tooltip, or a line of a log. Those are judged by looking at the game. A test of a screen checks what a control does, e.g. that a button switches an option and that the option is kept.
- **A defect once found:** A test may check what no specification states where it keeps a defect that was found and fixed from coming back. It must name the defect, and each defect has one such test.

# When a change makes a test fail

The layer is kept thin where a change meets it: a change that makes a test fail decides then whether the test still earns its place.

- **The change explains the failure:** A change may alter a test only where the change explains why the test fails, e.g. the rule that the test checks is the rule that changed. It then brings the test to the rule as it now stands, as [Expected values](test-values.md#expected-values) says. A failure that the change does not explain shows a defect of the change, and the change must not alter the test to pass.
- **A pointless test is deleted:** Where a change removes or replaces what a test checked, e.g. a rule that is gone, a drawing that is replaced, or code that is written anew, the change must delete the test. It must not write a like test for what took its place, unless the rules of [Tests an Implementation keeps](#tests-an-implementation-keeps) ask for one.
- **A test outside the rules is not repaired:** Where a change makes a test fail that the rules of Tests an Implementation keeps do not permit, e.g. the third test of one case or a test of a drawing, the change must delete it, or bring it within them, e.g. by leaving one test of three. A test that passes may stay until then: no change has to seek such tests out.
