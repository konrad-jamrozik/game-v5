# Compendium Preview

> **Generated — do not edit.** Run `npm run docs:generate` after changing a file under `content/`.

Every Compendium article of the game data, as the game shows it when every article is Player-visible: each Placeholder is replaced by the value of the GDR property it names, and the first mention of an Article term of another article is an Article link to that article. Each article is edited in its source file. A Subject article is followed here by the properties of its subject as authored; the Data sheet that the game shows in their place is specified in Compendium View.

[Back to the derived specification catalog](README.md)

## Guide articles

### A turn at the Agency

Source: `content/compendium/compendium_articles/guide_agency.yaml`

You run a covert Agency that hunts the [Factions](#factions) threatening the world. Each [turn](#turns) you [hire](#hiring-and-upkeep) and assign [Agents](#agents), follow [Leads](#leads), [deploy](#missions) teams to [Mission sites](#mission-sites), and buy [Upgrades](#upgrades), then advance the turn to see what your orders achieved. [Funding](#money-and-funding) and [Contracting](#contracting) pay for it all, and every Agent you keep costs upkeep.

See also: [Turns](#turns) · [Money and funding](#money-and-funding) · [Winning and losing](#winning-and-losing)

### Buying Upgrades

Source: `content/compendium/compendium_articles/guide_upgrades.yaml`

[Upgrades](#upgrades) are permanent improvements bought with [money](#money-and-funding). Each purchase raises one cap of the Agency or how fast every [Agent](#agents) trains, rests, or heals. An Upgrade can be bought again and again at the same price.

See also: [Upgrades](#upgrades) · [Money and funding](#money-and-funding)

### Fighting Missions

Source: `content/compendium/compendium_articles/guide_missions.yaml`

A [Mission site](#mission-sites) is a place where Enemies wait, and it expires after a few [turns](#turns). [Deploy](#missions) a team to it, and advance the turn. You then [lead](#leads) your [Agents](#agents) through the [Tactical combat](#tactical-combat), auto-resolve the Mission, or settle it quickly. A won Mission brings its rewards; a lost or ignored one can raise [Panic](#panic). Before you deploy, look at the [odds](#odds-of-a-mission) of the team you choose, and at how [tired](#exhaustion) it is. Agents who survive a Mission get better at everything, win or lose.

See also: [Mission sites](#mission-sites) · [Missions](#missions) · [Odds of a Mission](#odds-of-a-mission) · [Tactical combat](#tactical-combat) · [Retreat](#retreat)

### Following Leads

Source: `content/compendium/compendium_articles/guide_investigations.yaml`

Send [Agents](#agents) after a [Lead](#leads) and they form an [Investigation](#investigations), which gains progress each [turn](#turns). Partway through you learn roughly how much progress it needs. A completed Investigation may reveal a [Mission site](#mission-sites) or open the way to further Leads. Taking Agents away loses progress, and taking them all away abandons the Investigation.

See also: [Leads](#leads) · [Investigations](#investigations)

### Keeping Panic down

Source: `content/compendium/compendium_articles/guide_panic.yaml`

[Panic](#panic) measures how frightened the world is. [Faction operations](#faction-operations) left unanswered raise it, and some won [Missions](#missions) bring it down. If Panic reaches its limit, the Campaign is lost, so answer the operations you can win. Terminate every [Faction](#factions) and complete Peace on Earth to win.

See also: [Panic](#panic) · [Faction operations](#faction-operations) · [Winning and losing](#winning-and-losing)

### Putting Agents to work

Source: `content/compendium/compendium_articles/guide_agents.yaml`

Every [Agent](#agents) has one [Assignment](#assignments) at a time. On Standby they rest and wait for orders, [Contracting](#contracting) earns [money](#money-and-funding), [Training](#training) raises their [Attributes](#attributes), an [Investigation](#investigations) follows a [Lead](#leads), and a [Mission](#missions) fights at a [Mission site](#mission-sites). [Wounded](#recovery) Agents go to Recovery until they have healed. Sending an Agent away from base or calling them back costs a [turn](#turns) [in transit](#transit), so change Assignments with care, and let Agents rest before their [exhaustion](#exhaustion) builds up.

See also: [Assignments](#assignments) · [Transit](#transit) · [Exhaustion](#exhaustion)

## Mechanics articles

### Able to fight

Source: `content/compendium/compendium_articles/mechanics_able_to_fight.yaml`

A [Combatant](#combatant) able to fight is alive and not [Incapacitated](#incapacitated-agent). A side that has no Combatant able to fight has lost the [Tactical combat](#tactical-combat). An Incapacitated Combatant is alive, so an Incapacitated Agent comes home.

| Formulas |  |
| --- | --- |
| Able to fight | [Health](#health) above 0, and none of the three conditions below |
| Too [wounded](#recovery) | Health left of at most 0.1 × Health |
| Too worn down | [Exhaustion](#exhaustion) of 100 or more |
| Unconscious | Stun of at least the Health they have left |
| Stun | = the Stun of every blow and [Explosive](#equipment-and-storage) that hit them, added up, − 0.17 in each Time Unit |
| Awake again | Once their Stun is at most 0.5 × the Health they have left |
| Checked | At every moment of the Tactical combat |
| In the [Combat rating](#combat-rating) | Only Combatants able to fight add to the Combat rating of their side |

See also: [Combatant](#combatant) · [Incapacitated Agent](#incapacitated-agent) · [Combat outcome](#combat-outcome) · [Exhaustion](#exhaustion)

### Agents

Source: `content/compendium/compendium_articles/mechanics_agents.yaml`

Agents are the people of your Agency. Each one has twelve [Attributes](#attributes), [Health](#health), and [exhaustion](#exhaustion), carries a weapon, and has one [Assignment](#assignments) at a time. You start with a small team and [hire](#hiring-and-upkeep) more as your [money](#money-and-funding) allows.

| Formulas |  |
| --- | --- |
| Starting team | 8 Agents, ready for orders on the first [turn](#turns), each armed with a Combat pistol |
| A new Agent | An Attribute level of 4 in each Attribute on average, and each Attribute at most 1 higher or lower, always by whole levels; no exhaustion |
| How good a new Agent is | Every Attribute begins at 4 − 1. Three numbers from 0 to 8 × 1 are drawn, and their sum is how many levels are added in all, so most new Agents end near the average. Chance decides which Attribute each of these levels goes to, at most 2 × 1 to one Attribute |
| A hired Agent | Starts on Standby, armed with only a Knife, and arrives next turn; you see how good they are once you have hired them; equip them before you [deploy](#missions) them |
| Killed or dismissed | The Agent is gone for good, and all they have learned with them |

See also: [Attributes](#attributes) · [Growth](#growth) · [Health](#health) · [Exhaustion](#exhaustion) · [Assignments](#assignments) · [Hiring and upkeep](#hiring-and-upkeep) · [Deployable Agent](#deployable-agent) · [Fit to start work](#fit-to-start-work) · [In base Agent](#in-base-agent) · [Away Agent](#away-agent) · [Rested Agent](#rested-agent) · [Recovering Agent](#recovering-agent) · [Incapacitated Agent](#incapacitated-agent) · [Field agent](#field-agent)

### Assignments

Source: `content/compendium/compendium_articles/mechanics_assignments.yaml`

Every [Agent](#agents) has exactly one Assignment: Standby, [Contracting](#contracting), [Training](#training), an [Investigation](#investigations), a [Mission](#missions), or [Recovery](#recovery). Standby and Training happen at your base; Contracting and Investigations happen away from it. Moving an Agent away from base or back costs a [turn](#turns) [in transit](#transit), so plan changes ahead.

| Formulas |  |
| --- | --- |
| Standby | The Agent rests and waits for orders |
| From Standby or Training | Switch to the other at once, go to Contracting or an Investigation, or deploy to a [Mission site](#mission-sites) |
| From Contracting or an Investigation | Can only be recalled to Standby |
| In transit, deployed, or on Recovery | Cannot be given orders |
| Starting Contracting, Training, or an Investigation | Needs full [health](#health) and [exhaustion](#exhaustion) of at most 30 |
| Dismissing | Only an Agent on Standby who is not in transit |

See also: [Contracting](#contracting) · [Training](#training) · [Investigations](#investigations) · [Missions](#missions) · [Recovery](#recovery) · [Transit](#transit)

### Attributes

Source: `content/compendium/compendium_articles/mechanics_attributes.yaml`

Twelve Attributes say what an [Agent](#agents) or an Enemy is good at. Each has an Attribute level: a number from 0 up, and a word for it, e.g. 5.2, which is Average. Most of them count in a [Tactical combat](#tactical-combat) alone. How well an Agent works goes by their Average level, i.e. by how good they are on the whole.

| Formulas |  |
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

See also: [Growth](#growth) · [Health](#health) · [Exhaustion](#exhaustion) · [Tactical combat](#tactical-combat)

### Away Agent

Source: `content/compendium/compendium_articles/mechanics_away_agent.yaml`

An Away Agent is not at your Agency's base, whatever their [health](#health) and [exhaustion](#exhaustion). Every serving [Agent](#agents) is either an Away Agent or an [In base Agent](#in-base-agent).

| Formulas |  |
| --- | --- |
| Away | [In transit](#transit) to any [Assignment](#assignments), [deployed](#missions) to a [Mission site](#mission-sites), or arrived on [Contracting](#contracting) or an [Investigation](#investigations) |
| From away | An Agent on Contracting or an Investigation can only be recalled to Standby, which takes a [turn](#turns) in transit |

See also: [In base Agent](#in-base-agent) · [Assignments](#assignments) · [Transit](#transit)

### Combat outcome

Source: `content/compendium/compendium_articles/mechanics_combat_outcome.yaml`

Every [Tactical combat](#tactical-combat) ends with one Combat outcome, which decides whether its [Mission](#missions) is won. It ends the moment one side has no [Combatant](#combatant) [able to fight](#able-to-fight), and your team may also [retreat](#retreat).

| Formulas |  |
| --- | --- |
| Won | No Enemy is able to fight: the Mission is won |
| Wiped | No [Agent](#agents) of your team is able to fight: the Mission is lost |
| Retreated | Your team went back to where it came from: the Mission is lost, but the survivors come home |
| Both sides out at once | Won, because it is checked first |
| Neither side finds the other | Retreated, once 60000 Ticks have passed, ten of which are a Time Unit |

See also: [Retreat](#retreat) · [Able to fight](#able-to-fight) · [Missions](#missions) · [Tactical combat report](#tactical-combat-report)

### Combat rating

Source: `content/compendium/compendium_articles/mechanics_combat_rating.yaml`

A Combat rating tells how strong somebody is in general, so that you can compare [Agents](#agents), what they carry, and whole teams. It promises no win: how likely your team is to win at a [Mission site](#mission-sites), the [odds](#odds-of-a-mission) tell.

| Formulas |  |
| --- | --- |
| Combat rating of a [Combatant](#combatant) | = W × A × E × H × T, rounded to the nearest whole number |
| W, for their weapon | = the Combat rating of the weapon, which its article states, e.g. 20 for a Knife, 105 for a Combat pistol, and 100 for a Rifle |
| A, for their [Attributes](#attributes) | = 1.01^([Toughness](#toughness) − 5) × 1.01^([Strength](#strength) − 5) × 1.01^([Speed](#speed) − 5) × 1.01^([Endurance](#endurance) − 5) × 1.11^([Shooting accuracy](#shooting-accuracy) − 5) × 1.01^([Throwing accuracy](#throwing-accuracy) − 5) × 1.01^([Melee skill](#melee-skill) − 5) × 1.02^([Stealth](#stealth) − 5) × 1.03^([Perception](#perception) − 5) × 1.07^([Composure](#composure) − 5) × 1.01^([Willpower](#willpower) − 5) × 1.04^([Reflexes](#reflexes) − 5) |
| E, for their [Explosives](#equipment-and-storage) | = the Combat rating of each Explosive they carry ÷ 100, all multiplied with each other, e.g. 130 ÷ 100 × 130 ÷ 100 for two of the kind Frag grenade; 1 for whoever carries none |
| H, for their [Health](#health) and [armor](#damage) | = √((Health left + armor left) ÷ 50) |
| T, for their [exhaustion](#exhaustion) | = 1 − (exhaustion − 70) ÷ 30, at least 0 and at most 1 |
| Combat rating of a side | = the sum of the Combat ratings of its Combatants [able to fight](#able-to-fight) |

See also: [Odds of a Mission](#odds-of-a-mission) · [Tactical combat](#tactical-combat) · [Retreat](#retreat) · [Damage](#damage) · [Attributes](#attributes) · [Missions](#missions)

### Combatant

Source: `content/compendium/compendium_articles/mechanics_combatant.yaml`

A Combatant is anyone who takes part in a [Tactical combat](#tactical-combat): each [Agent](#agents) of your [deployed](#missions) team and each Enemy at the [Mission site](#mission-sites). Agents and Enemies fight by the same rules, and only Agents can recover afterwards.

| Formulas |  |
| --- | --- |
| What they fight with | Their twelve [Attributes](#attributes), their weapon, the [armor](#damage) they wear, and the [Explosives](#equipment-and-storage) they carry |
| Wounds | Take 4 × (1 − [Health](#health) left ÷ Health) Attribute levels off their [Shooting accuracy](#shooting-accuracy), [Throwing accuracy](#throwing-accuracy), and [Melee skill](#melee-skill) |
| Armor | Starts each Tactical combat whole and absorbs the damage of hits before their Health does |
| Leaving the Tactical combat | Killed when their Health reaches 0, or [Incapacitated](#incapacitated-agent) while still alive |
| An Enemy | Belongs to their Mission site, and never recovers |

See also: [Able to fight](#able-to-fight) · [Tactical combat](#tactical-combat) · [Damage](#damage) · [Attributes](#attributes) · [Health](#health)

### Composure

Source: `content/compendium/compendium_articles/attribute_composure.yaml`

How much fire somebody bears before they keep their head down. Fire that comes close does Composure damage, which spoils their shots and slows their steps until it fades.

| Formulas |  |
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

See also: [Tactical combat](#tactical-combat) · [Willpower](#willpower)

### Contracting

Source: `content/compendium/compendium_articles/mechanics_contracting.yaml`

Contracting sends an [Agent](#agents) out to work for [money](#money-and-funding). It is your steady income beside funding, and it pays more for a better Agent and less for a [tired](#exhaustion) one. An Agent on Contracting is away from base, so getting them back for a [Mission](#missions) takes a [turn](#turns). Only as many Agents can contract at once as the Contracting cap allows.

| Formulas |  |
| --- | --- |
| Income of one Agent each turn | = (30 + 10 × ([Average level](#attributes) − 4)) × Work capacity |
| Average level | = the sum of the twelve Attribute levels ÷ 12, rounded down to hundredths |
| Work capacity | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| Contracting income | = the sum of the income of every Agent on Contracting, rounded down |
| Exhaustion | +1 each turn, after the income is paid |
| Contracting cap | = 4 + what won Initiative [Mission sites](#mission-sites) add; 0 until a [Lead](#leads) unlocks Contracting |
| Raising the Contracting cap | At each [operation](#faction-operations) level of Initiative Mission sites: +4 the first time you win one there, then +2 and +1 the first time you win one there against a second and a third [Faction](#factions); a second win against the same Faction adds nothing |
| Getting there and back | One turn [in transit](#transit) each way, with no income |

See also: [Money and funding](#money-and-funding) · [Exhaustion](#exhaustion) · [Transit](#transit) · [Contracting opportunities](#contracting-opportunities)

### Damage

Source: `content/compendium/compendium_articles/mechanics_damage.yaml`

A shot that hits deals damage to whoever it hits. How much depends on the weapon of the attacker, with some luck either way. The armor of the target absorbs the damage first, and only what armor does not absorb removes [Health](#health).

| Formulas |  |
| --- | --- |
| Damage of a hit | = a whole number from B × (1 − 0.5), rounded up, to B × (1 + 0.5), rounded down; each is equally likely |
| B, for a shot | = the weapon damage |
| B, for a blow, hand to hand | = 20 with a Knife, and 10 with any other weapon; a blow also stuns |
| Armor | That of the armor a [Combatant](#combatant) wears |
| Damage of an [Explosive](#equipment-and-storage) | = D × (1 − distance ÷ R) × the share of their body that it reaches, rounded down, where D is its damage and R its radius; it harms friends as well |
| Stun of an Explosive | = the same with its Stun in place of its damage |
| Armor removed | = damage, at most the armor left |
| Health removed | = damage − armor removed, at most the Health left |
| Lost armor | Costs no Health, and is whole again at the start of the next [Tactical combat](#tactical-combat) |
| A miss | No damage, but it keeps heads down where it passes close |

See also: [Tactical combat](#tactical-combat) · [Health](#health) · [Equipment and Storage](#equipment-and-storage) · [Knife](#knife) · [Combat pistol](#combat-pistol) · [Standard uniform](#standard-uniform) · [Basic pistol](#basic-pistol) · [Rifle](#rifle) · [Augmented rifle](#augmented-rifle) · [Machine gun](#machine-gun) · [Laser pistol](#laser-pistol) · [Laser rifle](#laser-rifle)

### Deployable Agent

Source: `content/compendium/compendium_articles/mechanics_deployable_agent.yaml`

A Deployable Agent is one you can send to a [Mission site](#mission-sites) right now. The [Missions](#missions) View lists only Deployable Agents, however [tired](#exhaustion) they are.

| Formulas |  |
| --- | --- |
| Where they are | [In base](#in-base-agent), on [Standby](#assignments) or [Training](#training), and not [in transit](#transit) |
| What they carry | Any weapon but a Knife |
| How worn down they may be | [Health](#health) left of more than 0.1 × Health, and exhaustion below 100 |
| Never deployable | An [Agent](#agents) in transit, deployed, [recovering](#recovery), on [Contracting](#contracting), or on an [Investigation](#investigations) |

See also: [In base Agent](#in-base-agent) · [Incapacitated Agent](#incapacitated-agent) · [Missions](#missions)

### Endurance

Source: `content/compendium/compendium_articles/attribute_endurance.yaml`

How long somebody can sprint, and how soon they have their breath back. Sprinting, throwing, and striking take Energy, and it comes back while they do anything else.

| Formulas |  |
| --- | --- |
| Energy capacity | = 10 × Endurance |
| What takes Energy | A Tile at a sprint takes 1, and √2 times as much diagonally, a throw 1.5, and a blow 3 |
| Energy recovery in each Time Unit | = 0.05 × Endurance × (1 − 0.01 × X), at least 0; none during a sprint |
| X, the [exhaustion](#exhaustion) that they feel | = exhaustion − 30, at least 0 |
| Exhaustion from Energy | = 0.04 × the Energy taken |
| Out of breath | Whoever has less than 1 left cannot sprint until they have 0.25 × Energy capacity again |

See also: [Exhaustion](#exhaustion) · [Speed](#speed)

### Equipment and Storage

Source: `content/compendium/compendium_articles/mechanics_equipment.yaml`

The Agency keeps its weapons, [armor](#damage), Explosives, and rounds in Storage. Each [Agent](#agents) has one weapon and one armor from it and a few Explosives, and you can swap them at any time. Better armor weighs more, and so do the bigger weapons, so give them to those who are strong enough. A won [Mission](#missions) brings back what the Enemies fought with; a lost one can cost your Agents their gear.

| Formulas |  |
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
| [Wiped](#combat-outcome) | The gear of the whole team is lost |

See also: [Knife](#knife) · [Standard uniform](#standard-uniform) · [Combat pistol](#combat-pistol) · [Damage](#damage) · [Missions](#missions)

### Exhaustion

Source: `content/compendium/compendium_articles/mechanics_exhaustion.yaml`

Exhaustion measures how tired an [Agent](#agents) is. Work and fighting raise it, and only rest on [Standby](#assignments) or [Recovery](#recovery) lowers it. A tired Agent works and fights worse, one who is too tired cannot start new work, and one who works on regardless is sent back to rest.

| Formulas |  |
| --- | --- |
| Each [turn](#turns) of [Contracting](#contracting) | +1 |
| Each turn of [Training](#training) | +1 |
| Each turn on an [Investigation](#investigations) | +1 |
| In a [Tactical combat](#tactical-combat) | = 0.01 × Time Units + 0.04 × Energy taken; ten Time Units are a second |
| Energy taken | = 1 for each Tile at a sprint, and √2 times as much diagonally, + 1.5 for each throw + 3 for each blow |
| Each [Mission](#missions) survived | = 15 + 1 × 100 × Agents killed ÷ Agents deployed, rounded up, on top of what the Tactical combat cost |
| Lost each turn on Standby or Recovery | = 5 + 1 × purchases of the [Upgrade](#upgrades) Exhaustion recovery; exhaustion never falls below 0 |
| [In transit](#transit) or deployed | No rest |
| Work capacity: the share of their work that an Agent does | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| [Morale damage](#willpower) in a fight | = 0.5 × (exhaustion − 30), at least 0 |
| [Energy recovery](#endurance) in a fight | Is 1 − 0.01 × (exhaustion − 30) times what it is for whoever is [rested](#rested-agent), at least 0 and at most 1 times |
| New work can start at most at | 30; deploying to a [Mission site](#mission-sites) needs only that the Agent could still fight |
| Work ends at | 70 or more: after that turn's work the Agent is sent to Standby |
| [Unable to fight](#able-to-fight) at | 100 or more |

See also: [Recovery](#recovery) · [Assignments](#assignments) · [Exhaustion recovery](#exhaustion-recovery)

### Faction operations

Source: `content/compendium/compendium_articles/mechanics_faction_operations.yaml`

From time to time a [Faction](#factions) carries out an operation. Each operation opens a [Mission site](#mission-sites) where you can stop it, for a few [turns](#turns) only. Stop it and you are rewarded; lose the [Mission](#missions) or let the Mission site expire and [Panic](#panic) rises.

| Formulas |  |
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

See also: [Factions](#factions) · [Mission sites](#mission-sites) · [Panic](#panic)

### Factions

Source: `content/compendium/compendium_articles/mechanics_factions.yaml`

Factions are the hostile groups you are fighting. Each acts on its own, grows more active the longer it survives, and carries out [operations](#faction-operations) that raise [Panic](#panic) if you do not stop them. Terminate every Faction to open the way to winning the Campaign.

| Formulas |  |
| --- | --- |
| Activity level | Sets how often a Faction carries out operations and how severe they are; it rises over time and never falls |
| Dormant | A Faction at a level without operations carries out none until it grows more active |
| Timing | When a Faction will next grow more active or carry out an operation is hidden |
| Eliminating a Faction | Complete the Terminate [Lead](#leads) of the Faction, which follows the interrogation of its [Cult leader](#cult-leader) |
| Once eliminated | No more operations; its open [Mission sites](#mission-sites) are cancelled and its Leads are archived |
| Slowing a Faction | Nothing slows a Faction except eliminating it |

See also: [Faction operations](#faction-operations) · [Panic](#panic) · [Winning and losing](#winning-and-losing)

### Fit to start work

Source: `content/compendium/compendium_articles/mechanics_fit_to_start_work.yaml`

An [Agent](#agents) who is Fit to start work is [rested](#rested-agent) and healthy enough to begin [Contracting](#contracting), [Training](#training), or an [Investigation](#investigations). An Agent already at work keeps working until they are too [tired](#exhaustion), even once they are no longer fit to start.

| Formulas |  |
| --- | --- |
| Exhaustion | At most 30 |
| [Health](#health) | None of it lost |
| Deploying to a [Mission site](#mission-sites) | Needs no fitness to start work, only that the Agent could still fight |

See also: [Exhaustion](#exhaustion) · [Health](#health) · [Assignments](#assignments) · [Rested Agent](#rested-agent)

### Growth

Source: `content/compendium/compendium_articles/mechanics_growth.yaml`

An [Agent](#agents) gets better in two ways: by the [Missions](#missions) they survive, and by [Training](#training). Both bring Attribute points to all twelve [Attributes](#attributes) alike, and enough of them raise an Attribute to its next level. The first Missions teach the most, and each level costs more than the one before it, so a new Agent gets better soon and a master slowly.

| Formulas |  |
| --- | --- |
| Each Mission survived | = 400 Attribute points to each Attribute for the first Mission they survive, 360 for the second, 320 for the third, 280 for the fourth, 240 for the fifth, and 200 for every later one, whether the Mission is won or lost |
| Each [turn](#turns) of Training | = 10 + 2 × purchases of the [Upgrade](#upgrades) Training gain, to each Attribute |
| Attribute points from a whole Attribute level to the next | = 100 × 1.5^n, where n is the level they start from, e.g. 0 for the first one |
| Attribute level | = n + the Attribute points gained since n ÷ the Attribute points from n to the next, rounded down to hundredths, where n is the last whole level reached |
| When it counts | From the next turn on |

See also: [Attributes](#attributes) · [Training](#training) · [Missions](#missions) · [Training gain](#training-gain)

### Health

Source: `content/compendium/compendium_articles/mechanics_health.yaml`

Health is how much harm an [Agent](#agents) or an Enemy takes before they die, and it follows from their [Toughness](#toughness). Hits remove it once [armor](#damage) stops absorbing them, and an Agent who has none left is killed for good. An Agent who has lost some of it fights worse until they have healed.

| Formulas |  |
| --- | --- |
| Health | = 10 × Toughness |
| None left | An Agent is killed; an Enemy is dead |
| [Attribute levels](#attributes) that wounds take in a [Tactical combat](#tactical-combat) | = 4 × (1 − Health left ÷ Health), off their [Shooting accuracy](#shooting-accuracy), [Throwing accuracy](#throwing-accuracy), and [Melee skill](#melee-skill) |
| Healing | Only on [Recovery](#recovery), where every Agent who comes back from a [Mission](#missions) with lost Health is sent |
| [Growth](#growth) of Toughness | Raises the Health an Agent has left as well, and heals nothing |

See also: [Recovery](#recovery) · [Damage](#damage) · [Attributes](#attributes) · [Equipment and Storage](#equipment-and-storage)

### Hiring and upkeep

Source: `content/compendium/compendium_articles/mechanics_hiring_and_upkeep.yaml`

Hiring adds an [Agent](#agents) to your Agency for a one-time cost, and every Agent you keep costs upkeep each [turn](#turns), whatever they are doing. The Agent cap limits how many Agents you can have. Dismissing an Agent ends their upkeep and frees their place, with no refund.

| Formulas |  |
| --- | --- |
| Hire cost | 50 [money](#money-and-funding) |
| Upkeep each turn | = 10 money × Agents, including those [in transit](#transit), [deployed](#missions), or on [Recovery](#recovery) |
| Agent cap | = 20 + 20 × purchases of the [Upgrade](#upgrades) Agent cap |
| A hired Agent | Counts toward the cap and upkeep at once, and arrives on [Standby](#assignments) next turn |
| Dismissing | Only an Agent on Standby who is not in transit; they never return |

See also: [Agents](#agents) · [Money and funding](#money-and-funding) · [Agent cap](#agent-cap)

### In base Agent

Source: `content/compendium/compendium_articles/mechanics_in_base_agent.yaml`

An In base Agent is at your Agency's base, whatever their [health](#health) and [exhaustion](#exhaustion). Every serving [Agent](#agents) is either an In base Agent or an [Away Agent](#away-agent).

| Formulas |  |
| --- | --- |
| In base | Arrived on [Standby](#assignments) or [Training](#training), or [recovering](#recovery) |
| From base | An Agent on Standby or Training can be given any order: [deployed](#missions), sent away, or switched between the two |

See also: [Away Agent](#away-agent) · [Assignments](#assignments) · [Transit](#transit)

### Incapacitated Agent

Source: `content/compendium/compendium_articles/mechanics_incapacitated_agent.yaml`

An Incapacitated Agent is alive but cannot fight on in a [Tactical combat](#tactical-combat). They take no further part in it, nobody attacks them any more, and they come home with the others, also after a [retreat](#retreat). An [Agent](#agents) who would be incapacitated the moment a Tactical combat starts cannot be [deployed](#missions).

| Formulas |  |
| --- | --- |
| Too [wounded](#recovery) | [Health](#health) left of at most 0.1 × Health |
| Too worn down | [Exhaustion](#exhaustion) of 100 or more |
| Unconscious | Stun of at least the Health they have left; awake again once it is at most 0.5 × that Health |
| Alive | An Agent who has no Health left is killed, not incapacitated |

See also: [Tactical combat](#tactical-combat) · [Deployable Agent](#deployable-agent) · [Exhaustion](#exhaustion)

### Investigations

Source: `content/compendium/compendium_articles/mechanics_investigations.yaml`

An Investigation is a team of [Agents](#agents) following a [Lead](#leads). Each [turn](#turns) every Agent of the team brings some progress, and when the progress reaches a hidden target the Investigation completes and takes effect, e.g. by revealing a [Mission site](#mission-sites). Pulling Agents out loses progress, and pulling them all out abandons the Investigation.

| Formulas |  |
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
| Completion | The effect of the Lead takes place, e.g. a Mission site appears, and the team goes to [Standby](#assignments), [in transit](#transit) |
| Exhaustion | +1 for each Agent each turn of work |
| Joining | Agents are in transit for a turn before they add progress |

See also: [Leads](#leads) · [Mission sites](#mission-sites) · [Exhaustion](#exhaustion) · [Following Leads](#following-leads)

### Leads

Source: `content/compendium/compendium_articles/mechanics_leads.yaml`

A Lead is a trail your [Agents](#agents) can follow. An [Investigation](#investigations) that follows it to the end may reveal a [Mission site](#mission-sites), and winning the [Mission](#missions) there or completing the Lead can uncover the next Lead. You see only the Leads you have discovered.

| Formulas          |                                                                                         |
| ----------------- | --------------------------------------------------------------------------------------- |
| Discovery         | A Lead appears when its hidden condition is met, e.g. by a won Mission, and stays known |
| Available         | Can be investigated now                                                                 |
| Inactive          | Cannot be investigated now, e.g. while the Mission site it revealed is still open       |
| Archived          | Can never be investigated again, e.g. once its [Faction](#factions) is eliminated       |
| Required progress | Hidden until an Investigation reaches 25% of it                                         |
| One at a time     | A Lead has at most one Investigation under way                                          |

See also: [Investigations](#investigations) · [Mission sites](#mission-sites) · [Following Leads](#following-leads)

### Melee skill

Source: `content/compendium/compendium_articles/attribute_melee_skill.yaml`

How well somebody strikes hand to hand, and how well they ward off such a strike. Only the difference between the two counts, so two beginners hit each other as often as two masters do.

| Formulas |  |
| --- | --- |
| Strike chance | = A² ÷ (A² + D²), rounded down to tenths of a percent; 100% against whoever does not face the attacker |
| A, for the attacker | = 1.2^M, with the M of the attacker |
| D, for the target | = 1.2^M, with the M of the target |
| M, their Melee skill with their wounds | = Melee skill − 4 × (1 − [Health](#health) left ÷ Health), at least 0 |
| [Damage](#damage) of a blow that hits | = a whole number from B × (1 − 0.5), rounded up, to B × (1 + 0.5), rounded down; each is equally likely |
| B, for the weapon | = 20 with a Knife, and 10 with any other |
| Stun of a blow that hits | = 42 |

See also: [Damage](#damage) · [Able to fight](#able-to-fight)

### Mission sites

Source: `content/compendium/compendium_articles/mechanics_mission_sites.yaml`

A Mission site is a place where Enemies wait for a fight. Some appear when an [Investigation](#investigations) completes, others when a [Faction](#factions) carries out an [operation](#faction-operations). Each stays open for a limited number of [turns](#turns), and you get one attempt at it.

| Formulas |  |
| --- | --- |
| Time limit | Each kind of Mission site stays open for its own number of turns, then expires |
| Last turn | A team [deployed](#missions) on the last turn still fights |
| One attempt | Once a team is deployed, no other team can be sent, and the team cannot be called back |
| Expired, from an Investigation | No penalty |
| Expired, from a Faction operation | The whole penalty, of which a lost Mission costs only a part |
| Faction eliminated | Its open Mission sites are cancelled, with no reward and no penalty |
| Enemies | Listed at the Mission site before you deploy, with their [Combat rating](#combat-rating) |

See also: [Missions](#missions) · [Faction operations](#faction-operations) · [Leads](#leads)

### Missions

Source: `content/compendium/compendium_articles/mechanics_missions.yaml`

A Mission is your team's one attempt at a [Mission site](#mission-sites). You deploy [Agents](#agents) from base, and when you advance the [turn](#turns), you play the Mission, auto-resolve it, or settle it quickly. It is won if no Enemy is left [able to fight](#able-to-fight). Win or lose, the survivors come home [tired](#exhaustion) and better at everything they do.

| Formulas |  |
| --- | --- |
| Who can deploy | Agents on [Standby](#assignments) or [Training](#training), however tired, unless too worn down to fight |
| Transport cap | = 8 + 8 × purchases of the [Upgrade](#upgrades) Transport cap: the Agents deployed at one time, over all Missions |
| Team limit | Each Mission site takes only as many Agents as its Combat map has room for |
| Play it yourself | You [lead](#leads) your Agents, who fight on their own until you order something else; the result stands |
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
| Afterwards | Survivors who have lost Health go to [Recovery](#recovery), the others to Standby; all are [in transit](#transit) for a turn |

See also: [Mission sites](#mission-sites) · [Odds of a Mission](#odds-of-a-mission) · [Tactical combat](#tactical-combat) · [Settling a Mission quickly](#settling-a-mission-quickly) · [Retreat](#retreat) · [Growth](#growth) · [Transport cap](#transport-cap)

### Money and funding

Source: `content/compendium/compendium_articles/mechanics_money_and_funding.yaml`

Money pays for [hiring](#hiring-and-upkeep), upkeep, and [Upgrades](#upgrades). Each [turn](#turns) you receive your funding and what your [Agents](#agents) earn by [Contracting](#contracting), and then pay upkeep. Won [Missions](#missions) add money and can raise funding, and [Faction operations](#faction-operations) you fail to stop can cut it. If your money is below zero when a turn ends, the Campaign is lost.

| Formulas |  |
| --- | --- |
| Money after a turn | = money + income − upkeep + the money of the Missions won |
| Income | = funding + Contracting income |
| Contracting income | = the sum of the income of every Agent on Contracting, rounded down |
| Upkeep | = 10 × Agents, paid in full after income, even when it takes money below zero |
| Hiring and Upgrades | Need the whole price in hand |
| Funding after a turn | = funding + every change to it in the turn, at least 0; it counts from the next turn's income |
| Money below zero when a turn ends | [Defeat](#winning-and-losing); exactly 0 is safe |

See also: [Contracting](#contracting) · [Hiring and upkeep](#hiring-and-upkeep) · [Upgrades](#upgrades) · [Winning and losing](#winning-and-losing)

### Odds of a Mission

Source: `content/compendium/compendium_articles/mechanics_odds.yaml`

The odds say how likely your team is to win at a [Mission site](#mission-sites). Think of an adviser who tells you: "My best estimate is 85%, and I am usually within 5 points of it." There are two different uncertainties in that sentence.

| Formulas |  |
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

See also: [Combat rating](#combat-rating) · [Missions](#missions) · [Tactical combat](#tactical-combat) · [Settling a Mission quickly](#settling-a-mission-quickly) · [Combat outcome](#combat-outcome)

### Panic

Source: `content/compendium/compendium_articles/mechanics_panic.yaml`

Panic measures how frightened the world is, from 0% to 100%. [Faction operations](#faction-operations) you fail to stop raise it, and some won [Missions](#missions) lower it. If Panic reaches its limit, the Campaign is lost.

| Formulas |  |
| --- | --- |
| At the start | 0% |
| [Defeat](#winning-and-losing) at | 100% or more |
| Raised by | A lost Mission against a Faction operation, or its [Mission site](#mission-sites) expiring |
| Lowered by | Winning a Mission whose reward lowers Panic |
| Panic after a [turn](#turns) | = Panic + all that raised it in the turn − all that lowered it, in hundredths of a percentage point, at least 0% and at most 100% |

See also: [Faction operations](#faction-operations) · [Winning and losing](#winning-and-losing) · [Keeping Panic down](#keeping-panic-down)

### Perception

Source: `content/compendium/compendium_articles/attribute_perception.yaml`

How far somebody sees and shoots, how soon they notice an opponent, and how much they hear. It counts against the [Stealth](#stealth) of whoever might be noticed.

| Formulas |  |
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

See also: [Stealth](#stealth) · [Tactical combat](#tactical-combat)

### Recovering Agent

Source: `content/compendium/compendium_articles/mechanics_recovering_agent.yaml`

A Recovering Agent has come home [wounded](#recovery) from a [Mission](#missions) and has arrived on Recovery, where they heal and rest. They are [in base](#in-base-agent), but they cannot be given orders until they have all their [Health](#health) back.

| Formulas   |                                                                                       |
| ---------- | ------------------------------------------------------------------------------------- |
| Recovering | On Recovery and no longer [in transit](#transit)                                      |
| Orders     | None: they cannot be deployed, sent away, trained, or [dismissed](#hiring-and-upkeep) |
| Leaving    | Back on [Standby](#assignments) at once when they have all their Health back          |

See also: [Recovery](#recovery) · [In base Agent](#in-base-agent) · [Health](#health)

### Recovery

Source: `content/compendium/compendium_articles/mechanics_recovery.yaml`

An [Agent](#agents) who comes back from a [Mission](#missions) with lost [Health](#health) goes to Recovery and stays there until they have all of it back. You cannot send an Agent to Recovery or take them off early. A [recovering Agent](#recovering-agent) also rests, so their [exhaustion](#exhaustion) falls.

| Formulas |  |
| --- | --- |
| Health regained each [turn](#turns) | = R% × Health, rounded up to hundredths |
| R | = 2 + 1 × purchases of the [Upgrade](#upgrades) Health recovery |
| Turns until healed | = Health lost ÷ Health regained each turn, rounded up |
| Exhaustion lost each turn | = 5 + 1 × purchases of the Upgrade Exhaustion recovery, as on [Standby](#assignments) |
| First healing | A survivor arrives the turn after the [Tactical combat](#tactical-combat) and starts to heal the turn after that |
| Once healed | The Agent returns to Standby at once, without [transit](#transit) |
| While on Recovery | No orders, no [income](#money-and-funding), no [Training](#training), no dismissal; [upkeep](#hiring-and-upkeep) is still paid |

See also: [Health](#health) · [Exhaustion](#exhaustion) · [Health recovery](#health-recovery) · [Exhaustion recovery](#exhaustion-recovery)

### Reflexes

Source: `content/compendium/compendium_articles/attribute_reflexes.yaml`

How soon somebody answers what happens, and how fast they swing round, raise their weapon, and aim it. Whoever is quicker shoots first.

| Formulas |  |
| --- | --- |
| Reaction time | = 20 × L Ticks, rounded up, and 80 × L to an opponent who is not in front of them; ten Ticks are a Time Unit |
| Time of a [turn](#turns) by 45° | = 10 × L Ticks, rounded up |
| Time to raise their weapon | = the time to raise it that its article states × L, rounded up, and 0.5 × that for a Hip shot |
| Time of an Aim | = n × (Aim half-time of their weapon × L, rounded up), with n as the article about [Shooting accuracy](#shooting-accuracy) states it |
| L, the Level factor | = 5 ÷ Reflexes from [Attribute level](#attributes) 5 on, and 1 + 0.2 × (5 − Reflexes) below it |

See also: [Tactical combat](#tactical-combat) · [Perception](#perception)

### Rested Agent

Source: `content/compendium/compendium_articles/mechanics_rested_agent.yaml`

A Rested Agent has no [exhaustion](#exhaustion) left, so more rest cannot make them any fresher. They may still have lost [Health](#health).

| Formulas |  |
| --- | --- |
| Exhaustion | 0 |
| Exhaustion lost each [turn](#turns) on [Standby](#assignments) or [Recovery](#recovery) | = 5 + 1 × purchases of the [Upgrade](#upgrades) Exhaustion recovery |
| Rested [Combat rating](#combat-rating) | The Combat rating the [Agent](#agents) would have if they were Rested and had lost no Health |

See also: [Exhaustion](#exhaustion) · [Fit to start work](#fit-to-start-work) · [Combat rating](#combat-rating)

### Retreat

Source: `content/compendium/compendium_articles/mechanics_retreat.yaml`

Your team does not fight to the last [Agent](#agents). It weighs at every moment how the fight is going, and it retreats when it has lost much of its [Health](#health) while the Enemies have not lost clearly more of theirs. A retreat loses the [Mission](#missions) but saves the survivors.

| Formulas |  |
| --- | --- |
| The team retreats when both hold | Its Health left is below 0.4 × what it was at the start, and the share of their Health that the Enemies have lost is at most the share that the team has lost + 0.1 |
| Whose Health counts | That of everybody [able to fight](#able-to-fight), also of Enemies whom your team has not met; whoever is out of the fight counts as 0 |
| Getting away | Every Agent able to fight goes back to where the team came from; the [Tactical combat](#tactical-combat) ends once all are there |
| Result | The Mission is lost |
| [Exhaustion](#exhaustion) | Survivors gain as much as after any other Mission |

See also: [Tactical combat](#tactical-combat) · [Combat outcome](#combat-outcome) · [Missions](#missions)

### Settling a Mission quickly

Source: `content/compendium/compendium_articles/mechanics_settling_quickly.yaml`

You need not have every [Mission](#missions) fought. For a Mission that you settle quickly the game draws whether it is won, by the [odds](#odds-of-a-mission) of your team, and then what the fight would have cost both sides. It has learned that from thousands of [Tactical combats](#tactical-combat), so in the long run you win as many Missions and lose as many [Agents](#agents) as if all of them had been fought. But nobody fights, so nobody [leads](#leads) your Agents either, and there is nothing to watch.

| Formulas |  |
| --- | --- |
| Which Missions | Those for which you choose it at the end of a [turn](#turns), and all of them when Autopilot ends the turn and you have checked Settle quickly for it |
| Won | When a number drawn from 0 to 1 is below the odds of your team |
| Chance that a lost Mission is [Wiped](#combat-outcome) | = 0.169 + (1 − 0.169) ÷ n², where n is the number of your Agents; otherwise your team has [retreated](#retreat) |
| Chance of a [Combatant](#combatant) to be dead, to be out of the fight, or to be hurt | = O ÷ (1 + O), where out of the fight means dead or [Incapacitated](#incapacitated-agent), and hurt means at least hurt; one number drawn for each Combatant decides about all three |
| O, the odds of it | = c ÷ (1 − c) × s^log₂(S ÷ N) × a^(1 ÷ √n) × t^log₂(B ÷ M) × (r ÷ (1 − r))^h |
| c, s, a, t, and h | The numbers stated below for each side and each way in which the Mission can end; c differs between dead, out of the fight, and hurt, and in some of the cases so does a |
| S ÷ N | The Odds strength of your team ÷ the one that wins there every second time, which the article of the [Mission site](#mission-sites) states |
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

See also: [Odds of a Mission](#odds-of-a-mission) · [Missions](#missions) · [Tactical combat](#tactical-combat) · [Combat outcome](#combat-outcome) · [Able to fight](#able-to-fight)

### Shooting accuracy

Source: `content/compendium/compendium_articles/attribute_shooting_accuracy.yaml`

How near to where somebody aims their shots go. Every shot strays somewhere within their Firing cone, and the better they shoot, the narrower it is.

| Formulas |  |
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

See also: [Tactical combat](#tactical-combat) · [Combat rating](#combat-rating) · [Composure](#composure)

### Speed

Source: `content/compendium/compendium_articles/attribute_speed.yaml`

How fast somebody goes, whether they creep, walk, or sprint. Whoever is fast spends less time in the open and is sooner behind the next cover.

| Formulas                         |                                                                             |
| -------------------------------- | --------------------------------------------------------------------------- |
| Pace                             | = Standard pace × G × W ÷ (1 + 0.25 × P), in Tiles for each Time Unit       |
| Standard pace                    | = 0.2 + 0.02 × Speed                                                        |
| G, for how they go               | = 0.67 for whoever creeps, 1 for whoever walks, and 1.5 for whoever sprints |
| W, for what they carry           | = 2 − Load ÷ [Carrying capacity](#strength), at least 0.05 and at most 1    |
| P, how hard fire presses on them | = their [Composure damage](#composure) ÷ their Ducking threshold, at most 1 |

See also: [Endurance](#endurance) · [Strength](#strength) · [Composure](#composure)

### Stealth

Source: `content/compendium/compendium_articles/attribute_stealth.yaml`

How near somebody comes before an opponent notices them, and how little is heard of them. It counts against the [Perception](#perception) of that opponent.

| Formulas |  |
| --- | --- |
| Noticing distance | = M + 2 × (Perception of the opponent − Stealth), in Tiles, at least 3 |
| M, for how they move | = 16 for whoever creeps or stands still, 20 for whoever walks, and 25 for whoever sprints |
| How far off they are heard | = Noise + 0.5 × (Perception of the opponent − Stealth), in Tiles |
| Noise | = 1 for a cautious step, 5 for a step, 8 for one at a sprint, 8 for opening a door, and 6 for a blow |
| A shot | Is heard 40 Tiles off, whoever fires it |

See also: [Perception](#perception) · [Tactical combat](#tactical-combat)

### Strength

Source: `content/compendium/compendium_articles/attribute_strength.yaml`

How much somebody carries with ease, and how far they throw. Heavy [armor](#damage) and the bigger weapons are for the strong, because whoever carries too much goes slower.

| Formulas |  |
| --- | --- |
| Carrying capacity | = 5 × Strength, in kg |
| Load | = the weight of their weapon + 0.3 × their points of armor + that of their [Explosives](#equipment-and-storage), in kg |
| What is left of their pace | = 2 − Load ÷ Carrying capacity, at least 0.05 and at most 1 |
| Throw range | = 10 + 1 × Strength, in Tiles |
| How far they throw an Explosive | = its range, which its article states, × Throw range ÷ (10 + 1 × 5), in Tiles, rounded down |

See also: [Equipment and Storage](#equipment-and-storage) · [Throwing accuracy](#throwing-accuracy)

### Tactical combat

Source: `content/compendium/compendium_articles/mechanics_combat.yaml`

A Tactical combat decides a [Mission](#missions), unless you settle it quickly. It is fought on the Combat map of the [Mission site](#mission-sites), where both sides act at the same time: they go from cover to cover, shoot, throw [Explosives](#equipment-and-storage), and strike hand to hand. Each side knows only of the opponents whom it has seen or heard. Your [Agents](#agents) know their trade and decide for themselves what they do, unless you play the Mission and order them otherwise.

| Formulas |  |
| --- | --- |
| Who fights | Your deployed team against every Enemy at the Mission site, each side from its own part of the Combat map |
| A shot | Strays a little, and hits the first thing in its way, e.g. a wall, its target, or somebody behind them |
| Cover | Stops the shots that hit it, so whoever kneels behind it is hard to hit, until an opponent comes round it |
| Fire that comes close | Keeps heads down: whoever is shot at too much stops shooting for a while, whether they are hit or not |
| Explosives | Each side saves them for when they count: within 3000 Ticks it uses at most one for each 8 of the [Combatants](#combatant) it began with, rounded up, or 2 if that is more; ten Ticks are a Time Unit |
| Loss and fear | May cost a Combatant their nerve, so that they freeze, run, or shoot wildly for a while |
| Hearing | A shot is heard 40 Tiles off, and it tells who fired it |
| Tiles and Time Units | A Tile of the Combat map is a metre wide, and ten Time Units are a second |
| End of the Tactical combat | As soon as no Enemy or no Agent is [able to fight](#able-to-fight), or once your team has [retreated](#retreat) |

See also: [Combatant](#combatant) · [Attributes](#attributes) · [Combat outcome](#combat-outcome) · [Combat rating](#combat-rating) · [Damage](#damage) · [Retreat](#retreat) · [Tactical combat report](#tactical-combat-report) · [Settling a Mission quickly](#settling-a-mission-quickly)

### Tactical combat report

Source: `content/compendium/compendium_articles/mechanics_combat_report.yaml`

Every [Mission](#missions) leaves a Tactical combat report, which tells how it ended and what became of each [Combatant](#combatant). The [Turn](#turns) report holds it, and from there you can watch the whole [Tactical combat](#tactical-combat) again, unless you settled the Mission quickly.

| Formulas |  |
| --- | --- |
| Outcome | The [Combat outcome](#combat-outcome), and how long the Tactical combat took or that the Mission was [settled quickly](#settling-a-mission-quickly) |
| Combatants | Each with their [Health](#health), their [armor](#damage), and their [exhaustion](#exhaustion) at the start and at the end, the damage they dealt and took, and who killed them |
| [Combat ratings](#combat-rating) | Of each side at the start and at the end |
| Kept | In full in the Turn report of its turn; a short summary in the History for the rest of the Campaign |

See also: [Combat outcome](#combat-outcome) · [Combat rating](#combat-rating)

### Throwing accuracy

Source: `content/compendium/compendium_articles/attribute_throwing_accuracy.yaml`

How near to where somebody throws an [Explosive](#equipment-and-storage) it comes down. The farther the throw, the farther off it may land.

| Formulas |  |
| --- | --- |
| Throw scatter | = 0.1 × distance × L at most, in Tiles; every point within it is equally likely |
| L, the Level factor | = 5 ÷ A from [Attribute level](#attributes) 5 on, and 1 + 0.2 × (5 − A) below it |
| A, their Throwing accuracy with their wounds | = Throwing accuracy − 4 × (1 − [Health](#health) left ÷ Health), at least 0 |

See also: [Tactical combat](#tactical-combat) · [Strength](#strength)

### Toughness

Source: `content/compendium/compendium_articles/attribute_toughness.yaml`

How much harm somebody takes before they fall. A hit uses up their [armor](#damage) first, so Toughness counts most for whoever wears little of it.

| Formulas          |                                |
| ----------------- | ------------------------------ |
| [Health](#health) | = 10 × Toughness               |
| Out of the fight  | With at most 0.1 × Health left |

See also: [Health](#health) · [Damage](#damage) · [Able to fight](#able-to-fight)

### Training

Source: `content/compendium/compendium_articles/mechanics_training.yaml`

Training raises all of an [Agent](#agents)'s [Attributes](#attributes) a little every [turn](#turns). It happens at base, so an Agent on Training can be [deployed](#missions) to a [Mission site](#mission-sites) at once. Only as many Agents can train at one time as the Training cap allows, and a [tired](#exhaustion) Agent may learn nothing in a turn.

| Formulas |  |
| --- | --- |
| [Attribute points](#growth) gained each turn | = 10 + 2 × purchases of the [Upgrade](#upgrades) Training gain, to each Attribute |
| Chance to gain them | = Work capacity |
| Work capacity | = 100% − 1% × (exhaustion − 30), at least 0% and at most 100% |
| Exhaustion | +1 each turn |
| Training cap | = 10 + 10 × purchases of the Upgrade Training cap |
| Moving between [Standby](#assignments) and Training | At once, without [transit](#transit) |

See also: [Growth](#growth) · [Exhaustion](#exhaustion) · [Training cap](#training-cap) · [Training gain](#training-gain)

### Transit

Source: `content/compendium/compendium_articles/mechanics_transit.yaml`

[Agents](#agents) need time to travel. An Agent sent away from base, recalled to it, newly [hired](#hiring-and-upkeep), or returning from a [Mission](#missions) is in transit for one [turn](#turns). In transit they do nothing and cannot be given orders, but they still cost upkeep.

| Formulas |  |
| --- | --- |
| Length | Always one turn |
| To or from [Contracting](#contracting) or an [Investigation](#investigations) | In transit |
| Between [Standby](#assignments) and [Training](#training) | No transit |
| Deploying to a [Mission site](#mission-sites) | No transit on the way there; survivors are in transit on the way back |
| A hired Agent | In transit to Standby |
| Leaving [Recovery](#recovery) | No transit |
| While in transit | No [income](#money-and-funding), no Training, no progress, no healing, and no rest |

See also: [Assignments](#assignments)

### Turns

Source: `content/compendium/compendium_articles/mechanics_turns.yaml`

The game is played in turns. During a turn you give orders, and each takes effect at once. When you advance the turn, you first play your [Missions](#missions), auto-resolve them, or settle them quickly. Then the game works through everything that happens in a fixed order, so that, e.g., this turn's [income](#money-and-funding) arrives before [upkeep](#hiring-and-upkeep) is paid.

| Formulas |  |
| --- | --- |
| 1. Income | Funding and [Contracting](#contracting) income are added to your money |
| 2. Upkeep | Upkeep is paid for every [Agent](#agents) |
| 3. [Training](#training) | Agents on Training gain [Attribute points](#growth) |
| 4. [Investigations](#investigations) | Investigations gain progress, and those that reach their target complete |
| 5. Missions | Survivors come home, and the rewards and penalties of each Mission apply |
| 6. [Mission sites](#mission-sites) | Open Mission sites count down, and those out of time expire |
| 7. [Factions](#factions) | Factions grow more active and carry out [operations](#faction-operations) |
| 8. Rest | Agents on [Recovery](#recovery) heal, and Agents on [Standby](#assignments) or Recovery lose [exhaustion](#exhaustion) |
| 9. Arrivals | Agents who were [in transit](#transit) when the turn was advanced arrive |
| 10. [Panic](#panic) | Every change to Panic of this turn is applied at once |
| 11. Ending | [Victory](#winning-and-losing) and defeat are checked |

See also: [A turn at the Agency](#a-turn-at-the-agency) · [Winning and losing](#winning-and-losing)

### Upgrades

Source: `content/compendium/compendium_articles/mechanics_upgrades.yaml`

Upgrades are permanent improvements bought with [money](#money-and-funding). Each purchase adds a fixed amount to one thing: a cap of the Agency or how fast every [Agent](#agents) trains, rests, or heals. You can buy an Upgrade again and again, though a few of them only so many times.

| Formulas                                 |                                                                |
| ---------------------------------------- | -------------------------------------------------------------- |
| Price                                    | Fixed for each Upgrade; it never rises                         |
| What an Upgrade adds in all              | = what one purchase adds × purchases                           |
| Caps                                     | Raised at once                                                 |
| [Training](#training), rest, and healing | Faster from the next [turn](#turns)                            |
| Who benefits                             | Every Agent, including those [hired](#hiring-and-upkeep) later |

See also: [Agent cap](#agent-cap) · [Transport cap](#transport-cap) · [Training cap](#training-cap) · [Training gain](#training-gain) · [Exhaustion recovery](#exhaustion-recovery) · [Health recovery](#health-recovery)

### Willpower

Source: `content/compendium/compendium_articles/attribute_willpower.yaml`

How much loss and fear somebody bears before they may lose their nerve. Whoever does freezes, flees, or shoots wildly for a while, and takes no part in what their side does.

| Formulas |  |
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

See also: [Tactical combat](#tactical-combat) · [Exhaustion](#exhaustion) · [Composure](#composure)

### Winning and losing

Source: `content/compendium/compendium_articles/mechanics_winning_and_losing.yaml`

You win the Campaign by completing the [Lead](#leads) Peace on Earth, which appears once every [Faction](#factions) is terminated. You lose it if [Panic](#panic) reaches its limit, your [money](#money-and-funding) falls below zero, or you fail to stop an existential [Faction operation](#faction-operations). All are checked at the end of every [turn](#turns), and a win counts first.

| Formulas |  |
| --- | --- |
| Victory | The Lead Peace on Earth is completed |
| Defeat by Panic | Panic of 100% or more |
| Defeat by money | Money below 0 when a turn ends |
| Defeat by an existential operation | A Faction operation of the highest level is not stopped; Panic plays no part and does not change |
| Victory and defeat in the same turn | Victory |

See also: [Factions](#factions) · [Panic](#panic) · [Money and funding](#money-and-funding)

## Subject articles: AgentArchetype

### Field agent

Source: `content/compendium/compendium_articles/field_agent_article.yaml`

The backbone of the Agency: a trained [operative](#operative) who can investigate, earn [money](#money-and-funding) on contract, train, or fight. Every [Agent](#agents) you [hire](#hiring-and-upkeep) starts as a Field agent and grows through [Training](#training) and the [Missions](#missions) they survive.

| `field_agent`  | AgentArchetype                                                                |
| -------------- | ----------------------------------------------------------------------------- |
| `name`         | `Field agent`                                                                 |
| `description`  | `Somebody the Agency hired, the better the more Missions they have survived.` |
| `level`        | `4`                                                                           |
| `level_spread` | `1`                                                                           |
| `weapon`       | `combat_pistol`                                                               |
| `armor`        | `standard_uniform`                                                            |

## Subject articles: AmmoType

### Laser pistol battery

Source: `content/compendium/compendium_articles/laser_pistol_battery_article.yaml`

Power cells for the [laser pistol](#laser-pistol).

| `laser_pistol_battery` | AmmoType               |
| ---------------------- | ---------------------- |
| `name`                 | `Laser pistol battery` |
| `price`                | `10`                   |

See also: [Equipment and Storage](#equipment-and-storage)

### Laser rifle battery

Source: `content/compendium/compendium_articles/laser_rifle_battery_article.yaml`

Power cells for the [laser rifle](#laser-rifle) and the [augmented laser rifle](#augmented-laser-rifle).

| `laser_rifle_battery` | AmmoType              |
| --------------------- | --------------------- |
| `name`                | `Laser rifle battery` |
| `price`               | `15`                  |

See also: [Equipment and Storage](#equipment-and-storage)

### Machine gun ammo

Source: `content/compendium/compendium_articles/machine_gun_ammo_article.yaml`

Belts of [rounds](#equipment-and-storage) for the [machine gun](#machine-gun).

| `machine_gun_ammo` | AmmoType           |
| ------------------ | ------------------ |
| `name`             | `Machine gun ammo` |
| `price`            | `5`                |

See also: [Equipment and Storage](#equipment-and-storage)

### Pistol ammo

Source: `content/compendium/compendium_articles/pistol_ammo_article.yaml`

[Rounds](#equipment-and-storage) for the [basic pistol](#basic-pistol) and the [combat pistol](#combat-pistol).

| `pistol_ammo` | AmmoType      |
| ------------- | ------------- |
| `name`        | `Pistol ammo` |
| `price`       | `1`           |

See also: [Equipment and Storage](#equipment-and-storage)

### Rifle ammo

Source: `content/compendium/compendium_articles/rifle_ammo_article.yaml`

[Rounds](#equipment-and-storage) for the [rifle](#rifle) and the [augmented rifle](#augmented-rifle).

| `rifle_ammo` | AmmoType     |
| ------------ | ------------ |
| `name`       | `Rifle ammo` |
| `price`      | `3`          |

See also: [Equipment and Storage](#equipment-and-storage)

### Shotgun shells

Source: `content/compendium/compendium_articles/shotgun_shells_article.yaml`

Shells full of pellets for the [shotgun](#shotgun).

| `shotgun_shells` | AmmoType         |
| ---------------- | ---------------- |
| `name`           | `Shotgun shells` |
| `price`          | `5`              |

See also: [Equipment and Storage](#equipment-and-storage)

## Subject articles: Armor

### Augmented battle suit

Source: `content/compendium/compendium_articles/augmented_battle_suit_article.yaml`

A powered [battle suit](#battle-suit) that shrugs off what would kill anyone else. Only a cult's leader is guarded this well.

| `augmented_battle_suit` | Armor |
| --- | --- |
| `name` | `Augmented battle suit` |
| `base_armor` | `80` |
| `price` | `4000` |
| `unlocked_by` | `["interrogate_red_dawn_cult_leader","interrogate_exalt_cult_leader","interrogate_black_lotus_cult_leader"]` |

### Ballistic vest

Source: `content/compendium/compendium_articles/ballistic_vest_article.yaml`

Soft body [armor](#damage) that stops most handgun [rounds](#equipment-and-storage), the standard protection of trained fighters.

| `ballistic_vest` | Armor |
| --- | --- |
| `name` | `Ballistic vest` |
| `base_armor` | `20` |
| `price` | `200` |
| `unlocked_by` | `["interrogate_red_dawn_lieutenant","interrogate_exalt_lieutenant","interrogate_black_lotus_lieutenant"]` |

### Basic clothing

Source: `content/compendium/compendium_articles/basic_clothing_article.yaml`

Everyday clothes that stop nothing, worn by the lowest ranks of a cult.

| `basic_clothing` | Armor            |
| ---------------- | ---------------- |
| `name`           | `Basic clothing` |
| `base_armor`     | `0`              |

### Battle suit

Source: `content/compendium/compendium_articles/battle_suit_article.yaml`

Plates over most of the body, heavy enough that only those who command from the front bother with it.

| `battle_suit` | Armor |
| --- | --- |
| `name` | `Battle suit` |
| `base_armor` | `50` |
| `price` | `1200` |
| `unlocked_by` | `["interrogate_red_dawn_commander","interrogate_exalt_commander","interrogate_black_lotus_commander"]` |

### Padded jacket

Source: `content/compendium/compendium_articles/padded_jacket_article.yaml`

A thick coat lined against [knives](#knife) and stray [rounds](#equipment-and-storage), worn by those who direct a cult's first recruits.

| `padded_jacket` | Armor                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `name`          | `Padded jacket`                                                                                  |
| `base_armor`    | `5`                                                                                              |
| `price`         | `50`                                                                                             |
| `unlocked_by`   | `["interrogate_red_dawn_handler","interrogate_exalt_handler","interrogate_black_lotus_handler"]` |

### Reinforced ballistic vest

Source: `content/compendium/compendium_articles/reinforced_ballistic_vest_article.yaml`

A [ballistic vest](#ballistic-vest) with hard plates added over the chest and back, worn by those who [lead](#leads) [soldiers](#soldier).

| `reinforced_ballistic_vest` | Armor |
| --- | --- |
| `name` | `Reinforced ballistic vest` |
| `base_armor` | `25` |
| `price` | `270` |
| `unlocked_by` | `["interrogate_red_dawn_lieutenant","interrogate_exalt_lieutenant","interrogate_black_lotus_lieutenant"]` |

### Reinforced battle suit

Source: `content/compendium/compendium_articles/reinforced_battle_suit_article.yaml`

A [battle suit](#battle-suit) with extra plating, built to breach a defended position under fire.

| `reinforced_battle_suit` | Armor |
| --- | --- |
| `name` | `Reinforced battle suit` |
| `base_armor` | `60` |
| `price` | `2100` |
| `unlocked_by` | `["interrogate_red_dawn_high_commander","interrogate_exalt_high_commander","interrogate_black_lotus_high_commander"]` |

### Standard uniform

Source: `content/compendium/compendium_articles/standard_uniform_article.yaml`

The uniform the Agency issues to every [Agent](#agents), with an [armor](#damage) of 0. An Agent wears it whenever they wear no other armor, and nobody can take it away. In a Combat, a hit wears down armor before it removes any [health](#health), and armor is whole again for the next Combat.

| `standard_uniform` | Armor              |
| ------------------ | ------------------ |
| `name`             | `Standard uniform` |
| `base_armor`       | `0`                |

### Tactical armor

Source: `content/compendium/compendium_articles/tactical_armor_article.yaml`

Plates, a helmet, and guards for the limbs, made for fighters who expect to be shot at.

| `tactical_armor` | Armor |
| --- | --- |
| `name` | `Tactical armor` |
| `base_armor` | `40` |
| `price` | `500` |
| `unlocked_by` | `["interrogate_red_dawn_commander","interrogate_exalt_commander","interrogate_black_lotus_commander"]` |

## Subject articles: EnemyArchetype

### Commander

Source: `content/compendium/compendium_articles/commander_article.yaml`

A senior officer who directs the larger [operations](#faction-operations) of a cult, and fights as well as several [Soldiers](#soldier).

| `commander`    | EnemyArchetype                               |
| -------------- | -------------------------------------------- |
| `name`         | `Commander`                                  |
| `abbreviation` | `cmdr`                                       |
| `description`  | `Leads elites, with a Laser pistol in hand.` |
| `level`        | `9`                                          |
| `terror`       | `8`                                          |
| `weapon`       | `laser_pistol`                               |
| `armor`        | `battle_suit`                                |

### Cult leader

Source: `content/compendium/compendium_articles/cult_leader_article.yaml`

The heart of a cult, guarded in its headquarters. Only a strong, [rested](#rested-agent) team should face the Cult leader, who must be captured and interrogated before the cult can be ended.

| `cult_leader`  | EnemyArchetype                                                                         |
| -------------- | -------------------------------------------------------------------------------------- |
| `name`         | `Cult leader`                                                                          |
| `abbreviation` | `cldr`                                                                                 |
| `description`  | `Thinks that nothing can happen to them, and the sight of them shakes everybody else.` |
| `level`        | `11`                                                                                   |
| `terror`       | `25`                                                                                   |
| `weapon`       | `augmented_laser_rifle`                                                                |
| `armor`        | `augmented_battle_suit`                                                                |

### Elite

Source: `content/compendium/compendium_articles/elite_article.yaml`

A hand-picked veteran, far more dangerous than a [Soldier](#soldier). Only well-trained [Agents](#agents) meet an Elite on even terms.

| `elite`        | EnemyArchetype                                  |
| -------------- | ----------------------------------------------- |
| `name`         | `Elite`                                         |
| `abbreviation` | `elit`                                          |
| `description`  | `One of the best there are, in Tactical armor.` |
| `level`        | `8`                                             |
| `terror`       | `6`                                             |
| `weapon`       | `augmented_rifle`                               |
| `armor`        | `tactical_armor`                                |
| `explosives`   | `{"frag_grenade":2}`                            |

### Handler

Source: `content/compendium/compendium_articles/handler_article.yaml`

A junior officer who runs a cell of [Initiates](#initiate) and [Operatives](#operative).

| `handler`      | EnemyArchetype                                                |
| -------------- | ------------------------------------------------------------- |
| `name`         | `Handler`                                                     |
| `abbreviation` | `hndl`                                                        |
| `description`  | `Tells the others what to do, and knows how to use a pistol.` |
| `level`        | `4`                                                           |
| `weapon`       | `combat_pistol`                                               |
| `armor`        | `padded_jacket`                                               |

### High commander

Source: `content/compendium/compendium_articles/high_commander_article.yaml`

One of the few who answer only to the [Cult leader](#cult-leader). A High commander is a match for a whole team of new [Agents](#agents).

| `high_commander` | EnemyArchetype                              |
| ---------------- | ------------------------------------------- |
| `name`           | `High commander`                            |
| `abbreviation`   | `hcmd`                                      |
| `description`    | `A Commander who has outlived every other.` |
| `level`          | `10`                                        |
| `terror`         | `12`                                        |
| `weapon`         | `laser_rifle`                               |
| `armor`          | `reinforced_battle_suit`                    |
| `explosives`     | `{"frag_grenade":2}`                        |

### Initiate

Source: `content/compendium/compendium_articles/initiate_article.yaml`

A new recruit of a hostile cult, with more zeal than skill. Initiates are dangerous mainly in numbers.

| `initiate`     | EnemyArchetype                                                           |
| -------------- | ------------------------------------------------------------------------ |
| `name`         | `Initiate`                                                               |
| `abbreviation` | `init`                                                                   |
| `description`  | `A believer with a pistol, who has learned little else than to believe.` |
| `level`        | `2`                                                                      |
| `weapon`       | `basic_pistol`                                                           |
| `armor`        | `basic_clothing`                                                         |

### Lieutenant

Source: `content/compendium/compendium_articles/lieutenant_article.yaml`

An officer who [leads](#leads) [Soldiers](#soldier) in the field, and fights a little better than those under command.

| `lieutenant`   | EnemyArchetype                                    |
| -------------- | ------------------------------------------------- |
| `name`         | `Lieutenant`                                      |
| `abbreviation` | `ltnt`                                            |
| `description`  | `Leads soldiers, and is better than any of them.` |
| `level`        | `6`                                               |
| `weapon`       | `augmented_rifle`                                 |
| `armor`        | `reinforced_ballistic_vest`                       |
| `explosives`   | `{"frag_grenade":1}`                              |

### Operative

Source: `content/compendium/compendium_articles/operative_article.yaml`

A cult member trusted with real work, and about as good as an [Agent](#agents) whom you have just [hired](#hiring-and-upkeep). Operatives shoot straighter than [Initiates](#initiate) and stand beside them in most fights.

| `operative`    | EnemyArchetype                                      |
| -------------- | --------------------------------------------------- |
| `name`         | `Operative`                                         |
| `abbreviation` | `oper`                                              |
| `description`  | `Has done this before, and brings a Combat pistol.` |
| `level`        | `3`                                                 |
| `weapon`       | `combat_pistol`                                     |
| `armor`        | `basic_clothing`                                    |

### Soldier

Source: `content/compendium/compendium_articles/soldier_article.yaml`

A seasoned fighter, and clearly better than an [Agent](#agents) whom you have just [hired](#hiring-and-upkeep). Soldiers guard the places a [Faction](#factions) cannot afford to lose.

| `soldier`      | EnemyArchetype       |
| -------------- | -------------------- |
| `name`         | `Soldier`            |
| `abbreviation` | `sold`               |
| `description`  | `A trained soldier.` |
| `level`        | `5`                  |
| `weapon`       | `rifle`              |
| `armor`        | `padded_jacket`      |
| `explosives`   | `{"frag_grenade":1}` |

## Subject articles: Explosive

### C4 charge

Source: `content/compendium/compendium_articles/c4_charge_article.yaml`

A heavy pack of [explosive](#equipment-and-storage) that flies less far than a grenade and lies a while before it bursts. It brings down the walls of a small building and harms everybody in it.

| `c4_charge`     | Explosive   |
| --------------- | ----------- |
| `name`          | `C4 charge` |
| `delivery`      | `thrown`    |
| `range`         | `12`        |
| `release_time`  | `80`        |
| `flight_time`   | `10`        |
| `fuse`          | `100`       |
| `breach_radius` | `3.1`       |
| `blast_radius`  | `5.5`       |
| `damage`        | `120`       |
| `stun`          | `50`        |
| `weight`        | `4`         |
| `blast`         | `charge`    |
| `combat_rating` | `135`       |
| `price`         | `60`        |
| `unlocked_by`   | `[]`        |

See also: [Equipment and Storage](#equipment-and-storage) · [Throwing accuracy](#throwing-accuracy)

### Frag grenade

Source: `content/compendium/compendium_articles/frag_grenade_article.yaml`

A thrown grenade that bursts a moment after it lands. It harms everybody near it, friends included, reaches those who kneel behind a low wall, and breaks what they kneel behind.

| `frag_grenade`  | Explosive                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `name`          | `Frag grenade`                                                                                   |
| `delivery`      | `thrown`                                                                                         |
| `range`         | `15`                                                                                             |
| `release_time`  | `50`                                                                                             |
| `flight_time`   | `8`                                                                                              |
| `fuse`          | `60`                                                                                             |
| `breach_radius` | `1.15`                                                                                           |
| `blast_radius`  | `3.5`                                                                                            |
| `damage`        | `40`                                                                                             |
| `stun`          | `17`                                                                                             |
| `weight`        | `0.4`                                                                                            |
| `blast`         | `frag`                                                                                           |
| `combat_rating` | `130`                                                                                            |
| `price`         | `10`                                                                                             |
| `unlocked_by`   | `["interrogate_red_dawn_soldier","interrogate_exalt_soldier","interrogate_black_lotus_soldier"]` |

See also: [Equipment and Storage](#equipment-and-storage) · [Throwing accuracy](#throwing-accuracy)

### Incendiary grenade

Source: `content/compendium/compendium_articles/incendiary_grenade_article.yaml`

A thrown grenade that bursts as it lands and sets the ground on fire. The flames burn for a while and harm whoever stands in them, so it drives people out of a corner and closes a way.

| `incendiary_grenade` | Explosive            |
| -------------------- | -------------------- |
| `name`               | `Incendiary grenade` |
| `delivery`           | `thrown`             |
| `range`              | `15`                 |
| `release_time`       | `50`                 |
| `flight_time`        | `8`                  |
| `fuse`               | `0`                  |
| `breach_radius`      | `0.75`               |
| `blast_radius`       | `1.5`                |
| `damage`             | `12`                 |
| `burn_radius`        | `2.4`                |
| `burn_time`          | `700`                |
| `weight`             | `0.6`                |
| `blast`              | `incendiary`         |
| `combat_rating`      | `115`                |
| `price`              | `20`                 |
| `unlocked_by`        | `[]`                 |

See also: [Equipment and Storage](#equipment-and-storage) · [Throwing accuracy](#throwing-accuracy)

### Rocket

Source: `content/compendium/compendium_articles/rocket_article.yaml`

Launched from the shoulder, it flies fast and straight, far beyond the reach of any throw, and bursts on the first thing in its way. It opens a wall wide enough to walk through, and with its launcher it is heavy to carry.

| `rocket`        | Explosive  |
| --------------- | ---------- |
| `name`          | `Rocket`   |
| `delivery`      | `launched` |
| `range`         | `40`       |
| `release_time`  | `80`       |
| `flight_time`   | `2`        |
| `fuse`          | `0`        |
| `breach_radius` | `1.9`      |
| `blast_radius`  | `3.5`      |
| `damage`        | `60`       |
| `stun`          | `25`       |
| `weight`        | `6`        |
| `blast`         | `rocket`   |
| `combat_rating` | `130`      |
| `price`         | `120`      |
| `unlocked_by`   | `[]`       |

See also: [Equipment and Storage](#equipment-and-storage)

### Stun grenade

Source: `content/compendium/compendium_articles/stun_grenade_article.yaml`

A blinding and deafening grenade that wounds nobody. Whoever is close to it, friend or not, falls unconscious for a while, and the more [Health](#health) somebody has left, the less it does to them.

| `stun_grenade`  | Explosive      |
| --------------- | -------------- |
| `name`          | `Stun grenade` |
| `delivery`      | `thrown`       |
| `range`         | `15`           |
| `release_time`  | `50`           |
| `flight_time`   | `8`            |
| `fuse`          | `15`           |
| `breach_radius` | `0`            |
| `blast_radius`  | `4.5`          |
| `damage`        | `0`            |
| `stun`          | `75`           |
| `weight`        | `0.3`          |
| `blast`         | `flash`        |
| `combat_rating` | `110`          |
| `price`         | `8`            |
| `unlocked_by`   | `[]`           |

See also: [Equipment and Storage](#equipment-and-storage) · [Throwing accuracy](#throwing-accuracy)

## Subject articles: FactionArchetype

### Black Lotus

Source: `content/compendium/compendium_articles/black_lotus_article.yaml`

A ruthless cult that trades in fear and silence. Follow its members up the chain to its headquarters and its leader, and a final [operation](#faction-operations) ends Black Lotus for good.

| `black_lotus`         | FactionArchetype |
| --------------------- | ---------------- |
| `name`                | `Black Lotus`    |
| `initial_lasts_turns` | `[10,20]`        |

### Exalt

Source: `content/compendium/compendium_articles/exalt_article.yaml`

A secretive cult that hides behind charity and patronage while it buys influence. Follow its members up the chain to its headquarters and its leader, and a final [operation](#faction-operations) ends Exalt for good.

| `exalt`               | FactionArchetype |
| --------------------- | ---------------- |
| `name`                | `Exalt`          |
| `initial_lasts_turns` | `[5,15]`         |

### Red Dawn

Source: `content/compendium/compendium_articles/red_dawn_article.yaml`

A violent cult that recruits in the shadows and grows bolder the longer it is left alone. Follow its members up the chain to its headquarters and its leader, and a final [operation](#faction-operations) ends Red Dawn for good.

| `red_dawn`            | FactionArchetype |
| --------------------- | ---------------- |
| `name`                | `Red Dawn`       |
| `initial_lasts_turns` | `[0,0]`          |

## Subject articles: Lead

### Black Lotus profile

Source: `content/compendium/compendium_articles/black_lotus_profile_article.yaml`

Scraps of testimony and surveillance come together into a picture of how [Black Lotus](#black-lotus) is organized and where it hides.

| `black_lotus_profile` | Lead                                                                 |
| --------------------- | -------------------------------------------------------------------- |
| `name`                | `Black Lotus profile`                                                |
| `description`         | `Compile what is known of Black Lotus into an intelligence profile.` |
| `faction`             | `black_lotus`                                                        |
| `required_progress`   | `5`                                                                  |
| `discovered_when`     | `{"lead_completed":"interrogate_black_lotus_member"}`                |

### Contracting opportunities

Source: `content/compendium/compendium_articles/contracting_opportunities_article.yaml`

Before your [Agents](#agents) can earn their keep, someone has to find out who will pay for their skills, and who can be trusted to keep quiet.

| `contracting_opportunities` | Lead                                                                      |
| --------------------------- | ------------------------------------------------------------------------- |
| `name`                      | `Contracting opportunities`                                               |
| `description`               | `Find clients who will pay for the Agency's skills and ask no questions.` |
| `required_progress`         | `3`                                                                       |
| `on_completion`             | `[{"unlock_contracting":true}]`                                           |

### Criminal organizations

Source: `content/compendium/compendium_articles/criminal_organizations_article.yaml`

Crime and cults feed on each other. Follow the criminals and they will [lead](#leads) you to the cults.

| `criminal_organizations` | Lead                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `name`                   | `Criminal organizations`                                                           |
| `description`            | `Investigate local criminal organizations to find their connections to the cults.` |
| `required_progress`      | `5`                                                                                |

### Exalt profile

Source: `content/compendium/compendium_articles/exalt_profile_article.yaml`

Scraps of testimony and surveillance come together into a picture of how [Exalt](#exalt) is organized and where it hides.

| `exalt_profile`     | Lead                                                           |
| ------------------- | -------------------------------------------------------------- |
| `name`              | `Exalt profile`                                                |
| `description`       | `Compile what is known of Exalt into an intelligence profile.` |
| `faction`           | `exalt`                                                        |
| `required_progress` | `5`                                                            |
| `discovered_when`   | `{"lead_completed":"interrogate_exalt_member"}`                |

### Interrogate Black Lotus commander

Source: `content/compendium/compendium_articles/interrogate_black_lotus_commander_article.yaml`

A [commander](#commander) commands whole cells and knows where the cult's regional stronghold lies.

| `interrogate_black_lotus_commander` | Lead                                                     |
| ----------------------------------- | -------------------------------------------------------- |
| `name`                              | `Interrogate Black Lotus commander`                      |
| `description`                       | `Extract what the captured Black Lotus commander knows.` |
| `faction`                           | `black_lotus`                                            |
| `required_progress`                 | `20`                                                     |
| `discovered_when`                   | `{"mission_won_with_enemy":"commander"}`                 |

### Interrogate Black Lotus cult leader

Source: `content/compendium/compendium_articles/interrogate_black_lotus_cult_leader_article.yaml`

The leader is finally in your hands. What the leader knows is enough to bring the whole cult down.

| `interrogate_black_lotus_cult_leader` | Lead                                                       |
| ------------------------------------- | ---------------------------------------------------------- |
| `name`                                | `Interrogate Black Lotus cult leader`                      |
| `description`                         | `Extract what the captured Black Lotus cult leader knows.` |
| `faction`                             | `black_lotus`                                              |
| `required_progress`                   | `40`                                                       |
| `discovered_when`                     | `{"mission_won_with_enemy":"cult_leader"}`                 |

### Interrogate Black Lotus handler

Source: `content/compendium/compendium_articles/interrogate_black_lotus_handler_article.yaml`

[Handlers](#handler) run the members in the field. This one knows where the cult keeps its next base.

| `interrogate_black_lotus_handler` | Lead                                                   |
| --------------------------------- | ------------------------------------------------------ |
| `name`                            | `Interrogate Black Lotus handler`                      |
| `description`                     | `Extract what the captured Black Lotus handler knows.` |
| `faction`                         | `black_lotus`                                          |
| `required_progress`               | `5`                                                    |
| `discovered_when`                 | `{"mission_won_with_enemy":"handler"}`                 |

### Interrogate Black Lotus high commander

Source: `content/compendium/compendium_articles/interrogate_black_lotus_high_commander_article.yaml`

Only the [cult leader](#cult-leader) outranks a [high commander](#high-commander). This one knows where the leader hides.

| `interrogate_black_lotus_high_commander` | Lead                                                          |
| ---------------------------------------- | ------------------------------------------------------------- |
| `name`                                   | `Interrogate Black Lotus high commander`                      |
| `description`                            | `Extract what the captured Black Lotus high commander knows.` |
| `faction`                                | `black_lotus`                                                 |
| `required_progress`                      | `30`                                                          |
| `discovered_when`                        | `{"mission_won_with_enemy":"high_commander"}`                 |

### Interrogate Black Lotus lieutenant

Source: `content/compendium/compendium_articles/interrogate_black_lotus_lieutenant_article.yaml`

A [Lieutenant](#lieutenant) taken alive. This officer knows where the cult moves its arms and [money](#money-and-funding).

| `interrogate_black_lotus_lieutenant` | Lead                                                      |
| ------------------------------------ | --------------------------------------------------------- |
| `name`                               | `Interrogate Black Lotus lieutenant`                      |
| `description`                        | `Extract what the captured Black Lotus lieutenant knows.` |
| `faction`                            | `black_lotus`                                             |
| `required_progress`                  | `10`                                                      |
| `discovered_when`                    | `{"mission_won_with_enemy":"lieutenant"}`                 |

### Interrogate Black Lotus member

Source: `content/compendium/compendium_articles/interrogate_black_lotus_member_article.yaml`

The captured member is in custody and frightened. Patient questioning may reveal who gives the orders.

| `interrogate_black_lotus_member` | Lead                                                  |
| -------------------------------- | ----------------------------------------------------- |
| `name`                           | `Interrogate Black Lotus member`                      |
| `description`                    | `Extract what the captured Black Lotus member knows.` |
| `faction`                        | `black_lotus`                                         |
| `required_progress`              | `3`                                                   |
| `discovered_when`                | `{"mission_won":"apprehend_member"}`                  |

### Interrogate Black Lotus soldier

Source: `content/compendium/compendium_articles/interrogate_black_lotus_soldier_article.yaml`

A [Soldier](#soldier) taken alive. Nobody told them what the cult is planning, but they know where it gets what it fights with.

| `interrogate_black_lotus_soldier` | Lead                                                   |
| --------------------------------- | ------------------------------------------------------ |
| `name`                            | `Interrogate Black Lotus soldier`                      |
| `description`                     | `Extract what the captured Black Lotus soldier knows.` |
| `faction`                         | `black_lotus`                                          |
| `required_progress`               | `7`                                                    |
| `discovered_when`                 | `{"mission_won_with_enemy":"soldier"}`                 |

### Interrogate Exalt commander

Source: `content/compendium/compendium_articles/interrogate_exalt_commander_article.yaml`

A [commander](#commander) commands whole cells and knows where the cult's regional stronghold lies.

| `interrogate_exalt_commander` | Lead                                               |
| ----------------------------- | -------------------------------------------------- |
| `name`                        | `Interrogate Exalt commander`                      |
| `description`                 | `Extract what the captured Exalt commander knows.` |
| `faction`                     | `exalt`                                            |
| `required_progress`           | `20`                                               |
| `discovered_when`             | `{"mission_won_with_enemy":"commander"}`           |

### Interrogate Exalt cult leader

Source: `content/compendium/compendium_articles/interrogate_exalt_cult_leader_article.yaml`

The leader is finally in your hands. What the leader knows is enough to bring the whole cult down.

| `interrogate_exalt_cult_leader` | Lead                                                 |
| ------------------------------- | ---------------------------------------------------- |
| `name`                          | `Interrogate Exalt cult leader`                      |
| `description`                   | `Extract what the captured Exalt cult leader knows.` |
| `faction`                       | `exalt`                                              |
| `required_progress`             | `40`                                                 |
| `discovered_when`               | `{"mission_won_with_enemy":"cult_leader"}`           |

### Interrogate Exalt handler

Source: `content/compendium/compendium_articles/interrogate_exalt_handler_article.yaml`

[Handlers](#handler) run the members in the field. This one knows where the cult keeps its next base.

| `interrogate_exalt_handler` | Lead                                             |
| --------------------------- | ------------------------------------------------ |
| `name`                      | `Interrogate Exalt handler`                      |
| `description`               | `Extract what the captured Exalt handler knows.` |
| `faction`                   | `exalt`                                          |
| `required_progress`         | `5`                                              |
| `discovered_when`           | `{"mission_won_with_enemy":"handler"}`           |

### Interrogate Exalt high commander

Source: `content/compendium/compendium_articles/interrogate_exalt_high_commander_article.yaml`

Only the [cult leader](#cult-leader) outranks a [high commander](#high-commander). This one knows where the leader hides.

| `interrogate_exalt_high_commander` | Lead                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| `name`                             | `Interrogate Exalt high commander`                      |
| `description`                      | `Extract what the captured Exalt high commander knows.` |
| `faction`                          | `exalt`                                                 |
| `required_progress`                | `30`                                                    |
| `discovered_when`                  | `{"mission_won_with_enemy":"high_commander"}`           |

### Interrogate Exalt lieutenant

Source: `content/compendium/compendium_articles/interrogate_exalt_lieutenant_article.yaml`

A [Lieutenant](#lieutenant) taken alive. This officer knows where the cult moves its arms and [money](#money-and-funding).

| `interrogate_exalt_lieutenant` | Lead                                                |
| ------------------------------ | --------------------------------------------------- |
| `name`                         | `Interrogate Exalt lieutenant`                      |
| `description`                  | `Extract what the captured Exalt lieutenant knows.` |
| `faction`                      | `exalt`                                             |
| `required_progress`            | `10`                                                |
| `discovered_when`              | `{"mission_won_with_enemy":"lieutenant"}`           |

### Interrogate Exalt member

Source: `content/compendium/compendium_articles/interrogate_exalt_member_article.yaml`

The captured member is in custody and frightened. Patient questioning may reveal who gives the orders.

| `interrogate_exalt_member` | Lead                                            |
| -------------------------- | ----------------------------------------------- |
| `name`                     | `Interrogate Exalt member`                      |
| `description`              | `Extract what the captured Exalt member knows.` |
| `faction`                  | `exalt`                                         |
| `required_progress`        | `3`                                             |
| `discovered_when`          | `{"mission_won":"apprehend_member"}`            |

### Interrogate Exalt soldier

Source: `content/compendium/compendium_articles/interrogate_exalt_soldier_article.yaml`

A [Soldier](#soldier) taken alive. Nobody told them what the cult is planning, but they know where it gets what it fights with.

| `interrogate_exalt_soldier` | Lead                                             |
| --------------------------- | ------------------------------------------------ |
| `name`                      | `Interrogate Exalt soldier`                      |
| `description`               | `Extract what the captured Exalt soldier knows.` |
| `faction`                   | `exalt`                                          |
| `required_progress`         | `7`                                              |
| `discovered_when`           | `{"mission_won_with_enemy":"soldier"}`           |

### Interrogate Red Dawn commander

Source: `content/compendium/compendium_articles/interrogate_red_dawn_commander_article.yaml`

A [commander](#commander) commands whole cells and knows where the cult's regional stronghold lies.

| `interrogate_red_dawn_commander` | Lead                                                  |
| -------------------------------- | ----------------------------------------------------- |
| `name`                           | `Interrogate Red Dawn commander`                      |
| `description`                    | `Extract what the captured Red Dawn commander knows.` |
| `faction`                        | `red_dawn`                                            |
| `required_progress`              | `20`                                                  |
| `discovered_when`                | `{"mission_won_with_enemy":"commander"}`              |

### Interrogate Red Dawn cult leader

Source: `content/compendium/compendium_articles/interrogate_red_dawn_cult_leader_article.yaml`

The leader is finally in your hands. What the leader knows is enough to bring the whole cult down.

| `interrogate_red_dawn_cult_leader` | Lead                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| `name`                             | `Interrogate Red Dawn cult leader`                      |
| `description`                      | `Extract what the captured Red Dawn cult leader knows.` |
| `faction`                          | `red_dawn`                                              |
| `required_progress`                | `40`                                                    |
| `discovered_when`                  | `{"mission_won_with_enemy":"cult_leader"}`              |

### Interrogate Red Dawn handler

Source: `content/compendium/compendium_articles/interrogate_red_dawn_handler_article.yaml`

[Handlers](#handler) run the members in the field. This one knows where the cult keeps its next base.

| `interrogate_red_dawn_handler` | Lead                                                |
| ------------------------------ | --------------------------------------------------- |
| `name`                         | `Interrogate Red Dawn handler`                      |
| `description`                  | `Extract what the captured Red Dawn handler knows.` |
| `faction`                      | `red_dawn`                                          |
| `required_progress`            | `5`                                                 |
| `discovered_when`              | `{"mission_won_with_enemy":"handler"}`              |

### Interrogate Red Dawn high commander

Source: `content/compendium/compendium_articles/interrogate_red_dawn_high_commander_article.yaml`

Only the [cult leader](#cult-leader) outranks a [high commander](#high-commander). This one knows where the leader hides.

| `interrogate_red_dawn_high_commander` | Lead                                                       |
| ------------------------------------- | ---------------------------------------------------------- |
| `name`                                | `Interrogate Red Dawn high commander`                      |
| `description`                         | `Extract what the captured Red Dawn high commander knows.` |
| `faction`                             | `red_dawn`                                                 |
| `required_progress`                   | `30`                                                       |
| `discovered_when`                     | `{"mission_won_with_enemy":"high_commander"}`              |

### Interrogate Red Dawn lieutenant

Source: `content/compendium/compendium_articles/interrogate_red_dawn_lieutenant_article.yaml`

A [Lieutenant](#lieutenant) taken alive. This officer knows where the cult moves its arms and [money](#money-and-funding).

| `interrogate_red_dawn_lieutenant` | Lead                                                   |
| --------------------------------- | ------------------------------------------------------ |
| `name`                            | `Interrogate Red Dawn lieutenant`                      |
| `description`                     | `Extract what the captured Red Dawn lieutenant knows.` |
| `faction`                         | `red_dawn`                                             |
| `required_progress`               | `10`                                                   |
| `discovered_when`                 | `{"mission_won_with_enemy":"lieutenant"}`              |

### Interrogate Red Dawn member

Source: `content/compendium/compendium_articles/interrogate_red_dawn_member_article.yaml`

The captured member is in custody and frightened. Patient questioning may reveal who gives the orders.

| `interrogate_red_dawn_member` | Lead                                               |
| ----------------------------- | -------------------------------------------------- |
| `name`                        | `Interrogate Red Dawn member`                      |
| `description`                 | `Extract what the captured Red Dawn member knows.` |
| `faction`                     | `red_dawn`                                         |
| `required_progress`           | `3`                                                |
| `discovered_when`             | `{"mission_won":"apprehend_member"}`               |

### Interrogate Red Dawn soldier

Source: `content/compendium/compendium_articles/interrogate_red_dawn_soldier_article.yaml`

A [Soldier](#soldier) taken alive. Nobody told them what the cult is planning, but they know where it gets what it fights with.

| `interrogate_red_dawn_soldier` | Lead                                                |
| ------------------------------ | --------------------------------------------------- |
| `name`                         | `Interrogate Red Dawn soldier`                      |
| `description`                  | `Extract what the captured Red Dawn soldier knows.` |
| `faction`                      | `red_dawn`                                          |
| `required_progress`            | `7`                                                 |
| `discovered_when`              | `{"mission_won_with_enemy":"soldier"}`              |

### Locate Black Lotus HQ

Source: `content/compendium/compendium_articles/locate_black_lotus_hq_article.yaml`

Everything the [high commander](#high-commander) revealed points to the headquarters of [Black Lotus](#black-lotus) itself.

| `locate_black_lotus_hq` | Lead                                                          |
| ----------------------- | ------------------------------------------------------------- |
| `name`                  | `Locate Black Lotus HQ`                                       |
| `description`           | `Learn where the leader of Black Lotus hides.`                |
| `faction`               | `black_lotus`                                                 |
| `required_progress`     | `80`                                                          |
| `discovered_when`       | `{"lead_completed":"interrogate_black_lotus_high_commander"}` |
| `on_completion`         | `[{"create_mission_site":"raid_hq"}]`                         |

### Locate Black Lotus logistics hub

Source: `content/compendium/compendium_articles/locate_black_lotus_logistics_hub_article.yaml`

Arms, [money](#money-and-funding) and people all pass through one hub. Cut it and the cult will starve.

| `locate_black_lotus_logistics_hub` | Lead                                                           |
| ---------------------------------- | -------------------------------------------------------------- |
| `name`                             | `Locate Black Lotus logistics hub`                             |
| `description`                      | `Find the hub through which Black Lotus moves arms and money.` |
| `faction`                          | `black_lotus`                                                  |
| `required_progress`                | `30`                                                           |
| `discovered_when`                  | `{"lead_completed":"interrogate_black_lotus_lieutenant"}`      |
| `investigate_again`                | `always`                                                       |
| `on_completion`                    | `[{"create_mission_site":"raid_logistics_hub"}]`               |

### Locate Black Lotus member

Source: `content/compendium/compendium_articles/locate_black_lotus_member_article.yaml`

The first thread to pull: find a [Black Lotus](#black-lotus) member who can be brought in for questioning.

| `locate_black_lotus_member` | Lead                                                |
| --------------------------- | --------------------------------------------------- |
| `name`                      | `Locate Black Lotus member`                         |
| `description`               | `Track down a Black Lotus member for apprehension.` |
| `faction`                   | `black_lotus`                                       |
| `required_progress`         | `5`                                                 |
| `discovered_when`           | `{"lead_completed":"criminal_organizations"}`       |
| `investigate_again`         | `always`                                            |
| `on_completion`             | `[{"create_mission_site":"apprehend_member"}]`      |

### Locate Black Lotus outpost

Source: `content/compendium/compendium_articles/locate_black_lotus_outpost_article.yaml`

The [handler](#handler)'s reports [lead](#leads) to a small fortified base where the cult gathers its people.

| `locate_black_lotus_outpost` | Lead                                                    |
| ---------------------------- | ------------------------------------------------------- |
| `name`                       | `Locate Black Lotus outpost`                            |
| `description`                | `Trace the handler's reports to a Black Lotus outpost.` |
| `faction`                    | `black_lotus`                                           |
| `required_progress`          | `20`                                                    |
| `discovered_when`            | `{"lead_completed":"interrogate_black_lotus_handler"}`  |
| `investigate_again`          | `always`                                                |
| `on_completion`              | `[{"create_mission_site":"raid_outpost"}]`              |

### Locate Black Lotus regional stronghold

Source: `content/compendium/compendium_articles/locate_black_lotus_regional_stronghold_article.yaml`

The [commander](#commander) has given up a fortress where a [high commander](#high-commander) rules a whole region.

| `locate_black_lotus_regional_stronghold` | Lead                                                               |
| ---------------------------------------- | ------------------------------------------------------------------ |
| `name`                                   | `Locate Black Lotus regional stronghold`                           |
| `description`                            | `Find the stronghold from which Black Lotus holds a whole region.` |
| `faction`                                | `black_lotus`                                                      |
| `required_progress`                      | `50`                                                               |
| `discovered_when`                        | `{"lead_completed":"interrogate_black_lotus_commander"}`           |
| `investigate_again`                      | `always`                                                           |
| `on_completion`                          | `[{"create_mission_site":"raid_regional_stronghold"}]`             |

### Locate Black Lotus safehouse

Source: `content/compendium/compendium_articles/locate_black_lotus_safehouse_article.yaml`

The profile of [Black Lotus](#black-lotus) points to a place it uses to hide people and supplies. Somewhere in the city, Black Lotus keeps a safehouse.

| `locate_black_lotus_safehouse` | Lead                                                         |
| ------------------------------ | ------------------------------------------------------------ |
| `name`                         | `Locate Black Lotus safehouse`                               |
| `description`                  | `Use the Black Lotus profile to find one of its safehouses.` |
| `faction`                      | `black_lotus`                                                |
| `required_progress`            | `10`                                                         |
| `discovered_when`              | `{"lead_completed":"black_lotus_profile"}`                   |
| `investigate_again`            | `always`                                                     |
| `on_completion`                | `[{"create_mission_site":"raid_safehouse"}]`                 |

### Locate Exalt HQ

Source: `content/compendium/compendium_articles/locate_exalt_hq_article.yaml`

Everything the [high commander](#high-commander) revealed points to the headquarters of [Exalt](#exalt) itself.

| `locate_exalt_hq`   | Lead                                                    |
| ------------------- | ------------------------------------------------------- |
| `name`              | `Locate Exalt HQ`                                       |
| `description`       | `Learn where the leader of Exalt hides.`                |
| `faction`           | `exalt`                                                 |
| `required_progress` | `80`                                                    |
| `discovered_when`   | `{"lead_completed":"interrogate_exalt_high_commander"}` |
| `on_completion`     | `[{"create_mission_site":"raid_hq"}]`                   |

### Locate Exalt logistics hub

Source: `content/compendium/compendium_articles/locate_exalt_logistics_hub_article.yaml`

Arms, [money](#money-and-funding) and people all pass through one hub. Cut it and the cult will starve.

| `locate_exalt_logistics_hub` | Lead                                                     |
| ---------------------------- | -------------------------------------------------------- |
| `name`                       | `Locate Exalt logistics hub`                             |
| `description`                | `Find the hub through which Exalt moves arms and money.` |
| `faction`                    | `exalt`                                                  |
| `required_progress`          | `30`                                                     |
| `discovered_when`            | `{"lead_completed":"interrogate_exalt_lieutenant"}`      |
| `investigate_again`          | `always`                                                 |
| `on_completion`              | `[{"create_mission_site":"raid_logistics_hub"}]`         |

### Locate Exalt member

Source: `content/compendium/compendium_articles/locate_exalt_member_article.yaml`

The first thread to pull: find an [Exalt](#exalt) member who can be brought in for questioning.

| `locate_exalt_member` | Lead                                           |
| --------------------- | ---------------------------------------------- |
| `name`                | `Locate Exalt member`                          |
| `description`         | `Track down an Exalt member for apprehension.` |
| `faction`             | `exalt`                                        |
| `required_progress`   | `5`                                            |
| `discovered_when`     | `{"lead_completed":"criminal_organizations"}`  |
| `investigate_again`   | `always`                                       |
| `on_completion`       | `[{"create_mission_site":"apprehend_member"}]` |

### Locate Exalt outpost

Source: `content/compendium/compendium_articles/locate_exalt_outpost_article.yaml`

The [handler](#handler)'s reports [lead](#leads) to a small fortified base where the cult gathers its people.

| `locate_exalt_outpost` | Lead                                               |
| ---------------------- | -------------------------------------------------- |
| `name`                 | `Locate Exalt outpost`                             |
| `description`          | `Trace the handler's reports to an Exalt outpost.` |
| `faction`              | `exalt`                                            |
| `required_progress`    | `20`                                               |
| `discovered_when`      | `{"lead_completed":"interrogate_exalt_handler"}`   |
| `investigate_again`    | `always`                                           |
| `on_completion`        | `[{"create_mission_site":"raid_outpost"}]`         |

### Locate Exalt regional stronghold

Source: `content/compendium/compendium_articles/locate_exalt_regional_stronghold_article.yaml`

The [commander](#commander) has given up a fortress where a [high commander](#high-commander) rules a whole region.

| `locate_exalt_regional_stronghold` | Lead                                                         |
| ---------------------------------- | ------------------------------------------------------------ |
| `name`                             | `Locate Exalt regional stronghold`                           |
| `description`                      | `Find the stronghold from which Exalt holds a whole region.` |
| `faction`                          | `exalt`                                                      |
| `required_progress`                | `50`                                                         |
| `discovered_when`                  | `{"lead_completed":"interrogate_exalt_commander"}`           |
| `investigate_again`                | `always`                                                     |
| `on_completion`                    | `[{"create_mission_site":"raid_regional_stronghold"}]`       |

### Locate Exalt safehouse

Source: `content/compendium/compendium_articles/locate_exalt_safehouse_article.yaml`

The profile of [Exalt](#exalt) points to a place it uses to hide people and supplies. Somewhere in the city, Exalt keeps a safehouse.

| `locate_exalt_safehouse` | Lead                                                   |
| ------------------------ | ------------------------------------------------------ |
| `name`                   | `Locate Exalt safehouse`                               |
| `description`            | `Use the Exalt profile to find one of its safehouses.` |
| `faction`                | `exalt`                                                |
| `required_progress`      | `10`                                                   |
| `discovered_when`        | `{"lead_completed":"exalt_profile"}`                   |
| `investigate_again`      | `always`                                               |
| `on_completion`          | `[{"create_mission_site":"raid_safehouse"}]`           |

### Locate Red Dawn HQ

Source: `content/compendium/compendium_articles/locate_red_dawn_hq_article.yaml`

Everything the [high commander](#high-commander) revealed points to the headquarters of [Red Dawn](#red-dawn) itself.

| `locate_red_dawn_hq` | Lead                                                       |
| -------------------- | ---------------------------------------------------------- |
| `name`               | `Locate Red Dawn HQ`                                       |
| `description`        | `Learn where the leader of Red Dawn hides.`                |
| `faction`            | `red_dawn`                                                 |
| `required_progress`  | `80`                                                       |
| `discovered_when`    | `{"lead_completed":"interrogate_red_dawn_high_commander"}` |
| `on_completion`      | `[{"create_mission_site":"raid_hq"}]`                      |

### Locate Red Dawn logistics hub

Source: `content/compendium/compendium_articles/locate_red_dawn_logistics_hub_article.yaml`

Arms, [money](#money-and-funding) and people all pass through one hub. Cut it and the cult will starve.

| `locate_red_dawn_logistics_hub` | Lead                                                        |
| ------------------------------- | ----------------------------------------------------------- |
| `name`                          | `Locate Red Dawn logistics hub`                             |
| `description`                   | `Find the hub through which Red Dawn moves arms and money.` |
| `faction`                       | `red_dawn`                                                  |
| `required_progress`             | `30`                                                        |
| `discovered_when`               | `{"lead_completed":"interrogate_red_dawn_lieutenant"}`      |
| `investigate_again`             | `always`                                                    |
| `on_completion`                 | `[{"create_mission_site":"raid_logistics_hub"}]`            |

### Locate Red Dawn member

Source: `content/compendium/compendium_articles/locate_red_dawn_member_article.yaml`

The first thread to pull: find a [Red Dawn](#red-dawn) member who can be brought in for questioning.

| `locate_red_dawn_member` | Lead                                             |
| ------------------------ | ------------------------------------------------ |
| `name`                   | `Locate Red Dawn member`                         |
| `description`            | `Track down a Red Dawn member for apprehension.` |
| `faction`                | `red_dawn`                                       |
| `required_progress`      | `5`                                              |
| `discovered_when`        | `{"lead_completed":"criminal_organizations"}`    |
| `investigate_again`      | `always`                                         |
| `on_completion`          | `[{"create_mission_site":"apprehend_member"}]`   |

### Locate Red Dawn outpost

Source: `content/compendium/compendium_articles/locate_red_dawn_outpost_article.yaml`

The [handler](#handler)'s reports [lead](#leads) to a small fortified base where the cult gathers its people.

| `locate_red_dawn_outpost` | Lead                                                 |
| ------------------------- | ---------------------------------------------------- |
| `name`                    | `Locate Red Dawn outpost`                            |
| `description`             | `Trace the handler's reports to a Red Dawn outpost.` |
| `faction`                 | `red_dawn`                                           |
| `required_progress`       | `20`                                                 |
| `discovered_when`         | `{"lead_completed":"interrogate_red_dawn_handler"}`  |
| `investigate_again`       | `always`                                             |
| `on_completion`           | `[{"create_mission_site":"raid_outpost"}]`           |

### Locate Red Dawn regional stronghold

Source: `content/compendium/compendium_articles/locate_red_dawn_regional_stronghold_article.yaml`

The [commander](#commander) has given up a fortress where a [high commander](#high-commander) rules a whole region.

| `locate_red_dawn_regional_stronghold` | Lead                                                            |
| ------------------------------------- | --------------------------------------------------------------- |
| `name`                                | `Locate Red Dawn regional stronghold`                           |
| `description`                         | `Find the stronghold from which Red Dawn holds a whole region.` |
| `faction`                             | `red_dawn`                                                      |
| `required_progress`                   | `50`                                                            |
| `discovered_when`                     | `{"lead_completed":"interrogate_red_dawn_commander"}`           |
| `investigate_again`                   | `always`                                                        |
| `on_completion`                       | `[{"create_mission_site":"raid_regional_stronghold"}]`          |

### Locate Red Dawn safehouse

Source: `content/compendium/compendium_articles/locate_red_dawn_safehouse_article.yaml`

The profile of [Red Dawn](#red-dawn) points to a place it uses to hide people and supplies. Somewhere in the city, Red Dawn keeps a safehouse.

| `locate_red_dawn_safehouse` | Lead                                                      |
| --------------------------- | --------------------------------------------------------- |
| `name`                      | `Locate Red Dawn safehouse`                               |
| `description`               | `Use the Red Dawn profile to find one of its safehouses.` |
| `faction`                   | `red_dawn`                                                |
| `required_progress`         | `10`                                                      |
| `discovered_when`           | `{"lead_completed":"red_dawn_profile"}`                   |
| `investigate_again`         | `always`                                                  |
| `on_completion`             | `[{"create_mission_site":"raid_safehouse"}]`              |

### Peace on Earth

Source: `content/compendium/compendium_articles/peace_on_earth_article.yaml`

Every cult is gone. One last [operation](#faction-operations) remains, and it will decide whether the peace lasts.

| `peace_on_earth` | Lead |
| --- | --- |
| `name` | `Peace on Earth` |
| `description` | `With every cult terminated, coordinate the final operation that secures a lasting peace.` |
| `required_progress` | `30` |
| `discovered_when` | `{"all":[{"lead_completed":"terminate_red_dawn"},{"lead_completed":"terminate_exalt"},{"lead_completed":"terminate_black_lotus"}]}` |
| `on_completion` | `[{"win_campaign":true}]` |

### Red Dawn profile

Source: `content/compendium/compendium_articles/red_dawn_profile_article.yaml`

Scraps of testimony and surveillance come together into a picture of how [Red Dawn](#red-dawn) is organized and where it hides.

| `red_dawn_profile`  | Lead                                                              |
| ------------------- | ----------------------------------------------------------------- |
| `name`              | `Red Dawn profile`                                                |
| `description`       | `Compile what is known of Red Dawn into an intelligence profile.` |
| `faction`           | `red_dawn`                                                        |
| `required_progress` | `5`                                                               |
| `discovered_when`   | `{"lead_completed":"interrogate_red_dawn_member"}`                |

### Terminate Black Lotus

Source: `content/compendium/compendium_articles/terminate_black_lotus_article.yaml`

With the leader's secrets in hand, strike every remaining part of the cult at once and end it for good.

| `terminate_black_lotus` | Lead                                                       |
| ----------------------- | ---------------------------------------------------------- |
| `name`                  | `Terminate Black Lotus`                                    |
| `description`           | `Run the final operation that ends Black Lotus for good.`  |
| `faction`               | `black_lotus`                                              |
| `required_progress`     | `30`                                                       |
| `discovered_when`       | `{"lead_completed":"interrogate_black_lotus_cult_leader"}` |
| `on_completion`         | `[{"eliminate_faction":true}]`                             |

### Terminate Exalt

Source: `content/compendium/compendium_articles/terminate_exalt_article.yaml`

With the leader's secrets in hand, strike every remaining part of the cult at once and end it for good.

| `terminate_exalt`   | Lead                                                 |
| ------------------- | ---------------------------------------------------- |
| `name`              | `Terminate Exalt`                                    |
| `description`       | `Run the final operation that ends Exalt for good.`  |
| `faction`           | `exalt`                                              |
| `required_progress` | `30`                                                 |
| `discovered_when`   | `{"lead_completed":"interrogate_exalt_cult_leader"}` |
| `on_completion`     | `[{"eliminate_faction":true}]`                       |

### Terminate Red Dawn

Source: `content/compendium/compendium_articles/terminate_red_dawn_article.yaml`

With the leader's secrets in hand, strike every remaining part of the cult at once and end it for good.

| `terminate_red_dawn` | Lead                                                    |
| -------------------- | ------------------------------------------------------- |
| `name`               | `Terminate Red Dawn`                                    |
| `description`        | `Run the final operation that ends Red Dawn for good.`  |
| `faction`            | `red_dawn`                                              |
| `required_progress`  | `30`                                                    |
| `discovered_when`    | `{"lead_completed":"interrogate_red_dawn_cult_leader"}` |
| `on_completion`      | `[{"eliminate_faction":true}]`                          |

## Subject articles: MissionSiteArchetype

### Apprehend member

Source: `content/compendium/compendium_articles/apprehend_member_article.yaml`

A cult member has been found, lightly guarded. Bring the member in before the trail goes cold.

| `apprehend_member` | MissionSiteArchetype           |
| ------------------ | ------------------------------ |
| `kind`             | `initiative`                   |
| `name`             | `Apprehend member`             |
| `first_win_phrase` | `first apprehension`           |
| `expires_in_turns` | `3`                            |
| `combat_map`       | `motel`                        |
| `team_limit`       | `12`                           |
| `enemies`          | `{"initiate":2,"operative":1}` |
| `on_win`           | `[{"money":50}]`               |

### Counter civilian terror

Source: `content/compendium/compendium_articles/counter_civilian_terror_article.yaml`

A cult is bringing terror to the streets of a city. End it before the city breaks.

| `counter_civilian_terror` | MissionSiteArchetype |
| --- | --- |
| `kind` | `response` |
| `name` | `Counter civilian terror` |
| `operation_level` | `4` |
| `expires_in_turns` | `1` |
| `combat_map` | `city_centre` |
| `team_limit` | `80` |
| `enemies` | `{"initiate":30,"operative":24,"soldier":16,"elite":2,"handler":10,"lieutenant":4,"commander":1}` |

### Defend against HQ assault

Source: `content/compendium/compendium_articles/defend_against_hq_assault_article.yaml`

A cult has found your headquarters and is coming with everything it has. If the headquarters falls, the Campaign is lost.

| `defend_against_hq_assault` | MissionSiteArchetype |
| --- | --- |
| `kind` | `response` |
| `name` | `Defend against HQ assault` |
| `operation_level` | `5` |
| `expires_in_turns` | `3` |
| `combat_map` | `agency_headquarters` |
| `team_limit` | `80` |
| `enemies` | `{"initiate":30,"operative":20,"soldier":20,"elite":10,"handler":10,"lieutenant":4,"commander":4,"high_commander":1}` |

### Defend against office raid

Source: `content/compendium/compendium_articles/defend_against_office_raid_article.yaml`

A cult is about to storm one of your field offices. Hold it.

| `defend_against_office_raid` | MissionSiteArchetype                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| `kind`                       | `response`                                                            |
| `name`                       | `Defend against office raid`                                          |
| `operation_level`            | `2`                                                                   |
| `expires_in_turns`           | `1`                                                                   |
| `combat_map`                 | `agency_office`                                                       |
| `team_limit`                 | `24`                                                                  |
| `enemies`                    | `{"initiate":3,"operative":3,"soldier":4,"handler":2,"lieutenant":1}` |

### Foil bioweapon release

Source: `content/compendium/compendium_articles/foil_bioweapon_release_article.yaml`

A cult is ready to release a plague it has bred. If it gets out, the Campaign is lost.

| `foil_bioweapon_release` | MissionSiteArchetype |
| --- | --- |
| `kind` | `response` |
| `name` | `Foil bioweapon release` |
| `operation_level` | `5` |
| `expires_in_turns` | `3` |
| `combat_map` | `research_campus` |
| `team_limit` | `80` |
| `enemies` | `{"operative":30,"soldier":24,"elite":8,"handler":6,"lieutenant":6,"commander":3,"high_commander":1}` |

### Foil business extortion

Source: `content/compendium/compendium_articles/foil_business_extortion_article.yaml`

A cult is squeezing local businesses for [money](#money-and-funding). Break the racket before the owners pay.

| `foil_business_extortion` | MissionSiteArchetype                       |
| ------------------------- | ------------------------------------------ |
| `kind`                    | `response`                                 |
| `name`                    | `Foil business extortion`                  |
| `operation_level`         | `1`                                        |
| `expires_in_turns`        | `1`                                        |
| `combat_map`              | `restaurant_street`                        |
| `team_limit`              | `16`                                       |
| `enemies`                 | `{"initiate":6,"operative":2,"handler":1}` |

### Foil financial heist

Source: `content/compendium/compendium_articles/foil_financial_heist_article.yaml`

A cult is after a fortune that would fund it for years. Stop the heist before the [money](#money-and-funding) is gone.

| `foil_financial_heist` | MissionSiteArchetype                                                    |
| ---------------------- | ----------------------------------------------------------------------- |
| `kind`                 | `response`                                                              |
| `name`                 | `Foil financial heist`                                                  |
| `operation_level`      | `3`                                                                     |
| `expires_in_turns`     | `1`                                                                     |
| `combat_map`           | `bank_square`                                                           |
| `team_limit`           | `40`                                                                    |
| `enemies`              | `{"initiate":12,"operative":10,"soldier":4,"handler":6,"lieutenant":1}` |

### Foil infrastructure attack

Source: `content/compendium/compendium_articles/foil_infrastructure_attack_article.yaml`

A cult is about to strike a power grid or a water supply. Whole cities depend on stopping it.

| `foil_infrastructure_attack` | MissionSiteArchetype |
| --- | --- |
| `kind` | `response` |
| `name` | `Foil infrastructure attack` |
| `operation_level` | `3` |
| `expires_in_turns` | `1` |
| `combat_map` | `waterworks` |
| `team_limit` | `40` |
| `enemies` | `{"initiate":8,"operative":8,"soldier":6,"elite":2,"handler":4,"lieutenant":2,"commander":1}` |

### Foil nuclear plant bombing

Source: `content/compendium/compendium_articles/foil_nuclear_plant_bombing_article.yaml`

A cult means to blow up a nuclear plant. If it blows, a whole region is poisoned.

| `foil_nuclear_plant_bombing` | MissionSiteArchetype                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| `kind`                       | `response`                                                                         |
| `name`                       | `Foil nuclear plant bombing`                                                       |
| `operation_level`            | `4`                                                                                |
| `expires_in_turns`           | `1`                                                                                |
| `combat_map`                 | `nuclear_plant`                                                                    |
| `team_limit`                 | `60`                                                                               |
| `enemies`                    | `{"operative":16,"soldier":16,"elite":6,"handler":4,"lieutenant":4,"commander":1}` |

### Foil prison break

Source: `content/compendium/compendium_articles/foil_prison_break_article.yaml`

A cult is storming a prison to free its captured fighters. If they walk out, the region burns.

| `foil_prison_break` | MissionSiteArchetype |
| --- | --- |
| `kind` | `response` |
| `name` | `Foil prison break` |
| `operation_level` | `4` |
| `expires_in_turns` | `1` |
| `combat_map` | `prison` |
| `team_limit` | `60` |
| `enemies` | `{"initiate":24,"operative":8,"soldier":12,"elite":4,"handler":6,"lieutenant":3,"commander":1}` |

### Foil recruitment push

Source: `content/compendium/compendium_articles/foil_recruitment_push_article.yaml`

A cult is recruiting openly. Break up the rally before the cult grows.

| `foil_recruitment_push` | MissionSiteArchetype           |
| ----------------------- | ------------------------------ |
| `kind`                  | `response`                     |
| `name`                  | `Foil recruitment push`        |
| `operation_level`       | `1`                            |
| `expires_in_turns`      | `1`                            |
| `combat_map`            | `community_hall`               |
| `team_limit`            | `12`                           |
| `enemies`               | `{"initiate":4,"operative":1}` |

### Foil sabotage

Source: `content/compendium/compendium_articles/foil_sabotage_article.yaml`

A cult plans to strike critical infrastructure. Stop the saboteurs before the blast.

| `foil_sabotage`    | MissionSiteArchetype                                   |
| ------------------ | ------------------------------------------------------ |
| `kind`             | `response`                                             |
| `name`             | `Foil sabotage`                                        |
| `operation_level`  | `2`                                                    |
| `expires_in_turns` | `1`                                                    |
| `combat_map`       | `substation`                                           |
| `team_limit`       | `16`                                                   |
| `enemies`          | `{"initiate":2,"operative":2,"soldier":2,"handler":1}` |

### Foil supply theft

Source: `content/compendium/compendium_articles/foil_supply_theft_article.yaml`

A cult is stealing supplies to arm its members. Catch the thieves before the goods disappear.

| `foil_supply_theft` | MissionSiteArchetype           |
| ------------------- | ------------------------------ |
| `kind`              | `response`                     |
| `name`              | `Foil supply theft`            |
| `operation_level`   | `1`                            |
| `expires_in_turns`  | `1`                            |
| `combat_map`        | `medical_depot`                |
| `team_limit`        | `16`                           |
| `enemies`           | `{"initiate":4,"operative":3}` |

### Foil VIP assassination

Source: `content/compendium/compendium_articles/foil_vip_assassination_article.yaml`

A cult has marked a public figure for death. Reach the killers before they reach their mark.

| `foil_vip_assassination` | MissionSiteArchetype                       |
| ------------------------ | ------------------------------------------ |
| `kind`                   | `response`                                 |
| `name`                   | `Foil VIP assassination`                   |
| `operation_level`        | `2`                                        |
| `expires_in_turns`       | `1`                                        |
| `combat_map`             | `country_hotel`                            |
| `team_limit`             | `16`                                       |
| `enemies`                | `{"soldier":2,"handler":4,"lieutenant":1}` |

### Foil warhead launch

Source: `content/compendium/compendium_articles/foil_warhead_launch_article.yaml`

A cult has seized a nuclear warhead and the means to launch it. If it flies, the Campaign is lost.

| `foil_warhead_launch` | MissionSiteArchetype                                                        |
| --------------------- | --------------------------------------------------------------------------- |
| `kind`                | `response`                                                                  |
| `name`                | `Foil warhead launch`                                                       |
| `operation_level`     | `5`                                                                         |
| `expires_in_turns`    | `3`                                                                         |
| `combat_map`          | `missile_base`                                                              |
| `team_limit`          | `60`                                                                        |
| `enemies`             | `{"soldier":24,"elite":16,"lieutenant":6,"commander":3,"high_commander":1}` |

### Intercept arms deal

Source: `content/compendium/compendium_articles/intercept_arms_deal_article.yaml`

A cult is buying military weapons. Hit the exchange before the shipment changes hands.

| `intercept_arms_deal` | MissionSiteArchetype                                                   |
| --------------------- | ---------------------------------------------------------------------- |
| `kind`                | `response`                                                             |
| `name`                | `Intercept arms deal`                                                  |
| `operation_level`     | `3`                                                                    |
| `expires_in_turns`    | `1`                                                                    |
| `combat_map`          | `desert_airstrip`                                                      |
| `team_limit`          | `40`                                                                   |
| `enemies`             | `{"initiate":4,"operative":8,"soldier":10,"handler":4,"lieutenant":3}` |

### Raid HQ

Source: `content/compendium/compendium_articles/raid_hq_article.yaml`

The final assault on the headquarters of a cult. Winning it puts the [Cult leader](#cult-leader) in your hands.

| `raid_hq`          | MissionSiteArchetype                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `kind`             | `initiative`                                                                                |
| `name`             | `Raid HQ`                                                                                   |
| `first_win_phrase` | `first successful HQ raid`                                                                  |
| `expires_in_turns` | `3`                                                                                         |
| `combat_map`       | `temple`                                                                                    |
| `team_limit`       | `60`                                                                                        |
| `enemies`          | `{"soldier":32,"elite":12,"lieutenant":6,"commander":4,"high_commander":2,"cult_leader":1}` |
| `on_win`           | `[{"money":100000},{"funding":300},{"panic":-20}]`                                          |

### Raid logistics hub

Source: `content/compendium/compendium_articles/raid_logistics_hub_article.yaml`

The hub that keeps the cult supplied. Taking it will hurt the cult for a long time.

| `raid_logistics_hub` | MissionSiteArchetype |
| --- | --- |
| `kind` | `initiative` |
| `name` | `Raid logistics hub` |
| `first_win_phrase` | `first successful logistics hub raid` |
| `expires_in_turns` | `3` |
| `combat_map` | `logistics_hub` |
| `team_limit` | `40` |
| `enemies` | `{"initiate":6,"operative":10,"soldier":6,"elite":2,"handler":4,"lieutenant":2,"commander":1}` |
| `on_win` | `[{"money":10000},{"funding":60},{"panic":-5}]` |

### Raid outpost

Source: `content/compendium/compendium_articles/raid_outpost_article.yaml`

A fortified outpost where the cult gathers its people. Expect a determined defence.

| `raid_outpost`     | MissionSiteArchetype                                                  |
| ------------------ | --------------------------------------------------------------------- |
| `kind`             | `initiative`                                                          |
| `name`             | `Raid outpost`                                                        |
| `first_win_phrase` | `first successful outpost raid`                                       |
| `expires_in_turns` | `3`                                                                   |
| `combat_map`       | `forest_outpost`                                                      |
| `team_limit`       | `24`                                                                  |
| `enemies`          | `{"initiate":4,"operative":8,"soldier":2,"handler":3,"lieutenant":1}` |
| `on_win`           | `[{"money":4000},{"funding":30},{"panic":-2}]`                        |

### Raid regional stronghold

Source: `content/compendium/compendium_articles/raid_regional_stronghold_article.yaml`

A fortress that a [high commander](#high-commander) rules like a small kingdom. Bring everything you have.

| `raid_regional_stronghold` | MissionSiteArchetype                                                       |
| -------------------------- | -------------------------------------------------------------------------- |
| `kind`                     | `initiative`                                                               |
| `name`                     | `Raid regional stronghold`                                                 |
| `first_win_phrase`         | `first successful regional stronghold raid`                                |
| `expires_in_turns`         | `3`                                                                        |
| `combat_map`               | `stone_fort`                                                               |
| `team_limit`               | `40`                                                                       |
| `enemies`                  | `{"soldier":24,"elite":6,"lieutenant":4,"commander":2,"high_commander":1}` |
| `on_win`                   | `[{"money":30000},{"funding":150},{"panic":-10}]`                          |

### Raid safehouse

Source: `content/compendium/compendium_articles/raid_safehouse_article.yaml`

Storm the safehouse of a cult before it is moved. Expect it to be well guarded.

| `raid_safehouse`   | MissionSiteArchetype                          |
| ------------------ | --------------------------------------------- |
| `kind`             | `initiative`                                  |
| `name`             | `Raid safehouse`                              |
| `first_win_phrase` | `first successful safehouse raid`             |
| `expires_in_turns` | `3`                                           |
| `combat_map`       | `suburban_house`                              |
| `team_limit`       | `16`                                          |
| `enemies`          | `{"initiate":4,"operative":4,"handler":1}`    |
| `on_win`           | `[{"money":500},{"funding":10},{"panic":-1}]` |

## Subject articles: Upgrade

### Agent cap

Source: `content/compendium/compendium_articles/agent_cap_article.yaml`

Expands the barracks so that the Agency can employ more [Agents](#agents) at once.

| `agent_cap` | Upgrade     |
| ----------- | ----------- |
| `name`      | `Agent cap` |
| `price`     | `2000`      |
| `effect`    | `agent_cap` |
| `increment` | `20`        |

### Exhaustion recovery

Source: `content/compendium/compendium_articles/exhaustion_recovery_article.yaml`

Better quarters and rest rotations let every resting [Agent](#agents) shake off [exhaustion](#exhaustion) faster.

| `exhaustion_recovery` | Upgrade               |
| --------------------- | --------------------- |
| `name`                | `Exhaustion recovery` |
| `price`               | `1000`                |
| `effect`              | `exhaustion_recovery` |
| `increment`           | `1`                   |
| `max_acquisitions`    | `20`                  |

### Health recovery

Source: `content/compendium/compendium_articles/health_recovery_article.yaml`

A better infirmary lets every [Agent](#agents) on [Recovery](#recovery) heal faster.

| `health_recovery`  | Upgrade           |
| ------------------ | ----------------- |
| `name`             | `Health recovery` |
| `price`            | `1000`            |
| `effect`           | `health_recovery` |
| `increment`        | `1`               |
| `max_acquisitions` | `18`              |

### Training cap

Source: `content/compendium/compendium_articles/training_cap_article.yaml`

Enlarges the [training](#training) grounds so that more [Agents](#agents) can be on Training at the same time.

| `training_cap` | Upgrade        |
| -------------- | -------------- |
| `name`         | `Training cap` |
| `price`        | `1000`         |
| `effect`       | `training_cap` |
| `increment`    | `10`           |

### Training gain

Source: `content/compendium/compendium_articles/training_gain_article.yaml`

Better instructors and simulators make every [Agent](#agents) on [Training](#training) learn faster.

| `training_gain`    | Upgrade         |
| ------------------ | --------------- |
| `name`             | `Training gain` |
| `price`            | `1000`          |
| `effect`           | `training_gain` |
| `increment`        | `2`             |
| `max_acquisitions` | `20`            |

### Transport cap

Source: `content/compendium/compendium_articles/transport_cap_article.yaml`

Adds vehicles so that more [Agents](#agents) can be [deployed](#missions) to [Mission sites](#mission-sites) at the same time.

| `transport_cap` | Upgrade         |
| --------------- | --------------- |
| `name`          | `Transport cap` |
| `price`         | `1500`          |
| `effect`        | `transport_cap` |
| `increment`     | `8`             |

## Subject articles: Weapon

### Augmented laser rifle

Source: `content/compendium/compendium_articles/augmented_laser_rifle_article.yaml`

A [laser rifle](#laser-rifle) tuned past every safe limit, carried by the one person a cult trusts above all.

| `augmented_laser_rifle` | Weapon |
| --- | --- |
| `name` | `Augmented laser rifle` |
| `base_weapon_damage` | `32` |
| `combat_rating` | `125` |
| `shot` | `focused_laser_rifle` |
| `price` | `1000` |
| `ammo_type` | `laser_rifle_battery` |
| `unlocked_by` | `["interrogate_red_dawn_cult_leader","interrogate_exalt_cult_leader","interrogate_black_lotus_cult_leader"]` |

### Augmented rifle

Source: `content/compendium/compendium_articles/augmented_rifle_article.yaml`

A [rifle](#rifle) refitted with better sights, a heavier barrel, and stronger [rounds](#equipment-and-storage), carried by officers in the field.

| `augmented_rifle` | Weapon |
| --- | --- |
| `name` | `Augmented rifle` |
| `base_weapon_damage` | `16` |
| `combat_rating` | `110` |
| `shot` | `sighted_rifle` |
| `price` | `80` |
| `ammo_type` | `rifle_ammo` |
| `unlocked_by` | `["interrogate_red_dawn_lieutenant","interrogate_exalt_lieutenant","interrogate_black_lotus_lieutenant"]` |

### Basic pistol

Source: `content/compendium/compendium_articles/basic_pistol_article.yaml`

A cheap handgun handed to the newest recruits.

| `basic_pistol`       | Weapon         |
| -------------------- | -------------- |
| `name`               | `Basic pistol` |
| `base_weapon_damage` | `8`            |
| `combat_rating`      | `85`           |
| `shot`               | `light_pistol` |
| `price`              | `6`            |
| `ammo_type`          | `pistol_ammo`  |

### Combat pistol

Source: `content/compendium/compendium_articles/combat_pistol_article.yaml`

A full-size handgun built for a fight, with a larger magazine than a [basic pistol](#basic-pistol) and still easy to carry unseen. The Agency arms its starting team with them; an [Agent](#agents) it [hires](#hiring-and-upkeep) comes with only a [knife](#knife).

| `combat_pistol`      | Weapon          |
| -------------------- | --------------- |
| `name`               | `Combat pistol` |
| `base_weapon_damage` | `10`            |
| `combat_rating`      | `105`           |
| `shot`               | `heavy_pistol`  |
| `price`              | `10`            |
| `ammo_type`          | `pistol_ammo`   |

### Knife

Source: `content/compendium/compendium_articles/knife_article.yaml`

Every [Agent](#agents) carries one, and nobody can take it away. It is no match for a gun, though: whoever has nothing else must first reach an Enemy before they can harm them, so give your Agents a better weapon before you [deploy](#missions) them.

| `knife`              | Weapon  |
| -------------------- | ------- |
| `name`               | `Knife` |
| `base_weapon_damage` | `5`     |
| `combat_rating`      | `20`    |
| `shot`               | `blade` |

See also: [Equipment and Storage](#equipment-and-storage) · [Melee skill](#melee-skill)

### Laser pistol

Source: `content/compendium/compendium_articles/laser_pistol_article.yaml`

A handgun that fires a beam instead of a bullet, reserved for those a cult trusts most.

| `laser_pistol` | Weapon |
| --- | --- |
| `name` | `Laser pistol` |
| `base_weapon_damage` | `22` |
| `combat_rating` | `145` |
| `shot` | `laser_pistol` |
| `price` | `300` |
| `ammo_type` | `laser_pistol_battery` |
| `unlocked_by` | `["interrogate_red_dawn_commander","interrogate_exalt_commander","interrogate_black_lotus_commander"]` |

### Laser rifle

Source: `content/compendium/compendium_articles/laser_rifle_article.yaml`

A long-barrelled laser weapon, rare and devastating.

| `laser_rifle` | Weapon |
| --- | --- |
| `name` | `Laser rifle` |
| `base_weapon_damage` | `28` |
| `combat_rating` | `135` |
| `shot` | `laser_rifle` |
| `price` | `800` |
| `ammo_type` | `laser_rifle_battery` |
| `unlocked_by` | `["interrogate_red_dawn_high_commander","interrogate_exalt_high_commander","interrogate_black_lotus_high_commander"]` |

### Machine gun

Source: `content/compendium/compendium_articles/machine_gun_article.yaml`

A fast-firing automatic weapon issued to the best fighters of a cult.

| `machine_gun` | Weapon |
| --- | --- |
| `name` | `Machine gun` |
| `base_weapon_damage` | `20` |
| `combat_rating` | `110` |
| `shot` | `machine_gun` |
| `price` | `140` |
| `ammo_type` | `machine_gun_ammo` |
| `unlocked_by` | `["interrogate_red_dawn_commander","interrogate_exalt_commander","interrogate_black_lotus_commander"]` |

### Rifle

Source: `content/compendium/compendium_articles/rifle_article.yaml`

A reliable long gun for trained fighters.

| `rifle` | Weapon |
| --- | --- |
| `name` | `Rifle` |
| `base_weapon_damage` | `14` |
| `combat_rating` | `100` |
| `shot` | `rifle` |
| `price` | `30` |
| `ammo_type` | `rifle_ammo` |
| `unlocked_by` | `["interrogate_red_dawn_lieutenant","interrogate_exalt_lieutenant","interrogate_black_lotus_lieutenant"]` |

### Shotgun

Source: `content/compendium/compendium_articles/shotgun_article.yaml`

Every shell scatters eight pellets, and each of them can hit. Up close few weapons do more harm; from far away only a pellet or two finds its target.

| `shotgun`            | Weapon           |
| -------------------- | ---------------- |
| `name`               | `Shotgun`        |
| `base_weapon_damage` | `18`             |
| `combat_rating`      | `115`            |
| `shot`               | `shotgun`        |
| `price`              | `25`             |
| `ammo_type`          | `shotgun_shells` |
| `unlocked_by`        | `[]`             |

### Sniper rifle

Source: `content/compendium/compendium_articles/sniper_rifle_article.yaml`

A long, heavy [rifle](#rifle) for one aimed shot from far away. It takes its time between two shots and holds only a few [rounds](#equipment-and-storage), so whoever carries it wants others in front of them.

| `sniper_rifle`       | Weapon          |
| -------------------- | --------------- |
| `name`               | `Sniper rifle`  |
| `base_weapon_damage` | `26`            |
| `combat_rating`      | `80`            |
| `shot`               | `sighted_rifle` |
| `price`              | `120`           |
| `ammo_type`          | `rifle_ammo`    |
| `unlocked_by`        | `[]`            |

### Submachine gun

Source: `content/compendium/compendium_articles/submachine_gun_article.yaml`

A light automatic weapon that fires the [rounds](#equipment-and-storage) of a pistol. It is at its best inside a building; from far away most of its shots go wide, and it empties its magazine quickly.

| `submachine_gun`     | Weapon           |
| -------------------- | ---------------- |
| `name`               | `Submachine gun` |
| `base_weapon_damage` | `9`              |
| `combat_rating`      | `125`            |
| `shot`               | `submachine_gun` |
| `price`              | `20`             |
| `ammo_type`          | `pistol_ammo`    |
| `unlocked_by`        | `[]`             |
