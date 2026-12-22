/**
 * @file assetVisualsSchema.js
 * @description Universal Visuals & Concept Turnaround Schema for Tangent SFRP.
 * Pure ES module (browser + Node CLI safe) shared across:
 *   - OmniCortex DBM / AssetStudio (`formData.visuals`)
 *   - Story Foundry ADE Element Forge (`fields.visuals`)
 *   - Persona Folio MediaTab (`media.visuals`)
 *   - Blender 5.3.1 / Unity 6.7 LTS Forge Briefs (`visualSpec`)
 */

import { resolveSynthesisDescriptorsForAsset } from '../utils/cortex/cortexSynthesisDescriptors.js';
import { ARTIST_STYLE_OPTIONS, getArtistStyleById } from './artistHubFramework.js';

export const VISUAL_SLOT_IDS = Object.freeze(['front', 'back', 'side', 'detail']);
export const CHARACTER_VISUAL_SLOT_IDS = Object.freeze(['front', 'back', 'side_left', 'side_right', 'detail']);

export const PIPELINE_3D_STATUS_OPTIONS = Object.freeze([
  { id: 'not_started', label: 'Not Started' },
  { id: 'concept_ready', label: 'Concept Ready' },
  { id: 'in_modeling', label: 'In Modeling' },
  { id: 'rigged', label: 'Rigged' },
  { id: 'glb_linked', label: 'GLB Linked' },
  { id: 'unity_ready', label: 'Unity Ready' }
]);

const VALID_PIPELINE_3D_STATUSES = new Set(PIPELINE_3D_STATUS_OPTIONS.map((o) => o.id));
const VALID_STYLE_PRESETS = new Set(['hifi_ink', 'hifi_sketch', 'hifi_chroma']);

export const RIG_PROFILE_OPTIONS = Object.freeze([
  'Humanoid',
  'Non-Humanoid',
  'Synthetic',
  'Mecha / Vehicle',
  'Prop / Static'
]);

export const DEFAULT_CLOSEUP_PRESETS = Object.freeze({
  character_species: Object.freeze([
    'Face & Optics',
    'Outfit / Armor & Insignia',
    'Cybernetics / Augmentations',
    'Signature Weapon / Prop'
  ]),
  equipment_gear: Object.freeze([
    'Material / Surface Macro',
    'Mechanism / Emblem Close-Up'
  ]),
  vehicle_mecha: Object.freeze([
    'Material / Surface Macro',
    'Mechanism / Emblem Close-Up'
  ]),
  architecture_area: Object.freeze([
    'Material / Surface Macro',
    'Mechanism / Emblem Close-Up'
  ])
});

export const VISUAL_SLOT_PROFILES = Object.freeze({
  character_species: {
    id: 'character_species',
    label: 'Character / Species Turnaround',
    slots: [
      {
        id: 'front',
        label: 'Front View',
        shortLabel: 'FRONT',
        aspectHint: '3:4',
        guidance: 'Full-body orthographic front view, standing upright in a neutral A-pose, centered on a clean solid light-neutral background, head-to-toe proportions clear for 3D modeling and rigging.'
      },
      {
        id: 'back',
        label: 'Back View',
        shortLabel: 'BACK',
        aspectHint: '3:4',
        guidance: 'Full-body orthographic rear view, standing upright in the same neutral A-pose, showing back of head, hair/collar, attire, carried gear, and clean head-to-toe silhouette.'
      },
      {
        id: 'side_left',
        label: 'Left Side Profile',
        shortLabel: 'SIDE L',
        aspectHint: '3:4',
        guidance: 'Full-body orthographic left side profile in neutral upright posture, capturing head profile, torso depth, attire layers, and footwear clearance.'
      },
      {
        id: 'side_right',
        label: 'Right Side Profile',
        shortLabel: 'SIDE R',
        aspectHint: '3:4',
        guidance: 'Full-body orthographic right side profile in neutral upright posture, showing asymmetric attire, gear, holsters, or equipment.'
      },
      {
        id: 'detail',
        label: 'Face / Primary Close-Up',
        shortLabel: 'FACE',
        aspectHint: '1:1',
        guidance: 'Close-up head-and-shoulders portrait emphasizing facial features, expression, eyes, hair, collar, and surface material details.'
      }
    ]
  },
  equipment_gear: {
    id: 'equipment_gear',
    label: 'Equipment / Gear / Weapon / Aug',
    slots: [
      {
        id: 'front',
        label: 'Front / Hero 3/4',
        shortLabel: 'HERO',
        aspectHint: '4:3',
        guidance: 'Clear 3/4 hero orthographic render establishing overall silhouette, proportions, and materials.'
      },
      {
        id: 'back',
        label: 'Back / Reverse View',
        shortLabel: 'BACK',
        aspectHint: '4:3',
        guidance: 'Opposite/reverse elevation showing rear housing, mounting points, straps, and power cells.'
      },
      {
        id: 'side',
        label: 'Side Orthographic Profile',
        shortLabel: 'SIDE',
        aspectHint: '16:9',
        guidance: 'Flat side orthographic schematic suitable for CAD / FreeCAD dimensional tracing.'
      },
      {
        id: 'detail',
        label: 'Mechanism / Close Detail',
        shortLabel: 'DETAIL',
        aspectHint: '1:1',
        guidance: 'Close-up macro of receiver, optic, emitter, edge geometry, weave texture, or cybernetic interface.'
      }
    ]
  },
  vehicle_mecha: {
    id: 'vehicle_mecha',
    label: 'Vehicle / Mecha / Starship',
    slots: [
      {
        id: 'front',
        label: 'Front Elevation',
        shortLabel: 'FRONT',
        aspectHint: '16:9',
        guidance: 'Orthographic front elevation emphasizing hull armor, cockpit/sensor face, and stance width.'
      },
      {
        id: 'back',
        label: 'Rear / Thrusters',
        shortLabel: 'REAR',
        aspectHint: '16:9',
        guidance: 'Orthographic rear elevation detailing thrusters, exhaust vents, reactor housing, and cargo hatches.'
      },
      {
        id: 'side',
        label: 'Side Profile Elevation',
        shortLabel: 'SIDE',
        aspectHint: '16:9',
        guidance: 'Orthographic side profile showing chassis length, actuators, wheels/legs/wings, and hardpoints.'
      },
      {
        id: 'detail',
        label: 'Cockpit / Hardpoint Detail',
        shortLabel: 'DETAIL',
        aspectHint: '1:1',
        guidance: 'Close-up industrial detail of cockpit glass, turret mount, plating seams, and decals.'
      }
    ]
  },
  architecture_area: {
    id: 'architecture_area',
    label: 'Architecture / Environment / Area',
    slots: [
      {
        id: 'front',
        label: 'Establishing Exterior / Keyframe',
        shortLabel: 'ESTABLISHING',
        aspectHint: '16:9',
        guidance: 'Wide establishing vista defining architectural geometry, scale cues, atmosphere, and lighting.'
      },
      {
        id: 'back',
        label: 'Reverse / Rear Elevation',
        shortLabel: 'REVERSE',
        aspectHint: '16:9',
        guidance: 'Opposite/rear perspective capturing approaches, docks, support buttresses, and perimeter terrain.'
      },
      {
        id: 'side',
        label: 'Side / Cross-Section / Plan',
        shortLabel: 'PLAN / SIDE',
        aspectHint: '16:9',
        guidance: 'Side elevation, cutaway cross-section, or tactical floorplan aligning modular grid proportions.'
      },
      {
        id: 'detail',
        label: 'Interior / Focal Detail',
        shortLabel: 'INTERIOR',
        aspectHint: '16:9',
        guidance: 'Close interior or focal-zone keyframe highlighting materials, signage, lighting shafts, and cover props.'
      }
    ]
  }
});

const NON_VISUAL_CATEGORIES = new Set([
  'rules',
  'rule',
  'skills',
  'skill',
  'disadvantages',
  'disadvantage',
  'hindrances',
  'conditions',
  'condition',
  'maneuvers',
  'maneuver',
  'modifiers',
  'modifier',
  'damage_types',
  'damage_type',
  'prerequisite',
  'availability',
  'critical_effect',
  'critical_success_effect',
  'critical_failure_effect',
  'effect',
  'range',
  'resistance',
  'target',
  'mode'
]);

function sanitizeLaw62(value) {
  if (value === null || value === undefined) return '';
  return String(value)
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

function slugifyToken(raw, prefix = '') {
  const base = String(raw || 'asset')
    .trim()
    .toLowerCase()
    .replace(/\.3d-brief\.json$/i, '')
    .replace(/_lod[0-9]+$/i, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'asset';
  if (!prefix) return base;
  const p = String(prefix).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  if (!p || base.startsWith(`${p}_`)) return base;
  return `${p}_${base}`;
}

/**
 * Returns true if the given category / record benefits from visual concept slots & 3D preview.
 */
export function isVisualizableCategory(categoryKey, record = null) {
  const cat = String(categoryKey || record?.fields?.propertySubcategory || record?.category || record?.type || '')
    .trim()
    .toLowerCase();
  if (!cat) return true;
  if (NON_VISUAL_CATEGORIES.has(cat)) return false;
  return true;
}

/**
 * Maps any OmniCortex category, ADE element type, or Persona Folio record to one of the
 * 4 canonical visual slot profiles.
 */
export function resolveVisualProfileId(categoryKey, record = null) {
  const cat = [
    categoryKey,
    record?.fields?.propertySubcategory,
    record?.propertySubcategory,
    record?.category,
    record?.type
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (
    /mecha|vehicle|starship|shuttle|gunship|tank|walker|craft|ship|rover|vessel/.test(cat)
  ) {
    return 'vehicle_mecha';
  }

  if (
    /architecture|setting|location|scene|area|environment|world|planet|station|facility|habitat|faction|district|interior|region|sector|building/.test(cat)
  ) {
    return 'architecture_area';
  }

  if (
    /weapon|armor|armoring|augment|cyber|gear|equipment|item|tech|technology|shield|device|prop|tool|property|other/.test(cat)
  ) {
    return 'equipment_gear';
  }

  // Default for Persona, Species, NPC, Modular Characters, Bestiary, Companions
  return 'character_species';
}

export function getVisualSlotsForAsset(categoryKey, record = null) {
  const profileId = resolveVisualProfileId(categoryKey, record);
  return VISUAL_SLOT_PROFILES[profileId] || VISUAL_SLOT_PROFILES.character_species;
}

/**
 * Normalizes any raw `visuals` object (partial, missing, or legacy) into the canonical schema.
 */
export function normalizeAssetVisuals(rawVisuals, categoryKey, record = null) {
  const profile = getVisualSlotsForAsset(categoryKey, record);
  const src = rawVisuals && typeof rawVisuals === 'object' ? rawVisuals : {};
  const rawConcepts = src.conceptImages && typeof src.conceptImages === 'object' ? src.conceptImages : {};
  const conceptImages = {};

  for (const slot of profile.slots) {
    let incoming = rawConcepts[slot.id];
    // Backward-compatible legacy migration: character `side` -> `side_left` when `side_left` is empty
    const incomingUrl = typeof incoming === 'string'
      ? incoming
      : (incoming && typeof incoming === 'object' ? String(incoming.url || '') : '');
    if (slot.id === 'side_left' && !incomingUrl.trim() && rawConcepts.side) {
      incoming = rawConcepts.side;
    }
    const url = typeof incoming === 'string'
      ? incoming
      : (incoming && typeof incoming === 'object' ? String(incoming.url || '') : '');
    const label = incoming && typeof incoming === 'object' && incoming.label
      ? String(incoming.label)
      : slot.label;
    const prompt = incoming && typeof incoming === 'object' && incoming.prompt
      ? sanitizeLaw62(incoming.prompt)
      : '';
    const byteSize = incoming && typeof incoming === 'object' ? (Number(incoming.byteSize || 0) || 0) : 0;
    const storagePath = incoming && typeof incoming === 'object' ? String(incoming.storagePath || '').trim() : '';
    conceptImages[slot.id] = { url: url.trim(), label, prompt, byteSize, storagePath };
  }

  const rawCloseups = Array.isArray(src.closeups) ? src.closeups : [];
  const closeups = rawCloseups
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => ({
      id: String(item.id || `closeup_${idx + 1}`).trim(),
      label: String(item.label || `Close-Up #${idx + 1}`).trim(),
      url: String(item.url || '').trim(),
      prompt: sanitizeLaw62(item.prompt || ''),
      byteSize: Number(item.byteSize || 0) || 0,
      storagePath: String(item.storagePath || '').trim()
    }));

  const rawModel = src.model3d && typeof src.model3d === 'object' ? src.model3d : {};
  const glbUrl = String(rawModel.glbUrl || '').trim();
  const resolvedProfileId = src.profile && VISUAL_SLOT_PROFILES[src.profile] ? src.profile : profile.id;
  const pipelineStatus = VALID_PIPELINE_3D_STATUSES.has(rawModel.pipelineStatus)
    ? rawModel.pipelineStatus
    : (glbUrl ? 'glb_linked' : 'not_started');

  return {
    profile: resolvedProfileId,
    stylePreset: VALID_STYLE_PRESETS.has(src.stylePreset) ? src.stylePreset : 'hifi_ink',
    descriptivePrompt: sanitizeLaw62(src.descriptivePrompt || record?.image_prompt || ''),
    conceptImages,
    closeups,
    model3d: {
      pipelineStatus,
      assetId: String(rawModel.assetId || '').trim(),
      glbUrl,
      storagePath: String(rawModel.storagePath || '').trim(),
      byteSize: Number(rawModel.byteSize || 0) || 0,
      sourceBlendPath: String(rawModel.sourceBlendPath || '').trim(),
      unityFbxPath: String(rawModel.unityFbxPath || '').trim(),
      unityPrefabPath: String(rawModel.unityPrefabPath || '').trim(),
      rigProfile: String(rawModel.rigProfile || (resolvedProfileId === 'character_species' ? 'Humanoid' : 'Prop / Static')).trim(),
      scaleMeters: Number(rawModel.scaleMeters || 0) || 0,
      lod0Triangles: Number(rawModel.lod0Triangles || 0) || 0,
      pipelineNotes: sanitizeLaw62(rawModel.pipelineNotes || '')
    }
  };
}

export function describeTechEra(tl) {
  const n = Number(tl);
  if (tl === undefined || tl === null || tl === '' || Number.isNaN(n)) return '';
  if (n <= 0) return 'primitive natural hide, stone, and bone construction';
  if (n === 1) return 'forged bronze and iron with woven cloth';
  if (n === 2) return 'tailored leather, wool, and brass fittings';
  if (n === 3) return 'modern-to-near-future practical woven textiles, tailored outerwear, polymer, and brushed metal';
  if (n === 4) return 'sleek interplanetary technical textiles and matte composite trim';
  return 'refined ultra-advanced sculpted alloy and seamless fabrics';
}

export function isBaselineHumanSpecies(rawSpecies) {
  const s = String(rawSpecies || '').trim();
  if (!s || /^not\s*selected$|^none$/i.test(s)) return true;
  if (/\bhumans?\b/i.test(s) && !/synth|android|cyber|mutant|hybrid|aelar|alien|reptil|insect/i.test(s)) {
    return true;
  }
  return false;
}

function extractEquippedNames(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const item of list) {
    if (!item || (typeof item === 'object' && item.stowed)) continue;
    const raw = typeof item === 'object' ? (item.name || item.title || '') : String(item);
    const clean = sanitizeLaw62(String(raw || '').trim());
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= 4) break;
  }
  return out;
}

function getTurnaroundRenderingTokens(styleObj, isTurnaround = true) {
  const base = String(styleObj?.renderingTokens || '').trim().replace(/\.+$/, '');
  if (!isTurnaround) return base;
  const stripClauses = [
    'cinematic composition',
    'rule of thirds',
    'dramatic low key lighting',
    'visible light beams',
    'volumetric fog',
    'pure black merged shadows',
    'intense rim lighting',
    'colored kicker light'
  ];
  const parts = base
    .split(',')
    .map((p) => p.trim())
    .filter((p) => p && !stripClauses.includes(p.toLowerCase()));
  parts.push(
    'even neutral studio lighting',
    'clean flat light-neutral turnaround backdrop',
    'unobstructed full silhouette',
    'consistent proportions for 3D modeling reference'
  );
  return parts.join(', ');
}

function buildSubjectAvoidClause(profileId, record = {}) {
  const safe = record && typeof record === 'object' ? record : {};
  if (profileId === 'character_species') {
    const rawSpecies = String(safe['char-species'] || safe.species || safe.fields?.species || '').trim();
    if (isBaselineHumanSpecies(rawSpecies)) {
      const hasAugs = Array.isArray(safe.augmentations) && safe.augmentations.length > 0;
      const armorNames = extractEquippedNames([
        ...(Array.isArray(safe.armors) ? safe.armors : []),
        ...(Array.isArray(safe.armoring) ? safe.armoring : []),
        ...(Array.isArray(safe['property-armoring']) ? safe['property-armoring'] : [])
      ]);
      const hasArmor = armorNames.length > 0;
      return `Avoid: alien features, reptilian or insectoid anatomy, extra arms, extra limbs, tail, claws, horns, monster face${hasAugs ? '' : ', unrequested cybernetics, chest monitors, breathing tubes'}${hasArmor ? '' : ', full-face helmet or respirator mask'}, dramatic fog, heavy black shadow obscuring details, background clutter, text, watermark.`;
    }
  }
  return 'Avoid: extra limbs, distorted proportions, dramatic fog obscuring silhouette, background clutter, text, watermark.';
}

/**
 * Deterministically synthesizes a rich, LAW-62-sanitized descriptive visual prompt for any asset,
 * grounded in species anatomy, actual equipped gear, and plain visual era language.
 */
export function buildAssetVisualPrompt({
  sourceSystem = 'OmniCortex',
  categoryKey = '',
  record = {},
  styleId = 'hifi_ink'
} = {}) {
  const safe = record && typeof record === 'object' ? record : {};
  const profile = getVisualSlotsForAsset(categoryKey, safe);
  const name = sanitizeLaw62(safe.name || safe.title || safe['char-name'] || safe.id || 'Unnamed Asset');

  const cleanText = (val, maxLen = 260) =>
    sanitizeLaw62(String(val || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, maxLen);

  const ignoreSentinel = (val, pattern) => {
    const s = String(val || '').trim();
    if (!s || (pattern && pattern.test(s))) return '';
    return s;
  };

  if (profile.id === 'character_species') {
    const rawSpecies = ignoreSentinel(safe['char-species'] || safe.species || safe.fields?.species, /^not\s*selected$|^none$/i);
    const isHuman = isBaselineHumanSpecies(rawSpecies);
    const gender = ignoreSentinel(safe['char-gender'] || safe.gender, /^unspecified$|^none$|^not\s*selected$/i);
    const age = cleanText(safe['char-age'] || safe.age, 40);
    const height = cleanText(safe['char-height'] || safe.height, 40);
    const weight = cleanText(safe['char-weight'] || safe.weight, 40);
    const concept = cleanText(safe['char-concept'], 120);
    const archetype = ignoreSentinel(safe['char-archetype'], /^custom$|^not\s*selected$|^none$/i);
    const occupation = ignoreSentinel(safe['char-occu'], /^not\s*selected$|^none$/i);
    const origin = ignoreSentinel(safe['char-origin'], /^not\s*selected$|^none$/i);
    const faction = ignoreSentinel(safe['char-faction'], /^independent$|^not\s*selected$|^none$/i);
    const appearance = cleanText(safe.appearance, 280);
    const attire = cleanText(safe.clothing || safe['char-style'], 220);
    const summary = cleanText(safe.description || safe.summary || safe.fields?.description || safe.content, 260);
    const techLevel = safe.tech_level ?? safe['tech-level'] ?? safe.tl;
    const eraText = describeTechEra(techLevel);

    const armorNames = extractEquippedNames([
      ...(Array.isArray(safe.armors) ? safe.armors : []),
      ...(Array.isArray(safe.armoring) ? safe.armoring : []),
      ...(Array.isArray(safe['property-armoring']) ? safe['property-armoring'] : [])
    ]);
    const weaponNames = extractEquippedNames([
      ...(Array.isArray(safe.weapons) ? safe.weapons : []),
      ...(Array.isArray(safe.weaponry) ? safe.weaponry : []),
      ...(Array.isArray(safe['property-weaponry']) ? safe['property-weaponry'] : []),
      ...(Array.isArray(safe.attacks) ? safe.attacks : [])
    ]);
    const augNames = extractEquippedNames(safe.augmentations);

    const demographics = [
      gender ? `(${gender})` : '',
      age ? `, age ${age}` : ''
    ].join('');

    const lead = isHuman
      ? `Character design of ${name}, an anatomically baseline human${demographics ? ` ${demographics.trim()}` : ''}: normal human face and head, natural human skin and proportions, two arms, two legs, bareheaded unless wearing headgear.`
      : `Character design of ${name}, a ${sanitizeLaw62(rawSpecies)}${demographics ? ` ${demographics.trim()}` : ''}.`;

    const roleBits = [
      height ? `Height: ${height}` : '',
      weight ? `Weight: ${weight}` : '',
      concept ? `Concept: ${concept}` : '',
      occupation ? `Role: ${sanitizeLaw62(occupation)}` : '',
      archetype ? `Archetype: ${sanitizeLaw62(archetype)}` : '',
      origin ? `Origin: ${sanitizeLaw62(origin)}` : '',
      faction ? `Faction: ${sanitizeLaw62(faction)}` : ''
    ].filter(Boolean);

    const appearanceBits = [];
    if (appearance) appearanceBits.push(`Appearance: ${appearance}`);
    if (attire) appearanceBits.push(`Attire: ${attire}`);
    if (armorNames.length > 0) appearanceBits.push(`Equipped Armor: ${armorNames.join(', ')}`);
    if (weaponNames.length > 0) appearanceBits.push(`Carried Weapons: ${weaponNames.join(', ')}`);
    if (augNames.length > 0) appearanceBits.push(`Visible Augmentations: ${augNames.join(', ')}`);
    if (!attire && armorNames.length === 0) {
      appearanceBits.push(
        `Wearing practical tailored everyday field clothing (${eraText || 'modern utilitarian fabrics and leather'}), no heavy battle armor, bareheaded with clearly visible face and hair`
      );
    }

    let synthBits = [];
    if (faction) {
      try {
        const colKey = String(sourceSystem).toLowerCase() === 'personafolio'
          ? 'factions'
          : String(categoryKey || safe.category || '').toLowerCase();
        const synthesis = resolveSynthesisDescriptorsForAsset(safe, colKey);
        synthBits = [
          synthesis?.summaryText,
          synthesis?.attireText,
          synthesis?.architectureText
        ].filter(Boolean).map((s) => sanitizeLaw62(s));
      } catch {
        synthBits = [];
      }
    }

    const segments = [
      lead,
      roleBits.length ? `${roleBits.join(' | ')}.` : '',
      appearanceBits.length ? `${appearanceBits.join('. ')}.` : '',
      summary && summary !== appearance ? `${summary}` : '',
      eraText ? `Visual era: ${eraText}.` : '',
      synthBits.length ? synthBits.join(' ') : ''
    ].filter(Boolean);

    return sanitizeLaw62(segments.join(' ').replace(/\s+/g, ' ').trim());
  }

  // Non-character assets (equipment_gear, vehicle_mecha, architecture_area)
  const rawDesc =
    safe.description ||
    safe.summary ||
    safe.appearance ||
    safe.fields?.description ||
    safe.content ||
    safe.mechanic ||
    '';
  const cleanDesc = cleanText(rawDesc, 320);

  let synthesis = null;
  try {
    const colKey = String(categoryKey || safe.category || '').toLowerCase();
    synthesis = resolveSynthesisDescriptorsForAsset(safe, colKey);
  } catch {
    synthesis = null;
  }

  const traits = [];
  if (safe.weapon_type || safe.classification) traits.push(`Type: ${safe.weapon_type || safe.classification}`);
  if (safe.wielding) traits.push(`Handling: ${safe.wielding}`);
  if (safe.frame) traits.push(`Frame: ${safe.frame}`);
  if (safe.size && typeof safe.size === 'string') traits.push(`Size: ${safe.size}`);
  if (safe.style) traits.push(`Architectural Style: ${safe.style}`);
  if (safe.domain) traits.push(`Domain: ${safe.domain}`);
  if (safe.propulsion) traits.push(`Propulsion: ${safe.propulsion}`);
  if (safe.clothing || safe['char-style']) traits.push(`Attire: ${safe.clothing || safe['char-style']}`);
  const techLevel = safe.tech_level ?? safe['tech-level'] ?? safe.tl;
  const eraText = describeTechEra(techLevel);
  if (eraText) traits.push(`Visual era: ${eraText}`);

  const synthBits = [
    synthesis?.summaryText,
    synthesis?.attireText,
    synthesis?.architectureText
  ].filter(Boolean).map((s) => sanitizeLaw62(s));

  const segments = [
    `${name} — ${profile.label}.`,
    cleanDesc,
    traits.length ? `${traits.join(' | ')}.` : '',
    synthBits.length ? synthBits.join(' ') : ''
  ].filter(Boolean);

  return sanitizeLaw62(segments.join(' ').replace(/\s+/g, ' ').trim());
}

/**
 * Generates a focused concept-art prompt for a specific turnaround view slot.
 */
export function buildSlotConceptPrompt({
  basePrompt = '',
  slotId = 'front',
  categoryKey = '',
  record = {},
  styleId = 'hifi_ink'
} = {}) {
  const profile = getVisualSlotsForAsset(categoryKey, record);
  const lookupId = slotId === 'side' && profile.id === 'character_species' ? 'side_left' : slotId;
  const slot = profile.slots.find((s) => s.id === lookupId) || profile.slots[0];
  const styleObj = getArtistStyleById(styleId) || ARTIST_STYLE_OPTIONS[0];
  const core = sanitizeLaw62(
    String(basePrompt || '').trim() || buildAssetVisualPrompt({ categoryKey, record, styleId })
  );
  const isTurnaround = slot.id !== 'detail';
  const rendering = getTurnaroundRenderingTokens(styleObj, isTurnaround);
  const avoidClause = buildSubjectAvoidClause(profile.id, record);
  return sanitizeLaw62(
    `${core} View: ${slot.label} (${slot.aspectHint}). ${slot.guidance} Style (${styleObj.name}): ${rendering}. ${avoidClause}`
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * Generates a focused macro/close-up concept-art prompt for an expandable close-up card.
 */
export function buildCloseupConceptPrompt({
  basePrompt = '',
  closeupLabel = 'Close-Up Detail',
  categoryKey = '',
  record = {},
  styleId = 'hifi_ink'
} = {}) {
  const profile = getVisualSlotsForAsset(categoryKey, record);
  const styleObj = getArtistStyleById(styleId) || ARTIST_STYLE_OPTIONS[0];
  const core = sanitizeLaw62(
    String(basePrompt || '').trim() || buildAssetVisualPrompt({ categoryKey, record, styleId })
  );
  const safeLabel = sanitizeLaw62(String(closeupLabel || 'Close-Up Detail').trim());
  const rendering = getTurnaroundRenderingTokens(styleObj, false);
  const avoidClause = buildSubjectAvoidClause(profile.id, record);
  const framing = `View: Macro Close-Up — ${safeLabel} (1:1). Crisp orthographic detail reference highlighting surface texture, seams, optics, insignia, and construction materials for 3D texturing & sculpting.`;
  return sanitizeLaw62(
    `${core} ${framing} Style (${styleObj.name}): ${rendering}. ${avoidClause}`
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * Computes turnaround & 3D pipeline readiness metrics for concept sheet UI & placeholders.
 */
export function computeConceptReadiness(rawVisuals, categoryKey, record = null) {
  const profile = getVisualSlotsForAsset(categoryKey, record);
  const normalized = normalizeAssetVisuals(rawVisuals, categoryKey, record);
  const slotsStatus = profile.slots.map((slot) => {
    const filled = Boolean(normalized.conceptImages?.[slot.id]?.url);
    return {
      id: slot.id,
      label: slot.label,
      shortLabel: slot.shortLabel,
      filled
    };
  });
  const filledTurnaroundCount = slotsStatus.filter((s) => s.filled).length;
  const totalTurnaroundCount = slotsStatus.length;
  const closeupCount = (normalized.closeups || []).filter((c) => Boolean(c?.url)).length;
  const missingLabels = slotsStatus.filter((s) => !s.filled).map((s) => s.shortLabel);
  const m = normalized.model3d || {};
  const hasGlb = Boolean(
    m.glbUrl || record?.media?.model3dUrl || record?.model3dUrl
  );
  const hasPipelinePaths = Boolean(m.sourceBlendPath || m.unityFbxPath || m.unityPrefabPath);
  const percent = totalTurnaroundCount > 0
    ? Math.round((filledTurnaroundCount / totalTurnaroundCount) * 100)
    : 0;

  return {
    filledTurnaroundCount,
    totalTurnaroundCount,
    closeupCount,
    hasGlb,
    hasPipelinePaths,
    percent,
    slotsStatus,
    missingLabels
  };
}

/**
 * Universal 3D preview resolver for Persona Folio, OmniCortex records, and ADE elements.
 * Priority: explicit `visuals.model3d.glbUrl` / `media.model3dUrl` -> exact `canonicalId` ->
 * exact `assetId` -> Persona species fallback.
 */
export function resolve3dAssetForAnyEntity({
  sourceSystem = 'OmniCortex',
  categoryKey = '',
  record = {},
  manifest = null
} = {}) {
  const safe = record && typeof record === 'object' ? record : {};
  const explicitUrl = String(
    safe?.visuals?.model3d?.glbUrl ||
    safe?.fields?.visuals?.model3d?.glbUrl ||
    safe?.media?.visuals?.model3d?.glbUrl ||
    safe?.media?.model3dUrl ||
    safe?.model3dUrl ||
    ''
  ).trim();

  if (explicitUrl) {
    return {
      matched: true,
      matchType: 'explicit',
      entry: null,
      glbUrl: explicitUrl
    };
  }

  const entries = Array.isArray(manifest?.entries) ? manifest.entries : [];
  if (entries.length === 0) {
    return { matched: false, matchType: 'none', entry: null, glbUrl: '' };
  }

  const sysLower = String(sourceSystem || 'OmniCortex').toLowerCase();
  const isFolio = sysLower === 'personafolio' || sysLower === 'folio';
  const isAde = sysLower === 'ade' || sysLower === 'storyfoundry';
  const catLower = String(categoryKey || safe.category || safe.type || '').trim().toLowerCase();
  const rawId = String(safe['character-doc-id'] || safe.id || safe.slug || '').trim().toLowerCase();
  const rawName = String(safe['char-name'] || safe.name || safe.title || '').trim().toLowerCase();

  // Build candidate canonical IDs
  const candidateCanonicalIds = new Set();
  if (rawId) {
    if (isFolio) candidateCanonicalIds.add(`folio:${rawId}`);
    else if (isAde) candidateCanonicalIds.add(`ade:${String(safe.type || catLower || 'element').toLowerCase()}:${rawId}`);
    else candidateCanonicalIds.add(`omnicortex:${catLower}:${rawId}`);
  }

  // Exact canonicalId match
  if (candidateCanonicalIds.size > 0) {
    const byCanonical = entries.find((e) => candidateCanonicalIds.has(String(e?.canonicalId || '').toLowerCase()));
    if (byCanonical && byCanonical.webGlbUrl) {
      return { matched: true, matchType: 'exact', entry: byCanonical, glbUrl: byCanonical.webGlbUrl };
    }
  }

  // Asset ID match (supports explicit model3d.assetId or slugged prefixes)
  const candidateAssetIds = new Set();
  const explicitAssetId = String(
    safe?.visuals?.model3d?.assetId ||
    safe?.fields?.visuals?.model3d?.assetId ||
    safe?.media?.visuals?.model3d?.assetId ||
    ''
  ).trim().toLowerCase();
  if (explicitAssetId) candidateAssetIds.add(explicitAssetId);
  const slugBase = rawId || rawName;
  if (slugBase) {
    for (const p of [isFolio ? 'op' : '', 'wpn', 'mecha', 'armor', 'aug', 'sp', 'env', 'headgear', 'prop', 'fac', '']) {
      candidateAssetIds.add(slugifyToken(slugBase, p));
    }
  }
  const byAssetId = entries.find((e) => candidateAssetIds.has(String(e?.assetId || '').toLowerCase()));
  if (byAssetId && byAssetId.webGlbUrl) {
    return { matched: true, matchType: 'exact', entry: byAssetId, glbUrl: byAssetId.webGlbUrl };
  }

  // Species fallback for Persona Folio characters (and ADE Personas)
  const rawSpecies = String(
    safe['char-species'] || safe.species || safe.speciesId || safe.fields?.species || ''
  ).trim().toLowerCase();
  if (rawSpecies && (isFolio || catLower === 'persona' || catLower === 'species')) {
    const tokens = rawSpecies.replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter((t) => t.length >= 3);
    const stem = (t) => (t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t);
    const bySpecies = entries.find((e) => {
      const cid = String(e?.canonicalId || '').toLowerCase();
      if (!cid.startsWith('omnicortex:species:')) return false;
      const dName = String(e?.displayName || '').toLowerCase();
      const aid = String(e?.assetId || '').toLowerCase();
      if (cid.includes(rawSpecies.replace(/[^a-z0-9]+/g, '-')) || dName === rawSpecies) return true;
      return tokens.length > 0 && tokens.every((t) => {
        const s = stem(t);
        return cid.includes(t) || dName.includes(t) || aid.includes(t) ||
          cid.includes(s) || dName.includes(s) || aid.includes(s);
      });
    });
    if (bySpecies && bySpecies.webGlbUrl) {
      return { matched: true, matchType: 'species', entry: bySpecies, glbUrl: bySpecies.webGlbUrl };
    }
  }

  return { matched: false, matchType: 'none', entry: null, glbUrl: '' };
}
