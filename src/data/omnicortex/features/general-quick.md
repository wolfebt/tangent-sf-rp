---
id: general-quick
v6_id: feat_quick
name: Quick
category: features
feature_category: General
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: false
multi: false
repeatable: false
acquisition_type: Basic
feature_mode: Basic
prerequisites: Agility 1
description: >-
  The character is naturally fleet of foot and hair-trigger responsive when
  danger erupts.
benefit: >-
  Under LAW-29 Speed Scaling (1.01.Movement Q-012), permanently add +10 ft (+3
  m) to your 1x Base Movement Speed (raising a 30 ft / 10 m baseline to 40 ft /
  13 m) and gain +1 to Initiative.
effect: >-
  +10 ft (+3 m) to 1x Base Movement Speed and +1 to Initiative (scales LAW-22
  paces & Blitz Attack per LAW-29)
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
  - target: initiative-mod
    type: combat
    value: 1
    mode: inherent
    description: +1 Initiative
keywords: 'quick, general, special-feature, naturally'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Under **LAW-29 Speed Scaling** (1.01.Movement Q-012), permanently add **+10 ft
  (+3 m)** to your **1x Base Movement Speed** (raising a 30 ft / 10 m baseline
  to **40 ft / 13 m**) and gain **+1 to Initiative**.
rules: >-
  Because *Quick* increases your underlying **1x Base Movement Speed**, this
  increase scales across your LAW-22 Accelerated Movement multipliers (Jog 2x,
  Run 4x/5x, Sprint 6x/7x) AND increases the distance covered by your 1x Base
  Speed combat move action under **LAW-47 *Blitz Attack*** (1.08.CombatFeatures
  Q-209). Unlocks *Quicker*.
source_doc: operator/features/1.08.GeneralFeatures.N_Z
schema_version: v6.309
---
# Quick

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Agility 1

## Description
The character is naturally fleet of foot and hair-trigger responsive when danger erupts.

## Mechanics & Benefit
Under **LAW-29 Speed Scaling** (1.01.Movement Q-012), permanently add **+10 ft (+3 m)** to your **1x Base Movement Speed** (raising a 30 ft / 10 m baseline to **40 ft / 13 m**) and gain **+1 to Initiative**.

## Special Rules
Because *Quick* increases your underlying **1x Base Movement Speed**, this increase scales across your LAW-22 Accelerated Movement multipliers (Jog 2x, Run 4x/5x, Sprint 6x/7x) AND increases the distance covered by your 1x Base Speed combat move action under **LAW-47 *Blitz Attack*** (1.08.CombatFeatures Q-209). Unlocks *Quicker*.
