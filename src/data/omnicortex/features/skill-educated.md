---
id: skill-educated
v6_id: feat_educated
name: Educated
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
prerequisites: 'Academics 5, Any Knowledge Skill 5'
description: >-
  The character has received extensive, rigorous formal university schooling or
  possesses a lifelong, voracious appetite for reading and scholarly literature.
benefit: >-
  Gain a +2 Bonus to Academics and a +1 Bonus to ALL 21 Knowledge Skills
  (1.07.Mental.Knowledge A–M and 1.07.Mental.Knowledge.N_T N–T, including
  Knowledge [Sabotage] per LAW-46).
effect: +2 bonus to Academics and +1 to all 21 Knowledge Skills (LAW-46)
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
  - target: mental-academics
    type: skill
    value: 2
    mode: competence
    description: +2 competence bonus to Academics
  - target: Knowledge
    type: skill
    value: 1
    mode: competence
    description: +1 competence bonus to all Knowledge Skills
keywords: 'educated, skill, special-feature, received, extensive, formal'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to **Academics** and a **+1 Bonus** to **ALL 21 Knowledge
  Skills** (1.07.Mental.Knowledge A–M and 1.07.Mental.Knowledge.N_T N–T,
  including *Knowledge [Sabotage]* per **LAW-46**).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Educated

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Academics 5, Any Knowledge Skill 5

## Description
The character has received extensive, rigorous formal university schooling or possesses a lifelong, voracious appetite for reading and scholarly literature.

## Mechanics & Benefit
Gain a **+2 Bonus** to **Academics** and a **+1 Bonus** to **ALL 21 Knowledge Skills** (1.07.Mental.Knowledge A–M and 1.07.Mental.Knowledge.N_T N–T, including *Knowledge [Sabotage]* per **LAW-46**).
