/**
 * Standalone background trait policy constants and resolver.
 * Extracted from bastionCharacterEngine.js so root contexts (BastionContext)
 * do not statically pull Omnicortex catalog datasets into the initial bundle.
 */

export const DEFAULT_BACKGROUND_TRAIT_POLICY = 'faction_2_origin_2_occupation_2';

export const BACKGROUND_TRAIT_POLICIES = Object.freeze({
  faction_2_origin_2_occupation_2: Object.freeze({
    id: 'faction_2_origin_2_occupation_2',
    label: 'Canonical v6 (2 Faction + 2 Origin + 2 Occupation = 6 Free Traits)',
    originFreeTraits: 2,
    occupationFreeTraits: 2,
    factionFreeTraits: 2,
    freeFactionTraits: 2,
    freeOriginTraits: 2,
    freeOccupationTraits: 2,
    totalFreeBackgroundTraits: 6,
    totalFreeTraits: 6,
  }),
  origin_2_occupation_2: Object.freeze({
    id: 'origin_2_occupation_2',
    label: 'Legacy (2 Origin + 2 Occupation = 4 Free Traits)',
    originFreeTraits: 2,
    occupationFreeTraits: 2,
    factionFreeTraits: 0,
    totalFreeBackgroundTraits: 4,
  }),
  origin_1_faction_1_occupation_2: Object.freeze({
    id: 'origin_1_faction_1_occupation_2',
    label: '1 Origin + 1 Faction + 2 Occupation (4 Free Traits Option)',
    originFreeTraits: 1,
    occupationFreeTraits: 2,
    factionFreeTraits: 1,
    totalFreeBackgroundTraits: 4,
  }),
  origin_2_occupation_2_faction_1: Object.freeze({
    id: 'origin_2_occupation_2_faction_1',
    label: '2 Origin + 2 Occupation + 1 Faction (5 Free Traits Option)',
    originFreeTraits: 2,
    occupationFreeTraits: 2,
    factionFreeTraits: 1,
    totalFreeBackgroundTraits: 5,
  }),
});

export const resolveBackgroundTraitPolicy = (policyOption = null) => {
  let key = policyOption;
  if (!key) {
    try {
      if (typeof localStorage !== 'undefined') {
        key = localStorage.getItem('tangent_background_trait_policy') || '';
      }
    } catch {}
  }
  const normalized = String(key || '').trim();
  return (
    BACKGROUND_TRAIT_POLICIES[normalized] ||
    BACKGROUND_TRAIT_POLICIES[DEFAULT_BACKGROUND_TRAIT_POLICY]
  );
};
