---
id: skill-skill-mastery
v6_id: feat_skill_mastery
name: Skill Mastery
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
prerequisites: >-
  Skill Focus (in any two skills), with those Focused Skills at Rank 11+
  (Expert) or higher.
description: >-
  The character is so confident and drilled in their signature skills that
  external chaos and pressure cannot rattle their execution.
benefit: >-
  You may Take 10 (10 + Skill Rank + Governing Attribute Modifier + Situational
  Modifiers) on checks made with your qualifying Rank 11+ Focused Skills even
  when rushed, threatened, distracted, or actively engaged in combat
  (1.07.Mechanics.TimeAndFocus Q-193).
   * LAW-06 & LAW-45 Combat Calibration: Applies to non-attack technical, traversal, perception, medical, and operational skill checks performed during combat (still applying any applicable LAW-45 -5 to -30 successive action penalty if coupled as a 2nd through 7th action in the round); opposed combat Attack (Strike) rolls and Active Defense rolls are always rolled dynamically on 2d10.
effect: >-
  May Take 10 with all Focused skills at Rank 11+ even when rushed, threatened,
  or in active combat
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
  - target: Focused Skills
    type: take_10
    value: 10
    mode: competence
    isSituational: true
    condition: Mortal combat or severe stress
    description: May Take 10 on all focused skills (Rank 11+) even in combat
keywords: 'skill mastery, skill, special-feature, mastery, feature:, skills'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may **Take 10** (10 + Skill Rank + Governing Attribute Modifier +
  Situational Modifiers) on checks made with your qualifying **Rank 11+ Focused
  Skills** even when rushed, threatened, distracted, or actively engaged in
  combat (1.07.Mechanics.TimeAndFocus Q-193).
    * **LAW-06 & LAW-45 Combat Calibration:** Applies to non-attack technical, traversal, perception, medical, and operational skill checks performed during combat (still applying any applicable **LAW-45** -5 to -30 successive action penalty if coupled as a 2nd through 7th action in the round); opposed combat Attack (Strike) rolls and Active Defense rolls are always rolled dynamically on 2d10.
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Skill Mastery

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Skill Focus (in any two skills), with those Focused Skills at Rank 11+ (Expert) or higher.

## Description
The character is so confident and drilled in their signature skills that external chaos and pressure cannot rattle their execution.

## Mechanics & Benefit
You may **Take 10** (10 + Skill Rank + Governing Attribute Modifier + Situational Modifiers) on checks made with your qualifying **Rank 11+ Focused Skills** even when rushed, threatened, distracted, or actively engaged in combat (1.07.Mechanics.TimeAndFocus Q-193).
  * **LAW-06 & LAW-45 Combat Calibration:** Applies to non-attack technical, traversal, perception, medical, and operational skill checks performed during combat (still applying any applicable **LAW-45** -5 to -30 successive action penalty if coupled as a 2nd through 7th action in the round); opposed combat Attack (Strike) rolls and Active Defense rolls are always rolled dynamically on 2d10.
