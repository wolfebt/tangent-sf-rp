---
id: general-analyze-weakness
v6_id: feat_analyze_weakness
name: Analyze Weakness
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
prerequisites: Assessment
description: >-
  The character applies their tactical assessment directly to active combat,
  identifying structural gaps in armor plating or behavioral tells that can be
  exploited for lethal precision.
benefit: >-
  As a Single-Action (LAW-48), roll an Assessment Check using either Default
  Perception (2d10 + WIS + Alertness Rank + INT Mod) or Social Perception (2d10
  + WIS + Insight Rank + INT Mod per LAW-44) opposed by the target's Bluff Check
  (2d10 + CHA + Bluff Rank; Defender Wins Ties per LAW-06). For every 5 full
  points by which your check strictly exceeds the target's result (starting at
  +1 on a margin of 5, +2 on 10, +3 on 15, or minimum +1 on any successful
  margin if adjudicated against unbluffing automata via Passive Defense), you
  gain a cumulative +1 bonus to Strike and Damage against that specific target.
effect: >-
  Single-Action (Assessment vs. Bluff): +1 Strike and Damage vs. target per 5
  points of success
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
  - target: Strike
    type: skill
    value: 1
    mode: inherent
    description: +1 to Strike
keywords: 'analyze weakness, general, special-feature, analyze, weakness, feature:'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  As a **Single-Action** (LAW-48), roll an **Assessment Check** using either
  Default Perception (2d10 + WIS + Alertness Rank + INT Mod) or Social
  Perception (2d10 + WIS + Insight Rank + INT Mod per LAW-44) opposed by the
  target's **Bluff Check** (2d10 + CHA + Bluff Rank; Defender Wins Ties per
  LAW-06). For every **5 full points** by which your check strictly exceeds the
  target's result (starting at +1 on a margin of 5, +2 on 10, +3 on 15, or
  minimum +1 on any successful margin if adjudicated against unbluffing automata
  via Passive Defense), you gain a cumulative **+1 bonus to Strike and Damage**
  against that specific target.
rules: >-
  This bonus persists for the duration of the encounter or until the target
  successfully breaks your line of sight for more than 1 minute.
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Analyze Weakness

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Assessment

## Description
The character applies their tactical assessment directly to active combat, identifying structural gaps in armor plating or behavioral tells that can be exploited for lethal precision.

## Mechanics & Benefit
As a **Single-Action** (LAW-48), roll an **Assessment Check** using either Default Perception (2d10 + WIS + Alertness Rank + INT Mod) or Social Perception (2d10 + WIS + Insight Rank + INT Mod per LAW-44) opposed by the target's **Bluff Check** (2d10 + CHA + Bluff Rank; Defender Wins Ties per LAW-06). For every **5 full points** by which your check strictly exceeds the target's result (starting at +1 on a margin of 5, +2 on 10, +3 on 15, or minimum +1 on any successful margin if adjudicated against unbluffing automata via Passive Defense), you gain a cumulative **+1 bonus to Strike and Damage** against that specific target.

## Special Rules
This bonus persists for the duration of the encounter or until the target successfully breaks your line of sight for more than 1 minute.
