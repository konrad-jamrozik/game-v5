# About the Mandatory family

> Informative overview. It owns no rules; each linked specification owns its content.

# What this family is for

The Development loop needs a few things from the Implementation that no play of the game would reveal, e.g. that its copies of game data match their originals, or that its tests survive a retune. Mandatory specifications state those repository constraints, and every change to the Implementation must keep them. They are checked against the files of an Implementation rather than through the engine API.

# Documents

## Implementation Placement

[Implementation Placement](implementation-placement.md) answers _where does an implementation live?_ It confines each implementation to its own Implementation repo beside the Spec repo, keeps its copies of the Spec repo's files equal to their originals, and gives a folder of its own to what plays the game many times and to what may still be dropped.

## Implementation License

[Implementation License](implementation-license.md) answers _under which license is an implementation published?_

## Rule Reuse

[Rule Reuse](rule-reuse.md) answers _how does a developer tool stay true to play?_ A Developer tool and play call one implementation of the rule they share, and a test shows that they agree.

## Campaign Tests

[Campaign Tests](campaign-tests.md) answers _how much play may a test simulate?_ A test that plays Campaigns with an Autopilot AI stays short, has its Missions decided without a fight, and checks only that play runs, never balance.

## Balancing

[Balancing](balancing.md) answers _what may an agent do to the balance of the game?_ Nothing before the Game designer has approved it, not even measure it.

## Balance Pass

[Balance Pass](balance-pass.md) answers _when is the game balanced, and how do the Game designer and an agent bring it there?_ It is balanced when every Balance target holds and it is fun. The Game designer proposes, an agent tries it out alone, and the Game designer decides, until a Variant goes into the game.

## Combat Rating Evaluation

[Combat Rating Evaluation](combat-rating-evaluation.md) answers _is this Combat rating right?_ Two who differ in what is judged fight one against one, on small maps that favour neither and by fixed rules instead of the Tactical AI.

## Combat Rating Pass

[Combat Rating Pass](combat-rating-pass.md) answers _how is the Combat rating put right while the rest of the game stays as it is?_ The fights of Combat Rating Evaluation show what is out of order, and the agent finds out whether the Combat rating is to blame or something else in the game.

## Balance Report

[Balance Report](balance-report.md) answers _what does the agent bring the Game designer when it has tried everything out?_ The verdict first, then the causes, the suggestions, and the questions to decide, in the same parts and with the same charts every time.

## Result Basis

[Result Basis](result-basis.md) answers _how did this number come about?_ It names the few ways to play a Campaign and to decide a Mission, says which of them go together, and has every chart say on which it rests.

## Test Values

[Test Values](test-values.md) answers _where does a test take the values it checks against?_ A test takes every retunable value from the Game build, so that a retune changes no test.

## Test Scope

[Test Scope](test-scope.md) answers _which tests does an implementation keep?_ Each test checks something that a specification states and that no other test checks, never how the game is drawn or worded, and a change deletes the tests it makes pointless instead of porting them.

## Tactical AI Tests

[Tactical AI Tests](tactical-ai-tests.md) answers _is this Tactical AI good enough to publish?_ Small fights, each about one thing, are gone through in the same order by the same run every time, before any fight on a Combat map of the Game build, and whatever the Tactical AI is found to do wrong later becomes one more of them.

# How they relate

Implementation Placement is the base: every other Mandatory specification constrains files or tests of the Implementation repo it defines. Each Mandatory specification otherwise draws on the Design specifications whose files or rules it concerns, e.g. Rule Reuse on Developer Access and Tactical Combat. Campaign Tests, Balancing, and Tactical AI Tests all limit how play is simulated to judge an AI: the first keeps such play out of the tests of a Campaign, the second leaves it to the Game designer to approve it, and the third says which play judges the AI of a Tactical combat. Balance Pass builds on Balancing, since whatever it does has to be approved first, and on Result Basis, since its report compares results that came about in different ways. Combat Rating Pass is a short form of it for one question, and has the fights of Combat Rating Evaluation judge the answer.

<!-- generated:family-diagram:start -->

_Generated from the links between the specifications by `npm run docs:generate`; do not edit between the markers. An arrow runs from a specification to each specification that references it, i.e. links to it; layer 1 holds the specifications that reference no other specification of the Family, specifications that reference each other in a cycle share a layer, and dashed boxes stand for whole other Families._

## Within the family

![Mandatory family: references within the family](../../../images/diagrams/mandatory-family-within.svg)

## Across families

![Mandatory family: relationships with other families](../../../images/diagrams/mandatory-family-across.svg)

<!-- generated:family-diagram:end -->

# Why these boundaries

Mandatory specifications are kept to constraints on the repository and on the work in it, so that an Implementation can be updated from changes to the specifications and shared on known terms. Each covers one kind of file, test, or run an implementation keeps, so a change to one never forces a change to the others.
