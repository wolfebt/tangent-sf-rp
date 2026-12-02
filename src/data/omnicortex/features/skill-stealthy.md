---
id: skill-stealthy
v6_id: feat_stealthy
name: Stealthy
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
prerequisites: Agility 2
description: >-
  The character moves like a shadow, slipping restraints, pockets, and sensor
  sweeps with practiced ease.
benefit: >-
  Gain a +2 Bonus to Acrobatics (Escapology specialty in 1.07.Physical) and
  Expression (Legerdemain) checks (1.07.Social.Expression), and gain a +4 Bonus
  to Stealth checks (1.07.Physical).
effect: >-
  +2 to Acrobatics (Escapology) and Expression (Legerdemain) checks, and +4 to
  Stealth checks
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
  - target: physical-stealth
    type: skill
    value: 4
    mode: competence
    description: +4 to Stealth
  - target: physical-acrobatics
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Escaping bonds and tight spaces
    description: +2 to Acrobatics
  - target: social-expression-legerdemain
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Concealing small items
    description: +2 to Legerdemain
keywords: 'stealthy, skill, special-feature, shadow'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to **Acrobatics** (Escapology specialty in 1.07.Physical)
  and **Expression (Legerdemain)** checks (1.07.Social.Expression), and gain a
  **+4 Bonus** to **Stealth** checks (1.07.Physical).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Stealthy

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Agility 2

## Description
The character moves like a shadow, slipping restraints, pockets, and sensor sweeps with practiced ease.

## Mechanics & Benefit
Gain a **+2 Bonus** to **Acrobatics** (Escapology specialty in 1.07.Physical) and **Expression (Legerdemain)** checks (1.07.Social.Expression), and gain a **+4 Bonus** to **Stealth** checks (1.07.Physical).
