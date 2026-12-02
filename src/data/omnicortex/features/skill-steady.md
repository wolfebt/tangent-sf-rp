---
id: skill-steady
v6_id: feat_steady
name: Steady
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
  The character possesses exceptional kinesthetic balance, sure-footedness, and
  steady hands.
benefit: >-
  Gain a +2 Bonus to Acrobatics and Athletics (including Balancing and Climbing)
  checks (1.07.Physical Q-194) and a +1 Bonus to Reflex sub-attribute checks and
  Saving Throws (2d10 + 2 + 2 x AGI in 1.01.Attributes).
effect: +2 to Acrobatics and Athletics checks and +1 to Reflex checks and saves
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
  - target: Reflex
    type: save
    value: 1
    mode: inherent
    description: +1 on Reflex Checks
  - target: physical-acrobatics
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Balancing and ledge navigation
    description: +2 to Acrobatics (Balancing)
  - target: physical-athletics
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Hull and rock climbing
    description: +2 to Athletics (Climbing)
keywords: 'steady, skill, special-feature, excellent, balance'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to **Acrobatics** and **Athletics** (including Balancing
  and Climbing) checks (1.07.Physical Q-194) and a **+1 Bonus** to **Reflex**
  sub-attribute checks and Saving Throws (2d10 + 2 + 2 x AGI in
  1.01.Attributes).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Steady

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character possesses exceptional kinesthetic balance, sure-footedness, and steady hands.

## Mechanics & Benefit
Gain a **+2 Bonus** to **Acrobatics** and **Athletics** (including Balancing and Climbing) checks (1.07.Physical Q-194) and a **+1 Bonus** to **Reflex** sub-attribute checks and Saving Throws (2d10 + 2 + 2 x AGI in 1.01.Attributes).
