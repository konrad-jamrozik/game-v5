# Agent attribute and resource system

Status: Design proposal — agreed direction. A Tactical combat has all of it but what no Tactical combat holds yet, i.e. psionic attacks, objectives, and reinforcements, as [Attributes](../specs/design/mechanics/attributes.md), [Tactical Detection](../specs/design/mechanics/tactical-detection.md), and [Tactical Strain](../specs/design/mechanics/tactical-strain.md) say. Both sides of a Tactical combat are made of [Combatant archetypes](../specs/design/mechanics/attributes.md#combatant-archetypes) of its own, in which the numbers are tried out. For the Agents and the Enemies of a Campaign, numerical balance and implementation details remain open.

## Design goals

- Represent distinct agent capabilities rather than a single measure of combat proficiency.
- Keep the 12 persistent attributes evenly distributed across three categories.
- Separate immediate physical stamina, immediate suppression, event-driven morale, and accumulated exhaustion.
- Connect subsystems through a small number of explicit dependencies rather than introducing cascading penalties or circular stat dependencies.
- Support emergent agent specialization without requiring fixed character classes.
- Apply the extreme-combination test: unusual combinations of low and high attributes should remain mechanically interesting and reasonably plausible.

## 1. Persistent attributes

| Category         | Attribute         | Primary function              | Secondary function                   |
| ---------------- | ----------------- | ----------------------------- | ------------------------------------ |
| Physical         | Health            | Damage tolerance              | Stun threshold                       |
| Physical         | Strength          | Carrying capacity             | Maximum throwing distance            |
| Physical         | Speed             | Movement distance per turn    | Walking and sprinting mobility       |
| Physical         | Endurance         | Maximum Energy                | Base Energy Recovery                 |
| Combat           | Shooting Accuracy | Firearm hit probability       | Accuracy of reaction fire            |
| Combat           | Throwing Accuracy | Precision of thrown objects   | —                                    |
| Combat           | Melee Skill       | Melee effectiveness           | Melee defense                        |
| Combat           | Stealth           | Avoiding detection            | Infiltration                         |
| Mental & Sensory | Composure         | Resistance to suppression     | Maintaining effectiveness under fire |
| Mental & Sensory | Willpower         | Resistance to morale loss     | Psionic defense                      |
| Mental & Sensory | Reflexes          | Reaction speed                | Overwatch effectiveness              |
| Mental & Sensory | Perception        | Detecting enemies and threats | Counteracting enemy Stealth          |

These attributes represent distinct capabilities, not necessarily statistically independent variables. For example, a lightweight agent may be fast but have poor absolute strength; a strong agent may have poor endurance. Equipment load makes these differences meaningful in combat.

Composure and Willpower are deliberately separate. A highly composed agent can remain effective under fire but still be vulnerable to casualties, panic or psionic influence. A strong-willed agent may be easily suppressed while remaining committed to the mission.

## 2. Dynamic states and derived quantities

| Quantity | Type | Meaning | Typical timescale |
| --- | --- | --- | --- |
| Energy | Resource | Immediately available physical exertion capacity | Several turns |
| Morale | Resource | Confidence and willingness to continue fighting | Event-driven |
| Suppression | Condition | Immediate pressure from incoming enemy fire | Approximately 1–3 turns |
| Exhaustion | Condition | Accumulated physical and psychological strain | Across engagements and missions |
| Stun | Condition | Accumulated non-lethal incapacitating damage | Temporary; recovery over time |
| Load | Equipment state | Actual weight of carried equipment | Changes with inventory |
| Relative Load | Derived quantity | Equipment weight relative to carrying capacity | Changes with inventory or capacity |
| Energy Recovery | Derived rate | Energy restored per turn | Recomputed from Endurance and Exhaustion |
| Energy Capacity | Derived limit | Maximum Energy | Determined by Endurance |
| Maximum Morale | Derived limit | Upper bound on current Morale | Reduced by Exhaustion |

Energy Recovery is not a separate depletable resource. Likewise, Relative Load is not a fatigue meter: it is a measure of equipment burden.

## 3. Clustered dependency model

The diagrams below express the proposed mechanics, not the literal arrows in the generated concept art. Each cluster has a distinct responsibility; Exhaustion connects psychological attrition to physical recovery through Energy Recovery.

### 3.1 Physical load, movement and Energy

```mermaid
flowchart TD
    subgraph LoadSystem[Physical load]
        STR[Strength] -->|increases| CAP[Carrying Capacity]
        CAP -->|reduces at fixed weight| REL[Relative Load]
        W[Equipment Weight] -->|increases| REL
        STR -->|increases| TR[Throwing Range]
        REL -->|increases| COST[Energy Cost]
    end
    subgraph Movement[Movement and Energy]
        SPD[Speed] -->|determines| RANGE[Movement Range]
        END[Endurance] -->|increases| MAX[Energy Capacity]
        END -->|increases| REC[Energy Recovery]
        MAX -->|caps| E[Energy]
        REC -->|restores| E
        RANGE -->|limits distance| ACT[Walking and Sprinting]
        E -->|enables| ACT
        ACT -->|incurs| COST
        COST -->|consumes| E
    end
    EX[Exhaustion] -->|reduces| REC
    ACT -->|contributes to| EX
```

### 3.2 Psychological state

```mermaid
flowchart TD
    FIRE[Incoming Enemy Fire] -->|increases| SUP[Suppression]
    COMP[Composure] -->|reduces amount received| SUP
    SUP -->|reduces| EFF[Combat Effectiveness]
    EVENTS[Combat Events] -->|increase or decrease| MOR[Morale]
    WILL[Willpower] -->|mitigates negative changes| MOR
    WILL -->|increases| PSI[Psionic Defense]
    STRAIN[Combat Duration and Strain] -->|increase| EX[Exhaustion]
    EX -->|reduces| MM[Maximum Morale]
    MM -->|caps| MOR
    MOR -->|when low, increases| PANIC[Panic Risk]
    EX -->|reduces| REC[Energy Recovery]
```

### 3.3 Health and Stun

```mermaid
flowchart LR
    H[Health] -->|increases| DT[Damage Tolerance]
    H -->|determines| TH[Stun Threshold]
    SD[Stun Damage] -->|accumulates| S[Stun]
    TH --> CHECK{Stun exceeds threshold?}
    S --> CHECK
    CHECK -->|yes| U[Unconsciousness]
```

### 3.4 Combat and sensory skills

```mermaid
flowchart LR
    SA[Shooting Accuracy] --> HIT[Firearm Hit Chance]
    TA[Throwing Accuracy] --> TP[Throwing Precision]
    MS[Melee Skill] --> ME[Melee Effectiveness]
    ST[Stealth] -->|reduces| DET[Detection Probability]
    PE[Opposing Perception] -->|increases| DET
    RE[Reflexes] --> OW[Reaction Fire Opportunity]
    OW --> RF[Reaction Fire Outcome]
    HIT --> RF
```

## 4. Physical load and movement

Strength determines carrying capacity, but actual Load is determined by the equipment carried. Higher carrying capacity permits heavier equipment to be carried with less relative burden; it does not automatically increase actual Load.

A possible derived quantity is:

```text
Relative Load = Equipment Weight / Carrying Capacity
```

Higher Relative Load increases the Energy cost of physical activities. A direct movement penalty from encumbrance is optional and is not part of the minimal initial model.

Speed determines potential movement distance. Endurance determines the amount of Energy available and how rapidly it can be replenished. Energy determines whether the agent can sustain movement at the desired pace.

This permits distinct physical profiles:

| Profile            | Strength | Speed | Endurance | Implication                                                   |
| ------------------ | -------- | ----- | --------- | ------------------------------------------------------------- |
| Lightweight scout  | Low      | High  | High      | Excellent sustained mobility with light equipment             |
| Explosive runner   | Low      | High  | Low       | Fast when lightly equipped, but tires quickly                 |
| Heavy infantry     | High     | Low   | High      | Carries heavy equipment with good sustained exertion capacity |
| Assault specialist | High     | High  | Low       | Powerful short bursts of movement, followed by recovery       |

## 5. Energy and Energy Recovery

Energy is a short-term, recoverable resource used by walking, sprinting and potentially other physically demanding actions. Sprinting consumes considerably more Energy than walking.

Three independent mechanisms govern Energy:

| Mechanism     | Governing factor                 |
| ------------- | -------------------------------- |
| Capacity      | Endurance                        |
| Consumption   | Action and Relative Load         |
| Replenishment | Endurance, reduced by Exhaustion |

Conceptually, the update rules are:

```text
Energy Capacity = f(Endurance)
Base Energy Recovery = g(Endurance)
Effective Energy Recovery = Base Energy Recovery × Recovery Modifier(Exhaustion)
Energy Cost = Base Action Cost × Load Modifier(Relative Load)
```

Energy is consumed when actions are performed and replenished at the designated recovery phase of the turn, up to Energy Capacity. Exact recovery timing and action affordability rules are implementation details to settle later.

A lightly equipped, rested agent should generally be able to sustain ordinary walking but not continuous sprinting. Heavy equipment or high Exhaustion may make even sustained walking difficult.

### Illustrative balancing model (not final)

The following example uses 0–100 Endurance and Exhaustion, and Relative Load expressed as a percentage of carrying capacity:

```text
Energy Capacity = 40 + Endurance
Base Energy Recovery = 10 + Endurance / 4
Recovery Modifier = 1 - max(0, Exhaustion - 30) / 100
Load Modifier = 1 + Relative Load / 100
Illustrative full-turn walking cost = 8 × Load Modifier
Illustrative full-turn sprinting cost = 25 × Load Modifier
```

For Endurance 60, Relative Load 30%, and Exhaustion 20:

| Quantity                  | Rounded illustrative value |
| ------------------------- | -------------------------: |
| Energy Capacity           |                        100 |
| Energy Recovery per turn  |                         25 |
| Walking cost              |                         10 |
| Sprinting cost            |                         33 |
| Net change when resting   |                        +25 |
| Net change when walking   |                        +15 |
| Net change when sprinting |                         −8 |

Net changes assume one recovery phase per turn and are bounded by the Energy limits. These values illustrate the intended relationships rather than prescribe action costs or stat ranges.

## 6. Exhaustion: long-term combat attrition

Exhaustion replaces the earlier Sanity / Readiness terminology. It represents accumulated physical and psychological strain, not immediately available stamina.

Exhaustion can accumulate through prolonged combat, physical exertion, stressful encounters and insufficient rest between missions. It is substantially harder to recover during an engagement than Energy and persists across missions until adequate rest is available.

In the initial design, Exhaustion has only two direct penalties:

1. Reduced Energy Recovery.
2. Reduced Maximum Morale.

Exhaustion does not directly reduce Energy Capacity. An exhausted agent may still perform a decisive burst of activity, but takes longer to replenish Energy afterward.

Exhaustion does not continuously drain Morale every turn. Instead, it lowers the Morale ceiling, making the agent more vulnerable to adverse combat events and limiting how fully their morale can recover.

### Illustrative penalty curve (not final)

| Exhaustion | Energy Recovery (% of base) | Maximum Morale (assuming a base cap of 100) |
| ---------: | --------------------------: | ------------------------------------------: |
|       0–30 |                        100% |                                         100 |
|         50 |                         80% |                                          90 |
|         70 |                         60% |                                          80 |
|         90 |                         40% |                                          70 |
|        100 |                         30% |                                          65 |

The values above are illustrative and do not establish the incapacitation threshold or final Exhaustion range. If the Morale ceiling decreases below current Morale, current Morale should be capped accordingly; this is a proposed implementation interpretation of the ceiling mechanic.

## 7. Suppression: immediate combat pressure

Suppression accumulates when an agent is exposed to incoming enemy fire. Composure reduces the amount of Suppression received. Suppression dissipates relatively quickly when the agent is no longer under fire.

Its primary consequence is reduced immediate combat effectiveness, potentially through accuracy and mobility penalties.

Ordinary Suppression should not directly reduce Energy or Morale. It should also not automatically add Exhaustion as a separate penalty in the initial model. Combat duration and stressful encounters can contribute to Exhaustion independently; any additional suppression-specific contribution would require an explicit later design decision.

An agent with maximum Morale can be completely suppressed. The agent is still willing to fight, but immediate circumstances limit their effectiveness.

## 8. Morale: event-driven psychological stability

Morale represents confidence and willingness to continue fighting. It changes in response to events rather than simply decaying with every turn.

| Event                             | Expected Morale effect |
| --------------------------------- | ---------------------- |
| Squadmate killed or incapacitated | Negative               |
| Agent severely wounded            | Negative               |
| Encountering a terrifying enemy   | Negative               |
| Enemy eliminated                  | Positive               |
| Mission objective completed       | Positive               |
| Reinforcements arrive             | Positive               |

Willpower mitigates negative Morale changes and independently provides resistance to psionic attacks. Exhaustion limits Maximum Morale. Low Morale increases panic risk, including possible freezing, fleeing or other involuntary behavior.

Morale should not directly modify Energy, movement speed or Shooting Accuracy in the initial design. Its primary function is to determine whether the agent remains in control of their actions.

## 9. Health and Stun

Health determines damage tolerance and the threshold against which accumulated Stun is evaluated. An agent becomes unconscious when Stun exceeds the applicable threshold. Stun is distinct from conventional damage and can recover over time.

Whether the threshold is based on maximum Health or remaining Health, and the exact comparison and recovery rules, remain open. No direct Stun-to-Energy dependency is proposed.

## 10. Combat and sensory interactions

Shooting Accuracy, Throwing Accuracy and Melee Skill govern different learned proficiencies. High performance in one does not imply high performance in the others.

Strength governs maximum throwing distance, while Throwing Accuracy governs precision. Reflexes governs the opportunity or priority to react during overwatch, while Shooting Accuracy governs the hit probability of the resulting shot. Stealth and opposing Perception are complementary inputs to the detection system.

These skills do not directly drive Morale, Suppression or Exhaustion merely because their values are high or low.

## 11. Dependency rules at a glance

| Source                              | Target                                 | Effect                            |
| ----------------------------------- | -------------------------------------- | --------------------------------- |
| Health                              | Damage tolerance / Stun threshold      | Increases                         |
| Strength                            | Carrying Capacity / Throwing Range     | Increases                         |
| Carrying Capacity                   | Relative Load                          | Reduces at fixed equipment weight |
| Equipment Weight                    | Relative Load                          | Increases                         |
| Relative Load                       | Energy Cost                            | Increases                         |
| Speed                               | Movement Range                         | Increases                         |
| Endurance                           | Energy Capacity / Base Energy Recovery | Increases                         |
| Energy                              | Physical exertion                      | Enables                           |
| Physical exertion                   | Energy                                 | Consumes                          |
| Energy Recovery                     | Energy                                 | Restores                          |
| Physical exertion and combat strain | Exhaustion                             | Increase                          |
| Exhaustion                          | Energy Recovery                        | Reduces                           |
| Exhaustion                          | Maximum Morale                         | Reduces                           |
| Incoming enemy fire                 | Suppression                            | Increases                         |
| Composure                           | Suppression received                   | Reduces                           |
| Suppression                         | Combat effectiveness                   | Reduces                           |
| Combat events                       | Morale                                 | Increase or decrease              |
| Willpower                           | Morale loss                            | Reduces                           |
| Willpower                           | Psionic Defense                        | Increases                         |
| Low Morale                          | Panic risk                             | Increases                         |
| Shooting Accuracy                   | Firearm hit chance                     | Increases                         |
| Throwing Accuracy                   | Throwing precision                     | Increases                         |
| Melee Skill                         | Melee effectiveness                    | Increases                         |
| Stealth                             | Detection probability                  | Reduces                           |
| Opposing Perception                 | Detection probability                  | Increases                         |
| Reflexes                            | Reaction fire opportunity              | Improves                          |

## 12. Gameplay consequences and timescales

Each dynamic system should have a distinct behavioral profile and remedy.

| Problem | Behavior | Player response |
| --- | --- | --- |
| Low Energy | Oscillates with activity and recovery | Reduce exertion, rest for a few turns, manage equipment weight |
| High Suppression | Spikes under fire and dissipates quickly | Break contact or stop exposure to incoming fire |
| Low Morale | Changes in response to events | Improve the battlefield situation |
| High Exhaustion | Accumulates gradually, persists between engagements | Extract and rest the agent between missions |
| High Stun | Accumulates through stun damage | Avoid further stun damage and allow recovery |

Energy is the central physical resource. Exhaustion bridges the physical and psychological systems by impairing Energy Recovery and limiting Morale. Suppression remains mostly local to immediate combat effectiveness.

This provides both tactical decisions within missions and strategic decisions about deployment and rest across the campaign, without requiring every mechanic to affect every other mechanic.

## 13. Open design decisions

- Exact stat ranges, generation distributions, and correlations between persistent attributes.
- Walking and sprinting costs, movement scaling, and Energy Recovery timing.
- Whether encumbrance also imposes a direct movement penalty, beyond increased Energy consumption.
- Exhaustion accumulation rates, recovery rates, and any incapacitation threshold.
- Whether Willpower or Endurance additionally affects Exhaustion accumulation; neither dependency is required by the initial proposal.
- Suppression decay, exact penalties, and the role of Composure in those calculations.
- Morale initialization, event magnitudes, panic checks, and psionic defense calculations.
- Whether Stun is compared against maximum or remaining Health.
- Detection, stealth and overwatch resolution formulas.

The design intentionally leaves these numerical and implementation details open for prototyping and balancing.
