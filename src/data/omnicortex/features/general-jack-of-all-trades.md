---
id: general-jack-of-all-trades
v6_id: feat_jack_of_all_trades
name: Jack-of-all-trades
category: features
feature_category: General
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
prerequisites: Intellect 2
description: >-
  Through years of frontier improvisation and cross-disciplinary survival, the
  character has picked up working fundamentals across every mundane field.
benefit: >-
  You may attempt any non-Metaphysical Skill check Untrained (at Rank 0: 2d10 +
  Governing Attribute Modifier), ignoring standard Trained-Only restrictions on
  complex skills such as Knowledge (Medicine), Knowledge (Sabotage), Vocation
  (Engineer), Computers, or Piloting (does not bypass the Awakened requirement
  for Attune and the 12 Discipline Focus skills in 1.08.DisciplineFeatures
  Q-211).
effect: Attempt any non-Awakened Skill check Untrained (including Trained-Only skills)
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
  - target: All Skills
    type: untrained
    value: 0
    mode: conditional
    isSituational: true
    condition: Untrained skill checks
    description: May attempt any skill check untrained without suffering CR penalties
keywords: 'jack-of-all-trades, versatile, untrained-skills, generalist, adaptable'
negative_keywords: 'hyper-specialist, rigid, incompetent'
mechanic: >-
  You may attempt **any non-Metaphysical Skill check Untrained** (at Rank 0:
  2d10 + Governing Attribute Modifier), ignoring standard **Trained-Only**
  restrictions on complex skills such as *Knowledge (Medicine)*, *Knowledge
  (Sabotage)*, *Vocation (Engineer)*, *Computers*, or *Piloting* (does not
  bypass the *Awakened* requirement for *Attune* and the 12 *Discipline Focus*
  skills in 1.08.DisciplineFeatures Q-211).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Jack-of-all-trades

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Intellect 2

## Description
Through years of frontier improvisation and cross-disciplinary survival, the character has picked up working fundamentals across every mundane field.

## Mechanics & Benefit
You may attempt **any non-Metaphysical Skill check Untrained** (at Rank 0: 2d10 + Governing Attribute Modifier), ignoring standard **Trained-Only** restrictions on complex skills such as *Knowledge (Medicine)*, *Knowledge (Sabotage)*, *Vocation (Engineer)*, *Computers*, or *Piloting* (does not bypass the *Awakened* requirement for *Attune* and the 12 *Discipline Focus* skills in 1.08.DisciplineFeatures Q-211).
