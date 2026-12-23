import { ALL_CANONICAL_SKILLS, resolveCanonicalOrCortexSkill, resolveAllCortexSkillsFromSpec, BANNED_SKILL_CATEGORY_TOKENS } from '../../data/skillsData';
import { unpackPersonaFromCloud } from '../../utils/personaCloudPayload';
import { sanitizeSubAttributes } from '../../utils/attributeUtils';
import {
  getEnrichedTraitData
} from '../../data/speciesTraitsData';
import {
  getEnrichedFeatureData
} from '../../data/featuresData';
import {
  formatSpeciesTrait,
  isGeneratedTraitId,
  isCorruptedTraitDescription,
  cleanTraitDescriptionText,
  extractInlineMarkdownMechanic,
  normalizeTraitLookupKey,
  cleanTraitName
} from '../../utils/speciesDisplayUtils';

export const DEFAULT_CHARACTER = {
  'character-doc-id': '',
  isPublic: false,
  networkEngaged: false,
  isNetworkEngaged: false,
  authorHandle: '',
  ownerUid: '',
  'char-name': '',
  'char-concept': '',
  'char-archetype': '',
  'char-species': '',
  'char-occu': '',
  'char-secondary-occu': '',
  'char-origin': '',
  'char-secondary-origin': '',
  'char-faction': '',
  'char-age': '',
  'char-gender': '',
  'char-height': '',
  'char-weight': '',
  'char-style': '',
  'char-motive': '',
  'attr-strength': 0,
  'attr-might': 2,
  'attr-agility': 0,
  'attr-reflex': 2,
  'attr-stamina': 0,
  'attr-fortitude': 2,
  'attr-intellect': 0,
  'attr-logic': 2,
  'attr-reason': 2,
  'attr-wisdom': 0,
  'attr-will': 2,
  'attr-willpower': 2,
  'attr-charisma': 0,
  'attr-etiquette': 2,
  'starting-cp': 150,
  'base-tech-level': 3,
  'base-meta-level': 3,
  'tech-level': 3,
  'magic-level': 3,
  'meta-level': 3,
  'health': 30,
  'vitality': 30,
  'structure': 60,
  'karma': 3,
  'light_rests_today': 0,
  'last_rest_type': '',
  'last_rest_timestamp': '',
  traits: [],
  features: [],
  disadvantages: [],
  hindrances: [],
  augmentations: [],
  awakened: [],
  invocations: [],
  special_abilities: [],
  attacks: [],
  armor: [],
  gear: [],
  weapons: [],
  weaponry: [],
  armoring: [],
  mecha: [],
  companions: [],
  architecture: [],
  other: [],
  specializations: [],
  notes: [{ text: '' }],
  folio_phase: 'development',
  is_locked: false,
  is_ready_for_vtt: false,
  locked_at: null,
  player_override: false,
  override_at: null,
  active_conditions: [],
  tracked_modifications: [],
  archetypeAllocations: { skills: {}, attributes: {}, traits: [], features: [] },
  speciesAllocations: { skills: {}, attributes: {}, traits: [], features: [] },
  occuAllocations: { skills: {}, traits: [], features: [] },
  originAllocations: { skills: {}, traits: [], features: [] },
  factionAllocations: { skills: {}, traits: [], features: [] }
};

export const sanitizeCharacterSkills = (charData, dbSkills = []) => {
  if (!charData || typeof charData !== 'object') return charData;
  const result = { ...unpackPersonaFromCloud(charData) };
  const effectiveSkills = (Array.isArray(dbSkills) && dbSkills.length > 0) ? dbSkills : ALL_CANONICAL_SKILLS;

  const PHANTOM_KEYS = [
    'skill-knowledge-rank', 'skill-knowledge-name', 'skill-knowledge-base', 'skill-knowledge-mod', 'skill-knowledge-group', 'skill-knowledge-subcategory',
    'skill-knowledges-rank', 'skill-knowledges-name', 'skill-knowledges-base', 'skill-knowledges-mod', 'skill-knowledges-group', 'skill-knowledges-subcategory',
    'skill-vocation-rank', 'skill-vocation-name', 'skill-vocation-base', 'skill-vocation-mod', 'skill-vocation-group', 'skill-vocation-subcategory',
    'skill-vocations-rank', 'skill-vocations-name', 'skill-vocations-base', 'skill-vocations-mod', 'skill-vocations-group', 'skill-vocations-subcategory',
    'skill-discipline-rank', 'skill-discipline-name', 'skill-discipline-base', 'skill-discipline-mod', 'skill-discipline-group', 'skill-discipline-subcategory',
    'skill-disciplines-rank', 'skill-disciplines-name', 'skill-disciplines-base', 'skill-disciplines-mod', 'skill-disciplines-group', 'skill-disciplines-subcategory',
    'skill-metafocus-rank', 'skill-metafocus-name', 'skill-metafocus-base', 'skill-metafocus-mod', 'skill-metafocus-group', 'skill-metafocus-subcategory',
    'skill-mind-rank', 'skill-mind-name', 'skill-mind-base', 'skill-mind-mod', 'skill-mind-group', 'skill-mind-subcategory',
    'skill-energy-rank', 'skill-energy-name', 'skill-energy-base', 'skill-energy-mod', 'skill-energy-group', 'skill-energy-subcategory',
    'skill-entropy-rank', 'skill-entropy-name', 'skill-entropy-base', 'skill-entropy-mod', 'skill-entropy-group', 'skill-entropy-subcategory',
    'skill-matter-rank', 'skill-matter-name', 'skill-matter-base', 'skill-matter-mod', 'skill-matter-group', 'skill-matter-subcategory',
    'skill-dimension-rank', 'skill-dimension-name', 'skill-dimension-base', 'skill-dimension-mod', 'skill-dimension-group', 'skill-dimension-subcategory',
    'skill-illusion-rank', 'skill-illusion-name', 'skill-illusion-base', 'skill-illusion-mod', 'skill-illusion-group', 'skill-illusion-subcategory',
  ];

  PHANTOM_KEYS.forEach(k => {
    delete result[k];
  });

  const SKILL_FIELD_SUFFIXES = ['-rank', '-name', '-base', '-mod', '-group', '-subcategory', '-description', '-desc'];
  const deleteSkillKeyFamily = (skillId) => {
    SKILL_FIELD_SUFFIXES.forEach((suf) => {
      delete result[`skill-${skillId}${suf}`];
    });
  };

  const repointMap = new Map();

  Object.keys(result).forEach(key => {
    if (key.startsWith('skill-') && key.endsWith('-rank')) {
      const rawId = key.slice(6, -5);
      const rawIdLower = rawId.toLowerCase();
      const storedName = String(result[`skill-${rawId}-name`] || '').trim();
      const storedNameLower = storedName.toLowerCase();

      if (
        !rawId ||
        BANNED_SKILL_CATEGORY_TOKENS.has(rawIdLower) ||
        (storedNameLower && BANNED_SKILL_CATEGORY_TOKENS.has(storedNameLower))
      ) {
        deleteSkillKeyFamily(rawId);
        return;
      }

      const canon =
        resolveCanonicalOrCortexSkill(rawId, effectiveSkills) ||
        (storedName ? resolveCanonicalOrCortexSkill(storedName, effectiveSkills) : null);

      if (canon && canon.id && rawId !== canon.id) {
        const rankVal = parseInt(result[key], 10) || 0;
        const existingCanonRank = parseInt(result[`skill-${canon.id}-rank`], 10) || 0;
        const mergedRank = Math.max(existingCanonRank, rankVal);

        if (mergedRank > 0) {
          result[`skill-${canon.id}-rank`] = mergedRank;
        }
        result[`skill-${canon.id}-name`] = result[`skill-${canon.id}-name`] || canon.name;
        if (!result[`skill-${canon.id}-base`] && (result[`skill-${rawId}-base`] || canon.baseAttr)) {
          result[`skill-${canon.id}-base`] = result[`skill-${rawId}-base`] || canon.baseAttr;
        }
        if (result[`skill-${canon.id}-mod`] === undefined && result[`skill-${rawId}-mod`] !== undefined) {
          result[`skill-${canon.id}-mod`] = result[`skill-${rawId}-mod`];
        }
        if (!result[`skill-${canon.id}-group`] && (canon.group || result[`skill-${rawId}-group`])) {
          result[`skill-${canon.id}-group`] = canon.group || result[`skill-${rawId}-group`];
        }
        if (!result[`skill-${canon.id}-subcategory`] && (canon.subcategory || result[`skill-${rawId}-subcategory`])) {
          result[`skill-${canon.id}-subcategory`] = canon.subcategory || result[`skill-${rawId}-subcategory`];
        }
        if (!result[`skill-${canon.id}-description`] && result[`skill-${rawId}-description`]) {
          result[`skill-${canon.id}-description`] = result[`skill-${rawId}-description`];
        }
        if (!result[`skill-${canon.id}-desc`] && result[`skill-${rawId}-desc`]) {
          result[`skill-${canon.id}-desc`] = result[`skill-${rawId}-desc`];
        }

        deleteSkillKeyFamily(rawId);
        repointMap.set(rawId, canon.id);
      }
    }
  });

  if (repointMap.size > 0 && Array.isArray(result.specializations)) {
    result.specializations = result.specializations.map((spec) => {
      if (spec && typeof spec === 'object' && spec.baseSkillId && repointMap.has(spec.baseSkillId)) {
        return { ...spec, baseSkillId: repointMap.get(spec.baseSkillId) };
      }
      return spec;
    });
  }

  // Normalize foundation pool skill maps (Cortex-only) and generalAllocations (resolve aliases, drop banned tokens)
  ['archetypeAllocations', 'speciesAllocations', 'originAllocations', 'factionAllocations', 'occuAllocations'].forEach((poolKey) => {
    const poolSkills = result[poolKey]?.skills;
    if (!poolSkills || typeof poolSkills !== 'object') return;
    const cleanPoolSkills = {};
    Object.entries(poolSkills).forEach(([rawSk, rawVal]) => {
      const rank = parseInt(rawVal, 10) || 0;
      if (rank <= 0) return;
      const trimRaw = String(rawSk || '').trim();
      if (!trimRaw || BANNED_SKILL_CATEGORY_TOKENS.has(trimRaw.toLowerCase())) return;
      const canon =
        resolveCanonicalOrCortexSkill(trimRaw, effectiveSkills, { allowOrSplit: true }) ||
        resolveAllCortexSkillsFromSpec(trimRaw, effectiveSkills)[0] ||
        null;
      if (canon?.name) {
        cleanPoolSkills[canon.name] = (cleanPoolSkills[canon.name] || 0) + rank;
      }
    });
    result[poolKey] = { ...result[poolKey], skills: cleanPoolSkills };
  });

  if (result.generalAllocations?.skills && typeof result.generalAllocations.skills === 'object') {
    const cleanGenSkills = {};
    Object.entries(result.generalAllocations.skills).forEach(([rawSk, rawVal]) => {
      const rank = parseInt(rawVal, 10) || 0;
      if (rank <= 0) return;
      const trimRaw = String(rawSk || '').trim();
      if (!trimRaw || BANNED_SKILL_CATEGORY_TOKENS.has(trimRaw.toLowerCase())) return;
      const canon = resolveCanonicalOrCortexSkill(trimRaw, effectiveSkills, { allowOrSplit: true });
      const targetKey = canon?.name || trimRaw;
      cleanGenSkills[targetKey] = (cleanGenSkills[targetKey] || 0) + rank;
    });
    result.generalAllocations = { ...result.generalAllocations, skills: cleanGenSkills };
  }

  if (result.skillSources && typeof result.skillSources === 'object') {
    const cleanSources = {};
    Object.entries(result.skillSources).forEach(([rawKey, slotMap]) => {
      if (!slotMap || typeof slotMap !== 'object') return;
      const trimKey = String(rawKey || '').trim();
      if (!trimKey || BANNED_SKILL_CATEGORY_TOKENS.has(trimKey.toLowerCase())) return;
      const canon = resolveCanonicalOrCortexSkill(trimKey, effectiveSkills, { allowOrSplit: true });
      const targetId = String(
        canon?.id ||
        trimKey.toLowerCase().replace(/^skill[-_]/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      ).replace(/^skill[-_]/i, '');
      if (!targetId || BANNED_SKILL_CATEGORY_TOKENS.has(targetId.toLowerCase())) return;
      const targetEntry = cleanSources[targetId] || (cleanSources[targetId] = {});
      Object.entries(slotMap).forEach(([slot, rawSlotVal]) => {
        const val = parseInt(rawSlotVal, 10) || 0;
        if (val !== 0) {
          targetEntry[slot] = (targetEntry[slot] || 0) + val;
        }
      });
      if (Object.keys(targetEntry).length === 0) {
        delete cleanSources[targetId];
      }
    });
    result.skillSources = cleanSources;
  }

  const healTraitOrFeatureEntry = (item, isTraitArray = true) => {
    if (!item || typeof item !== 'object') return item;
    const rawName = String(item.name || item.title || '').trim();
    const rawDesc = String(item.description || item.desc || '').trim();
    const rawMech = String(item.mechanic || item.mechanics || '').trim();
    const isTraitLike = isTraitArray ||
      String(item.category || item.trait_type || '').toLowerCase().includes('trait') ||
      /^(?:trait|feature)[-_]/i.test(rawName);

    const isDupMech = (m, d) => {
      if (!m) return true;
      const cm = String(m).trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
      if (!cm) return true;
      if (!d) return false;
      const cd = String(d).trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
      return cm === cd;
    };

    const enriched = (isTraitLike ? getEnrichedTraitData(item) : getEnrichedFeatureData(item)) || {};
    const formatted = isTraitLike ? formatSpeciesTrait(item) : null;
    const bestCanonicalName = (enriched.name && !/^(?:trait|feature)[-_]/i.test(enriched.name) && !isGeneratedTraitId(enriched.name))
      ? enriched.name
      : ((formatted?.name && formatted.name !== 'Species Adaptation') ? formatted.name : '');

    const needsNameHeal = !rawName || /^(?:trait|feature)[-_]/i.test(rawName) || isGeneratedTraitId(rawName);
    const needsDescHeal = isCorruptedTraitDescription(rawDesc) || /\s+#+\s*$/.test(rawDesc) || /\*[^*]+\*\s*#*$/.test(rawDesc);
    const needsPunctuationSync = Boolean(bestCanonicalName && rawName !== bestCanonicalName && normalizeTraitLookupKey(rawName) === normalizeTraitLookupKey(bestCanonicalName));
    const canonicalMech = enriched.mechanic || formatted?.mechanic || '';
    const needsMechHeal = Boolean(canonicalMech && (isDupMech(rawMech, rawDesc) || isDupMech(rawMech, enriched.description)));

    if (!needsNameHeal && !needsDescHeal && !needsPunctuationSync && !needsMechHeal) return item;

    const finalName = (needsNameHeal || needsPunctuationSync)
      ? (bestCanonicalName || cleanTraitName(rawName) || rawName)
      : rawName;
    const inlineMech = extractInlineMarkdownMechanic(rawDesc);
    const validRawMech = (!isDupMech(rawMech, rawDesc) && !isDupMech(rawMech, enriched.description)) ? rawMech : '';
    const finalMech = canonicalMech || validRawMech || inlineMech || '';
    const finalDesc = cleanTraitDescriptionText(
      (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || enriched.description || formatted?.description || '',
      finalMech
    );
    const finalId = (!isGeneratedTraitId(item.id) && item.id) || (!isGeneratedTraitId(enriched.id) && enriched.id) || (!isGeneratedTraitId(formatted?.id) && formatted?.id) || item.id;

    return {
      ...item,
      id: finalId,
      name: finalName,
      description: finalDesc,
      ...(item.desc !== undefined ? { desc: finalDesc } : {}),
      ...(finalMech ? { mechanic: finalMech, mechanics: finalMech } : { mechanic: '', mechanics: '' }),
      ...(Array.isArray(enriched.modifiers) && enriched.modifiers.length > 0 && (!Array.isArray(item.modifiers) || item.modifiers.length === 0) ? { modifiers: enriched.modifiers } : {}),
      ...(enriched.modifier_options?.enabled && !item.modifier_options?.enabled ? { modifier_options: enriched.modifier_options } : {})
    };
  };

  if (Array.isArray(result.traits)) {
    result.traits = result.traits.map(t => healTraitOrFeatureEntry(t, true));
  }
  if (Array.isArray(result.features)) {
    result.features = result.features.map(f => healTraitOrFeatureEntry(f, false));
  }

  return result;
};

export { sanitizeSubAttributes };
