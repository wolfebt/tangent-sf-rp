---
id: skill-medic
v6_id: feat_medic
name: Medic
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
prerequisites: Knowledge (Medicine) 1
description: >-
  The character is trained and drilled in battlefield emergency triage,
  hemorrhage control, and rapid trauma care under fire.
benefit: >-
  Gain a +2 Bonus to all Knowledge (Medicine) checks (including First Aid, Treat
  Disease/Poison, Surgery, and Long-Term Care doubling Full Rest lethal Health
  recovery to 2 x [5 + STA]).
effect: >-
  +2 to Knowledge (Medicine) checks; emergency First Aid (CR 15 biological 0
  Health Mortality stabilization) is a Single-Action (LAW-48)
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
  - target: Medicine
    type: skill
    value: 2
    mode: inherent
    description: +2 to Medicine
keywords: 'medic, skill, special-feature, trained, emergency, triage'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to all **Knowledge (Medicine)** checks (including First
  Aid, Treat Disease/Poison, Surgery, and Long-Term Care doubling Full Rest
  lethal Health recovery to 2 x [5 + STA]).
rules: >-
  **Special (LAW-10, LAW-21, LAW-45 & LAW-48 Single-Action First Aid):** You may
  perform emergency **First Aid**—stabilizing a dying biological character at 0
  Health (**Mortality State**, Stability = STA + 5, vs. **CR 15** Knowledge
  [Medicine] in 1.01.RestAndDying Q-013)—as a **Single-Action** tracked on the
  **LAW-45** 7-action successive line rather than a **Full-Round Action**
  (allowing the medic to move to a fallen squadmate and stabilize them in the
  same 6-second round; Synthetic and Construct Structure Point [SP] damage
  remains governed by *Vocation [Engineer]* Rank 6+ under **LAW-12**).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Medic

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Knowledge (Medicine) 1

## Description
The character is trained and drilled in battlefield emergency triage, hemorrhage control, and rapid trauma care under fire.

## Mechanics & Benefit
Gain a **+2 Bonus** to all **Knowledge (Medicine)** checks (including First Aid, Treat Disease/Poison, Surgery, and Long-Term Care doubling Full Rest lethal Health recovery to 2 x [5 + STA]).

## Special Rules
**Special (LAW-10, LAW-21, LAW-45 & LAW-48 Single-Action First Aid):** You may perform emergency **First Aid**—stabilizing a dying biological character at 0 Health (**Mortality State**, Stability = STA + 5, vs. **CR 15** Knowledge [Medicine] in 1.01.RestAndDying Q-013)—as a **Single-Action** tracked on the **LAW-45** 7-action successive line rather than a **Full-Round Action** (allowing the medic to move to a fallen squadmate and stabilize them in the same 6-second round; Synthetic and Construct Structure Point [SP] damage remains governed by *Vocation [Engineer]* Rank 6+ under **LAW-12**).
