---
id: skill-coding-master
v6_id: feat_coding_master
name: Coding Master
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
prerequisites: Computer Specialist
description: >-
  The character sees the matrix of the digital world, perceiving the underlying
  logic lattice of digital networks directly.
benefit: >-
  Perform all Knowledge (Computers) tasks with Advantage (2d10 + 1d10 keep
  highest 2, stacking with Computer Specialist's +2 bonus and Digital Expert's
  halved execution time).
effect: >-
  Perform all Knowledge (Computers) tasks with Advantage (2d10 + 1d10 keep
  highest 2)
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
  - target: mental-knowledges-computers
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: 'Programming, slicing, or network tasks'
    description: 'Advantage on Computer tasks (Roll 3d10, take best 2)'
keywords: 'coding master, skill, special-feature, coding, master, feature:'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Perform all **Knowledge (Computers)** tasks with **Advantage** (2d10 + 1d10
  keep highest 2, stacking with *Computer Specialist*'s +2 bonus and *Digital
  Expert*'s halved execution time).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Coding Master

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Computer Specialist

## Description
The character sees the matrix of the digital world, perceiving the underlying logic lattice of digital networks directly.

## Mechanics & Benefit
Perform all **Knowledge (Computers)** tasks with **Advantage** (2d10 + 1d10 keep highest 2, stacking with *Computer Specialist*'s +2 bonus and *Digital Expert*'s halved execution time).
