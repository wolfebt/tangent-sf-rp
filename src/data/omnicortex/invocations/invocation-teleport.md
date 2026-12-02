---
id: invocation-teleport
v6_id: inv_dimension_teleport
name: Teleport
aliases:
  - TELEPORT
category: invocations
invocation_type: Canonical Invocation
discipline: Dimension
focus: Teleport
metafocus: Teleport
meta_skill: 'Dimension: Teleport'
discipline_ids:
  - metafocus-dimension
requisite_disciplines:
  - metafocus-dimension
classification: 'Dimension (Teleport) \| Movement \| [Long Range] [Transport]'
role: Movement \
tags:
  - Long Range
  - Transport
level: 1
cr: 5
base_difficulty_text: Variable (CR 5 to CR 25 — determined by Destination Familiarity below)
manifestation_dc: 5
baseDC: 5
design_dc: 5
essence_cost: 0
focus_cost: 0
karma_cost: 0
overchannel_burn_per_essence: 2
casting_time: 1st/2nd+ Action on the LAW-45 Successive Action Track
cast_time: 1st/2nd+ Action on the LAW-45 Successive Action Track
range: range-self-touch
range_text: >-
  Touch (Self + Touched Willing Passengers; planetary / regional reach up to 100
  miles [160 km] per Stage unless amplified via Sanctum Circle or Gate)
area: area-single-target
area_text: Personal + Touched Passengers and Carried Gear (up to normal Encumbrance load)
duration: Instantaneous
saving_throw: >-
  Willpower Save (2d10 + 2 + 2 x WIS against caster's Attune Save CR, Negates if
  unwilling; blocked across active 1+ MP Force Fields per LAW-51)
resistance: >-
  Willpower Save (2d10 + 2 + 2 x WIS against caster's Attune Save CR, Negates if
  unwilling; blocked across active 1+ MP Force Fields per LAW-51)
costs:
  cp: 1
  bp: 1
  credits: 0
  nodes: 0
  sockets: 0
  strain: 1
  focus: 0
  ap: 2
modifiers: []
recommended_species:
  - Varen (Gatekeeper)
  - Whisper
  - Eidolon (Aetherion Specialist)
  - Alterian
  - Mobula
recommended_factions:
  - The Ascendancy
  - The Alterian Enclave
  - Space Exploration Faction Template
  - Coalition of Independent Worlds
recommended_origins:
  - Spacer
  - Research
  - Enlightened
  - Colony
recommended_occupations:
  - Scout
  - Adept
  - Agent
  - Drifter
keywords: >-
  teleport, teleportation, spatial rift, wormhole transit, dimensional gate,
  pocket sanctuary, ethereal phase, coordinate jump, slipstream, fold space,
  blink transit
negative_keywords: >-
  anchored bunker, heavy sedentary, slow trench warfare, crude ballistics,
  terrestrial confinement
description: >-
  Instantaneously relocates the practitioner (and touched passengers) to a
  target destination without traversing the intervening physical space. Base
  Activation CR is set by the practitioner's familiarity with the destination
  coordinate after applying Stage safety reductions:

  *
mechanic: >-
  Instantaneously relocates the practitioner (and touched passengers) to a
  target destination without traversing the intervening physical space. Base
  Activation CR is set by the practitioner's familiarity with the destination
  coordinate after applying Stage safety reductions:

  *


  | Destination Familiarity Tier | Qualifying Observational & Coordinate
  Criteria | Base Activation CR | Baseline Upfront Essence |

  | :---- | :---- | :---- | :---- |

  | **Very Familiar** | Personal sanctum, daily workspace, bonded beacon, or a
  destination currently in clear, unobstructed line of sight | **CR 5** | 0
  Essence |

  | **Well Known** | Visited frequently, surveyed with *Measure*, or observed
  directly in detail within the past 24 hours | **CR 10** | 0 Essence |

  | **Visited** | Visited casually in the past or observed directly in person at
  least once | **CR 15** | 1 Essence |

  | **Known** | Never visited in person; known only via verbal briefing,
  nav-chart coordinates, or low-resolution recording | **CR 20** | 2 Essence |

  | **Unknown** | Blind fold to conjectured coordinates with zero prior direct
  or recorded observation | **CR 25** | 3 Essence |
scaling: >-
  | Destination Familiarity Tier | Qualifying Observational & Coordinate
  Criteria | Base Activation CR | Baseline Upfront Essence |

  | :---- | :---- | :---- | :---- |

  | **Very Familiar** | Personal sanctum, daily workspace, bonded beacon, or a
  destination currently in clear, unobstructed line of sight | **CR 5** | 0
  Essence |

  | **Well Known** | Visited frequently, surveyed with *Measure*, or observed
  directly in detail within the past 24 hours | **CR 10** | 0 Essence |

  | **Visited** | Visited casually in the past or observed directly in person at
  least once | **CR 15** | 1 Essence |

  | **Known** | Never visited in person; known only via verbal briefing,
  nav-chart coordinates, or low-resolution recording | **CR 20** | 2 Essence |

  | **Unknown** | Blind fold to conjectured coordinates with zero prior direct
  or recorded observation | **CR 25** | 3 Essence |
source_doc: operator/metaphysics/4.00.Dimension
schema_version: v6.309
---
# Teleport

**Discipline**: Dimension (Teleport)  
**Classification**: Dimension (Teleport) \| Movement \| [Long Range] [Transport]  
**Base Difficulty**: Variable (CR 5 to CR 25 — determined by Destination Familiarity below)  
**Time**: 1st/2nd+ Action on the LAW-45 Successive Action Track  
**Range**: Touch (Self + Touched Willing Passengers; planetary / regional reach up to 100 miles [160 km] per Stage unless amplified via Sanctum Circle or Gate)  
**Area**: Personal + Touched Passengers and Carried Gear (up to normal Encumbrance load)  
**Duration**: Instantaneous  
**Resistance**: Willpower Save (2d10 + 2 + 2 x WIS against caster's Attune Save CR, Negates if unwilling; blocked across active 1+ MP Force Fields per LAW-51)

## Effect Description
Instantaneously relocates the practitioner (and touched passengers) to a target destination without traversing the intervening physical space. Base Activation CR is set by the practitioner's familiarity with the destination coordinate after applying Stage safety reductions:
*

## Scaling & Tactical Mechanics
| Destination Familiarity Tier | Qualifying Observational & Coordinate Criteria | Base Activation CR | Baseline Upfront Essence |
| :---- | :---- | :---- | :---- |
| **Very Familiar** | Personal sanctum, daily workspace, bonded beacon, or a destination currently in clear, unobstructed line of sight | **CR 5** | 0 Essence |
| **Well Known** | Visited frequently, surveyed with *Measure*, or observed directly in detail within the past 24 hours | **CR 10** | 0 Essence |
| **Visited** | Visited casually in the past or observed directly in person at least once | **CR 15** | 1 Essence |
| **Known** | Never visited in person; known only via verbal briefing, nav-chart coordinates, or low-resolution recording | **CR 20** | 2 Essence |
| **Unknown** | Blind fold to conjectured coordinates with zero prior direct or recorded observation | **CR 25** | 3 Essence |
