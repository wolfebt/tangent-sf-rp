---
id: skill-attractive
v6_id: feat_attractive
name: Attractive
category: features
feature_category: Skill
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
prerequisites: Charisma 2
description: >-
  The character possesses striking physical beauty, symmetry, or magnetic appeal
  and presence that immediately captures attention and draws eyes across a room.
benefit: >-
  Gain a +2 Bonus to all Social checks (1.07.Social.Expression and
  1.07.Social.Manipulation) in situations where physical appearance and appeal
  are a meaningful factor (such as seduction, Vocation [Courtesan], Expression
  [Style] First Impressions, or gala introductions with compatible clades,
  subject to cross-clade Alien Mind Factor in 1.03 SPECIES).
effect: >-
  +2 bonus per rank to Social checks where physical appeal is a meaningful
  factor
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
  - target: social
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Where physical appearance is a factor
    description: +2 to Social checks where physical appearance is a factor
keywords: 'attractive, skill, special-feature, possesses, striking, physical'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to all Social checks (1.07.Social.Expression and
  1.07.Social.Manipulation) in situations where physical appearance and appeal
  are a meaningful factor (such as seduction, *Vocation [Courtesan]*,
  *Expression [Style]* First Impressions, or gala introductions with compatible
  clades, subject to cross-clade Alien Mind Factor in 1.03 SPECIES).
rules: >-
  This feature is **Ranked**, limited by your permanent **Charisma** score (1
  rank per Skill Stage in parity with 1.08 FEATURES Q-207: Rank 1 grants +2,
  Rank 2 grants +4, Rank 3 grants +6, up to permanent Charisma x 2).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Attractive

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Charisma 2

## Description
The character possesses striking physical beauty, symmetry, or magnetic appeal and presence that immediately captures attention and draws eyes across a room.

## Mechanics & Benefit
Gain a **+2 Bonus** to all Social checks (1.07.Social.Expression and 1.07.Social.Manipulation) in situations where physical appearance and appeal are a meaningful factor (such as seduction, *Vocation [Courtesan]*, *Expression [Style]* First Impressions, or gala introductions with compatible clades, subject to cross-clade Alien Mind Factor in 1.03 SPECIES).

## Special Rules
This feature is **Ranked**, limited by your permanent **Charisma** score (1 rank per Skill Stage in parity with 1.08 FEATURES Q-207: Rank 1 grants +2, Rank 2 grants +4, Rank 3 grants +6, up to permanent Charisma x 2).
