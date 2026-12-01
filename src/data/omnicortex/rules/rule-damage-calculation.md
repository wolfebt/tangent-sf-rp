---
id: rule-damage-calculation
name: Master Damage Formula & Resolution
category: rules
description: >-
  LAW-53 6-Layer Mitigation Stack (Aura -> Fields -> Barrier -> Armor Layers
  -> Corpus -> Stamina) with Cross-Domain Diminishing Returns and lethal-to-Health
  vs non-lethal-to-Vitality pool routing (LAW-06 / LAW-10 / LAW-18).
costs:
  cp: 0
  bp: 0
modifiers: []
---
# Master Damage Formula & Resolution (LAW-53 / LAW-06 / LAW-10) **Category**: Core Combat Rules & Tables ## The LAW-53 6-Layer Mitigation Formula
`Net Damage = max(0, Raw Damage - (Aura + Fields_DR + Barrier + Armor_DR_After_Pen + Corpus + Stamina_DR))` ### Raw Damage Components
1. **Weapon Die Damage**: Base damage rolled from the weapon used or invocation cast (`1d8` baseline for Metaphysics per `LAW-52`).
2. **Relevant Ability**: Physical prowess or metaphysical potency added to damage (`STR` for melee/heavy thrown, `AGI` for light/ranged weapons, `INT/WIS/CHA` for Metaphysics).
3. **Precision & Feature Damage**: Bonus directly from Precision Strike (`2x`/`3x`/`4x` Base Weapon Dice at Combat Skill `6+`/`11+`/`16+`), Focus Skill Rank, or Sneak Attack (gated by penetrating `>= 1` base weapon damage past Armor DR). ### The 6 Mitigation Layers (Sequential, Floor 0)
1. **Aura**: Metaphysical/soul deflection layer applied pre-fields.
2. **Fields (Shields)**: Up to `1 Tech + 1 Meta` Force Field stacked via Cross-Domain Diminishing Returns (`Highest + ceil(Other / 5)`). Shield `MP = 5 * Field DR * Scale`; `1+ MP` blocks Called Shot/Precision/Sneak/Crit riders.
3. **Barrier**: Physical cover or deployed hard-barrier DR.
4. **Armor Layers**: Cross-Domain Diminishing Returns across Biological, Cybernetic, Metaphysical, and Wearable domains (`Highest Layer DR + sum(ceil(Additional Layer DR / 5))`, reduced by Weapon Penetration, minimum `0`).
5. **Corpus**: Natural hide/chitin/structural DR.
6. **Stamina (Layer 6 Toughness)**: Current actual `STA` Attribute Score (or `WIS` Metaphysical Toughness vs Psyche/Dimensional & on Cosmic Entities), reducing remaining damage to a **0 minimum floor**. --- ## Pool Routing (LAW-06 / LAW-10 / LAW-18)
- **Lethal Weapon Strikes, Bleed & Lethal Criticals**: Bypass Vitality and strike **Health directly** (or Structure Points for Synthetics/Mecha).
- **Non-Lethal Strikes, Toxins, Fatigue & Overchannel Burn (LAW-54)**: Deplete **Vitality first**, overflowing into Health at `0` Vitality.
- **Concussive Damage (LAW-18)**: Automatically divides `50% / 50%` between Vitality and Health (odd single point applied to Vitality first).
