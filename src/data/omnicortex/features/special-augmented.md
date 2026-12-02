---
id: special-augmented
v6_id: feat_augmented
name: Augmented
category: features
feature_category: Special
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: false
multi: false
repeatable: false
acquisition_type: Basic
feature_mode: Basic
prerequisites: Available Technology Level (TL 3+)
description: >-
  The character has undergone invasive surgery, neural lacing, or bio-grafting
  to prepare their nervous and immune systems to replace or enhance biological
  organs with cybernetics, biotechnology, or magitech prosthetics
  (2.00.Augmentations).
benefit: >-
  You are physiologically and neurally conditioned for invasive Standard
  Augmentations, expanding your body's safe cybernetic implantation tolerance by
  +25 Anatomical Nodes (2.5 Sockets on the 10:1 UDU hierarchy) and reducing
  social/medical Augmentation Stigma penalties by -1 step.
effect: >-
  Surgical conditioning for invasive Standard Augmentations (+25 Anatomical Node
  tolerance & -1 Augmentation Stigma step; implants cost straight CP + mandatory
  EUFT Cr/WS per LAW-13)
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
  - target: Step
    type: skill
    value: -1
    mode: penalty
    description: '-1 to Step'
keywords: 'augmented, special, special-feature, undergone, invasive, surgery'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You are physiologically and neurally conditioned for invasive **Standard
  Augmentations**, expanding your body's safe cybernetic implantation tolerance
  by **+25 Anatomical Nodes** (2.5 Sockets on the 10:1 UDU hierarchy) and
  reducing social/medical Augmentation Stigma penalties by **-1 step**.
rules: >-
  **Special (LAW-13 Straight-CP & Mandatory EUFT Hardware Cost):** Under LAW-13
  (00.02 BASTION CORE FORMULAS & ERRATA ENGINE), *Augmented* confers
  physiological tolerance and surgical compatibility only—it grants **zero free
  Character Point (CP) implant pools**, and liquid Credits can never substitute
  for CP. Every permanent capability upgrade granted by an installed
  augmentation (such as permanent Attribute boosts, subdermal Cybernetic Domain
  DR, or integrated weapons) must be paid at its **Straight CP Build Cost** (at
  creation or via post-creation Award Points [AP]), while the physical implant
  hardware, surgical installation, and vat-cultivation carry their mandatory
  **EUFT Credit (Cr) / Wealth Score (WS)** cost (Value = 10 x 4^[Base_5_CR / 5]
  in 2.00 ECONOMATRIX). Purely cosmetic prosthetics or 1-for-1 medical
  limb/organ restorations that confer zero net stat bonus above species baseline
  cost EUFT Credits / WS only (0 CP).
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Augmented

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Available Technology Level (TL 3+)

## Description
The character has undergone invasive surgery, neural lacing, or bio-grafting to prepare their nervous and immune systems to replace or enhance biological organs with cybernetics, biotechnology, or magitech prosthetics (2.00.Augmentations).

## Mechanics & Benefit
You are physiologically and neurally conditioned for invasive **Standard Augmentations**, expanding your body's safe cybernetic implantation tolerance by **+25 Anatomical Nodes** (2.5 Sockets on the 10:1 UDU hierarchy) and reducing social/medical Augmentation Stigma penalties by **-1 step**.

## Special Rules
**Special (LAW-13 Straight-CP & Mandatory EUFT Hardware Cost):** Under LAW-13 (00.02 BASTION CORE FORMULAS & ERRATA ENGINE), *Augmented* confers physiological tolerance and surgical compatibility only—it grants **zero free Character Point (CP) implant pools**, and liquid Credits can never substitute for CP. Every permanent capability upgrade granted by an installed augmentation (such as permanent Attribute boosts, subdermal Cybernetic Domain DR, or integrated weapons) must be paid at its **Straight CP Build Cost** (at creation or via post-creation Award Points [AP]), while the physical implant hardware, surgical installation, and vat-cultivation carry their mandatory **EUFT Credit (Cr) / Wealth Score (WS)** cost (Value = 10 x 4^[Base_5_CR / 5] in 2.00 ECONOMATRIX). Purely cosmetic prosthetics or 1-for-1 medical limb/organ restorations that confer zero net stat bonus above species baseline cost EUFT Credits / WS only (0 CP).
