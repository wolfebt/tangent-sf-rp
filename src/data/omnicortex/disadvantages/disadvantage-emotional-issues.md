---
id: disadvantage-emotional-issues
v6_id: hindrance_emotional_issues
name: Emotional Issues
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Mental & Psychological
sub_category: Psychological
classification: Mental & Psychological
type: Mental & Psychological
severity: Multi-Tier (3 / 6 / 9 / 12 CP)
cp_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)
cp_granted_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)
bp_granted: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)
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
  - 12
severity_tiers:
  - label: Minor (3 CP)
    cp: 3
    text: >-
      Pronounced mood swings. The character's emotional state fluctuates,
      causing minor social awkwardness, friction, or misunderstandings; suffers
      a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204)
      whenever under pressure or stressed.
  - label: Moderate (6 CP)
    cp: 6
    text: >-
      Prone to sudden outbursts, phobic panic (such as *Acrophobia* or
      *Claustrophobia*), or deep emotional withdrawal. The character struggles
      to contain intense feelings and must pass a **Willpower Save (CR 15)**
      when confronted with significant emotional triggers or high pressure to
      avoid breaking down, flying into a blind rage, or freezing up (**Stunned**
      for 1 round in 3.00.StatusEffects).
  - label: Major (9 CP)
    cp: 9
    text: >-
      Debilitating volatility. The character's emotional state frequently
      overrides rational thought. At the start of any combat round in which the
      character takes damage or witnesses a traumatic event, they must pass a
      **Willpower Save (CR 20)** to act normally; on a failure, they become
      either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical**
      (*Forced to execute a Charge or Attack against a random target* in 3.00
      COMBAT) for that round.
  - label: Severe (12 CP)
    cp: 12
    text: >-
      Crippling instability. The character's emotional state is an ongoing
      operational liability, and they require constant emotional support or
      monitoring from allies. Suffers a permanent **-2 penalty to all Willpower
      Saves**. Furthermore, in any stressful or combat situation, the character
      must pass a **Willpower Save (CR 18)** at the start of each of their turns
      or suffer from a random debilitating emotional state (*Panicked*,
      *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or
      grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule:
      Personal bonus CP gained at creation remains capped at **+10 CP** [or **15
      CP** in an Architect-authorized tragic campaign variant]; buying off
      Severe Emotional Issues in play costs **10 AP** under the standard +10 CP
      cap per LAW-24).*
description: >-
  The character suffers from acute emotional volatility, trauma triggers, or
  affective dysregulation under pressure, making consistent, measured reactions
  difficult to sustain:
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP):** Pronounced mood swings. The character's emotional state
  fluctuates, causing minor social awkwardness, friction, or misunderstandings;
  suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation
  Q-204) whenever under pressure or stressed.

  - **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as
  *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character
  struggles to contain intense feelings and must pass a **Willpower Save (CR
  15)** when confronted with significant emotional triggers or high pressure to
  avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for
  1 round in 3.00.StatusEffects).

  - **Major (9 CP):** Debilitating volatility. The character's emotional state
  frequently overrides rational thought. At the start of any combat round in
  which the character takes damage or witnesses a traumatic event, they must
  pass a **Willpower Save (CR 20)** to act normally; on a failure, they become
  either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced
  to execute a Charge or Attack against a random target* in 3.00 COMBAT) for
  that round.

  - **Severe (12 CP):** Crippling instability. The character's emotional state
  is an ongoing operational liability, and they require constant emotional
  support or monitoring from allies. Suffers a permanent **-2 penalty to all
  Willpower Saves**. Furthermore, in any stressful or combat situation, the
  character must pass a **Willpower Save (CR 18)** at the start of each of their
  turns or suffer from a random debilitating emotional state (*Panicked*,
  *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief
  in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal
  bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an
  Architect-authorized tragic campaign variant]; buying off Severe Emotional
  Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*
mitigation: >-
  1 KP "Shake it Off" reduces Stunned / Panicked condition severity by 1 stage;
  ally monitoring stabilizes Severe (12 CP) episodes out of combat.
buyoff_rule: >-
  Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical
  cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15
  CP tragic cap).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** 1 KP "Shake it Off" reduces Stunned / Panicked condition
  severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of
  combat.


  **Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma
  therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12
  CP Severe; 12 AP under a 15 CP tragic cap).
modifiers:
  - target: Will
    type: save
    value: -2
    mode: inherent
    description: '-2 on Will Checks'
  - target: Social inter
    type: skill
    value: -2
    mode: penalty
    description: '-2 to Social inter'
keywords: 'emotional issues, hindrance, penalty, general, severe, emotional'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.MentalAndPsychological
schema_version: v6.309
---
# Emotional Issues

**Category**: Hindrances & Disadvantages (Mental & Psychological)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  
**Classification**: Psychological

## Description
The character suffers from acute emotional volatility, trauma triggers, or affective dysregulation under pressure, making consistent, measured reactions difficult to sustain:

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP):** Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed.
- **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects).
- **Major (9 CP):** Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round.
- **Severe (12 CP):** Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** 1 KP "Shake it Off" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.

**Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).
