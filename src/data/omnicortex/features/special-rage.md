---
id: special-rage
v6_id: feat_rage
name: Rage
category: features
feature_category: Special
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 5
is_multiple: false
multi: false
repeatable: true
acquisition_type: Staged
feature_mode: Staged
prerequisites: None
description: >-
  The character can unleash a surge of primal adrenal fury, trading defensive
  caution and calm intellectual focus for raw physical ferocity.
benefit: |-
  As a Free Action on your turn, you may enter a Rage:
   Gain: +2 Strength (+1 melee Strike/Damage and +4 Might Saves), +2 Stamina (granting +2 Base Toughness damage reduction [DR] and +4 to Fortitude Saves; per LAW-10 in 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 1.01.VitalityHealthStructure, Stamina never increases Health or Vitality pools), and +2 Willpower Saves.
   Suffer: -2 Penalty to Defense, and while raging you cannot execute skills requiring calm patience, fine concentration, or delicate technical precision (including Academics, Computers, Reason, and delicate Knowledge or Vocation tasks).
   Duration & Aftermath: Lasts for a number of combat rounds equal to 4 + New Stamina Score, after which the character becomes Fatigued (-2 penalty to physical checks in 3.00.StatusEffects) until completing a Light Rest or 1 KP Second Wind*.
effect: >-
  Free Action (4 + New STA Mod rounds): +2 STR, +2 STA (+2 Base Toughness DR &
  +4 Fortitude; 0 pool inflation per LAW-10), +2 Willpower, -2 Defense; ends in
  Fatigue
costs:
  cp: 3
  bp: 3
  credits: 0
  nodes: 0
  sockets: 0
  strain: 0
  focus: 0
  ap: 0
modifiers:
  - target: Will
    type: save
    value: 2
    mode: inherent
    description: +2 on Will Checks
  - target: defense-mod
    type: combat
    value: -2
    mode: inherent
    description: '-2 Defense'
keywords: 'rage, special, special-feature, primal, ignoring, safety'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: |-
  As a **Free Action** on your turn, you may enter a **Rage**:
    * **Gain:** **+2 Strength** (+1 melee Strike/Damage and +4 Might Saves), **+2 Stamina** (granting **+2 Base Toughness** damage reduction [DR] and **+4 to Fortitude Saves**; per LAW-10 in 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 1.01.VitalityHealthStructure, Stamina **never** increases Health or Vitality pools), and **+2 Willpower** Saves.
    * **Suffer:** **-2 Penalty to Defense**, and while raging you cannot execute skills requiring calm patience, fine concentration, or delicate technical precision (including **Academics**, **Computers**, **Reason**, and delicate **Knowledge** or **Vocation** tasks).
    * **Duration & Aftermath:** Lasts for a number of combat rounds equal to **4 + New Stamina Score**, after which the character becomes **Fatigued** (**-2** penalty to physical checks in 3.00.StatusEffects) until completing a Light Rest or 1 KP *Second Wind*.
rules: >-
  **Ranked:** Additional ranks grant extra daily/encounter Rage uses or
  heightened adrenal thresholds per campaign tier.
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Rage

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character can unleash a surge of primal adrenal fury, trading defensive caution and calm intellectual focus for raw physical ferocity.

## Mechanics & Benefit
As a **Free Action** on your turn, you may enter a **Rage**:
  * **Gain:** **+2 Strength** (+1 melee Strike/Damage and +4 Might Saves), **+2 Stamina** (granting **+2 Base Toughness** damage reduction [DR] and **+4 to Fortitude Saves**; per LAW-10 in 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 1.01.VitalityHealthStructure, Stamina **never** increases Health or Vitality pools), and **+2 Willpower** Saves.
  * **Suffer:** **-2 Penalty to Defense**, and while raging you cannot execute skills requiring calm patience, fine concentration, or delicate technical precision (including **Academics**, **Computers**, **Reason**, and delicate **Knowledge** or **Vocation** tasks).
  * **Duration & Aftermath:** Lasts for a number of combat rounds equal to **4 + New Stamina Score**, after which the character becomes **Fatigued** (**-2** penalty to physical checks in 3.00.StatusEffects) until completing a Light Rest or 1 KP *Second Wind*.

## Special Rules
**Ranked:** Additional ranks grant extra daily/encounter Rage uses or heightened adrenal thresholds per campaign tier.
