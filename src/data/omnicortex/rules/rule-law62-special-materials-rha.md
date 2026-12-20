---
id: rule-law62-special-materials-rha
name: LAW-62 / RIP-104 — Canonical Special Materials & RHA Structural Scaling
category: rules
description: >-
  RHA Steel anchor (DR_RHA = 20, alpha = 0.75, S_RHA = 20 SP, beta = gamma = 1/3),
  Architectural Base Plating DR, Broken Threshold, Cover DR Penetration,
  Hyper-Dense +2 Pen >= 1.90x RHA, stacking cap, and 59/32 Master Catalogs.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# LAW-62 / RIP-104 — Canonical Special Materials & RHA Structural Scaling
**Category**: Materials Physics & Equipment Engineering
**Core Reference**: `99.Tech.Materials.md`, `00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md`

1. **RHA Anchor & Thickness Power Law (alpha = 0.75):** `DR_RHA = 20` for `1.00 in` (`25.4 mm`) Rolled Homogeneous Armor (RHA) Steel (`7.80–7.85 g/cm3`, `I_DR = 1.00`, `I_S = 1.00`). `DR_Tangent(t) = round(20 x I_DR x t^0.75)`. Architectural Military Base Plating = `round(5 x I_DR)` (`x Footprint Scale` per `LAW-61`).
2. **Structural Points, Broken Threshold & Cover Penetration (beta = gamma = 1/3):** `SP_Homogeneous(A, t) = round(20 x I_S x (A / 10)^(1/3) x t^(1/3))` (`SP_Unliving = 0.50x`). `Broken_Threshold = floor(0.50 x Max_SP)` halves effective DR. `Cover_DR_Penetration = DR_Tangent(t) + floor(SP_Panel / 4)`. Weapon SP = `round(Base_Chassis_SP x I_S)`.
3. **Material Penetration & Stacking Cap:** `Base_Mat_Pen = max(0, round(3 x log2(I_DR)))`. Unified Hyper-Dense bonus: `+2 Pen` at `>= 1.90x RHA` (`15.0+ g/cm3`, e.g., Superdense `2.00x [+8/+10]`, Bonded Superdense `2.25x [+11/+13]`, Neutronium `10.00x+ [+14/+16]`). Stacking Cap: `Total_Pen = Innate_Type_Pen (+1 Piercing) + max(Total_Mat_Pen, Edge_Upgrade_Pen [Mono/Vibro]) + Ammo_Pen` (`x Scale` at Tier 2; Layer 2 Force Fields remain immune per `LAW-51`).
4. **Master Catalogs & Endogenous Naming (`LAW-36`):** Establishes the `59`-Material Master Structural Catalog and `32`-Substrate Weapon & Ammunition Catalog, replacing Earth armor trademarks with `Aramid Ballistic Weave`.
