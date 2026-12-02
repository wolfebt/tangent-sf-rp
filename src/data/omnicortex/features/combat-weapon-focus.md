---
id: combat-weapon-focus
v6_id: feat_weapon_focus
name: Weapon Focus
category: features
feature_category: Combat
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multiple
feature_mode: Multiple
prerequisites: Combat Skill 1
description: >-
  Extensive training with a specific weapon type (e.g., Laser Rifle, Longsword,
  Plasma Pistol).
benefit: >-
  +1 Strike with chosen weapon plus damage-type perk (+1 Weapon Penetration, +1
  Bleed, or +1 Save/Stun CR)
effect: >-
  +1 Strike with chosen weapon plus damage-type perk (+1 Weapon Penetration, +1
  Bleed, or +1 Save/Stun CR)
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
  - target: armor-dr
    type: combat
    value: 1
    mode: inherent
    description: +1 DR
  - target: Strike with that weapon
    type: skill
    value: 1
    mode: inherent
    description: +1 to Strike with that weapon
  - target: Bleed damage
    type: skill
    value: 1
    mode: inherent
    description: +1 to Bleed damage
  - target: Stun CR
    type: skill
    value: 1
    mode: inherent
    description: +1 to Stun CR
keywords: >-
  weapon focus, combat, special-feature, combat-maneuver, tactical-edge,
  extensive
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  +1 Strike with chosen weapon plus damage-type perk (+1 Weapon Penetration, +1
  Bleed, or +1 Save/Stun CR)
rules: |-
  [Multiple] May be taken for different weapons.

  **Notes:** Multiple (per weapon type)
source_doc: operator/features/1.08.CombatFeatures.D_W
schema_version: v6.309
---
# Weapon Focus

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Combat Skill 1

## Description
Extensive training with a specific weapon type (e.g., Laser Rifle, Longsword, Plasma Pistol).

## Mechanics & Benefit
+1 Strike with chosen weapon plus damage-type perk (+1 Weapon Penetration, +1 Bleed, or +1 Save/Stun CR)

## Special Rules
[Multiple] May be taken for different weapons.

**Notes:** Multiple (per weapon type)
