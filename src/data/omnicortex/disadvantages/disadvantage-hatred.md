---
id: disadvantage-hatred
v6_id: hindrance_hatred
name: Hatred
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Mental & Psychological
sub_category: Psychological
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
  - label: Minor (3 CP — Disgust / Prejudice)
    cp: 3
    text: >-
      Suffers a **-2 penalty to all Social interactions**
      (1.07.Social.Manipulation Q-204) with members of the target group.
  - label: Moderate (6 CP — Loathing)
    cp: 6
    text: >-
      Must succeed on a **Willpower Save (`CR 15`)** in order to assist,
      stabilize, heal, or cooperate tactically with a member of the target
      group.
  - label: Major (9 CP — Blood Feud / Violence)
    cp: 9
    text: >-
      Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or
      actively sabotage members of the target group on sight.
description: >-
  The character bears a deep-seated grudge, ideological enmity, or blood
  vendetta against a specific identifiable group (Species, Faction, Secular
  Doctrine, Religious Creed, or Organization per LAW-37):
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social
  interactions** (1.07.Social.Manipulation Q-204) with members of the target
  group.

  - **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR
  15`)** in order to assist, stabilize, heal, or cooperate tactically with a
  member of the target group.

  - **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower
  Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the
  target group on sight.
mitigation: >-
  Squad intermediaries handling negotiations; 1 KP "I Got This" grants Willpower
  Save Advantage on CR 15 / CR 20 restraint checks.
buyoff_rule: >-
  Earned reconciliation arc with the target Species, Faction, or Creed plus 3,
  6, or 9 AP steps down or removes Hatred.
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Squad intermediaries handling negotiations; 1 KP "I Got
  This" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.


  **Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target
  Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.
modifiers:
  - target: Social
    type: skill
    value: -2
    mode: penalty
    description: '-2 to Social'
keywords: 'hatred, hindrance, penalty, general, prejudice, visceral'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.MentalAndPsychological
schema_version: v6.309
---
# Hatred

**Category**: Hindrances & Disadvantages (Mental & Psychological)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  
**Classification**: Psychological

## Description
The character bears a deep-seated grudge, ideological enmity, or blood vendetta against a specific identifiable group (Species, Faction, Secular Doctrine, Religious Creed, or Organization per LAW-37):

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group.
- **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group.
- **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Squad intermediaries handling negotiations; 1 KP "I Got This" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.

**Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.
