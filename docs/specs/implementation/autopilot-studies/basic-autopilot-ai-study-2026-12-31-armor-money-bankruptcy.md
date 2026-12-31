# Basic Autopilot AI Study, 2026-12-31, Armor, idle money, and bankruptcy

| Metadata | Value |
| --- | --- |
| Spec ID | AISTUDY5 |
| Family | Autopilot Studies |
| Audience | Game designer, AI designer, Implementer |
| Owns | What the study of 2026-12-31 found about three faults that the first Balance report had named, i.e. that the Basic Autopilot AI hardly ever buys an Armor, that it leaves money idle, and that it goes bankrupt: their causes, each form of each repair with what came of it, and the one repair that is in the game. |
| Conventions | [Specification Conventions](../../governance/conventions/spec-conventions.md), [Implementation Specification Conventions](../../governance/conventions/implementation-spec-conventions.md) |

# Overview

The Game designer approved the repair of three faults of the Basic Autopilot AI on 2026-12-31, and [the audit log of the Balance pass](balance-pass-2026-12-31.md#what-was-approved) has the request word for word. The faults are those that the [first Balance report](balance-pass-2026-12-29.md#suggested-changes) had named. This study answers with [Balancing runs](../mandatory/balancing.md#glossary), and its numbers go stale with the next change of the game.

One of the three repairs is in the game:

- **Bankruptcy: repaired.** In 10 of 400 Campaigns the money ran out and nothing else had gone wrong. With the repair this happens in none. The Basic Autopilot AI wins about as many Campaigns as before.
- **Armor: no fault after all.** The first Balance report was wrong here. At the prices of today, the same money makes the Strike team stronger when it buys something else, so none of the three forms that buy Armor earlier helped.
- **Idle money: a fault too small to repair.** It is some 600 money that lies there once, and not money that is lost in every Turn.

# Glossary

| Term | Definition |
| --- | --- |
| Unrepaired AI | The Basic Autopilot AI as the game had it before this study, at commit `8ae188a`, with its [Game designer values](../../design/autopilot-ais/basic-autopilot-ai.md#game-designer-values). |
| Repaired AI | The Unrepaired AI with the repair of the bankruptcy. It is the Basic Autopilot AI of the game since commit `fcf40d9`. |
| Strength for money | Of a purchase: by how many percent it raises the [Odds strength](../../design/mechanics/odds-of-a-mission.md#glossary) of the [Strike team](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) for each 100 money that it costs. |

# Method

Every [Launch](../../design/ui/screens/autopilot-simulator.md#glossary) played the [Game build default preset](../../design/foundation/configuration.md#glossary):

| Launches | Who played | Commit | Seeds | What was played |
| --- | --- | --- | --- | --- |
| `wjx6`, `pno1` | Unrepaired AI | `8ae188a` | `one-1` to `one-200`, `two-1` to `two-200` | 400 [Campaigns](../../design/foundation/core-concepts.md#campaign-and-session) of at most 400 [Turns](../../design/foundation/engine-contract.md#player-actions-and-turns) with [Modeled odds](../mandatory/result-basis.md#modeled-odds) |
| `2ipn`, `82qk` | Repaired AI | `2d49566` | The same | The same |
| `2rim`, `xzfv`, `aifw` | Repaired AI with the first, the second, and the third form of buying Armor earlier | `7c4d15e`, `bd8e35c`, `cf78a51` | `one-1` to `one-200` | 200 such Campaigns for each form |
| `vfoj`, `z2rh` | Repaired AI with the first and the second form of keeping less money | `eeb5e66`, `fd133c0` | `one-1` to `one-200` | 200 such Campaigns for each form |
| `rqib`, `59oz` | Unrepaired AI, Repaired AI | `8ae188a`, `2d49566` | `one-1` to `one-12` | 12 Campaigns of at most 150 Turns each, with [Tactical combats](../mandatory/result-basis.md#tactical) |

The Repaired AI is in the game. The other forms were never published. Each stands on a local branch of `game-v5-impl-web` whose name begins with `3fe4-improve-autopilot-ai-20261231`: the forms for Armor on `-armor`, `-armor2`, and `-armor3`, and those for the idle money on `-money2` and `-money3`. [Improvements](#improvements) tells what each did.

A Campaign goes the same way with the same seed until the [Autopilot AI](../../design/foundation/engine-contract.md#principals-and-access) decides something else. So each form was laid beside the game without it, Campaign by Campaign. In the tables, "chance" says how likely a difference at least as large would be if the form changed nothing. Below 5% it is hardly chance. It comes from a sign test for what either happens or does not, e.g. a Victory, and from a Wilcoxon signed-rank test for numbers.

A form was to be kept when it did better than chance explains, by the measure of its fault or by the Campaigns won, and when nothing else became clearly worse. What was expected of each was written down before it was played.

# Review of current performance

The Unrepaired AI wins one Campaign in six, and it loses most of the others by [Panic](../../design/mechanics/domain-model.md#campaign-standing) at about Turn 160. In brackets stands the middle half.

| Question | Unrepaired AI, 400 Campaigns |
| --- | --- |
| How many Campaigns does it win? | 62, i.e. 16%. Another 13 were still going on after Turn 400. |
| When do they end? | The Victories in the middle at Turn 360 (339 to 382), and the Defeats at Turn 163 (148 to 178) |
| Why does it lose? | By [Panic](../../design/mechanics/domain-model.md#campaign-standing) in 216, by an operation of level 5 that nobody stopped in 101, and by money below zero in 14. Six of them had two of these reasons at once. |
| How far does it get? | It first wins at an outpost at Turn 84 in 389 Campaigns, at a logistics hub at Turn 131 in 284, at a regional stronghold at Turn 193 in 104, and at an HQ at Turn 284 in 74. |
| How many Missions does it win? | 95.3% of 23,971. In each Campaign 18 [Mission sites](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) Expired. |

# Flaws and root causes

One of the three faults has causes that a repair can take away. The second is no fault, and the third is a small one.

## Why the money runs out

In 14 Campaigns the money fell below zero, and in 10 of them nothing else had gone wrong. Three mechanisms brought it about:

- **Everybody was called back from [Contracting](../../design/mechanics/agents-spec.md#assignments) at once,** although the money did not last until they earned again. E.g., in `pno1-89` the income fell from 531 to 100 money at Turn 74, beside an upkeep of 510. Three Turns later 1,343 money were gone.
- **The Strike team stayed in base while places on Contracting were free.** Its size was worked out from all Agents, also from those on [Recovery](../../design/mechanics/agents-spec.md#assignments), who earn nothing. E.g., in `wjx6-71` only 15 of 25 places were filled at Turn 149, while 30 Agents were on Standby or Training and the Agency lost 154 money in the Turn.
- **There were more Agents than the [Agency](../../design/mechanics/domain-model.md#agency-and-agents) could pay,** although every place on Contracting was filled, because little funding was left. E.g., in `wjx6-1` 75 Agents cost 750 money in each Turn, and the funding was 13.

## Why it hardly ever buys Armor

After Turn 100 nobody wears an Armor in most Campaigns, and two rules of the Basic Autopilot AI explain it. While more than 20% of the Agents are on Recovery, it buys a faster recovery of their [Health](../../design/mechanics/attributes.md#glossary) before anything else. And while it saves for an [Upgrade](../../design/mechanics/domain-model.md#agency-and-agents), it buys nothing less important.

The first [Balance report](../mandatory/balance-pass.md#glossary) took this for a mistake. It is none, as the forms of the repair show: with Armor the Agents die less often, but the Agency grows more slowly, and that costs more.

For the same money, almost everything else that can be bought at that time makes the Strike team stronger:

![Fifteen purchases, each with a bar for How much stronger the Strike team gets for 100 money. The longest bars are those of the rifle with 1.52%, of 8 more places in Transport with 0.99%, of a faster recovery of Health with 0.89%, and of the augmented rifle with 0.83%. The best Armor for its money is the padded jacket with 0.37%. All Armor above a reinforced ballistic vest, the machine gun, and the laser Weapons are grey, i.e. Not unlocked at Turn 100.](../../../images/visuals/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy/strength-for-100-money.svg 'No Armor brings half as much for its money as more places in Transport. Each bar is the median of 24 Campaigns after Turn 100.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| The whole chart | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 24 Campaigns of 100 Turns, not kept | Basic, repaired | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `fcf40d9` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Blue bar, Weapon or Upgrade | The [Strength for money](#glossary) of this purchase. A Weapon goes to everybody in the Strike team who would gain by it. | Worked out in the Campaigns as they stood after Turn 100, by the functions with which the Basic Autopilot AI weighs its purchases |
| Orange bar, Armor | The same for an Armor | The [Odds model](../../design/mechanics/odds-of-a-mission.md#glossary), which learned from 2,293 [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) what Health and armor are worth |
| Grey bar, Not unlocked at Turn 100 | What nobody could buy yet in any of the Campaigns | The same Campaigns |
| [Transport cap](../../design/mechanics/domain-model.md#agency-and-agents), 8 more places | They are filled with Agents who are there already. With new Agents it would be 0.11%. | [Transport cap](../../../derived/formulas.md#missions--transport-cap) |
| Axis below | How much stronger the Strike team gets for 100 money | – |
| Axis at the left | The purchases, from the best one for its money to the worst | – |

<!-- visual: numbers -->

| Purchase                     | Stronger for 100 money | Kind              | Price | Unlocked at Turn 100 |
| ---------------------------- | ---------------------- | ----------------- | ----- | -------------------- |
| Rifle                        | 1.52%                  | Weapon or Upgrade | 30    | 10 of 15 Campaigns   |
| Transport cap, 8 more places | 0.99%                  | Weapon or Upgrade | 1,500 | Always               |
| Faster recovery of Health    | 0.89%                  | Weapon or Upgrade | 1,000 | Always               |
| Augmented rifle              | 0.83%                  | Weapon or Upgrade | 80    | 19 of 24 Campaigns   |
| Laser pistol                 | 0.54%                  | Weapon or Upgrade | 300   | 0 of 24 Campaigns    |
| Machine gun                  | 0.43%                  | Weapon or Upgrade | 140   | 0 of 24 Campaigns    |
| Padded jacket                | 0.37%                  | Armor             | 50    | 24 of 24 Campaigns   |
| Ballistic vest               | 0.36%                  | Armor             | 200   | 19 of 24 Campaigns   |
| Reinforced ballistic vest    | 0.33%                  | Armor             | 270   | 19 of 24 Campaigns   |
| Tactical armor               | 0.28%                  | Armor             | 500   | 0 of 24 Campaigns    |
| Augmented laser rifle        | 0.18%                  | Weapon or Upgrade | 1,000 | 0 of 24 Campaigns    |
| Battle suit                  | 0.14%                  | Armor             | 1,200 | 0 of 24 Campaigns    |
| Laser rifle                  | 0.13%                  | Weapon or Upgrade | 800   | 0 of 24 Campaigns    |
| Reinforced battle suit       | 0.10%                  | Armor             | 2,100 | 0 of 24 Campaigns    |
| Augmented battle suit        | 0.07%                  | Armor             | 4,000 | 0 of 24 Campaigns    |

For the rifle only 15 Campaigns count, because in the others nobody would gain by one any more.

## Why money lies idle

After Turn 100 the Agency has 1,900 money in the middle Campaign. The [Savings floor](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) asks for two Turns of the whole upkeep, also while the income pays for it, and the rest is being saved for the next Upgrade.

A smaller Savings floor sets some 600 money free. That is 3% of the 18,000 money that the Agency has spent on Agents, [Items](../../design/mechanics/equipment.md#glossary), and Upgrades until then. Campaigns that could spend 10% more until a Turn have a Strike team that is about 10% stronger. So no form of this repair can bring more than about 3%, and 200 Campaigns cannot show so little.

## Top losses by odds

These five Missions of `rqib` were Lost with the best odds. Each name opens the Combat on the [Autopilot simulator](../../design/ui/screens/autopilot-simulator.md), and the ratio is the [Combat rating](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) of the Agents over that of the [Enemies](../../design/mechanics/domain-model.md#combatants).

| Combat | Odds | Ratio | Turn | Mission site | Agents against Enemies | Outcome | Suspected root cause |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`rqib-5/49`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-5&combat=49) | 99.99% | 0.64 | 146 | Foil business extortion, Restaurant street | 5 against 9 | Retreated, 3 [Incapacitated](../../design/mechanics/combat.md#condition-and-strength-in-a-fight) | Three of the five dropped from [exhaustion](../../design/mechanics/agents-spec.md#condition-of-a-combatant) after 10, 122, and 175 TU, and none of them had lost any Health. The odds count exhaustion only lightly. |
| [`rqib-8/23`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-8&combat=23) | 93% | 2.5 | 110 | Raid outpost, Forest outpost | 13 against 18 | Wiped, 9 dead | Nobody wore an Armor. One Lieutenant with an augmented rifle and a reinforced ballistic vest took 260 Health from them. |
| [`rqib-6/9`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-6&combat=9) | 91% | 1.8 | 43 | Apprehend member, Motel | 2 against 3 | Retreated, 1 Incapacitated | One Operative kept both Agents down with 50 shots. |
| [`rqib-7/16`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-7&combat=16) | 90% | 1.5 | 64 | Raid safehouse, Suburban house | 5 against 9 | Retreated, 1 dead and 2 Incapacitated | Mostly chance: two of the nine Enemies were left after 26 [Combat rounds](../../design/mechanics/combat.md#combat-rounds-and-results) with combat pistols. |
| [`rqib-6/10`](https://konrad-jamrozik.github.io/game-v5-impl-web/?autopilot-simulator#run=20261231-051059-rqib-6&combat=10) | 87% | 1.7 | 47 | Foil business extortion, Restaurant street | 5 against 9 | Retreated, 3 Incapacitated | Combat pistols, whose [Hit chance](../../design/mechanics/combat.md#combat-rounds-and-results) was mostly below 10% there, over 39 Combat rounds |

Their [Tactical setup seeds](../../design/mechanics/tactical-combat.md#play) fight them again anywhere:

| Combat | Tactical setup seed |
| --- | --- |
| `rqib-5/49` | `ts1-FRaUAAtfhNtrFCPtLi2hR3hq88Av4nrRECguNQMPAcrozB7EihgqJfGnVFst3SKdcCzLufnE-RGpUU88sY3sKolrRFVxmN5rmSSjKC15lNKEvPEpJtdVt81iRH3puKLN024XkRqPFcX7VwggtJYN2-6QjLw8hbVywbOw3Ggc79YFRjXsN-C2VSp4paxjRli7236hSycNucz5i8exs042hux7mSCbDXHTUdn90WQHO_D50C-RIiStBR6ovhoaw1mLzJB2PZEUscE62NNaMLooEUcLXnArqIh3PYuKpeuKwm8QOuptr-8NyAycygzSH76Ok9OYESkuAczgeB9P7QQtDAJijISWa1SVr_EDoX_iDbSDfiIzv24fEy3kqlYBIOjOWz_Tp4keNF71NAJQXIm6TldDYIul2QWqfG-R2rJMj-Fx4Yw2Oqs6Jja_2Jrwy6PhgI8A3gohibM6d5L9_m1ZawICrlDXe-1C0w5RIPEHbwkEfXXrt_XJo51x2n2NhSeiATAhkjZ3PwzMuowz950QnNWNJ_JOcOAkFP4l9h7aW9Vh_2Yu55oBp8bQSXIcEHCYwxcntCfdjW_YWdOpsuuDLotq65zsF6se5pJROr5f7FNK-Z2QqzJ4G0ucmDmfgByUnKB5c-LfJwUFWpLnHQQNs9vE4HHuIr1lkktpDX4pR8RsSoRsFKbVZF4vCTLUrgWc-P50Pson-QSrGiSUmqypClkVSfTN0Zxs2BCS1V8qu94boiAE3kWkwlEVERQb0adrWKPErWU-cy1vz3509eu3a4DkmbZ6b9iKdlENZ2Sj4gynKKNb3Y0lHJ6Hu6WIKKQSEmGFiBOLK3uy6jtFHkAqly-sjHdJPZtn9l1dt3aCkIdOvg5Z0SDEAII7mwJcXLZMfkTDgFQ_WOhUBBEseo0S_1ORZ3zoCQGbIcVVnDrMVnqcK7TJzQ2paU6d03LdgTHebF8` |
| `rqib-8/23` | `ts1-pmQyABi0hNtrFCPtLi2hR3hq88Av4nrRECguNQMPAcrozB7EihgqJfG9AltsBOpH7JRpnDTSM65spMP0ssFo2RhUi2c_RzPFTqWu_-WaTLP2ZVGrf4DtxonZDNNmqzqCzERRZ6JhD3Yj8_kdQd29qKjv0xiz96z31UeYqNOVvDnMHI7xOfuAIuK-qFllI_8RXGLSd78VM7qGHyU1YT-CQqEoVb1xDWBcCKSmhtw5i2335p8zw20Nbd_XpXviYTOt0h3hzbG7OUmESMzWJd4BS735wijXU6er4gBfAcm5nMKFfv9J4bBwhC6pO5sKkoOT0nahNBRCX3AqPGeiguzaSt-Tn94cfiqZtqbsvI8FhoqiE60QS9ML7iOoz3vV889TQk-o-6Um4Z4L_Es1Vr3Zsd3xUGd7T_OpNla249qFhbNh5R2pYBXwVw1uvpc88pszvwqJjv78NgYzTsHJjA9PjOLPtsN5FFuzMlGlfJ20aDr47KdZ-rHq506SHADeRP5fwqmzjQrnM3cNOagYLWUIZWhnOUFPCZDHr18Ad6VtAcBcnT4JdcbQbls0NCTfPIy45gWdAa4AxmOrhD2rKzWNtQ5Q-ZpX3_l8_vJFirkDpwLt1ShXh2gfMp43oSmcqXBgNdEGGKtIIzucw35IO6yXhZL3VYaw8PNNKIOIUDCNS2mUS1lGBWtYzywjSaEA4ZDbz8MrKEM2dbdfVppAQqQhaaBKmYE52sIe0ASD2zGY2FdQMoH3cmFZREjJlWk9AbFLKK8m968EUGgqucX1f4fTdUmQuCwhNoJhv4u8k7YFMWbIddevvaqvouv2VJsWotf5l1zLlWsl-bkOezAhQQ1ytZp8B4ZkTM1zfiV7TG000ZKuuWVFTcxvbO7qJmp28_DfEBdfaQU0SrydnscI2zNfAMfvHqPicHa1VtxXFKYLIu7iRj_qJpVqM8f9hRZf-IvZgtEdKtQFlYmK0JKM8I3xVo1iEmvs4C5v7dXbES8i33hrqJvdcZoRKmCtRC7B7Xt2mM08p6RTpDumRXgJW6O30-Im5zn-BPr5OTq7i3e3uARLl-JQAVBlklEmzSYs2Z5QNpMgJk1w0UFSHky0L6fI09uRY-SSRCr4tSWRCojFhHSCG1alQsyNnW0KbLwLF_HoSzAjn-WjyppT3kW-XVu0zZ_g1U3IJj30DFhSBSoYvy5xkNeWqrUONF6nmPfWCworNjvGfVuW5hoRTnJrivGgUHXrssMHhE2nVJ1gVqKokvEnH0D8VzEaz7iC6EHAHLj45tteOrHIgFZjXOLLgUx5E37UOTRKKZyKvQopS3CV7177J21im5sqa6KPKWPh7_ANdxzJicG73STsOD9yBNNOzNDDSBApVSu3YiqWYeIABbbadGt0uUiggAQJ1IPWjD8MurmnNVHy41fltYDphF_lgnkjcTyxpjIzwE20yIZRJB4MO0gxsTK6x8B8G_JxYn_GmhUC7wsr-5fSRNVvXmiAWoU5BYDUES8t_3WlyXEEYQ_1slK3hmdlGuxa-bOKu9_WFdlx9ZMs0yvoWDALlesJNkUf6s3gTKfVodkSiDK34aTXLtd2_lYhdieiRgnxMU_Bi8CqOW65bPdpn0VORFBy6XNWyikNLwSR9sFtRQxppZLp9Qc164mNp_gt` |
| `rqib-6/9` | `ts1-H8FCAAWshNtrFCPtLi2hR3hq88Av4nrRECguNQMPAcrozB7EihgqJfGwBQkjP-jBuZ1hjFs9GH4APf1Kg8qR1iJzRjYsAK4iSNxN1ICLMm6fR2ksMa6W9SkATQ75Hl2QIKeMBYbgyqH2CuIKUAWm7RYtExOz7sCBctxpMtKEjTZ4WIqgDBJm1Gar5bYAdnR_O378y8jTwHwmmH2EpJuaLSQmVEAv7avVV6-kUiH6LYOTSBdZy1EFPZ75687HTrNIyoR61BpoWOKSvnJDVSW4NWwEV2lqch2pa03P9b-_lrtIk1SG2INIs9B-VL-TtfwUTtzfIoblNQ4Wi3pR9Utqap9AQnX1cEGMaxiQif6Ve5almNmG36Ycqy8V-ugbLb6uVLv7xOnOuh8RtxM64fnzCprIpuJvU-W-m9gJkfy8iTJbofNn4-d7n3VEP1B5Y22jhvlKCTeo0jsjv3Kd5gs7I_s7sFEMub9vkNjn4G5w5ZgfiO8LJNhLZeSvfVfvWUq-dSPqJPycP4OEKz8CEKmQM2itQ5OlYLZsoHIjn9UM42Pl0lrmLyJBsP3qm3k4G0fGvQXQyWKs6LRZmsTmJZEVqP0BCudWowzv511S-lDaHRv1qlikz-DOwlSgwwRyYW9WJD5gRA4JzKxF8Luq8hW3j9gfXAJHVQ` |
| `rqib-7/16` | `ts1-k8SvAAr1hNtrFCPtLi2hR3hq88Av4nrRECguNQMPAcrozB7EihgqJfGlvfmQlAwd_ic6Kdi4pGoh7_bVRrzMEIwqb2q8t-UJpE2T3IkeuJGKWpDh_5QgwakJblN7FNaUl7gLM0EFh-V8zrOAi_JRJOy5N0jeFhs8uGwJbjPQ19A2Ol6CPrM095ZOvZMRvYR8nxfoBIa8W_bYLiocI6IGnXhyEriq31vpp8wAtahtxAOvDJ0hPLj_hOcFKYTtyKp-eWJIObwz-kD29STAephRij-nz2n9KXx0tSuFiEwuz7PCodQFNJTZ4OmhVhRSit5Nv7-CbKbTRMFmdQYxOgcNcGmqzlQMy4YL7wPHfRoHxW82ffkqv4_ZVcsM6vXh5PeQnb6iz8O7UlmqTxvZSFSJeRadAWdqJMiyuudLWmYvtTlaJfT6anRMwAGc2a23d91PE8uRMMV9SnoOQaLpkGN52HMiAI4dHeEt2TwGjv7rwuwpDTqUmG3iwhx81BaWK8wIMlno-UfLKzXsDJZDwQtBecFgl-2Ab-hPompveSoFmoT9DhmpBOgaux_1LGJQdm2am7JYZeqQW90F6l6FihB30x6Mz_ISfC9hZrg0K1GvA5Sh1yOYl0Y0PZXwi39x05vcU4v3oVzaV7rlCREz6hDiYpvBHCrJK5P4W8PdaC36lfLT9rbKwRjoE5Mgk6RXlZDrzXerK1tSUREDaBZpcqn_YTA2US7yPzJwdF_j60o1-ZvD9npAUR_4gYE8B_zCkpbSkIHHACFb2MvfVHinO6la4tmfcKZrXFVVFOoaXdu_X3TnooMku2IYZ1_4kTZrOpzeLfnJVtBYMl-UJHUliEbTDkmamSFaQGwM57IUj8GrkbviLGNn` |
| `rqib-6/10` | `ts1-RB1GAAsmhNtrFCPtLi2hR3hq88Av4nrRECguNQMPAcrozB7EihgqJfGnVFst3SKdcCzLufnE-RGpUU88sY3sKolrRFVxmN5rmSSjKC15lNKEvPDohFTMyCMx6g1pQIG4Ehj7xA8ISm-RrvTpN6yaNxmyslbeWMF4XFc3JWiPWGJXqYuTa_B4S23n4dpRzZEQKDQDPZ4tyX9C4o16uygk_kBTDxUplDllFP8x4E_bnco5Cp6B49DFVTcI3sNcgUL5WY1LYFDEDczgW29UNwsc7smiZun3hkMNojaf80SfK2evBS38tpVlVxezCC7HWCJ2T2PG-7jliGlP3_He9mnkdbJBTzUsd0Bom0e5hmmS1SUOObRnUNkHOZS1UBUfZGiU3VG_cOuxVfBmisG0Ioh5lyaFH0CJvO4bRsNoKLShLe_60uAdIhLXf5_4CfvOx5n3ZtTT7zl6NwvbMltbcX3VWiI6f8_aWs7dbnvitlgYE9hkd_AJWSNDpzfsvbSfk6KU7O72-pOrQKhRLSO4iz9PqNL4fVSV7NhMoFOcEf3lfsiFipVtijVwn6IZ5jWN1KWzzshZTcV_u9h1xjX1Hkejg4GNzdPsTpcQn23-iDc2gc0Fxp-xlvSqXDbZiIzaj-7-zs4ZoeZ1uzQ0ZGZpyb7ipifjwRx17GxLdRpjJ4O88SjyGN66i0WMkcDzcQ3Z57GrbMuTQvqm52NCck4pP_foJ2qVftYyEUgpgpyh5FWabyxYVgRmUN-Lz2MrjdQdjMPeERqULwtfC2G5U8xB6eNoGjqU-2qhHEf1nGh9uoEZ8ywZsF-vFMZl4TB68RFpt01_btCXz0LmfSK-E7JRRFhJ_Kqauv97M7JtovMnC51xNyhcblxXv--kn3xGAA1zdo1M8VZdWHnO50lUKxDkQw22L6yJra8wCxMMTapDOSa0ttg7wHA_QkjZKLi5ef96pMivJMeeqLY` |

## Noticed, out of scope

Nothing here was looked into or changed:

- The Basic Autopilot AI sends Agents whose exhaustion is above 80. Of 4,810 Agents who set out in `rqib` 29 were, and of those above 90 about half dropped without being hit.
- It counts on 30 money in each Turn from everybody on Contracting, while exhaustion leaves about 24.
- It weighs a higher [Transport cap](../../design/mechanics/domain-model.md#agency-and-agents) without the upkeep of the Agents who are to fill it.
- It goes on hiring until only 25 money of income are left in each Turn after the upkeep.
- It chooses a Weapon or an Armor by what it adds to the one [Agent](../../design/mechanics/domain-model.md#agency-and-agents) who gains most, and not by what it adds to all who get one.
- It puts at most 6 Agents on an [Investigation](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions), also late in a won Campaign, when [about 45 others are idle](balance-pass-2026-12-31.md#who-has-grown-strong-waits-for-research).
- It sends no team of fewer than one Agent for two Enemies, however good the odds are. Of 655 Mission sites of levels 3 and 4 that Expired after Turn 200, 166 had good odds and only too few Agents by this rule, e.g. at Turns 325 and 338 of `2ipn-86`.
- It sends too many Agents to easy Missions, who are then missing elsewhere, e.g. at Turn 337 of `2ipn-86`.
- It stops hiring at about 120 Agents, although it has places for 160 and money lies idle.
- It hardly ever buys a faster recovery from exhaustion. Of 489 lost Campaigns only 65 had bought one.

# Improvements

Six forms were played, in the order of the chart and the tables below.

![Eight bars, each for 100% of the Campaigns, divided by how they ended: Won, Not over at Turn 400, Lost by Panic, Lost by an operation of level 5, and Lost by money below zero. Bankruptcy, 400 Campaigns each: the Unrepaired AI wins 16% and loses 54% by Panic, 25% by an operation of level 5, and 3% by money below zero. The Repaired AI wins 16% as well and loses none by money below zero. Armor and idle money, 200 Campaigns each: the Repaired AI wins 18%, Armor, first form 13%, Armor, second form 12%, Armor, third form 13%, Idle money, first form 17%, and Idle money, second form 19%. With Armor, 60% and more are lost by Panic, beside 52% without it. The axis below is the Share of the Campaigns.](../../../images/visuals/basic-autopilot-ai-study-2026-12-31-armor-money-bankruptcy/how-the-campaigns-end.svg 'Only the repair of the bankruptcy did what it was made for. The yellow part at the right end of the first bar is gone in the second.')

<!-- visual: basis -->

| Part of the chart | Campaign mode | Autopilot AI | Combat mode | Combat rating | Values |
| --- | --- | --- | --- | --- | --- |
| Bankruptcy | [Autopilot run](../../design/ui/screens/autopilot-simulator.md#glossary), 400 Campaigns for each bar | Basic, before and after the repair | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `8ae188a` |
| Armor and idle money | Autopilot run, 200 Campaigns for each bar | Basic, repaired and in the form that the bar names | [Modeled odds](../mandatory/result-basis.md#modeled-odds) | – | Baseline, `8ae188a` |

<!-- visual: legend -->

| What is drawn | What it shows | Where it comes from |
| --- | --- | --- |
| Each bar | How the Campaigns ended by Turn 400, in percent | Counted at the end of whole Autopilot runs, which the [table of Launches](#method) names |
| Blue, Won | The Campaign ended in Victory | The same |
| Dark, Not over at Turn 400 | The Campaign was still going on | Every Autopilot run stops after Turn 400. |
| Orange, Lost by Panic | [Panic](../../design/mechanics/domain-model.md#campaign-standing) reached its limit, and nothing else ended the Campaign in that Turn | The same Autopilot runs |
| Grey, Lost by an operation of level 5 | A Mission site of [Faction operation level](../../design/mechanics/factions.md#glossary) 5 Expired, or the [Mission](../../design/mechanics/domain-model.md#leads-investigations-mission-sites-and-missions) there was Lost. A Campaign that ended for two reasons at once counts here. | The same |
| Yellow, Lost by money below zero | The money ran out, and nothing else ended the Campaign in that Turn | The same |
| Axis below | Share of the Campaigns | With 200 Campaigns, chance alone may move a share of 17% by 5 points. |

<!-- visual: numbers -->

| Repair | Who played | Campaigns | Won | Not over at Turn 400 | Lost by Panic | Lost by an operation of level 5 | Lost by money below zero |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bankruptcy, 400 Campaigns each | Unrepaired AI | 400 | 62 | 13 | 214 | 101 | 10 |
| Bankruptcy, 400 Campaigns each | Repaired AI | 400 | 65 | 11 | 214 | 110 | 0 |
| Armor and idle money, 200 Campaigns each | Repaired AI | 200 | 35 | 6 | 103 | 56 | 0 |
| Armor and idle money, 200 Campaigns each | Armor, first form | 200 | 25 | 8 | 127 | 40 | 0 |
| Armor and idle money, 200 Campaigns each | Armor, second form | 200 | 23 | 8 | 121 | 48 | 0 |
| Armor and idle money, 200 Campaigns each | Armor, third form | 200 | 26 | 5 | 119 | 49 | 1 |
| Armor and idle money, 200 Campaigns each | Idle money, first form | 200 | 34 | 5 | 107 | 50 | 4 |
| Armor and idle money, 200 Campaigns each | Idle money, second form | 200 | 37 | 6 | 108 | 48 | 1 |

## The money has to last: kept

One form was enough. It answers each of the three mechanisms:

- The Strike team keeps only as many Agents from Contracting as the [Money outlook](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) over the next 10 Turns allows.
- Where the money does not last although everybody works who can, the weakest Agents whom nothing needs are [Dismissed](../../design/mechanics/agents-spec.md#agent-statuses).
- Nobody is called back from Contracting for a [Muster](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) when they would come too late or when the money would not last until they are back at work.
- For a Mission site whose loss loses the Campaign, everybody is called back at once only when the money lasts until its last Turn, and otherwise just in time for that Turn.

It is kept for the fault that it was made for, and because nothing became clearly worse. More Campaigns are not won: what the money had ended is now ended by something else later.

## Armor earlier: rejected

Two changes make the Basic Autopilot AI buy Armor earlier. They were tried together and each alone:

- **First form:** the faster recovery of Health is weighed against Weapons, Armor, and the Transport cap, by the strength of those whom it would bring back sooner. Armor is bought also while money is saved for an Upgrade.
- **Second form:** only the former of the two changes.
- **Third form:** only the latter.

Each form is laid beside the Repaired AI on the same 200 seeds:

| Measure | Repaired AI | First form | Second form | Third form |
| --- | --- | --- | --- | --- |
| Campaigns won | 35 | 25, chance 15% | 23, chance 9% | 26, chance 23% |
| Lost by Panic | 105 | 130, chance 1% | 122, chance 6% | 121, chance 11% |
| Agents who wear an Armor after Turn 100 | 0% | 43%, chance below 0.1% | 0%, chance 38% | 43%, chance below 0.1% |
| Agents [Killed](../../design/mechanics/agents-spec.md#agent-statuses) for each 100 Turns | 55 | 42, chance below 0.1% | 44, chance 0.8% | 46, chance 0.2% |
| Serving Agents after Turn 100 | 65 | 60, chance below 0.1% | 65, chance 45% | 60, chance below 0.1% |
| Strength of the Strike team after Turn 100, of its [Strike goal](../../design/autopilot-ais/basic-autopilot-ai.md#glossary) | 51.2% | 49.7%, chance 1% | 48.8%, chance 42% | 48.8%, chance 0.9% |
| Response Missions of level 2 that are Won until Turn 150 | 70.0% | 66.7%, chance 0.5% | 66.7%, chance 0.2% | 66.7%, chance 7% |
| Response Missions of level 3 that are Won until Turn 150 | 39.2% | 33.3%, chance 3% | 36.9%, chance 8% | 37.5%, chance 9% |

So Armor does what it is there for: fewer Agents die. But it takes money from the places in Transport and from new Agents, and a smaller Strike team wins less often. The second form shows the same for the recovery of Health: to buy it first is right.

## Less idle money: rejected

Both forms ask what the Agency could lose at most, instead of counting the whole upkeep:

- **First form:** the Agency keeps what the upkeep takes beyond the funding in one Turn, or in two Turns once an operation of level 5 has to be expected.
- **Second form:** it also keeps what the upkeep takes beyond the income in three Turns, because a new Agent earns nothing before the third Turn. Once an operation of level 5 has to be expected, it is what the upkeep takes beyond the funding in three Turns.

| Measure | Repaired AI | First form | Second form |
| --- | --- | --- | --- |
| Campaigns won | 35 | 34, chance 100% | 37, chance 89% |
| Money below zero | 3 | 18, chance below 0.1% | 2, chance 100% |
| Money below zero, and nothing else had gone wrong | 0 | 4 | 1 |
| Money after Turn 75 | 1,612 | 923, chance below 0.1% | 1,072, chance below 0.1% |
| Money after Turn 100 | 1,911 | 1,312, chance below 0.1% | 1,776, chance below 0.1% |
| Serving Agents after Turn 100 | 65 | 67, chance 60% | 68, chance 34% |
| Strength of the Strike team after Turn 125, of its Strike goal | 79.8% | 85.6%, chance 6% | 82.6%, chance 57% |

The first form went bankrupt, e.g. by hiring eleven Agents at once at Turn 6. The second form does not, but nothing else gets better by more than chance either. A third form was allowed and not played, because [so little can come of it](#why-money-lies-idle).

# Experimental results

The Repaired AI does not run out of money any more, and otherwise it plays as well as the Unrepaired AI:

| Question | Unrepaired AI | Repaired AI | Chance |
| --- | --- | --- | --- |
| Campaigns won, of 400 | 62 | 65 | 73% |
| Money below zero, and nothing else had gone wrong | 10 | 0 | 0.2% |
| Money below zero in all. In the 5 that are left, an operation of level 5 was not stopped in the same Turn. | 14 | 5 | 6% |
| Lost by Panic | 216 | 216 | 100% |
| Lost by an operation of level 5 | 101 | 110 | 31% |
| Turn of the Defeat, the middle one | 163 (148 to 178) | 163 (150 to 178) | 21% |
| Agents Dismissed in each Campaign, on average | 0 | 3.1 | Below 0.1% |
| Agents who wear an Armor after Turn 150 | 19% | 23% | Below 0.1% |

With [Tactical combats](../../design/mechanics/tactical-combat.md#combat-map) 7 of the 12 pairs of Campaigns went the same way in all 150 Turns, and the others went apart between Turn 103 and 147. Panic ended 3 of them before and 5 after the repair, which chance explains. No money ran out in any of them.

Against the [Autopilot AI Expectations](../../design/autopilot-ais/autopilot-ai-expectations.md), both fail [Expectation](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary) 1 with 16% of the Campaigns won. Both fail Expectation 2, because the highest [Loss share](../../design/autopilot-ais/autopilot-ai-expectations.md#glossary) of a Victory is 22%, where 30% are asked for. Both meet Expectation 3.

# Game balance remarks

The Game designer had opened every [Balance category](../mandatory/balancing.md#glossary) for remarks. The one that belongs to this study is that Armor is too dear for what it does. The [Balance report of the same day](balance-pass-2026-12-31.md#suggested-changes) suggests prices, beside everything else that the Campaigns show about the balance of the game.
