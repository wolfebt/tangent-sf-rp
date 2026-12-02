---
id: general-benefit-equipment
v6_id: feat_benefit_equipment
name: Benefit (Equipment)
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
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multi/Staged
feature_mode: Multi/Staged
prerequisites: 'Active membership in a sponsoring Faction, Military, or Mega-Corporation'
description: >-
  The character is sponsored by an institution that issues operational hardware
  directly from organizational armories and motor pools, rather than requiring
  out-of-pocket personal purchase.
benefit: >-
  You are issued an organizational equipment package that does not count against
  your personal Wealth Score or incur personal Liquidity Gap debt (Ranked, Ranks
  1–4). Add +4 per rank to your effective Wealth Score (WS) strictly for
  requisitioning issued personal and mission hardware under EUFT Auto-Buy (Item
  Crafting CR at or below Effective Requisition WS = 0 personal Cr; 00.02
  BASTION CORE FORMULAS & ERRATA ENGINE). Issued assets remain organizational
  property, cannot be pooled with squadmates' WS, and carry 0 legal resale right
  (fencing issued kit constitutes theft/treason):
   Rank 1 (+4 Requisition WS):Standard Kit (Personal field gear, survival kit, and vocational tools).
   Rank 2 (+8 Requisition WS):Tactical Package (Service weapons, comms, and combat armor).
   Rank 3 (+12 Requisition WS):Mobility Package (Personal ground/atmospheric vehicle and heavy ordnance).
   Rank 4 (+16 Requisition WS):Command Package (Assigned patrol starship or operational base of operations).
effect: >-
  Issued organizational gear (+4 effective WS per rank strictly for
  non-resalable issued kit, up to Starship/Base)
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
  - target: Requisition WS
    type: skill
    value: 4
    mode: inherent
    description: +4 to Requisition WS
  - target: Requisition WS
    type: skill
    value: 8
    mode: inherent
    description: +8 to Requisition WS
  - target: Requisition WS
    type: skill
    value: 12
    mode: inherent
    description: +12 to Requisition WS
  - target: Requisition WS
    type: skill
    value: 16
    mode: inherent
    description: +16 to Requisition WS
keywords: >-
  benefit (equipment), general, special-feature, issued, subsidized,
  organizational
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You are issued an organizational equipment package that does not count against
  your personal Wealth Score or incur personal Liquidity Gap debt (**Ranked**,
  Ranks 1–4). Add **+4 per rank** to your **effective Wealth Score (WS)**
  strictly for requisitioning issued personal and mission hardware under EUFT
  Auto-Buy (Item Crafting CR at or below Effective Requisition WS = 0 personal
  Cr; 00.02 BASTION CORE FORMULAS & ERRATA ENGINE). Issued assets remain
  organizational property, cannot be pooled with squadmates' WS, and carry 0
  legal resale right (fencing issued kit constitutes theft/treason):
    * *Rank 1 (+4 Requisition WS):***Standard Kit** (Personal field gear, survival kit, and vocational tools).
    * *Rank 2 (+8 Requisition WS):***Tactical Package** (Service weapons, comms, and combat armor).
    * *Rank 3 (+12 Requisition WS):***Mobility Package** (Personal ground/atmospheric vehicle and heavy ordnance).
    * *Rank 4 (+16 Requisition WS):***Command Package** (Assigned patrol starship or operational base of operations).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Benefit (Equipment)

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Active membership in a sponsoring Faction, Military, or Mega-Corporation

## Description
The character is sponsored by an institution that issues operational hardware directly from organizational armories and motor pools, rather than requiring out-of-pocket personal purchase.

## Mechanics & Benefit
You are issued an organizational equipment package that does not count against your personal Wealth Score or incur personal Liquidity Gap debt (**Ranked**, Ranks 1–4). Add **+4 per rank** to your **effective Wealth Score (WS)** strictly for requisitioning issued personal and mission hardware under EUFT Auto-Buy (Item Crafting CR at or below Effective Requisition WS = 0 personal Cr; 00.02 BASTION CORE FORMULAS & ERRATA ENGINE). Issued assets remain organizational property, cannot be pooled with squadmates' WS, and carry 0 legal resale right (fencing issued kit constitutes theft/treason):
  * *Rank 1 (+4 Requisition WS):***Standard Kit** (Personal field gear, survival kit, and vocational tools).
  * *Rank 2 (+8 Requisition WS):***Tactical Package** (Service weapons, comms, and combat armor).
  * *Rank 3 (+12 Requisition WS):***Mobility Package** (Personal ground/atmospheric vehicle and heavy ordnance).
  * *Rank 4 (+16 Requisition WS):***Command Package** (Assigned patrol starship or operational base of operations).
