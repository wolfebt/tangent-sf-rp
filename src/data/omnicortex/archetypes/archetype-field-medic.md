---
id: archetype-field-medic
v6_id: archetype_the_field_medic
archetype_number: 5
queue_id: Q-016
name: The Field Medic
division: Sentinels
sphere: Sentinels (The Stabilizers)
category: archetypes
is_optional_guidance: true
cp: 80
cp_chassis: 80
bp_chassis: 80
core_concept: Healer / Light Infantry
primary_attribute: Wisdom
secondary_attribute: Agility
key_attributes: 'Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)'
recommended_occupations:
  - Soldier
  - Specialist
recommended_origins:
  - Militaristic
  - Colony
  - Spacer
recommended_factions:
  - Coalition of Independent Worlds
  - Auluran Clans
  - The Outworlds
recommended_species:
  - Human (Base)
  - Dar (Auluran Hunter)
  - Vajar (Wilder)
  - Gen-E (Base Engineered Human)
  - Argynt Human
faction_subdivisions:
  - Coalition (Combat Medics)
  - Auluran (Healer Caste)
  - Outworlds (Sawbones)
essential_skills:
  - Knowledge (Medicine)
  - Athletics
  - Alertness
  - Ballistic or Energy
supporting_skills:
  - Knowledge (Science)
  - Knowledge (Survival)
  - Insight
  - Defense
  - Acrobatics
  - Stealth
recommended_skills:
  - Medicine
  - Athletics
  - Alertness
  - Ballistic
  - Energy
signature_features: &ref_0
  - Field Triage
  - Combat Medic
signature_traits: *ref_0
traits: *ref_0
signature_features_detail:
  - name: Field Triage
    prerequisite: Knowledge (Medicine) 1
    benefit: >-
      1 Major Action (CR 15 Knowledge [Medicine]): stabilize adjacent ally,
      restore 1 Health if at 0 Health, and restore 5 x Wisdom Vitality (min 5)
      without provoking Opportunity Attacks. (See Section III.5.)
    notes: Skill
  - name: Combat Medic
    prerequisite: Knowledge (Medicine) 6
    benefit: >-
      Perform field stabilization or non-lethal Vitality treatment as 1 Minor
      Action.
    notes: Skill
recommended_features:
  - general-quick
  - ability-iron-will
tactical_role: 'Keep the tank alive, revive downed allies, provide light fire support'
summary: >-
  Provides emergency medical care under fire. Proficient in both combat and
  medicine.
flavor: >-
  You hold the line between life and death. When the armor fails and the
  screaming starts, you are the calm in the chaos. You possess the steady hands
  to stitch a wound while dodging plasma fire.
quote: '"I decide who walks away from this. Don''t make me regret choosing you."'
description: >-
  Provides emergency medical care under fire. Proficient in both combat and
  medicine.


  *You hold the line between life and death. When the armor fails and the
  screaming starts, you are the calm in the chaos. You possess the steady hands
  to stitch a wound while dodging plasma fire.*


  _"I decide who walks away from this. Don't make me regret choosing you."_
costs:
  cp: 80
  bp: 80
modifiers: []
keywords: 'field medic, sentinel, defender, stability, order, healer, light infantry'
negative_keywords: 'fragile, unarmored, timid, evasive-sniper, chaotic-anarchist'
---
# The Field Medic [Archetype 05 of 100]

Provides emergency medical care under fire. Proficient in both combat and medicine.

*You hold the line between life and death. When the armor fails and the screaming starts, you are the calm in the chaos. You possess the steady hands to stitch a wound while dodging plasma fire.*

> *"I decide who walks away from this. Don't make me regret choosing you."*

## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))

- **Core Concept:** Healer / Light Infantry
- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)
- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Athletics, Alertness, Ballistic or Energy
- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science), Knowledge (Survival), Insight, Defense, Acrobatics, Stealth
- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Field Triage, Combat Medic
- **Recommended Occupations:** Soldier, Specialist
- **Recommended Origins:** Militaristic, Colony, Spacer
- **Recommended Factions:** Coalition of Independent Worlds, Auluran Clans, The Outworlds
- **Tactical Role:** Keep the tank alive, revive downed allies, provide light fire support

## Recommended Signature Features (1.02.SignatureFeatures)

### Field Triage (2 CP Recommended / 3 CP Standard)
- **Prerequisite:** Knowledge (Medicine) 1
- **Classification:** Skill
- **Benefit / Effect:** 1 Major Action (CR 15 Knowledge [Medicine]): stabilize adjacent ally, restore 1 Health if at 0 Health, and restore 5 x Wisdom Vitality (min 5) without provoking Opportunity Attacks. (See Section III.5.)

### Combat Medic (2 CP Recommended / 3 CP Standard)
- **Prerequisite:** Knowledge (Medicine) 6
- **Classification:** Skill
- **Benefit / Effect:** Perform field stabilization or non-lethal Vitality treatment as 1 Minor Action.
