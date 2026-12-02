---
id: disadvantage-impaired-sense
v6_id: hindrance_impaired_sense
name: Impaired Sense
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Physical
sub_category: Physical / Sensory
classification: Physical
type: Physical
severity: Fixed (4 CP)
cp_label: 4 CP
cp_granted_label: 4 CP
bp_granted: 4 CP
cp_granted: 4
refundCP: 4
refundBP: 4
cp_refund: 4
cp: -4
bp: -4
costs:
  cp: -4
  bp: -4
cap_exempt: false
tier_costs:
  - 4
severity_tiers: []
description: >-
  One of the character's five primary senses (Vision, Hearing, Smell, Taste, or
  Touch) is chronically damaged, dulled, or congenitally weak, though not
  completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing /
  Tinnitus, or dulled peripheral nerve endings).
mechanic: >-
  All WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank +
  INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks
  relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 +
  1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription
  lenses or basic ear-amplifiers) may mitigate routine reading or quiet
  conversation at the Architect's discretion, but if knocked loose,
  EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage
  applies immediately. A character cannot simultaneously possess *Uncanny Sense*
  or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same
  sensory modality unless *Impaired Sense* is first bought off for **4 AP**.
mitigation: >-
  Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine
  non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or
  grapples immediately re-impose Disadvantage on WIS-based Alertness checks.
buyoff_rule: >-
  Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative
  surgery permanently remove Impaired Sense only when both EUFT Cr/WS
  clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense
  or LAW-28 Advanced Sense in the exact same sense until bought off.
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Corrective spectacles, civilian visors, or basic
  ear-amplifiers permit routine non-combat tasks while intact, but combat
  blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage
  on WIS-based Alertness checks.


  **Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned
  sensory tissue, or regenerative surgery permanently remove Impaired Sense only
  when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot
  take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until
  bought off.
modifiers:
  - target: WIS-based Alertness
    type: check_advantage
    value: 1
    mode: inherent
    description: Advantage on WIS-based Alertness Checks
  - target: Sensory detection
    type: skill
    value: -9
    mode: penalty
    description: '-9 to Sensory detection'
  - target: CP solely in tragic campaigns
    type: skill
    value: 15
    mode: inherent
    description: +15 to CP solely in tragic campaigns
keywords: 'impaired sense, hindrance, penalty, general, primary, sensory'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.Physical
schema_version: v6.309
---
# Impaired Sense

**Category**: Hindrances & Disadvantages (Physical)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 4 CP  
**Classification**: Physical / Sensory

## Description
One of the character's five primary senses (Vision, Hearing, Smell, Taste, or Touch) is chronically damaged, dulled, or congenitally weak, though not completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing / Tinnitus, or dulled peripheral nerve endings).

## Mechanics & Severity
All WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank + INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription lenses or basic ear-amplifiers) may mitigate routine reading or quiet conversation at the Architect's discretion, but if knocked loose, EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage applies immediately. A character cannot simultaneously possess *Uncanny Sense* or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same sensory modality unless *Impaired Sense* is first bought off for **4 AP**.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.

**Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.
