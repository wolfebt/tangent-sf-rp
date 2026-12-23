/**
 * @file hifiChromaCompiler.ts
 * @description Centralized 00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE (SSOT v6.310).
 * Implements LAW-36 (in-universe purity & lowercase 'void black'), LAW-37 (12 secular polities + Thorn),
 * and LAW-42 Rev. 2 Tri-Modal HI-FI synthesis (HI-FI INK default General Art, HI-FI SKETCH Technical Line Art,
 * HI-FI CHROMA Painted Realism Cover Art; LAW-55 resolution tokens retired, <4,000 chars).
 * Keeps backwards-compatible HI-FI CHROMA export aliases pointing to the canonical HI-FI INK default definitions.
 */

export const HIFI_INK_BASE_RENDERING =
  'High-definition digital ink, lineless graphic novel aesthetic, hyper-detailed digital painting, volumetric form, deep color blocking, stark chiaroscuro, pure black merged shadows, internal stipple shading, halftone shadow transitions, mixed media digital art, dramatic low key lighting, visible light beams, volumetric fog, intense rim lighting, colored kicker light, realistic anatomy, heavy fabric physics, tailored clothing, cinematic composition, rule of thirds, striking contrast, vivid ink colors, painted shadow shapes, sharp planar forms.';

export const HIFI_INK_BASE_NEGATIVE =
  'photorealism, photography, raw photo, film grain, bokeh, depth of field, 3d render, octane render, outlines, black lines, borders, contour lines, line art, line weight, fuzzy, blurry, messy, watermark, text, anime, traditional cel shaded, flat shading, distorted hands, plastic skin, waxy texture, airbrushed, doll-like, capes, banners, extra fabric, excess cables.';

export const HIFI_INK_MAX_PROMPT_CHARS = 3950;

export type HiFiEngineMode = 'HI_FI_INK' | 'HI_FI_SKETCH' | 'HI_FI_CHROMA';

export const HIFI_SKETCH_BASE_RENDERING =
  'Hyper-detailed ink sketch, fine line art, micron pen illustration, masterwork drawing, precise contour lines, intricate cross-hatching, stipple shading, dynamic line weight, mostly monochrome, black ink on clean paper, subtle selective color accents, architectural precision, traditional media aesthetic, highly detailed draftsmanship, volumetric cross-hatching, expressive ink strokes, clean negative space, technical illustration qualities, crisp line execution.';

export const HIFI_SKETCH_BASE_NEGATIVE =
  'photorealism, photography, raw photo, 3d render, CGI, oil painting, watercolor, lineless, soft shading, airbrushed, blurred, depth of field, out of focus, gradient mesh, flat colors, heavy block shading, smudged, messy lines, scratchy, poorly drawn contours, text, watermark, anime, comic book coloring, cinematic lighting.';

export const HIFI_CHROMA_PAINTED_BASE_RENDERING =
  'Hyper-detailed painted ink, painterly realism, micro fine brush strokes, sharp edges, pure lineless rendering, volumetric form, rich ink medium, dense pigment blocking, striking chiaroscuro, wet-on-dry ink blending, crisp planar forms, vivid color washes, meticulous brushwork, cinematic composition, rule of thirds, dramatic low key lighting, intense rim lighting, sharp texture definition, intricate material layering, deep shadow recesses, mixed media digital painting.';

export const HIFI_CHROMA_PAINTED_BASE_NEGATIVE =
  'outlines, border lines, contour lines, black lines, line art, line weight, hatching, cross-hatching, pen strokes, sketch, cartoon, anime, comic book coloring, 3d render, CGI, photorealism, raw photo, airbrushed, blurred, fuzzy, soft edges, flat colors, heavy block shading, smudged, messy, watermark, text.';

export interface HiFiInkFormSpec {
  id: 'MASTER' | 'CLOSE_UP' | 'CHARACTER_CONCEPT_SHEET' | 'ARCHITECTURAL_ESTABLISHING_SHOT' | 'VEHICLE_MECH_DESIGN' | 'INTERIOR_SPACE';
  legacyPresetKey: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  description: string;
  formTokens: string;
}

export type HiFiChromaFormSpec = HiFiInkFormSpec;

export const HIFI_INK_FORMS: Record<HiFiInkFormSpec['id'], HiFiInkFormSpec> = Object.freeze({
  MASTER: {
    id: 'MASTER',
    legacyPresetKey: 'A',
    label: 'MASTER',
    description: 'Best for standard character-in-environment scenes and narrative keyframes.',
    formTokens: '',
  },
  CLOSE_UP: {
    id: 'CLOSE_UP',
    legacyPresetKey: 'B',
    label: 'CLOSE-UP',
    description: 'Optimized for highlighting micro-textures, complex facial expressions, and advanced material shaders.',
    formTokens:
      'Extreme close-up comic panel, stark facial shadows, intense chiaroscuro, pure black recessed areas, detailed iris color blocking, sharp planar facial structure, heavy fabric folds, graphic texture rendering, deep ink washes, striking eye catchlight, dramatic graphic rim light.',
  },
  CHARACTER_CONCEPT_SHEET: {
    id: 'CHARACTER_CONCEPT_SHEET',
    legacyPresetKey: 'C',
    label: 'CHARACTER CONCEPT SHEET',
    description: 'Designed for asset creation, production pipelines, and character design turnarounds.',
    formTokens:
      'Graphic novel character turnaround sheet showing five distinct views: (full body front view:1.5), (full body back view:1.5), (full body profile side view:1.5), and a detailed (face close-up profile:1.8). The five images should be presented as a clean, highly detailed array on a single sheet, with a minimal flat or graphic gradient background for clarity.',
  },
  ARCHITECTURAL_ESTABLISHING_SHOT: {
    id: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    legacyPresetKey: 'D',
    label: 'ARCHITECTURAL ESTABLISHING SHOT',
    description: 'Ideal for vast environments, cityscapes, interiors, and scale-heavy world-building.',
    formTokens:
      'Dynamic wide establishing panel, extreme 3-point perspective, atmospheric color blocking, deep shadow recesses, graphic silhouette framing, stark architectural geometry, monumental scale, intricate graphic facade details, painted texture mapping, hyper-detailed environment illustration.',
  },
  VEHICLE_MECH_DESIGN: {
    id: 'VEHICLE_MECH_DESIGN',
    legacyPresetKey: 'E',
    label: 'VEHICLE / MECH DESIGN',
    description: 'Engineered to render hard-surface models, industrial designs, and mechanical assets.',
    formTokens:
      'Dynamic action panel or static concept angle (select one), extreme foreshortening, stylized speed/motion effects (if moving), hard-edged metallic reflections, high-contrast surface rendering, graphic grime and oil stains, heavy solid black shadows in mechanical recesses, functional design realism, striking comic book angle.',
  },
  INTERIOR_SPACE: {
    id: 'INTERIOR_SPACE',
    legacyPresetKey: 'F',
    label: 'INTERIOR SPACE',
    description: 'Excellent for showcasing small rooms, environmental clutter, and localized environmental storytelling.',
    formTokens:
      'Dramatic interior panel setting, stark light shafts, graphic dust motes, heavy cast shadows sweeping across room, complex planar occlusion, ambient color blocking, narrative clutter rendered in high contrast, deep ink recesses in corners, expansive framing (select one).',
  },
});

export const HIFI_SKETCH_FORMS: Record<HiFiInkFormSpec['id'], HiFiInkFormSpec> = Object.freeze({
  MASTER: {
    id: 'MASTER',
    legacyPresetKey: 'A',
    label: 'MASTER',
    description: 'Best for standard character-in-environment scenes and narrative keyframes.',
    formTokens: '',
  },
  CLOSE_UP: {
    id: 'CLOSE_UP',
    legacyPresetKey: 'B',
    label: 'CLOSE-UP',
    description: 'Optimized for technical macro facial cross-hatching, fine-liner weights, and stippled details.',
    formTokens:
      'Extreme macro ink details, highly visible pen strokes, intricate facial cross-hatching, dense stippling for core shadows, sharp ink contours, distinct fine-liner weights, detailed eye shading using only lines, subtle single-color marker accent on focal point.',
  },
  CHARACTER_CONCEPT_SHEET: {
    id: 'CHARACTER_CONCEPT_SHEET',
    legacyPresetKey: 'C',
    label: 'CHARACTER CONCEPT SHEET',
    description: 'Designed for sketchbook turnaround plates and anatomical line-art draftsmanship.',
    formTokens:
      'Character design sketchbook page, precise anatomical draftsmanship, turnaround views: (front view ink sketch:1.5), (back view ink sketch:1.5), (side profile ink sketch:1.5), faint construction lines visible, clean white paper background, highly detailed costume line art, organized sketch array.',
  },
  ARCHITECTURAL_ESTABLISHING_SHOT: {
    id: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    legacyPresetKey: 'D',
    label: 'ARCHITECTURAL ESTABLISHING SHOT',
    description: 'Ideal for multi-point perspective architectural drafting plates.',
    formTokens:
      'Architectural ink rendering, traditional multi-point perspective drafting, precise vanishing points, technical drawing style, dense structural cross-hatching, faint wireframe accents, intricate masonry line art, monumental scale conveyed through line density, pure white background.',
  },
  VEHICLE_MECH_DESIGN: {
    id: 'VEHICLE_MECH_DESIGN',
    legacyPresetKey: 'E',
    label: 'VEHICLE / MECH DESIGN',
    description: 'Engineered for industrial pen schematics, wireframe construction, and exploded assemblies.',
    formTokens:
      'Industrial design sketch, technical pen illustration, dynamic perspective, wireframe construction lines, high-contrast mechanical hatching, metallic reflections rendered purely in ink lines, exploded view accents, subtle design marker accent colors (e.g., Copic marker splash).',
  },
  INTERIOR_SPACE: {
    id: 'INTERIOR_SPACE',
    legacyPresetKey: 'F',
    label: 'INTERIOR SPACE',
    description: 'Excellent for spatial perspective line-art interiors and architectural drafting.',
    formTokens:
      'Environmental perspective sketch, complex spatial line art, diegetic lighting rendered via varying hatching density, architectural interior drafting, detailed clutter rendered in pure line work, varying line thickness to simulate depth and atmospheric perspective.',
  },
});

export const HIFI_CHROMA_PAINTED_FORMS: Record<HiFiInkFormSpec['id'], HiFiInkFormSpec> = Object.freeze({
  MASTER: {
    id: 'MASTER',
    legacyPresetKey: 'A',
    label: 'MASTER',
    description: 'Best for painted realism cover art and chapter-opening plates.',
    formTokens: '',
  },
  CLOSE_UP: {
    id: 'CLOSE_UP',
    legacyPresetKey: 'B',
    label: 'CLOSE-UP',
    description: 'Optimized for macro brushwork, wet-on-dry ink washes, and crisp painted textures.',
    formTokens:
      'Extreme macro painting details, highly visible micro fine brush strokes, sharp planar facial structure, stark lighting contrasts, crisp transitions between ink washes, rich pigment density in core shadows, detailed iris color blocking, sharp painted eye catchlight, intricate material textures rendered without lines.',
  },
  CHARACTER_CONCEPT_SHEET: {
    id: 'CHARACTER_CONCEPT_SHEET',
    legacyPresetKey: 'C',
    label: 'CHARACTER CONCEPT SHEET',
    description: 'Designed for painted realism character turnaround plates.',
    formTokens:
      'Painterly character turnaround sheet, precise anatomical proportions, five distinct views: (full body front view:1.5), (full body back view:1.5), (full body profile side view:1.5), and a detailed (face close-up profile:1.8). The five images should be presented as a clean, highly detailed array on a single sheet, with a minimal flat background for clarity.',
  },
  ARCHITECTURAL_ESTABLISHING_SHOT: {
    id: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    legacyPresetKey: 'D',
    label: 'ARCHITECTURAL ESTABLISHING SHOT',
    description: 'Ideal for painted cover-art landscapes and monumental cityscapes.',
    formTokens:
      'Wide establishing environment painting, dynamic multi-point perspective, sharp architectural geometry, monumental scale, pure painted edges, crisp light and shadow separation, intricate painted masonry and facade details, pure ink wash skies, extreme depth achieved through atmospheric color blocking, hyper-detailed environmental realism.',
  },
  VEHICLE_MECH_DESIGN: {
    id: 'VEHICLE_MECH_DESIGN',
    legacyPresetKey: 'E',
    label: 'VEHICLE / MECH DESIGN',
    description: 'Engineered for lineless painted industrial designs and mecha cover plates.',
    formTokens:
      'Dynamic industrial design painting, hard-edged metallic reflections rendered purely with sharp brush strokes, extreme foreshortening, striking high-contrast surface rendering, dense black recesses, painted structural panels without contour lines, highly detailed functional realism, sharp glossy highlights, painted grime and wear.',
  },
  INTERIOR_SPACE: {
    id: 'INTERIOR_SPACE',
    legacyPresetKey: 'F',
    label: 'INTERIOR SPACE',
    description: 'Excellent for painted atmospheric interior plates without contour lines.',
    formTokens:
      'Dramatic interior setting, complex spatial painting, sharp light shafts piercing shadows, crisp diegetic lighting, sharp edge occlusion, heavy cast shadows, rich ambient color blocking, expansive framing, hyper-detailed narrative clutter rendered entirely through painterly brushwork and form rather than line.',
  },
});

export const HIFI_ENGINE_MODES = Object.freeze({
  HI_FI_INK: {
    id: 'HI_FI_INK' as HiFiEngineMode,
    label: 'HI-FI INK',
    subtitle: 'Graphic Novel — General Art (00.03 Default)',
    baseRendering: HIFI_INK_BASE_RENDERING,
    baseNegative: HIFI_INK_BASE_NEGATIVE,
    forms: HIFI_INK_FORMS,
  },
  HI_FI_SKETCH: {
    id: 'HI_FI_SKETCH' as HiFiEngineMode,
    label: 'HI-FI SKETCH',
    subtitle: 'Line Art — Technical Art (00.03 Option)',
    baseRendering: HIFI_SKETCH_BASE_RENDERING,
    baseNegative: HIFI_SKETCH_BASE_NEGATIVE,
    forms: HIFI_SKETCH_FORMS,
  },
  HI_FI_CHROMA: {
    id: 'HI_FI_CHROMA' as HiFiEngineMode,
    label: 'HI-FI CHROMA',
    subtitle: 'Painted Realism — Cover Art (00.03 Option)',
    baseRendering: HIFI_CHROMA_PAINTED_BASE_RENDERING,
    baseNegative: HIFI_CHROMA_PAINTED_BASE_NEGATIVE,
    forms: HIFI_CHROMA_PAINTED_FORMS,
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
    atmosphere: 'Nocturnal rain mist, sharp cyan rim lighting, luminous arcology signage color blocking, void black contrast',
    negativeTokens: 'crude scrap metal, organic chitin, exposed hydraulic hoses',
  },
  ascendancy: {
    id: 'ascendancy',
    name: 'The Ascendancy',
    settingStyle: 'Post-scarcity polyhedral hard-light minimalism, iridescent pearl white and quantum alloy',
    palette: 'Iridescent pearl white, vacuum silver, prismatic sapphire hard-light, void black contrast',
    archTech: 'TL 5 floating polyhedral spires, seamless programmable surfaces, photonic mandala interfaces',
    atmosphere: 'Clean orbital starlight, sharp specular highlights, zero-dust clarity, deep void black shadow',
    negativeTokens: 'oil grime, exposed wiring, scavenged rust, weathered soot',
  },
  coalition: {
    id: 'coalition',
    name: 'The Coalition',
    settingStyle: 'Standardized interstellar federal alloy engineering and modular orbital security doctrine',
    palette: 'Standardized titanium slate, federal sapphire blue optics, brushed aluminum, signal white',
    archTech: 'TL 3-4 modular ceramic-titanium plating, clean orbital hangar bays, standardized tactical HUD telemetry',
    atmosphere: 'Stark orbital bay lighting, balanced key and fill illumination, clean utilitarian staging',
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
    atmosphere: 'Dappled canopy sunbeams, humid spore mist, stark kinetic tension',
    negativeTokens: 'sterile cubic corridors, clunky boxy mecha, heavy industrial smog',
  },
  kitin: {
    id: 'kitin',
    name: 'The Kitin Collective / Riezen',
    settingStyle: 'Genomatrix bio-engineered carapace, resinous neural conduits, and hive-resonant living architecture',
    palette: 'Iridescent scarab chitin, bone ivory, bio-acid chartreuse, void black',
    archTech: 'TL 3-4 grown bio-polymer armor, resinous neural conduits, cellular symbiote weaponry',
    atmosphere: 'Translucent glowing resin color blocking, humid bio-luminescent cavern glow',
    negativeTokens: 'stamped sheet metal, rectilinear glass towers, chrome rivets',
  },
  mekan: {
    id: 'mekan',
    name: 'The Mekan Collective',
    settingStyle: 'Modular synthetic megastructure industrialism, exposed precision servo-frames and cobalt logic cores',
    palette: 'Brushed tungsten, hazard ochre, optical cobalt, anodized graphite',
    archTech: 'TL 4 modular synthetic chassis, fractal heat-sink arrays, orbital foundry gantries',
    atmosphere: 'Cool arc-welder flashes, stark industrial shadows, ionized coolant vapor, void black voids',
    negativeTokens: 'organic flesh, flowing silk robes, botanical overgrowth',
  },
  outworlds: {
    id: 'outworlds',
    name: 'The Outworlds',
    settingStyle: 'Rugged frontier salvage-tech pragmatism, field-repaired ceramic drop-rigs and dusty realism',
    palette: 'Weathered olive drab, desert oxide, faded hazard yellow, scratched gunmetal',
    archTech: 'TL 2-3 field-modified ballistic rifles, patched ceramic plating, modular drop-rigs',
    atmosphere: 'Harsh binary-star dust glare, stark halftone grit, lived-in tactical wear',
    negativeTokens: 'pristine luxury gold, untouched showroom polish, ornate court attire',
  },
  alterian: {
    id: 'alterian',
    name: 'Aeld Providence / Alterian Enclave & Schisms',
    settingStyle: 'Astral bio-crystalline high science fantasy, grown resonant crystal spires and silver-leaf filigree',
    palette: 'Twilight indigo, luminous viridian aether, silver-leaf alloy, opalescent starlight',
    archTech: 'TL 4 / ML 4 harmonic crystal spires, living metallic filigree, zero-seam Resonance conduits',
    atmosphere: 'Bioluminescent mist, soft aurora color blocking, ethereal volumetric beams',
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
    atmosphere: 'Radiant golden light shafts, pristine graphic clarity, solemn monumental chiaroscuro',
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
 * Enforces LAW-36, LAW-42 Rev. 2 & retired LAW-55 hygiene across arbitrary input text before compiling.
 * Preserves canonical Tri-Modal HI-FI mode labels (HI-FI INK, HI-FI SKETCH, HI-FI CHROMA).
 */
export function sanitizeHiFiInkText(input: string): string {
  return String(input || '')
    .replace(/\bvanta\s*black\b/gi, 'void black')
    .replace(/\bvoid\s+black\b/gi, 'void black')
    .replace(/\b(?:4k|8k|16k|32k)\s+raw\s+imagery\b/gi, 'HI-FI INK graphic novel art')
    .replace(/\b(?:4k|8k|16k|32k)\b/gi, '')
    .replace(/\bphotorealistic\s+cinematic\s+art\b/gi, 'lineless graphic novel digital ink')
    .replace(/\braw\s+photography\b/gi, 'lineless graphic novel art')
    .replace(/\bunreal\s+engine\s*5?\b/gi, '')
    .replace(/\bcrisp\b/gi, 'HI-FI INK')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveHiFiEngineMode(modeOrName?: string): HiFiEngineMode {
  const norm = String(modeOrName || '').trim().toUpperCase().replace(/[-\s]+/g, '_');
  if (norm === 'HI_FI_SKETCH' || norm === 'HIFI_SKETCH' || norm === 'SKETCH') return 'HI_FI_SKETCH';
  if (norm === 'HI_FI_CHROMA' || norm === 'HIFI_CHROMA' || norm === 'CHROMA') return 'HI_FI_CHROMA';
  return 'HI_FI_INK';
}

export function resolveHiFiInkForm(formOrPresetKey?: string, contextText = ''): HiFiInkFormSpec {
  const raw = String(formOrPresetKey || '').trim().toUpperCase();
  const byId: Record<string, HiFiInkFormSpec['id']> = {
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
    return HIFI_INK_FORMS[byId[raw]];
  }

  const lower = `${String(formOrPresetKey || '')} ${String(contextText || '')}`.toLowerCase();
  const explicitPreset = lower.match(/\bpreset\s*([a-f])\b/i);
  if (explicitPreset) {
    const matched = byId[explicitPreset[1]?.toUpperCase() || ''];
    return (matched ? HIFI_INK_FORMS[matched] : undefined) ?? HIFI_INK_FORMS.MASTER!;
  }
  if (/\b(concept sheet|turnaround|5-view|five view|orthographic|five-paneled)\b/.test(lower)) {
    return HIFI_INK_FORMS.CHARACTER_CONCEPT_SHEET!;
  }
  if (/\b(portrait|headshot|close-up|closeup|face|macro|sidearm|pistol|relic)\b/.test(lower)) {
    return HIFI_INK_FORMS.CLOSE_UP!;
  }
  if (/\b(mecha|vehicle|starship|walker|bike|chassis|fighter|apc|shuttle)\b/.test(lower)) {
    return HIFI_INK_FORMS.VEHICLE_MECH_DESIGN!;
  }
  if (/\b(interior|cockpit|room|corridor|cabin|bridge|lab|sanctum|chamber)\b/.test(lower)) {
    return HIFI_INK_FORMS.INTERIOR_SPACE!;
  }
  if (/\b(landscape|scenery|establishing|cityscape|planet|vista|exterior|arcology|starport|skyline)\b/.test(lower)) {
    return HIFI_INK_FORMS.ARCHITECTURAL_ESTABLISHING_SHOT!;
  }
  return HIFI_INK_FORMS.MASTER!;
}

export function resolvePolityStyle(polityKeyOrText = '', fallbackText = ''): PolityStyleSpec {
  const key = String(polityKeyOrText || '').trim().toLowerCase();
  const direct = CANONICAL_POLITY_STYLES[key];
  if (direct) {
    return direct;
  }
  const fallback = CANONICAL_POLITY_STYLES.syndicate!;
  if (key === 'impyrium') {
    return (/\bradiant|psycholith\b/i.test(fallbackText)
      ? CANONICAL_POLITY_STYLES.radiant_impyrium
      : CANONICAL_POLITY_STYLES.impyrium_dominion) ?? fallback;
  }

  const combined = `${key} ${String(fallbackText || '').toLowerCase()}`;
  if (/\b(radiant|psycholith)\b/.test(combined)) return CANONICAL_POLITY_STYLES.radiant_impyrium ?? fallback;
  if (/\b(impyrium|dominion)\b/.test(combined)) return CANONICAL_POLITY_STYLES.impyrium_dominion ?? fallback;
  if (/\b(ascendancy)\b/.test(combined)) return CANONICAL_POLITY_STYLES.ascendancy ?? fallback;
  if (/\b(coalition)\b/.test(combined)) return CANONICAL_POLITY_STYLES.coalition ?? fallback;
  if (/\b(dracon|dragon)\b/.test(combined)) return CANONICAL_POLITY_STYLES.dracon ?? fallback;
  if (/\b(entari)\b/.test(combined)) return CANONICAL_POLITY_STYLES.entari ?? fallback;
  if (/\b(auluran|cat|feline)\b/.test(combined)) return CANONICAL_POLITY_STYLES.auluran ?? fallback;
  if (/\b(kitin|riezen|insect|chitin)\b/.test(combined)) return CANONICAL_POLITY_STYLES.kitin ?? fallback;
  if (/\b(mekan|synthetic|automata)\b/.test(combined)) return CANONICAL_POLITY_STYLES.mekan ?? fallback;
  if (/\b(outworld|frontier|mercenary|salvage)\b/.test(combined)) return CANONICAL_POLITY_STYLES.outworlds ?? fallback;
  if (/\b(alterian|aeld|providence|schism)\b/.test(combined)) return CANONICAL_POLITY_STYLES.alterian ?? fallback;
  if (/\b(thorn|ironwood)\b/.test(combined)) return CANONICAL_POLITY_STYLES.thorn ?? fallback;
  return fallback;
}

export interface CompileHiFiInkInput {
  subject: string;
  narrative?: string;
  settingStyle?: string;
  context?: string;
  atmosphere?: string;
  palette?: string;
  archTech?: string;
  formKey?: string;
  engineMode?: HiFiEngineMode | string;
  polityKey?: string;
  polityNegativeTokens?: string;
  omitMasterFormLine?: boolean;
  maxChars?: number;
}

export type CompileHiFiChromaInput = CompileHiFiInkInput;

export interface CompileHiFiInkResult {
  prompt: string;
  engineMode: HiFiEngineMode;
  engineLabel: string;
  form: HiFiInkFormSpec;
  formKey: HiFiInkFormSpec['id'];
  formLabel: string;
  polity: PolityStyleSpec;
  polityKey: string;
  polityLabel: string;
  charCount: number;
  withinProxyLimit: boolean;
}

export type CompileHiFiChromaResult = CompileHiFiInkResult;

/**
 * Deterministically compiles a canonical 00.03 Tri-Modal HI-FI visual prompt (defaulting to HI-FI INK)
 * capped safely below 4,000 characters.
 */
export function compileHiFiInkPrompt(input: CompileHiFiInkInput): CompileHiFiInkResult {
  const maxChars = Math.max(800, Math.min(HIFI_INK_MAX_PROMPT_CHARS, Number(input.maxChars) || HIFI_INK_MAX_PROMPT_CHARS));
  const engineMode = resolveHiFiEngineMode(input.engineMode);
  const modeSpec = HIFI_ENGINE_MODES[engineMode];
  const baseForm = resolveHiFiInkForm(input.formKey, `${input.subject || ''} ${input.narrative || ''}`);
  const form = modeSpec.forms[baseForm.id] || baseForm;
  const polity = resolvePolityStyle(input.polityKey, `${input.settingStyle || ''} ${input.subject || ''}`);

  const neg = [
    sanitizeHiFiInkText(input.polityNegativeTokens || polity.negativeTokens || ''),
    modeSpec.baseNegative,
  ]
    .filter(Boolean)
    .join(', ');

  const formLine = !form.formTokens ? '' : `\nFORM: ${form.formTokens}`;

  const renderingBlock = `[RENDERING PROMPT]
RENDERING: ${modeSpec.baseRendering}${formLine}
NEGATIVE PROMPT: ${neg}`;

  let subject = sanitizeHiFiInkText(input.subject || `${polity.name} tactical asset`);
  let narrative = sanitizeHiFiInkText(
    input.narrative || 'Grounded operational posture with authentic material wear and diegetic environmental interaction.'
  );
  let settingStyle = sanitizeHiFiInkText(input.settingStyle || `${polity.settingStyle} (${polity.name})`);
  let context = sanitizeHiFiInkText(input.context || 'Canonical Tangent SF RP operational framing');
  let atmosphere = sanitizeHiFiInkText(input.atmosphere || polity.atmosphere);
  const paletteLine = input.palette ? `\nPALETTE: ${sanitizeHiFiInkText(input.palette)}` : '';
  const archTechLine = input.archTech ? `\nARCH/TECH: ${sanitizeHiFiInkText(input.archTech)}` : '';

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
    engineMode,
    engineLabel: modeSpec.label,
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

// Backwards-compatible aliases pointing directly to canonical HI-FI INK exports
export const HIFI_CHROMA_BASE_RENDERING = HIFI_INK_BASE_RENDERING;
export const HIFI_CHROMA_BASE_NEGATIVE = HIFI_INK_BASE_NEGATIVE;
export const HIFI_CHROMA_MAX_PROMPT_CHARS = HIFI_INK_MAX_PROMPT_CHARS;
export const HIFI_CHROMA_FORMS = HIFI_INK_FORMS;
export const sanitizeHiFiChromaText = sanitizeHiFiInkText;
export const resolveHiFiChromaForm = resolveHiFiInkForm;
export const compileHiFiChromaPrompt = compileHiFiInkPrompt;
