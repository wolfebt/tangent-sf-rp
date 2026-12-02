---
id: skill-self-sufficient
v6_id: feat_self_sufficient
name: Self Sufficient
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
  The character can take care of themselves in the wild, hostile wilderness, or
  isolated frontiers without external support.
benefit: >-
  Gain a +2 Bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T) and
  a +1 Bonus to Fortitude sub-attribute checks and Saving Throws (2d10 + 2 + 2 x
  STA in 1.01.Attributes).
effect: +2 to Knowledge (Survival) checks and +1 to Fortitude checks and saves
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
    value: 1
    mode: inherent
    description: +1 on Fortitude Checks
  - target: Survival
    type: skill
    value: 2
    mode: inherent
    description: +2 to Survival
keywords: 'self sufficient, skill, special-feature, themselves, without, support'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to **Knowledge (Survival)** checks
  (1.07.Mental.Knowledge.N_T) and a **+1 Bonus** to **Fortitude** sub-attribute
  checks and Saving Throws (2d10 + 2 + 2 x STA in 1.01.Attributes).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Self Sufficient

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character can take care of themselves in the wild, hostile wilderness, or isolated frontiers without external support.

## Mechanics & Benefit
Gain a **+2 Bonus** to **Knowledge (Survival)** checks (1.07.Mental.Knowledge.N_T) and a **+1 Bonus** to **Fortitude** sub-attribute checks and Saving Throws (2d10 + 2 + 2 x STA in 1.01.Attributes).
