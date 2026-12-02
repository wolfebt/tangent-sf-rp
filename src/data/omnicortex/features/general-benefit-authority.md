---
id: general-benefit-authority
v6_id: feat_benefit_authority
name: Benefit (Authority)
category: features
feature_category: General
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 4
is_multiple: false
multi: false
repeatable: true
acquisition_type: Staged
feature_mode: Staged
prerequisites: >-
  Associated Occupation (such as Soldier, Law Enforcement / Constable, or
  Operative / Agent in 1.06 OCCUPATIONS)
description: >-
  The character holds a recognized commission or badge within a law enforcement,
  judicial, or military organization, granting legal enforcement power and
  territorial jurisdiction.
benefit: |-
  You hold a specific jurisdictional rank (Ranked, Ranks 1–4):
   Rank 1: Deputy / Corporal (Local settlement, district, or orbital station jurisdiction).
   Rank 2: Officer / Sergeant (Regional, continental, or metropolitan arcology jurisdiction).
   Rank 3: Marshal / Lieutenant (Planetary-wide jurisdiction).
   Rank 4: Special Agent / Commander (Interstellar, sector, or star-system-wide jurisdiction).
effect: >-
  Law Enforcement or Military commission (Rank 1 Deputy to Rank 4 Interstellar
  Agent; +2 Intimidate/Diplomacy)
costs:
  cp: 3
  bp: 3
  credits: 0
  nodes: 0
  sockets: 0
  strain: 0
  focus: 0
  ap: 0
modifiers:
  - target: Intimidate
    type: skill
    value: 2
    mode: inherent
    description: +2 to Intimidate
  - target: Diplomacy
    type: skill
    value: 2
    mode: inherent
    description: +2 to Diplomacy
keywords: 'benefit (authority), general, special-feature, enforcement, authority, granted'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You hold a specific jurisdictional rank (**Ranked**, Ranks 1–4):
    * *Rank 1:* **Deputy / Corporal** (Local settlement, district, or orbital station jurisdiction).
    * *Rank 2:* **Officer / Sergeant** (Regional, continental, or metropolitan arcology jurisdiction).
    * *Rank 3:* **Marshal / Lieutenant** (Planetary-wide jurisdiction).
    * *Rank 4:* **Special Agent / Commander** (Interstellar, sector, or star-system-wide jurisdiction).

  Grants a **+2 bonus** to *Intimidate* and *Diplomacy* checks when interacting
  with law-abiding citizens, local authorities, or lower-ranking personnel
  within your recognized jurisdiction.
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Benefit (Authority)

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Associated Occupation (such as Soldier, Law Enforcement / Constable, or Operative / Agent in 1.06 OCCUPATIONS)

## Description
The character holds a recognized commission or badge within a law enforcement, judicial, or military organization, granting legal enforcement power and territorial jurisdiction.

## Mechanics & Benefit
You hold a specific jurisdictional rank (**Ranked**, Ranks 1–4):
  * *Rank 1:* **Deputy / Corporal** (Local settlement, district, or orbital station jurisdiction).
  * *Rank 2:* **Officer / Sergeant** (Regional, continental, or metropolitan arcology jurisdiction).
  * *Rank 3:* **Marshal / Lieutenant** (Planetary-wide jurisdiction).
  * *Rank 4:* **Special Agent / Commander** (Interstellar, sector, or star-system-wide jurisdiction).

Grants a **+2 bonus** to *Intimidate* and *Diplomacy* checks when interacting with law-abiding citizens, local authorities, or lower-ranking personnel within your recognized jurisdiction.
