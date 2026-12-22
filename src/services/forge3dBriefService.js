/**
 * @file forge3dBriefService.js
 * @description Pure ES module (browser + Node CLI safe) compiling canonical Tangent SFRP
 * entities (OmniCortex records, Persona Folio characters, Story Foundry ADE elements)
 * into deterministic `tangent-3d-bridge-v1` `.3d-brief.json` payloads consumed by
 * Blender 5.3.1 (`tangent_forge_brief_runner.py`), FreeCAD, and Unity 6.7 LTS
 * (`Tangent3DAssetForgeWindow` / `SynthesisAssetRegistrySO`).
 *
 * Strictly enforces Unity `v1.1-LAW-62` terminology hygiene on all exported fields so
 * files dropped under `Assets/_Tangent/RawData~/` always pass `ArchitectureAndComplianceTests`.
 */

import { resolveSynthesisDescriptorsForAsset } from '../utils/cortex/cortexSynthesisDescriptors.js';
import {
  ARTIST_STYLE_OPTIONS,
  getArtistStyleById,
  getArtistTemplateById,
  inferTemplateFromContext
} from './artistHubFramework.js';
import {
  resolveVisualProfileId,
  getVisualSlotsForAsset,
  normalizeAssetVisuals,
  buildAssetVisualPrompt,
  buildCloseupConceptPrompt,
  buildSlotConceptPrompt,
  resolve3dAssetForAnyEntity
} from './assetVisualsSchema.js';

export const FORGE_3D_SCHEMA_VERSION = 'tangent-3d-bridge-v1';
export const FORGE_3D_COMPENDIUM_VERSION = 'v1.1-LAW-62';

const UNITY_ART_FOLDERS = Object.freeze({
  Characters: 'Assets/_Tangent/Art/Characters',
  CharacterAttachments: 'Assets/_Tangent/Art/Props/CharacterAttachments',
  Environment: 'Assets/_Tangent/Art/Environment',
  SceneKit: 'Assets/_Tangent/Art/Props/SceneKit',
  Weapons: 'Assets/_Tangent/Art/Props/Weapons',
  Props: 'Assets/_Tangent/Art/Props'
});

const DEFAULT_TRI_BUDGETS = Object.freeze({
  Characters: { lod0: 10000, lod1: 4500, lod2: 1500 },
  CharacterAttachments: { lod0: 1500, lod1: 700, lod2: 250 },
  Environment: { lod0: 2000, lod1: 900, lod2: 300 },
  SceneKit: { lod0: 1500, lod1: 700, lod2: 250 },
  Weapons: { lod0: 2500, lod1: 1000, lod2: 400 },
  Props: { lod0: 1500, lod1: 700, lod2: 250 }
});

/**
 * Normalizes legacy RPG wording to canonical Tangent SFRP v1.1-LAW-62 terminology
 * so Unity RawData~ compliance checks always pass.
 */
export function sanitizeForUnityLaw62(value) {
  if (value === null || value === undefined) return '';
  const text = String(value);
  return text
    .replace(/\bDC\s+(\d+)\b/g, 'CR $1')
    .replace(/\bdc\s+(\d+)\b/g, 'CR $1')
    .replace(/\bCraft\s+DC\b/gi, 'Craft CR')
    .replace(/\bDesign\s+DC\b/gi, 'Design CR')
    .replace(/\b1?d20\b/gi, '2d10')
    .replace(/\bDexterity\b/g, 'Agility')
    .replace(/\bdexterity\b/g, 'agility')
    .replace(/\bDEXTERITY\b/g, 'AGILITY')
    .replace(/\bConstitution\b/g, 'Stamina')
    .replace(/\bconstitution\b/g, 'stamina')
    .replace(/\bCONSTITUTION\b/g, 'STAMINA');
}

/**
 * Recursively strips legacy `*_dc` fields and sanitizes strings in plain JSON-safe objects.
 */
export function sanitizeObjectForUnityLaw62(input) {
  if (input === null || input === undefined) return input;
  if (typeof input === 'string') return sanitizeForUnityLaw62(input);
  if (typeof input !== 'object') return input;
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeObjectForUnityLaw62(item));
  }
  const out = {};
  for (const [key, val] of Object.entries(input)) {
    const lowerKey = key.toLowerCase();
    if (lowerKey === 'craft_dc' || lowerKey === 'design_dc' || lowerKey.endsWith('_dc')) {
      continue;
    }
    const cleanKey = key
      .replace(/Dexterity/g, 'Agility')
      .replace(/Constitution/g, 'Stamina');
    out[cleanKey] = sanitizeObjectForUnityLaw62(val);
  }
  return out;
}

/**
 * Produces a deterministic lowercase `[a-z0-9_]` asset stem matching
 * `tangent_live_unity_bridge.py` naming conventions.
 */
export function slugifyAssetId(raw, prefix = '') {
  const base = String(raw || 'asset')
    .trim()
    .toLowerCase()
    .replace(/\.3d-brief\.json$/i, '')
    .replace(/_lod[0-9]+$/i, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const safeBase = base || 'asset';
  if (!prefix) return safeBase;
  const normPrefix = String(prefix).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  if (!normPrefix) return safeBase;
  if (safeBase.startsWith(`${normPrefix}_`)) return safeBase;
  return `${normPrefix}_${safeBase}`;
}

function getCategoryPrefix(unityCategory, sourceCategory) {
  const src = String(sourceCategory || '').toLowerCase();
  if (unityCategory === 'Weapons' || src.includes('weapon')) return 'wpn';
  if (unityCategory === 'Characters') {
    if (src.includes('species')) return 'sp';
    return 'op';
  }
  if (unityCategory === 'CharacterAttachments') return 'headgear';
  if (unityCategory === 'Environment') return 'env';
  if (unityCategory === 'SceneKit') return 'prop';
  if (src.includes('mecha') || src.includes('vehicle')) return 'mecha';
  if (src.includes('armor')) return 'armor';
  if (src.includes('aug')) return 'aug';
  if (src.includes('faction')) return 'fac';
  return 'prop';
}

function inferScaleMultiplier(record, sourceCategory) {
  const direct = Number(record?.scaleMultiplier ?? record?.scale_multiplier ?? record?.scale);
  if (Number.isFinite(direct) && direct > 0) return direct;

  const sizeBlob = [
    record?.size,
    Array.isArray(record?.size) ? record.size.join(' ') : '',
    record?.species_size,
    record?.footprint,
    record?.fields?.size
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (sizeBlob.includes('gargantuan') || sizeBlob.includes('colossal')) return 4.0;
  if (sizeBlob.includes('huge')) return 3.0;
  if (sizeBlob.includes('large') || String(sourceCategory || '').toLowerCase() === 'mecha') return 2.0;
  if (sizeBlob.includes('small')) return 0.75;
  if (sizeBlob.includes('tiny') || sizeBlob.includes('diminutive')) return 0.5;
  return 1.0;
}

function inferWeaponDimensions(record) {
  const text = `${record?.id || ''} ${record?.name || ''} ${record?.weapon_type || ''} ${record?.classification || ''} ${record?.wielding || ''}`.toLowerCase();
  if (text.includes('pistol') || text.includes('hold-out') || text.includes('sidearm') || text.includes('dart')) {
    return { width: 0.05, depth: 0.26, height: 0.16, plateThicknessInches: 0.25 };
  }
  if (text.includes('sword') || text.includes('saber') || text.includes('blade') || text.includes('axe') || text.includes('melee')) {
    return { width: 0.06, depth: 1.05, height: 0.14, plateThicknessInches: 0.2 };
  }
  if (text.includes('heavy') || text.includes('rail') || text.includes('cannon') || text.includes('launcher')) {
    return { width: 0.14, depth: 1.25, height: 0.30, plateThicknessInches: 0.5 };
  }
  if (text.includes('shotgun') || text.includes('scatter')) {
    return { width: 0.09, depth: 0.92, height: 0.24, plateThicknessInches: 0.35 };
  }
  // Standard carbine / rifle
  return { width: 0.08, depth: 0.85, height: 0.24, plateThicknessInches: 0.35 };
}

/**
 * Parses a character height string (`6'2"`, `6 ft 2 in`, `5'10`, `1.85 m`, `185 cm`)
 * into a clamped metric height in meters (0.3m - 20m), or null if unparseable.
 */
export function parseHeightToMeters(rawHeight) {
  if (rawHeight === null || rawHeight === undefined) return null;
  const text = String(rawHeight).trim();
  if (!text) return null;

  // Prefer metric bracketed conversion if present, e.g. 6'2" [1.88 m]
  const metricMatch = text.match(/(\d+(?:\.\d+)?)\s*(cm|m)\b/i);
  if (metricMatch) {
    const val = parseFloat(metricMatch[1]);
    const unit = metricMatch[2].toLowerCase();
    const meters = unit === 'cm' ? val / 100 : val;
    if (Number.isFinite(meters) && meters >= 0.3 && meters <= 20) {
      return Number(meters.toFixed(2));
    }
  }

  // Imperial feet/inches: 6'2", 6 ft 2 in, 5'10
  const impMatch = text.match(/(\d+)\s*(?:'|ft\.?|feet)\s*(\d+(?:\.\d+)?)?\s*(?:"|in\.?|inches)?/i);
  if (impMatch) {
    const feet = parseFloat(impMatch[1]);
    const inches = impMatch[2] ? parseFloat(impMatch[2]) : 0;
    const meters = (feet * 12 + inches) * 0.0254;
    if (Number.isFinite(meters) && meters >= 0.3 && meters <= 20) {
      return Number(meters.toFixed(2));
    }
  }

  return null;
}

/**
 * Resolves Unity Art folder category, DCC pipeline route, metric bounding dimensions,
 * triangle budgets, and Tangent HiFi shader style for any record.
 */
export function resolveUnityRouting(sourceType, record = {}) {
  const cat = String(sourceType || record?.category || record?.type || 'props').toLowerCase();
  const nameBlob = `${record?.id || ''} ${record?.name || ''} ${record?.title || ''} ${record?.['char-name'] || ''} ${record?.description || ''}`.toLowerCase();
  const scale = inferScaleMultiplier(record, cat);

  let unityCategory = 'Props';
  let recommendedPipeline = 'FreeCAD -> Blender';
  let dimensionsMeters = { width: 1.0, depth: 1.0, height: 1.0, plateThicknessInches: 0.5 };
  let hifiStyle = 'INK';

  if (cat === 'personafolio' || cat === 'persona' || cat === 'character' || cat === 'characters' || cat === 'npc') {
    unityCategory = 'Characters';
    recommendedPipeline = 'Blender Direct';
    const parsedHeight = parseHeightToMeters(record?.['char-height'] || record?.height);
    dimensionsMeters = {
      width: Number((0.75 * scale).toFixed(2)),
      depth: Number((0.45 * scale).toFixed(2)),
      height: parsedHeight !== null ? parsedHeight : Number((1.75 * scale).toFixed(2)),
      plateThicknessInches: 0
    };
  } else if (cat === 'species') {
    unityCategory = 'Characters';
    const isOrganicAlien = /kitin|void|anomaly|shanor|bio|ferren|beast|creature|stalker/.test(nameBlob);
    recommendedPipeline = isOrganicAlien ? 'Tripo -> Blender' : 'Blender Direct';
    dimensionsMeters = {
      width: Number((0.80 * scale).toFixed(2)),
      depth: Number((0.55 * scale).toFixed(2)),
      height: Number((1.80 * scale).toFixed(2)),
      plateThicknessInches: 0
    };
  } else if (cat === 'weaponry' || cat === 'weapons' || cat === 'weapon') {
    unityCategory = 'Weapons';
    recommendedPipeline = 'FreeCAD -> Blender';
    dimensionsMeters = inferWeaponDimensions(record);
  } else if (cat === 'mecha' || cat === 'vehicles' || cat === 'vehicle' || cat === 'starships') {
    unityCategory = 'Props';
    recommendedPipeline = 'FreeCAD -> Blender';
    const factor = scale >= 2.0 ? scale / 2.0 : 1.0;
    dimensionsMeters = {
      width: Number((3.2 * factor).toFixed(2)),
      depth: Number((2.6 * factor).toFixed(2)),
      height: Number((4.2 * factor).toFixed(2)),
      plateThicknessInches: 1.5
    };
  } else if (cat === 'architecture' || cat === 'location' || cat === 'environment' || cat === 'facility' || cat === 'stations') {
    unityCategory = 'Environment';
    recommendedPipeline = 'FreeCAD -> Blender';
    hifiStyle = 'SKETCH';
    dimensionsMeters = { width: 4.0, depth: 4.0, height: 3.2, plateThicknessInches: 2.0 };
  } else if (cat === 'cover' || cat === 'barricade' || cat === 'scenekit' || /barricade|bulkhead|wall|cover|crate/.test(nameBlob)) {
    unityCategory = 'SceneKit';
    recommendedPipeline = 'FreeCAD -> Blender';
    dimensionsMeters = { width: 2.0, depth: 0.35, height: 1.25, plateThicknessInches: 1.0 };
  } else if (cat === 'armoring' || cat === 'armor') {
    if (/helmet|visor|mask|headgear/.test(nameBlob)) {
      unityCategory = 'CharacterAttachments';
      recommendedPipeline = 'Blender Direct';
      dimensionsMeters = { width: 0.24, depth: 0.28, height: 0.28, plateThicknessInches: 0.35 };
    } else if (/shield/.test(nameBlob)) {
      unityCategory = 'Props';
      recommendedPipeline = 'FreeCAD -> Blender';
      dimensionsMeters = { width: 0.72, depth: 0.10, height: 1.15, plateThicknessInches: 0.5 };
    } else {
      unityCategory = 'Props';
      recommendedPipeline = 'FreeCAD -> Blender';
      dimensionsMeters = { width: 0.65, depth: 0.38, height: 0.90, plateThicknessInches: 0.5 };
    }
  } else if (cat === 'augmentations' || cat === 'augmentation') {
    unityCategory = 'Props';
    recommendedPipeline = /gland|bio|symbiote|graft|muscle|heart/.test(nameBlob)
      ? 'Tripo -> Blender'
      : 'FreeCAD -> Blender';
    dimensionsMeters = { width: 0.22, depth: 0.32, height: 0.18, plateThicknessInches: 0.25 };
  } else if (cat === 'factions' || cat === 'faction') {
    unityCategory = 'SceneKit';
    recommendedPipeline = 'Blender Direct';
    hifiStyle = 'SKETCH';
    dimensionsMeters = { width: 1.2, depth: 0.25, height: 1.8, plateThicknessInches: 0.25 };
  }

  return {
    unityCategory,
    unityArtFolder: UNITY_ART_FOLDERS[unityCategory] || UNITY_ART_FOLDERS.Props,
    recommendedPipeline,
    dimensionsMeters,
    triBudget: { ...(DEFAULT_TRI_BUDGETS[unityCategory] || DEFAULT_TRI_BUDGETS.Props) },
    hifiStyle,
    scaleMultiplier: scale
  };
}

function buildCanonicalId(sourceSystem, sourceCategory, record) {
  const sys = String(sourceSystem || 'OmniCortex').toLowerCase();
  const rawId =
    record?.['character-doc-id'] ||
    record?.id ||
    record?.slug ||
    record?.docId ||
    record?.name ||
    record?.title ||
    record?.['char-name'] ||
    'unknown';
  const cleanId = String(rawId).trim().toLowerCase().replace(/[^a-z0-9:_-]+/g, '-').replace(/^-+|-+$/g, '');
  if (sys === 'personafolio' || sys === 'folio') return `folio:${cleanId}`;
  if (sys === 'ade' || sys === 'storyfoundry') {
    const t = String(record?.type || sourceCategory || 'element').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
    return `ade:${t}:${cleanId}`;
  }
  const cat = String(sourceCategory || record?.category || 'item').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  return `omnicortex:${cat}:${cleanId}`;
}

function extractFactionTags(record) {
  const tags = new Set();
  const candidates = [
    record?.faction_id,
    record?.factionId,
    record?.faction,
    record?.affiliation,
    record?.['char-faction'],
    record?.fields?.faction,
    ...(Array.isArray(record?.factions) ? record.factions : []),
    ...(Array.isArray(record?.tags) ? record.tags : [])
  ];
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) {
      tags.add(sanitizeForUnityLaw62(c.trim()));
    }
  }
  if (record?.id && String(record.id).startsWith('faction-')) {
    tags.add(record.id);
  }
  return Array.from(tags).slice(0, 8);
}

function extractSilhouetteKeywords(record, sourceCategory, synthesis) {
  const raw = [
    sourceCategory,
    record?.weapon_type,
    record?.classification,
    record?.frame,
    record?.style,
    record?.domain,
    record?.propulsion,
    record?.clothing,
    record?.['char-species'],
    record?.keywords
  ]
    .filter(Boolean)
    .join(', ');

  const tokens = raw
    .split(/[,;|/]+/)
    .map((t) => sanitizeForUnityLaw62(t.trim()))
    .filter((t) => t && t.length <= 42);

  if (synthesis?.attireText) tokens.push('faction-attire');
  if (synthesis?.architectureText) tokens.push('faction-architecture');
  return Array.from(new Set(tokens)).slice(0, 14);
}

function inferMaterialsPalette(record, sourceCategory) {
  const blob = `${record?.name || ''} ${record?.description || ''} ${record?.special || ''} ${record?.material || ''} ${sourceCategory || ''}`.toLowerCase();
  const palette = [];
  if (blob.includes('void')) palette.push('void black composite');
  if (blob.includes('aramid') || blob.includes('weave')) palette.push('Aramid Ballistic Weave');
  if (blob.includes('titanium') || blob.includes('ceramic')) palette.push('ceramic-titanium armor plate');
  if (blob.includes('laser') || blob.includes('plasma') || blob.includes('energy') || blob.includes('holo')) {
    palette.push('brushed gunmetal housing', 'emissive optic accents');
  }
  if (blob.includes('rha') || blob.includes('steel') || blob.includes('heavy')) {
    palette.push('matte RHA steel', 'industrial hazard trim');
  }
  if (palette.length === 0) {
    palette.push('matte tactical composite', 'anodized alloy trim');
  }
  return Array.from(new Set(palette));
}

function extractTurnaroundPrompt(styleId, templateId, displayName, summary, keywords, materialsPalette) {
  const styleObj = getArtistStyleById(styleId) || ARTIST_STYLE_OPTIONS[0];
  const tplObj = getArtistTemplateById(templateId);
  const modifier = styleObj?.formModifiers?.[templateId] || styleObj?.formModifiers?.master || '';
  const parts = [
    `${displayName} (${tplObj?.fullTitle || 'ASSET SHEET'}).`,
    summary ? sanitizeForUnityLaw62(summary) : '',
    keywords.length ? `Silhouette: ${keywords.join(', ')}.` : '',
    materialsPalette.length ? `Materials: ${materialsPalette.join(', ')}.` : '',
    modifier,
    styleObj?.renderingTokens || ''
  ].filter(Boolean);
  return sanitizeForUnityLaw62(parts.join(' ').replace(/\s+/g, ' ').trim());
}

function extractMechanicalRef(sourceSystem, sourceCategory, record) {
  const sys = String(sourceSystem || 'OmniCortex').toLowerCase();
  if (sys === 'personafolio' || sys === 'folio') {
    const equippedWeapons = Array.isArray(record?.attacks)
      ? record.attacks.map((a) => a?.name || a?.title).filter(Boolean).slice(0, 6)
      : Array.isArray(record?.weaponry)
      ? record.weaponry.map((w) => w?.name || w?.title).filter(Boolean).slice(0, 6)
      : [];
    const equippedArmor = Array.isArray(record?.armoring)
      ? record.armoring.map((a) => a?.name || a?.title).filter(Boolean).slice(0, 4)
      : [];
    return sanitizeObjectForUnityLaw62({
      species: record?.['char-species'] || record?.species || 'Human',
      archetype: record?.['char-concept'] || record?.archetype || '',
      attributes: {
        STR: Number(record?.['attr-strength'] ?? 0) || 0,
        AGI: Number(record?.['attr-agility'] ?? record?.['attr-dexterity'] ?? 0) || 0,
        STA: Number(record?.['attr-stamina'] ?? record?.['attr-constitution'] ?? 0) || 0,
        INT: Number(record?.['attr-intellect'] ?? 0) || 0,
        WIS: Number(record?.['attr-wisdom'] ?? 0) || 0,
        CHA: Number(record?.['attr-charisma'] ?? 0) || 0
      },
      appearance: record?.appearance || '',
      clothing: record?.clothing || record?.['char-style'] || '',
      equippedWeapons,
      equippedArmor
    });
  }

  return sanitizeObjectForUnityLaw62({
    category: sourceCategory || record?.category || '',
    damage: record?.damage || '',
    damageType: record?.damage_type || '',
    range: record?.range || '',
    wielding: record?.wielding || '',
    weaponType: record?.weapon_type || '',
    dr: record?.dr ?? null,
    sp: record?.sp ?? record?.durability ?? null,
    size: record?.size || '',
    frame: record?.frame || '',
    propulsion: record?.propulsion || '',
    stories: record?.stories ?? null,
    craftCr: record?.craft_cr ?? record?.craft_dc ?? null,
    designCr: record?.design_cr ?? record?.design_dc ?? null,
    credits: record?.costs?.credits ?? record?.cost ?? null,
    special: record?.special || ''
  });
}

function buildFirestoreRef(sourceSystem, sourceCategory, record) {
  const sys = String(sourceSystem || 'OmniCortex').toLowerCase();
  if (sys === 'personafolio' || sys === 'folio') {
    return {
      collection: 'personas',
      docId: String(record?.['character-doc-id'] || record?.id || '')
    };
  }
  if (sys === 'ade' || sys === 'storyfoundry') {
    return {
      collection: 'story_elements',
      docId: String(record?.id || '')
    };
  }
  return {
    collection: String(sourceCategory || record?.category || 'omnicortex'),
    docId: String(record?.id || '')
  };
}

/**
 * Compiles a canonical `tangent-3d-bridge-v1` 3D Forge Brief for any OmniCortex record,
 * Persona Folio character sheet, or Story Foundry ADE element.
 */
export function build3dForgeBrief({
  sourceSystem = 'OmniCortex',
  categoryKey = '',
  record = {},
  synthesisContext = null,
  customSynthesis = []
} = {}) {
  const safeRecord = record && typeof record === 'object' ? record : {};
  const sysLower = String(sourceSystem || 'OmniCortex').toLowerCase();
  const normalizedSystem =
    sysLower === 'personafolio' || sysLower === 'folio'
      ? 'PersonaFolio'
      : sysLower === 'ade' || sysLower === 'storyfoundry'
      ? 'ADE'
      : 'OmniCortex';

  const sourceCategory =
    categoryKey ||
    (normalizedSystem === 'PersonaFolio'
      ? 'Persona'
      : safeRecord.category || safeRecord.type || 'props');

  const displayName = sanitizeForUnityLaw62(
    safeRecord.name || safeRecord.title || safeRecord['char-name'] || safeRecord.id || 'Unnamed Asset'
  );

  const rawSummary =
    safeRecord.description ||
    safeRecord.summary ||
    safeRecord.appearance ||
    safeRecord.mechanic ||
    safeRecord.fields?.description ||
    safeRecord.content ||
    '';
  const summary = sanitizeForUnityLaw62(
    String(rawSummary).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  ).slice(0, 360);

  const routingSource = normalizedSystem === 'PersonaFolio' ? 'personafolio' : sourceCategory;
  const routing = resolveUnityRouting(routingSource, safeRecord);
  const rawSlugSource =
    safeRecord.id ||
    safeRecord['character-doc-id'] ||
    safeRecord['char-name'] ||
    safeRecord.name ||
    safeRecord.title ||
    'asset';
  const prefix = getCategoryPrefix(routing.unityCategory, sourceCategory);
  const assetId = slugifyAssetId(rawSlugSource, prefix);
  const canonicalId = buildCanonicalId(normalizedSystem, sourceCategory, safeRecord);

  let synthesis = synthesisContext;
  if (!synthesis) {
    try {
      const colKey = normalizedSystem === 'PersonaFolio' ? 'factions' : String(sourceCategory || '').toLowerCase();
      synthesis = resolveSynthesisDescriptorsForAsset(safeRecord, colKey, customSynthesis);
    } catch {
      synthesis = null;
    }
  }

  const silhouetteKeywords = extractSilhouetteKeywords(safeRecord, sourceCategory, synthesis);
  const materialsPalette = inferMaterialsPalette(safeRecord, sourceCategory);
  const templateId =
    routing.unityCategory === 'Characters'
      ? 'character_concept'
      : routing.unityCategory === 'Environment'
      ? 'architectural'
      : String(sourceCategory).toLowerCase() === 'mecha'
      ? 'vehicle'
      : inferTemplateFromContext({
          name: displayName,
          category: sourceCategory,
          description: summary
        }) || 'master';

  const normalizedVisuals = normalizeAssetVisuals(
    safeRecord.visuals || safeRecord.fields?.visuals || safeRecord.media?.visuals,
    sourceCategory,
    safeRecord
  );
  const visualProfile = resolveVisualProfileId(sourceCategory, safeRecord);
  const profileDef = getVisualSlotsForAsset(sourceCategory, safeRecord);
  const activeStyleId = normalizedVisuals.stylePreset || 'hifi_ink';
  const descriptivePrompt = sanitizeForUnityLaw62(
    normalizedVisuals.descriptivePrompt ||
    buildAssetVisualPrompt({
      sourceSystem: normalizedSystem,
      categoryKey: sourceCategory,
      record: safeRecord,
      styleId: activeStyleId
    })
  );
  const conceptSlots = {};
  for (const slotDef of profileDef.slots) {
    const existingSlot = normalizedVisuals.conceptImages?.[slotDef.id] || {};
    conceptSlots[slotDef.id] = {
      label: existingSlot.label || slotDef.label,
      url: String(existingSlot.url || ''),
      prompt: sanitizeForUnityLaw62(
        existingSlot.prompt ||
        buildSlotConceptPrompt({
          basePrompt: descriptivePrompt,
          slotId: slotDef.id,
          categoryKey: sourceCategory,
          record: safeRecord,
          styleId: activeStyleId
        })
      )
    };
  }
  const closeups = (normalizedVisuals.closeups || []).map((item) => ({
    id: item.id,
    label: item.label,
    url: String(item.url || ''),
    prompt: sanitizeForUnityLaw62(
      item.prompt ||
      buildCloseupConceptPrompt({
        basePrompt: descriptivePrompt,
        closeupLabel: item.label,
        categoryKey: sourceCategory,
        record: safeRecord,
        styleId: activeStyleId
      })
    )
  }));

  const brief = {
    schemaVersion: FORGE_3D_SCHEMA_VERSION,
    compendiumVersion: FORGE_3D_COMPENDIUM_VERSION,
    generatedAtUtc: new Date().toISOString(),
    canonicalId,
    assetId,
    sourceSystem: normalizedSystem,
    sourceCategory: sanitizeForUnityLaw62(String(sourceCategory)),
    displayName,
    summary,
    factionTags: extractFactionTags(safeRecord),
    techLevel: Number(safeRecord.tech_level ?? safeRecord['tech-level'] ?? safeRecord.techLevel ?? safeRecord.tl ?? 0) || 0,
    metaLevel: Number(safeRecord.meta_level ?? safeRecord['meta-level'] ?? safeRecord['magic-level'] ?? safeRecord.metaLevel ?? safeRecord.ml ?? 0) || 0,
    scaleMultiplier: routing.scaleMultiplier,
    unityCategory: routing.unityCategory,
    unityArtFolder: routing.unityArtFolder,
    recommendedPipeline: routing.recommendedPipeline,
    dimensionsMeters: routing.dimensionsMeters,
    triBudget: routing.triBudget,
    hifiStyle: routing.hifiStyle,
    visualSpec: {
      visualProfile,
      stylePreset: activeStyleId,
      descriptivePrompt,
      conceptSlots,
      closeups,
      pipelineLink: normalizedVisuals.model3d,
      silhouetteKeywords,
      materialsPalette,
      crispSynthesisSummary: sanitizeForUnityLaw62(synthesis?.summaryText || ''),
      attireText: sanitizeForUnityLaw62(synthesis?.attireText || ''),
      architectureText: sanitizeForUnityLaw62(synthesis?.architectureText || ''),
      turnaroundPromptHiFiInk: extractTurnaroundPrompt(
        'hifi_ink',
        templateId,
        displayName,
        summary,
        silhouetteKeywords,
        materialsPalette
      ),
      turnaroundPromptHiFiChroma: extractTurnaroundPrompt(
        'hifi_chroma',
        templateId,
        displayName,
        summary,
        silhouetteKeywords,
        materialsPalette
      ),
      turnaroundPromptHiFiSketch: extractTurnaroundPrompt(
        'hifi_sketch',
        templateId,
        displayName,
        summary,
        silhouetteKeywords,
        materialsPalette
      )
    },
    mechanicalRef: extractMechanicalRef(normalizedSystem, sourceCategory, safeRecord),
    firestoreRef: buildFirestoreRef(normalizedSystem, sourceCategory, safeRecord)
  };

  return brief;
}

/**
 * Resolves the best available 3D preview asset (`.glb`) for a Persona Folio character
 * from the shared `tangent-3d-manifest.json`.
 * Priority: explicit `media.model3dUrl` -> exact `folio:<docId>` / `op_<slug>` -> species match.
 */
export function resolve3dAssetForPersona(characterData, manifest) {
  return resolve3dAssetForAnyEntity({
    sourceSystem: 'PersonaFolio',
    categoryKey: 'Persona',
    record: characterData,
    manifest
  });
}

/**
 * Browser-only helper that downloads `<brief.assetId>.3d-brief.json`.
 * Safe to import in Node (returns `{ ok: false, reason }` when DOM is unavailable).
 */
export function download3dForgeBrief(brief) {
  if (!brief || typeof brief !== 'object') {
    return { ok: false, reason: 'missing_brief' };
  }
  const filename = `${brief.assetId || 'tangent_asset'}.3d-brief.json`;
  const payload = JSON.stringify(brief, null, 2);

  if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
    return { ok: false, reason: 'no_dom', filename, bytes: payload.length };
  }

  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { ok: true, filename, bytes: payload.length };
}
