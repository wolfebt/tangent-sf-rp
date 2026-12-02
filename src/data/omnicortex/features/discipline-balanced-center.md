---
id: discipline-balanced-center
v6_id: feat_balanced_center
name: Balanced Center
category: features
feature_category: Discipline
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
  Centering Expert, and Discipline Expertise in all awakened Discipline Focus
  Skills in which the character holds Rank 1 or higher.
description: >-
  The character achieves seamless equilibrium between opening the conduit
  (Attune) and shaping reality (Discipline Focus).
benefit: >-
  You may Take 10 on Discipline Focus Skill Checks even when threatened,
  distracted, or in combat (Result = 10 + Focus Rank + Key Ability Modifier +
  4).
effect: >-
  May Take 10 on Discipline Focus Checks even in combat when all trained (Rank
  1+) Focus Skills hold Discipline Expertise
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
  - target: Discipline
    type: take_10
    value: 10
    mode: competence
    isSituational: true
    condition: In combat
    description: May Take 10 on all Expertised Discipline skill checks in combat
keywords: >-
  balanced center, discipline, special-feature, focused-training, mastery,
  balanced
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may **Take 10 on Discipline Focus Skill Checks** even when threatened,
  distracted, or in combat (Result = 10 + Focus Rank + Key Ability Modifier +
  4).
rules: >-
  **Purpose:** Guarantees reliable Severity, damage, range, and potency under
  fire without variance failure (subject to the same Rank 1+ holistic
  equilibrium rule as *Focused Center*).
source_doc: operator/features/1.08.DisciplineFeatures
schema_version: v6.309
---
# Balanced Center

**Category**: Discipline Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Centering Expert, and Discipline Expertise in all awakened Discipline Focus Skills in which the character holds Rank 1 or higher.

## Description
The character achieves seamless equilibrium between opening the conduit (Attune) and shaping reality (Discipline Focus).

## Mechanics & Benefit
You may **Take 10 on Discipline Focus Skill Checks** even when threatened, distracted, or in combat (Result = 10 + Focus Rank + Key Ability Modifier + 4).

## Special Rules
**Purpose:** Guarantees reliable Severity, damage, range, and potency under fire without variance failure (subject to the same Rank 1+ holistic equilibrium rule as *Focused Center*).
