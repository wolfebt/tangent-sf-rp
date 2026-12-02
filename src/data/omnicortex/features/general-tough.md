---
id: general-tough
v6_id: feat_tough
name: Tough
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
prerequisites: Stamina 1
description: >-
  The character possesses a hardened physiological threshold against blunt
  subdual shock, bruising, and stun trauma.
benefit: >-
  Under LAW-10 Dual-Track Mitigation (00.02 BASTION CORE FORMULAS & ERRATA
  ENGINE and 1.01.VitalityHealthStructure Q-010), you gain Damage Resistance (DR
  5) specifically against Non-Lethal Vitality damage (including subdual blows,
  exhaustion buildup, and the 50% Vitality portion of biological Concussive
  impacts) and Stun damage. Tough never inflates Vitality, Health, or Structure
  pools. Unlocks Pain Tolerance and Unbreakable Skeleton.
effect: >-
  Gain Damage Resistance (DR 5) vs. Non-Lethal Vitality and Stun trauma (zero
  pool inflation per LAW-10)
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
  - target: armor-dr
    type: combat
    value: 5
    mode: inherent
    description: +5 DR
keywords: 'tough, general, special-feature, threshold, trauma'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Under **LAW-10 Dual-Track Mitigation** (00.02 BASTION CORE FORMULAS & ERRATA
  ENGINE and 1.01.VitalityHealthStructure Q-010), you gain **Damage Resistance
  (DR 5)** specifically against **Non-Lethal Vitality damage** (including
  subdual blows, exhaustion buildup, and the 50% Vitality portion of biological
  *Concussive* impacts) and **Stun damage**. *Tough* never inflates Vitality,
  Health, or Structure pools. Unlocks *Pain Tolerance* and *Unbreakable
  Skeleton*.
source_doc: operator/features/1.08.GeneralFeatures.N_Z
schema_version: v6.309
---
# Tough

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Stamina 1

## Description
The character possesses a hardened physiological threshold against blunt subdual shock, bruising, and stun trauma.

## Mechanics & Benefit
Under **LAW-10 Dual-Track Mitigation** (00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 1.01.VitalityHealthStructure Q-010), you gain **Damage Resistance (DR 5)** specifically against **Non-Lethal Vitality damage** (including subdual blows, exhaustion buildup, and the 50% Vitality portion of biological *Concussive* impacts) and **Stun damage**. *Tough* never inflates Vitality, Health, or Structure pools. Unlocks *Pain Tolerance* and *Unbreakable Skeleton*.
