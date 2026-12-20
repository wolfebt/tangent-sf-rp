---
id: rule-law61-linear-scale-envelopes
name: LAW-61 / RIP-103 — Unified Linear Scale Propagation & Multi-Story Envelopes
category: rules
description: >-
  Linear Scale Multiplier scaling for Hull DR, Field DR, Shield MP (5 x Scaled
  Field DR; x Stories on multi-story structures), Shield Regen, and Weapon
  Penetration (Thermal Lance Base Pen 10), plus Bare Civil Walls and Envelope Scale.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# LAW-61 / RIP-103 — Unified Linear Scale Propagation & Multi-Story Envelopes
**Category**: Combat, Mecha & Architecture Scaling
**Core Reference**: `00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md`, `2.00.Mecha.md`, `2.00.Architecture.md`, `99.Tech.Mecha.ForgeProtocol.md`, `99.Tech.Architecture.ForgeProtocol.md`

1. **Linear Scale Multiplier Scaling:** `Scaled Hull DR = Base Plating DR x Scale` (Medium `1x` Power Armor stays `1x`; sub-Medium rounds min `1` if Base DR > `0`), `Scaled Field DR = Base Field DR x Scale`, `Mecha Shield MP = 5 x Scaled Field DR`, `Shield Regen = Base Regen x Scale`, and `Scaled Weapon Penetration = Base Pen x Scale` (`Thermal Lance` unified to Base Pen `10`). DR-shredding and hull-breaching modifiers scale linearly.
2. **Bare Civil Walls vs Military Armor Plating:** Bare Civil Walls retain flat `TL 0–5` DR (`2 / 6 / 8 / 12 / 18 / 25`), whereas Architectural Military Armor Plating scales by `Footprint Scale` (`Base Plating DR x Footprint Scale`). Bulwark hardening adds `+5 x Footprint Scale`.
3. **Multi-Story Architecture Envelope Scale:** When `Stories > 1`, Hull DR and Field DR scale by `Footprint Scale`, while Envelope Mounts, Shield MP (`5 x Scaled Field DR x Stories`), Shield Regen, and Class A Credits multiply by `Envelope Scale = Footprint Scale x Stories`.
4. **Class A vs Class B Credit Scaling:** Class A Hull-Envelope systems add `Standalone 1x EUFT Value x Envelope Scale` on both initial builds and retrofits; Class B discrete hardpoints add `1x`.
