import { db } from '../../../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { DEFAULT_SKILLS } from '../../../../data/skillsData';

/**
 * Normalizes input list into an array of clean string labels.
 */
export const normalizeChipList = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val.map(item => (typeof item === 'object' && item !== null ? (item.name || item.title || item.id || `TL ${item.level ?? item.tl}`) : String(item))).filter(Boolean);
  }
  if (typeof val === 'number') return [`${val}`];
  if (typeof val === 'string') return val.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  return [];
};

/**
 * Checks if any positive keywords resonate with the character concept / persona draft.
 */
export const getResonantKeywords = (itemKeywords, draft = {}) => {
  const kwList = normalizeChipList(itemKeywords);
  if (kwList.length === 0) return [];
  const textPool = [
    draft['char-concept'],
    draft['char-archetype'],
    draft['char-species'],
    draft['char-origin'],
    draft['char-secondary-origin'],
    draft['char-faction'],
    draft['char-occu'],
    draft['char-secondary-occu'],
    draft.role,
    draft.summary
  ].filter(Boolean).join(' ').toLowerCase();

  return kwList.filter(kw => {
    const k = kw.toLowerCase().trim();
    return k.length > 2 && textPool.includes(k);
  });
};

/**
 * Checks if any negative keywords / railguards clash with the character concept / persona draft.
 */
export const getRailguardConflicts = (itemNegativeKeywords, draft = {}) => {
  const negList = normalizeChipList(itemNegativeKeywords);
  if (negList.length === 0) return [];
  const textPool = [
    draft['char-concept'],
    draft['char-archetype'],
    draft['char-species'],
    draft['char-origin'],
    draft['char-secondary-origin'],
    draft['char-faction'],
    draft['char-occu'],
    draft['char-secondary-occu'],
    draft.role
  ].filter(Boolean).join(' ').toLowerCase();

  return negList.filter(nk => {
    const k = nk.toLowerCase().trim();
    return k.length > 2 && textPool.includes(k);
  });
};

export const getSpeciesAttrModifier = (sp, attrName) => {
  if (!sp) return 0;
  if (Array.isArray(sp.inherent_attribute_modifiers)) {
    const found = sp.inherent_attribute_modifiers.find(m => {
      const a = (m.attribute || m.name || '').toLowerCase();
      return a.startsWith(attrName.toLowerCase().substring(0, 3));
    });
    if (found) return found.bonus ?? found.value ?? 0;
  }
  return sp[`${attrName}_modifier`] || sp[`${attrName}_mod`] || 0;
};

export const mapAttrToDraftKey = (attrName) => {
  if (!attrName) return null;
  const lower = attrName.toLowerCase().trim();
  if (lower.includes('strength') || lower.includes('might')) return 'strength';
  if (lower.includes('agility') || lower.includes('reflex')) return 'agility';
  if (lower.includes('stamina') || lower.includes('constitution') || lower.includes('fortitude')) return 'stamina';
  if (lower.includes('intellect') || lower.includes('logic') || lower.includes('technology') || lower.includes('history')) return 'intellect';
  if (lower.includes('wisdom') || lower.includes('will') || lower.includes('insight') || lower.includes('spirit') || lower.includes('perception')) return 'wisdom';
  if (lower.includes('charisma') || lower.includes('etiquette') || lower.includes('social')) return 'charisma';
  return null;
};

export const extractNameList = (raw) => {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.map(item => {
    if (typeof item === 'object' && item !== null) {
      return item.name || item.title || item.skill || item.id || '';
    }
    return String(item);
  }).filter(Boolean);
};

export const STEPS = [
  { id: 'concept', title: 'Concept & Identity', desc: 'Basic Biography' },
  { id: 'species', title: 'Species', desc: 'Biological Traits' },
  { id: 'origin', title: 'Origin & Faction', desc: 'Background & Affiliation' },
  { id: 'occupation', title: 'Occupation', desc: 'Career & Training' },
  { id: 'attributes', title: 'Core Stats', desc: 'Physical & Mental Aptitude' },
  { id: 'tech', title: 'Setting Tiers', desc: 'Tech Level & Meta Level' },
  { id: 'traits-features', title: 'Traits & Features', desc: 'Background & General Allocations' },
  { id: 'skills', title: 'Skills', desc: 'Background Packages & Point Buy' },
  { id: 'property', title: 'Property', desc: 'Weaponry, Armoring & Gear' },
  { id: 'review', title: 'Review', desc: 'Final Check' }
];

export const INITIAL_DRAFT = {
  'char-name': '',
  'char-concept': '',
  'char-archetype': '',
  'char-species': '',
  'char-origin': '',
  'char-secondary-origin': '',
  'char-faction': '',
  'char-occu': '',
  'char-secondary-occu': '',
  'char-age': '',
  'char-gender': '',
  'char-height': '',
  'char-weight': '',
  'char-style': '',
  'char-motive': '',
  role: '',
  summary: '',
  backstory: '',
  strength: 0,
  agility: 0,
  stamina: 0,
  intellect: 0,
  wisdom: 0,
  charisma: 0,
  technologyLevel: 3, // Default is TL3 (0 CP)
  metaLevel: 3, // Default is ML3 (0 CP)
  baseTechLevel: 3,
  baseMetaLevel: 3,
  skills: [],
  traits: [],
  features: [],
  weapons: [],
  armor: [],
  gear: [],
  mecha: [],
  architecture: [],
  other: [],
  notes: [],
  archetypeAllocations: { attributes: {}, skills: {}, traits: [], features: [] },
  speciesAllocations: { skills: {}, traits: [], features: [], attributes: {} },
  originAllocations: { skills: {}, traits: [], features: [] },
  factionAllocations: { skills: {}, traits: [], features: [] },
  occuAllocations: { skills: {}, traits: [], features: [] },
  generalAllocations: { skills: {}, traits: [], features: [] }
};

export const guidedCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/**
 * Merges canonical default pillar entries with optional cloud/DBM records and removes duplicate
 * entries that share the same canonical ID or normalized display name, returning an alphabetically
 * sorted catalog.
 */
export const mergeAndDeduplicateCatalog = (defaultItems = [], cloudItems = [], options = {}) => {
  const { preferIncomingName = false } = options || {};
  const byNormName = new Map();
  const byId = new Map();
  const entries = new Set();

  const normalizeNameKey = (item) => {
    if (!item || typeof item !== 'object') return '';
    return String(item.name || item.title || item.id || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  };

  const getItemIds = (item) =>
    [item?.id, item?.v6_id, item?.v5_id]
      .filter(Boolean)
      .map(v => String(v).trim().toLowerCase());

  const isNonEmptyValue = (val) => {
    if (Array.isArray(val)) return val.length > 0;
    if (val === undefined || val === null || val === '') return false;
    return true;
  };

  const mergeEntry = (item, isCloud = false) => {
    if (!item || typeof item !== 'object' || item.status === 'deprecated_v5') return;
    const key = normalizeNameKey(item);
    const itemIds = getItemIds(item);
    if (!key && itemIds.length === 0) return;

    let existing = (key ? byNormName.get(key) : null) || null;
    if (!existing) {
      for (const idKey of itemIds) {
        if (byId.has(idKey)) {
          existing = byId.get(idKey);
          break;
        }
      }
    }

    if (!existing) {
      const created = {
        ...item,
        name: String(item.name || item.title || item.id || '').trim()
      };
      entries.add(created);
      if (key) byNormName.set(key, created);
      itemIds.forEach(idKey => byId.set(idKey, created));
      return;
    }

    const merged = { ...existing, ...item };
    const preserveIfEmptyFields = [
      'professional_skills',
      'society_skills',
      'skill_package',
      'skills',
      'recommended_skills',
      'traits',
      'trait',
      'features',
      'bonus_features',
      'benefits',
      'essential_skills',
      'signature_traits',
      'inherent_attribute_modifiers',
      'tech_level',
      'meta_level',
      'description'
    ];
    preserveIfEmptyFields.forEach((field) => {
      if (!isNonEmptyValue(merged[field]) && isNonEmptyValue(existing[field])) {
        merged[field] = existing[field];
      }
    });
    merged.name = (preferIncomingName && isCloud)
      ? String(item.name || item.title || existing.name || existing.title || '').trim()
      : String(existing.name || existing.title || item.name || item.title || '').trim();
    if (!merged.id && existing.id) merged.id = existing.id;
    if (!isCloud && existing.id && !merged.id) merged.id = existing.id;

    entries.delete(existing);
    entries.add(merged);
    if (key) byNormName.set(key, merged);
    const prevKey = normalizeNameKey(existing);
    if (prevKey) byNormName.set(prevKey, merged);
    const mergedNormKey = normalizeNameKey(merged);
    if (mergedNormKey) byNormName.set(mergedNormKey, merged);
    getItemIds(existing).forEach(idKey => byId.set(idKey, merged));
    getItemIds(merged).forEach(idKey => byId.set(idKey, merged));
  };

  (Array.isArray(defaultItems) ? defaultItems : []).forEach(item => mergeEntry(item, false));
  (Array.isArray(cloudItems) ? cloudItems : []).forEach(item => mergeEntry(item, true));

  return Array.from(entries).sort((a, b) =>
    guidedCollator.compare(a.name || a.title || a.id || '', b.name || b.title || b.id || '')
  );
};

// Flatten canonical skills with structured category names
export const ALL_CANONICAL_SKILLS = Object.entries(DEFAULT_SKILLS).flatMap(([groupKey, groupList]) =>
  groupList.flatMap(subgroup =>
    subgroup.skills.map(s => ({
      ...s,
      group: groupKey,
      subcategory: subgroup.title || 'General',
      category: subgroup.title || groupKey
    }))
  )
);

// Fallback collections fetcher with multi-path resilience
export const fetchCollectionWithFallback = async (primaryPath, fallbackPath) => {
  try {
    const qSnap = await getDocs(collection(db, primaryPath));
    if (!qSnap.empty) {
      const items = [];
      qSnap.forEach(d => items.push({ id: d.id, ...d.data() }));
      return items;
    }
  } catch (e) {
    // Primary path query failed, try fallback
  }

  if (fallbackPath) {
    try {
      const qSnap = await getDocs(collection(db, fallbackPath));
      if (!qSnap.empty) {
        const items = [];
        qSnap.forEach(d => items.push({ id: d.id, ...d.data() }));
        return items;
      }
    } catch (e) {
      // Fallback query failed
    }
  }
  return [];
};
