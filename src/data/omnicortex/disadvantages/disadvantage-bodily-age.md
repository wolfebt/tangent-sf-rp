---
id: disadvantage-bodily-age
v6_id: hindrance_bodily_age
name: Bodily Age
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Physical
sub_category: Physical
classification: Physical
type: Physical
severity: Multi-Tier (5 / 10 CP)
cp_label: 5 CP or 10 CP
cp_granted_label: 5 CP or 10 CP
bp_granted: 5 CP or 10 CP
cp_granted: 5
refundCP: 5
refundBP: 5
cp_refund: 5
cp: -5
bp: -5
costs:
  cp: -5
  bp: -5
cap_exempt: false
tier_costs:
  - 5
  - 10
severity_tiers:
  - label: Child (10 CP — 7 to 12 Baseline Human-equivalent years)
    cp: 10
    text: >-
      **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**.
      The character is small and easily overlooked by adults and security
      sweeps, yet physically undeveloped for heavy combat or endurance strain. A
      *Child* character remains **Medium** size by default unless the player
      separately selects a **Small** species chassis (1.10 SCALING) or the
      *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).
  - label: Teen (5 CP — 12 to 16 Baseline Human-equivalent years)
    cp: 5
    text: >-
      **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**.
      The character is navigating awkward adolescent growth phases before
      reaching full physical maturity.
  - label: Old (5 CP — 60 to 90 Baseline Human-equivalent years)
    cp: 5
    text: >-
      **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**.
      Joints ache in damp or high-gravity environments, and split-second
      physical reflexes begin to slow down.
  - label: Venerable (10 CP — 90+ Baseline Human-equivalent years)
    cp: 10
    text: >-
      **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**.
      The character is physically frail in frame and musculature, though they
      frequently command immense accumulated knowledge, institutional memory, or
      metaphysical mastery.
description: >-
  The character falls outside the prime physical adulthood bracket for their
  species, accepting tangible physical limitations in exchange for youthful
  potential or decades of accumulated life experience. Each -1 Physical
  Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and
  cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed
  damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces
  passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina
  (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health
  Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30
  Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in
  Baseline Human-equivalent biological years and scale proportionally to the
  maturity and lifespan milestones of longer-lived or shorter-lived lineages in
  1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are
  ineligible for Old or Venerable, and take Child or Teen only when representing
  an incomplete nascent frame):
mechanic: >-
  ### Tiers & Effects

  - **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**

  - **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**.
  The character is small and easily overlooked by adults and security sweeps,
  yet physically undeveloped for heavy combat or endurance strain. A *Child*
  character remains **Medium** size by default unless the player separately
  selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special
  Feature (1.08.SpecialFeatures Q-217).

  - **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**

  - **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**.
  The character is navigating awkward adolescent growth phases before reaching
  full physical maturity.

  - **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**

  - **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**.
  Joints ache in damp or high-gravity environments, and split-second physical
  reflexes begin to slow down.

  - **Venerable (10 CP — 90+ Baseline Human-equivalent years):**

  - **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**.
  The character is physically frail in frame and musculature, though they
  frequently command immense accumulated knowledge, institutional memory, or
  metaphysical mastery.
mitigation: >-
  Ergonomic exo-braces, low-recoil weapons, or tactical support roles help
  offset reduced physical scores without removing the -1 / -2 Physical Attribute
  modifiers.
buyoff_rule: >-
  Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5
  AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation
  (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off),
  restores the penalized Physical Attribute(s).
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical
  support roles help offset reduced physical scores without removing the -1 / -2
  Physical Attribute modifiers.


  **Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5
  AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical
  longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS
  treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical
  Attribute(s).
modifiers:
  - target: 'Physical Attribute (Strength, Agility, or Stamina)'
    type: attribute
    value: -1
    mode: penalty
    description: >-
      -1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age
      tier
keywords: 'bodily age, hindrance, penalty, general, outside, physical'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.Physical
schema_version: v6.309
---
# Bodily Age

**Category**: Hindrances & Disadvantages (Physical)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 5 CP or 10 CP  
**Classification**: Physical

## Description
The character falls outside the prime physical adulthood bracket for their species, accepting tangible physical limitations in exchange for youthful potential or decades of accumulated life experience. Each -1 Physical Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30 Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in Baseline Human-equivalent biological years and scale proportionally to the maturity and lifespan milestones of longer-lived or shorter-lived lineages in 1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are ineligible for Old or Venerable, and take Child or Teen only when representing an incomplete nascent frame):

## Mechanics & Severity
### Tiers & Effects
- **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**
- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).
- **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**
- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity.
- **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**
- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down.
- **Venerable (10 CP — 90+ Baseline Human-equivalent years):**
- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.

**Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).
