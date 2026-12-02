---
id: discipline-focused-center
v6_id: feat_focused_center
name: Focused Center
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
  Centering, and Discipline Focus in all awakened Discipline Focus Skills in
  which the character holds Rank 1 or higher.
description: >-
  The character's concentration is so unshakeable that they establish a
  consistent metaphysical conduit even amid explosions and close-quarters
  combat.
benefit: >-
  You may Take 10 on Attune Checks even when threatened, distracted, or actively
  engaged in combat (Result = 10 + Attune Rank + Key Ability Modifier +
  Centering).
effect: >-
  May Take 10 on Attune Checks even in combat when all trained (Rank 1+) Focus
  Skills hold Discipline Focus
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
  - target: meta-attune
    type: take_10
    value: 10
    mode: competence
    isSituational: true
    condition: 'Distracted, threatened, or in combat'
    description: Take 10 on Attune checks under stress
keywords: >-
  focused center, discipline, special-feature, focused-training, mastery,
  character's
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may **Take 10 on Attune Checks** even when threatened, distracted, or
  actively engaged in combat (Result = 10 + Attune Rank + Key Ability Modifier +
  Centering).
rules: >-
  **Purpose:** Guarantees a dependable baseline Save CR for every Invocation
  without risking a low roll. Because *Focused Center* represents holistic
  resonance equilibrium, if you later awaken and invest Rank 1+ in an additional
  Discipline Focus skill, *Focused Center* remains active once that newly
  trained Focus also acquires *Discipline Focus* at Rank 6+ (untouched Rank 0
  awakened Foci do not suspend equilibrium until trained to Rank 1+).
source_doc: operator/features/1.08.DisciplineFeatures
schema_version: v6.309
---
# Focused Center

**Category**: Discipline Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Centering, and Discipline Focus in all awakened Discipline Focus Skills in which the character holds Rank 1 or higher.

## Description
The character's concentration is so unshakeable that they establish a consistent metaphysical conduit even amid explosions and close-quarters combat.

## Mechanics & Benefit
You may **Take 10 on Attune Checks** even when threatened, distracted, or actively engaged in combat (Result = 10 + Attune Rank + Key Ability Modifier + Centering).

## Special Rules
**Purpose:** Guarantees a dependable baseline Save CR for every Invocation without risking a low roll. Because *Focused Center* represents holistic resonance equilibrium, if you later awaken and invest Rank 1+ in an additional Discipline Focus skill, *Focused Center* remains active once that newly trained Focus also acquires *Discipline Focus* at Rank 6+ (untouched Rank 0 awakened Foci do not suspend equilibrium until trained to Rank 1+).
