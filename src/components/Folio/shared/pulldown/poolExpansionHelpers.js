import { ALL_CANONICAL_TRAITS } from '../../../../data/speciesTraitsData';
import { DEFAULT_FEATURES, FEATURE_CATEGORIES } from '../../../../data/featuresData';
import { ALL_CANONICAL_SKILLS, buildNormalizedSkillsCatalog, resolveAllCortexSkillsFromSpec } from '../../../../data/skillsData';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';

export const PRIMARY_ATTRIBUTES = [
  { id: 'attr-strength', name: 'Strength', short: 'STR', category: 'Physical' },
  { id: 'attr-agility', name: 'Agility', short: 'AGI', category: 'Physical' },
  { id: 'attr-stamina', name: 'Stamina', short: 'STA', category: 'Physical' },
  { id: 'attr-intellect', name: 'Intellect', short: 'INT', category: 'Mental' },
  { id: 'attr-wisdom', name: 'Wisdom', short: 'WIS', category: 'Mental' },
  { id: 'attr-charisma', name: 'Charisma', short: 'CHA', category: 'Mental' }
];

export const SUB_ATTRIBUTES = [
  { id: 'attr-might', name: 'Might', short: 'MIG', category: 'Physical', primaryId: 'attr-strength' },
  { id: 'attr-reflex', name: 'Reflex', short: 'REF', category: 'Physical', primaryId: 'attr-agility' },
  { id: 'attr-fortitude', name: 'Fortitude', short: 'FOR', category: 'Physical', primaryId: 'attr-stamina' },
  { id: 'attr-logic', name: 'Reason / Logic', short: 'LOG', category: 'Mental', primaryId: 'attr-intellect' },
  { id: 'attr-will', name: 'Willpower', short: 'WIL', category: 'Mental', primaryId: 'attr-wisdom' },
  { id: 'attr-etiquette', name: 'Etiquette', short: 'ETI', category: 'Mental', primaryId: 'attr-charisma' }
];


export const normalizeTraitName = (trait) => {
  if (!trait) return '';
  const raw = typeof trait === 'object' ? (trait.name || trait.title || trait.id || '') : String(trait);
  const cleaned = raw.replace(/^(trait|feature|hindrance|disadvantage)-/i, '').replace(/[-_]/g, ' ').trim();
  return cleaned.replace(/\b\w/g, c => c.toUpperCase());
};

export const identityCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

export const normalizeSkillRecord = (s) => {
  if (!s || typeof s !== 'object') return s;
  const sId = (s.id || '').toLowerCase();
  const rawGroup = s.group || s.type || (sId ? sId.split('-')[0] : '') || '';
  const mainGroup = rawGroup.toLowerCase().trim();
  const rawSub = s.subcategory || s.subtype || s.categoryLabel || '';
  const sub = rawSub.toLowerCase().trim();
  const groupTitle = mainGroup ? mainGroup.charAt(0).toUpperCase() + mainGroup.slice(1) : 'General';
  const subTitle = sub ? sub.charAt(0).toUpperCase() + sub.slice(1) : '';

  return {
    ...s,
    group: mainGroup,
    subcategory: s.subcategory || s.subtype || 'General',
    categoryLabel: s.categoryLabel || `${groupTitle}${subTitle ? ' - ' + subTitle : ''}`,
    type: s.type || `${groupTitle}${subTitle ? ' · ' + subTitle : ''}`
  };
};

export const expandSkillGroupPatterns = (recommendedSkills = [], allSkills = ALL_CANONICAL_SKILLS) => {
  const rawCatalog = allSkills?.length > 0 ? allSkills : ALL_CANONICAL_SKILLS;
  const catalog = buildNormalizedSkillsCatalog(rawCatalog, { includeSkillGroups: false }).map(normalizeSkillRecord);
  
  const nameToSkillMap = new Map();
  const groupToSkillsMap = new Map();

  const registerGroupSkill = (grpKey, skill) => {
    const key = grpKey.toLowerCase().trim();
    if (!groupToSkillsMap.has(key)) groupToSkillsMap.set(key, []);
    groupToSkillsMap.get(key).push(skill);
  };

  catalog.forEach(s => {
    // Skip meta-discipline entries that aren't individual rollable skills
    if (s.subtype === 'discipline' || s.id === 'meta-mental') return;

    const sName = (s.name || s.title || '').trim();
    if (sName) {
      nameToSkillMap.set(sName.toLowerCase(), s);
    }
    const sId = (s.id || '').toLowerCase();
    if (sId) {
      nameToSkillMap.set(sId, s);
    }

    const mainGroup = (s.group || s.type || (sId ? sId.split('-')[0] : '') || '').toLowerCase().trim();
    const sub = (s.subcategory || s.subtype || s.categoryLabel || '').toLowerCase().trim();
    const sIdLower = sId;

    if (mainGroup) registerGroupSkill(mainGroup, s);
    if (sub.includes('vocation') || sIdLower.includes('vocation') || (s.type && s.type.toLowerCase().includes('vocation'))) {
      registerGroupSkill('vocation', s);
    }
    if (sub.includes('knowledge') || sIdLower.includes('knowledge') || (s.type && s.type.toLowerCase().includes('knowledge'))) {
      registerGroupSkill('knowledge', s);
    }
    if (sub.includes('general') && mainGroup === 'mental') {
      registerGroupSkill('mental_general', s);
    }
    if (sub.includes('expression') || sIdLower.includes('expression')) registerGroupSkill('expression', s);
    if (sub.includes('manipulation') || sIdLower.includes('manipulation')) registerGroupSkill('manipulation', s);
    if (mainGroup === 'social' || sub.includes('social')) registerGroupSkill('social', s);
    if (mainGroup === 'combat' || sub.includes('combat') || sub.includes('archaic') || sub.includes('modern') || sub.includes('advanced')) {
      registerGroupSkill('combat', s);
    }
    if (sub.includes('archaic')) registerGroupSkill('combat_archaic', s);
    if (sub.includes('modern')) registerGroupSkill('combat_modern', s);
    if (sub.includes('advanced')) registerGroupSkill('combat_advanced', s);
    if (mainGroup === 'physical' || sub.includes('physical')) registerGroupSkill('physical', s);
    if (mainGroup === 'meta' || sub.includes('metafocus') || sub.includes('discipline')) registerGroupSkill('meta', s);

    if (['science', 'technology', 'physics', 'computers', 'academics', 'medicine'].includes(sName.toLowerCase())) {
      registerGroupSkill('science_tech', s);
    }
    if (['artist', 'artificer', 'armorer', 'tailor', 'weaponsmith', 'architect', 'culinarian'].includes(sName.toLowerCase())) {
      registerGroupSkill('artisan', s);
    }
  });

  const rawList = Array.isArray(recommendedSkills) ? recommendedSkills : [recommendedSkills];
  const expandedItemsMap = new Map();
  const packageNotes = [];
  const groupFiltersFound = new Set(['All']);

  const CATEGORY_TERMS = new Set([
    'mental', 'physical', 'social', 'combat', 'meta', 'metafocus', 'discipline', 'disciplines',
    'knowledge', 'knowledges', 'vocation', 'vocations', 'expression', 'manipulation', 'artisan',
    'any', 'all', 'skills', 'skill'
  ]);

  rawList.forEach(raw => {
    if (!raw) return;
    const str = typeof raw === 'object' ? (raw.name || raw.title || raw.skill || raw.id || '') : String(raw);
    const cleanStr = str.trim();
    if (!cleanStr) return;

    const lower = cleanStr.toLowerCase();

    // Check if this string is a category expression rather than a specific skill
    const isCategoryPattern = (
      lower === 'any' ||
      lower === 'all' ||
      lower.includes('(any)') ||
      lower.includes('(all)') ||
      lower.includes(' skills') ||
      lower.startsWith('any ') ||
      lower.startsWith('all ') ||
      (CATEGORY_TERMS.has(lower) && !nameToSkillMap.has(lower)) ||
      lower === 'mental' ||
      lower === 'physical' ||
      lower === 'social' ||
      lower === 'combat' ||
      lower === 'meta' ||
      lower === 'knowledge' ||
      lower === 'vocation'
    );

    // 1. Resolve single, compound, wrapped, or discipline-specific Cortex specs (when not an unrestricted "any"/"utility" wildcard)
    if (!isCategoryPattern && !/\b(?:any|all|utility|choice)\b/i.test(lower)) {
      const specMatches = resolveAllCortexSkillsFromSpec(cleanStr, catalog);
      if (specMatches.length > 0) {
        if (specMatches.length > 1 || /\([^)]*\)|:|\bor\b|\band\/or\b|\d+\s+or\s+\d+/i.test(cleanStr)) {
          if (/\bor\b|\band\/or\b|\d+|choice|specialty/i.test(cleanStr)) {
            packageNotes.push(cleanStr);
          }
        }
        specMatches.forEach((directSkill) => {
          const sName = directSkill.name || directSkill.title;
          const grp = directSkill.subcategory || directSkill.group || 'Specific';
          if (sName && !expandedItemsMap.has(sName.toLowerCase())) {
            expandedItemsMap.set(sName.toLowerCase(), {
              ...directSkill,
              name: sName,
              groupLabel: grp,
              sourceTag: 'Specific'
            });
            groupFiltersFound.add('Specific');
          }
        });
        return;
      }
    }

    // 2. Check for Group & Wildcard Expressions
    let matchedGroup = false;

    // Wildcard ANY / ALL
    if (lower === 'any' || lower === 'all' || lower === 'any skills' || lower === 'all skills') {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Physical');
      groupFiltersFound.add('Mental');
      groupFiltersFound.add('Social');
      groupFiltersFound.add('Combat');
      groupFiltersFound.add('Metafocus');
      catalog.forEach(s => {
        if (s.subtype === 'discipline' || s.id === 'meta-mental') return;
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory || s.group || 'All Skills',
            sourceTag: 'Any'
          });
        }
      });
      return;
    }

    // Mental Category / Pillar
    // Covers "Mental", "Mental (Any)", "Any Mental Skills", etc.
    const isMentalDiscipline = (lower.includes('discipline') || lower.includes('metafocus')) && lower.includes('mental');
    if (lower.includes('mental') && !isMentalDiscipline && !lower.includes('non-mental')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Mental');
      groupFiltersFound.add('Knowledges');
      groupFiltersFound.add('Vocations');
      groupFiltersFound.add('General');

      const mentalSkills = groupToSkillsMap.get('mental') || [];
      mentalSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory ? `Mental - ${s.subcategory}` : 'Mental',
            sourceTag: 'Mental'
          });
        }
      });
    }

    // Physical Category / Pillar
    if (lower.includes('physical') && !lower.includes('non-physical')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Physical');
      const physSkills = groupToSkillsMap.get('physical') || [];
      physSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Physical',
            sourceTag: 'Physical'
          });
        }
      });
    }

    // Social Category / Pillar
    if (lower.includes('social')) {
      matchedGroup = true;
      if (!lower.includes('vocation')) packageNotes.push(cleanStr);
      groupFiltersFound.add('Social');
      groupFiltersFound.add('Expression');
      groupFiltersFound.add('Manipulation');
      const socSkills = groupToSkillsMap.get('social') || [];
      socSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory ? `Social - ${s.subcategory}` : 'Social',
            sourceTag: 'Social'
          });
        }
      });
    }

    // Combat Category / Pillar
    if (lower.includes('combat') && !lower.includes('non-combat')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Combat');

      if (lower.includes('archaic')) {
        groupFiltersFound.add('Archaic Combat');
        (groupToSkillsMap.get('combat_archaic') || []).forEach(s => {
          const sName = s.name || s.title;
          if (!expandedItemsMap.has(sName.toLowerCase())) {
            expandedItemsMap.set(sName.toLowerCase(), { ...s, name: sName, groupLabel: 'Combat - Archaic', sourceTag: 'Combat' });
          }
        });
      } else if (lower.includes('modern')) {
        groupFiltersFound.add('Modern Combat');
        (groupToSkillsMap.get('combat_modern') || []).forEach(s => {
          const sName = s.name || s.title;
          if (!expandedItemsMap.has(sName.toLowerCase())) {
            expandedItemsMap.set(sName.toLowerCase(), { ...s, name: sName, groupLabel: 'Combat - Modern', sourceTag: 'Combat' });
          }
        });
      } else if (lower.includes('advanced')) {
        groupFiltersFound.add('Advanced Combat');
        (groupToSkillsMap.get('combat_advanced') || []).forEach(s => {
          const sName = s.name || s.title;
          if (!expandedItemsMap.has(sName.toLowerCase())) {
            expandedItemsMap.set(sName.toLowerCase(), { ...s, name: sName, groupLabel: 'Combat - Advanced', sourceTag: 'Combat' });
          }
        });
      } else {
        const comSkills = groupToSkillsMap.get('combat') || [];
        comSkills.forEach(s => {
          const sName = s.name || s.title;
          if (!expandedItemsMap.has(sName.toLowerCase())) {
            expandedItemsMap.set(sName.toLowerCase(), {
              ...s,
              name: sName,
              groupLabel: s.subcategory ? `Combat - ${s.subcategory}` : 'Combat',
              sourceTag: 'Combat'
            });
          }
        });
      }
    }

    // Vocations
    if (lower.includes('vocation')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Vocations');
      const vocSkills = groupToSkillsMap.get('vocation') || [];
      vocSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Vocation',
            sourceTag: 'Vocations'
          });
        }
      });
    }

    // Artisan Vocations
    if (lower.includes('artisan')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Artisan');
      const artSkills = groupToSkillsMap.get('artisan') || [];
      artSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Artisan Vocation',
            sourceTag: 'Artisan'
          });
        }
      });
    }

    // Knowledges
    if (lower.includes('knowledge') && (!lower.includes('(') || lower.includes('(any)'))) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Knowledges');
      const knowSkills = groupToSkillsMap.get('knowledge') || [];
      knowSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Knowledge',
            sourceTag: 'Knowledges'
          });
        }
      });
    }

    // Expression
    if (lower.includes('expression')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Expression');
      const exprSkills = groupToSkillsMap.get('expression') || [];
      exprSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Social - Expression',
            sourceTag: 'Expression'
          });
        }
      });
    }

    // Manipulation
    if (lower.includes('manipulation')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Manipulation');
      const manipSkills = groupToSkillsMap.get('manipulation') || [];
      manipSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Social - Manipulation',
            sourceTag: 'Manipulation'
          });
        }
      });
    }

    // Science & Tech
    if (lower.includes('science') || (lower.includes('technology') && lower.includes('skill') && !lower.includes('knowledge (technology)'))) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Science & Tech');
      const sciSkills = groupToSkillsMap.get('science_tech') || [];
      sciSkills.forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: 'Science & Tech',
            sourceTag: 'Science & Tech'
          });
        }
      });
    }

    // Metafocus / Disciplines
    if (lower.includes('discipline') || lower.includes('metafocus') || lower.includes('attune') || (lower.includes('meta') && !lower.includes('metal'))) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Metafocus');

      // Check if one or more specific disciplines are named (e.g. "Discipline: Entropy or Illusion")
      const disciplineFilters = new Set();
      if (lower.includes('dimension')) disciplineFilters.add('dimension');
      if (lower.includes('energy')) disciplineFilters.add('energy');
      if (lower.includes('entropy')) disciplineFilters.add('entropy');
      if (lower.includes('illusion')) disciplineFilters.add('illusion');
      if (lower.includes('matter')) disciplineFilters.add('matter');
      if (lower.includes('mental')) disciplineFilters.add('mental');

      const metaSkills = groupToSkillsMap.get('meta') || [];
      metaSkills.forEach(s => {
        const sDisc = String(s.discipline || s.subcategory || '').toLowerCase();
        if (disciplineFilters.size > 0 && !disciplineFilters.has(sDisc)) {
          return;
        }
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.discipline || s.subcategory ? `Discipline: ${s.discipline || s.subcategory}` : 'Metafocus',
            sourceTag: 'Metafocus'
          });
        }
      });
    }

    // Utility Choice (e.g. "Combat or Utility Choice (+4)")
    if (lower.includes('utility')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Physical');
      groupFiltersFound.add('Mental');
      [...(groupToSkillsMap.get('physical') || []), ...(groupToSkillsMap.get('mental') || [])].forEach(s => {
        const sName = s.name || s.title;
        if (sName && !expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory ? `${s.group === 'physical' ? 'Physical' : 'Mental'} - ${s.subcategory}` : (s.group || 'Utility'),
            sourceTag: 'Utility'
          });
        }
      });
    }

    // Non-Combat
    if (lower.includes('non-combat')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Non-Combat');
      catalog.filter(s => (s.group || '').toLowerCase() !== 'combat').forEach(s => {
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory || s.group || 'Non-Combat',
            sourceTag: 'Non-Combat'
          });
        }
      });
    }

    // If specific knowledge with parenthesized value e.g. "Knowledge (Nature)" or "Knowledge (Science - Biology)"
    const parenMatch = cleanStr.match(/^([^(]+)\(([^)]+)\)$/);
    if (parenMatch) {
      const inner = parenMatch[2].trim().toLowerCase();
      // Check if inner matches any skill
      if (nameToSkillMap.has(inner)) {
        const s = nameToSkillMap.get(inner);
        const sName = s.name || s.title;
        if (!expandedItemsMap.has(sName.toLowerCase())) {
          expandedItemsMap.set(sName.toLowerCase(), {
            ...s,
            name: sName,
            groupLabel: s.subcategory || s.group || 'Specific Skill',
            sourceTag: 'Specific'
          });
          groupFiltersFound.add('Specific');
        }
      } else {
        // Try fuzzy or multi-part like "Science - Biology" or "Melee/Pistol"
        const parts = inner.split(/[-/,\\]+/).map(p => p.trim());
        parts.forEach(p => {
          if (nameToSkillMap.has(p)) {
            const s = nameToSkillMap.get(p);
            const sName = s.name || s.title;
            if (!expandedItemsMap.has(sName.toLowerCase())) {
              expandedItemsMap.set(sName.toLowerCase(), {
                ...s,
                name: sName,
                groupLabel: s.subcategory || s.group || 'Specific Skill',
                sourceTag: 'Specific'
              });
              groupFiltersFound.add('Specific');
            }
          }
        });
      }
    }

    // Scan for any specific named skill within compound sentences (if not already matched)
    if (!matchedGroup) {
      catalog.forEach(s => {
        if (s.subtype === 'discipline' || s.id === 'meta-mental') return;
        const sName = (s.name || s.title || '').toLowerCase();
        if (sName.length >= 4 && (new RegExp(`\\b${sName}\\b`, 'i')).test(cleanStr)) {
          if (!expandedItemsMap.has(sName)) {
            expandedItemsMap.set(sName, {
              ...s,
              name: s.name || s.title,
              groupLabel: s.subcategory || s.group || 'Specific Skill',
              sourceTag: 'Specific'
            });
            groupFiltersFound.add('Specific');
          }
        }
      });
    }

    if (!matchedGroup && expandedItemsMap.size === 0 && !CATEGORY_TERMS.has(lower)) {
      // Never fabricate custom skills from pillar package specs; keep guidance text in packageNotes only.
      packageNotes.push(cleanStr);
    }
  });

  return {
    items: Array.from(expandedItemsMap.values()),
    packageNotes: Array.from(new Set(packageNotes)),
    groupFilters: [...Array.from(groupFiltersFound).filter(g => g !== 'All'), 'All']
  };
};

/**
 * Intelligent Feature Pattern Expander: Expands group lines (e.g. "Take Features from any Acute Sense Line",
 * "Combat Features", "Ability Features") into the full list of candidate features.
 */
export const expandFeatureGroupPatterns = (recommendedFeatures = [], allFeatures = DEFAULT_FEATURES) => {
  const catalog = allFeatures?.length > 0 ? allFeatures : DEFAULT_FEATURES;

  const nameToFeatMap = new Map();
  const catToFeatsMap = new Map();

  catalog.forEach(f => {
    const fName = (f.name || f.title || '').trim();
    if (fName) {
      nameToFeatMap.set(fName.toLowerCase(), f);
      nameToFeatMap.set(normalizeTraitName(fName).toLowerCase(), f);
    }
    const fId = (f.id || '').toLowerCase();
    if (fId) {
      nameToFeatMap.set(fId, f);
    }
    const cat = (f.category || f.type || 'General').trim();
    const catLower = cat.toLowerCase();
    if (!catToFeatsMap.has(catLower)) catToFeatsMap.set(catLower, []);
    catToFeatsMap.get(catLower).push(f);
  });

  const rawList = Array.isArray(recommendedFeatures) ? recommendedFeatures : [recommendedFeatures];
  const expandedItemsMap = new Map();
  const packageNotes = [];
  const groupFiltersFound = new Set(['All']);

  rawList.forEach(raw => {
    if (!raw) return;
    const str = typeof raw === 'object' ? (raw.name || raw.title || raw.id || '') : String(raw);
    const cleanStr = str.trim();
    if (!cleanStr) return;

    const lower = cleanStr.toLowerCase();
    const spaceLower = lower.replace(/[_-]+/g, ' ');

    // 1. Direct Feature Match
    let directFeat = nameToFeatMap.get(lower) || nameToFeatMap.get(normalizeTraitName(cleanStr).toLowerCase());
    if (directFeat) {
      const fName = directFeat.name || directFeat.title;
      if (!expandedItemsMap.has(fName.toLowerCase())) {
        expandedItemsMap.set(fName.toLowerCase(), {
          ...directFeat,
          name: fName,
          groupLabel: directFeat.category || 'Specific Feature',
          sourceTag: directFeat.category || 'Specific'
        });
        groupFiltersFound.add(directFeat.category || 'Specific');
      }
      return;
    }

    // 2. Group / Wildcard / Line Expressions
    let matchedGroup = false;

    // All / Any Feature Wildcard
    if (spaceLower === 'cat all features' || spaceLower === 'all features' || spaceLower === 'any feature' || spaceLower === 'any features') {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      catalog.forEach(f => {
        const fName = f.name || f.title;
        const fCat = f.category || 'General';
        groupFiltersFound.add(fCat);
        if (!expandedItemsMap.has(fName.toLowerCase())) {
          expandedItemsMap.set(fName.toLowerCase(), {
            ...f,
            name: fName,
            groupLabel: fCat,
            sourceTag: fCat
          });
        }
      });
    }

    // Acute Sense Line
    if (spaceLower.includes('acute') || spaceLower.includes('senses line') || spaceLower.includes('sense line')) {
      matchedGroup = true;
      packageNotes.push(cleanStr);
      groupFiltersFound.add('Acute Senses');
      catalog.filter(f => {
        const name = (f.name || f.title || '').toLowerCase();
        const desc = (f.description || f.mechanic || '').toLowerCase();
        return name.includes('acute') || desc.includes('acute sense');
      }).forEach(f => {
        const fName = f.name || f.title;
        if (!expandedItemsMap.has(fName.toLowerCase())) {
          expandedItemsMap.set(fName.toLowerCase(), {
            ...f,
            name: fName,
            groupLabel: 'Acute Sense Line',
            sourceTag: 'Acute Senses'
          });
        }
      });
    }

    // Category matches
    FEATURE_CATEGORIES.forEach(cat => {
      const catLower = cat.toLowerCase();
      if (spaceLower === catLower || spaceLower.includes(`${catLower} feature`) || spaceLower.includes(`${catLower} features`)) {
        matchedGroup = true;
        packageNotes.push(cleanStr);
        groupFiltersFound.add(cat);
        const featsInCat = catToFeatsMap.get(catLower) || [];
        featsInCat.forEach(f => {
          const fName = f.name || f.title;
          if (!expandedItemsMap.has(fName.toLowerCase())) {
            expandedItemsMap.set(fName.toLowerCase(), {
              ...f,
              name: fName,
              groupLabel: cat,
              sourceTag: cat
            });
          }
        });
      }
    });

    if (!matchedGroup && expandedItemsMap.size === 0) {
      expandedItemsMap.set(cleanStr.toLowerCase(), {
        id: `feat_${cleanStr.toLowerCase().replace(/\s+/g, '_')}`,
        name: cleanStr,
        category: 'Feature',
        groupLabel: 'Custom',
        sourceTag: 'Custom'
      });
    }
  });

  return {
    items: Array.from(expandedItemsMap.values()),
    packageNotes: Array.from(new Set(packageNotes)),
    groupFilters: [...Array.from(groupFiltersFound).filter(g => g !== 'All'), 'All']
  };
};

/**
 * Intelligent Trait Pattern Expander: Expands group expressions into specific trait lists.
 */
export const expandTraitGroupPatterns = (recommendedTraits = [], allTraits = ALL_CANONICAL_TRAITS) => {
  const catalogMap = new Map();
  ALL_CANONICAL_TRAITS.forEach(t => {
    const key = (t.id || t.name || '').toLowerCase();
    if (key) catalogMap.set(key, t);
  });
  if (Array.isArray(allTraits)) {
    [...allTraits].reverse().forEach(t => {
      const key = (t.id || t.name || '').toLowerCase();
      if (key) catalogMap.set(key, { ...(catalogMap.get(key) || {}), ...t });
    });
  }
  const catalog = Array.from(catalogMap.values());
  const nameToTraitMap = new Map();
  const registerTrait = (t) => {
    if (!t) return;
    const tName = (t.name || t.title || '').trim();
    if (tName) {
      nameToTraitMap.set(tName.toLowerCase(), t);
      nameToTraitMap.set(normalizeTraitName(tName).toLowerCase(), t);
    }
    const tId = (t.id || '').toLowerCase();
    if (tId) {
      nameToTraitMap.set(tId, t);
    }
  };
  ALL_CANONICAL_TRAITS.forEach(registerTrait);
  if (Array.isArray(allTraits)) {
    [...allTraits].reverse().forEach(registerTrait);
  }

  const rawList = Array.isArray(recommendedTraits) ? recommendedTraits : [recommendedTraits];
  const expandedItemsMap = new Map();
  const packageNotes = [];
  const groupFiltersFound = new Set(['All']);

  rawList.forEach(raw => {
    if (!raw) return;
    const str = typeof raw === 'object' ? (raw.name || raw.title || raw.id || '') : String(raw);
    const cleanStr = str.trim();
    if (!cleanStr) return;

    const lower = cleanStr.toLowerCase();
    const cleanNorm = normalizeTraitName(cleanStr).toLowerCase();

    let directTrait = nameToTraitMap.get(lower) || nameToTraitMap.get(cleanNorm);
    if (directTrait) {
      const mergedTrait = typeof raw === 'object' ? { ...directTrait, ...raw } : directTrait;
      const tName = mergedTrait.name || mergedTrait.title;
      if (!expandedItemsMap.has(tName.toLowerCase())) {
        expandedItemsMap.set(tName.toLowerCase(), {
          ...mergedTrait,
          name: tName,
          groupLabel: mergedTrait.classification || mergedTrait.trait_tier || 'Trait',
          sourceTag: mergedTrait.classification || 'Specific'
        });
        groupFiltersFound.add(mergedTrait.classification || mergedTrait.trait_tier || 'Specific');
      }
      return;
    }

    // Check group expressions (e.g. "Physical Traits", "Mental Traits", "Social Traits")
    let matchedGroup = false;
    ['physical', 'mental', 'social', 'biological', 'combat'].forEach(cls => {
      if (lower.includes(`${cls} trait`) || lower.includes(`${cls} traits`) || lower === cls) {
        matchedGroup = true;
        packageNotes.push(cleanStr);
        const tag = cls.charAt(0).toUpperCase() + cls.slice(1);
        groupFiltersFound.add(tag);
        catalog.filter(t => (t.classification || t.type || '').toLowerCase() === cls).forEach(t => {
          const tName = t.name || t.title;
          if (!expandedItemsMap.has(tName.toLowerCase())) {
            expandedItemsMap.set(tName.toLowerCase(), {
              ...t,
              name: tName,
              groupLabel: tag,
              sourceTag: tag
            });
          }
        });
      }
    });

    if (!matchedGroup && !expandedItemsMap.has(cleanNorm) && !expandedItemsMap.has(lower)) {
      expandedItemsMap.set(cleanNorm, {
        id: `trait_${cleanNorm.replace(/\s+/g, '_')}`,
        name: normalizeTraitName(cleanStr) || cleanStr,
        category: 'traits',
        groupLabel: 'Custom',
        sourceTag: 'Custom'
      });
    }
  });

  return {
    items: Array.from(expandedItemsMap.values()),
    packageNotes: Array.from(new Set(packageNotes)),
    groupFilters: [...Array.from(groupFiltersFound).filter(g => g !== 'All'), 'All']
  };
};

export const THEME_STYLES = {
  cyan: {
    border: 'border-cyan-500/40',
    borderFocus: 'border-cyan-400',
    bg: 'bg-cyan-950/20',
    bgActive: 'bg-cyan-950/40',
    text: 'text-cyan-300',
    textMuted: 'text-cyan-400/80',
    badge: 'bg-cyan-950/80 border-cyan-500/50 text-cyan-300',
    btn: 'bg-cyan-600 hover:bg-cyan-500 text-white',
    glow: 'shadow-[0_0_12px_rgba(34,211,238,0.2)]',
    tag: 'bg-cyan-950 border-cyan-500/60 text-cyan-200'
  },
  amber: {
    border: 'border-amber-500/40',
    borderFocus: 'border-amber-400',
    bg: 'bg-amber-950/20',
    bgActive: 'bg-amber-950/40',
    text: 'text-amber-300',
    textMuted: 'text-amber-400/80',
    badge: 'bg-amber-950/80 border-amber-500/50 text-amber-300',
    btn: 'bg-amber-600 hover:bg-amber-500 text-white',
    glow: 'shadow-[0_0_12px_rgba(245,158,11,0.2)]',
    tag: 'bg-amber-950 border-amber-500/60 text-amber-200'
  },
  emerald: {
    border: 'border-emerald-500/40',
    borderFocus: 'border-emerald-400',
    bg: 'bg-emerald-950/20',
    bgActive: 'bg-emerald-950/40',
    text: 'text-emerald-300',
    textMuted: 'text-emerald-400/80',
    badge: 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300',
    btn: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    glow: 'shadow-[0_0_12px_rgba(16,185,129,0.2)]',
    tag: 'bg-emerald-950 border-emerald-500/60 text-emerald-200'
  },
  purple: {
    border: 'border-purple-500/40',
    borderFocus: 'border-purple-400',
    bg: 'bg-purple-950/20',
    bgActive: 'bg-purple-950/40',
    text: 'text-purple-300',
    textMuted: 'text-purple-400/80',
    badge: 'bg-purple-950/80 border-purple-500/50 text-purple-300',
    btn: 'bg-purple-600 hover:bg-purple-500 text-white',
    glow: 'shadow-[0_0_12px_rgba(168,85,247,0.2)]',
    tag: 'bg-purple-950 border-purple-500/60 text-purple-200'
  },
  sky: {
    border: 'border-sky-500/40',
    borderFocus: 'border-sky-400',
    bg: 'bg-sky-950/20',
    bgActive: 'bg-sky-950/40',
    text: 'text-sky-300',
    textMuted: 'text-sky-400/80',
    badge: 'bg-sky-950/80 border-sky-500/50 text-sky-300',
    btn: 'bg-sky-600 hover:bg-sky-500 text-white',
    glow: 'shadow-[0_0_12px_rgba(14,165,233,0.2)]',
    tag: 'bg-sky-950 border-sky-500/60 text-sky-200'
  }
};

