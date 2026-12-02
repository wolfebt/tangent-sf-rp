---
id: skill-golden-smile
v6_id: feat_golden_smile
name: Golden Smile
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
prerequisites: 'Silver Tongue, Charisma 2, Bluff 6, Diplomacy 6'
description: >-
  The character's disarming charm and practiced poise turn high-pressure
  negotiations and audacious bluffs into effortless, measured reliability.
benefit: >-
  You may choose to Take 10 (10 + Skill Rank + Charisma Modifier + Situational
  Modifiers) on Bluff and Diplomacy checks (1.07.Mechanics.TimeAndFocus Q-193),
  even when under active social pressure, hostile scrutiny, or high-stakes
  negotiation (establishing a rock-solid, Fumble-free social floor midway
  between Silver Tongue and Platinum Personality).
effect: >-
  May choose to Take 10 on Bluff and Diplomacy checks even under social pressure
  (LAW-50)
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
    type: take_10
    value: 10
    mode: conditional
    isSituational: true
    condition: High-stakes negotiation under stress
    description: Take 10 or roll extra +1d10 wild die on Bluff and Diplomacy checks
keywords: 'golden smile, skill, special-feature, golden, feature:, diplomacy'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may choose to **Take 10** (10 + Skill Rank + Charisma Modifier +
  Situational Modifiers) on **Bluff** and **Diplomacy** checks
  (1.07.Mechanics.TimeAndFocus Q-193), even when under active social pressure,
  hostile scrutiny, or high-stakes negotiation (establishing a rock-solid,
  Fumble-free social floor midway between *Silver Tongue* and *Platinum
  Personality*).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Golden Smile

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Silver Tongue, Charisma 2, Bluff 6, Diplomacy 6

## Description
The character's disarming charm and practiced poise turn high-pressure negotiations and audacious bluffs into effortless, measured reliability.

## Mechanics & Benefit
You may choose to **Take 10** (10 + Skill Rank + Charisma Modifier + Situational Modifiers) on **Bluff** and **Diplomacy** checks (1.07.Mechanics.TimeAndFocus Q-193), even when under active social pressure, hostile scrutiny, or high-stakes negotiation (establishing a rock-solid, Fumble-free social floor midway between *Silver Tongue* and *Platinum Personality*).
