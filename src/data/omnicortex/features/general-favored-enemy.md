---
id: general-favored-enemy
v6_id: feat_favored_enemy
name: Favored Enemy
category: features
feature_category: General
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 6
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multi/Staged
feature_mode: Multi/Staged
prerequisites: Alertness 1
description: >-
  The character has studied a specific species or classification of adversary in
  clinical detail—mastering their anatomy, tactical doctrine, and behavioral
  tells.
benefit: >-
  Choose one specific creature classification (such as Humanoid [Human],
  Humanoid [Auluran], Kitin, Beast / Xenofauna, Synthetic / Automata, or Cosmic
  / Aberration). You gain a +2 bonus to Strike, Damage, Bluff, Insight, and
  Knowledge (Survival) checks against targets of that chosen classification.
effect: >-
  +2 Strike, Damage, Bluff, Insight, and Knowledge (Survival) against chosen
  creature classification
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
  - target: social-manipulation-bluff
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Against favored creature type
    description: +2 to Bluff against chosen creature type
  - target: social-manipulation-insight
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Against favored creature type
    description: +2 to Insight against chosen creature type
  - target: mental-knowledges-survival
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Against favored creature type
    description: +2 to Survival against chosen creature type
keywords: 'favored enemy, general, special-feature, studied, specific, creature'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Choose one specific creature classification (such as *Humanoid [Human]*,
  *Humanoid [Auluran]*, *Kitin*, *Beast / Xenofauna*, *Synthetic / Automata*, or
  *Cosmic / Aberration*). You gain a **+2 bonus** to **Strike**, **Damage**,
  **Bluff**, **Insight**, and **Knowledge (Survival)** checks against targets of
  that chosen classification.
rules: >-
  **Special (Ranked, Multiple):** May be purchased multiple times to select
  additional creature classifications (**Multiple**), or ranked up against a
  primary nemesis classification (+2 additional per rank, capped by your
  *Alertness* Skill Stage across Stages 1–6).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Favored Enemy

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Alertness 1

## Description
The character has studied a specific species or classification of adversary in clinical detail—mastering their anatomy, tactical doctrine, and behavioral tells.

## Mechanics & Benefit
Choose one specific creature classification (such as *Humanoid [Human]*, *Humanoid [Auluran]*, *Kitin*, *Beast / Xenofauna*, *Synthetic / Automata*, or *Cosmic / Aberration*). You gain a **+2 bonus** to **Strike**, **Damage**, **Bluff**, **Insight**, and **Knowledge (Survival)** checks against targets of that chosen classification.

## Special Rules
**Special (Ranked, Multiple):** May be purchased multiple times to select additional creature classifications (**Multiple**), or ranked up against a primary nemesis classification (+2 additional per rank, capped by your *Alertness* Skill Stage across Stages 1–6).
