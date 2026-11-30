/**
 * @file hifiChromaCompiler.ts
 * @description Centralized 00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE (SSOT v6.309).
 * Implements LAW-36 (in-universe purity & lowercase 'void black'), LAW-37 (12 secular polities + Thorn),
 * LAW-42 (exclusive HI-FI CHROMA replacing CRISP/HI-FI SKETCH/HI-FI INK), and LAW-55 (4k raw imagery max, <4,000 chars).
 */

export const HIFI_CHROMA_BASE_RENDERING =
  'Photorealistic Cinematic Art, 4k raw imagery, lineless rendering, volumetric form, painterly realism, hyper-realistic texture, lifelike imagery, realistic anatomy, detailed musculature, heavy fabric physics, tailored clothing, intricate material definition, chiaroscuro, low key lighting, visible light beams, volumetric fog, deep color blocking, rich blacks, soft shadow transitions, deep indigo shadows, colored rim lighting, backlighting, kicker light, film grain, subsurface scattering, cinematic composition, rule of thirds, anamorphic bokeh, hyper-realistic digital art, mixed media, merged shadows, internal stipple shading.';

export const HIFI_CHROMA_BASE_NEGATIVE =
  'outlines, black lines, borders, ink strokes, contour lines, hatching, cross-hatching, line art, line weight, illustration, cartoon, sketch, 3d render, gradient mesh, fuzzy, blurry, messy, watermark, text, anime, cel shaded, toon shading, hard edges, capes, banners, extra fabric, excess cables, distorted hands, plastic skin, waxy texture, airbrushed, smooth, doll-like, 8k, 16k.';

export const HIFI_CHROMA_MAX_PROMPT_CHARS = 3950;

export interface HiFiChromaFormSpec {
  id: 'MASTER' | 'CLOSE_UP' | 'CHARACTER_CONCEPT_SHEET' | 'ARCHITECTURAL_ESTABLISHING_SHOT' | 'VEHICLE_MECH_DESIGN' | 'INTERIOR_SPACE';
  legacyPresetKey: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  description: string;
  formTokens: string;
}

export const HIFI_CHROMA_FORMS: Record<HiFiChromaFormSpec['id'], HiFiChromaFormSpec> = Object.freeze({
  MASTER: {
    id: 'MASTER',
    legacyPresetKey: 'A',
    label: 'MASTER',
    description: 'Characters in environment, squad scenes, full gear loadouts in action, narrative keyframes.',
    formTokens:
      'Standard 50mm lens, eye-level camera angle, balanced cinematic framing, mid-shot composition, seamless environmental integration, natural depth of field, focused subject presence, grounded staging.',
  },
  CLOSE_UP: {
    id: 'CLOSE_UP',
    legacyPresetKey: 'B',
    label: 'CLOSE-UP',
    description: 'Portraits, cyberware/bioware detail, handheld weapons, sidearms, tools, relics, armor material macro.',
    formTokens:
      'Macro photography, 85mm lens, extreme shallow depth of field, micro-detail skin pores, magnified material definition, heavy wool texture, herringbone weave, rigid denim stacking, leather patina, frayed edges, tactile realism, soft box chiaroscuro, Rembrandt lighting, vivid eye catchlight, precise focal point.',
  },
  CHARACTER_CONCEPT_SHEET: {
    id: 'CHARACTER_CONCEPT_SHEET',
    legacyPresetKey: 'C',
    label: 'CHARACTER CONCEPT SHEET',
    description: 'Playable Species turnarounds, Archetype & Persona reference sheets, full-suit Armor turnarounds.',
    formTokens:
      'Multi-angle character reference, cinematic studio lighting, deep neutral gray backdrop with soft spotlighting, five-paneled array, (full body front view:1.5), (full body back view:1.5), (full body right side view:1.5), (full body left side view:1.5), and a detailed (face close-up profile:1.8), seamless blending between panels, maintaining consistent chiaroscuro and volumetric form across all angles.',
  },
  ARCHITECTURAL_ESTABLISHING_SHOT: {
    id: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    legacyPresetKey: 'D',
    label: 'ARCHITECTURAL ESTABLISHING SHOT',
    description: 'Bases, starports, arcologies, citadels, orbital stations, planetary skylines & TWP landmarks.',
    formTokens:
      'Wide-angle landscape photography, 24mm tilt-shift lens, sweeping 3-point perspective, immense atmospheric depth, natural ambient light occlusion, realistic water reflections, wet pavement sheen, extreme scale comparison, monumental imposition, intricate structural facade details, brutalist geometry or organic curvature, photorealistic environmental integration.',
  },
  VEHICLE_MECH_DESIGN: {
    id: 'VEHICLE_MECH_DESIGN',
    legacyPresetKey: 'E',
    label: 'VEHICLE / MECH DESIGN',
    description: 'Ground vehicles, APCs, walkers, bipedal mecha, shuttles, Solar Sailers, capital starships, & heavy ordnance.',
    formTokens:
      'High-end industrial photography, low-angle static display or rolling action shot, 35mm lens, anisotropic metallic reflections, micro-detailed carbon fiber weave, brushed steel grain, wet oil stains, heat-discolored exhaust pipes, viscous hydraulic fluids, distressed rubber texture, scratched metal patina, heavy mechanical realism.',
  },
  INTERIOR_SPACE: {
    id: 'INTERIOR_SPACE',
    legacyPresetKey: 'F',
    label: 'INTERIOR SPACE',
    description: 'Ship bridges, engineering bays, laboratories, clinics, sanctums, hive chambers, & UDU room modules.',
    formTokens:
      'Architectural interior photography, 50mm lens, progressive depth of field, suspended dust particles in sharp light shafts, light refracting through glass and dense plastics, authentic diegetic lighting, practical ambient light sources, complex shadow casting, hyper-realistic narrative clutter, lived-in environmental storytelling.',
  },
});

export interface PolityStyleSpec {
  id: string;
  name: string;
  settingStyle: string;
  palette: string;
  archTech: string;
  atmosphere: string;
  negativeTokens: string;
}

/**
 * All 12 Secular-Parity Major Galactic Polities + Indigenous Thorn (LAW-36 & LAW-37).
 */
export const CANONICAL_POLITY_STYLES: Record<string, PolityStyleSpec> = Object.freeze({
  syndicate: {
    id: 'syndicate',
    name: 'The Syndicate',
    settingStyle: 'Executive arcology precision, matte obsidian carbon, cold cyan telemetry, secular civic elegance',
    palette: 'Matte obsidian carbon, cold cyan telemetry, gunmetal titanium, rain-slicked amber sodium reflections',
    archTech: 'TL 3-4 monolithic glass-and-ferrocrete arcologies, holographic ticker arrays, precision cyber-augmentation',
    atmosphere: 'Nocturnal rain mist, sharp cyan rim lighting, anamorphic arcology signage bokeh, void black contrast',
    negativeTokens: 'crude scrap metal, organic chitin, exposed hydraulic hoses',
  },
  ascendancy: {
    id: 'ascendancy',
    name: 'The Ascendancy',
    settingStyle: 'Post-scarcity polyhedral hard-light minimalism, iridescent pearl white and quantum alloy',
    palette: 'Iridescent pearl white, vacuum silver, prismatic sapphire hard-light, void black contrast',
    archTech: 'TL 5 floating polyhedral spires, seamless programmable surfaces, photonic mandala interfaces',
    atmosphere: 'Clean orbital starlight, crisp specular highlights, zero-dust clarity, deep void black shadow',
    negativeTokens: 'oil grime, exposed wiring, scavenged rust, weathered soot',
  },
  coalition: {
    id: 'coalition',
    name: 'The Coalition',
    settingStyle: 'Standardized interstellar federal alloy engineering and modular orbital security doctrine',
    palette: 'Standardized titanium slate, federal sapphire blue optics, brushed aluminum, signal white',
    archTech: 'TL 3-4 modular ceramic-titanium plating, clean orbital hangar bays, standardized tactical HUD telemetry',
    atmosphere: 'Crisp orbital bay lighting, balanced key and fill illumination, clean utilitarian staging',
    negativeTokens: 'ornate gilded carvings, organic carapace, chaotic salvage welds',
  },
  dracon: {
    id: 'dracon',
    name: 'The Dracon Dynasty',
    settingStyle: 'Martial honor-bound citadel steel, layered lacquered vermilion scale-plate, ceremonial armorcraft',
    palette: 'Volcanic obsidian, lacquered vermilion, forged bronze, smoldering plasma-ember edges',
    archTech: 'TL 3-4 tiered citadel bastions, thermal-forged mono-blades, heavy orbital kinetic batteries',
    atmosphere: 'Smoldering forge embers, dramatic low-angle rim light, wind-whipped ash haze, void black depths',
    negativeTokens: 'pastel corporate plastic, fragile filigree, cluttered holo-ads',
  },
  entari: {
    id: 'entari',
    name: 'The Entari Combine',
    settingStyle: 'Deep-core masterwork exo-foundry engineering and reinforced subterranean metallurgical guildcraft',
    palette: 'Forged copper, slate iron, molten tungsten gold, deep basalt',
    archTech: 'TL 4 heavy exo-rigs, gravimetric hammers, reinforced subterranean basalt vault architecture',
    atmosphere: 'Radiant furnace warmth against deep cavern shadows, suspended metallic sparks',
    negativeTokens: 'flimsy cloth, spindly proportions, sterile white minimalism',
  },
  auluran: {
    id: 'auluran',
    name: 'The Auluran Clans',
    settingStyle: 'Arboreal bio-tactical predator craft, living symbiote chitin-weave, high-agility canopy gear',
    palette: 'Forest emerald, warm amber ochre, matte shadow-slate, cyan bio-luminescent veins',
    archTech: 'TL 3 bio-integrated composite carbines, braided carbon-vine rigging, agile scout harnesses',
    atmosphere: 'Dappled canopy sunbeams, humid spore mist, crisp kinetic tension',
    negativeTokens: 'sterile cubic corridors, clunky boxy mecha, heavy industrial smog',
  },
  kitin: {
    id: 'kitin',
    name: 'The Kitin Collective / Riezen',
    settingStyle: 'Genomatrix bio-engineered carapace, resinous neural conduits, and hive-resonant living architecture',
    palette: 'Iridescent scarab chitin, bone ivory, bio-acid chartreuse, void black',
    archTech: 'TL 3-4 grown bio-polymer armor, resinous neural conduits, cellular symbiote weaponry',
    atmosphere: 'Subsurface scattering through translucent resin, humid bio-luminescent cavern glow',
    negativeTokens: 'stamped sheet metal, rectilinear glass towers, chrome rivets',
  },
  mekan: {
    id: 'mekan',
    name: 'The Mekan Collective',
    settingStyle: 'Modular synthetic megastructure industrialism, exposed precision servo-frames and cobalt logic cores',
    palette: 'Brushed tungsten, hazard ochre, optical cobalt, anodized graphite',
    archTech: 'TL 4 modular synthetic chassis, fractal heat-sink arrays, orbital foundry gantries',
    atmosphere: 'Cool arc-welder flashes, crisp industrial shadows, ionized coolant vapor, void black voids',
    negativeTokens: 'organic flesh, flowing silk robes, botanical overgrowth',
  },
  outworlds: {
    id: 'outworlds',
    name: 'The Outworlds',
    settingStyle: 'Rugged frontier salvage-tech pragmatism, field-repaired ceramic drop-rigs and dusty realism',
    palette: 'Weathered olive drab, desert oxide, faded hazard yellow, scratched gunmetal',
    archTech: 'TL 2-3 field-modified ballistic rifles, patched ceramic plating, modular drop-rigs',
    atmosphere: 'Harsh binary-star dust glare, gritty film grain, lived-in tactical wear',
    negativeTokens: 'pristine luxury gold, untouched showroom polish, ornate court attire',
  },
  alterian: {
    id: 'alterian',
    name: 'Aeld Providence / Alterian Enclave & Schisms',
    settingStyle: 'Astral bio-crystalline high science fantasy, grown resonant crystal spires and silver-leaf filigree',
    palette: 'Twilight indigo, luminous viridian aether, silver-leaf alloy, opalescent starlight',
    archTech: 'TL 4 / ML 4 harmonic crystal spires, living metallic filigree, zero-seam Resonance conduits',
    atmosphere: 'Bioluminescent mist, soft aurora refraction, ethereal volumetric beams',
    negativeTokens: 'brutalist concrete, crude hydraulic hoses, industrial coal soot',
  },
  impyrium_dominion: {
    id: 'impyrium_dominion',
    name: 'The Impyrium Dominion',
    settingStyle: 'Secular custodial statecraft, monumental fluted ceramite vaults, solemn imperial authority',
    palette: 'Imperial crimson, dark brushed gunmetal, burnished steel, warm amber brazier glow',
    archTech: 'TL 3-4 monumental fluted ceramite bastions, custodial armor plate, heavy orbital citadels',
    atmosphere: 'Dusty volumetric light shafts, solemn high-contrast chiaroscuro, void black shadows',
    negativeTokens: 'frivolous neon holo-ads, bright pastel plastic, scavenged scrap',
  },
  radiant_impyrium: {
    id: 'radiant_impyrium',
    name: 'The Radiant Impyrium',
    settingStyle: 'Boltless white and burnished gold Psycholith mineral codex architecture, radiant Resonance geometry',
    palette: 'Boltless alabaster Psycholith white, burnished gold, contemplative amber Resonance glow, deep crimson trim',
    archTech: 'TL 4-5 seamless Psycholith mineral monoliths, boltless gilded armor-plate, harmonic Resonance conduits',
    atmosphere: 'Radiant golden light shafts, pristine particulate clarity, solemn monumental chiaroscuro',
    negativeTokens: 'visible bolts, scavenged rust, exposed cables, welding seams',
  },
  thorn: {
    id: 'thorn',
    name: 'Indigenous Thorn',
    settingStyle: 'Living symbiotic ironwood bark-plate, woven spore-moss harnesses, deep canopy biosphere tech',
    palette: 'Dark ironwood bark, amber sap-vein luminescence, deep moss viridian, void black soil',
    archTech: 'ML 3 / Bio-integrated living hardwood armor, bioluminescent spore-nodes, woven vine actuators',
    atmosphere: 'Filtered forest mist, warm amber sap glow, grounded organic texture',
    negativeTokens: 'polished corporate chrome, rectilinear steel boxes, sterile fluorescent light',
  },
});

/**
 * Enforces LAW-36 & LAW-55 hygiene across arbitrary input text before compiling.
 */
export function sanitizeHiFiChromaText(input: string): string {
  return String(input || '')
    .replace(/\bvanta\s*black\b/gi, 'void black')
    .replace(/\bvoid\s+black\b/gi, 'void black')
    .replace(/\b(?:8k|16k|32k)\b/gi, '4k')
    .replace(/\bcrisp\b/gi, 'HI-FI CHROMA')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveHiFiChromaForm(formOrPresetKey?: string, contextText = ''): HiFiChromaFormSpec {
  const raw = String(formOrPresetKey || '').trim().toUpperCase();
  const byId: Record<string, HiFiChromaFormSpec['id']> = {
    MASTER: 'MASTER',
    A: 'MASTER',
    CLOSE_UP: 'CLOSE_UP',
    'CLOSE-UP': 'CLOSE_UP',
    CLOSEUP: 'CLOSE_UP',
    B: 'CLOSE_UP',
    CHARACTER_CONCEPT_SHEET: 'CHARACTER_CONCEPT_SHEET',
    'CHARACTER CONCEPT SHEET': 'CHARACTER_CONCEPT_SHEET',
    CHARACTER_CONCEPT: 'CHARACTER_CONCEPT_SHEET',
    C: 'CHARACTER_CONCEPT_SHEET',
    ARCHITECTURAL_ESTABLISHING_SHOT: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    'ARCHITECTURAL ESTABLISHING SHOT': 'ARCHITECTURAL_ESTABLISHING_SHOT',
    ARCHITECTURAL: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    D: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    VEHICLE_MECH_DESIGN: 'VEHICLE_MECH_DESIGN',
    'VEHICLE / MECH DESIGN': 'VEHICLE_MECH_DESIGN',
    VEHICLE: 'VEHICLE_MECH_DESIGN',
    E: 'VEHICLE_MECH_DESIGN',
    INTERIOR_SPACE: 'INTERIOR_SPACE',
    'INTERIOR SPACE': 'INTERIOR_SPACE',
    INTERIOR: 'INTERIOR_SPACE',
    F: 'INTERIOR_SPACE',
  };

  if (byId[raw]) {
    return HIFI_CHROMA_FORMS[byId[raw]];
  }

  const lower = `${String(formOrPresetKey || '')} ${String(contextText || '')}`.toLowerCase();
  const explicitPreset = lower.match(/\bpreset\s*([a-f])\b/i);
  if (explicitPreset) {
    return HIFI_CHROMA_FORMS[byId[explicitPreset[1].toUpperCase()] || 'MASTER'];
  }
  if (/\b(concept sheet|turnaround|5-view|five view|orthographic|five-paneled)\b/.test(lower)) {
    return HIFI_CHROMA_FORMS.CHARACTER_CONCEPT_SHEET;
  }
  if (/\b(portrait|headshot|close-up|closeup|face|macro|sidearm|pistol|relic)\b/.test(lower)) {
    return HIFI_CHROMA_FORMS.CLOSE_UP;
  }
  if (/\b(mecha|vehicle|starship|walker|bike|chassis|fighter|apc|shuttle)\b/.test(lower)) {
    return HIFI_CHROMA_FORMS.VEHICLE_MECH_DESIGN;
  }
  if (/\b(interior|cockpit|room|corridor|cabin|bridge|lab|sanctum|chamber)\b/.test(lower)) {
    return HIFI_CHROMA_FORMS.INTERIOR_SPACE;
  }
  if (/\b(landscape|scenery|establishing|cityscape|planet|vista|exterior|arcology|starport|skyline)\b/.test(lower)) {
    return HIFI_CHROMA_FORMS.ARCHITECTURAL_ESTABLISHING_SHOT;
  }
  return HIFI_CHROMA_FORMS.MASTER;
}

export function resolvePolityStyle(polityKeyOrText = '', fallbackText = ''): PolityStyleSpec {
  const key = String(polityKeyOrText || '').trim().toLowerCase();
  if (CANONICAL_POLITY_STYLES[key]) {
    return CANONICAL_POLITY_STYLES[key];
  }
  if (key === 'impyrium') {
    return /\bradiant|psycholith\b/i.test(fallbackText)
      ? CANONICAL_POLITY_STYLES.radiant_impyrium
      : CANONICAL_POLITY_STYLES.impyrium_dominion;
  }

  const combined = `${key} ${String(fallbackText || '').toLowerCase()}`;
  if (/\b(radiant|psycholith)\b/.test(combined)) return CANONICAL_POLITY_STYLES.radiant_impyrium;
  if (/\b(impyrium|dominion)\b/.test(combined)) return CANONICAL_POLITY_STYLES.impyrium_dominion;
  if (/\b(ascendancy)\b/.test(combined)) return CANONICAL_POLITY_STYLES.ascendancy;
  if (/\b(coalition)\b/.test(combined)) return CANONICAL_POLITY_STYLES.coalition;
  if (/\b(dracon|dragon)\b/.test(combined)) return CANONICAL_POLITY_STYLES.dracon;
  if (/\b(entari)\b/.test(combined)) return CANONICAL_POLITY_STYLES.entari;
  if (/\b(auluran|cat|feline)\b/.test(combined)) return CANONICAL_POLITY_STYLES.auluran;
  if (/\b(kitin|riezen|insect|chitin)\b/.test(combined)) return CANONICAL_POLITY_STYLES.kitin;
  if (/\b(mekan|synthetic|automata)\b/.test(combined)) return CANONICAL_POLITY_STYLES.mekan;
  if (/\b(outworld|frontier|mercenary|salvage)\b/.test(combined)) return CANONICAL_POLITY_STYLES.outworlds;
  if (/\b(alterian|aeld|providence|schism)\b/.test(combined)) return CANONICAL_POLITY_STYLES.alterian;
  if (/\b(thorn|ironwood)\b/.test(combined)) return CANONICAL_POLITY_STYLES.thorn;
  return CANONICAL_POLITY_STYLES.syndicate;
}

export interface CompileHiFiChromaInput {
  subject: string;
  narrative?: string;
  settingStyle?: string;
  context?: string;
  atmosphere?: string;
  palette?: string;
  archTech?: string;
  formKey?: string;
  polityKey?: string;
  polityNegativeTokens?: string;
  omitMasterFormLine?: boolean;
  maxChars?: number;
}

export interface CompileHiFiChromaResult {
  prompt: string;
  form: HiFiChromaFormSpec;
  formKey: HiFiChromaFormSpec['id'];
  formLabel: string;
  polity: PolityStyleSpec;
  polityKey: string;
  polityLabel: string;
  charCount: number;
  withinProxyLimit: boolean;
}

/**
 * Deterministically compiles a canonical 00.03 HI-FI CHROMA visual prompt capped safely below 4,000 characters.
 */
export function compileHiFiChromaPrompt(input: CompileHiFiChromaInput): CompileHiFiChromaResult {
  const maxChars = Math.max(800, Math.min(HIFI_CHROMA_MAX_PROMPT_CHARS, Number(input.maxChars) || HIFI_CHROMA_MAX_PROMPT_CHARS));
  const form = resolveHiFiChromaForm(input.formKey, `${input.subject || ''} ${input.narrative || ''}`);
  const polity = resolvePolityStyle(input.polityKey, `${input.settingStyle || ''} ${input.subject || ''}`);

  const neg = [
    sanitizeHiFiChromaText(input.polityNegativeTokens || polity.negativeTokens || ''),
    HIFI_CHROMA_BASE_NEGATIVE,
  ]
    .filter(Boolean)
    .join(', ');

  const formLine =
    input.omitMasterFormLine && form.id === 'MASTER'
      ? ''
      : `\nFORM: ${form.formTokens}`;

  const renderingBlock = `[RENDERING PROMPT]
RENDERING: ${HIFI_CHROMA_BASE_RENDERING}${formLine}
NEGATIVE PROMPT: ${neg}`;

  let subject = sanitizeHiFiChromaText(input.subject || `${polity.name} tactical asset`);
  let narrative = sanitizeHiFiChromaText(
    input.narrative || 'Grounded operational posture with authentic material wear and diegetic environmental interaction.'
  );
  let settingStyle = sanitizeHiFiChromaText(input.settingStyle || `${polity.settingStyle} (${polity.name})`);
  let context = sanitizeHiFiChromaText(input.context || 'Canonical Tangent SF RP operational framing');
  let atmosphere = sanitizeHiFiChromaText(input.atmosphere || polity.atmosphere);
  const paletteLine = input.palette ? `\nPALETTE: ${sanitizeHiFiChromaText(input.palette)}` : '';
  const archTechLine = input.archTech ? `\nARCH/TECH: ${sanitizeHiFiChromaText(input.archTech)}` : '';

  const buildFull = () => `[CONTENT PROMPT]
SUBJECT: ${subject}
NARRATIVE: ${narrative}

[GUIDANCE PROMPT]
SETTING STYLE: ${settingStyle}
CONTEXT: ${context}${paletteLine}${archTechLine}
ATMOSPHERE: ${atmosphere}

${renderingBlock}`;

  let compiled = buildFull();

  // Deterministically trim variable narrative/context/subject fields without cutting RENDERING or NEGATIVE PROMPT.
  if (compiled.length > maxChars) {
    const fixedShell = buildFull()
      .replace(subject, '')
      .replace(narrative, '')
      .replace(settingStyle, '')
      .replace(context, '')
      .replace(atmosphere, '');
    const budget = Math.max(120, maxChars - fixedShell.length);

    const trimField = (val: string, limit: number) =>
      val.length <= limit ? val : `${val.slice(0, Math.max(8, limit - 3)).trim()}...`;

    const subjLimit = Math.max(60, Math.floor(budget * 0.35));
    const narrLimit = Math.max(40, Math.floor(budget * 0.25));
    const styleLimit = Math.max(40, Math.floor(budget * 0.15));
    const ctxLimit = Math.max(30, Math.floor(budget * 0.12));
    const atmoLimit = Math.max(30, budget - subjLimit - narrLimit - styleLimit - ctxLimit);

    subject = trimField(subject, subjLimit);
    narrative = trimField(narrative, narrLimit);
    settingStyle = trimField(settingStyle, styleLimit);
    context = trimField(context, ctxLimit);
    atmosphere = trimField(atmosphere, atmoLimit);
    compiled = buildFull();
  }

  if (compiled.length > maxChars) {
    const overflow = compiled.length - maxChars;
    subject = subject.length > overflow + 20 ? `${subject.slice(0, subject.length - overflow - 3).trim()}...` : subject.slice(0, 40);
    compiled = buildFull();
  }

  return {
    prompt: compiled,
    form,
    formKey: form.id,
    formLabel: form.label,
    polity,
    polityKey: polity.id,
    polityLabel: polity.name,
    charCount: compiled.length,
    withinProxyLimit: compiled.length < 4000,
  };
}
