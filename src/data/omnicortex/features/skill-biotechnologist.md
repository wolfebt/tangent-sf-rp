---
id: skill-biotechnologist
v6_id: feat_biotechnologist
name: Biotechnologist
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
  Knowledge (Science) (Biology specialty), Knowledge (Nature) (Botany
  specialty), or Knowledge (Medicine) at Rank 11.
description: >-
  The character is an expert and master in the manipulation of living tissue,
  symbiotic grafts, and grown organic technology.
benefit: >-
  All Biotechnology Prototyping and Bio-Grafting checks are made with Advantage
  (2d10 + 1d10 keep highest 2).
effect: >-
  Biotechnology Prototyping and Bio-Grafting checks made with Advantage (Auluran
  & Kitin bio-architectures; LAW-36)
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
  - target: mental-knowledges-science
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: Biotechnology prototyping and grafting
    description: 'Advantage on Biotech Prototyping checks (Roll 3d10, take best 2)'
keywords: 'biotechnologist, skill, special-feature, expert, manipulation, living'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  All **Biotechnology Prototyping** and **Bio-Grafting** checks are made with
  **Advantage** (2d10 + 1d10 keep highest 2).
rules: >-
  **Purpose:** Critical for surgical implantation of living biological
  augmentations (2.00.Augmentations — paying straight CP plus EUFT Credit /
  Wealth Score bio-vat cost per **LAW-13**) or cultivating organic starship,
  armor, and weapon components (such as **Auluran** arboreal bio-shaping or
  **Kitin** hive-grown chitinous bio-craft in 1.03 SPECIES and Bio Cultivation
  x1,000 EUFT vats in 2.00.CraftingAndValuation).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Biotechnologist

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Knowledge (Science) (Biology specialty), Knowledge (Nature) (Botany specialty), or Knowledge (Medicine) at Rank 11.

## Description
The character is an expert and master in the manipulation of living tissue, symbiotic grafts, and grown organic technology.

## Mechanics & Benefit
All **Biotechnology Prototyping** and **Bio-Grafting** checks are made with **Advantage** (2d10 + 1d10 keep highest 2).

## Special Rules
**Purpose:** Critical for surgical implantation of living biological augmentations (2.00.Augmentations — paying straight CP plus EUFT Credit / Wealth Score bio-vat cost per **LAW-13**) or cultivating organic starship, armor, and weapon components (such as **Auluran** arboreal bio-shaping or **Kitin** hive-grown chitinous bio-craft in 1.03 SPECIES and Bio Cultivation x1,000 EUFT vats in 2.00.CraftingAndValuation).
