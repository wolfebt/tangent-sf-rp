---
id: discipline-harmonious-center
v6_id: feat_harmonious_center
name: Harmonious Center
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
  Centering Master, and Discipline Mastery in all awakened Discipline Focus
  Skills in which the character holds Rank 1 or higher.
description: >-
  The practitioner exists in effortless flow with universal resonance; reality
  answers their will immediately and cleanly.
benefit: >-
  Whenever all of your trained (Rank 1+) awakened Discipline Focus skills hold
  Discipline Mastery, you roll *ALL Metafocus checks (Attune and Discipline
  Focus) with Advantage (+1d10 per net stack, keeping the highest 2 dice;
  cancels Disadvantage stacks 1-for-1 per LAW-06) for both Save CR (Attune) and
  Severity/Potency (Discipline Focus*).
effect: >-
  Roll all Attune and Discipline Focus Checks with Advantage (+1d10 keep highest
  2) when all trained (Rank 1+) Foci hold Mastery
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
    type: check_advantage
    value: 1
    mode: competence
    isSituational: true
    condition: Attune and Mastered Discipline checks
    description: >-
      Advantage on all Attune and Mastered Discipline checks (Roll 3d10, take
      best 2)
keywords: >-
  harmonious center, discipline, special-feature, focused-training, mastery,
  harmonious
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Whenever all of your trained (Rank 1+) awakened Discipline Focus skills hold
  *Discipline Mastery*, you roll **ALL Metafocus checks (*Attune* and
  *Discipline Focus*)** with **Advantage** (+1d10 per net stack, keeping the
  highest 2 dice; cancels Disadvantage stacks 1-for-1 per LAW-06) for both Save
  CR (*Attune*) and Severity/Potency (*Discipline Focus*).
source_doc: operator/features/1.08.DisciplineFeatures
schema_version: v6.309
---
# Harmonious Center

**Category**: Discipline Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Centering Master, and Discipline Mastery in all awakened Discipline Focus Skills in which the character holds Rank 1 or higher.

## Description
The practitioner exists in effortless flow with universal resonance; reality answers their will immediately and cleanly.

## Mechanics & Benefit
Whenever all of your trained (Rank 1+) awakened Discipline Focus skills hold *Discipline Mastery*, you roll **ALL Metafocus checks (*Attune* and *Discipline Focus*)** with **Advantage** (+1d10 per net stack, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1 per LAW-06) for both Save CR (*Attune*) and Severity/Potency (*Discipline Focus*).
