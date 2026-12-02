---
id: disadvantage-mental-issues
v6_id: hindrance_mental_issues
name: Mental Issues
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Mental & Psychological
sub_category: Mental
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
      Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty
      to Concentration checks** (sustained Metaphysical focus checks in
      1.07.Metaphysics Q-206 and Willpower focus checks).
  - label: Moderate (6 CP)
    cp: 6
    text: >-
      Confused or disoriented state under stress; whenever under duress, combat
      fire, or a time-critical crisis, the character suffers a **-2 penalty to
      all Mental checks** (Intellect- and Wisdom-governed checks).
  - label: Major (9 CP)
    cp: 9
    text: >-
      Dissociated or hallucinatory episodes. The Architect may dictate that the
      character perceives phantom visual or auditory stimuli that are not there,
      or struggles to distinguish hallucination from reality, and the character
      suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception
      checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204,
      *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception
      Q-009) involving situational awareness.
  - label: Severe (12 CP)
    cp: 12
    text: >-
      Catatonic shutdown or paralyzing anxiety. When exposed to their trigger
      conditions, the character is overcome by their mental block and is unable
      to take any meaningful offensive or complex action for the duration (or
      until the specific trigger is removed); they may take **only passive
      defensive actions** (such as dodging or bracing behind cover) and cannot
      initiate attacks, invocations, or complex technical/social interactions.
      *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted
      buy-off under LAW-24).*
description: >-
  General category for neurodivergence, cognitive processing blocks, acute
  dissociation, severe paranoia, or sensory-reality distortions that hinder
  standard field operation under duress:
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers
  a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks
  in 1.07.Metaphysics Q-206 and Willpower focus checks).

  - **Moderate (6 CP):** Confused or disoriented state under stress; whenever
  under duress, combat fire, or a time-critical crisis, the character suffers a
  **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).

  - **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may
  dictate that the character perceives phantom visual or auditory stimuli that
  are not there, or struggles to distinguish hallucination from reality, and the
  character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based
  Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204,
  *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception
  Q-009) involving situational awareness.

  - **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed
  to their trigger conditions, the character is overcome by their mental block
  and is unable to take any meaningful offensive or complex action for the
  duration (or until the specific trigger is removed); they may take **only
  passive defensive actions** (such as dodging or bracing behind cover) and
  cannot initiate attacks, invocations, or complex technical/social
  interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP**
  cap-adjusted buy-off under LAW-24).*
mitigation: >-
  Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate
  non-combat triggers without removing combat/perception penalties.
buyoff_rule: >-
  Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost
  + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP
  Severe).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally
  reality-checks mitigate non-combat triggers without removing combat/perception
  penalties.


  **Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic
  stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3,
  6, 9, or 10 AP (cap-adjusted on 12 CP Severe).
modifiers:
  - target: Concentration
    type: save
    value: -2
    mode: inherent
    description: '-2 on Concentration Checks'
  - target: Mental
    type: skill
    value: -2
    mode: penalty
    description: '-2 to Mental'
keywords: 'mental issues, hindrance, penalty, general, neurodivergence, chronic'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.MentalAndPsychological
schema_version: v6.309
---
# Mental Issues

**Category**: Hindrances & Disadvantages (Mental & Psychological)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  
**Classification**: Mental

## Description
General category for neurodivergence, cognitive processing blocks, acute dissociation, severe paranoia, or sensory-reality distortions that hinder standard field operation under duress:

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks).
- **Moderate (6 CP):** Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).
- **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness.
- **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.

**Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).
