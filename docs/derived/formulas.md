# Formulas of the Game

> **Generated — do not edit.** Run `npm run docs:generate` after changing a file under `content/`.

Every formula by which the game works something out, with the numbers that it has today. They are those of the Mechanics articles in the Compendium, where the Player reads them too. Whatever a formula names has a row of its own in the same section, or a link.

[Back to the derived specification catalog](README.md)

## Able to fight

| What | Formula |
| --- | --- |
| Able to fight | [Health](#health) above 0, and none of the three conditions below |
| Too [wounded](#recovery) | Health left of at most 0.1 × Health |
| Too worn down | [Exhaustion](#exhaustion) of 100 or more |
| Unconscious | Stun of at least the Health they have left |
| Stun | = the Stun of every blow and [Explosive](#equipment-and-storage) that hit them, added up, − 0.17 in each Time Unit |
| Awake again | Once their Stun is at most 0.5 × the Health they have left |
| Checked | At every moment of the Tactical combat |
| In the [Combat rating](#combat-rating) | Only Combatants able to fight add to the Combat rating of their side |

[What the Compendium says about it](compendium.md#able-to-fight)

## Agents

| What | Formula |
| --- | --- |
| Starting team | 8 Agents, ready for orders on the first [turn](compendium.md#turns), each armed with a Combat pistol |
| A new Agent | An Attribute level of 4 in each Attribute on average, and each Attribute at most 1 higher or lower, always by whole levels; no exhaustion |
| How good a new Agent is | Every Attribute begins at 4 − 1. Three numbers from 0 to 8 × 1 are drawn, and their sum is how many levels are added in all, so most new Agents end near the average. Chance decides which Attribute each of these levels goes to, at most 2 × 1 to one Attribute |
| A hired Agent | Starts on Standby, armed with only a Knife, and arrives next turn; you see how good they are once you have hired them; equip them before you [deploy](#missions) them |
| Killed or dismissed | The Agent is gone for good, and all they have learned with them |

[What the Compendium says about it](compendium.md#agents)

## Attributes

| What | Formula |
| --- | --- |
| [Toughness](#toughness) | How much harm they take before they fall |
| [Strength](#strength) | How much they carry with ease, and how far they throw |
| [Speed](#speed) | How fast they go |
| [Endurance](#endurance) | How long they can sprint, and how soon they have their breath back |
| [Shooting accuracy](#shooting-accuracy) | How near to where they aim their shots go |
| [Throwing accuracy](#throwing-accuracy) | How near to where they throw an [Explosive](#equipment-and-storage) it comes down |
| [Melee skill](#melee-skill) | How well they strike hand to hand, and how well they ward off such a strike |
| [Stealth](#stealth) | How near they come unnoticed, and how little is heard of them |
| [Perception](#perception) | How far they see, and how soon they notice or hear an opponent |
| [Composure](#composure) | How much fire they bear before they keep their head down |
| [Willpower](#willpower) | How much loss and fear they bear before they may lose their nerve |
| [Reflexes](#reflexes) | How soon they answer what happens, and how fast they bring a weapon to bear |
| Average level | = the sum of the twelve Attribute levels ÷ 12, rounded down to hundredths; [Contracting](#contracting), [Investigations](#investigations), and an Agent's Rank go by it |
| A new Agent | An Attribute level of 4 in each Attribute on average, and each Attribute at most 1 higher or lower, always by whole levels |
| An Enemy | Equally good at all twelve, so that one number tells how dangerous they are |

[What the Compendium says about it](compendium.md#attributes)

## Combat rating

| What | Formula |
| --- | --- |
| Combat rating of a [Combatant](#combatant) | = W × A × E × H × T, rounded to the nearest whole number |
| W, for their weapon | = the Combat rating of the weapon, which its article states, e.g. 20 for a Knife, 105 for a Combat pistol, and 100 for a Rifle |
| A, for their [Attributes](#attributes) | = 1.01^([Toughness](#toughness) − 5) × 1.01^([Strength](#strength) − 5) × 1.01^([Speed](#speed) − 5) × 1.01^([Endurance](#endurance) − 5) × 1.11^([Shooting accuracy](#shooting-accuracy) − 5) × 1.01^([Throwing accuracy](#throwing-accuracy) − 5) × 1.01^([Melee skill](#melee-skill) − 5) × 1.02^([Stealth](#stealth) − 5) × 1.03^([Perception](#perception) − 5) × 1.07^([Composure](#composure) − 5) × 1.01^([Willpower](#willpower) − 5) × 1.04^([Reflexes](#reflexes) − 5) |
| E, for their [Explosives](#equipment-and-storage) | = the Combat rating of each Explosive they carry ÷ 100, all multiplied with each other, e.g. 130 ÷ 100 × 130 ÷ 100 for two of the kind Frag grenade; 1 for whoever carries none |
| H, for their [Health](#health) and [armor](#damage) | = √((Health left + armor left) ÷ 50) |
| T, for their [exhaustion](#exhaustion) | = 1 − (exhaustion − 70) ÷ 30, at least 0 and at most 1 |
| Combat rating of a side | = the sum of the Combat ratings of its Combatants [able to fight](#able-to-fight) |

[What the Compendium says about it](compendium.md#combat-rating)

## Combatant

| What | Formula |
| --- | --- |
| What they fight with | Their twelve [Attributes](#attributes), their weapon, the [armor](#damage) they wear, and the [Explosives](#equipment-and-storage) they carry |
| Wounds | Take 4 × (1 − [Health](#health) left ÷ Health) Attribute levels off their [Shooting accuracy](#shooting-accuracy), [Throwing accuracy](#throwing-accuracy), and [Melee skill](#melee-skill) |
| Armor | Starts each Tactical combat whole and absorbs the damage of hits before their Health does |
| Leaving the Tactical combat | Killed when their Health reaches 0, or [Incapacitated](#incapacitated-agent) while still alive |
| An Enemy | Belongs to their Mission site, and never recovers |

[What the Compendium says about it](compendium.md#combatant)

## Composure

| What | Formula |
| --- | --- |
| Ducking threshold | = 5 × Composure; whoever has as much Composure damage is Ducking, and does not shoot |
| Composure damage of a shot of an opponent | = 10 × (1 − distance ÷ 1.5) × D, where distance is how many Tiles off it passes, and 0 where it hits; none from 1.5 Tiles on |
| D, for whoever is Ducking already | = 0.25, and 1 for anybody else |
| Composure damage of an explosion | = 40 × (1 − distance ÷ (2 × the radius of the [Explosive](#equipment-and-storage))), at least 0 |
| Most Composure damage | = 2 × Ducking threshold |
| P, how hard fire presses on them | = their Composure damage ÷ their Ducking threshold, at most 1 |
| Their [Firing cone](#shooting-accuracy) | Is 1 + 0.5 × P times as wide |
| Each of their steps | Takes 1 + 0.25 × P times as long |
| Fading in each Time Unit | = 1.4% × Ducking threshold |
| Head up again | Once their Composure damage is at most 0.5 × Ducking threshold |

[What the Compendium says about it](compendium.md#composure)

## Contracting

| What | Formula |
| --- | --- |
| Income of one Agent each turn | = (30 + 10 × ([Average level](#attributes) − 4)) × Work capacity |
| Average level | = the sum of the twelve Attribute levels ÷ 12, rounded down to hundredths |
| Work capacity | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| Contracting income | = the sum of the income of every Agent on Contracting, rounded down |
| Exhaustion | +1 each turn, after the income is paid |
| Contracting cap | = 4 + what won Initiative [Mission sites](compendium.md#mission-sites) add; 0 until a [Lead](compendium.md#leads) unlocks Contracting |
| Raising the Contracting cap | At each [operation](#faction-operations) level of Initiative Mission sites: +4 the first time you win one there, then +2 and +1 the first time you win one there against a second and a third [Faction](compendium.md#factions); a second win against the same Faction adds nothing |
| Getting there and back | One turn [in transit](compendium.md#transit) each way, with no income |

[What the Compendium says about it](compendium.md#contracting)

## Damage

| What | Formula |
| --- | --- |
| Damage of a hit | = a whole number from B × (1 − 0.5), rounded up, to B × (1 + 0.5), rounded down; each is equally likely |
| B, for a shot | = the weapon damage |
| B, for a blow, hand to hand | = 20 with a Knife, and 10 with any other weapon; a blow also stuns |
| Armor | That of the armor a [Combatant](#combatant) wears |
| Damage of an [Explosive](#equipment-and-storage) | = D × (1 − distance ÷ R) × the share of their body that it reaches, rounded down, where D is its damage and R its radius; it harms friends as well |
| Stun of an Explosive | = the same with its Stun in place of its damage |
| Armor removed | = damage, at most the armor left |
| Health removed | = damage − armor removed, at most the Health left |
| Lost armor | Costs no Health, and is whole again at the start of the next [Tactical combat](compendium.md#tactical-combat) |
| A miss | No damage, but it keeps heads down where it passes close |

[What the Compendium says about it](compendium.md#damage)

## Deployable Agent

| What | Formula |
| --- | --- |
| Where they are | [In base](compendium.md#in-base-agent), on [Standby](compendium.md#assignments) or [Training](#training), and not [in transit](compendium.md#transit) |
| What they carry | Any weapon but a Knife |
| How worn down they may be | [Health](#health) left of more than 0.1 × Health, and exhaustion below 100 |
| Never deployable | An [Agent](#agents) in transit, deployed, [recovering](#recovery), on [Contracting](#contracting), or on an [Investigation](#investigations) |

[What the Compendium says about it](compendium.md#deployable-agent)

## Endurance

| What | Formula |
| --- | --- |
| Energy capacity | = 10 × Endurance |
| What takes Energy | A Tile at a sprint takes 1, and √2 times as much diagonally, a throw 1.5, and a blow 3 |
| Energy recovery in each Time Unit | = 0.05 × Endurance × (1 − 0.01 × X), at least 0; none during a sprint |
| X, the [exhaustion](#exhaustion) that they feel | = exhaustion − 30, at least 0 |
| Exhaustion from Energy | = 0.04 × the Energy taken |
| Out of breath | Whoever has less than 1 left cannot sprint until they have 0.25 × Energy capacity again |

[What the Compendium says about it](compendium.md#endurance)

## Equipment and Storage

| What | Formula |
| --- | --- |
| Selling | = 0.5 × the price of all that is sold together, rounded down |
| Buying | At the full price, for much of it only once an interrogation has shown where to get it |
| Price of rounds | = rounds ÷ 10 × the price of the ammo, rounded up |
| No gear | An Agent with no other weapon has their Knife, and one with no other armor wears their Standard uniform |
| Explosives of an Agent | 4 at most, of all kinds together |
| What an Agent carries with ease | = 5 × [Strength](#strength), in kg |
| Load | = the weight of their weapon + 0.3 × their points of armor + that of their Explosives, in kg |
| Pace of whoever carries more | = their pace × (2 − Load ÷ what they carry with ease), at least 0.05 of it |
| Rounds an Agent takes along | = 6 × the rounds of a full magazine, at most their share; what they shoot is used up |
| Their share | = the rounds in Storage ÷ the deployed Agents who shoot the same ammo, rounded down |
| Out of rounds | Whoever has shot their last round can only strike hand to hand and use their Explosives |
| Explosives used up | The survivors take the same again from Storage, as far as it has them |
| Too few rounds | Storage warns you once it holds fewer than 2 magazines for each Agent who needs them |
| Spoils of war | Every weapon of the Enemies of a won Mission, each with 0 to 30 rounds, and the Explosives they had left |
| [Retreat](#retreat) | The gear of the Agents killed is lost |
| [Wiped](compendium.md#combat-outcome) | The gear of the whole team is lost |

[What the Compendium says about it](compendium.md#equipment-and-storage)

## Exhaustion

| What | Formula |
| --- | --- |
| Each [turn](compendium.md#turns) of [Contracting](#contracting) | +1 |
| Each turn of [Training](#training) | +1 |
| Each turn on an [Investigation](#investigations) | +1 |
| In a [Tactical combat](compendium.md#tactical-combat) | = 0.01 × Time Units + 0.04 × Energy taken; ten Time Units are a second |
| Energy taken | = 1 for each Tile at a sprint, and √2 times as much diagonally, + 1.5 for each throw + 3 for each blow |
| Each [Mission](#missions) survived | = 15 + 1 × 100 × Agents killed ÷ Agents deployed, rounded up, on top of what the Tactical combat cost |
| Lost each turn on Standby or Recovery | = 5 + 1 × purchases of the [Upgrade](#upgrades) Exhaustion recovery; exhaustion never falls below 0 |
| [In transit](compendium.md#transit) or deployed | No rest |
| Work capacity: the share of their work that an Agent does | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| [Morale damage](#willpower) in a fight | = 0.5 × (exhaustion − 30), at least 0 |
| [Energy recovery](#endurance) in a fight | Is 1 − 0.01 × (exhaustion − 30) times what it is for whoever is [rested](#rested-agent), at least 0 and at most 1 times |
| New work can start at most at | 30; deploying to a [Mission site](compendium.md#mission-sites) needs only that the Agent could still fight |
| Work ends at | 70 or more: after that turn's work the Agent is sent to Standby |
| [Unable to fight](#able-to-fight) at | 100 or more |

[What the Compendium says about it](compendium.md#exhaustion)

## Faction operations

| What | Formula |
| --- | --- |
| Level | Each operation has a level, which sets the reward for stopping it and the penalty for failing |
| Stopped: the Mission is won | The reward of the level, which the article of the Mission site states |
| Not stopped: the Mission site expires | The whole penalty of the level, which the article of the Mission site states |
| Not stopped: the Mission is lost | The part of the penalty that the Loss severity tells; an existential operation loses the Campaign all the same |
| Loss severity | = S ÷ A, where S is the sum of [Attribute level](#attributes) × [Health](#health) left ÷ Health over the Enemies still [able to fight](#able-to-fight), and A the sum of the Attribute levels of all the Enemies of the Mission site |
| Panic after a lost Mission | = the Panic of the penalty × Loss severity, rounded up to tenths of a percentage point |
| [Funding](#money-and-funding) after a lost Mission | = the funding of the penalty × Loss severity, the loss rounded up |
| Never twice in a row | A Faction does not repeat its previous operation when its level offers another |
| Several at once | A new operation can begin while the Mission site of an earlier one is still open |

[What the Compendium says about it](compendium.md#faction-operations)

## Growth

| What | Formula |
| --- | --- |
| Each Mission survived | = 400 Attribute points to each Attribute for the first Mission they survive, 360 for the second, 320 for the third, 280 for the fourth, 240 for the fifth, and 200 for every later one, whether the Mission is won or lost |
| Each [turn](compendium.md#turns) of Training | = 10 + 2 × purchases of the [Upgrade](#upgrades) Training gain, to each Attribute |
| Attribute points from a whole Attribute level to the next | = 100 × 1.5^n, where n is the level they start from, e.g. 0 for the first one |
| Attribute level | = n + the Attribute points gained since n ÷ the Attribute points from n to the next, rounded down to hundredths, where n is the last whole level reached |
| When it counts | From the next turn on |

[What the Compendium says about it](compendium.md#growth)

## Health

| What | Formula |
| --- | --- |
| Health | = 10 × Toughness |
| None left | An Agent is killed; an Enemy is dead |
| [Attribute levels](#attributes) that wounds take in a [Tactical combat](compendium.md#tactical-combat) | = 4 × (1 − Health left ÷ Health), off their [Shooting accuracy](#shooting-accuracy), [Throwing accuracy](#throwing-accuracy), and [Melee skill](#melee-skill) |
| Healing | Only on [Recovery](#recovery), where every Agent who comes back from a [Mission](#missions) with lost Health is sent |
| [Growth](#growth) of Toughness | Raises the Health an Agent has left as well, and heals nothing |

[What the Compendium says about it](compendium.md#health)

## Hiring and upkeep

| What | Formula |
| --- | --- |
| Hire cost | 50 [money](#money-and-funding) |
| Upkeep each turn | = 10 money × Agents, including those [in transit](compendium.md#transit), [deployed](#missions), or on [Recovery](#recovery) |
| Agent cap | = 20 + 20 × purchases of the [Upgrade](#upgrades) Agent cap |
| A hired Agent | Counts toward the cap and upkeep at once, and arrives on [Standby](compendium.md#assignments) next turn |
| Dismissing | Only an Agent on Standby who is not in transit; they never return |

[What the Compendium says about it](compendium.md#hiring-and-upkeep)

## Incapacitated Agent

| What | Formula |
| --- | --- |
| Too [wounded](#recovery) | [Health](#health) left of at most 0.1 × Health |
| Too worn down | [Exhaustion](#exhaustion) of 100 or more |
| Unconscious | Stun of at least the Health they have left; awake again once it is at most 0.5 × that Health |
| Alive | An Agent who has no Health left is killed, not incapacitated |

[What the Compendium says about it](compendium.md#incapacitated-agent)

## Investigations

| What | Formula |
| --- | --- |
| Progress each turn | = the sum of what every Agent of the team brings × team efficiency, rounded down to hundredths |
| What one Agent brings | = (1 + 0.5 × ([Average level](#attributes) − 4)) × [Work capacity](#exhaustion), rounded down to hundredths |
| Average level | = the sum of the twelve Attribute levels ÷ 12, rounded down to hundredths |
| Work capacity | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| Team efficiency | = n^0.8 ÷ n for n Agents at work: 1 for one Agent, and less for each Agent as the team grows |
| Target | = a whole number from the required progress of the Lead to 150% of it, rounded up; each is equally likely, and it is set at the start and hidden |
| Assessment | At 25% of the required progress you learn the required progress and the range of the target |
| Progress after removing Agents | = progress × what those who stay bring ÷ what the whole team brought, rounded down to hundredths |
| Removing every Agent | The Investigation is abandoned; a new one starts from zero |
| Completion | The effect of the Lead takes place, e.g. a Mission site appears, and the team goes to [Standby](compendium.md#assignments), [in transit](compendium.md#transit) |
| Exhaustion | +1 for each Agent each turn of work |
| Joining | Agents are in transit for a turn before they add progress |

[What the Compendium says about it](compendium.md#investigations)

## Melee skill

| What | Formula |
| --- | --- |
| Strike chance | = A² ÷ (A² + D²), rounded down to tenths of a percent; 100% against whoever does not face the attacker |
| A, for the attacker | = 1.2^M, with the M of the attacker |
| D, for the target | = 1.2^M, with the M of the target |
| M, their Melee skill with their wounds | = Melee skill − 4 × (1 − [Health](#health) left ÷ Health), at least 0 |
| [Damage](#damage) of a blow that hits | = a whole number from B × (1 − 0.5), rounded up, to B × (1 + 0.5), rounded down; each is equally likely |
| B, for the weapon | = 20 with a Knife, and 10 with any other |
| Stun of a blow that hits | = 42 |

[What the Compendium says about it](compendium.md#melee-skill)

## Missions

| What | Formula |
| --- | --- |
| Who can deploy | Agents on [Standby](compendium.md#assignments) or [Training](#training), however tired, unless too worn down to fight |
| Transport cap | = 8 + 8 × purchases of the [Upgrade](#upgrades) Transport cap: the Agents deployed at one time, over all Missions |
| Team limit | Each Mission site takes only as many Agents as its Combat map has room for |
| Play it yourself | You [lead](compendium.md#leads) your Agents, who fight on their own until you order something else; the result stands |
| Auto-resolve | Your Agents fight on their own, by the same rules, and you see the result at once |
| [Settle quickly](#settling-a-mission-quickly) | Nobody fights: the game draws at once, by the [odds](#odds-of-a-mission) of your team, whether the Mission is won and what it cost |
| Redo | Until you advance the next turn, you can fight a Mission that you have not played and lead your Agents in it; the last result counts, and what you did in the new turn is lost |
| Won | No Enemy is able to fight; the rewards of the Mission site apply |
| Lost | The team [retreats](#retreat), or no Agent is able to fight; no reward, and a [Faction operation](#faction-operations) that was not stopped applies a part of its penalty |
| Loss severity | = S ÷ A, where S is the sum of [Attribute level](#attributes) × [Health](#health) left ÷ Health over the Enemies still able to fight, and A the sum of the Attribute levels of all the Enemies of the Mission site |
| [Panic](#panic) after a lost Mission | = the Panic of the penalty × Loss severity, rounded up to tenths of a percentage point |
| [Funding](#money-and-funding) after a lost Mission | = the funding of the penalty × Loss severity, the loss rounded up |
| What survivors learn | +400 [Attribute points](#growth) to each Attribute for the first Mission they survive, a little less for each of the next ones, and +200 from the sixth on |
| Exhaustion of survivors | = 15 + 1 × 100 × Agents killed ÷ Agents deployed, rounded up, on top of what the fight itself cost |
| Afterwards | Survivors who have lost Health go to [Recovery](#recovery), the others to Standby; all are [in transit](compendium.md#transit) for a turn |

[What the Compendium says about it](compendium.md#missions)

## Money and funding

| What | Formula |
| --- | --- |
| Money after a turn | = money + income − upkeep + the money of the Missions won |
| Income | = funding + Contracting income |
| Contracting income | = the sum of the income of every Agent on Contracting, rounded down |
| Upkeep | = 10 × Agents, paid in full after income, even when it takes money below zero |
| Hiring and Upgrades | Need the whole price in hand |
| Funding after a turn | = funding + every change to it in the turn, at least 0; it counts from the next turn's income |
| Money below zero when a turn ends | [Defeat](compendium.md#winning-and-losing); exactly 0 is safe |

[What the Compendium says about it](compendium.md#money-and-funding)

## Odds of a Mission

| What | Formula |
| --- | --- |
| The 85% are about the battle | Even if the adviser knew the chance perfectly, you could still lose. That is the risk of the [Mission](#missions) itself |
| The 5 points are about the adviser | They say how well the adviser knows that chance. A better adviser gets closer to it, but the battle does not get any safer |
| Why the adviser is unsure | They have never seen this team fight, but they know thousands of other fights from war games. And they look only at levels, [Health](#health), [armor](#damage), weapons, [Explosives](#equipment-and-storage), and [exhaustion](#exhaustion) |
| What to do with it | Decide by the "Good, about 85%", and use the 5 points as a warning of how bad it could be: if you would still go at 80%, then go |
| Odds to win | = 1 ÷ (1 + (N ÷ S)^d), where the article of the Mission site states N, the Odds strength that wins there every second time, and d; the higher d is, the less luck decides there |
| S, the Odds strength of your team | = the sum of the Odds strengths of its [Agents](#agents) [able to fight](#able-to-fight) |
| Odds strength of an Agent | = L × H × T × W + E |
| L, for their [Attributes](#attributes) | = 2.8^log₂(Average level ÷ 5), so twice the level counts 2.8 times |
| H, for their Health and armor | = 1.59^log₂((Health left + armor left) ÷ 50), so twice as much counts 1.59 times |
| T, for their exhaustion | = 0.976^((exhaustion − 30) ÷ 10), at most 1 |
| W, for their weapon | = the number that its article states, e.g. 1 for a Rifle; whoever has no rounds for it counts as if they had only a Knife |
| E, for their Explosives | = the numbers that the article of each kind states, one for the first of the kind and one for each further, all added up; so a grenade helps a weak Agent as much as a strong one |

[What the Compendium says about it](compendium.md#odds-of-a-mission)

## Panic

| What | Formula |
| --- | --- |
| At the start | 0% |
| [Defeat](compendium.md#winning-and-losing) at | 100% or more |
| Raised by | A lost Mission against a Faction operation, or its [Mission site](compendium.md#mission-sites) expiring |
| Lowered by | Winning a Mission whose reward lowers Panic |
| Panic after a [turn](compendium.md#turns) | = Panic + all that raised it in the turn − all that lowered it, in hundredths of a percentage point, at least 0% and at most 100% |

[What the Compendium says about it](compendium.md#panic)

## Perception

| What | Formula |
| --- | --- |
| Sight range | = 25 + 1 × Perception, in Tiles, rounded down |
| Noticing distance | = M + 2 × (Perception − Stealth of the opponent), in Tiles, at least 3 |
| M, for how the opponent moves | = 16 for whoever creeps or stands still, 20 for whoever walks, and 25 for whoever sprints |
| Detection chance: to notice an opponent within the Noticing distance | = (1 − S × N) × (1 − H × C); none beyond that distance |
| S, for an opponent to the side | = (angle − 45°) ÷ 15°, at least 0 and at most 1, where angle is how far to the side of where they look the opponent is |
| N, for how much the side counts | = (distance − 3) ÷ (13 − 3), at least 0 and at most 1 |
| H, for cover | = the share of the body of the opponent that is hidden |
| C, for how much cover counts | = (distance − 3) ÷ (Hiding distance − 3), at least 0 and at most 1 |
| Hiding distance | = 3 + 2 × Perception, in Tiles |
| How far off they hear somebody | = Noise + 0.5 × (Perception − Stealth of whoever is heard), in Tiles; a shot is heard 40 Tiles off by anybody |

[What the Compendium says about it](compendium.md#perception)

## Recovery

| What | Formula |
| --- | --- |
| Health regained each [turn](compendium.md#turns) | = R% × Health, rounded up to hundredths |
| R | = 2 + 1 × purchases of the [Upgrade](#upgrades) Health recovery |
| Turns until healed | = Health lost ÷ Health regained each turn, rounded up |
| Exhaustion lost each turn | = 5 + 1 × purchases of the Upgrade Exhaustion recovery, as on [Standby](compendium.md#assignments) |
| First healing | A survivor arrives the turn after the [Tactical combat](compendium.md#tactical-combat) and starts to heal the turn after that |
| Once healed | The Agent returns to Standby at once, without [transit](compendium.md#transit) |
| While on Recovery | No orders, no [income](#money-and-funding), no [Training](#training), no dismissal; [upkeep](#hiring-and-upkeep) is still paid |

[What the Compendium says about it](compendium.md#recovery)

## Reflexes

| What | Formula |
| --- | --- |
| Reaction time | = 20 × L Ticks, rounded up, and 80 × L to an opponent who is not in front of them; ten Ticks are a Time Unit |
| Time of a [turn](compendium.md#turns) by 45° | = 10 × L Ticks, rounded up |
| Time to raise their weapon | = the time to raise it that its article states × L, rounded up, and 0.5 × that for a Hip shot |
| Time of an Aim | = n × (Aim half-time of their weapon × L, rounded up), with n as the article about [Shooting accuracy](#shooting-accuracy) states it |
| L, the Level factor | = 5 ÷ Reflexes from [Attribute level](#attributes) 5 on, and 1 + 0.2 × (5 − Reflexes) below it |

[What the Compendium says about it](compendium.md#reflexes)

## Rested Agent

| What | Formula |
| --- | --- |
| Exhaustion | 0 |
| Exhaustion lost each [turn](compendium.md#turns) on [Standby](compendium.md#assignments) or [Recovery](#recovery) | = 5 + 1 × purchases of the [Upgrade](#upgrades) Exhaustion recovery |
| Rested [Combat rating](#combat-rating) | The Combat rating the [Agent](#agents) would have if they were Rested and had lost no Health |

[What the Compendium says about it](compendium.md#rested-agent)

## Retreat

| What | Formula |
| --- | --- |
| The team retreats when both hold | Its Health left is below 0.4 × what it was at the start, and the share of their Health that the Enemies have lost is at most the share that the team has lost + 0.1 |
| Whose Health counts | That of everybody [able to fight](#able-to-fight), also of Enemies whom your team has not met; whoever is out of the fight counts as 0 |
| Getting away | Every Agent able to fight goes back to where the team came from; the [Tactical combat](compendium.md#tactical-combat) ends once all are there |
| Result | The Mission is lost |
| [Exhaustion](#exhaustion) | Survivors gain as much as after any other Mission |

[What the Compendium says about it](compendium.md#retreat)

## Settling a Mission quickly

| What | Formula |
| --- | --- |
| Which Missions | Those for which you choose it at the end of a [turn](compendium.md#turns), and all of them when Autopilot ends the turn and you have checked Settle quickly for it |
| Won | When a number drawn from 0 to 1 is below the odds of your team |
| Chance that a lost Mission is [Wiped](compendium.md#combat-outcome) | = 0.169 + (1 − 0.169) ÷ n², where n is the number of your Agents; otherwise your team has [retreated](#retreat) |
| Chance of a [Combatant](#combatant) to be dead, to be out of the fight, or to be hurt | = O ÷ (1 + O), where out of the fight means dead or [Incapacitated](#incapacitated-agent), and hurt means at least hurt; one number drawn for each Combatant decides about all three |
| O, the odds of it | = c ÷ (1 − c) × s^log₂(S ÷ N) × a^(1 ÷ √n) × t^log₂(B ÷ M) × (r ÷ (1 − r))^h |
| c, s, a, t, and h | The numbers stated below for each side and each way in which the Mission can end; c differs between dead, out of the fight, and hurt, and in some of the cases so does a |
| S ÷ N | The Odds strength of your team ÷ the one that wins there every second time, which the article of the [Mission site](compendium.md#mission-sites) states |
| B ÷ M | Their own [Health](#health) left + [armor](#damage) ÷ the geometric mean of the same over their side |
| r, for how harsh the fight was | A number from 0 to 1, drawn once for each side |
| Your Agents in a won Mission | c = 0.491 dead, 0.676 out of the fight, 0.741 hurt; s = 0.25; a = 0.00877, but 0.466 for hurt; t = 0.598; h = 0.343 |
| Your Agents who have retreated | c = 0.604 dead, 0.85 out of the fight, 0.906 hurt; s = 0.613; a = 0.0579, but 0.518 for hurt; t = 0.577; h = 0.2 |
| Your Agents when all of them are out of the fight | c = 0.69 dead; s = 0.702; a = 0.285; t = 0.328; h = 0.186 |
| The Enemies in a won Mission | All are out of the fight; c = 0.805 dead; s = 1.06; a = 0.97; t = 0.513; h = 0.22 |
| The Enemies when your team has retreated | c = 0.575 dead, 0.694 out of the fight, 0.799 hurt; s = 4.3; a = 0.0878, but 0.156 for hurt; t = 0.844; h = 0.431 |
| The Enemies when your team is Wiped | c = 0.5 dead, 0.628 out of the fight, 0.787 hurt; s = 3.21; a = 0.308, but 0.295 for hurt; t = 0.831; h = 0.391 |
| Who is left | On a side that is not beaten at least one Combatant stays [able to fight](#able-to-fight), i.e. whoever had the most luck |
| Health left of whoever is hurt | = I + (Health before − I) × u^(1 ÷ 0.522 − 1), where I is the most Health with which they would be Incapacitated, and u a number from 0 to 1, drawn for each |
| Health left of whoever is Incapacitated | = I × u, at least 1 |
| Who has harmed whom | For each Combatant who has lost Health one of the other side is drawn, all of them equally likely |
| [Exhaustion](#exhaustion) from the fight | = E × 0.68^log₂(S ÷ N) × (q ÷ (1 − q))^0.184, where the article of the Mission site states E, and q is a number from 0 to 1, drawn once for everybody; × 0.731 when the Mission is lost, and × 0.486 for whoever is Incapacitated |
| [Rounds](#equipment-and-storage) that an Agent uses | = −R × ln(u) × 9.87^(1 ÷ √n), at most what they carry, where the article of their weapon states R; × 0.755 when the Mission is lost |
| Chance of each Explosive to be used | = 1 − e^(−2.47 × √n ÷ X) for your Agents, who carry X of them together, and 0.436 for the Enemies; e is 2.718 |

[What the Compendium says about it](compendium.md#settling-a-mission-quickly)

## Shooting accuracy

| What | Formula |
| --- | --- |
| Firing cone | = S × U × F × V × K × L |
| S, the Spread of their weapon after an Aim | = B + (B₀ − B) × 0.5^(n × k ÷ (1 + c ÷ t)), where B₀ is the Spread of the weapon before an Aim, or what an earlier Aim at the same target left of it, and B its best Spread; the article of the weapon states both |
| n, the length of the Aim | = 0 for a Hip shot, 1 for a Snap shot, 1 for a Burst, 1 for a Full auto, 3 for an Aimed shot, and 6 for a Scoped shot |
| k, for how they hold themselves | = 1.5 for whoever kneels, and 1 for whoever stands |
| c ÷ t, for a target who moves | = how many degrees the target crosses their view by in a Time Unit ÷ the tracking of the weapon; 0 for a target who stands still |
| Each further shot of a Burst or a Full auto | Adds the kick of the weapon to S, and 0.7 × that for whoever kneels, at most up to the Spread before an Aim |
| U, the Unsteadiness that a step leaves | = 1 + (u − 1) × 0.5^(Ticks since the step ÷ 30), where u is 1 after creeping, 1.5 after walking, and 2 after a sprint |
| F, their Spread factor | = 1 + 0.5 × P |
| P, how hard fire presses on them | = their [Composure damage](#composure) ÷ their Ducking threshold, at most 1 |
| V, for a shot from the side or from behind | = 0.85 where the target does not face the shooter, and 1 otherwise |
| K, for a target whom nobody of their side sees | = 1.5, and 1 for any other |
| L, the Level factor | = 5 ÷ A from [Attribute level](#attributes) 5 on, and 1 + 0.2 × (5 − A) below it |
| A, their Shooting accuracy with their wounds | = Shooting accuracy − 4 × (1 − [Health](#health) left ÷ Health), at least 0 |

[What the Compendium says about it](compendium.md#shooting-accuracy)

## Speed

| What                             | Formula                                                                     |
| -------------------------------- | --------------------------------------------------------------------------- |
| Pace                             | = Standard pace × G × W ÷ (1 + 0.25 × P), in Tiles for each Time Unit       |
| Standard pace                    | = 0.2 + 0.02 × Speed                                                        |
| G, for how they go               | = 0.67 for whoever creeps, 1 for whoever walks, and 1.5 for whoever sprints |
| W, for what they carry           | = 2 − Load ÷ [Carrying capacity](#strength), at least 0.05 and at most 1    |
| P, how hard fire presses on them | = their [Composure damage](#composure) ÷ their Ducking threshold, at most 1 |

[What the Compendium says about it](compendium.md#speed)

## Stealth

| What | Formula |
| --- | --- |
| Noticing distance | = M + 2 × (Perception of the opponent − Stealth), in Tiles, at least 3 |
| M, for how they move | = 16 for whoever creeps or stands still, 20 for whoever walks, and 25 for whoever sprints |
| How far off they are heard | = Noise + 0.5 × (Perception of the opponent − Stealth), in Tiles |
| Noise | = 1 for a cautious step, 5 for a step, 8 for one at a sprint, 8 for opening a door, and 6 for a blow |
| A shot | Is heard 40 Tiles off, whoever fires it |

[What the Compendium says about it](compendium.md#stealth)

## Strength

| What | Formula |
| --- | --- |
| Carrying capacity | = 5 × Strength, in kg |
| Load | = the weight of their weapon + 0.3 × their points of armor + that of their [Explosives](#equipment-and-storage), in kg |
| What is left of their pace | = 2 − Load ÷ Carrying capacity, at least 0.05 and at most 1 |
| Throw range | = 10 + 1 × Strength, in Tiles |
| How far they throw an Explosive | = its range, which its article states, × Throw range ÷ (10 + 1 × 5), in Tiles, rounded down |

[What the Compendium says about it](compendium.md#strength)

## Throwing accuracy

| What | Formula |
| --- | --- |
| Throw scatter | = 0.1 × distance × L at most, in Tiles; every point within it is equally likely |
| L, the Level factor | = 5 ÷ A from [Attribute level](#attributes) 5 on, and 1 + 0.2 × (5 − A) below it |
| A, their Throwing accuracy with their wounds | = Throwing accuracy − 4 × (1 − [Health](#health) left ÷ Health), at least 0 |

[What the Compendium says about it](compendium.md#throwing-accuracy)

## Toughness

| What              | Formula                        |
| ----------------- | ------------------------------ |
| [Health](#health) | = 10 × Toughness               |
| Out of the fight  | With at most 0.1 × Health left |

[What the Compendium says about it](compendium.md#toughness)

## Training

| What | Formula |
| --- | --- |
| [Attribute points](#growth) gained each turn | = 10 + 2 × purchases of the [Upgrade](#upgrades) Training gain, to each Attribute |
| Chance to gain them | = Work capacity |
| Work capacity | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| Exhaustion | +1 each turn |
| Training cap | = 10 + 10 × purchases of the Upgrade Training cap |
| Moving between [Standby](compendium.md#assignments) and Training | At once, without [transit](compendium.md#transit) |

[What the Compendium says about it](compendium.md#training)

## Upgrades

| What                                     | Formula                                                        |
| ---------------------------------------- | -------------------------------------------------------------- |
| Price                                    | Fixed for each Upgrade; it never rises                         |
| What an Upgrade adds in all              | = what one purchase adds × purchases                           |
| Caps                                     | Raised at once                                                 |
| [Training](#training), rest, and healing | Faster from the next [turn](compendium.md#turns)               |
| Who benefits                             | Every Agent, including those [hired](#hiring-and-upkeep) later |

[What the Compendium says about it](compendium.md#upgrades)

## Willpower

| What | Formula |
| --- | --- |
| Nerve threshold | = 10 × Willpower |
| Chance to lose their nerve | = (M − Nerve threshold) ÷ Nerve threshold, each time that what happens adds to M and leaves it above the Nerve threshold |
| M, their Morale damage | = what they have seen and suffered + 0.5 × ([exhaustion](#exhaustion) − 30), at most 2 × Nerve threshold; exhaustion up to 30 adds nothing |
| Somebody of their side falls | = 160 ÷ the [Combatants](#combatant) their side started with, at most 20 |
| A wound | = 40 × [Health](#health) removed ÷ Health |
| The first sight of an Enemy with Terror | = the Terror of the Enemy, which their article states |
| An opponent falls | = 80 ÷ the Combatants the other side started with, at most 10, taken off again |
| Whoever loses their nerve | Freezes, flees, or shoots wildly for 1500 Ticks, i.e. a tenth as many Time Units, with the [odds](#odds-of-a-mission) 2 : 2 : 1 |
| Afterwards | M is at most 0.8 × Nerve threshold |

[What the Compendium says about it](compendium.md#willpower)
