---
id: disadvantage-minority
v6_id: hindrance_minority
name: Minority
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Social & Background
sub_category: Social
classification: Social & Background
type: Social & Background
severity: Multi-Tier (2 / 4 / 6 CP)
cp_label: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)
cp_granted_label: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)
bp_granted: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)
cp_granted: 2
refundCP: 2
refundBP: 2
cp_refund: 2
cp: -2
bp: -2
costs:
  cp: -2
  bp: -2
cap_exempt: false
tier_costs:
  - 2
  - 4
  - 6
severity_tiers: []
description: >-
  The character belongs to a demographic (Species, Creed, Ethnicity, Gender
  Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is
  systematically marginalized, distrusted, or oppressed within the campaign's
  dominant society. This marginalization can manifest as institutional legal
  oppression, overt street prejudice, or a combination of both.
mechanic: >-
  Personal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and
  may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or
  *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package
  (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma
  Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead,
  a player selects *Minority* when playing an otherwise majority/un-stigmatized
  lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing
  systemic discrimination in the active campaign setting:
    * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.
mitigation: >-
  Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves,
  or Benefit (Status / Diplomatic Immunity).
buyoff_rule: >-
  Relocating permanently to an egalitarian sector, securing legal
  emancipation/status reform, and spending 2, 4, or 6 AP buys off personal
  Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Operating through local brokers (Contacts in [Q-212]),
  cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).


  **Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian
  sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP
  buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by
  LAW-31).
modifiers:
  - target: Cosmopolitan enclaves
    type: skill
    value: -212
    mode: penalty
    description: '-212 to Cosmopolitan enclaves'
  - target: Benefit Status
    type: skill
    value: -212
    mode: penalty
    description: '-212 to Benefit Status'
  - target: Diplomatic Immunity
    type: skill
    value: -212
    mode: penalty
    description: '-212 to Diplomatic Immunity'
  - target: CP solely in tragic campaigns
    type: skill
    value: 15
    mode: inherent
    description: +15 to CP solely in tragic campaigns
keywords: 'minority, hindrance, penalty, general, belonging, oppressed'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.SocialAndBackground
schema_version: v6.309
---
# Minority

**Category**: Hindrances & Disadvantages (Social & Background)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)  
**Classification**: Social

## Description
The character belongs to a demographic (Species, Creed, Ethnicity, Gender Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is systematically marginalized, distrusted, or oppressed within the campaign's dominant society. This marginalization can manifest as institutional legal oppression, overt street prejudice, or a combination of both.

## Mechanics & Severity
Personal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead, a player selects *Minority* when playing an otherwise majority/un-stigmatized lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing systemic discrimination in the active campaign setting:
  * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).

**Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).
