import { DEFAULT_SPECIES } from '../data/speciesData.js';

export const META_KEY_ABILITY_OPTIONS = Object.freeze([
  {
    value: 'attr-wisdom',
    label: 'Wisdom (WIS)',
    short: 'WIS',
    tradition: 'Psionic / Mystic / Nature (Default)'
  },
  {
    value: 'attr-intellect',
    label: 'Intellect (INT)',
    short: 'INT',
    tradition: 'Arcane / Psycho-Physics / Technomancy'
  },
  {
    value: 'attr-charisma',
    label: 'Charisma (CHA)',
    short: 'CHA',
    tradition: 'Innate / Fey / Sorcery'
  }
]);

export const META_KEY_ABILITY_KEYS = new Set(['attr-wisdom', 'attr-intellect', 'attr-charisma']);

const OPTION_BY_KEY = new Map(META_KEY_ABILITY_OPTIONS.map((o) => [o.value, o]));

function formatKeyResult(attrKey, reason) {
  const opt = OPTION_BY_KEY.get(attrKey) || OPTION_BY_KEY.get('attr-wisdom');
  return {
    attrKey: opt.value,
    label: opt.label,
    short: opt.short,
    tradition: opt.tradition,
    reason
  };
}

function getMentalModifierSums(speciesObj = {}) {
  const sums = { intellect: 0, wisdom: 0, charisma: 0 };
  const mods = [
    ...(Array.isArray(speciesObj.inherent_attribute_modifiers) ? speciesObj.inherent_attribute_modifiers : []),
    ...(Array.isArray(speciesObj.modifiers) ? speciesObj.modifiers : [])
  ];
  const seenKeys = new Set();
  for (const m of mods) {
    if (!m || typeof m !== 'object') continue;
    const rawTarget = String(m.attribute || m.target || '').toLowerCase().trim();
    const val = Number(m.bonus ?? m.value ?? 0);
    if (!val || Number.isNaN(val)) continue;
    for (const k of ['intellect', 'wisdom', 'charisma']) {
      if (rawTarget === k || rawTarget === `attr-${k}`) {
        const dedupeKey = `${k}:${val}:${m.source || ''}`;
        if (!seenKeys.has(dedupeKey)) {
          seenKeys.add(dedupeKey);
          sums[k] += val;
        }
      }
    }
  }
  return sums;
}

/**
 * Computes the species-guided canonical Key Ability recommendation for Attune & Metafocus Skills
 * (Wisdom default per LAW-44, or Intellect / Charisma based on Species metaphysical traits,
 * lineage, and innate mental attribute affinities).
 */
export function getSpeciesRecommendedMetaKeyAbility(speciesOrName, speciesCatalog = DEFAULT_SPECIES) {
  if (!speciesOrName) {
    return formatKeyResult('attr-wisdom', 'Canonical Default (LAW-44 Wisdom)');
  }

  const catalog = Array.isArray(speciesCatalog) && speciesCatalog.length > 0 ? speciesCatalog : DEFAULT_SPECIES;
  let speciesObj = null;
  if (typeof speciesOrName === 'object') {
    speciesObj = speciesOrName;
  } else {
    const query = String(speciesOrName).toLowerCase().trim();
    speciesObj =
      catalog.find(
        (s) =>
          (s.id && s.id.toLowerCase() === query) ||
          (s.name && s.name.toLowerCase() === query)
      ) ||
      catalog.find(
        (s) =>
          (s.name && (s.name.toLowerCase().includes(query) || query.includes(s.name.toLowerCase())))
      ) ||
      null;
  }

  if (!speciesObj) {
    return formatKeyResult('attr-wisdom', 'Canonical Default (LAW-44 Wisdom)');
  }

  const spName = speciesObj.name || String(speciesOrName);
  const lineageLower = String(speciesObj.lineage || speciesObj.parent_species || '').toLowerCase();
  const traitsLower = [
    ...(Array.isArray(speciesObj.traits) ? speciesObj.traits : []),
    ...(Array.isArray(speciesObj.recommended_disciplines) ? speciesObj.recommended_disciplines : []),
    ...(Array.isArray(speciesObj.recommended_features) ? speciesObj.recommended_features : [])
  ]
    .map((t) => String(typeof t === 'object' ? (t.id || t.name || '') : t).toLowerCase())
    .join(' ');

  const { intellect: intMod, wisdom: wisMod, charisma: chaMod } = getMentalModifierSums(speciesObj);

  // 1. Explicit arcane / energy / illusion awakened trait affinity (when INT >= CHA)
  const hasArcaneEnergyIllusion =
    traitsLower.includes('awakened-arcane') ||
    traitsLower.includes('awakened-energy') ||
    traitsLower.includes('awakened-illusion') ||
    traitsLower.includes('awakened (arcane)') ||
    traitsLower.includes('awakened (energy)') ||
    traitsLower.includes('awakened (illusion)');
  if (hasArcaneEnergyIllusion && intMod >= chaMod) {
    return formatKeyResult('attr-intellect', `${spName}: Arcane/Energy awakened resonance favors Intellect (INT)`);
  }

  // 2. Innate Fey / Charisma-dominant casting affinity
  const isFeyLineage = lineageLower.includes('fey') || lineageLower.includes('asi');
  if ((isFeyLineage && chaMod > wisMod && chaMod >= intMod) || (chaMod > 0 && chaMod > intMod && chaMod > wisMod)) {
    return formatKeyResult('attr-charisma', `${spName}: Innate Fey/Charisma affinity favors Charisma (CHA)`);
  }

  // 3. Intellect-dominant species affinity (e.g. Alterian, Kovian, Draconian, Impyrium Regi, Davae, Argynt)
  if (intMod > wisMod && intMod > chaMod) {
    return formatKeyResult('attr-intellect', `${spName}: High-Intellect cognitive affinity (+${intMod} INT) favors Intellect (INT)`);
  }

  // 4. Psychic / Nature / Wisdom default (LAW-44)
  if (traitsLower.includes('awakened-psychic') || traitsLower.includes('awakened-nature') || wisMod > 0) {
    return formatKeyResult('attr-wisdom', `${spName}: Psionic/Nature awakened tradition aligns with Wisdom (WIS)`);
  }

  return formatKeyResult('attr-wisdom', `${spName}: Canonical LAW-44 Default Wisdom (WIS)`);
}

/**
 * Resolves the active Key Ability (`attr-wisdom`, `attr-intellect`, `attr-charisma`) for Attune &
 * Metafocus checks, honoring explicit player overrides first and falling back to species guidance.
 */
export function resolveAttuneKeyAttribute(characterData = {}, speciesCatalog = DEFAULT_SPECIES) {
  const speciesRef = characterData?.['char-species'] || characterData?.species || '';
  const recommended = getSpeciesRecommendedMetaKeyAbility(speciesRef, speciesCatalog);

  const explicit =
    characterData?.['skill-meta-attune-base'] ||
    characterData?.['skill-attune-base'] ||
    characterData?.meta_key_ability ||
    '';

  if (explicit && typeof explicit === 'string' && explicit.startsWith('attr-')) {
    const opt = OPTION_BY_KEY.get(explicit);
    const short = opt?.short || explicit.replace(/^attr-/, '').toUpperCase().slice(0, 3);
    const label = opt?.label || short;
    return {
      attrKey: explicit,
      label,
      short,
      tradition: opt?.tradition || 'Custom Tradition',
      reason: opt ? `${opt.label} (Selected Key Ability)` : label,
      isOverride: true,
      recommended
    };
  }

  return {
    ...recommended,
    isOverride: false,
    recommended
  };
}
