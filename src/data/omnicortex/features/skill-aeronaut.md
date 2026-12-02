---
id: skill-aeronaut
v6_id: feat_aeronaut
name: Aeronaut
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
prerequisites: Piloting (Unpowered) 1
description: >-
  The character is a specialist in unpowered or nature-assisted flight—they
  understand wind shears, thermals, thermal columns, and aerodynamics
  intuitively, whether using a glider, a wingsuit, or natural biological wings.
benefit: >-
  You may make all Unpowered Piloting checks with Advantage (rolling 2d10 + 1d10
  and keeping the highest 2 dice).
effect: Make Unpowered Piloting checks with Advantage (2d10 + 1d10 keep highest 2)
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
  - target: physical-piloting
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: 'Unpowered atmospheric flight (gliders, wingsuits)'
    description: 'Advantage on Pilot (Unpowered) checks (Roll 3d10, take best 2)'
keywords: 'aeronaut, skill, special-feature, specialist, unpowered, nature-assisted'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may make all **Unpowered Piloting** checks with **Advantage** (rolling
  2d10 + 1d10 and keeping the highest 2 dice).
rules: >-
  **Purpose:** Essential for naturally winged species (1.03 SPECIES, stacking
  cleanly alongside 1.08.GeneralFeatures.N_Z *Soar* aerial pace multipliers and
  Acrobatics flight endurance) and low-tech or low-signature infiltrators
  gliding safely through dangerous weather conditions or canyon crosswinds.
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Aeronaut

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Piloting (Unpowered) 1

## Description
The character is a specialist in unpowered or nature-assisted flight—they understand wind shears, thermals, thermal columns, and aerodynamics intuitively, whether using a glider, a wingsuit, or natural biological wings.

## Mechanics & Benefit
You may make all **Unpowered Piloting** checks with **Advantage** (rolling 2d10 + 1d10 and keeping the highest 2 dice).

## Special Rules
**Purpose:** Essential for naturally winged species (1.03 SPECIES, stacking cleanly alongside 1.08.GeneralFeatures.N_Z *Soar* aerial pace multipliers and Acrobatics flight endurance) and low-tech or low-signature infiltrators gliding safely through dangerous weather conditions or canyon crosswinds.
