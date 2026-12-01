---
id: condition-mortality-state
name: Mortality State (0 Health)
category: conditions
description: >-
  When Health reaches 0, character falls Prone, is Incapacitated, and enters the
  Bleeding Out state.
costs:
  cp: 0
  bp: 0
modifiers: []
---
# The Mortality State (0 Health) **Category**: Tactical Conditions & Status Effects ## Mechanics & Conditions
When a character's Health Points reach 0, they immediately enter the **Mortality State**:
- **Unconscious and Incapacitated**: Immediately falls Prone and is Incapacitated.
- **Bleeding Out**: Suffers 1 point of Stability Damage at the beginning of each turn.
- **Stability Threshold**: Stability Points equal **Stamina Score + 5**.
- **Death**: Reaching 0 Stability Points results in permanent death.
- **Stabilization**: Magical healing or a successful **Medicine Check (CR 15)** stops the Bleeding Out state.
