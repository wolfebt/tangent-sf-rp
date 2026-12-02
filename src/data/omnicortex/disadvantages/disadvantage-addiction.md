---
id: disadvantage-addiction
v6_id: hindrance_addiction
name: Addiction
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Mental & Psychological
sub_category: Psychological / Physical
classification: Mental & Psychological
type: Mental & Psychological
severity: Multi-Tier (3 / 6 / 9 CP)
cp_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
cp_granted_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
bp_granted: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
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
  - label: Minor (3 CP)
    cp: 3
    text: >-
      A persistent mild habit (such as tobacco, alcohol, synth-caffeine
      concentrates, or recreational low-stakes gambling). The character suffers
      a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have
      not indulged within the past 24 hours.
  - label: Moderate (6 CP)
    cp: 6
    text: >-
      A serious chemical or behavioral dependency (such as hallucinogens,
      prescription painkillers, or high-stakes compulsive gambling). If deprived
      of the substance or stimulus for 24 hours, the character suffers the
      **Sickened (-2 to all checks)** condition (3.00.StatusEffects)
      continuously until they indulge.
  - label: Major (9 CP)
    cp: 9
    text: >-
      A debilitating, life-threatening addiction (such as illicit military
      combat stims, direct raw neural-jacking, or refined Void-dust). Acute
      withdrawal sets in after just 12 hours: the character **rolls all checks
      with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of
      Stamina (STA) damage per day** until they indulge or successfully endure a
      lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute
      Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1,
      Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1
      with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is
      drained below -5 so Stability reaches 0, systemic metabolic failure kills
      a biological character. For Synthetic or Construct neural-jacking addicts
      lacking organic metabolism, Major withdrawal instead inflicts 1 point of
      Wisdom [WIS] cognitive-stability drain per day).*
description: >-
  The character has a chemical, neural, or psychological dependency on a
  specific substance or sensory stimulus:
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol,
  synth-caffeine concentrates, or recreational low-stakes gambling). The
  character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008)
  if they have not indulged within the past 24 hours.

  - **Moderate (6 CP):** A serious chemical or behavioral dependency (such as
  hallucinogens, prescription painkillers, or high-stakes compulsive gambling).
  If deprived of the substance or stimulus for 24 hours, the character suffers
  the **Sickened (-2 to all checks)** condition (3.00.StatusEffects)
  continuously until they indulge.

  - **Major (9 CP):** A debilitating, life-threatening addiction (such as
  illicit military combat stims, direct raw neural-jacking, or refined
  Void-dust). Acute withdrawal sets in after just 12 hours: the character
  **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes
  **1 point of Stamina (STA) damage per day** until they indulge or successfully
  endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10
  Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by
  -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1
  with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is
  drained below -5 so Stability reaches 0, systemic metabolic failure kills a
  biological character. For Synthetic or Construct neural-jacking addicts
  lacking organic metabolism, Major withdrawal instead inflicts 1 point of
  Wisdom [WIS] cognitive-stability drain per day).*
mitigation: >-
  Carrying sufficient doses or indulging on schedule suppresses withdrawal
  penalties at ongoing Credit upkeep and supply vulnerability.
buyoff_rule: >-
  Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical
  care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Carrying sufficient doses or indulging on schedule
  suppresses withdrawal penalties at ongoing Credit upkeep and supply
  vulnerability.


  **Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00
  ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off
  or steps down Addiction.
modifiers:
  - target: Will
    type: save
    value: -2
    mode: inherent
    description: '-2 on Will Checks'
  - target: All Checks
    type: disadvantage
    value: -1
    mode: penalty
    description: Disadvantage on all checks
  - target: 'Condition: Sickened'
    type: condition
    value: -2
    mode: penalty
    description: Inflicts Sickened condition (-2 to all checks)
keywords: 'addiction, hindrance, penalty, general, chemical, biological'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.MentalAndPsychological
schema_version: v6.309
---
# Addiction

**Category**: Hindrances & Disadvantages (Mental & Psychological)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  
**Classification**: Psychological / Physical

## Description
The character has a chemical, neural, or psychological dependency on a specific substance or sensory stimulus:

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours.
- **Moderate (6 CP):** A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge.
- **Major (9 CP):** A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.

**Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.
