---
id: "doc-architect-00-03-aesthetics-hi-fi-chroma-image-prompt-engine"
name: "AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE"
fileName: "00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE.md"
relPath: "00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE.md"
driveDocId: "1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo"
isMasterDoc: true
masterDocId: "doc-architect-00-03-aesthetics-hi-fi-chroma-image-prompt-engine"
category: "architect_matrix"
parent: "5.00 ARCHITECT & MODULAR MATRICES (SOURCE OF TRUTH)"
order: 6
perspective: "architect"
entry_type: "Core Engine Manual"
tl: 3
ml: 0
cost: 0
tags: ["architect","core-rules","source-of-truth","aesthetics","00.03 aesthetics — hi-fi chroma image prompt engine","matrix"]
updatedAt: "2026-12-09T06:46:10.041Z"
costs:
  bp: 0
  credits: 0
  nodes: 0
  sockets: 0
  strain: 0
  focus: 0
  ap: 0
modifiers: []
modifications: []
critical_details:
  score: ''
  effect: []
  success_effect: []
  failure_effect: []
sockets:
  max: 0
  used: 0
  tier: Socket
  allocated: []
---

# **00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE**

**Compendium Navigation & Canonical Visual Authority**

* **Document ID & Governance Role:** `00.03` — `[CENTRALIZED IMAGE SYNTHESIS ENGINE & GUARDRAILS — CLEAN EDITION]`  
* **Compendium Location:** [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3)  
* **Companion Root Governance & Asset Hubs:** [00.01 BASTION SYSTEM PROMPT & ROUTING MANIFEST](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) \| [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit) \| [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) \| [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) \| [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit)  
* **Primary Canonical Source:** Author Specification "AESTHETICS: HI-FI INK" (`LAW-42` / `RIP-079`) & In-Universe Descriptor Purity (`LAW-36`)  
* **Focus Statement:** The centralized, single-source-of-truth **HI-FI INK** image synthesis prompt engine for **Tangent SF RP**, housing the Modular Prompt Structure, the 3-Layer Asset/Style Separation Architecture (eliminating repeated prompt-engine text across individual items, gear, species, and factions), static **Style Engine** `RENDERING TOKENS`, all six **Template Variations** (`FORM` Modifiers), and **Negative Prompt Guardrails**.

# **I. Architectural Mandate: Exclusive HI-FI INK & Modular De-Duplication (`LAW-42`)**

Across **Tangent SF RP**, **HI-FI INK** is the **exclusive** image synthesis prompt framework—a lineless graphic novel aesthetic built on high-definition digital ink, hyper-detailed digital painting, stark chiaroscuro, deep color blocking, pure black merged shadows, and internal stipple shading (superseding and retiring all legacy `CRISP`, `HI-FI CHROMA` cinematic photography, `HI-FI SKETCH`, and `8k`/`16k` resolution prompt frameworks across all game assets). To eliminate repetitive prompt-engine boilerplate across hundreds of rulebook modules, visual data is strictly partitioned into **three composable layers** established before final prompt assembly:

| Modular Layer | Where Stored in Compendium | Stored Content (Established Before Engine Integration) | Target Block in Assembled Prompt |
| :---- | :---- | :---- | :---- |
| **Layer 1: Individual Asset Basic Description** | Individual items, weapons, armor, gear, augmentations, vehicles/mecha, structures, & personas ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit), & Faction/Species asset tables) | Concise physical description of the asset's basic form, silhouette, materials, functional anatomy, and scale *(e.g., pistol, rifle, APC, shuttle, wireless Sun-Spear, Aegis-Class armor)* — **zero** prompt-engine repetition. | **`[CONTENT PROMPT]`** (`SUBJECT` & `NARRATIVE`) |
| **Layer 2: Faction & Species Design Style Descriptors** | Faction modules ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)) and Species / Paradigm modules ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)) | Design style descriptors for that culture, lineage, or tech paradigm *(e.g., Syndicate, Dracon Dynasty, Entari Combine, Coalition, Biotech, Mekan, Aeld, Radiant Impyrium)*: Design Directive, Palette (`'void black'` lowercase for light-absorbing darks per `LAW-36`), Shape Language, `SETTING STYLE`, `CONTEXT`, and `ATMOSPHERE` — **zero** prompt-engine repetition. | **`[GUIDANCE PROMPT]`** (`SETTING STYLE`, `CONTEXT`, & `ATMOSPHERE`) |
| **Layer 3: Centralized HI-FI INK Style Engine** | **Pinned Solely in `00.03` (This Document)** | Shot `FORM` selection (`MASTER`, `CLOSE-UP`, `CHARACTER CONCEPT SHEET`, `ARCHITECTURAL ESTABLISHING SHOT`, `VEHICLE / MECH DESIGN`, or `INTERIOR SPACE`) \+ static `HI-FI INK` `RENDERING TOKENS` \+ `NEGATIVE PROMPT TOKENS` guardrails. | **`[RENDERING PROMPT]`** (`RENDERING`, `FORM`, & `NEGATIVE PROMPT`) |

* **In-Universe Descriptor Purity (`LAW-36`):** Upstream Layer 1 (Asset Basic Descriptions) and Layer 2 (Faction/Species Design Style Descriptors) never reference external media franchises, real-world Earth historical/geographic terms, or commercial brands, and always use lowercase `'void black'` for ultra-dark non-reflective surfaces. All technical framing, graphic-novel rendering, and exclusion tokens reside centrally in Layer 3 below.  
* **Anti-Photorealism & Zero Oversized Resolution Tokens (`LAW-55`):** Across all **HI-FI INK** synthesis prompts, never emit photorealism, raw photography, camera lens/sensor buzzwords (`50mm lens`, `85mm`, `bokeh`, `film grain`, `depth of field`, `Unreal Engine`, `octane render`), or resolution tags (`8k`, `16k`, `4k raw imagery`). Keep compiled prompts cleanly under `4,000` characters.

# **II. The 5-Block Prompt Formula (`HI-FI INK`)**

Use this exact structure for generation. The "Style Engine" (`RENDERING` & `NEGATIVE PROMPT`) remains static to maintain the **HI-FI INK** aesthetic, while `CONTENT`, `GUIDANCE`, and `FORM` change based on the specific asset, faction/species style, and shot requirements.

* **1\. CONTENT PROMPT (`SUBJECT` & `NARRATIVE`):** Defines the primary subject, focus, and core action or storytelling elements of the shot. It answers *who* or *what* is being depicted and what they are doing.  
* **2\. GUIDANCE PROMPT (`SETTING STYLE` & `CONTEXT`):** Establishes the macro-environment, architectural design, era, world rules, and overall background style surrounding the main subject *(Dynasty, Syndicate, Entari, Coalition, Biotech, Impyrium, Aeld, etc.)*.  
* **3\. ATMOSPHERE (`ATMOSPHERE`):** Specifies mood, light directionality, stark chiaroscuro contrast, volumetric fog/light beams, color blocking, and graphic shadow ambiance.  
* **4\. RENDERING & FORM (`RENDERING` & `FORM`):** Contains the static **HI-FI INK** Style Engine tokens combined with template-specific comic panel, perspective, graphic texture, and framing specifications.  
* **5\. NEGATIVE PROMPT (`NEGATIVE PROMPT`):** Excludes photorealism, photography, film grain, bokeh, depth of field, 3D/octane renders, outlines/line art, flat/cel shading, and anatomical deformities.

# **III. Modular Prompt Structure & Static Style Engine (`HI-FI INK`)**

Build your prompts using this exact base structure:

```text
[CONTENT PROMPT]
SUBJECT: [Insert main subject]
NARRATIVE: [Insert action or story elements]

[GUIDANCE PROMPT]
SETTING STYLE: [Insert overall style]
CONTEXT: [Insert environmental context]
ATMOSPHERE: [Insert mood and lighting conditions]

[RENDERING PROMPT]
RENDERING: High-definition digital ink, lineless graphic novel aesthetic, hyper-detailed digital painting, volumetric form, deep color blocking, stark chiaroscuro, pure black merged shadows, internal stipple shading, halftone shadow transitions, mixed media digital art, dramatic low key lighting, visible light beams, volumetric fog, intense rim lighting, colored kicker light, realistic anatomy, heavy fabric physics, tailored clothing, cinematic composition, rule of thirds, striking contrast, vivid ink colors, painted shadow shapes, sharp planar forms.
FORM: [Template-Specific Form Tokens — omit or leave blank for MASTER]
NEGATIVE PROMPT: photorealism, photography, raw photo, film grain, bokeh, depth of field, 3d render, octane render, outlines, black lines, borders, contour lines, line art, line weight, fuzzy, blurry, messy, watermark, text, anime, traditional cel shaded, flat shading, distorted hands, plastic skin, waxy texture, airbrushed, doll-like, capes, banners, extra fabric, excess cables.
```

# **IV. Canonical Template Variations (`FORM` Modifiers)**

Append the appropriate **FORM** tokens to your `[RENDERING PROMPT]` section depending on the shot type you need:

| Shot Form Template | Primary Game Asset Use Cases | Canonical FORM Token Payload |
| :---- | :---- | :---- |
| **1\. MASTER** *(Default)* | Characters in environment, squad scenes, full gear loadouts in action, narrative keyframes | *(No specific form modifiers needed; rely on the base rendering tokens.)* |
| **2\. CLOSE-UP** | Portraits, micro-textures, complex facial expressions, cyberware/bioware detail, handheld weapons, tools, relics, advanced material shaders | *Extreme close-up comic panel, stark facial shadows, intense chiaroscuro, pure black recessed areas, detailed iris color blocking, sharp planar facial structure, heavy fabric folds, graphic texture rendering, deep ink washes, striking eye catchlight, dramatic graphic rim light.* |
| **3\. CHARACTER CONCEPT SHEET** | Asset creation, production pipelines, Playable Species turnarounds, Archetype & Persona reference sheets, full-suit armor turnarounds | *Graphic novel character turnaround sheet showing five distinct views: (full body front view:1.5), (full body back view:1.5), (full body right side view:1.5), (full body left side view:1.5), and a detailed (face close-up profile:1.8). The five images should be presented as a clean, highly detailed array on a single sheet, with a minimal flat or graphic gradient background for clarity.* |
| **4\. ARCHITECTURAL ESTABLISHING SHOT** | Vast environments, cityscapes, bases, starports, arcologies, citadels, orbital stations, planetary skylines, scale-heavy world-building | *Dynamic wide establishing panel, extreme 3-point perspective, atmospheric color blocking, deep shadow recesses, graphic silhouette framing, stark architectural geometry, monumental scale, intricate graphic facade details, painted texture mapping, hyper-detailed environment illustration.* |
| **5\. VEHICLE / MECH DESIGN** | Hard-surface models, industrial designs, mechanical assets, ground vehicles, APCs, walkers, bipedal mecha, shuttles, capital starships, heavy ordnance | *Dynamic action panel or static concept angle (select one), extreme foreshortening, stylized speed/motion effects (if moving), hard-edged metallic reflections, high-contrast surface rendering, graphic grime and oil stains, heavy solid black shadows in mechanical recesses, functional design realism, striking comic book angle.* |
| **6\. INTERIOR SPACE** | Small rooms, ship bridges, engineering bays, laboratories, clinics, sanctums, environmental clutter, localized environmental storytelling, UDU room modules | *Dramatic interior panel setting, stark light shafts, graphic dust motes, heavy cast shadows sweeping across room, complex planar occlusion, ambient color blocking, narrative clutter rendered in high contrast, deep ink recesses in corners, claustrophobic or expansive framing (select one).* |

# **V. Negative Prompt Guardrails & Runtime Assembly Protocol**

## **1\. Static Negative Prompt Guardrails (`NEGATIVE PROMPT`)**

Append this exact guardrail string to every **HI-FI INK** synthesis prompt (optionally appending 2–4 faction-specific material exclusions when contrasting styles, such as `visible bolts, scavenged rust, exposed cables, welding seams` on *Radiant Impyrium* **Psycholith**):

`photorealism, photography, raw photo, film grain, bokeh, depth of field, 3d render, octane render, outlines, black lines, borders, contour lines, line art, line weight, fuzzy, blurry, messy, watermark, text, anime, traditional cel shaded, flat shading, distorted hands, plastic skin, waxy texture, airbrushed, doll-like, capes, banners, extra fabric, excess cables.`

## **2\. Deterministic 4-Step Runtime Assembly Protocol (For BASTION & Architects)**

Whenever an Operator or Architect requests an image prompt for any game asset:

1. **Read Layer 1 (Asset Basic Description):** Pull the item, weapon, armor, vehicle, structure, or character's basic physical description from its catalog entry to populate **`SUBJECT`** and **`NARRATIVE`**.  
2. **Apply Layer 2 (Design Style Descriptors):** Layer on the chosen Faction or Species/Paradigm style descriptors (*Syndicate*, *Dracon Dynasty*, *Entari Combine*, *Coalition*, *Biotech*, *Mekan*, *Auluran*, *Aeld*, *Impyrium Dominion*, *Radiant Impyrium*, *Ascendancy*, *Outworlds*, or *Indigenous Thorn*) to populate **`SETTING STYLE`**, **`CONTEXT`**, and **`ATMOSPHERE`** (adapting the item's surface finish—such as Syndicate matte carbon and cyan telemetry vs. Dynasty lacquered vermilion scale-plate vs. Radiant boltless white Psycholith—using lowercase `void black` and zero photographic camera/lens buzzwords).  
3. **Select Shot `FORM`:** Choose one of the six canonical `FORM` templates in Section IV (`MASTER`, `CLOSE-UP`, `CHARACTER CONCEPT SHEET`, `ARCHITECTURAL ESTABLISHING SHOT`, `VEHICLE / MECH DESIGN`, or `INTERIOR SPACE`). Omit `FORM:` for `MASTER`, and resolve `(select one)` bracketed clauses in `VEHICLE / MECH DESIGN` and `INTERIOR SPACE` to match the subject.  
4. **Emit Unified 5-Block Prompt:** Combine `[CONTENT PROMPT]`, `[GUIDANCE PROMPT]`, and `[RENDERING PROMPT]` (`RENDERING` \+ optional `FORM` \+ `NEGATIVE PROMPT`) into a single copy-pasteable prompt under `4,000` characters.

