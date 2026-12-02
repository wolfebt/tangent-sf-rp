---
id: special-resistance
v6_id: feat_resistance
name: Resistance
category: features
feature_category: Special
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
prerequisites: Stamina 1
description: >-
  The character possesses a fortified immune system, redundant organ filtration,
  radiation-hardened cellular repair, or innate metaphysical warding against
  specific hazards.
benefit: >-
  Gain a +2 Bonus on all Saving Throws (1.01.Attributes) against one chosen
  hazard category: Disease, Poison, Radiation, or Metaphysics (Magic /
  Psionics).
effect: >-
  +2 bonus on Saving Throws against one chosen hazard category (Disease, Poison,
  Radiation, or Metaphysics)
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
  - target: Fortitude
    type: save
    value: 2
    mode: inherent
    description: +2 on all saving throws
  - target: Reflex
    type: save
    value: 2
    mode: inherent
    description: +2 on all saving throws
  - target: Will
    type: save
    value: 2
    mode: inherent
    description: +2 on all saving throws
keywords: 'resistance, special, special-feature, fortified, immune, system'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** on all **Saving Throws** (1.01.Attributes) against one
  chosen hazard category: **Disease**, **Poison**, **Radiation**, or
  **Metaphysics (Magic / Psionics)**.
rules: >-
  **Multiple:** May be selected multiple times, applying to a different hazard
  category each time (or stacking where authorized by innate Species traits).
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Resistance

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Stamina 1

## Description
The character possesses a fortified immune system, redundant organ filtration, radiation-hardened cellular repair, or innate metaphysical warding against specific hazards.

## Mechanics & Benefit
Gain a **+2 Bonus** on all **Saving Throws** (1.01.Attributes) against one chosen hazard category: **Disease**, **Poison**, **Radiation**, or **Metaphysics (Magic / Psionics)**.

## Special Rules
**Multiple:** May be selected multiple times, applying to a different hazard category each time (or stacking where authorized by innate Species traits).
