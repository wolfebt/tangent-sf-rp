---
id: disadvantage-secret
v6_id: hindrance_secret
name: Secret
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Social & Background
sub_category: Background / Social
classification: Social & Background
type: Social & Background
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
  - label: Minor (3 CP — Reputation Damage)
    cp: 3
    text: >-
      Exposure causes public scandal, social ostracism, or professional disgrace
      (for example, *"I falsified or cheated on my academy exams"* or a
      concealed dishonorable discharge).
  - label: 'Moderate (6 CP — Harm, Imprisonment, or Exile)'
    cp: 6
    text: >-
      Exposure results in violent reprisal, arrest, asset seizure, or planetary
      exile (for example, *"I am actually a covert spy for an enemy faction"* or
      *"I have an active felony criminal record"*).
  - label: Major (9 CP — Summary Execution / Death)
    cp: 9
    text: >-
      Exposure immediately triggers assassination squads, bounty kill-orders, or
      summary execution (for example, *"I am the hunted heir to a deposed royal
      throne hiding from assassins,"* *"I am an escaped Silverglass black-site
      specimen,"* or *"I am wanted under a capital warrant"*).
description: >-
  The character hides a volatile truth from their past or present identity that,
  if revealed, would cause personal, professional, or fatal ruin:
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social
  ostracism, or professional disgrace (for example, *"I falsified or cheated on
  my academy exams"* or a concealed dishonorable discharge).

  - **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in
  violent reprisal, arrest, asset seizure, or planetary exile (for example, *"I
  am actually a covert spy for an enemy faction"* or *"I have an active felony
  criminal record"*).

  - **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers
  assassination squads, bounty kill-orders, or summary execution (for example,
  *"I am the hunted heir to a deposed royal throne hiding from assassins,"* *"I
  am an escaped Silverglass black-site specimen,"* or *"I am wanted under a
  capital warrant"*).
mitigation: >-
  Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress
  leaks temporarily.
buyoff_rule: >-
  Achieving legal pardon, exoneration, or surviving public exposure (converting
  an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0
  AP, or resolving its fallout cleanly for 3, 6, or 9 AP).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or
  hush-money payments suppress leaks temporarily.


  **Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or
  surviving public exposure (converting an exposed Secret into an equivalent
  Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly
  for 3, 6, or 9 AP).
modifiers:
  - target: CP solely in tragic campaigns
    type: skill
    value: 15
    mode: inherent
    description: +15 to CP solely in tragic campaigns
keywords: 'secret, hindrance, penalty, general, hiding, dangerous'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.SocialAndBackground
schema_version: v6.309
---
# Secret

**Category**: Hindrances & Disadvantages (Social & Background)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  
**Classification**: Background / Social

## Description
The character hides a volatile truth from their past or present identity that, if revealed, would cause personal, professional, or fatal ruin:

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social ostracism, or professional disgrace (for example, *"I falsified or cheated on my academy exams"* or a concealed dishonorable discharge).
- **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *"I am actually a covert spy for an enemy faction"* or *"I have an active felony criminal record"*).
- **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *"I am the hunted heir to a deposed royal throne hiding from assassins,"* *"I am an escaped Silverglass black-site specimen,"* or *"I am wanted under a capital warrant"*).

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.

**Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).
