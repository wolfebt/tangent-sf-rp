/**
 * OmniCortex Shared Display & Category Resolvers
 * Resolves canonical IDs (features, skills, body locations, damage types,
 * augmentation types, invocation areas/ranges/disciplines, etc.) to
 * human-readable display labels while keeping storage ID-backed.
 */

import { DEFAULT_FEATURES } from '../data/featuresData.js';
import { ALL_CANONICAL_SKILLS } from '../data/skillsData.js';
import { DEFAULT_DAMAGE_TYPES } from '../data/damageTypesData.js';
import { DEFAULT_DISCIPLINES } from '../data/disciplinesData.js';
import {
  DEFAULT_BODY_LOCATIONS,
  DEFAULT_AUGMENTATION_TYPES,
  DEFAULT_AREA_PATTERNS,
  DEFAULT_RANGES,
  DEFAULT_SPECIALS
} from '../data/supportingCatalogsData.js';

const CATEGORY_WILDCARD_LABELS = {
  cat_ability_features: 'Ability Features (Category)',
  cat_combat_features: 'Combat Features (Category)',
  cat_discipline_features: 'Discipline Features (Category)',
  cat_general_features: 'General Features (Category)',
  cat_karma_features: 'Karma Features (Category)',
  cat_skill_features: 'Skill Features (Category)',
  cat_special_features: 'Special Features (Category)'
};

const BODY_LOCATION_SHORT_LABELS = {
  'loc-head': 'Head',
  'loc-torso': 'Torso',
  'loc-left-arm': 'Left Arm',
  'loc-right-arm': 'Right Arm',
  'loc-left-leg': 'Left Leg',
  'loc-right-leg': 'Right Leg',
  'loc-systemic': 'Full Body',
  'loc-tail': 'Tail',
  'loc-wings': 'Wings',
  'loc-subdermal': 'Subdermal'
};

function buildLookup(list = []) {
  const map = new Map();
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const label = item.name || item.title || item.id;
    if (item.id) map.set(String(item.id).toLowerCase().trim(), label);
    if (item.name) map.set(String(item.name).toLowerCase().trim(), label);
    if (item.title) map.set(String(item.title).toLowerCase().trim(), label);
  }
  return map;
}

const DEFAULT_FEATURE_MAP = buildLookup(DEFAULT_FEATURES);
const DEFAULT_SKILL_MAP = buildLookup(ALL_CANONICAL_SKILLS);
const DEFAULT_BODY_LOC_MAP = buildLookup(DEFAULT_BODY_LOCATIONS);
const DEFAULT_DAMAGE_MAP = buildLookup(DEFAULT_DAMAGE_TYPES);
const DEFAULT_AUG_TYPE_MAP = buildLookup(DEFAULT_AUGMENTATION_TYPES);
const DEFAULT_AREA_MAP = buildLookup(DEFAULT_AREA_PATTERNS);
const DEFAULT_RANGE_MAP = buildLookup(DEFAULT_RANGES);
const DEFAULT_DISCIPLINE_MAP = buildLookup(DEFAULT_DISCIPLINES);
const DEFAULT_SPECIAL_MAP = buildLookup(DEFAULT_SPECIALS);

function resolveFromPool(rawVal, defaultMap, poolOverride) {
  if (rawVal === undefined || rawVal === null) return '';
  if (typeof rawVal === 'object') {
    return rawVal.name || rawVal.title || rawVal.id || '';
  }
  const str = String(rawVal).trim();
  if (!str) return '';
  const key = str.toLowerCase();
  if (Array.isArray(poolOverride) && poolOverride.length > 0) {
    const hit = poolOverride.find(
      item =>
        item &&
        (String(item.id || '').toLowerCase().trim() === key ||
          String(item.name || '').toLowerCase().trim() === key ||
          String(item.title || '').toLowerCase().trim() === key)
    );
    if (hit) return hit.name || hit.title || hit.id || str;
  }
  return defaultMap.get(key) || str;
}

export const resolveFeatureDisplayName = (rawVal, featuresPool) => {
  if (rawVal && typeof rawVal === 'string') {
    const key = rawVal.toLowerCase().trim();
    if (CATEGORY_WILDCARD_LABELS[key]) return CATEGORY_WILDCARD_LABELS[key];
  }
  return resolveFromPool(rawVal, DEFAULT_FEATURE_MAP, featuresPool);
};

export const resolveSkillDisplayName = (rawVal, skillsPool) =>
  resolveFromPool(rawVal, DEFAULT_SKILL_MAP, skillsPool);

export const resolveBodyLocationDisplayName = (rawVal, locationsPool) =>
  resolveFromPool(rawVal, DEFAULT_BODY_LOC_MAP, locationsPool);

export const resolveBodyLocationShortName = (rawVal, locationsPool) => {
  if (!rawVal) return '';
  const str = typeof rawVal === 'object' ? (rawVal.id || rawVal.name || '') : String(rawVal);
  const key = str.toLowerCase().trim();
  if (BODY_LOCATION_SHORT_LABELS[key]) return BODY_LOCATION_SHORT_LABELS[key];
  const full = resolveBodyLocationDisplayName(rawVal, locationsPool);
  return full.split('/')[0].trim();
};

export const resolveDamageTypeDisplayName = (rawVal, damageTypesPool) =>
  resolveFromPool(rawVal, DEFAULT_DAMAGE_MAP, damageTypesPool);

/**
 * Normalizes a damage type ID or display string into a combat engine damage bucket.
 */
export const resolveDamageCategory = (rawVal) => {
  const s = String(rawVal || '').toLowerCase().trim();
  if (!s) return 'kinetic';
  if (s.includes('cryo') || s.includes('cold')) return 'cryo';
  if (s.includes('pyro') || s.includes('fire') || s.includes('thermal') || s.includes('plasma') || s.includes('laser')) return 'thermal';
  if (s.includes('corrosive') || s.includes('acid') || s.includes('disintegra')) return 'corrosive';
  if (s.includes('voltic') || s.includes('electric') || s.includes('lightning')) return 'voltic';
  if (s.includes('sonic') || s.includes('sound')) return 'sonic';
  if (s.includes('radiation') || s.includes('ra-d')) return 'radiation';
  if (s.includes('force') || s.includes('disruption')) return 'force';
  if (s.includes('mental') || s.includes('psyche')) return 'mental';
  if (s.includes('phase') || s.includes('spectral')) return 'phase';
  if (s.includes('celestial')) return 'celestial';
  if (s.includes('infernal')) return 'infernal';
  if (s.includes('umbral') || s.includes('shadow')) return 'umbral';
  if (s.includes('radiant') || s.includes('light')) return 'radiant';
  if (s.includes('dimensional')) return 'dimensional';
  if (s.includes('kinetic') || s.includes('blunt') || s.includes('piercing') || s.includes('slashing') || s.includes('concussive') || s.includes('bleed')) return 'kinetic';
  return s;
};

export const resolveAugmentationTypeDisplayName = (rawVal, augTypesPool) =>
  resolveFromPool(rawVal, DEFAULT_AUG_TYPE_MAP, augTypesPool);

export const resolveAreaPatternDisplayName = (rawVal, areasPool) =>
  resolveFromPool(rawVal, DEFAULT_AREA_MAP, areasPool);

export const resolveRangeDisplayName = (rawVal, rangesPool) =>
  resolveFromPool(rawVal, DEFAULT_RANGE_MAP, rangesPool);

export const resolveDisciplineDisplayName = (rawVal, disciplinesPool) =>
  resolveFromPool(rawVal, DEFAULT_DISCIPLINE_MAP, disciplinesPool);

export const resolveSpecialDisplayName = (rawVal, specialsPool) =>
  resolveFromPool(rawVal, DEFAULT_SPECIAL_MAP, specialsPool);

export const formatTlDisplay = (val) => {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).trim();
  return /^tl\s*/i.test(str) ? str.toUpperCase().replace(/^TL\s*/, 'TL ') : `TL ${str}`;
};

export const formatMlDisplay = (val) => {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).trim();
  return /^ml\s*/i.test(str) ? str.toUpperCase().replace(/^ML\s*/, 'ML ') : `ML ${str}`;
};

function splitToTokens(val) {
  if (val === undefined || val === null || val === '') return [];
  if (Array.isArray(val)) {
    return val
      .map((item) => (typeof item === 'object' && item !== null ? (item.id || item.name || item.title || '') : String(item)))
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (typeof val === 'object') {
    const single = val.id || val.name || val.title || '';
    return single ? [String(single).trim()] : [];
  }
  return String(val)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const resolveBodyLocationsDisplay = (val, locationsPool) =>
  splitToTokens(val)
    .map((tok) => resolveBodyLocationShortName(tok, locationsPool))
    .filter(Boolean)
    .join(', ');

export const resolveFeatureListDisplay = (val, featuresPool) =>
  splitToTokens(val)
    .map((tok) => resolveFeatureDisplayName(tok, featuresPool))
    .filter(Boolean)
    .join(', ');

export const resolveRangeDisplay = (val, rangesPool) =>
  splitToTokens(val)
    .map((tok) => resolveRangeDisplayName(tok, rangesPool))
    .filter(Boolean)
    .join(', ');

export const resolveAreaDisplay = (val, areasPool) =>
  splitToTokens(val)
    .map((tok) => resolveAreaPatternDisplayName(tok, areasPool))
    .filter(Boolean)
    .join(', ');

function buildReverseLookup(list = []) {
  const map = new Map();
  for (const item of list) {
    if (!item || typeof item !== 'object' || !item.id) continue;
    const idStr = String(item.id).trim();
    map.set(idStr.toLowerCase(), idStr);
    if (item.name) map.set(String(item.name).toLowerCase().trim(), idStr);
    if (item.title) map.set(String(item.title).toLowerCase().trim(), idStr);
  }
  return map;
}

const REVERSE_BODY_LOC_MAP = (() => {
  const map = buildReverseLookup(DEFAULT_BODY_LOCATIONS);
  for (const item of DEFAULT_BODY_LOCATIONS) {
    if (item?.id && item?.name) {
      const short = String(item.name).split('/')[0].trim().toLowerCase();
      if (short && !map.has(short)) map.set(short, item.id);
    }
  }
  for (const [id, shortLabel] of Object.entries(BODY_LOCATION_SHORT_LABELS)) {
    map.set(id.toLowerCase(), id);
    map.set(String(shortLabel).toLowerCase().trim(), id);
  }
  return map;
})();

const REVERSE_RANGE_MAP = buildReverseLookup(DEFAULT_RANGES);
const REVERSE_AREA_MAP = buildReverseLookup(DEFAULT_AREA_PATTERNS);
const REVERSE_AUG_TYPE_MAP = buildReverseLookup(DEFAULT_AUGMENTATION_TYPES);
const REVERSE_DAMAGE_MAP = buildReverseLookup(DEFAULT_DAMAGE_TYPES);
const REVERSE_FEATURE_MAP = (() => {
  const map = buildReverseLookup(DEFAULT_FEATURES);
  for (const [id, label] of Object.entries(CATEGORY_WILDCARD_LABELS)) {
    map.set(id.toLowerCase(), id);
    map.set(String(label).toLowerCase().trim(), id);
  }
  return map;
})();

const REVERSE_CATALOG_MAPS = {
  body_location: REVERSE_BODY_LOC_MAP,
  range: REVERSE_RANGE_MAP,
  area: REVERSE_AREA_MAP,
  augmentation_type: REVERSE_AUG_TYPE_MAP,
  feature: REVERSE_FEATURE_MAP,
  damage_type: REVERSE_DAMAGE_MAP
};

/**
 * Reverse-maps a human-readable display label back to its canonical OmniCortex ID.
 * If already an ID or if no canonical entry matches (free-text), returns the trimmed input unchanged.
 */
export const resolveCanonicalIdFromDisplay = (displayVal, catalogType) => {
  if (displayVal === undefined || displayVal === null) return '';
  if (typeof displayVal === 'object') {
    return String(displayVal.id || displayVal.name || displayVal.title || '').trim();
  }
  const str = String(displayVal).trim();
  if (!str) return '';
  const reverseMap = REVERSE_CATALOG_MAPS[catalogType];
  if (!reverseMap) return str;
  return reverseMap.get(str.toLowerCase()) || str;
};
