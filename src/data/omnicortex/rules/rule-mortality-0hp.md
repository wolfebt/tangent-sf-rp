---
id: rule-mortality-0hp
name: The Mortality State (0 Health)
category: rules
description: >-
  At 0 Health: Prone, Incapacitated, Bleeding Out (1 Stability Damage/turn),
  Stability Threshold = STA + 5, Death at 0 Stability.
costs:
  cp: 0
  bp: 0
modifiers: []
---
# The Mortality State (0 Health) **Category**: Core Combat Rules & Tables When a character's Health reaches `0` (Health and Stability track mortality rather than hit pools), they immediately enter the **Mortality State**:
1. **Unconscious and Incapacitated**: The character immediately falls Prone and is Incapacitated, dropping held items.
2. **Bleeding Out**: At the beginning of the character's turn, they suffer **1 point of Stability Damage**.
3. **Stability Threshold**: A character has Stability Points equal to their **Stamina Score + 5** (minimum `1`).
4. **Death**: If Stability Points reach `0` (or single-hit massive trauma `>= Max Stability`), the character is clinically dead.
5. **Stabilization and Recovery**: Bleeding Out ceases upon receiving metaphysical/tech healing, beating a Fortitude Stabilization Save by `+5`, or a successful **Medicine Check (CR 15)**.
