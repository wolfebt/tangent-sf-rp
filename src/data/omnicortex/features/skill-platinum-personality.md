---
id: skill-platinum-personality
v6_id: feat_platinum_personality
name: Platinum Personality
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
prerequisites: 'Golden Smile, Charisma 4, Bluff 11, Diplomacy 11'
description: >-
  The character radiates effortless trustworthiness, poise, and magnetic
  charisma.
benefit: >-
  You may make all Bluff and Diplomacy checks with Advantage (rolling 2d10 +
  1d10 and keeping the highest 2 dice).
effect: >-
  Make all Bluff and Diplomacy checks with Advantage (2d10 + 1d10 keep highest
  2)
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
  - target: social-manipulation
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: Bluff and Diplomacy interactions
    description: 'Advantage on all Bluff and Diplomacy checks (Roll 3d10, take best 2)'
keywords: 'platinum personality, skill, special-feature, platinum, personality, feature:'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may make all Bluff and Diplomacy checks with Advantage (rolling 2d10 +
  1d10 and keeping the highest 2 dice).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Platinum Personality

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Golden Smile, Charisma 4, Bluff 11, Diplomacy 11

## Description
The character radiates effortless trustworthiness, poise, and magnetic charisma.

## Mechanics & Benefit
You may make all Bluff and Diplomacy checks with Advantage (rolling 2d10 + 1d10 and keeping the highest 2 dice).
