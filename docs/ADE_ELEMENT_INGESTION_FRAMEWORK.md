# TANGENT SF RP — ADE Complete Element Ingestion Framework

> Canonical specification for formatting, authoring, and ingesting all **17 ADE Element Types** into Story Foundry (`ElementForge`), Module Mission Control, Story Outliner Tree, Dynamic Lorebook, and Portable AIME Asset Bundles.

## 1. ADE Ingestion Entry Points & Supported File Formats

ADE accepts element files across three primary entry points in the Story Foundry workspace:

1. **Element Forge (`Import Assets` or Drag-and-Drop):** Accepts `.md`, `.markdown`, `.json`, `.aime` multi-asset bundles, and typed portable AIME files (`.persona`, `.species`, `.faction`, `.property`, `.tech`, `.metaphysics`, `.scene`, `.setting`, `.world`, `.philosophy`, `.storyarc`, `.adventure`, `.encounter`, `.clue`, `.handout`, `.map`, `.custom`, `.universe`, `.item`).
2. **Module Mission Control (`Import`):** Batch-ingests `.md` / `.markdown` element dossiers alongside `.json` full module packages.
3. **Story Outliner Tree (Drag-and-Drop):** Drops `.md` or `.aime` files directly onto the active scenario hierarchy.

**Security & Sanitization Policy:** All externally ingested files are automatically sanitized into campaign-local `standalone` drafts (`dbmSyncStatus: "standalone"`). External files never overwrite global OmniCortex DBM or Persona Folio records upon import.

## 2. Universal Markdown Formatting Specification

### 2.1 YAML Frontmatter (Recommended Metadata Envelope)

Place a standard YAML frontmatter block at line 1 of the Markdown file:

| Frontmatter Key | Type / Format | Purpose |
| :--- | :--- | :--- |
| `id` | String (alphanumeric / `_` / `-`) | Unique draft identifier; auto-generated if omitted. |
| `name` / `title` | String | Primary element title displayed in catalogs and WikiLinks. |
| `type` | Exact canonical type name | Must match one of the 17 canonical `ELEMENT_TYPES` (or a supported alias). |
| `dbmSyncStatus` | `"standalone"` | Always `"standalone"` for externally authored ingestion files. |
| `propertySubcategory` | `weaponry \| armoring \| augmentations \| gear \| mecha \| architecture \| technology \| other` | Required when `type: "Property"`. Routes DBM category & UI filters. |
| `metaphysicsSubcategory` | `invocations \| disciplines \| special_abilities` | Required when `type: "Metaphysics"`. |
| `personaSubcategory` | `folio \| mcm \| story` | Optional track when `type: "Persona"` (defaults to `"story"`). |
| `imageUrl` | HTTPS URL or relative asset path | Optional portrait, token, or schematic thumbnail. |
| `tags` | JSON string array `["Tag1", "Tag2"]` | Categorization tags for filtering and search. |
| `guidanceJson` | Escaped JSON string (`"{...}"`) | AIME Layer 1 Directorial Guidance Gems (`genre`, `tone`, `pacing`, `pov`, `literaryDevices`, `structure`). |
| `assetHubJson` | Escaped JSON string (`"[{...}]"`) | AIME Layer 3 linked elements (`assetId`, `assetType`, `assetTitle`, `importance`, `annotation`). |
| `customFieldsJson` | Escaped JSON string (`"[{...}]"`) | Extra user-defined key-value pairs (`id`, `label`, `value`). |

### 2.2 Title Header, Section Headers & Bullet Key-Values

1. **Top Header:** Use `# **<Type> Development Fields**` (for example, `# **Persona Development Fields**`). Even without YAML frontmatter, the parser uses this header to identify the element type.
2. **Element Subtitle:** Put `## <Element Name>` immediately below the top header.
3. **Summary Line (Optional):** Place an italicized one-line pitch `*Summary text*` beneath `## <Element Name>`.
4. **Section Headers:** Group fields under `### **<Tab Name>**` matching the schema tabs below.
5. **Field Bullets:** Every field MUST use exact Markdown bullet syntax: `* **Exact Field Label:** Value`.
6. **Multi-line Field Values:** Continuation lines directly following `* **Exact Field Label:**` are preserved until the next blank line, `#` heading, `---` divider, or `* **Next Label:**` bullet. Never place `#` headings or `* **...:**` inside a field value.
7. **Empty Fields:** Leave the value blank after the colon (`* **Weight (kg):** `). Do NOT insert placeholder instructions such as `(e.g., ...)` into final data.
8. **Narrative Prose Footer:** Add `### **Narrative Prose & Lore**` at the bottom of the file for freeform lore, backstory, or scene prose (`element.content`).

### 2.3 Canonical Value Rules (Rules, Math & Epistemic Firewall)

- **Plain-Text Math Only:** Never use LaTeX math delimiters (single or double dollar-sign math blocks). Write formulas and ranges in plain ASCII (e.g., `2d10`, `CR 15`, `TL-3`, `ML-1`, `30 HP / 30 VP`).
- **2d10 Challenge Rating (CR):** Baseline standard difficulty is `15`. Express `hazardCr`, `analysisCr`, `design_dc`, `vttInteractionDC`, and `craft_dc` as integers.
- **Tech Level (TL) & Meta Level (ML):** Integers from `0` to `5` (`3` = galactic standard TL; `0` = mundane ML).
- **Economatrix Golden Rule (`Property`):** `Purchase CR = Crafting CR = Cost CR` (`craft_dc` integer `0-80` synchronized to integer Credit `cost`).
- **Physiology Baseline (`Persona` & `Species`):** Organic beings use `30` Physical Health (`health`) + `30` Mental Vitality (`vitality`). Synthetic constructs use `60+` Structure Points (`health`/`structurePoints`) and `0` Vitality.
- **Epistemic Firewall (`gmNotes`):** Any field keyed `gmNotes` (`Architect Confidential Notes`) is stripped from Operator/Player views, Spectator streams, and Operator package exports.
- **JSON Fields:** Fields marked `JSON Array` or `JSON Object` must contain valid single-line JSON (`[...]` or `{...}`).

### 2.4 AIME Layer 1 Guidance Gems & Layer 3 Asset Hub Formats

When populating `guidanceJson` (Markdown frontmatter) or `guidance` (Portable AIME JSON), use the canonical AIME Layer 1 keys and values:

- **Genre:** Action, Adventure, Comedy, Drama, Fantasy, Sci-Fi, Horror, Mystery, Romance, Thriller
- **Tone:** Serious, Humorous, Formal, Informal, Optimistic, Pessimistic, Joyful, Sad, Hopeful, Cynical
- **Pacing:** Fast-paced, Slow-burn, Steady, Urgent, Relaxed, Meditative
- **Point of View:** First Person, Third Person Limited, Third Person Omniscient, Second Person
- **Literary Devices:** Metaphor, Simile, Personification, Alliteration, Symbolism, Irony, Foreshadowing
- **Structure:** Linear, Non-linear, Episodic, In Medias Res, Frame Story
- **Mood (Extended):** Gritty & Bleak, Tense & Suspenseful, Atmospheric & Immersive, Eerie & Uncanny, Epic & Heroic, Melancholy & Somber, High-Octane & Kinetic, Surreal & Dreamlike, Paranoiac & Claustrophobic, Wonder & Exploration, Cyber-Noir
- **Theme (Extended):** Redemption, Betrayal, Survival & Resilience, Transhumanism & Machine Soul, Power & Corruption, Identity & Memory, Freedom vs Control, Found Family, Cosmic Entropy, Discovery & Wonder, Duty vs Conscience
- **Conflict (Extended):** Man vs Machine, Faction Warfare, Metaphysical / Psychic Rift, Environmental Hostility, Internal Moral Crisis, Covert Espionage & Infiltration, Resource Scarcity, Ancient Precursor Awakening, Cybernetic Alienation
- **Setting Style (Extended):** Neon Megacity Sprawl, Deep Space Void Station, Derelict Starship Bulkheads, Alien Planetary Frontier, Subterranean Bio-Lab, High-Orbit Orbital Citadel, Wasteland Barrens, Arcane Relic Vault, Virtual Matrix Grid

When populating `assetHubJson` / `assetHub` (Layer 3), each entry is an object:
`{"assetId": "elem_...", "assetType": "Faction", "assetTitle": "Name", "importance": "high | typical | low | non_informative", "annotation": "Directorial note explaining why this link matters"}`

### 2.5 Shared Fields Present on All 17 Element Types

Every canonical element schema ends with these 11 shared fields across two tabs (`Lorebook & Triggers` and `Guidance & Directives`):

| Tab | Exact Markdown Label | Canonical Key | Format & Allowed Values | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| Lorebook & Triggers | `Primary Trigger Keys` | `primaryTriggers` | Comma-separated plain-text trigger phrases (Pass-1 exact/substring scan) | Keywords that automatically inject this element into AIME / Bastion context during live play. |
| Lorebook & Triggers | `Trigger Regex Pattern` | `triggerRegex` | JavaScript RegExp literal string `/pattern/flags` (or raw regex pattern) | Advanced pattern matcher for callsigns, serial codes, or morphological variants. |
| Lorebook & Triggers | `Secondary Associative Triggers` | `secondaryTriggers` | Comma-separated associative keywords (Pass-2 recursive lorebook scan) | Secondary terms evaluated on recursive passes or combined with selective boolean logic. |
| Lorebook & Triggers | `Selective Trigger Logic` | `triggerLogic` | Exact enum: OR \| AND_ANY \| AND_ALL \| NOT_ANY \| NOT_ALL | Boolean combinator governing how Primary and Secondary triggers activate injection. |
| Lorebook & Triggers | `Speaker Context Filter` | `speakerFilter` | Exact enum: any \| user_only \| npc_only | Restricts lorebook triggering to specific speakers in the transcript. |
| Lorebook & Triggers | `Lore Injection Priority (1-100)` | `loreScanPriority` | Integer 1 to 100 (default 50; higher injects earlier under token limits) | Determines insertion priority when multiple lorebook entries match simultaneously. |
| Lorebook & Triggers | `Max Element Token Budget` | `loreBudgetTokens` | Positive integer token cap (default 250) | Hard token budget ceiling allocated to this element during prompt synthesis. |
| Lorebook & Triggers | `Story Flag Suppression (e.g. alarm_triggered == true)` | `loreSuppressCondition` | Boolean flag expression (e.g. `flag_key == true` or `alert_level >= 3`) | Suppresses lorebook injection when the specified campaign Story Flag evaluates true. |
| Lorebook & Triggers | `Story Flag Requirement (e.g. reputation >= 10)` | `loreRequireCondition` | Boolean flag expression (e.g. `flag_key == true` or `reputation >= 10`) | Requires this campaign Story Flag condition to be satisfied before injection occurs. |
| Guidance & Directives | `Guidance Keywords & Positive Directives` | `keywords` | Comma-separated positive directive tags (Layer 1 Guidance) | Steers AIME prose and Artist Hub imagery toward desired motifs and atmosphere. |
| Guidance & Directives | `Negative Keywords & Railguards` | `negative_keywords` | Comma-separated exclusion tags (Layer 1 Railguards) | Forbids off-tone tropes, styles, or concepts during AI generation. |

## 3. Portable AIME JSON & `.aime` Bundle Schema

ADE also ingests single-element Portable AIME JSON files (.world, .persona, .setting, .species, .property, .tech, .philosophy, .metaphysics, .scene, .faction, .storyarc, .adventure, .encounter, .clue, .handout, .map, .item, .universe, .custom) and multi-element `.aime` bundles.

```json
{
  "$schema": "https://tangent-rpg.com/schemas/aime-asset-v1.json",
  "aimeVersion": "1.0",
  "assetType": "Persona",
  "id": "elem_persona_001",
  "title": "Commander Lyra Vance",
  "fileExtension": ".persona",
  "guidance": {
    "genre": "Sci-Fi",
    "tone": "Serious",
    "pacing": "Steady",
    "pov": "Third Person Limited",
    "literaryDevices": [
      "Foreshadowing"
    ],
    "structure": "Linear"
  },
  "traits": {
    "name": "Commander Lyra Vance",
    "archetype": "The Disillusioned Surgeon",
    "oneLinePitch": "Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9."
  },
  "customFields": [
    {
      "id": "cf_1",
      "label": "Clearance",
      "value": "Dock 9"
    }
  ],
  "assetHub": [
    {
      "assetId": "elem_faction_001",
      "assetType": "Faction",
      "assetTitle": "Kestrel Salvage Syndicate",
      "importance": "high",
      "annotation": "Supplies clinic power."
    }
  ],
  "rpgExtensions": {
    "mcmTier": "4",
    "tacticalRole": "Medic",
    "dbmRef": null,
    "dbmSyncStatus": "standalone",
    "mapId": null
  },
  "content": "Extended narrative prose goes here.",
  "tags": [
    "Operative",
    "Medic"
  ]
}
```

## 4. 17-Type Quick-Reference Selection Matrix

| # | Canonical Type | Family | Subcategories | File Ext | OmniCortex Collections | Primary Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Persona** | Entities & Beings | `folio`, `mcm`, `story` | `.persona` | `modular_characters` | Represents a named character, NPC, operative, companion, or adversary. Powers narrative dialogue, Persona Folio / Modular Character Matrix (MCM) statblocks, and autonomous VTT stage routines. |
| 2 | **Species** | Entities & Beings | None | `.species` | `species` | Defines a playable or non-player sentient lineage, xenobiological clade, or synthetic construct classification. Establishes baseline physiology (Organic 30/30 vs. Synthetic 60 SP), innate traits, and galactic niche. |
| 3 | **Faction** | Entities & Beings | None | `.faction` | `factions` | Models an organized power bloc—megacorporation, syndicate, sovereign navy, guild, or cult—including public vs. hidden agendas, military doctrine, diplomatic posture, and visual design language. |
| 4 | **Property** | Property, Ordnance & Tech | `weaponry`, `armoring`, `augmentations`, `gear`, `mecha`, `architecture`, `technology`, `other` | `.property` | `weaponry`, `armoring`, `augmentations`, `gear`, `mecha`, `architecture`, `technology`, `other` | Unified container for tangible assets, gear, and technological paradigms across 8 subcategories: weaponry, armoring, augmentations, gear, mecha, architecture, technology, and other. Anchors EUFT Economatrix CR-to-Credit valuation and VTT stage interactivity. |
| 5 | **Metaphysics** | Macro-Lore & Doctrines | `invocations`, `disciplines`, `special_abilities` | `.metaphysics` | `invocations`, `disciplines`, `special_abilities` | Codifies supernatural, psionic, dimensional, or anomalous phenomena across 3 subcategories: invocations, disciplines, and special_abilities. Supplies 2d10 Meta Skill parameters, Design CR, Action Tier costs, and Strain backlash. |
| 6 | **Scene** | Locations & Tactical Stages | None | `.scene` | `scene` | Constructs an actionable narrative or tactical scene with a formal slugline, dramatic polarity shift (Beginning -> Ending state), sensory details, sequential beats, Architect read-aloud text, and optional VTT map pairing. |
| 7 | **Setting** | Locations & Tactical Stages | None | `.setting` | `setting` | Architects a persistent geographic, orbital, or architectural location (station, district, megacity, facility, or region) including demographics, active conflicts, sensory atmosphere, landmarks, and paired VTT map hooks. |
| 8 | **World** | Macro-Lore & Doctrines | None | `.world` | `planetary_design`, `world` | Establishes a complete planetary or star-system bible—star system astronomy, continents/biomes, historical cataclysms, baseline Tech/Meta Levels, pantheons, and overarching themes. |
| 9 | **Philosophy** | Macro-Lore & Worldviews | None | `.philosophy` | `philosophy` | Codifies a secular civic creed, Resonance methodology, philosophical worldview, or interstellar faith—central guiding question, core tenets, practices, symbols, epistemology, and societal influence. |
| 10 | **Story Arc** | Macro-Lore & Doctrines | None | `.element` | Campaign-local | Outlines a multi-session campaign arc or narrative spine with an overarching goal, key antagonist, linked faction, resolution state, tracked Story Flag key, and countdown clock. |
| 11 | **Adventure** | Macro-Lore & Doctrines | None | `.element` | Campaign-local | Defines a self-contained mission or adventure module brief—inciting hook, primary objective, stakes, branching resolution, mission timer clock, and baseline Encounter CR. |
| 12 | **Encounter** | Locations & Tactical Stages | None | `.element` | Campaign-local | Specifies a tactical combat, social, puzzle, or chase encounter with trigger setup, 2d10 mechanics, Challenge Rating, countdown/reinforcement clock, and resolution rewards. |
| 13 | **Clue** | Investigative & Custom Props | None | `.element` | Campaign-local | Models an investigative lead or forensic revelation gated by a 2d10 skill check (Analysis Skill + Analysis CR) and High-Degree (+4/+5 margin) bonus intel, while protecting red herrings in Architect Notes. |
| 14 | **Handout** | Investigative & Custom Props | None | `.element` | Campaign-local | Packages an in-universe player-facing prop—intercepted transmission, corporate memo, star chart, or encrypted cipher—with verbatim document text, optional decryption CR, and Architect authenticity notes. |
| 15 | **Map** | Locations & Tactical Stages | None | `.map` | Campaign-local | Captures tactical sector layout specifications—grid dimensions, pixel/meter scale, terrain biomes, elevation, dynamic lighting profile, atmospheric weather preset, and linked VTT map asset ID. |
| 16 | **Custom** | Investigative & Custom Props | None | `.custom` | Campaign-local | Extensible user-defined codex entry for custom rules, anomalies, historical logs, or bespoke structured JSON properties that do not fit the other 16 specialized schemas. |
| 17 | **Universe** | Macro-Lore & Doctrines | None | `.universe` | `universe` | Defines the highest-level cosmological container—ontological premise, universal laws of physics and metaphysics, cosmic epochs, elder entities, FTL/inter-planar transit rules, and the central thematic question. |

## 5. Complete Per-Element-Type Frameworks (All 17 Canonical Types)

### 5.1 Persona

- **Family:** Entities & Beings
- **File Extension:** `.persona`
- **OmniCortex Collections:** `modular_characters`
- **Accepted Type Aliases:** `Persona Maker`, `Modular Character`, `Modular Characters`, `Character`, `NPC`
- **Subcategories (`personaSubcategory`):** `folio` (Persona Folio), `mcm` (Modular Matrix (MCM)), `story` (Story Personas)
- **ADE Integrations:** Element Forge (Persona Maker), Persona Folio & Public Roster, Modular Character Matrix (MCM), VTT Stage Tokens & Autonomous AI Scripts, Dynamic Lorebook Scanner, Story Weaver WikiLinks

**Purpose:** Represents a named character, NPC, operative, companion, or adversary. Powers narrative dialogue, Persona Folio / Modular Character Matrix (MCM) statblocks, and autonomous VTT stage routines.

- **When to Use:** Use for any distinct individual (ally, fixer, patron, villain, boss, or recruitable NPC) with personal motivations, appearance, or combat stats.
- **When NOT to Use:** Do not use for an entire biological lineage (use Species) or an organization/group (use Faction).

#### Persona — Type-Specific Fields (38 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Name` | `name` | `char-name`, `fullName`, `title` | Single-line string (proper name or operational designation) | Canonical display name and primary identifier across catalogs and WikiLinks. Example: `Commander Lyra Vance` |
| Core Traits | `Archetype` | `archetype` | `char-concept`, `characterArchetype` | Short title/archetype phrase | Defines dramatic or sociological archetype for rapid AIME roleplay framing. Example: `The Disillusioned Surgeon` |
| Core Traits | `One-Line Pitch` | `oneLinePitch` | `summary`, `pitch` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Physical Description` | `physicalDescription` | `appearance`, `char-style` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Details on appearance, cybernetics, clothing, posture, distinguishing marks Example: `Tall, silver-streaked hair tied back, articulated titanium left forearm, scarred brow.` |
| Core Traits | `Personality & Mannerisms` | `personalityMannerisms` | `mannerisms`, `personalityType` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Their inner world, values, demeanor, speech cadence, and unique habits Example: `Measured clinical cadence, taps a diagnostic stylus when evaluating threats.` |
| Core Traits | `Background & History` | `backgroundHistory` | `backstory`, `definingTrauma` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Significant life events and defining trauma that shaped them Example: `Expelled from the Helios Medical Directorate after refusing to falsify triage telemetry.` |
| Core Traits | `Goals & Motivations` | `goalsMotivations` | `char-motive`, `goals`, `primaryConflict` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Internal desires (Need) vs external objectives (Want) Example: `Want: Secure black-market biogel supplies. Need: Forgive herself for the Dock 4 collapse.` |
| Core Traits | `Strengths & Flaws` | `strengthsFlaws` | `positiveTraits`, `negativeTraits` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Virtues, talents, psychological vulnerabilities, and moral failings Example: `Strengths: Master trauma surgeon, calm under fire. Flaws: Cynical, slow to trust authorities.` |
| Core Traits | `Role in Story` | `roleInStory` | `role` | Single-line plain text | Protagonist, Quest Giver, Antagonist, Fixer, Tethered Ally Example: `Fixer / Reluctant Ally` |
| Core Traits | `Relationships` | `relationships` | `keyRelationships` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Web of connections with allies, rivals, family, and factions Example: `Owes docking protection to Kestrel Salvage Syndicate; estranged from Helios Directorate.` |
| Modular Assembly (MCM) | `Threat Tier (0-20)` | `mcmTier` | — | Integer 0 to 20 (Threat Tier) | Scales MCM combat threat tier and skill/combat rating baselines. Example: `4` |
| Modular Assembly (MCM) | `Designation` | `mcmDesignation` | — | Recommended enum: Adversary \| Ally \| Companion \| Neutral | Determines default VTT token allegiance and faction hostility. Example: `Neutral` |
| Modular Assembly (MCM) | `Chassis Array` | `mcmChassis` | — | Recommended enum: Combatant \| Specialist \| Socialite \| Balanced | Selects MCM attribute allocation chassis. Example: `Specialist` |
| Modular Assembly (MCM) | `Tactical Role` | `mcmRole` | — | Tactical role label (e.g. Bruiser, Commando, Sniper, Guardian, Slicer, Medic, Boss) | Guides autonomous VTT combat behavior profile. Example: `Medic` |
| Relations & Scripting | `Key Relationships & Dynamics` | `keyRelationships` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Allies, rivals, patrons, and bonds Example: `Allied with Dock 9 dockworkers; marked by Helios Internal Affairs.` |
| Relations & Scripting | `Default Stance` | `relationsStance` | — | Recommended enum: Hostile \| Suspicious \| Neutral \| Friendly \| Guarding | Default tactical/social stance toward the active party. Example: `Suspicious` |
| Relations & Scripting | `Protected VIP / Ally (Element ID or Name)` | `vipTarget` | — | Element ID or exact Name of protected ally | Target token ID/name for Guardian-profile AI tethering. Example: `Dr. Aris Thorne` |
| Relations & Scripting | `Marked Rival / Priority Target` | `rivalTarget` | — | Element ID or exact Name of rival or hostile faction | Priority target or narrative nemesis reference. Example: `Kestrel Enforcers` |
| Relations & Scripting | `Autonomous VTT Script (JSON)` | `vttScript` | — | Valid JSON Object string (`{"type":"patrol",...}`) | Serialized autonomous VTT routine (patrol/sentry/ambush/dialogue_bark, visionRangePx, waypoints). Example: `{"type":"sentry","behaviorProfile":"tactical","visionRangePx":250,"detectionDc":14}` |
| Mechanics: Vitals | `Starting CP` | `starting-cp` | — | Integer Character Points (baseline 150) | Canonical Tangent CP build budget. Example: `150` |
| Mechanics: Vitals | `Tech Level` | `tech-level` | — | Integer 0 to 5 (TL 0-5; galactic baseline 3) | Determines character/entity baseline Technology Level. Example: `3` |
| Mechanics: Vitals | `Meta / Magic Level` | `magic-level` | `meta-level` | Integer 0 to 5 (ML 0-5; 0 = mundane, 1-5 = awakened) | Determines character baseline Meta/Psionics Level. Example: `1` |
| Mechanics: Vitals | `Health (Physical Wounds)` | `health` | — | Positive integer (Organic baseline 30 HP; Synthetic uses 60+ SP) | Physical Health / Structure pool on VTT tokens and Folio. Example: `30` |
| Mechanics: Vitals | `Vitality (Endurance / Guard)` | `vitality` | — | Non-negative integer (Organic baseline 30 VP; Synthetic 0) | Mental/Strain Vitality pool (0 for Synthetic constructs). Example: `30` |
| Mechanics: Vitals | `Structure (Synthetic SP)` | `structure` | — | Single-line plain text | 60 Example: `Sample Structure (Synthetic SP)` |
| Mechanics: Vitals | `Essence Pool` | `essence` | `max_essence` | Single-line plain text | 0 Example: `Sample Essence Pool` |
| Mechanics: Vitals | `Karma` | `karma` | — | Integer (baseline 3) | Canonical Karma resource pool. Example: `3` |
| Mechanics: Vitals | `Plot Points` | `plot-points` | — | Non-negative integer (baseline 0) | Narrative Plot Points pool. Example: `0` |
| Mechanics: JSON | `Features (JSON)` | `features` | — | Valid JSON Array (`[...]`) of feature objects or strings | Character positive features/perks imported into MCM/Folio. Example: `[{"name":"Field Trauma Specialist","cp":10}]` |
| Mechanics: JSON | `Disadvantages (JSON)` | `disadvantages` | — | Valid JSON Array (`[...]`) of disadvantage objects or strings | Character flaws/disadvantages imported into MCM/Folio. Example: `[{"name":"Syndicate Debt","cp":-5}]` |
| Mechanics: JSON | `Augmentations (JSON)` | `augmentations` | — | Valid JSON Array (`[...]`) of cybernetic/bioware augmentation entries | Installed cyberware/bioware synced to Persona Folio & MCM. Example: `[{"name":"Optical Diagnostics Suite","nodes":2}]` |
| Mechanics: JSON | `Awakened (JSON)` | `awakened` | — | Valid JSON Array (`[...]`) of awakened discipline entries | Awakened metaphysical affinities and ratings. Example: `[]` |
| Mechanics: JSON | `Invocations (JSON)` | `invocations` | — | Valid JSON Array (`[...]`) of invocation objects | Known metaphysical invocations for quick combat execution. Example: `[]` |
| Mechanics: JSON | `Special Abilities (JSON)` | `special_abilities` | — | Valid JSON Array (`[...]`) of special ability objects | Unique NPC/operative special abilities. Example: `[{"name":"Emergency Stabilizer","mechanic":"Heal 2d6 HP as Trained Action"}]` |
| Mechanics: JSON | `Attacks (JSON)` | `attacks` | — | Valid JSON Array (`[...]`) of weapon/strike attack profiles | Precomputed attack actions for VTT Stage combat. Example: `[{"name":"Laser Scalpel","damage":"2d6 Energy","ap":2}]` |
| Mechanics: JSON | `Armor (JSON)` | `armor` | — | Valid JSON Array (`[...]`) of equipped armor entries | Equipped armor DR and coverage definitions. Example: `[{"name":"Ballistic Lab Coat","dr":4,"location":"Torso"}]` |
| Mechanics: JSON | `Gear (JSON)` | `gear` | — | Valid JSON Array (`[...]`) of carried gear items | Non-weapon inventory payload for Folio/VTT. Example: `[{"name":"Med-Kit TL3","qty":2}]` |
| Mechanics: JSON | `Weapons (JSON)` | `weapons` | — | Valid JSON Array (`[...]`) of equipped weapon objects | Carried weaponry synced to Folio/VTT. Example: `[{"name":"Arc Pistol","damage":"2d6+1 Energy","range":"25m"}]` |

#### Persona — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_persona_001"
name: "Commander Lyra Vance"
type: "Persona"
dbmSyncStatus: "standalone"
personaSubcategory: "folio"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Operative", "Medic", "Dock 9"]
---

# **Persona Development Fields**

## Commander Lyra Vance

*Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.*

### **Core Traits**

* **Name:** Commander Lyra Vance
* **Archetype:** The Disillusioned Surgeon
* **One-Line Pitch:** Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.
* **Physical Description:** Tall, silver-streaked hair tied back, articulated titanium left forearm, scarred brow.
* **Personality & Mannerisms:** Measured clinical cadence, taps a diagnostic stylus when evaluating threats.
* **Background & History:** Expelled from the Helios Medical Directorate after refusing to falsify triage telemetry.
* **Goals & Motivations:** Want: Secure black-market biogel supplies. Need: Forgive herself for the Dock 4 collapse.
* **Strengths & Flaws:** Strengths: Master trauma surgeon, calm under fire. Flaws: Cynical, slow to trust authorities.
* **Role in Story:** Fixer / Reluctant Ally
* **Relationships:** Owes docking protection to Kestrel Salvage Syndicate; estranged from Helios Directorate.

### **Modular Assembly (MCM)**

* **Threat Tier (0-20):** 4
* **Designation:** Neutral
* **Chassis Array:** Specialist
* **Tactical Role:** Medic

### **Relations & Scripting**

* **Key Relationships & Dynamics:** Allied with Dock 9 dockworkers; marked by Helios Internal Affairs.
* **Default Stance:** Suspicious
* **Protected VIP / Ally (Element ID or Name):** Dr. Aris Thorne
* **Marked Rival / Priority Target:** Inspector Maris Vane
* **Autonomous VTT Script (JSON):** {"type":"sentry","behaviorProfile":"tactical","visionRangePx":240,"detectionDc":14}

### **Mechanics: Vitals**

* **Starting CP:** 150
* **Tech Level:** 3
* **Meta / Magic Level:** 1
* **Health (Physical Wounds):** 30
* **Vitality (Endurance / Guard):** 30
* **Structure (Synthetic SP):** Sample Structure (Synthetic SP)
* **Essence Pool:** Sample Essence Pool
* **Karma:** 3
* **Plot Points:** 1

### **Mechanics: JSON**

* **Features (JSON):** [{"name":"Trauma Triage","cp":10}]
* **Disadvantages (JSON):** [{"name":"Blacklisted Credentials","cp":-5}]
* **Augmentations (JSON):** [{"name":"Precision Micro-Manipulator Arm","nodes":2}]
* **Awakened (JSON):** []
* **Invocations (JSON):** []
* **Special Abilities (JSON):** [{"name":"Field Patch","mechanic":"Restore 2d6 HP with Med-Kit"}]
* **Attacks (JSON):** [{"name":"Arc Scalpel","damage":"2d6 Energy","ap":2}]
* **Armor (JSON):** [{"name":"Reinforced Lab Coat","dr":4,"location":"Torso"}]
* **Gear (JSON):** [{"name":"Diagnostic Med-Pack","qty":1}]
* **Weapons (JSON):** [{"name":"Sub-Compact Stunner","damage":"2d6 Non-Lethal","range":"15m"}]

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.2 Species

- **Family:** Entities & Beings
- **File Extension:** `.species`
- **OmniCortex Collections:** `species`
- **Accepted Type Aliases:** `Species Creator`
- **ADE Integrations:** Element Forge (Species Creator), OmniCortex DBM (species), Persona Maker Lineage Linking, Dynamic Lorebook Scanner, Artist Hub Visual Synthesis

**Purpose:** Defines a playable or non-player sentient lineage, xenobiological clade, or synthetic construct classification. Establishes baseline physiology (Organic 30/30 vs. Synthetic 60 SP), innate traits, and galactic niche.

- **When to Use:** Use when defining a biological or artificial species, subspecies, or lineage shared across multiple characters or worlds.
- **When NOT to Use:** Do not use for a single named character (use Persona) or a political/corporate organization (use Faction).

#### Species — Type-Specific Fields (18 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Species Name` | `speciesName` | `name`, `title` | Single-line plain text | Formal or common name of the species Example: `Alterian Void-Striders` |
| Core Traits | `Lineage / Parent Species` | `parent_species` | `lineage` | Single-line plain text | e.g. Humans (Variants), Humans (Gen-E), Aeld (Elven Bloodlines), Aulurans (Cat Folk), Kitin (Genomatrix Collective), Synthetics (Artificial Lifeforms) Example: `Humans (Variants)` |
| Core Traits | `Chassis Classification` | `classification` | `speciesType`, `type`, `archetype` | Single-line plain text | Biological or synthetic category (e.g. Humanoid, Synthetic, Beast, Aberration) Example: `Humanoid` |
| Core Traits | `Size Category` | `size` | — | Single-line plain text | Medium, Large, Small, Huge Example: `Medium` |
| Core Traits | `One-Line Pitch / Stigma` | `oneLinePitch` | `summary`, `stigma` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Physiology & Physical Description` | `physicalDescription` | `description`, `physiologyBiology`, `appearance`, `features` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Appearance, anatomy, sensory organs, size scale, life cycle Example: `Elongated limbs, nictitating ocular membranes, matte slate skin with faint thermal veins.` |
| Core Traits | `Inherent Traits, Abilities & Mechanics` | `abilitiesPowers` | `mechanic`, `powers`, `abilities`, `traits` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Special physiological traits, unique skills, natural armor, psionics Example: `Micro-gravity equilibrium (+2 Athletics in Zero-G), low-light thermal vision.` |
| Core Traits | `Culture, Psychology & Diet` | `behaviorDiet` | `cultureSociety`, `dietaryLifecycle`, `diet`, `temperament` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Social structure, temperament, dietary requirements, cultural instincts Example: `Methodical, soft-spoken; high-mineral nutrient paste and distilled electrolytes.` |
| Core Traits | `Homeworld & Habitat Origin` | `habitatOrigin` | `homeworld`, `origin` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Native planetary environment and evolutionary history Example: `Alteria Belt Habitats and long-haul orbital freighters.` |
| Core Traits | `Role in Galactic Setting` | `roleInWorld` | `roleInSetting`, `role`, `societalImpact` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Ecological impact, geopolitical niche, or societal role Example: `Premier deep-space riggers, EVA salvagers, and astrogation specialists.` |
| Cortex Mechanics | `Character Points (CP)` | `cp` | — | Single-line plain text | 0 Example: `15` |
| Cortex Mechanics | `Baseline Tech Level (TL 0-5)` | `tech_level` | — | Integer 0 to 5 (TL 0-5) | Baseline Technology Level (TL 0-5). Example: `3` |
| Cortex Mechanics | `Baseline Meta Level (ML 0-5)` | `meta_level` | — | Integer 0 to 5 (ML 0-5) | Baseline Meta Level (ML 0-5). Example: `1` |
| Cortex Mechanics | `Locomotion Modes` | `movement` | — | Single-line plain text | Ground 30ft, Flight, Zero-G Example: `Ground 30ft, Zero-G 40ft` |
| Cortex Mechanics | `Default Disposition` | `disposition` | — | Single-line plain text | Hostile / Suspicious / Neutral / Friendly / Allied Example: `Neutral` |
| Cortex Mechanics | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |
| Cloud DBM Links | `Species Record (Cloud DB)` | `dbmSpeciesRef` | — | OmniCortex document ID or exact Species display name | Binds this Species element to a canonical OmniCortex `species` record. Example: `species_alterian` |
| Cloud DBM Links | `Species Type (Cloud DB)` | `speciesTypeRef` | — | OmniCortex document ID or exact Species Type display name | Links to a canonical `species_type` classification record. Example: `humanoid_variant` |

#### Species — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_species_001"
name: "Alterian Void-Striders"
type: "Species"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Species", "Zero-G", "Lineage"]
---

# **Species Development Fields**

## Alterian Void-Striders

*Silicon-laced humanoids adapted to zero-gravity stations and high-radiation corridors.*

### **Core Traits**

* **Species Name:** Alterian Void-Striders
* **Lineage / Parent Species:** Humans (Variants)
* **Chassis Classification:** Humanoid
* **Size Category:** Medium
* **One-Line Pitch / Stigma:** Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.
* **Physiology & Physical Description:** Elongated limbs, nictitating ocular membranes, matte slate skin with faint thermal veins.
* **Inherent Traits, Abilities & Mechanics:** Micro-gravity equilibrium (+2 Athletics in Zero-G), low-light thermal vision.
* **Culture, Psychology & Diet:** Methodical, soft-spoken; high-mineral nutrient paste and distilled electrolytes.
* **Homeworld & Habitat Origin:** Alteria Belt Habitats and long-haul orbital freighters.
* **Role in Galactic Setting:** Premier deep-space riggers, EVA salvagers, and astrogation specialists.

### **Cortex Mechanics**

* **Character Points (CP):** 15
* **Baseline Tech Level (TL 0-5):** 4
* **Baseline Meta Level (ML 0-5):** 0
* **Locomotion Modes:** Ground 30ft, Zero-G 40ft
* **Default Disposition:** Neutral
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Cloud DBM Links**

* **Species Record (Cloud DB):** species_alterian_void_strider
* **Species Type (Cloud DB):** humanoid_variant

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Silicon-laced humanoids adapted to zero-gravity stations and high-radiation corridors. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.3 Faction

- **Family:** Entities & Beings
- **File Extension:** `.faction`
- **OmniCortex Collections:** `factions`
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, OmniCortex DBM (factions), CRISP Visual Synthesis (Faction Skins), Visual Story Graph & Campaign Clocks, Dynamic Lorebook Scanner

**Purpose:** Models an organized power bloc—megacorporation, syndicate, sovereign navy, guild, or cult—including public vs. hidden agendas, military doctrine, diplomatic posture, and visual design language.

- **When to Use:** Use for any organized group with leadership, territory, assets, agendas, or faction reputation mechanics.
- **When NOT to Use:** Do not use for an abstract belief system without an organization (use Philosophy) or an individual commander (use Persona).

#### Faction — Type-Specific Fields (22 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Faction Name` | `name` | `title` | Single-line string (proper name or operational designation) | Canonical display name and primary identifier across catalogs and WikiLinks. Example: `Commander Lyra Vance` |
| Core Traits | `Faction Classification` | `faction_type` | `classification` | Single-line plain text | Major Galactic Power, Corporate Syndicate, Sovereign Clan Example: `Corporate Syndicate` |
| Core Traits | `Sociological Archetype` | `archetype` | — | Short title/archetype phrase | Defines dramatic or sociological archetype for rapid AIME roleplay framing. Example: `The Disillusioned Surgeon` |
| Core Traits | `Core Identity & Driving Mandate` | `oneLinePitch` | `driving_mandate`, `coreIdentity` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Official Motto & Heraldry` | `motto` | `symbol_sigil` | Single-line plain text | Motto and sigil Example: `Every Wreck Pays Its Debt` |
| Core Traits | `Detailed Faction Overview` | `description` | — | Plain text or multi-line prose (avoid nested `#` headers or `* **Key:**` lines) | Primary descriptive overview for lore rendering and vector RAG indexing. Example: `Operating out of a decommissioned pressurized cargo module, Vance trades anonymous neural repairs for syndicate telemetry.` |
| Ideology & Governance | `Core Beliefs & Ideology` | `ideology` | `core_beliefs` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Core beliefs and code of operation Example: `Pragmatic free-orbit mercantilism backed by salvage salvage-right charters.` |
| Ideology & Governance | `Public vs Hidden Agenda` | `goals` | `publicAgenda`, `hiddenAgenda` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What the faction wants to achieve openly and covertly Example: `Public: Keep belt shipping lanes clear. Hidden: Monopolize Precursor Vault Nine.` |
| Ideology & Governance | `Government & Leadership` | `government` | `government_type`, `leadership` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Administrative model, rulers, and succession Example: `Board of Five Salvage Magnates elected by fleet tonnage.` |
| Ideology & Governance | `Diplomatic Posture, Allies & Rivals` | `alliesEnemies` | `relationship_to_others`, `outsider_view` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Foreign relations and friction points Example: `Allied with Pelagic Guild; cold rivalry with Helios Medical Directorate.` |
| Assets & Resources | `Capital World & Territory` | `territory` | `capital_world`, `territoriesAssets` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Home system, controlled sectors, and strongholds Example: `Vesper Orbital Freeport and 4 outer-belt relay platforms.` |
| Assets & Resources | `Economic Power & Strategic Exports` | `resources` | `primary_exports`, `economic_model` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Assets, exports, wealth modifier, industry Example: `Heavy tug fleets, orbital drydocks, refined rare-earth alloys.` |
| Assets & Resources | `Military Doctrine, Units & Fleet` | `military_doctrine` | `key_units`, `naval_assets` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Signature formations, void fleet, and combat doctrine Example: `Boarding-specialized corvettes, magnetic harpoons, and armored EVA breacher squads.` |
| Assets & Resources | `Architectural Synthesis & Motifs` | `architecture` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Architectural keyframes, structural materials, and habitat design language Example: `Modular bolted hull plates, hazard-yellow gantries, reinforced viewport shutters.` |
| Assets & Resources | `Attire, Uniforms & Gear Aesthetic Synthesis` | `gear_aesthetic` | `design_language` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Formal attire, combat livery, color palette, and visual synthesis descriptors Example: `Oil-stained flight suits, matte-black EVA helmets, amber visor telemetry.` |
| Cortex Mechanics | `Tech Level (TL 0-5)` | `tech_level` | — | Integer 0 to 5 (TL 0-5) | Baseline Technology Level (TL 0-5). Example: `3` |
| Cortex Mechanics | `Meta Level (ML 0-5)` | `meta_level` | — | Integer 0 to 5 (ML 0-5) | Baseline Meta Level (ML 0-5). Example: `1` |
| Cortex Mechanics | `Prominent Species` | `prominent_species` | — | Single-line plain text | Humans, Draconic Descendants, Synthetics Example: `Baseline Human, Alterian Void-Striders, Synthetics` |
| Cortex Mechanics | `Faction Perks & Reputation Mechanics` | `mechanic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Skill packages, faction traits, and mechanical bonuses Example: `Members gain +2 Streetwise/Trade in orbital freeports and access to Syndicate drydock discounts.` |
| Cortex Mechanics | `Default Stance / Disposition` | `disposition` | — | Single-line plain text | Hostile / Suspicious / Neutral / Friendly / Allied Example: `Neutral` |
| Cortex Mechanics | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |
| Overview | `Faction Record (Cloud DB)` | `dbmFactionRef` | — | OmniCortex document ID or exact Faction display name | Binds this Faction element to a canonical OmniCortex `factions` record. Example: `faction_kestrel_syndicate` |

#### Faction — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_faction_001"
name: "Kestrel Salvage Syndicate"
type: "Faction"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Faction", "Syndicate", "Sector 4"]
---

# **Faction Development Fields**

## Kestrel Salvage Syndicate

*Semi-autonomous orbital salvage cartel monopolizing jump-gate tug lanes in Sector 4.*

### **Core Traits**

* **Faction Name:** Kestrel Salvage Syndicate
* **Faction Classification:** Corporate Syndicate
* **Sociological Archetype:** The Disillusioned Surgeon
* **Core Identity & Driving Mandate:** Semi-autonomous orbital salvage cartel monopolizing jump-gate tug lanes in Sector 4.
* **Official Motto & Heraldry:** Every Wreck Pays Its Debt
* **Detailed Faction Overview:** Founded by independent asteroid miners after the Belt Embargo, Kestrel controls key tug lanes.

### **Ideology & Governance**

* **Core Beliefs & Ideology:** Pragmatic free-orbit mercantilism backed by salvage salvage-right charters.
* **Public vs Hidden Agenda:** Public: Keep belt shipping lanes clear. Hidden: Monopolize Precursor Vault Nine.
* **Government & Leadership:** Board of Five Salvage Magnates elected by fleet tonnage.
* **Diplomatic Posture, Allies & Rivals:** Allied with Pelagic Guild; cold rivalry with Helios Medical Directorate.

### **Assets & Resources**

* **Capital World & Territory:** Vesper Orbital Freeport and 4 outer-belt relay platforms.
* **Economic Power & Strategic Exports:** Heavy tug fleets, orbital drydocks, refined rare-earth alloys.
* **Military Doctrine, Units & Fleet:** Boarding-specialized corvettes, magnetic harpoons, and armored EVA breacher squads.
* **Architectural Synthesis & Motifs:** Modular bolted hull plates, hazard-yellow gantries, reinforced viewport shutters.
* **Attire, Uniforms & Gear Aesthetic Synthesis:** Oil-stained flight suits, matte-black EVA helmets, amber visor telemetry.

### **Cortex Mechanics**

* **Tech Level (TL 0-5):** 4
* **Meta Level (ML 0-5):** 0
* **Prominent Species:** Baseline Human, Alterian Void-Striders, Synthetics
* **Faction Perks & Reputation Mechanics:** Members gain +2 Streetwise/Trade in orbital freeports and access to Syndicate drydock discounts.
* **Default Stance / Disposition:** Neutral
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Overview**

* **Faction Record (Cloud DB):** faction_kestrel_syndicate

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Semi-autonomous orbital salvage cartel monopolizing jump-gate tug lanes in Sector 4. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.4 Property

- **Family:** Property, Ordnance & Tech
- **File Extension:** `.property`
- **OmniCortex Collections:** `weaponry`, `armoring`, `augmentations`, `gear`, `mecha`, `architecture`, `technology`, `other`
- **Accepted Type Aliases:** `Technology Forge`, `Technology`, `Item`, `Items`, `Personal Property`, `Weaponry`, `Weapon`, `Weapons`, `Armoring`, `Armor`, `Augmentations`, `Augmentation`, `Cyberware`, `Cybernetics`, `Implant`, `Gear`, `Equipment`, `Artifact`, `Relic`, `Mecha`, `Vehicle`, `Vehicles`, `Architecture`, `Other Property`
- **Subcategories (`propertySubcategory`):** `weaponry` (Weaponry), `armoring` (Armoring), `augmentations` (Augmentations), `gear` (Gear & Equipment), `mecha` (Mecha & Vehicles), `architecture` (Architecture), `technology` (Technology & Schematics), `other` (Other Property)
- **ADE Integrations:** Element Forge (Technology Forge), OmniCortex DBM (weaponry, armoring, augmentations, gear, mecha, architecture, technology, other), Economatrix EUFT Cost/Craft CR Calibrator, Persona Folio Inventory & VTT Interactive Objects, Dynamic Lorebook Scanner

**Purpose:** Unified container for tangible assets, gear, and technological paradigms across 8 subcategories: weaponry, armoring, augmentations, gear, mecha, architecture, technology, and other. Anchors EUFT Economatrix CR-to-Credit valuation and VTT stage interactivity.

- **When to Use:** Use for any weapon, armor suit, cybernetic augmentation, tool, vehicle/mecha, facility schematic, relic, or foundational technology.
- **When NOT to Use:** Do not use for pure psionic/metaphysical powers or invocations (use Metaphysics) or full playable locations (use Setting or Scene).

#### Property — Type-Specific Fields (26 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Property / Asset Designation` | `name` | `technologyName`, `itemName`, `title` | Single-line string (proper name or operational designation) | Canonical display name and primary identifier across catalogs and WikiLinks. Example: `Commander Lyra Vance` |
| Core Traits | `Property Subcategory` | `propertySubcategory` | `itemCategory`, `dbmCategory` | Exact enum: weaponry \| armoring \| augmentations \| gear \| mecha \| architecture \| technology \| other | Routes the Property asset to the right Element Forge tab, OmniCortex collection, and VTT adapter. Example: `weaponry` |
| Core Traits | `One-Line Pitch` | `oneLinePitch` | `summary`, `pitch` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Tech Level (TL 0-5)` | `techLevel` | `tech_level`, `tl`, `level` | Integer 0 to 5 (TL 0-5) | Tech tier used by Economatrix valuation and crafting prerequisites. Example: `4` |
| Core Traits | `Meta Level (ML 0-5)` | `metaLevel` | `meta_level`, `ml` | Integer 0 to 5 (ML 0-5) | Metaphysical/anomalous tier for psionic or precursor assets. Example: `0` |
| Core Traits | `Availability / Rarity` | `rarity` | `availability`, `quality` | Single-line plain text | Common, Uncommon, Rare, Restricted / Military, Prototype Example: `Restricted / Military` |
| Core Traits | `Overview, Function & Capabilities` | `functionPurpose` | `description`, `properties`, `primary_purpose` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What this property/technology does, how operators use it, and its physical profile Example: `Compact burst-capacitor carbine engineered to defeat kinetic personal barriers.` |
| Core Traits | `Manufacturer, Aesthetic & Form` | `aestheticForm` | `faction_skin`, `style` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Cultural skin, chassis materials, silhouette, and sensory signature Example: `Brushed gunmetal chassis, hexagonal heat-sink shroud, cyan capacitor rails.` |
| Cortex Specs | `Crafting / Valuation DC (0-80)` | `craft_dc` | `design_dc`, `base_dc` | Integer 0 to 80 (EUFT Golden Rule: Purchase CR = Crafting CR = Cost CR) | Unified 2d10 Crafting & Valuation CR anchored to Credit Value. Example: `20` |
| Cortex Specs | `Credit Value (Cr)` | `cost` | — | Non-negative integer Credit value (Cr) matching EUFT Cost CR curve | Canonical price in Credits for commerce, loot, and character loadouts. Example: `2560` |
| Cortex Specs | `Weight (kg)` | `weight` | — | Decimal or integer kilograms (kg) | Encumbrance weight in kilograms. Example: `2.8` |
| Cortex Specs | `Rules, Combat Stats & Active Mechanics` | `mechanic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Damage dice, armor DR, node displacement, socket bonuses, or system mechanics Example: `Fires 3-round plasma bursts; High-Degree (+5) inflicts Ionized for 1 round.` |
| Cortex Specs | `Weapon Damage (Weaponry)` | `damage` | — | Dice + damage type string (e.g. `2d8 Kinetic`, `3d6 Plasma`) | Weapon or hazard damage output formula. Example: `3d6 Energy` |
| Cortex Specs | `Effective Range (Weaponry)` | `range` | — | Distance / band string (e.g. `Medium (30m / 100m)`, `Touch`, `Short (15m)`) | Effective operational range on tactical grids. Example: `Medium (40m / 120m)` |
| Cortex Specs | `Armor Piercing (AP)` | `ap` | — | Non-negative integer Armor Piercing value | Amount of target Damage Resistance ignored on hit. Example: `3` |
| Cortex Specs | `Damage Resistance (DR)` | `dr` | `dr_rating` | Non-negative integer Damage Resistance value | Flat damage reduction provided by armor or chassis. Example: `8` |
| Cortex Specs | `Structure Points / Durability (SP)` | `sp` | `durability` | Positive integer Structure Points / Durability | Structural integrity pool for armor, mecha, or architecture. Example: `25` |
| Cortex Specs | `UDU Node Displacement (Augmentations)` | `nodes_consumed` | `nodes` | Non-negative integer UDU bio-nodes displaced (for augmentations) | Tracks cybernetic node capacity consumed on a character. Example: `4` |
| Cortex Specs | `Slot / Coverage / Frame / Footprint` | `location` | `coverage`, `footprint`, `frame` | Slot, body coverage, frame, or footprint string (or specific scene location) | Specifies equipment body coverage/frame or scene setting location. Example: `Two-Handed / Torso` |
| Engineering & VTT | `Mechanism, Power Source & Propulsion` | `mechanismPowerSource` | `power_source`, `propulsion` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Micro-fusion cell, zero-point tap, neural link, grav-repulsor Example: `Quick-swap high-density micro-fusion cell (40 bursts per charge).` |
| Engineering & VTT | `Social, Economic & Strategic Impact` | `socialEconomicImpact` | `societalImpact`, `impact` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How this asset or technology impacts warfare, trade, or society Example: `Standard issue for orbital boarding marines; restricted on civilian stations.` |
| Engineering & VTT | `Drawbacks, Strain & Vulnerabilities` | `weaknesses` | `limitationsCosts` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Overheating risks, EMP vulnerability, bio-strain, maintenance cost Example: `Overheats in vacuum after 4 consecutive full-auto bursts.` |
| Engineering & VTT | `Creator, Provenance & History` | `originContext` | `originHistory` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Foundry, corporation, or precursor civilization that forged it Example: `Forged at Kestrel Orbital Foundry in Cycle 408.` |
| Engineering & VTT | `VTT Stage Object Type` | `interactiveType` | — | Recommended enum: none \| loot_chest \| terminal \| door \| hazard \| shrine \| vehicle | Configures interactive token behavior when placed on the VTT Stage. Example: `terminal` |
| Engineering & VTT | `VTT Lock / Hack / Disarm DC` | `vttInteractionDC` | — | Integer 2d10 Lock / Hack / Disarm CR | Target CR for VTT stage skill checks on this object. Example: `15` |
| Engineering & VTT | `Contained Loot / Data Payload` | `lootTable` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Credits, schematics, encrypted logs Example: `Aegis Phase Carbine, 2x Micro-Fusion Cells, Armory Keycard` |

#### Property — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_property_001"
name: "Aegis Phase Carbine"
type: "Property"
dbmSyncStatus: "standalone"
propertySubcategory: "weaponry"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Property", "Weaponry", "TL-4"]
---

# **Property Development Fields**

## Aegis Phase Carbine

*TL-4 burst-capacitor carbine engineered to bypass kinetic shields in boarding actions.*

### **Core Traits**

* **Property / Asset Designation:** Aegis Phase Carbine
* **Property Subcategory:** weaponry
* **One-Line Pitch:** TL-4 burst-capacitor carbine engineered to bypass kinetic shields in boarding actions.
* **Tech Level (TL 0-5):** 3
* **Meta Level (ML 0-5):** 0
* **Availability / Rarity:** Restricted / Military
* **Overview, Function & Capabilities:** Compact burst-capacitor carbine engineered to defeat kinetic personal barriers.
* **Manufacturer, Aesthetic & Form:** Brushed gunmetal chassis, hexagonal heat-sink shroud, cyan capacitor rails.

### **Cortex Specs**

* **Crafting / Valuation DC (0-80):** 20
* **Credit Value (Cr):** 2560
* **Weight (kg):** 3.2
* **Rules, Combat Stats & Active Mechanics:** Fires 3-round plasma bursts; High-Degree (+5) inflicts Ionized for 1 round.
* **Weapon Damage (Weaponry):** 3d6 Energy
* **Effective Range (Weaponry):** Medium (40m / 120m)
* **Armor Piercing (AP):** 3
* **Damage Resistance (DR):** 0
* **Structure Points / Durability (SP):** 18
* **UDU Node Displacement (Augmentations):** 0
* **Slot / Coverage / Frame / Footprint:** Two-Handed

### **Engineering & VTT**

* **Mechanism, Power Source & Propulsion:** Quick-swap high-density micro-fusion cell (40 bursts per charge).
* **Social, Economic & Strategic Impact:** Standard issue for orbital boarding marines; restricted on civilian stations.
* **Drawbacks, Strain & Vulnerabilities:** Overheats in vacuum after 4 consecutive full-auto bursts.
* **Creator, Provenance & History:** Forged at Kestrel Orbital Foundry in Cycle 408.
* **VTT Stage Object Type:** loot_chest
* **VTT Lock / Hack / Disarm DC:** 15
* **Contained Loot / Data Payload:** Aegis Phase Carbine, 2x Micro-Fusion Cells, Armory Keycard

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

TL-4 burst-capacitor carbine engineered to bypass kinetic shields in boarding actions. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.5 Metaphysics

- **Family:** Macro-Lore & Doctrines
- **File Extension:** `.metaphysics`
- **OmniCortex Collections:** `invocations`, `disciplines`, `special_abilities`
- **Accepted Type Aliases:** `Invocation`, `Invocations`, `Discipline`, `Disciplines`, `Special Ability`, `Special Abilities`, `Psionics`
- **Subcategories (`metaphysicsSubcategory`):** `invocations` (Invocations), `disciplines` (Disciplines & Spheres), `special_abilities` (Special Abilities)
- **ADE Integrations:** Element Forge, OmniCortex DBM (invocations, disciplines, special_abilities), 2d10 Rules & Strain Calibrator, Situational Modifiers Registry, Dynamic Lorebook Scanner

**Purpose:** Codifies supernatural, psionic, dimensional, or anomalous phenomena across 3 subcategories: invocations, disciplines, and special_abilities. Supplies 2d10 Meta Skill parameters, Design CR, Action Tier costs, and Strain backlash.

- **When to Use:** Use for any invocation, psionic discipline, sphere, or anomalous special ability that follows Meta Level (ML 0-5) and Strain mechanics.
- **When NOT to Use:** Do not use for hardware or tech devices (use Property) or institutional religions/ideologies (use Philosophy).

#### Metaphysics — Type-Specific Fields (18 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Invocation / Discipline / Power Name` | `name` | `title`, `invocationName` | Single-line string (proper name or operational designation) | Canonical display name and primary identifier across catalogs and WikiLinks. Example: `Commander Lyra Vance` |
| Core Traits | `Metaphysics Subcategory` | `metaphysicsSubcategory` | — | Exact enum: invocations \| disciplines \| special_abilities | Categorizes the Metaphysics entry across OmniCortex and Element Forge filters. Example: `invocations` |
| Core Traits | `Metaphysical Discipline / Sphere` | `discipline` | — | Single-line plain text | Elemental, Dimensional, Psionic, Entropic, Biometabolic Example: `Dimensional` |
| Core Traits | `One-Line Pitch / Core Effect` | `oneLinePitch` | `summary`, `concept` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Detailed Metaphysical Overview` | `description` | — | Plain text or multi-line prose (avoid nested `#` headers or `* **Key:**` lines) | Primary descriptive overview for lore rendering and vector RAG indexing. Example: `Operating out of a decommissioned pressurized cargo module, Vance trades anonymous neural repairs for syndicate telemetry.` |
| Invocation & Rules | `Governing Meta Skill` | `meta_skill` | — | Single-line plain text | Meta-Elemental, Meta-Psionics, Meta-Dimensional Example: `Meta-Dimensional` |
| Invocation & Rules | `Meta Level (ML 0–5)` | `meta_level` | `metaLevel`, `ml` | Integer 0 to 5 (ML 0-5) | Baseline Meta Level (ML 0-5). Example: `1` |
| Invocation & Rules | `Design / Invocation CR` | `design_dc` | `craft_dc`, `dc` | Integer 2d10 Design / Invocation CR (typically 12-40) | Target 2d10 activation/design Challenge Rating. Example: `18` |
| Invocation & Rules | `Action Tier & Strain Cost` | `cast_time` | — | Single-line plain text | Trained Action / Reaction / 1 Minute Ritual Example: `Trained Action (3 Strain)` |
| Invocation & Rules | `Duration` | `duration` | — | Single-line plain text | Instantaneous / Concentration (1 min) / Scene Example: `Instantaneous` |
| Invocation & Rules | `Effective Range` | `range` | — | Distance / band string (e.g. `Medium (30m / 100m)`, `Touch`, `Short (15m)`) | Effective operational range on tactical grids. Example: `Medium (40m / 120m)` |
| Invocation & Rules | `Area Pattern` | `area` | — | Single-line plain text | Single Target / 6m Sphere / 10m Cone / 20m Line Example: `Single Target` |
| Invocation & Rules | `Target Specification` | `target` | — | Single-line plain text | Self / One Creature / All Entities in Zone Example: `One sentient creature or psionic construct within range` |
| Invocation & Rules | `Effect Type / Damage Profile` | `effect` | — | Single-line plain text | Force Damage, Telepathic Link, Gravity Control, Ward Example: `Psychic Severance / 3d8 Mental Damage` |
| Invocation & Rules | `Canonical Rules & Resolution Mechanics` | `mechanic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | 2d10 check resolution, saving throws, scaling degrees of success, and modifiers Example: `Roll Meta-Dimensional vs. Target Mental Defense (Design CR 18). Success deals 3d8 Mental damage and ends concentration.` |
| Manifestation & Strain | `Resource Cost, Strain & Overchanneling Backlash` | `strainBacklash` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Focus/Strain expenditure, AP cost, and consequences of critical failure or overchanneling Example: `Costs 2 Essence at CR 20; pushing past 0 Essence triggers Overchannel Burn (2 unmitigated Vitality per Essence point).` |
| Manifestation & Strain | `Sensory Signature & Visual Keyframe` | `manifestationSensory` | `crisp_prompt` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Cherenkov halo, ozone crackle, harmonic hum, or visual synthesis prompt Example: `Sudden drop in ambient sound accompanied by a violet Cherenkov flash.` |
| Manifestation & Strain | `Metaphysical Origin & Practitioners` | `originLore` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Traditions, species, or awakened orders known to wield this phenomenon Example: `Developed by Alterian Enclave scholars to neutralize rogue telepaths.` |

#### Metaphysics — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_metaphysics_001"
name: "Astral Severance"
type: "Metaphysics"
dbmSyncStatus: "standalone"
metaphysicsSubcategory: "invocations"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Metaphysics", "Invocation", "Psionics"]
---

# **Metaphysics Development Fields**

## Astral Severance

*Precision psionic invocation that shears active telepathic links and disrupts shields.*

### **Core Traits**

* **Invocation / Discipline / Power Name:** Astral Severance
* **Metaphysics Subcategory:** invocations
* **Metaphysical Discipline / Sphere:** Dimensional
* **One-Line Pitch / Core Effect:** Precision psionic invocation that shears active telepathic links and disrupts shields.
* **Detailed Metaphysical Overview:** Channels focused dimensional shear to sever active telepathic tethers and destabilize shields.

### **Invocation & Rules**

* **Governing Meta Skill:** Meta-Dimensional
* **Meta Level (ML 0–5):** 0
* **Design / Invocation CR:** 18
* **Action Tier & Strain Cost:** Trained Action (3 Strain)
* **Duration:** Instantaneous
* **Effective Range:** Medium (45m)
* **Area Pattern:** Single Target
* **Target Specification:** One sentient creature or psionic construct within range
* **Effect Type / Damage Profile:** Psychic Severance / 3d8 Mental Damage
* **Canonical Rules & Resolution Mechanics:** Roll Meta-Dimensional vs. Target Mental Defense (Design CR 18). Success deals 3d8 Mental damage and ends concentration.

### **Manifestation & Strain**

* **Resource Cost, Strain & Overchanneling Backlash:** Costs 2 Essence at CR 20; pushing past 0 Essence triggers Overchannel Burn (2 unmitigated Vitality per Essence point).
* **Sensory Signature & Visual Keyframe:** Sudden drop in ambient sound accompanied by a violet Cherenkov flash.
* **Metaphysical Origin & Practitioners:** Developed by Alterian Enclave scholars to neutralize rogue telepaths.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Precision psionic invocation that shears active telepathic links and disrupts shields. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.6 Scene

- **Family:** Locations & Tactical Stages
- **File Extension:** `.scene`
- **OmniCortex Collections:** `scene`
- **Accepted Type Aliases:** `Scene Builder`
- **ADE Integrations:** Element Forge (Scene Builder), OmniCortex DBM (scene), Story Weaver & Visual Story Graph, Tactical VTT Stage & Atmospheric Presets, Interactive Play Studio

**Purpose:** Constructs an actionable narrative or tactical scene with a formal slugline, dramatic polarity shift (Beginning -> Ending state), sensory details, sequential beats, Architect read-aloud text, and optional VTT map pairing.

- **When to Use:** Use for a bounded dramatic or tactical beat unfolding in a specific time and place within an adventure or scenario tree.
- **When NOT to Use:** Do not use for a persistent multi-scene district/station guide (use Setting) or a pure combat stat/hazard brief without narrative framing (use Encounter).

#### Scene — Type-Specific Fields (13 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Scene Name / Slugline` | `sceneName` | `slugline`, `title`, `sceneTitle` | Single-line plain text | Formal slugline (e.g. "INT. COFFEE SHOP - DAY", "EXT. DOCKING BAY 9 - NIGHT") Example: `INT. DOCKING BAY 9 - NIGHT` |
| Core Traits | `Scene Goal & Dramatic Purpose` | `scenePurpose` | `goal`, `purpose` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What must shift in characters, plot, or stakes during this scene Example: `Broker a fragile ceasefire while undercover security teams close the perimeter.` |
| Core Traits | `Beginning → Ending State Polarity Shift` | `stateChange` | — | Single-line plain text | e.g. Alliance → Betrayal, Quarantine → Breach Example: `Wary Truce -> Compromised Extraction` |
| Core Traits | `Location Description` | `location` | `locationType`, `setting` | Slot, body coverage, frame, or footprint string (or specific scene location) | Specifies equipment body coverage/frame or scene setting location. Example: `Two-Handed / Torso` |
| Core Traits | `Sensory Details` | `sensoryDetails` | `soundsSmells`, `atmosphere` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Sights, sounds, smells, temperature, lighting, and tactile details to bring it to life Example: `Sizzling coolant steam, amber strobe reflections on wet deck plates, distant cargo cranes.` |
| Core Traits | `Mood & Atmosphere` | `moodAtmosphere` | `atmosphere`, `mood` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Overall emotional, dramatic, and psychological tension level Example: `Claustrophobic tension punctuated by encrypted radio chatter.` |
| Core Traits | `Key Objects & Interactivity` | `keyObjects` | `keySights`, `props` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Important props, terminals, clues, or elements characters can interact with Example: `Unlocked biometric cargo crate, override junction panel, emergency bulkhead valve.` |
| Tactical & Beats | `Tactical Scene Beats` | `sceneBeats` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Sequential beats: 1. Infiltration, 2. Confrontation, 3. Climax, 4. Extraction Example: `1. Arrival & Perimeter Check 2. Syndicate Envoy Demands Proof 3. Security Sweep Triggered 4. Emergency Airlock Exfil` |
| Tactical & Beats | `Architect Read-Aloud Narration` | `readAloud` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Sensory immersion text to read aloud to operators Example: `Steam hisses from overhead manifolds as amber warning strobes slice through the dark bay.` |
| Tactical & Beats | `Paired Tactical Map ID` | `pairedMapId` | — | Exact map ID string from Tactical Map Maker (e.g. `map_dock9_clinic`) | Links this element directly to a playable VTT grid map. Example: `map_dock9_clinic` |
| Tactical & VTT | `Atmospheric Weather Preset` | `weatherPreset` | — | Preset ID or label (e.g. `Neon Rain`, `Orbital Vacuum`, `Ash Storm`) | Applies matching atmospheric particles/shaders when loaded on the VTT Stage. Example: `Neon Rain` |
| Tactical & VTT | `Environmental Hazard CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & VTT | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Scene — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_scene_001"
name: "INT. DOCKING BAY 9 - NIGHT"
type: "Scene"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Scene", "Infiltration", "Dock 9"]
---

# **Scene Development Fields**

## INT. DOCKING BAY 9 - NIGHT

*Clandestine cargo handoff beneath leaking coolant conduits and security drones.*

### **Core Traits**

* **Scene Name / Slugline:** INT. DOCKING BAY 9 - NIGHT
* **Scene Goal & Dramatic Purpose:** Broker a fragile ceasefire while undercover security teams close the perimeter.
* **Beginning → Ending State Polarity Shift:** Wary Truce -> Compromised Extraction
* **Location Description:** Docking Bay 9, Vesper Orbital Freeport (Lower Pressurized Apron)
* **Sensory Details:** Sizzling coolant steam, amber strobe reflections on wet deck plates, distant cargo cranes.
* **Mood & Atmosphere:** Claustrophobic tension punctuated by encrypted radio chatter.
* **Key Objects & Interactivity:** Unlocked biometric cargo crate, override junction panel, emergency bulkhead valve.

### **Tactical & Beats**

* **Tactical Scene Beats:** 1. Arrival & Perimeter Check
2. Syndicate Envoy Demands Proof
3. Security Sweep Triggered
4. Emergency Airlock Exfil
* **Architect Read-Aloud Narration:** Steam hisses from overhead manifolds as amber warning strobes slice through the dark bay.
* **Paired Tactical Map ID:** map_vesper_dock9

### **Tactical & VTT**

* **Atmospheric Weather Preset:** Neon Rain
* **Environmental Hazard CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Clandestine cargo handoff beneath leaking coolant conduits and security drones. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.7 Setting

- **Family:** Locations & Tactical Stages
- **File Extension:** `.setting`
- **OmniCortex Collections:** `setting`
- **Accepted Type Aliases:** `Setting Architect`, `Location`
- **ADE Integrations:** Element Forge (Setting Architect), OmniCortex DBM (setting), Tactical Map Maker Pairing, Dynamic Lorebook Scanner, Situational Modifiers Registry

**Purpose:** Architects a persistent geographic, orbital, or architectural location (station, district, megacity, facility, or region) including demographics, active conflicts, sensory atmosphere, landmarks, and paired VTT map hooks.

- **When to Use:** Use for any recurring location or region that hosts multiple scenes, factions, and points of interest.
- **When NOT to Use:** Do not use for an entire planet/star system bible (use World) or a single chronological dramatic beat (use Scene).

#### Setting — Type-Specific Fields (15 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Setting Name` | `settingName` | `title`, `name` | Single-line plain text | Specific identifier for the location (e.g. "Aethelgard", "Neon Sector 4") Example: `Vesper Orbital Freeport` |
| Core Traits | `Parent World` | `parentWorld` | `world`, `system` | Single-line plain text | The larger world, system, or planet this setting exists within Example: `Elysium Nine System` |
| Core Traits | `Scale` | `scale` | — | Single-line plain text | Continent, Megacity, Orbital Station, District, Facility Example: `Orbital Station` |
| Core Traits | `Genre & Tech Tone` | `genreTech` | — | Single-line plain text | TL-3 Hard Sci-Fi, Cyberpunk Noir, Space Opera Example: `TL-3 Hard Sci-Fi / Cyber-Noir` |
| Core Traits | `Geography & Architecture` | `geographyArchitecture` | `terrain`, `architecture`, `scale` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Natural landscape, climate, structure styles, spatial layout Example: `Hollowed nickel-iron asteroid fitted with rotating centrifugal habitat rings.` |
| Core Traits | `Population & Demographics` | `populationDemographics` | `demographics`, `inhabitants` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Number of inhabitants, dominant species, cultural groups, social strata Example: `42,000 permanent dockers, smugglers, and corporate factors across 6 wards.` |
| Core Traits | `Function & Purpose` | `functionPurpose` | `coreConcept`, `primaryConflict` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Primary role (e.g. "Capital City", "Trading Hub", "Precursor Research Vault") Example: `Neutral deep-belt refueling depot and grey-market salvage exchange.` |
| Core Traits | `Primary Conflict & Tension` | `primaryConflict` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Active power struggle, embargo, siege, or looming disaster Example: `Quarantine blockade by Helios cruisers clashes with Syndicate smuggling runs.` |
| Atmosphere & Hazards | `Climate & Weather Patterns` | `climateWeather` | `climate`, `weather` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Atmospheric pressure, radiation, seasonal storms Example: `Recycled 18C dry air in core rings; hard vacuum and micrometeorite squalls outside.` |
| Atmosphere & Hazards | `Sensory Acoustics & Smells` | `sensoryDetails` | `soundsSmells`, `dominantSights` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Industrial hum, ozone odor, void echoes Example: `Hydraulic hiss of airlocks, ozone tang from welding arcs, damp recycler hum.` |
| Atmosphere & Hazards | `Landmarks & Hidden Locations` | `landmarksSecrets` | `majorLandmarks`, `hiddenLocations` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Key points of interest, smuggler caches, safehouses Example: `The Drydock Cathedral, Sub-Level 7 Coolant Tunnels, Black Ledger Vault.` |
| Tactical & VTT | `Paired Tactical Map ID` | `pairedMapId` | — | Exact map ID string from Tactical Map Maker (e.g. `map_dock9_clinic`) | Links this element directly to a playable VTT grid map. Example: `map_dock9_clinic` |
| Tactical & VTT | `Atmospheric Weather Preset` | `weatherPreset` | — | Preset ID or label (e.g. `Neon Rain`, `Orbital Vacuum`, `Ash Storm`) | Applies matching atmospheric particles/shaders when loaded on the VTT Stage. Example: `Neon Rain` |
| Tactical & VTT | `Environmental Hazard CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & VTT | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Setting — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_setting_001"
name: "Vesper Orbital Freeport"
type: "Setting"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Setting", "Station", "Freeport"]
---

# **Setting Development Fields**

## Vesper Orbital Freeport

*Hollowed-asteroid trade hub suspended at the edge of an unstable accretion corridor.*

### **Core Traits**

* **Setting Name:** Vesper Orbital Freeport
* **Parent World:** Elysium Nine System
* **Scale:** Orbital Station
* **Genre & Tech Tone:** TL-3 Hard Sci-Fi / Cyber-Noir
* **Geography & Architecture:** Hollowed nickel-iron asteroid fitted with rotating centrifugal habitat rings.
* **Population & Demographics:** 42,000 permanent dockers, smugglers, and corporate factors across 6 wards.
* **Function & Purpose:** Neutral deep-belt refueling depot and grey-market salvage exchange.
* **Primary Conflict & Tension:** Quarantine blockade by Helios cruisers clashes with Syndicate smuggling runs.

### **Atmosphere & Hazards**

* **Climate & Weather Patterns:** Recycled 18C dry air in core rings; hard vacuum and micrometeorite squalls outside.
* **Sensory Acoustics & Smells:** Hydraulic hiss of airlocks, ozone tang from welding arcs, damp recycler hum.
* **Landmarks & Hidden Locations:** The Drydock Cathedral, Sub-Level 7 Coolant Tunnels, Black Ledger Vault.

### **Tactical & VTT**

* **Paired Tactical Map ID:** map_vesper_dock9
* **Atmospheric Weather Preset:** Neon Rain
* **Environmental Hazard CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Hollowed-asteroid trade hub suspended at the edge of an unstable accretion corridor. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.8 World

- **Family:** Macro-Lore & Doctrines
- **File Extension:** `.world`
- **OmniCortex Collections:** `planetary_design`, `world`
- **Accepted Type Aliases:** `World Anvil`, `Planetary Design`
- **ADE Integrations:** Element Forge (World Anvil), OmniCortex DBM (planetary_design, world), Star Atlas & VTT Atmospheric Defaults, Dynamic Lorebook Scanner

**Purpose:** Establishes a complete planetary or star-system bible—star system astronomy, continents/biomes, historical cataclysms, baseline Tech/Meta Levels, pantheons, and overarching themes.

- **When to Use:** Use for a planet, planetary system, or self-contained world setting that houses multiple Settings, Factions, and Species.
- **When NOT to Use:** Do not use for multi-galaxy cosmological laws (use Universe) or a single city/station (use Setting).

#### World — Type-Specific Fields (18 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `World Name` | `worldName` | `title`, `highConcept`, `name` | Single-line plain text | The foundational identifier for your universe or planet Example: `Elysium Nine` |
| Core Traits | `Core Premise / High Concept` | `corePremise` | `highConcept`, `premise`, `concept` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | One-sentence summary that encapsulates the central idea or hook Example: `Tidally locked ocean planet where floating geothermal arcologies harvest abyssal energy.` |
| Core Traits | `Major Factions & Powers` | `majorFactions` | `factions`, `species` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Significant organized groups (guilds, kingdoms, megacorps, syndicates) that shape the world Example: `Kestrel Salvage Syndicate, Pelagic Guild, Radiant Impyrium Outpost` |
| Core Traits | `History & Lore Timeline` | `historyTimeline` | `history`, `cataclysms` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Chronological sequence of significant events and cataclysms that shaped the world Example: `Cycle 120: First Seeding -> Cycle 280: Abyssal Rift Discovery -> Cycle 412: Guild Schism` |
| Core Traits | `Cosmology & Unique Physics` | `cosmologyPhysics` | `laws`, `cosmology`, `magic` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Fundamental rules of your world, including magic/psionics systems and laws of nature Example: `Standard relativistic physics with localized dark-matter shear near deep ocean trenches.` |
| Geography & Astronomy | `Star System & Planetary Bodies` | `starSystem` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Star system, celestial bodies, orbital coordinates Example: `Kestrel-B binary dwarf system; third orbital body at 1.12 AU.` |
| Geography & Astronomy | `Continents, Oceans & Climate` | `continents` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Physical geography, major regions, biomes Example: `Global hyper-saline ocean dotted with volcanic archipelagos and mobile rig-cities.` |
| Geography & Astronomy | `Historical Cataclysms & Fallen Empires` | `cataclysms` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Extinction events, precursor ruins, and tectonic shifts Example: `The Great Thermal Inversion (Cycle 304) collapsed three equatorial arcologies.` |
| Culture & Themes | `Sentient Species & Demographics` | `demographics` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Population ratios, dominant lineages, and diaspora hubs Example: `14M inhabitants: 65% Baseline Human, 25% Alterian Void-Striders, 10% Synthetics.` |
| Culture & Themes | `Baseline Tech Level (TL 0-5)` | `techLevel` | `tech_level` | Integer 0 to 5 (TL 0-5) | Tech tier used by Economatrix valuation and crafting prerequisites. Example: `4` |
| Culture & Themes | `Metaphysics / Psionics System` | `magic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How anomalous or psionic forces manifest in society Example: `Low-resonance psionic currents concentrated along magnetic fault lines.` |
| Culture & Themes | `Pantheons, Ideologies & Myths` | `pantheons` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Major faiths, legendary figures, and cosmic archetypes Example: `Luminist Star-Synods and Alterian Flow circles.` |
| Culture & Themes | `Themes & Central Tensions` | `themes` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Central philosophical themes and recurring dramatic questions Example: `Resource scarcity vs. ecological stewardship; corporate sovereignty.` |
| Culture & Themes | `Aesthetic & Media Inspirations` | `inspirations` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Touchstone visual styles, architectural tones, and genre influences Example: `Hard oceanic sci-fi, industrial offshore rigs, pressurized noir.` |
| Tactical & VTT | `Paired Tactical Map ID` | `pairedMapId` | — | Exact map ID string from Tactical Map Maker (e.g. `map_dock9_clinic`) | Links this element directly to a playable VTT grid map. Example: `map_dock9_clinic` |
| Tactical & VTT | `Atmospheric Weather Preset` | `weatherPreset` | — | Preset ID or label (e.g. `Neon Rain`, `Orbital Vacuum`, `Ash Storm`) | Applies matching atmospheric particles/shaders when loaded on the VTT Stage. Example: `Neon Rain` |
| Tactical & VTT | `Environmental Hazard CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & VTT | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### World — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_world_001"
name: "Elysium Nine"
type: "World"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["World", "Oceanic", "TL-3"]
---

# **World Development Fields**

## Elysium Nine

*Tidally locked ocean world where floating geothermal arcologies harvest abyssal vents.*

### **Core Traits**

* **World Name:** Elysium Nine
* **Core Premise / High Concept:** Tidally locked ocean planet where floating geothermal arcologies harvest abyssal energy.
* **Major Factions & Powers:** Kestrel Salvage Syndicate, Pelagic Guild, Radiant Impyrium Outpost
* **History & Lore Timeline:** Cycle 120: First Seeding -> Cycle 280: Abyssal Rift Discovery -> Cycle 412: Guild Schism
* **Cosmology & Unique Physics:** Standard relativistic physics with localized dark-matter shear near deep ocean trenches.

### **Geography & Astronomy**

* **Star System & Planetary Bodies:** Kestrel-B binary dwarf system; third orbital body at 1.12 AU.
* **Continents, Oceans & Climate:** Global hyper-saline ocean dotted with volcanic archipelagos and mobile rig-cities.
* **Historical Cataclysms & Fallen Empires:** The Great Thermal Inversion (Cycle 304) collapsed three equatorial arcologies.

### **Culture & Themes**

* **Sentient Species & Demographics:** 14M inhabitants: 65% Baseline Human, 25% Alterian Void-Striders, 10% Synthetics.
* **Baseline Tech Level (TL 0-5):** 3
* **Metaphysics / Psionics System:** Low-resonance psionic currents concentrated along magnetic fault lines.
* **Pantheons, Ideologies & Myths:** Luminist Star-Synods and Alterian Flow circles.
* **Themes & Central Tensions:** Resource scarcity vs. ecological stewardship; corporate sovereignty.
* **Aesthetic & Media Inspirations:** Hard oceanic sci-fi, industrial offshore rigs, pressurized noir.

### **Tactical & VTT**

* **Paired Tactical Map ID:** map_vesper_dock9
* **Atmospheric Weather Preset:** Neon Rain
* **Environmental Hazard CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Tidally locked ocean world where floating geothermal arcologies harvest abyssal vents. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.9 Philosophy

- **Family:** Macro-Lore & Worldviews
- **File Extension:** `.philosophy`
- **OmniCortex Collections:** `philosophy`
- **Accepted Type Aliases:** `Philosophy Scribe`
- **ADE Integrations:** Element Forge (Philosophy Scribe), OmniCortex DBM (philosophy), Dynamic Lorebook Scanner, Story Weaver WikiLinks

**Purpose:** Codifies a secular civic creed, Resonance methodology, philosophical worldview, or interstellar faith—central guiding question, core tenets, practices, symbols, epistemology, and societal influence.

- **When to Use:** Use for civic doctrines, philosophical schools, Resonance worldviews, or interstellar faiths that shape Tangent polities, species, and character psychology.
- **When NOT to Use:** Do not use for a temporal political/military organization (use Faction) or a mechanical psionic power (use Metaphysics).

#### Philosophy — Type-Specific Fields (12 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Philosophy / Worldview Name` | `philosophyName` | `name`, `title`, `category` | Single-line plain text | Official or common name of the philosophy, civic creed, or interstellar faith Example: `Luminism (The Path of Stars)` |
| Core Traits | `Central Guiding Question` | `coreQuestion` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | The existential, civic, or cosmological question this worldview addresses Example: `How do mortal minds keep their inner signal clear and merciful across an immense cosmos?` |
| Core Traits | `Core Tenets & Worldview` | `coreTenets` | `tenet`, `tenets`, `beliefs`, `core_tenet`, `coreDogmaTenets` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Foundational motto, principles, civic/Resonance orientation, and guiding truth Example: `The stars are the eyes of the divine. Existence is vibration; thought shapes the echo.` |
| Core Traits | `Practices, Protocols & Observances` | `ritualsPractices` | `rituals`, `practices` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Civic maintenance protocols, Consensus syncs, harmonic meditation, or shared traditions Example: `Morning breath-and-tone tuning, zero-gravity starlight meditation, and sanctuary hospitality oaths.` |
| Core Traits | `Symbols & Aesthetic Semiotics` | `symbolsIconography` | `symbols`, `iconography` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Key emblems, architectural motifs, civic heraldry, or Resonance visual cues Example: `The Prism, the Sine Wave, and star-white and gold zero-gravity vestments.` |
| Core Traits | `Adherents & Influence in Society` | `influenceSociety` | `society`, `influence`, `institutionalStructure`, `adherents`, `origin` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Linked polities or species, governance institutions, laws, and cultural standing Example: `Maintains open zero-gravity star-churches and pilgrimage hospices with zero sovereign state affiliation.` |
| Ethics & Cosmogony | `Agency, Duty & Determinism` | `freeWill` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Stance on personal autonomy, collective Consensus, feudal duty, or Resonance causality Example: `Reactive agency: every sapient deed leaves either a stabilizing harmonic echo or entropic static.` |
| Ethics & Cosmogony | `Nature of Truth & Knowledge` | `truthEpistemology` | `truth` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Empirical testing, historical precedent, genetic memory, telemetry, or harmonic intuition Example: `Verified through somatic harmonic alignment and reproducible Resonance observation.` |
| Ethics & Cosmogony | `Moral Compass, Virtues & Taboos` | `ethics` | `moralCodeTaboos` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Virtues honored, taboos or civic betrayals condemned, and treatment of outsiders Example: `Sanctuary hospitality and mercy are sacred; industrial desecration of holy celestial sites is condemned.` |
| Ethics & Cosmogony | `Cosmology, Resonance & Reality Model` | `cosmology` | `cosmologyWorldview` | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | View of Conscious Light, Syntropy/Entropy, biological vs synthetic destiny, or cosmic origins Example: `The cosmos breathes in cycles of Condensed Light expansion and eventual contraction.` |
| Ethics & Cosmogony | `Default Disposition Toward Outsiders` | `disposition` | — | Single-line plain text | Open / Missionary / Secretive / Militant Example: `Neutral` |
| Ethics & Cosmogony | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Philosophy — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_philosophy_001"
name: "Luminism (The Path of Stars)"
type: "Philosophy"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Philosophy", "Luminism", "Resonance"]
---

# **Philosophy Development Fields**

## Luminism (The Path of Stars)

*Ecumenical interstellar faith revering starlight and Conscious Light as living cosmic communion.*

### **Core Traits**

* **Philosophy / Worldview Name:** Luminism (The Path of Stars)
* **Central Guiding Question:** How do mortal minds keep their inner signal clear and merciful across an immense cosmos?
* **Core Tenets & Worldview:** The stars are the eyes of the divine. Existence is vibration; thought shapes the echo.
* **Practices, Protocols & Observances:** Morning breath-and-tone tuning, zero-gravity starlight meditation, and sanctuary hospitality oaths.
* **Symbols & Aesthetic Semiotics:** The Prism, the Sine Wave, and star-white and gold zero-gravity vestments.
* **Adherents & Influence in Society:** Maintains open zero-gravity star-churches and pilgrimage hospices with zero sovereign state affiliation.

### **Ethics & Cosmogony**

* **Agency, Duty & Determinism:** Reactive agency: every sapient deed leaves either a stabilizing harmonic echo or entropic static.
* **Nature of Truth & Knowledge:** Verified through somatic harmonic alignment and reproducible Resonance observation.
* **Moral Compass, Virtues & Taboos:** Sanctuary hospitality and mercy are sacred; industrial desecration of holy celestial sites is condemned.
* **Cosmology, Resonance & Reality Model:** The cosmos breathes in cycles of Condensed Light expansion and eventual contraction.
* **Default Disposition Toward Outsiders:** Neutral
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Ecumenical interstellar faith revering starlight and Conscious Light as living cosmic communion. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.10 Story Arc

- **Family:** Macro-Lore & Doctrines
- **File Extension:** `.element`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Visual Story Graph & Story Flags, CRONICLE Living Campaign Memory, Dynamic Lorebook Scanner

**Purpose:** Outlines a multi-session campaign arc or narrative spine with an overarching goal, key antagonist, linked faction, resolution state, tracked Story Flag key, and countdown clock.

- **When to Use:** Use for long-running multi-adventure plotlines or faction escalation clocks spanning multiple sessions.
- **When NOT to Use:** Do not use for a single mission/session brief (use Adventure) or a single scene (use Scene).

#### Story Arc — Type-Specific Fields (10 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Summary` | `summary` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Brief overview of the arc Example: `Three-act campaign arc racing to stop the Syndicate from unsealing Precursor Vault Nine.` |
| Overview | `Goal` | `goal` | — | Single-line plain text | Ultimate objective of this story arc Example: `Locate the three vault cipher keys before the Syndicate tug fleet breaches the containment seal.` |
| Overview | `Key Antagonist` | `antagonist` | — | Single-line plain text | Main opposing force or entity Example: `Director Varro of Kestrel Salvage Syndicate` |
| Overview | `Linked Faction (Cloud DB)` | `linkedFaction` | — | OmniCortex Faction ID or exact Faction name | Associates the Story Arc with a primary opposing or sponsoring faction. Example: `Kestrel Salvage Syndicate` |
| Overview | `Resolution` | `resolution` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How the arc concludes Example: `Either stabilize the vault seal peacefully or trigger an emergency orbital scuttling.` |
| Overview | `Tags` | `tags` | — | Comma-separated tags (e.g. `Tag1, Tag2, Tag3`) | Categorization labels used for Element Forge filtering and search. Example: `Sector 4, Syndicate, Cyberware` |
| Tactical & Clocks | `Tracked Story Flag Key` | `storyFlagKey` | — | Lowercase snake_case identifier (no spaces) | Campaign state flag key read/written by Visual Story Graph and CRONICLE deltas. Example: `arc_vault_nine_unsealed` |
| Tactical & Clocks | `Countdown Clock Segments` | `clockGoal` | — | Integer countdown segments (typically 4, 6, 8, or 12) or clock label | Configures Blades/Bastion-style progress or threat countdown clocks. Example: `6` |
| Tactical & Clocks | `Arc Escalation CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & Clocks | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Story Arc — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_story_arc_001"
name: "Shattered Meridian Protocol"
type: "Story Arc"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Story Arc", "Campaign", "Faction Conflict"]
---

# **Story Arc Development Fields**

## Shattered Meridian Protocol

*Three-act race to stop the Kestrel Syndicate from unsealing Precursor Vault Nine.*

### **Overview**

* **Summary:** Three-act campaign arc racing to stop the Syndicate from unsealing Precursor Vault Nine.
* **Goal:** Locate the three vault cipher keys before the Syndicate tug fleet breaches the containment seal.
* **Key Antagonist:** Director Varro of Kestrel Salvage Syndicate
* **Linked Faction (Cloud DB):** Kestrel Salvage Syndicate
* **Resolution:** Either stabilize the vault seal peacefully or trigger an emergency orbital scuttling.
* **Tags:** Sample Tags

### **Tactical & Clocks**

* **Tracked Story Flag Key:** arc_vault_nine_unsealed
* **Countdown Clock Segments:** 6
* **Arc Escalation CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Three-act race to stop the Kestrel Syndicate from unsealing Precursor Vault Nine. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.11 Adventure

- **Family:** Macro-Lore & Doctrines
- **File Extension:** `.element`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Story Outliner Tree, Visual Story Graph & Story Flags, Interactive Play Studio

**Purpose:** Defines a self-contained mission or adventure module brief—inciting hook, primary objective, stakes, branching resolution, mission timer clock, and baseline Encounter CR.

- **When to Use:** Use for a single playable mission, heist, investigation, or module structure containing multiple Scenes and Encounters.
- **When NOT to Use:** Do not use for an overarching multi-arc campaign spine (use Story Arc) or a single tactical fight (use Encounter).

#### Adventure — Type-Specific Fields (9 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Hook` | `hook` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How players are drawn into the adventure Example: `An automated distress beacon broadcasts the squad's own encrypted voiceprints from a quarantined relay.` |
| Overview | `Goal` | `goal` | — | Single-line plain text | Primary objective Example: `Board Relay Seven, recover the black-box core, and extract before orbital decay.` |
| Overview | `Stakes` | `stakes` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Consequences of failure Example: `Failure lets Helios cruisers vaporize the relay along with evidence of the cover-up.` |
| Overview | `Resolution` | `resolution` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How the adventure might end Example: `Either stabilize the vault seal peacefully or trigger an emergency orbital scuttling.` |
| Overview | `Tags` | `tags` | — | Comma-separated tags (e.g. `Tag1, Tag2, Tag3`) | Categorization labels used for Element Forge filtering and search. Example: `Sector 4, Syndicate, Cyberware` |
| Tactical & Clocks | `Tracked Story Flag Key` | `storyFlagKey` | — | Lowercase snake_case identifier (no spaces) | Campaign state flag key read/written by Visual Story Graph and CRONICLE deltas. Example: `arc_vault_nine_unsealed` |
| Tactical & Clocks | `Mission Timer Clock` | `clockGoal` | — | Integer countdown segments (typically 4, 6, 8, or 12) or clock label | Configures Blades/Bastion-style progress or threat countdown clocks. Example: `6` |
| Tactical & Clocks | `Baseline Encounter CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & Clocks | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Adventure — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_adventure_001"
name: "Operation Glass Horizon"
type: "Adventure"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Adventure", "Extraction", "Mission"]
---

# **Adventure Development Fields**

## Operation Glass Horizon

*Extraction mission aboard a quarantined relay satellite before orbital decay.*

### **Overview**

* **Hook:** An automated distress beacon broadcasts the squad's own encrypted voiceprints from a quarantined relay.
* **Goal:** Board Relay Seven, recover the black-box core, and extract before orbital decay.
* **Stakes:** Failure lets Helios cruisers vaporize the relay along with evidence of the cover-up.
* **Resolution:** Either stabilize the vault seal peacefully or trigger an emergency orbital scuttling.
* **Tags:** Sample Tags

### **Tactical & Clocks**

* **Tracked Story Flag Key:** arc_vault_nine_unsealed
* **Mission Timer Clock:** 6
* **Baseline Encounter CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Extraction mission aboard a quarantined relay satellite before orbital decay. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.12 Encounter

- **Family:** Locations & Tactical Stages
- **File Extension:** `.element`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Tactical VTT Stage & Initiative Tracker, Visual Story Graph & Story Flags, Dynamic Lorebook Scanner

**Purpose:** Specifies a tactical combat, social, puzzle, or chase encounter with trigger setup, 2d10 mechanics, Challenge Rating, countdown/reinforcement clock, and resolution rewards.

- **When to Use:** Use for discrete tactical challenges, ambushes, social standoffs, or hazard sequences with CR gates and round clocks.
- **When NOT to Use:** Do not use for pure narrative transition scenes without mechanical clocks/CRs (use Scene) or map geometry alone (use Map).

#### Encounter — Type-Specific Fields (8 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Type` | `encounterType` | — | Single-line plain text | Kind of encounter (e.g. Combat, Social, Puzzle, Chase) Example: `Tactical Combat & Environmental Hazard` |
| Overview | `Setup` | `setup` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How the encounter begins Example: `Security bulkheads slam shut as three cloaked Syndicate stalkers drop from gantry vents.` |
| Overview | `Resolution` | `resolution` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Possible outcomes and rewards Example: `Neutralize or drive off the stalkers to unlock the override terminal and salvage 1,200 Cr in gear.` |
| Mechanics | `Mechanics` | `mechanic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Special rules, timers, or hazards Example: `At the top of Round 3, coolant vents erupt (CR 14 Athletics or 2d6 Thermal damage in 3m radius).` |
| Tactical & Clocks | `Outcome Story Flag Key` | `storyFlagKey` | — | Lowercase snake_case identifier (no spaces) | Campaign state flag key read/written by Visual Story Graph and CRONICLE deltas. Example: `arc_vault_nine_unsealed` |
| Tactical & Clocks | `Reinforcement / Hazard Clock` | `clockGoal` | — | Integer countdown segments (typically 4, 6, 8, or 12) or clock label | Configures Blades/Bastion-style progress or threat countdown clocks. Example: `6` |
| Tactical & Clocks | `Encounter CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & Clocks | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Encounter — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_encounter_001"
name: "Reactor Coolant Ambush"
type: "Encounter"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Encounter", "Combat", "Hazard"]
---

# **Encounter Development Fields**

## Reactor Coolant Ambush

*Zero-G ambush across failing catwalks with periodic plasma vent surges.*

### **Overview**

* **Type:** Tactical Combat & Environmental Hazard
* **Setup:** Security bulkheads slam shut as three cloaked Syndicate stalkers drop from gantry vents.
* **Resolution:** Neutralize or drive off the stalkers to unlock the override terminal and salvage 1,200 Cr in gear.

### **Mechanics**

* **Mechanics:** At the top of Round 3, coolant vents erupt (CR 14 Athletics or 2d6 Thermal damage in 3m radius).

### **Tactical & Clocks**

* **Outcome Story Flag Key:** arc_vault_nine_unsealed
* **Reinforcement / Hazard Clock:** 6
* **Encounter CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Zero-G ambush across failing catwalks with periodic plasma vent surges. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.13 Clue

- **Family:** Investigative & Custom Props
- **File Extension:** `.element`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Epistemic Interrogation & Play Studio, Epistemic Firewall (gmNotes stripped from Operators), Dynamic Lorebook Scanner

**Purpose:** Models an investigative lead or forensic revelation gated by a 2d10 skill check (Analysis Skill + Analysis CR) and High-Degree (+4/+5 margin) bonus intel, while protecting red herrings in Architect Notes.

- **When to Use:** Use for discoverable evidence, forensic telemetry, witness contradictions, or deduction nodes in mysteries.
- **When NOT to Use:** Do not use for verbatim in-universe documents handed directly to players (use Handout) or equippable gear (use Property).

#### Clue — Type-Specific Fields (7 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Information Revealed` | `information` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What this clue reveals Example: `Airlock 4 was cycled manually from inside VIP quarters 12 minutes before the hull breach.` |
| Overview | `Location Found` | `locationFound` | — | Single-line plain text | Where or how it is discovered Example: `Encrypted maintenance terminal in Sub-Level 3.` |
| Overview | `Operator Conclusion` | `conclusion` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What operators should realize Example: `The station saboteur had executive clearance and departed prior to the alarm.` |
| Epistemic & Analysis | `Analysis Skill Required` | `analysisSkill` | — | Single-line plain text | Tech / Investigation / Perception / Psionics Example: `Slicing / Investigation` |
| Epistemic & Analysis | `Analysis CR` | `analysisCr` | — | Integer 2d10 Analysis / Decryption CR (baseline 15) | Skill check threshold required to unlock the clue or decrypt the handout. Example: `15` |
| Epistemic & Analysis | `High-Degree Margin Bonus` | `highDegreeBonus` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Extra telemetry or hidden frequency unlocked on +4 margin Example: `Margin +4 reveals the exact biometric badge ID used for the override.` |
| Epistemic & Analysis | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Clue — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_clue_001"
name: "Cycled Airlock Telemetry Log"
type: "Clue"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Clue", "Forensics", "Investigation"]
---

# **Clue Development Fields**

## Cycled Airlock Telemetry Log

*Timestamped pressure log proving Airlock 4 was overridden from inside VIP quarters.*

### **Overview**

* **Information Revealed:** Airlock 4 was cycled manually from inside VIP quarters 12 minutes before the hull breach.
* **Location Found:** Encrypted maintenance terminal in Sub-Level 3.
* **Operator Conclusion:** The station saboteur had executive clearance and departed prior to the alarm.

### **Epistemic & Analysis**

* **Analysis Skill Required:** Slicing / Investigation
* **Analysis CR:** 15
* **High-Degree Margin Bonus:** Margin +4 reveals the exact biometric badge ID used for the override.
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Timestamped pressure log proving Airlock 4 was overridden from inside VIP quarters. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.14 Handout

- **Family:** Investigative & Custom Props
- **File Extension:** `.element`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Story Weaver & Interactive Book View, Epistemic Firewall (gmNotes stripped from Operators), Dynamic Lorebook Scanner

**Purpose:** Packages an in-universe player-facing prop—intercepted transmission, corporate memo, star chart, or encrypted cipher—with verbatim document text, optional decryption CR, and Architect authenticity notes.

- **When to Use:** Use when operators should read, inspect, or decrypt an actual in-universe document or transmission artifact.
- **When NOT to Use:** Do not use for abstract GM deduction notes without an in-universe document text (use Clue).

#### Handout — Type-Specific Fields (8 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Handout Format` | `handoutType` | — | Single-line plain text | Encrypted Log / Corporate Memo / Star Chart / Cipher Example: `Corporate Security Memorandum` |
| Overview | `In-Universe Origin / Author` | `sourceOrigin` | — | Single-line plain text | Helios Orbital Security, Intercepted Packet #88 Example: `Helios Orbital Security — Packet #44-B` |
| Overview | `In-Universe Document Transcript` | `inUniverseText` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Verbatim memo, intercepted message, or cipher text handed to operators Example: `MEMORANDUM: All Dock 9 personnel are ordered to seal Bulkhead 4 immediately. Do not acknowledge distress beacons.` |
| Overview | `Tags` | `tags` | — | Comma-separated tags (e.g. `Tag1, Tag2, Tag3`) | Categorization labels used for Element Forge filtering and search. Example: `Sector 4, Syndicate, Cyberware` |
| Epistemic & Analysis | `Decryption / Forensics Skill` | `analysisSkill` | — | Single-line plain text | Slicing / Etiquette / Linguistics / Forensics Example: `Slicing / Investigation` |
| Epistemic & Analysis | `Decryption / Verification CR` | `analysisCr` | — | Integer 2d10 Analysis / Decryption CR (baseline 15) | Skill check threshold required to unlock the clue or decrypt the handout. Example: `15` |
| Epistemic & Analysis | `High-Degree Margin Bonus` | `highDegreeBonus` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Reveals hidden watermark or metadata signature Example: `Margin +4 reveals the exact biometric badge ID used for the override.` |
| Epistemic & Analysis | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Handout — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_handout_001"
name: "Redacted Quarantine Order #44-B"
type: "Handout"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Handout", "Memo", "Cipher"]
---

# **Handout Development Fields**

## Redacted Quarantine Order #44-B

*Partially redacted corporate security directive recovered from a damaged terminal.*

### **Overview**

* **Handout Format:** Corporate Security Memorandum
* **In-Universe Origin / Author:** Helios Orbital Security — Packet #44-B
* **In-Universe Document Transcript:** MEMORANDUM: All Dock 9 personnel are ordered to seal Bulkhead 4 immediately. Do not acknowledge distress beacons.
* **Tags:** Sample Tags

### **Epistemic & Analysis**

* **Decryption / Forensics Skill:** Slicing / Investigation
* **Decryption / Verification CR:** 15
* **High-Degree Margin Bonus:** Margin +4 reveals the exact biometric badge ID used for the override.
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Partially redacted corporate security directive recovered from a damaged terminal. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.15 Map

- **Family:** Locations & Tactical Stages
- **File Extension:** `.map`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, Tactical Map Maker & VTT Stage, Atmospheric Weather Presets, Dynamic Lorebook Scanner

**Purpose:** Captures tactical sector layout specifications—grid dimensions, pixel/meter scale, terrain biomes, elevation, dynamic lighting profile, atmospheric weather preset, and linked VTT map asset ID.

- **When to Use:** Use to document or pair a tactical VTT battlemap specification, lighting/weather profile, and environmental hazard CR.
- **When NOT to Use:** Do not use for broad narrative location lore (use Setting) or individual dramatic beats (use Scene).

#### Map — Type-Specific Fields (9 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Overview | `Grid Dimensions (Width × Height)` | `dimensions` | — | Single-line plain text | 2400 x 1800 px (48 x 36 hexes) Example: `2400 x 1800 px (48 x 36 squares)` |
| Overview | `Tactical Scale & Snap` | `gridScale` | — | Single-line plain text | 50px / 1.5m per grid cell (Square / Hex) Example: `50px / 1.5m per grid cell (Square)` |
| Overview | `Terrain Biomes & Elevation` | `terrainBiomes` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Zero-G bulkheads, catwalks, toxic coolant trenches Example: `Pressurized alloy catwalks, zero-g coolant chasm, shielded reactor core.` |
| Overview | `Lighting & Visibility Profile` | `lightingConditions` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Emergency strobes, hard dynamic shadows, thermal smoke Example: `Emergency strobes, hard dynamic shadows, localized thermal haze.` |
| Overview | `Tags` | `tags` | — | Comma-separated tags (e.g. `Tag1, Tag2, Tag3`) | Categorization labels used for Element Forge filtering and search. Example: `Sector 4, Syndicate, Cyberware` |
| Tactical & VTT | `Linked VTT Map Asset ID` | `pairedMapId` | — | Exact map ID string from Tactical Map Maker (e.g. `map_dock9_clinic`) | Links this element directly to a playable VTT grid map. Example: `map_dock9_clinic` |
| Tactical & VTT | `Atmospheric Weather Preset` | `weatherPreset` | — | Preset ID or label (e.g. `Neon Rain`, `Orbital Vacuum`, `Ash Storm`) | Applies matching atmospheric particles/shaders when loaded on the VTT Stage. Example: `Neon Rain` |
| Tactical & VTT | `Environmental Hazard CR` | `hazardCr` | — | Integer 2d10 Challenge Rating (baseline 15; standard range 10-30) | Sets deterministic 2d10 check difficulty for environmental or arc hazards. Example: `15` |
| Tactical & VTT | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Map — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_map_001"
name: "Sector Alpha Relay Deck"
type: "Map"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Map", "Grid-Square", "Sector-A"]
---

# **Map Development Fields**

## Sector Alpha Relay Deck

*Multi-elevation command deck with central holo-pit, blast doors, and hard dynamic shadows.*

### **Overview**

* **Grid Dimensions (Width × Height):** 2400 x 1800 px (48 x 36 squares)
* **Tactical Scale & Snap:** 50px / 1.5m per grid cell (Square)
* **Terrain Biomes & Elevation:** Pressurized alloy catwalks, zero-g coolant chasm, shielded reactor core.
* **Lighting & Visibility Profile:** Emergency strobes, hard dynamic shadows, localized thermal haze.
* **Tags:** Sample Tags

### **Tactical & VTT**

* **Linked VTT Map Asset ID:** map_vesper_dock9
* **Atmospheric Weather Preset:** Neon Rain
* **Environmental Hazard CR:** 14
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Multi-elevation command deck with central holo-pit, blast doors, and hard dynamic shadows. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.16 Custom

- **Family:** Investigative & Custom Props
- **File Extension:** `.custom`
- **OmniCortex Collections:** Campaign-local only (`elementsCatalog`)
- **Accepted Type Aliases:** `Custom Codex`, `Custom Element`
- **ADE Integrations:** Element Forge (Custom Codex), Dynamic Lorebook Scanner, Story Weaver WikiLinks, Epistemic Firewall (gmNotes stripped from Operators)

**Purpose:** Extensible user-defined codex entry for custom rules, anomalies, historical logs, or bespoke structured JSON properties that do not fit the other 16 specialized schemas.

- **When to Use:** Use for custom lorebook dossiers, house rules, environmental phenomena, or arbitrary JSON-backed system objects.
- **When NOT to Use:** Do not use when one of the 16 dedicated element types directly fits the subject.

#### Custom — Type-Specific Fields (9 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Traits | `Element Name / Title` | `name` | `title`, `customTitle` | Single-line string (proper name or operational designation) | Canonical display name and primary identifier across catalogs and WikiLinks. Example: `Commander Lyra Vance` |
| Core Traits | `Category / Domain` | `category` | `domain`, `typeTag`, `classification` | Single-line plain text | e.g. Lorebook Dossier, Secret Intel, Historical Log, Custom Mechanics Example: `Environmental Anomaly` |
| Core Traits | `One-Line Pitch / Summary` | `oneLinePitch` | `summary`, `brief`, `concept` | Single concise sentence (plain text, <= 180 chars recommended) | Feeds catalog cards, semantic search previews, and summary fallbacks. Example: `Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.` |
| Core Traits | `Detailed Information & Lore` | `description` | `content`, `details`, `body` | Plain text or multi-line prose (avoid nested `#` headers or `* **Key:**` lines) | Primary descriptive overview for lore rendering and vector RAG indexing. Example: `Operating out of a decommissioned pressurized cargo module, Vance trades anonymous neural repairs for syndicate telemetry.` |
| Core Traits | `Keywords & Classification Tags` | `tags` | `classification`, `keywords` | Comma-separated tags (e.g. `Tag1, Tag2, Tag3`) | Categorization labels used for Element Forge filtering and search. Example: `Sector 4, Syndicate, Cyberware` |
| User Data & Mechanics | `Data Type / Format` | `customDataType` | — | Single-line plain text | Note / Rule / Lore / Mechanic / Handout / System Example: `Lore / Mechanic` |
| User Data & Mechanics | `Source / Author / In-Universe Origin` | `sourceOrAuthor` | — | Single-line plain text | e.g. Intercepted Comms, Dr. Vane's Journal, Architect Docket Example: `Vesper Observatory Telemetry Log #91` |
| User Data & Mechanics | `Custom Properties / Key-Values (JSON)` | `customProperties` | — | Valid JSON Object string (`{"key": value}`) | Stores arbitrary structured key-value stats or metadata on Custom elements. Example: `{"clearance":"Level-4","signalFreqMHz":418.5}` |
| User Data & Mechanics | `Architect Confidential Notes` | `gmNotes` | — | Plain text (Architect-only; stripped from Operator views by Epistemic Firewall) | Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players. Example: `Secretly holds the encrypted backup of Station Commander Kaelen's assassination order.` |

#### Custom — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_custom_001"
name: "Solar Flare Neural Static"
type: "Custom"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Custom", "Anomaly", "Lorebook"]
---

# **Custom Development Fields**

## Solar Flare Neural Static

*Periodic electromagnetic anomaly disrupting long-range comms and psionic telemetry.*

### **Core Traits**

* **Element Name / Title:** Solar Flare Neural Static
* **Category / Domain:** Environmental Anomaly
* **One-Line Pitch / Summary:** Periodic electromagnetic anomaly disrupting long-range comms and psionic telemetry.
* **Detailed Information & Lore:** Every 18 hours, solar flare particles induce -4 CR on unshielded long-range comms and psionic checks.
* **Keywords & Classification Tags:** Custom, Anomaly, Telemetry

### **User Data & Mechanics**

* **Data Type / Format:** Lore / Mechanic
* **Source / Author / In-Universe Origin:** Vesper Observatory Telemetry Log #91
* **Custom Properties / Key-Values (JSON):** {"clearance":"Level-4","cycleIntervalHours":18,"commPenalty":-4}
* **Architect Confidential Notes:** Architect secret: Sub-Level 7 houses an unregistered precursor transponder.

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Periodic electromagnetic anomaly disrupting long-range comms and psionic telemetry. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

### 5.17 Universe

- **Family:** Macro-Lore & Doctrines
- **File Extension:** `.universe`
- **OmniCortex Collections:** `universe`
- **Accepted Type Aliases:** None (use exact canonical name)
- **ADE Integrations:** Element Forge, OmniCortex DBM (universe), AIME Super-Prompt Cosmology Anchor, Dynamic Lorebook Scanner

**Purpose:** Defines the highest-level cosmological container—ontological premise, universal laws of physics and metaphysics, cosmic epochs, elder entities, FTL/inter-planar transit rules, and the central thematic question.

- **When to Use:** Use once per setting/cosmology to establish universal constants shared across all Worlds, Factions, and Metaphysics.
- **When NOT to Use:** Do not use for a single planet or star system (use World) or a single station/city (use Setting).

#### Universe — Type-Specific Fields (9 fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)

| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Core Concept & Metaphysics | `Universe Designation & Pitch` | `designation` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Designation Example: `The Meridian Continuum — Post-Singularity Spiral Arm` |
| Core Concept & Metaphysics | `Ontological Premise & The Source` | `ontological` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Premise Example: `Dual-substrate reality where physical baryonic matter coexists with resonant dark-matter fields.` |
| Universal Laws & Structure | `Laws of Physics & Metaphysics` | `lawsPhysics` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Laws Example: `Relativistic limits govern normal space; slipspace folding requires high-mass gravitational anchors.` |
| Universal Laws & Structure | `Nature of Metaphysics & Cosmic Energy` | `natureMagic` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How psionics, entropy, or dimensional resonance function Example: `Psionic and dimensional phenomena tap ambient dark-matter resonance at measurable biological strain.` |
| Universal Laws & Structure | `Cosmological Scale & Topology` | `cosmological` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Galactic clusters, slipspace corridors, folded dimensions Example: `Twelve colonized sectors linked by stabilized jump-gate corridors.` |
| Universal Laws & Structure | `Mythos of Creation & First Epoch` | `creation` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | How the cosmos originated or splintered Example: `Born after the Precursor Lattice collapsed five millennia before the current reckoning.` |
| Universal Laws & Structure | `Cosmic Entities & Precursor Intelligences` | `entities` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Elder AIs, extradimensional architects, leviathans Example: `Dormant Precursor Archons and autonomous Dyson-ring caretaker intelligences.` |
| Universal Laws & Structure | `Inter-Planar & FTL Transit Laws` | `interplanar` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | Drift gates, wormhole anchors, temporal shear rules Example: `Drift-gate transit induces 4-hour temporal shear unless stabilized by harmonic dampers.` |
| Universal Laws & Structure | `Central Thematic Question` | `centralQuestion` | — | Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines) | What moral or existential question defines every campaign here? Example: `Can humanity wield precursor resonance without repeating the Lattice Collapse?` |

#### Universe — Ready-to-Ingest Markdown Template

````markdown
---
id: "elem_universe_001"
name: "The Meridian Continuum"
type: "Universe"
dbmSyncStatus: "standalone"
imageUrl: ""
guidanceJson: "{\"genre\":\"Sci-Fi\",\"tone\":\"Serious\",\"pacing\":\"Steady\",\"pov\":\"Third Person Limited\",\"literaryDevices\":[\"Foreshadowing\"],\"structure\":\"Linear\"}"
tags: ["Universe", "Cosmology", "Canon"]
---

# **Universe Development Fields**

## The Meridian Continuum

*Post-singularity spiral arm where dark-matter resonance shapes both slipspace and mind.*

### **Core Concept & Metaphysics**

* **Universe Designation & Pitch:** The Meridian Continuum — Post-Singularity Spiral Arm
* **Ontological Premise & The Source:** Dual-substrate reality where physical baryonic matter coexists with resonant dark-matter fields.

### **Universal Laws & Structure**

* **Laws of Physics & Metaphysics:** Relativistic limits govern normal space; slipspace folding requires high-mass gravitational anchors.
* **Nature of Metaphysics & Cosmic Energy:** Psionic and dimensional phenomena tap ambient dark-matter resonance at measurable biological strain.
* **Cosmological Scale & Topology:** Twelve colonized sectors linked by stabilized jump-gate corridors.
* **Mythos of Creation & First Epoch:** Born after the Precursor Lattice collapsed five millennia before the current reckoning.
* **Cosmic Entities & Precursor Intelligences:** Dormant Precursor Archons and autonomous Dyson-ring caretaker intelligences.
* **Inter-Planar & FTL Transit Laws:** Drift-gate transit induces 4-hour temporal shear unless stabilized by harmonic dampers.
* **Central Thematic Question:** Can humanity wield precursor resonance without repeating the Lattice Collapse?

### **Lorebook & Triggers**

* **Primary Trigger Keys:** Meridian, Sector 4, Vanguard
* **Trigger Regex Pattern:** /\b(meridian|sec-0?4)\b/i
* **Secondary Associative Triggers:** relay, telemetry, orbital
* **Selective Trigger Logic:** OR
* **Speaker Context Filter:** any
* **Lore Injection Priority (1-100):** 65
* **Max Element Token Budget:** 250
* **Story Flag Suppression (e.g. alarm_triggered == true):** sector_lockdown_lifted == true
* **Story Flag Requirement (e.g. reputation >= 10):** act_one_started == true

### **Guidance & Directives**

* **Guidance Keywords & Positive Directives:** hard sci-fi, neon, orbital, tactical
* **Negative Keywords & Railguards:** high fantasy, comedic, anachronistic

### **Narrative Prose & Lore**

Post-singularity spiral arm where dark-matter resonance shapes both slipspace and mind. Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.
````

## 6. LLM & Author Pre-Ingestion Checklist

- [ ] Frontmatter `type` matches one of the 17 canonical `ELEMENT_TYPES`.
- [ ] Top header is `# **<Type> Development Fields**` and subtitle is `## <Element Name>`.
- [ ] If `type` is `Property` or `Metaphysics`, `propertySubcategory` or `metaphysicsSubcategory` is explicitly set to a valid enum value.
- [ ] Every field bullet uses `* **Exact Field Label:** Value` with exact labels from Section 5.
- [ ] All JSON fields (`vttScript`, `features`, `attacks`, `customProperties`, `guidanceJson`, `assetHubJson`, `customFieldsJson`) parse as strict JSON.
- [ ] Zero LaTeX math delimiters (no dollar-sign math blocks) anywhere in the document.
- [ ] Confidential secrets reside inside `Architect Confidential Notes` (`gmNotes`) or `<div class="ade-gm-secret">` so the Epistemic Firewall strips them for Operators.
