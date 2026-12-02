---
id: skill-logical
v6_id: feat_logical
name: Logical
category: features
feature_category: Skill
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
prerequisites: None
description: >-
  The character approaches and dissects problems with cold, hard, unclouded
  analytical rationality and rigor.
benefit: >-
  Gain a +2 Bonus to Reason (Logic) sub-attribute checks and Saving Throws (2d10
  + 2 + 2 x INT in 1.01.Attributes, stacking cleanly with 1.08.AbilityFeatures
  Insightful Reason), and you may Take 10 on Reason (Logic) checks even while
  under active stress.
effect: >-
  +2 to Reason (Logic) checks and saves; may Take 10 on Reason (Logic) checks
  even under stress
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
  - target: Logic
    type: save
    value: 2
    mode: inherent
    description: +2 on Logic Checks
  - target: Logic
    type: save
    value: 10
    mode: inherent
    description: +10 on Logic Checks
  - target: Logic
    type: take_10
    value: 10
    mode: inherent
    description: May take 10 on Logic Checks
keywords: 'logical, skill, special-feature, approaches, problems, rationality'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to **Reason (Logic)** sub-attribute checks and Saving
  Throws (2d10 + 2 + 2 x INT in 1.01.Attributes, stacking cleanly with
  1.08.AbilityFeatures *Insightful Reason*), and you may **Take 10** on **Reason
  (Logic)** checks even while under active stress.
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Logical

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character approaches and dissects problems with cold, hard, unclouded analytical rationality and rigor.

## Mechanics & Benefit
Gain a **+2 Bonus** to **Reason (Logic)** sub-attribute checks and Saving Throws (2d10 + 2 + 2 x INT in 1.01.Attributes, stacking cleanly with 1.08.AbilityFeatures *Insightful Reason*), and you may **Take 10** on **Reason (Logic)** checks even while under active stress.
