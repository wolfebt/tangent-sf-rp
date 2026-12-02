---
id: disadvantage-lost-sense
v6_id: hindrance_lost_sense
name: Lost Sense
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Physical
sub_category: Physical / Sensory
classification: Physical
type: Physical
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
  - label: Loss of Taste or Smell (3 CP — Ageusia / Anosmia)
    cp: 3
    text: >-
      **Effect:** Automatically fails all olfactory and gustatory *Alertness*
      detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical
      reagents, or ingested contact poisons by taste or scent), though the
      character is immune to purely scent-triggered nausea effects.
  - label: Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness)
    cp: 6
    text: >-
      **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual
      Agility checks—including **Expression (Legerdemain)**
      (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via
      **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and
      micro-electronics assembly or repair via **Vocation (Engineer)**
      (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor
      lacerations or burns immediately. **Loss of Hearing (Deafness):**
      Automatically fails all auditory *Alertness* checks (1.01.Perception
      Q-009, LAW-44), cannot understand spoken dialogue without visual
      lip-reading or text display, and suffers a **-2 penalty to Initiative**
      (3.00 COMBAT).
  - label: Loss of Sight (9 CP — Blindness)
    cp: 9
    text: >-
      **Effect:** The character is permanently **Blinded** (3.00.StatusEffects).
      All purely visual checks automatically fail, movement speed across
      unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls
      suffer **-5 to Strike and Defense** alongside a **50 percent miss chance**
      unless actively compensated within range by alternative spatial senses
      (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or
      Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in
      1.08.SpecialFeatures Q-217).
description: >-
  One of the character's primary sensory modalities is completely and
  permanently absent:
mechanic: >-
  ### Tiers & Effects

  - **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**

  - **Effect:** Automatically fails all olfactory and gustatory *Alertness*
  detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical
  reagents, or ingested contact poisons by taste or scent), though the character
  is immune to purely scent-triggered nausea effects.

  - **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**

  - **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual
  Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression
  Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)**
  (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or
  repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and
  may fail to notice minor lacerations or burns immediately.

  - **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness*
  checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue
  without visual lip-reading or text display, and suffers a **-2 penalty to
  Initiative** (3.00 COMBAT).

  - **Loss of Sight (9 CP — Blindness):**

  - **Effect:** The character is permanently **Blinded** (3.00.StatusEffects).
  All purely visual checks automatically fail, movement speed across unfamiliar
  or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to
  Strike and Defense** alongside a **50 percent miss chance** unless actively
  compensated within range by alternative spatial senses (*Echolocation*,
  *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or
  Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).
mitigation: >-
  Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping
  beacons assist non-combat navigation (still at 1/2 unfamiliar speed on
  Blindness).
buyoff_rule: >-
  Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny
  Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates
  melee/close-range targeting penalties within that sense's radius (typically
  20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and
  color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9
  AP + EUFT Cr/WS implant or cloned organ per LAW-13).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Trained guide companions (Q-217), tactile canes,
  lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2
  unfamiliar speed on Blindness).


  **Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation,
  Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or
  Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within
  that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual
  targeting, reading screens, and color recognition remain impossible unless
  Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ
  per LAW-13).
modifiers:
  - target: Fine Agility if Numb
    type: skill
    value: -4
    mode: penalty
    description: '-4 to Fine Agility if Numb'
  - target: Auto-fail all acoustic
    type: skill
    value: -4
    mode: penalty
    description: '-4 to Auto-fail all acoustic'
keywords: 'lost sense, hindrance, penalty, general, complete, biological'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.Physical
schema_version: v6.309
---
# Lost Sense

**Category**: Hindrances & Disadvantages (Physical)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP / 6 CP / 9 CP  
**Classification**: Physical / Sensory

## Description
One of the character's primary sensory modalities is completely and permanently absent:

## Mechanics & Severity
### Tiers & Effects
- **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**
- **Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects.
- **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**
- **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately.
- **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT).
- **Loss of Sight (9 CP — Blindness):**
- **Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).

**Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).
