/**
 * @file mechanicsData.js
 * @description 100% CANONICAL Tangent SF RP BASTION Mechanics Rules Dataset
 * Strictly grounded in: docs/game_rules/operator/ (3.00 COMBAT.md, 1.00, 1.01, 1.10, 2.00, 4.00)
 * and docs/game_rules/architect/
 * Total Rules: 23
 */

export const BASTION_MECHANICS_DATASET = [
  {
    "id": "mech-combat-core-resolution",
    "title": "2d10 Dual Resolution & Target Defense",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § Core Mechanics",
    "summary": "The Attack Roll is 2d10 + Skill Rank + Attribute Mod + Situational Modifiers vs. Target Defense (CR).",
    "mechanic_formula": "Attack Roll = 2d10 + Skill Rank + Attribute Mod + Situational Modifiers vs Target Defense (CR)",
    "rules_text": "TANGENT uses a 2d10 dice system for all tactical combat:\n- Opposed Roll: Defender's Agility + Defense Skill (or relevant melee skill) vs. Attacker's Ability + Combat Skill.\n  * Attacker wins: Strike / hit.\n  * Defender wins: Attacker misses or unsuccessful action.\n  * DEFENDER WINS ALL TIES.\n- Unopposed Roll (Target unaware, surprised, or stationary):\n  * Attacker rolls Ability + Combat Skill vs. CR 15 (Average baseline for medium target within short range).\n  * CR 15 is modified by target Size, Range, and Movement.",
    "examples": [
      "Opposed combat roll: Attacker rolls 18, Defender rolls 18. Result: Defender wins the tie; attack misses.",
      "Attacking stationary turret at short range: Attacker rolls vs baseline CR 15."
    ],
    "tags": [
      "dual resolution",
      "dice",
      "2d10",
      "attack roll",
      "opposed roll",
      "unopposed",
      "cr 15",
      "defender wins ties",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.544Z"
  },
  {
    "id": "mech-combat-actions-by-skill-tier",
    "title": "LAW-45 7-Action Successive Line, Blitz Attack & Reactive Strikes",
    "category": "combat",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-45, LAW-47, LAW-48 & docs/game_rules/operator/3.00 COMBAT.md",
    "summary": "Turns use the LAW-45 7-Action Successive Line (Action 1 at +0 and ungated Action 2 at -5 for all Operators, plus Effective Rank unlocks 10+/15+/20+/25+/30 up to Action 7 at -30), Blitz Attack (LAW-47), and off-line Reactive Strikes (LAW-48).",
    "mechanic_formula": "1st:+0 & 2nd:-5 (Rank 0+) | 3rd:-10 (10+) | 4th:-15 (15+) | 5th:-20 (20+) | 6th:-25 (25+) | 7th:-30 (30) | Blitz: 1 unpenalized 1x Move (LAW-47) | Reactive: +0 off-line (LAW-48)",
    "rules_text": "Combat capability follows the LAW-45 7-Action Successive Line (Focus Bonus applies to Skills at Ranks 1-5 +2, 6-10 +3, 11-15 +4, 16-20 +5, 21-25 +6, 26-30 +7):\n- Action 1 (+0) & Action 2 (-5): Available to all Operators starting at Rank 0+ (Action 2 is ungated).\n- Action 3 (-10): Unlocked at Effective Skill Rank 10+ (Trained Focus +3).\n- Action 4 (-15): Unlocked at Effective Skill Rank 15+ (Expert Focus +4).\n- Action 5 (-20): Unlocked at Effective Skill Rank 20+ (Master Focus +5).\n- Action 6 (-25): Unlocked at Effective Skill Rank 25+ (Grand Master Focus +6).\n- Action 7 Max (-30): Unlocked at Effective Skill Rank 30 (Pinnacle Focus +7).\n- Blitz Attack (LAW-47): Includes 1 unpenalized, unindexed 1x Move action on an aggressive rush without taxing the Successive Action Line.\n- Reactive Strikes (LAW-48): Reactions, opportunity attacks, and Active Defense operate off the offensive line at +0 base score (1/round base, or 1 + AGI with Reflexive Training).",
    "examples": [
      "A Rank 0 recruit takes 2 actions (+0 first, -5 second). An Expert at Rank 15 takes up to 4 successive actions (+0, -5, -10, -15) plus 1 free Blitz move.",
      "A defender executing an off-line Reactive Strike (LAW-48) rolls at +0 with no Action Line penalty."
    ],
    "tags": [
      "actions",
      "law-45",
      "7-action line",
      "blitz attack",
      "law-47",
      "reactive strikes",
      "law-48",
      "skill tier",
      "iterative penalty",
      "-5 penalty",
      "focus bonus",
      "active defense",
      "rank",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-initiative",
    "title": "Initiative Reflex Check",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § Initiative",
    "summary": "Initiative is determined by rolling 2d10 + Reflex Save + Agility Mod. High roll goes first.",
    "mechanic_formula": "Initiative = 2d10 + Reflex Save + Agility Mod",
    "rules_text": "Initiative determines the turn order in tactical encounters:\n- Each combatant rolls 2d10 + Reflex Save + Agility Modifier.\n- Highest roll acts first. Ties broken by raw Agility score.\n- Situational modifiers apply for Ambush, Surprised status, or advancing/retreating targets.",
    "examples": [
      "Operative with Agility +3 and Reflex Save +4 rolls 2d10 (13) + 7 = 20 Initiative."
    ],
    "tags": [
      "initiative",
      "reflex check",
      "turn order",
      "agility",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-edge-system",
    "title": "EDGE Tactical Advantage System",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § Edge",
    "summary": "Edge represents situational and tactical advantages gained through movement, positioning, and environment.",
    "mechanic_formula": "Edge Modifiers: Aiming (+2/rnd), Flanking (+2), High Ground (+2 Strike, +2 Crit), Evasive (+1 Def + 1/10ft)",
    "rules_text": "Edge modifiers govern tactical positioning in Tangent:\n- Aiming: Sights locked onto target. Gain +2 Strike per round of Aiming (up to 1/2 attacker Skill Level or AGIx2 + 2). Attacker cannot move before shooting.\n- Flanking: Allies positioned on multiple sides of a target grant +2 bonus to hit.\n- Advancing Target: Target approaching without Cover or Evasion grants an Extra Attack at -5 Strike and rerolls Initiative if moved into Melee.\n- Retreating Target: Target fleeing at Jog/Run/Sprint speed forgoing evasion grants an Extra Attack at -5 Strike and rerolls Initiative.\n- High Ground: +2 to Strike and +2 to Critical Damage Range.\n- Prone: vs Melee/Point Blank grants High Ground bonus to attacker; vs Ranged receives +2 Defense bonus for each Range category after Point Blank.\n- Braced: Set to receive a Charge or stay in place. Block usable as counter-attack; negates heavy weapon recoil.\n- Charge: Move straight at least 10ft. Add +1d to Attack Damage and -1 to strike per stage of speed, plus +1 Point of Impact Damage per 10ft of speed (up to max +100% damage).\n- Close In: Guarded approach at base speed. No modifiers; not an Advancing Target.\n- Withdraw: Defensive retreat at base speed. No modifiers; not a Retreating Target.\n- Evasive Movement: Fully defensive while moving quickly. Gain +1 Defense base, plus +1 Defense per 10ft of movement speed used.\n- Subtle: Quiet, sneaky movement required for stealth skill actions.\n- Feint: Bluff check vs Insight -> Sneak Attack at -5 Strike with Target having NO Defense.\n- Surprise / Sneak Attack: Caught unaware with NO Defense allowed from target. Attack made at -5 to hit, and Damage is rolled with Advantage (roll twice, take highest).",
    "examples": [
      "Operative snipes from a catwalk (+2 High Ground strike and crit). Target is advancing in the open: operative gets an extra shot at -5.",
      "Point-blank sneak attack: target has no defense, damage is rolled with Advantage."
    ],
    "tags": [
      "edge",
      "aiming",
      "flanking",
      "advancing target",
      "retreating target",
      "high ground",
      "prone",
      "braced",
      "charge",
      "evasive",
      "feint",
      "sneak attack",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-damage-calculation",
    "title": "Combat Damage, LAW-53 6-Layer Mitigation & Lethal Routing",
    "category": "combat",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-06, LAW-10, LAW-53",
    "summary": "Damage passes through the LAW-53 6-Layer Mitigation Stack (Aura -> Fields -> Barrier -> Armor Layers -> Corpus -> Stamina). Lethal weapon strikes & crits hit Health directly; non-lethal/Overchannel Burn hit Vitality first.",
    "mechanic_formula": "Net = max(0, Raw - (Aura + Fields_DR + Barrier + Armor_DR_After_Pen + Corpus + STA)) | Lethal -> Health | Non-Lethal -> Vitality -> Health",
    "rules_text": "Damage resolution follows LAW-53 6-Layer Mitigation and LAW-06/LAW-10 pool routing:\n- Raw Strike Components:\n  * Weapon Dice + Relevant Ability (STR melee/thrown; AGI light/ranged; INT/WIS/CHA metaphysics) + Precision/Focus bonuses (2x/3x/4x via Precision Strike feats).\n- LAW-53 6-Layer Mitigation Stack (applied in strict sequence, floor 0):\n  1. Aura (Soul/Metaphysical deflection layer).\n  2. Fields (Energy/Shield Fields: up to 1 Tech + 1 Meta field stacked via Cross-Domain Diminishing Returns = Highest + ceil(Other/5); MP = 5 * Field DR * Scale).\n  3. Barrier (Physical cover/deployed shields).\n  4. Armor Layers (Combined via Cross-Domain Diminishing Returns: Highest Layer + ceil(each Additional Layer / 5), minus Weapon Penetration).\n  5. Corpus (Natural hide/chitin/structural DR).\n  6. Stamina (Natural Toughness = actual STA Score only, floor 0).\n- Pool Routing (LAW-06 / LAW-10 / LAW-18):\n  * Lethal Weapon Strikes, Bleed & Lethal Critical Hits: Bypass Vitality and apply directly to Health (or Structure Points for Synthetics/Mecha).\n  * Non-Lethal (Stun/Subdual, Fatigue, Toxins, Non-Lethal Crits) & Overchannel Burn (LAW-54): Deplete Vitality first; overflow to Health at 0 Vitality.\n  * Concussive Trauma (LAW-18): Automatically splits 50% / 50% between Vitality and Health (odd single point to Vitality first).\n- Force Damage Subtype: Kinetic force ignores 1/2 of Target Armor DR.\n- Critical Hit (Natural 20 or expanded threat): Adds +10 to the rolled check, doubles Base Weapon Damage Dice, and routes according to lethal vs non-lethal mode.\n- Fumble (Natural 2 or expanded fumble): Flat -10 to attack check.",
    "examples": [
      "Attacker deals 22 lethal damage. Target has Fields DR 4, Armor DR 6 (Pen 2 -> 4), Corpus 1, STA +3. Total Mitigation = 4 + 4 + 1 + 3 = 12. Net 10 lethal damage strikes Health directly.",
      "Non-lethal stun baton deals 12 net damage: 12 depletes Vitality first before overflowing into Health."
    ],
    "tags": [
      "damage",
      "law-53",
      "6-layer mitigation",
      "diminishing returns",
      "armor dr",
      "direct health",
      "lethal",
      "non-lethal",
      "force damage",
      "critical hit",
      "fumble",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-called-shots-locations",
    "title": "Called Shots & Hit Location Saving Throws",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § Locations & Called Shots",
    "summary": "Called shots target body anatomy at attack penalties (Torso 0, Legs -1, Head/Arms -2, Optics/Sensors/Weak Points -3) and trigger location saves.",
    "mechanic_formula": "Called Shots: Torso 0, Legs -1, Head/Arms -2, Optics/Sensors/Weak Points -3",
    "rules_text": "Called shots allow deliberate targeting of vulnerable anatomy (or roll 1d10 on critical hit):\n- Torso: Called Shot 0. Winded -> Fortitude Save vs Damage done (failure = cumulative -2 on actions; fail by 10+ = Gasping / Incapacitated).\n- Legs: Called Shot -1. Hobbled -> Might Save vs Damage done (failure = 1/2 speed; fail by 10+ = Leg Crippled).\n- Head / Arms: Called Shot -2.\n  * Head (KO): Reason Save vs Damage done (failure = Stunned; fail by 10+ = Unconscious).\n  * Arms (Disarmed): Reflex Save vs Damage done (failure = drop held item; fail by 10+ = Arm Crippled).\n- Optics / Sensors / Weak Points (Eyes, Throat, exposed joints): Called Shot -3.\n- Duration of Impediment: 1 round per point under the save CR (based directly on net damage dealt).",
    "examples": [
      "A called shot to the Head (-2) deals 14 damage. Target makes a Reason Save vs CR 14; rolling 11 (3 under) causes Stunned for 3 rounds."
    ],
    "tags": [
      "called shots",
      "head",
      "torso",
      "arms",
      "legs",
      "optics",
      "sensors",
      "weak points",
      "hit location",
      "reason save",
      "fortitude save",
      "reflex save",
      "might save",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-disabled-destroyed-thresholds",
    "title": "Limb Damage: Disabled (1/3 Health) & Destroyed (2/3 Health)",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § Limb Damage & Critical Injuries",
    "summary": "Taking 1/3 of Health in damage disables a limb (or causes unconsciousness if Head). Taking 2/3 of Health destroys it.",
    "mechanic_formula": "Disabled = Damage >= 1/3 Health (Sta Check CR 10 + damage to use) | Destroyed = Damage >= 2/3 Health",
    "rules_text": "Specific body locations have distinct structural thresholds:\n- Disabled (1/3rd Health):\n  * Taking 1/3rd of the Health score in damage to a limb disables it (or Unconsciousness if Head).\n  * Stamina Check with CR of 10 + damage taken to keep using it.\n  * Penalties: -4 on all actions for Head, -4 STR and Agility for Arm, Half Ground Speed and no Rush maneuver for Leg.\n  * Medical attention or metaphysics required to heal properly.\n- Destroyed (2/3rds Health):\n  * Taking 2/3rds of Health to an area mangles or severs it beyond ANY further use (Brain Death if Head).\n- Synthetic Limbs:\n  * Synthetic limbs take 50% more damage before being Disabled or Destroyed compared to biological limbs, but do not receive a Stamina check to stay functional once Disabled.",
    "examples": [
      "A character with 30 Health takes 10 damage to an arm (1/3 of 30). The arm is Disabled (-4 STR/AGI) unless a Stamina check vs CR 20 (10 + 10) succeeds.",
      "A synthetic arm with 15 damage threshold withstands 15 damage (50% more than biological 10)."
    ],
    "tags": [
      "disabled",
      "destroyed",
      "1/3 health",
      "2/3 health",
      "limb damage",
      "synthetic limbs",
      "brain death",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-combat-mortality-state",
    "title": "The Mortality State (0 Health) & Stability Points",
    "category": "combat",
    "citation": "docs/game_rules/operator/3.00 COMBAT.md § The Mortality State",
    "summary": "At 0 Health, characters become Incapacitated and suffer 1 Stability Damage per turn (Bleeding Out). Death occurs when Stability Points (STA + 5) reach 0.",
    "mechanic_formula": "Stability Points = STA Score + 5 (min 1) | Bleedout Rate = 1 Stability Damage/turn | Stabilization = Medicine CR 15",
    "rules_text": "When Health reaches 0 (Tangent never uses HP), characters enter the Mortality State:\n- Unconscious and Incapacitated: Character falls Prone and is Incapacitated immediately, dropping held items.\n- Bleeding Out: At the beginning of their turn, the character suffers 1 point of Stability Damage.\n- Stability Threshold: Character has Stability Points equal to Stamina Score + 5 (minimum 1).\n- Death: When Stability Points reach 0 (or single-hit massive trauma >= Max Stability), the character is clinically dead.\n- Stabilization: Character stops Bleeding Out if they receive metaphysical/tech healing, a Medicine Check (CR 15), or beat their Fortitude Stabilization Save by +5.",
    "examples": [
      "An operative with STA +3 drops to 0 Health. They have 8 Stability Points (3 + 5). Each round they lose 1 point. After 8 rounds without medical aid (CR 15), death occurs."
    ],
    "tags": [
      "mortality state",
      "0 health",
      "incapacitated",
      "bleeding out",
      "stability points",
      "sta + 5",
      "stabilization",
      "medicine cr 15",
      "combat",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-scaling-14-tiers",
    "title": "14 Size Categories & Scaling Multipliers",
    "category": "scaling",
    "citation": "docs/game_rules/operator/1.10 SCALING.md § Size Categories",
    "summary": "Objects and creatures scale across 14 size tiers (Miniscule to Mega Colossal) multiplying weapon dice, SP, speed, range, and starship blast radius.",
    "mechanic_formula": "Multiplier applies to Weapon Dice, Structure Points, Speed, and Ranges (Miniscule -5ds to Mega Colossal x320)",
    "rules_text": "Size categories dramatically alter physical impact, damage capacity, and dimensional ranges:\n- Size Hierarchy:\n  1. Miniscule (< 1 in, < 1 oz): Scaling -5ds (1/12), STR -32, Combat +32, Stealth +20, Reach 1 in.\n  2. Fine (< 6 in, < 1/8 lb): Scaling -4ds (1/6), STR -16, Combat +16, Stealth +16, Reach 6 in.\n  3. Diminutive (< 1 ft, < 1 lb): Scaling -3ds (1/3), STR -8, Combat +8, Stealth +12, Reach 1 ft.\n  4. Tiny (< 2 ft, < 8 lbs): Scaling -2ds (1/2), STR -4, Combat +4, Stealth +8, Reach 2 ft.\n  5. Small (< 4 ft, < 60 lbs): Scaling -1ds (2/3), STR -2, Combat +2, Stealth +4, Reach 3 ft.\n  6. Medium (< 8 ft, < 500 lbs): Scaling Base (x1), STR +/-0, Combat +/-0, Stealth +/-0, Reach 5 ft.\n  7. Large (< 16 ft, < 2 tons): Scaling x2, STR +2, Combat -2, Stealth -4, Reach 10 ft.\n  8. Huge (< 32 ft, < 16 tons): Scaling x5, STR +4, Combat -4, Stealth -8, Reach 15 ft.\n  9. Gargantuan (< 64 ft, < 125 tons): Scaling x10, STR +8, Combat -8, Stealth -16, Reach 20 ft.\n  10. Colossal (< 128 ft, < 1K tons): Scaling x20, STR +16, Combat -16, Stealth -32, Reach 25 ft.\n  11. Enormous (< 512 ft, < 16K tons): Scaling x40, STR +32, Combat -32, Stealth NO.\n  12. Titanic (< 1,024 ft, < 144K tons): Scaling x80, STR +64, Combat -64, Stealth NO.\n  13. Super Gargantuan (< 5,280 ft, < 50M tons): Scaling x160, STR +128, Combat -128, Stealth NO.\n  14. Mega Colossal (1 Mile+, 50M+ tons): Scaling x320, STR +256, Combat -256, Stealth NO.\n- Multiplier Scope: Multipliers apply to Weapon Dice, Structure Points (SP), Movement Speed, and Ranges.\n- Starship Proximity Damage (Enormous+): Overwhelming attacks vaporize direct targets and deal 1/10 Indirect Damage to targets within half the attacker STR Modifier in feet.\n- Meta-Tech Chassis Multiplier: Final Invocation Dice = Base Damage Dice * Chassis Scale Multiplier.",
    "examples": [
      "A Huge mech (x5 Scaling) with a 2d10 cannon deals 10d10 base weapon damage with 5x speed and range.",
      "A Titanic capital ship (STR +64) firing deals 1/10 indirect damage to a 32ft blast radius."
    ],
    "tags": [
      "scaling",
      "size categories",
      "miniscule",
      "mega colossal",
      "multipliers",
      "proximity damage",
      "meta-tech scaling",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-economatrix-standard-curve",
    "title": "Tangent Standard Curve (TSC) & Wealth Score",
    "category": "economatrix",
    "citation": "docs/game_rules/operator/2.00 ECONOMATRIX.md § Theoretical Framework",
    "summary": "Item value quadruples every +5 CR increment: Value = 10 * 4^(CR / 5). Purchase CR equals Crafting CR.",
    "mechanic_formula": "Value = 10 * 4^(CR / 5) | Purchase CR = Crafting CR <= Wealth Score",
    "rules_text": "The Tangent Economic Matrix establishes that Complexity Determines Value:\n- Tangent Standard Curve (TSC): Value = 10 * 4^(CR / 5).\n  * Base good at CR 0 costs 10 Credits.\n  * CR 5: 40 Credits.\n  * CR 10: 160 Credits.\n  * CR 15 (Standard Ballistic Rifle): 640 Credits.\n  * CR 20 (Plasma Rifle): 2,560 Credits.\n  * CR 25: 10,240 Credits.\n- The Golden Rule of Tangent Wealth: Purchase CR = Crafting CR.\n  * A character may automatically purchase any item with a Crafting CR equal to or less than their Wealth Score without depleting liquid credits or reducing their Wealth Score.\n- 7 Crafting Timetable Tiers: Tier 1 (1 hr), Tier 2 (8 hrs), Tier 3 (1-3 days), Tier 4 (1-2 wks), Tier 5 (1 mo), Tier 6 (6 mos), Tier 7 (Years/Megastructure).",
    "examples": [
      "An operative with Wealth Score 16 can automatically requisition any standard gear with Crafting CR 16 or below without spending cash."
    ],
    "tags": [
      "economatrix",
      "tsc",
      "tangent standard curve",
      "crafting cr",
      "wealth score",
      "value",
      "credits",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-metaphysics-triad-casting",
    "title": "Metaphysics Triad, Universal 1d8 Scaling & Overchannel Burn (LAW-52, LAW-54)",
    "category": "metaphysics",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-20, LAW-52, LAW-54 & docs/game_rules/operator/4.00 METAPHYSICS.md",
    "summary": "Metaphysics operates on Attune, Discipline, and Invocation (0 Karma Points). Damage/effect scales universally on 1d8 steps, powered by Essence (Sum of 6 Attrs + Perm Attune Rank) with Overchannel Burn taking 2 Vitality per Essence overdrawn.",
    "mechanic_formula": "Output = 1d8 + 1d8/Stage (1-4) + 1d8/Invocation Rank (d6 Small AoE, d4 Large AoE) | Essence = Sum(6 Attrs) + Perm Attune | Burn = 2 Vitality/Essence",
    "rules_text": "Reality manipulation operates on a deterministic Essence economy (0 Karma Points per LAW-20):\n- Attune / Discipline / Invocation Triad:\n  * Attune sets Resistance/Attack CR; Discipline governs invocation pattern (users may Take 10 on Discipline checks out of duress).\n- Universal 1d8 Output Scaling (LAW-52):\n  * All metaphysical invocations scale on a uniform 1d8 baseline: 1d8 base + 1d8 per Metaphysical Stage (Stages 1-4) + 1d8 per Invocation Rank (downgrade die to d6 for Small AoE or d4 for Large AoE).\n- Source Key Ability:\n  * Intellect: Psychic, Arcane, Akashic.\n  * Wisdom: Divine, Nature, Cosmic.\n  * Charisma: Bardic, Hereditary, Granted.\n- Essence Pool & Overchannel Burn (LAW-54):\n  * Max Essence = Sum of all 6 Core Attributes + Permanent Attune Rank (min 1 when awakened).\n  * Essence Cost by CR: CR 5-10 = 0 Essence | CR 15 = 1 Essence | +1 Essence per +5 CR step.\n  * Overchannel Burn (LAW-54): Casting beyond remaining Essence burns 2 Vitality per 1 Essence overdrawn (bypasses Armor/DR, depletes Vitality first and overflows to Health at 0 Vitality).",
    "examples": [
      "An arcanist casting a CR 20 single-target Stage 2 Rank 1 Kinetic Lance pays 2 Essence and rolls 4d8 total output.",
      "If the arcanist overdraws by 2 Essence, they suffer 4 Overchannel Burn to Vitality first."
    ],
    "tags": [
      "metaphysics",
      "law-52",
      "law-54",
      "1d8",
      "essence",
      "overchannel burn",
      "attune",
      "discipline",
      "invocation",
      "0 kp",
      "ml",
      "key ability",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-character-150cp-creation",
    "title": "150 Character Points & Foundational Backgrounds (LAW-04)",
    "category": "character_creation",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-04, LAW-58 & docs/game_rules/operator/1.01 CHARACTER CREATION.md",
    "summary": "Characters start with 150 CP (Character Points), plus free Faction, Origin, and Occupation backgrounds granting 60 Free Skill Ranks (60 SR), 6 Free Background Traits (2+2+2), and -1 CP discount on Recommended Features.",
    "mechanic_formula": "Total Budget = 150 CP (+ Optional 80 CP Chassis LAW-58) | Attributes: 5 CP/+1 (-5 CP/-1) | Skills: 1 CP/SR | Free BG: 60 SR + 6 Traits",
    "rules_text": "Operative creation is governed by strict mathematical allocation:\n- 150 Character Points (CP) starting budget (can optionally anchor an 80-CP Archetype Chassis leaving 70 CP free per LAW-58).\n- Universal Straight Build Cost (Zero Package Discount): Across Character Creation, Species Packages, Companion Packages, and Bestiary Point-Buy, +1 Attribute = 5 CP (-1 Attribute Penalty = -5 CP refund) and 1 Skill Rank = 1 CP (5 Skill Ranks = 5 CP).\n- 6 Core Attributes: STR, AGI, STA, INT, WIS, CHA. Starting base 0, cost 5 CP per +1 (-5 CP refund per -1), soft cap +4 at creation.\n- Skills & Specializations: Base Skill Ranks span 0-20 at 1 CP (1 SR) per rank universally (Creation cap Rank 11; Base max Rank 20). Specializations add 1-10 ranks (1 CP/SR each, prereq Base Rank 6+) to unlock effective Ranks 21-30.\n- Features & Traits: Base cost 3 CP (Recommended Feature: 2 CP / -1 CP discount, minimum 1 CP). Species Traits: Basic 1 CP, Advanced 2 CP, Elite 4 CP.\n- Foundational Backgrounds (LAW-04 — Faction, Origin, Occupation): Free (0 CP). In total, they grant 60 Free Skill Ranks (20 SR Faction + 20 SR Origin + 20 SR Occupation), 6 Free Background Traits (2 Faction + 2 Origin + 2 Occupation), and -1 CP cost reduction on all Recommended Features.\n- Award Points (AP): Progression points earned during play, spent 1-for-1 like CP (1 AP = 1 CP) to advance the character.",
    "examples": [
      "Operative invests 45 CP into attributes (+3 STR, +3 AGI, +3 STA), 20 CP into extra skills, 12 CP into features, and applies 60 Free Background SR + 6 Free Background Traits from Faction, Origin, and Occupation."
    ],
    "tags": [
      "150 cp",
      "law-04",
      "6 free background traits",
      "character creation",
      "character points",
      "award points",
      "attributes",
      "skills",
      "features",
      "backgrounds",
      "character_creation",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-companion-40cp-formula",
    "title": "Companion Feature Unlock & LAW-59 Unified 40 CP x Stage Capacity",
    "category": "companions",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-59 / RIP-101 & docs/game_rules/architect/99. MODULAR COMPANION MATRIX.md",
    "summary": "Companions unlock via the COMPANION feature (3 CP, CHA 1+). LAW-59 / RIP-101 sets Companion Capacity = 40 CP x Stage (+ Bond Sub-Features), bonding unified Species-Engine creatures whose remaining Capacity becomes Union Surplus CP.",
    "mechanic_formula": "Companion Capacity = (40 CP x Stage) + Bond (+20 Familiar / +10 Mind Link / +10 Shared Senses) | Base Creature Build CP + Union Surplus CP = Capacity | Staged Size Gate: S1-2 <= Large, S3 Huge, S4 Gargantuan",
    "rules_text": "Access and construction of bonded cohorts follow LAW-59 / RIP-101 Unified Species-Engine rules:\n- Unlocking the Companion feature & Linear Capacity Scaling:\n  * Unlocking the Companion feature costs 3 CP (2 CP Recommended, Prerequisite: Charisma 1+). Each Stage adds +40 CP linearly: Capacity = 40 CP x Stage (Stage 1: 40 CP, Stage 2: 80 CP, Stage 3: 120 CP, plus Bond Sub-Features Familiar +20 CP, Mind Link +10 CP, Shared Senses +10 CP), splittable across multiple creatures.\n- Unified Species-Engine Creature Chassis (0 CP Feral Cognitive Baseline):\n  * Select any Bestiary creature (Q-265) or Quick-Template Base Creature Blueprint (Q-267: 16-24 CP) or custom-build via 99.Species.ChassisAndMovement & 1.10 SCALING (14 canonical sizes at +2 CP/step: Miniscule 10, Fine 8, Diminutive 6 [-12 Stability], Tiny 4, Small 2, Medium 0, Large 2, Huge 4, Gargantuan 6, Colossal 8, Enormous 10, Titanic 12, Super Gargantuan 14, Mega Colossal 16).\n  * Non-sapient creatures carry 0 CP feral cognitive baseline, 0 CP wild Stigmas, and 0 free background SR/Traits/WS. Remaining Capacity becomes Union Surplus CP spent on Modular Union Aspect Kits (Q-268).\n- Tier Sync & Staged Size Gate:\n  * Inherited Base DR replaces (never stacks with) lower innate Natural Armor DR. Light Construct / Drone = 6 CP chassis with 0 innate Structural DR.\n  * Companion Size is gated by Stage: Stage 1-2 max Large (<= 2 Mounts), Stage 3 Huge (5 Mounts), Stage 4 Gargantuan (10 Mounts), Stage 5+ +1 step per Stage.\n- Chassis Typologies & Owner-Granted Assets:\n  * Biological uses Vitality + Health (natural rest/Medicine). Synthetic PR 0-2 uses Structure Points (repaired via Trained Rank 6+ Vocation [Engineer]). Owner-Granted Tech gear/barding and Essence buffs are funded by Operator EUFT Credits (Ꞓ) / Essence (0 KP).",
    "examples": [
      "Operative bonds Predator Base (16 CP) + Guardian Union Surplus Kit (24 CP) = 40 CP Exact Stage 1 Cohort.",
      "At Stage 3 Companion (120 CP Capacity), the Staged Size Gate unlocks up to Huge (5 Mounts) creatures."
    ],
    "tags": [
      "companions",
      "law-59",
      "rip-101",
      "companion capacity",
      "40 cp x stage",
      "union surplus",
      "staged size gate",
      "diminutive -12",
      "tier sync",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-vitals-30-30-60",
    "title": "Vitals & Structure: 30 Vitality / 30 Health / 60 SP Base (No Stamina Bonus)",
    "category": "vitals",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-06, LAW-10 & docs/game_rules/operator/1.01.VitalityHealthStructure.md",
    "summary": "Characters start with Base Vitality 30, Base Health 30, and Base Structure 60 (for Medium synthetics). Lethal hits strike Health directly; non-lethal/Burn hit Vitality first. Stamina provides natural Layer 6 DR (0 damage floor) without scaling pool maximums.",
    "mechanic_formula": "Vitality Base = 30 | Health Base = 30 | Structure Base = 60 * Size Scale (up to 320 SP for FBC) | Stamina = Natural Layer 6 DR (0 floor)",
    "rules_text": "Vitals and physical resilience are strictly decoupled from flat Stamina pool additions (Tangent does NOT use HP):\n- Biological Entities:\n  * Base Vitality = 30 points (non-lethal stun/subdual, fatigue, toxins, Overchannel Burn LAW-54, and 50% Concussive LAW-18 deplete Vitality first, overflowing to Health at 0).\n  * Base Health = 30 points (lethal weapon strikes, Bleed, and lethal Critical Hits bypass Vitality and strike Health directly per LAW-06/LAW-10).\n  * Stamina does NOT add to base Vitality or Health; instead, Stamina provides point-for-point natural Layer 6 DR (Toughness) after Aura, Fields, Barrier, Armor, and Corpus, reducing incoming damage to a minimum of 0 damage.\n  * Vitality and Health pools can only be increased via Size tier, Traits, Features, or Character Point (CP) purchases (1 CP = +5 points).\n- Synthetics, Constructs & Mecha:\n  * Base Structure = 60 Structure Points (SP) for Medium size, adjusted by Size Tier scaling multiplier (Full Body Conversion cybernetics scale up to 320 SP).\n  * Zero Vitality (unmodified non-lethal strikes fail to affect Synthetics; immune to biological poisons, disease, sleep, and fatigue).",
    "examples": [
      "Standard human operative starts with 30 Vitality and 30 Health. Stamina +3 provides Layer 6 DR 3 natural Toughness (0 damage floor).",
      "Medium synthetic android starts with 60 SP. A Large synthetic frame (x2 scale) starts with 120 SP; FBC chassis scales up to 320 SP."
    ],
    "tags": [
      "vitals",
      "vitality",
      "health",
      "structure",
      "30 base",
      "60 base",
      "320 sp",
      "synthetics",
      "stamina",
      "toughness",
      "direct health",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-karma-spending-actions",
    "title": "Karma Points Economy & The 5 Canonical Spending Actions (LAW-20)",
    "category": "core_resolution",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-20 & docs/game_rules/operator/1.01.Karma.md",
    "summary": "Characters have a default pool of 3 Karma Points (resets per session, no rest recovery). Exactly 5 canonical spending actions (1 KP each) provide tactical agency; Metaphysics spends 0 Karma Points.",
    "mechanic_formula": "Starting Pool = 3 KP | 5 Actions @ 1 KP each | 0 KP on Metaphysics (LAW-20) | Karmic Debt Limit = Charisma + 1",
    "rules_text": "Karma represents tactical luck and narrative control:\n- Pool Management:\n  * Starting baseline is 3 Karma Points.\n  * Resets to full at the start of each session; does NOT recover through short or long rest.\n  * Maximum pool increased by the Karmic Blessing feature (+1 per rank) or GM story milestones.\n- The 5 Canonical Karma Spending Actions (1 KP each — Metaphysics NEVER costs Karma Points per LAW-20):\n  1. \"I Got This\": Declared BEFORE rolling. Grants Advantage on any single roll (attacks, saves, checks, damage).\n  2. \"Not What I Meant\": Declared IMMEDIATELY AFTER an initial roll. Discard and reroll an Ability Check or non-combat Skill Check (must accept 2nd result; combat/attack rolls excluded).\n  3. \"Shake it Off\": Declared anytime suffering a temporary condition. Reduces condition severity by 1 stage (e.g. Major to Minor for Poisoned, Stunned, Blinded).\n  4. \"Second Wind\": 1 full minute of focus replaces a Light Rest; recharges daily limited-use abilities, traits, and special attacks.\n  5. \"By Will Alone\": Declared with GM approval. Push past normal limits or emulate a feature for a scene.\n- Negative Karma (Karmic Debt):\n  * May spend into negative karma up to Charisma score + 1. GM may impose Disadvantages or NPC luck bonuses.",
    "examples": [
      "Operative declares 'I Got This' before firing a plasma sniper shot: rolls 2d10 attack twice with Advantage.",
      "Operative afflicted by Stunned spends 1 KP on 'Shake it Off' to reduce condition severity one stage."
    ],
    "tags": [
      "karma",
      "karma points",
      "law-20",
      "0 kp metaphysics",
      "i got this",
      "not what i meant",
      "shake it off",
      "second wind",
      "by will alone",
      "karmic debt",
      "core_resolution",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-augmentations-body-alteration-tiers",
    "title": "Augmentation System: Body Alteration Tiers (No Max Strain, 320 SP FBC Ceiling)",
    "category": "technology",
    "citation": "docs/game_rules/architect/99. TECHNOLOGY, AUGMENTATIONS MATRIX.md",
    "summary": "The Augmentation system has NO max strain. Tiers are defined by physical body alteration percentages: Augmentation (<20%), Heavy Augmentation (<50%), and Severe Augmentation (>50% up to FBC, scaling up to 320 SP).",
    "mechanic_formula": "Tier 1: Augmentation (<20% alteration) | Tier 2: Heavy Augmentation (<50% alteration) | Tier 3: Severe Augmentation (>50% up to FBC / 320 SP ceiling)",
    "rules_text": "Cybernetic and biological modifications are categorized without strain ceilings:\n- Strain Ceilings Removed: There is NO maximum strain score limiting cyberware installation.\n- The 3 Body Alteration Tiers:\n  1. Augmentation (Tier 1): < 20% body alterations. Minor prosthetics, sensory upgrades, standard subdermal armor, and utility cyberware.\n  2. Heavy Augmentation (Tier 2): < 50% body alterations. Extensive industrial/military hardware, structural skeletal reinforcement, and bulky limbs.\n  3. Severe Augmentation (Tier 3): > 50% body alterations up to Full Body Conversion (FBC, scaling up to 320 SP). More machine or bio-construct than original being; allows radical physiological and size alterations.\n- Negligible Fashionware (< 5%): Basic subdermal ID chips, cosmetic bioware, and skinwatches require no feature.",
    "examples": [
      "Operative replaces a cybernetic forearm (<20% body alteration): classified as Tier 1 Augmentation.",
      "Operative undergoes Full Body Conversion (>50% body alteration, up to 320 SP): classified as Tier 3 Severe Augmentation."
    ],
    "tags": [
      "augmentations",
      "cybernetics",
      "bioware",
      "no max strain",
      "body alteration",
      "heavy augmentation",
      "severe augmentation",
      "full body conversion",
      "320 sp",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-mecha-vehicles-all-sorts",
    "title": "Mecha Taxonomy & Biological Mount Bifurcation (LAW-57)",
    "category": "technology",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-57 & docs/game_rules/architect/99. TECHNOLOGY, MECHA MATRIX.md",
    "summary": "Mecha encompasses mechanical vehicles of all sorts (hoverboards, motorcycles, cars, power armor, walkers, jets, starships) running on Structure Points (SP). Biological Mounts & Living Cavalry remain Vitality/Health (LAW-57).",
    "mechanic_formula": "Mechanical Mecha = SP (60 * Scale) | Biological Mounts & Living Cavalry = Vitality & Health (LAW-57)",
    "rules_text": "Mecha and mounts follow strict physiological bifurcation (LAW-57):\n- Universal Mechanical Scope (Structure Points):\n  * Personal Conveyances: Hoverboards, mag-skiffs, jump-harnesses.\n  * Wheeled & Ground Vehicles: Motorcycles, technicals, armored cars, tanks.\n  * Exoskeletons & Power Armor: Powered battle suits, heavy environmental rigs.\n  * Walkers: Bipedal, tripedal, and quad-legged tactical combat walkers.\n  * Atmospheric Aircraft: Fighter jets, VTOL gunships, planetary shuttles.\n  * Spacecraft & Starships: System corvettes, frigates, cruisers, dreadnoughts.\n- Biological Mounts & Living Cavalry (LAW-57): Living steeds, war-beasts, and organic mounts keep Vitality/Health pools rather than Structure Points, scaling with Size Tier and carrying modular tack/barding.\n- Vitals & Scale: Mechanical mecha operate on Structure Points (60 SP base for Medium size), scaled by the 14 volumetric size categories.\n- Modular Sockets: Mecha feature modular socket allocations for weapon hardpoints, sensor suites, shield capacitors, and meta-tech invocation modules.",
    "examples": [
      "A military combat hoverboard is classified under Mecha as a Small personal vehicle with Structure Points.",
      "A genetically engineered war-steed uses LAW-57 Biological Mount Vitality/Health pools rather than Structure Points."
    ],
    "tags": [
      "mecha",
      "law-57",
      "biological mounts",
      "vehicles",
      "hoverboards",
      "motorcycles",
      "cars",
      "power armor",
      "walkers",
      "fighter jets",
      "starships",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-euft-micro-modifiers-productivity",
    "title": "EUFT Linear Micro-Modifiers, Liquidity Gap & Productivity Engine",
    "category": "economatrix",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § II. EUFT & Forge Math",
    "summary": "Non-multiple-of-5 Crafting CRs use flat Linear Micro-Modifiers (+1 CR x1.30, +2 x1.75, +3 x2.30, +4 x3.00, -1 Flaw x0.75). Liquidity Gap pays Value(Item CR) - Value(WS). Daily PP = (Craft Check - 10) * Tool Tier * Crew Size.",
    "mechanic_formula": "Value = 10 * 4^(Base_5_CR/5) * MicroMod (+1:x1.30, +2:x1.75, +3:x2.30, +4:x3.00, -1:x0.75) | Gap = Value(Item CR) - Value(WS) | Daily PP = (Check - 10) * ToolMult * Crew",
    "rules_text": "Economic Unified Field Theory (EUFT) deterministic valuation, purchasing, salvage, and fabrication rules:\n- Linear Micro-Modifiers (Offset from Base Multiple of 5 CR):\n  * -5 CR Clean Down-Tier: x0.25 | -2 CR Clean TL 2: x0.575 | -1 CR Flaw: x0.75 (8 Ꞓ floor)\n  * +0 CR Base Interval: x1.00 (10 * 4^[CR/5]; extends through CR 50 = 10,485,760 Ꞓ, CR 55 Ascendant = 41,943,040 Ꞓ, and CR 60 Sovereign Playable Ceiling = 167,772,160 Ꞓ; 1 MꞒ = 1,000,000 Ꞓ)\n  * +1 CR Upgrade Offset: x1.30\n  * +2 CR Upgrade Offset: x1.75\n  * +3 CR Upgrade Offset: x2.30\n  * +4 CR Upgrade Offset: x3.00\n- Wealth Score (WS 0 Indebted [-5 CP] to WS 60 Playable Cap / WS 80+ Ruler) & Liquidity Gap:\n  * Auto-Buy: Item CR <= Character WS costs 0 liquid Credits. Operators may pool liquid Credits, NEVER Wealth Scores.\n  * Liquidity Gap: Liquid Cost = Value(Item CR) - Value(Character WS). Permanent WS Upgrade Cost = Value(Target WS) - Value(Current WS).\n- Liquidity Drag & Fence Rate:\n  * Legal Goods / Real Estate sell at 50% Value; Pristine Materials cost 50% Value; Black Market sells at 20%-25%; Unrefined Scrap retains 10% Value (requires 5x target item Value in scrap mass). Bulk Saturation buyer checks: 1 unit CR 10, 10 units CR 20, 100 units CR 40.\n- Productivity Engine & Architecture Taxes:\n  * Target PP = Credit Value. Tool Tier Multipliers: Tier 0 Improvised (x1), Tier 1 Basic (x10), Tier 2 Advanced (x50), Tier 3 Industrial (x200, min 10 crew), Tier 4 Nanoforge / Bio Cultivation (x1,000), Tier 5 Genesis (x5,000, min 100 crew). Solitary Crafter on Tier 3/5 without crew is capped at Vocation Rank * 100 PP/day.\n  * Disconnected Module Rule & Mutually Exclusive Mobile Tax (LAW-60): Price Structural Shell CR (plus any Disconnected Component Credit Summation and +25% 0-Socket Integration Credit Surcharge) cleanly. Two-tier 20% Mobile Structure Tax charges EITHER mobile_chassis_tax_modules OR mobile_chassis_tax_20pct_credits, never both.",
    "examples": [
      "CR 18 Stealth Suit = CR 15 Base (640 Ꞓ) * x2.30 (+3 CR offset) = 1,472 Credits. An Affluent Operator (WS 15 = 640 Ꞓ) pays a Liquidity Gap of 1,472 - 640 = 832 Credits."
    ],
    "tags": [
      "euft",
      "cr 55 ascendant",
      "micro-modifiers",
      "liquidity gap",
      "fence rate",
      "productivity points",
      "tool tier",
      "disconnected module",
      "mobile chassis tax",
      "wealth score",
      "economatrix",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-law60-cross-forge-guardrails",
    "title": "LAW-60 Cross-Forge Guardrails & LAW-01..LAW-60 Parity",
    "category": "technology",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-60 / RIP-102",
    "summary": "Enforces LAW-60 / RIP-102 cross-forge parity: Highest-Complexity Assembly CR + Disconnected Components (+25% 0-Socket surcharge), Shield MP = 5 x Field DR, 2 CP active TL 5 implant floor, +0 CR Cultural Skins, Meta-Tech Scale CR Floor, and Automata Command Bandwidth.",
    "mechanic_formula": "Shield MP = 5 x Field DR | TL 5 Active Floor >= 2 CP | Meta-Tech CR >= max(15+Rank+TLMod, HostBaseCR) + 5/10 | Automata Limit = 1 + max(0, INT)",
    "rules_text": "All Tier 0 through Tier 3 crafting and validation follows LAW-60 / RIP-102 across LAW-01 through LAW-60:\n- Cross-Forge Valuation: Complex assemblies use Highest-Complexity Assembly CR plus Disconnected Component Credit Summation (applying a +25% 0-Socket Integration Credit Surcharge on standalone component value). CR 55 represents Ascendant (Apex / Super-Capital) at 41,943,040 Ꞓ.\n- Force Field Capacity & Armor: Personal Force Field Matrix Points equal 5 x Field DR (vehicular/structural = 5 x Field DR x Scale); Power Armor runs under Single-Track Regime 1 in Q-295.\n- Augmentations & Aesthetics: High-tier active, stealth, gravity, or dimensional TL 5 implants enforce a minimum 2 CP floor. Pure Cultural Aesthetic Skins carry +0 CR (+0% Cost), separate from +1 CR / +2 CR Regional Engineering Packages.\n- Meta-Tech Scale CR Floor & UDU Mass: Mounted/structural Meta-Tech enforces CR Floor = max(15 + Rank + TL Mod, Host Chassis Base CR) with +5 CR for Mounts and +10 CR for Modules. UDU mass ceilings step 100:1 per tier (1 Metric Ton = 0.1 Module).\n- Automata Command Bandwidth: An Operator without a Drone Command Console controls at most 1 + max(0, INT) simultaneous 0 CP non-sapient Automata (PR 0-2).",
    "examples": [
      "A Shield DR 10 emitter holds 50 Matrix Points (5 x 10 = 50 MP).",
      "An Operator with INT +2 and no Drone Command Console can coordinate up to 3 active Automata units concurrently."
    ],
    "tags": [
      "law-60",
      "rip-102",
      "shield mp",
      "tl 5",
      "cultural skin",
      "regional engineering",
      "meta-tech scale cr",
      "automata bandwidth",
      "cr 55",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-udu-hierarchy-compression-garaging",
    "title": "10:1 UDU Displacement Hierarchy, Socket Compression & Mecha Garaging",
    "category": "technology",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § III. UDU, Combat & Scaling",
    "summary": "Universal Displacement Units convert strictly at 10:1 (10 Nodes = 1 Socket, 10 Sockets = 1 Mount, 10 Mounts = 1 Module). Compression adds +5/+10 CR (max 1 tier). Mecha Garaging requires 1 Mount per Scale Multiplier.",
    "mechanic_formula": "10 Nodes (<10g) = 1 Socket (<1kg) | 10 Sockets = 1 Mount (<100kg) | 10 Mounts = 1 Module (<10T) | Garaging: 1 Mount = 1 Scale Mult",
    "rules_text": "Hardware displacement, miniaturization, and vehicular hangar rules:\n- The 10:1 UDU Hierarchy & Meta-Tech Invocation Capacity:\n  * Tier 0 Node (Implant, <10g): 10 Usable Nodes = 1 Socket (Rank 10 capacity).\n  * Tier 1 Socket (Personal, <1kg): 1 Socket = Rank 10; 2 Sockets = Rank 20; 3 Sockets = Rank 30.\n  * Tier 2 Mount (Mecha/Vehicle, <100kg): 1 Mount = 10 Usable Sockets (up to Rank 30 Pinnacle).\n  * Tier 3 Module (Architecture, <10 Tons / 20x20 ft): 1 Module = 10 Usable Mounts (Strategic Scale).\n- Socket Compression & Miniaturization:\n  * -25% Displacement Compression: +5 CR.\n  * -50% Displacement Compression: +10 CR.\n  * Integrated / Concealed Mounting: +5 CR.\n  * Hard Ceiling: Hardware may be miniaturized by at most 1 UDU Tier (Tier 3 Modules can NEVER compress into Tier 1 Personal Sockets).\n- Mecha Scale & Garaging Rule:\n  * Vehicle/Mecha table Structure Points (SP) are already pre-calculated (never multiply table SP a second time). Apply active Scale Multiplier strictly to weapon damage, movement speed, and weapon range.\n  * Garaging Displacement: Small (x0.5) = 0.5 Mounts, Medium (x1) = 1 Mount, Large (x2) = 2 Mounts, Huge (x5) = 5 Mounts, Gargantuan (x10) = 1 Module, Colossal (x20) = 2 Modules, Enormous (x40) = 4 Modules, Titanic (x80) = 8 Modules.",
    "examples": [
      "Garaging two Huge Combat Walkers (x5 Scale Multiplier each) requires 10 Mounts = 1.0 Hangar Module."
    ],
    "tags": [
      "udu",
      "nodes",
      "sockets",
      "mounts",
      "modules",
      "socket compression",
      "garaging",
      "scale multiplier",
      "meta-tech",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-archetype-80cp-chassis-and-cosmic-entities",
    "title": "Optional 80-CP Archetype Chassis (LAW-58), Hindrance Cap & Cosmic Entity Template",
    "category": "character_creation",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-58 & docs/game_rules/architect/05.00.CosmicEntities.md",
    "summary": "Starting 150 CP can optionally anchor an 80-CP Archetype Chassis (LAW-58) + 70-CP Customization. Personal Hindrances cap at +10 CP (Species flaws exempt). Non-Corporeal Cosmic Entities operate on WIS/INT, Metaphysical SP (60 base + 5/CP), and Possession/Manifestation.",
    "mechanic_formula": "150 CP = Optional 80 CP Chassis (15 Pri + 10 Sec + 24 Essential + 18 Supporting + 13 Traits/Features) + 70 CP Custom | Personal Hindrance Cap = +10 CP | Revive = -5 AP Debt & 0 KP",
    "rules_text": "Canonical character chassis math, mortality revivification, and non-corporeal entity mechanics:\n- Optional 80-CP Archetype Chassis Breakdown (LAW-58 — players may instead build purely freeform from 150 CP):\n  * Primary Attribute (+3): 15 CP (5 CP per +1)\n  * Secondary Attribute (+2): 10 CP (5 CP per +1)\n  * 4 Essential Skills at Rank 6 (Trained): 24 CP (1 CP/Rank)\n  * 6 Supporting Skills at Rank 3 (Novice): 18 CP (1 CP/Rank)\n  * 2 Signature Traits (1 CP each) + 3 Recommended Core Features (9 CP): 13 CP\n- Personal Hindrance Cap & Revivification:\n  * Standard personal character hindrances grant at most +10 CP; Species-level disadvantages and cybernetic Stigmas are exempt from the 10-CP cap.\n  * Returning from clinical death imposes -5 Award Points (AP) Debt and drains current Karma Points to 0.\n- Cosmic Entities (Non-Corporeal & Extra-Planar Template):\n  * Native state lacks physical STR, AGI, and STA; Intellect substitutes for AGI (Phase Defense/Initiative), Wisdom substitutes for STA (Metaphysical Toughness DR & Avatar Stability = WIS + 5), and Charisma governs Avatar Presence.\n  * Operates on Base 60 Metaphysical Structure Points (+5 SP per 1 CP), interacting physically via Manifestation (Projected Avatar) or Possession (Mind [Control] Check vs Target Willpower Save: 2d10 + 2 + [2 * WIS] + Feature).",
    "examples": [
      "An extra-planar Egregore manifests an avatar with Base 60 Metaphysical SP; when disrupted at 0 SP, its Avatar Stability is WIS + 5 before banishment for 1d10 days."
    ],
    "tags": [
      "80 cp chassis",
      "law-58",
      "archetype chassis",
      "hindrance cap",
      "revivification",
      "award points debt",
      "cosmic entities",
      "egregore",
      "non-corporeal",
      "possession",
      "character_creation",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-law61-linear-scale-envelopes",
    "title": "LAW-61 Linear Scale Multipliers & Multi-Story Architectural Envelopes (RIP-103)",
    "category": "technology",
    "citation": "docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-61 & docs/game_rules/architect/technology/architecture/99.Tech.Architecture.ForgeProtocol.md",
    "summary": "Hull DR, Field DR, Shield MP, Regen, and Weapon Penetration scale linearly with Scale Multiplier (Thermal Lance Base Pen 10); multi-story structures scale Envelope Mounts, Shield MP, Regen, and Class A Credits by Footprint Scale x Stories.",
    "mechanic_formula": "Scaled Hull/Field DR = Base DR * Scale | Mecha Shield MP = 5 * Scaled Field DR | Arch Shield MP = 5 * Scaled Field DR * Stories | Envelope Scale = Footprint Scale * Stories | Scaled Pen = Base Pen * Scale",
    "rules_text": "Canonical LAW-61 / RIP-103 linear scaling rules across Tier 2 Mecha and Tier 3 Architecture:\n- Linear Armor, Shield & Penetration Scaling: Scaled Hull DR = Base Plating DR * Scale Multiplier (Medium x1 Power Armor stays 1x; sub-Medium drones round min 1 if Base DR > 0). Scaled Field DR = Base Field DR * Scale Multiplier; Mecha Shield MP = 5 * Scaled Field DR; Shield Regen = Base Regen * Scale Multiplier; Scaled Weapon Penetration = Base Pen * Scale Multiplier (Thermal Lance unified to Base Pen 10).\n- DR-shredding & Hull Buff Modifiers scale linearly (Heavy Particle Beam -2*Scale, Harvester Saw -2*Scale, Bulwark +5*Scale, Psionic Ward Lattice 10*Scale DR, VFT Bastion Mode +100% Scaled Hull DR).\n- Bare Civil Walls vs Military Plating: Bare unarmored building walls stay flat unscaled TL 0-5 Civil Shell DR (2 / 6 / 8 / 12 / 18 / 25); installed military Physical Hull Plating applies Base Plating DR * Footprint Scale whenever higher.\n- Multi-Story Envelope Scaling (Stories > 1): Wall and shield thickness scale strictly by Footprint Scale; Envelope Mounts, Shield MP (5 * Scaled Field DR * Stories), Regen, and Class A Envelope Credits multiply by Envelope Scale = Footprint Scale * Stories. Class A systems sum at Standalone EUFT * Envelope Scale on both initial builds and retrofits (Class B discrete hardpoints sum at 1x).",
    "examples": [
      "Huge (x5) Mecha with Nanocarbon Weave (Base DR 15) and Kinetic Barrier (Base DR 10): Hull DR 75, Shield DR 50, Shield MP 250, Heavy Railgun (Base Pen 10) Scaled Pen 50.",
      "3-Story Gargantuan (x10) Citadel with Omnishield (Base DR 15): Shield DR 150, Envelope Scale 30, Shield MP = 5 * 150 * 3 = 2,250."
    ],
    "tags": [
      "law-61",
      "rip-103",
      "scale multiplier",
      "envelope scale",
      "multi-story",
      "shield mp",
      "thermal lance",
      "bare civil walls",
      "class a credits",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  },
  {
    "id": "mech-law62-special-materials-rha",
    "title": "LAW-62 RHA Structural Calibration, Geometric Scaling & Special Weapon Substrates (Q-309)",
    "category": "technology",
    "citation": "docs/game_rules/architect/technology/core/99.Tech.Materials.md § I–V (Q-309) & 00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md § LAW-62",
    "summary": "All 59 structural materials and 32 weapon/ammo substrates anchor to 1.00 in (25.4 mm) RHA Hard Steel (DR_RHA = 20, alpha = 0.75, Arch Base Plating = round(5 * I_DR), S_RHA = 20 SP, beta = gamma = 1/3, Hyper-Dense +2 Pen >= 1.90x RHA).",
    "mechanic_formula": "DR_Tangent(t) = round(20 * I_DR * t^0.75) | Arch Base Plating = round(5 * I_DR) | SP_Hom(A,t) = round(20 * I_S * (A/10)^(1/3) * t^(1/3)) | Total_Mat_Pen = max(0, round(3*log2(I_DR))) + (+2 if density >= 1.90x RHA) | Total_Pen = Innate + max(Total_Mat_Pen, Edge_Upgrade_Pen) + Ammo",
    "rules_text": "Canonical LAW-62 / RIP-104 special materials physics anchored in 99.Tech.Materials (Q-309):\n- RHA Rosetta Stone: 1.00 in (25.4 mm) RHA Hard Steel (7.80-7.85 g/cm3) anchors I_DR = 1.00, I_S = 1.00, DR_RHA = 20, Arch Base Plating = 5 * I_DR (x Footprint Scale per LAW-61), and S_RHA = 20 SP per 10 sq ft panel.\n- Geometric Scaling: DR_Tangent(t) = round(20 * I_DR * t^0.75). SP_Homogeneous(A,t) = round(20 * I_S * (A/10)^(1/3) * t^(1/3)); SP_Unliving = round(0.50 * SP_Homogeneous). Broken Threshold = floor(0.50 * Max SP) halves DR. Cover_DR_Penetration = DR_Tangent(t) + floor(SP_Panel / 4).\n- Composite Synergy: Hard ceramic strike-face + ductile backing cancels Brittle/Ablative/Shatter tags without additive same-domain DR (LAW-03/53). Mosaic 50 x 50 mm tiling arrests crack propagation.\n- Weapon Penetration & Hyper-Dense Threshold: Base_Mat_Pen = max(0, round(3 * log2(I_DR))). Unified Hyper-Dense +2 Density_Pen_Bonus applies at >= 1.90x RHA (15.0+ g/cm3: Tungsten Carbide 1.99x, DU 2.43x, Superdense 2.00x [+8/+10], Bonded Superdense 2.25x [+11/+13], Neutronium 10.00x+ [+14/+16]). Stacking Cap: Total_Pen = Innate_Type_Pen + max(Total_Mat_Pen, Edge_Upgrade_Pen) + Ammo_Pen (x Scale at Tier 2; Force Fields remain immune per LAW-51).\n- Master Catalogs: 59 Structural Materials and 32 Weapon & Ammunition Substrates; LAW-36 Aramid Ballistic Weave replaces Earth trademark Kevlar.",
    "examples": [
      "1.00 in RHA Steel (I_DR=1.0, I_S=1.0, 10 sq ft): DR 20, Arch Base Plating 5, SP 20 (Unliving 10), Broken <10 SP, Cover_DR_Pen 25.",
      "Superdense blade (I_DR=7.0, density 2.00x RHA, Edge_Upgrade_Pen 4, Innate 1, Ammo 2): Base_Mat_Pen 8 + Hyper-Dense 2 = 10; Total_Pen = 1 + max(10, 4) + 2 = 13."
    ],
    "tags": [
      "law-62",
      "rip-104",
      "q-309",
      "rha",
      "special materials",
      "hyper-dense",
      "penetration stacking",
      "aramid ballistic weave",
      "59 materials",
      "32 substrates",
      "technology",
      "rules",
      "mechanics",
      "bastion"
    ],
    "status": "approved",
    "updatedAt": "2026-12-20T11:03:48.545Z"
  }
];

export default BASTION_MECHANICS_DATASET;
