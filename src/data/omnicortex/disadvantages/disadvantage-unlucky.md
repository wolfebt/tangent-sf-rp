---
id: disadvantage-unlucky
v6_id: hindrance_unlucky
name: Unlucky
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Mental & Psychological
sub_category: Metaphysical / Karma
classification: Mental & Psychological
type: Mental & Psychological
severity: Multi-Tier (3 / 6 / 9 CP)
cp_label: 3 CP / 6 CP / 9 CP
cp_granted_label: 3 CP / 6 CP / 9 CP
bp_granted: 3 CP / 6 CP / 9 CP
cp_granted: 3
refundCP: 3
refundBP: 3
cp_refund: 3
cp: -3
bp: -3
costs:
  cp: -3
  bp: -3
cap_exempt: false
tier_costs:
  - 3
  - 6
  - 9
severity_tiers:
  - label: 3 CP
    cp: 3
    text: >-
      **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic
      Blessing* purchases in 1.08.KarmaFeatures Q-214).
  - label: 6 CP
    cp: 6
    text: '**-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).'
  - label: 9 CP
    cp: 9
    text: '**-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).'
description: Probability and cosmic synchronicity actively conspire against the character.
mechanic: >-
  Permanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011
  Base 3 KP, resetting per game session rather than via rest) by:
    * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).
    * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).
    * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).

  **Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**

  There is no minimum floor above the character's **-(CHA + 1)** Karmic Debt
  ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to
  0 or into negative numbers (**Karmic Debt**), the character begins every game
  session owing the Architect automatic bad-luck reversals, imposed Disadvantage
  rolls, or complications equal to their negative Karma balance before they can
  accumulate positive Karma in play.
mitigation: >-
  Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19
  ceiling, or accepting early-session Karmic Debt complications clears negative
  balance.
buyoff_rule: >-
  Breaking the underlying jinx, planar curse, or karmic imbalance in play plus
  3, 6, or 9 AP permanently buys off Unlucky.
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max
  KP within the LAW-19 ceiling, or accepting early-session Karmic Debt
  complications clears negative balance.


  **Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or
  karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.
modifiers:
  - target: Karma Pool maximum
    type: skill
    value: -2
    mode: penalty
    description: '-2 to Karma Pool maximum'
  - target: Karma Pool maximum
    type: skill
    value: -4
    mode: penalty
    description: '-4 to Karma Pool maximum'
  - target: Karma Pool maximum
    type: skill
    value: -6
    mode: penalty
    description: '-6 to Karma Pool maximum'
  - target: Karma
    type: karma
    value: -2
    mode: penalty
    description: '-2 to Karma Pool'
  - target: Karma
    type: karma
    value: -4
    mode: penalty
    description: '-4 to Karma Pool'
  - target: Karma
    type: karma
    value: -6
    mode: penalty
    description: '-6 to Karma Pool'
keywords: 'unlucky, hindrance, penalty, general, profound, cosmic'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.MentalAndPsychological
schema_version: v6.309
---
# Unlucky

**Category**: Hindrances & Disadvantages (Mental & Psychological)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP / 6 CP / 9 CP  
**Classification**: Metaphysical / Karma

## Description
Probability and cosmic synchronicity actively conspire against the character.

## Mechanics & Severity
Permanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011 Base 3 KP, resetting per game session rather than via rest) by:
  * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).
  * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).
  * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).

**Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**
There is no minimum floor above the character's **-(CHA + 1)** Karmic Debt ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to 0 or into negative numbers (**Karmic Debt**), the character begins every game session owing the Architect automatic bad-luck reversals, imposed Disadvantage rolls, or complications equal to their negative Karma balance before they can accumulate positive Karma in play.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.

**Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.
