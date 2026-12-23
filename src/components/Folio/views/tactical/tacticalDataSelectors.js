import { ALL_CANONICAL_SKILLS } from '../../../../data/skillsData';
import { resolveSubAttrScore } from '../../../../utils/attributeUtils';
import { scaleCarryingCapacity } from '../../../../engines/tangentScalingEngine';
import { getEffectiveSkillBonus } from '../../../../utils/combatUtils';
import { resolveMetaSkillForInvocation } from '../../../../utils/metaphysicsUtils';
import { resolveAttuneKeyAttribute } from '../../../../utils/metaKeyAbility';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';
import {
  getInherentSpeciesTraits,
  formatSpeciesTrait,
  normalizeTraitLookupKey,
  cleanTraitDescriptionText,
  isCorruptedTraitDescription,
  isGeneratedTraitId,
  cleanTraitName
} from '../../../../utils/speciesDisplayUtils';
import { resolveCatalogItem } from '../../../../engines/tangentIdentityEngine';
import { DEFAULT_SPECIES } from '../../../../data/speciesData';

export function buildTrainedSkillsByGroup({ characterData, computedModifiers, getAttrTotal, getSkillBreakdown }) {
const groupLabels = {
      combat: '⚔️ Combat Skills',
      physical: '🏃 Physical Skills',
      mental: '🧠 Mental Skills',
      social: '💬 Social Skills',
      meta: '🔮 Metafocus Skills',
      metafocus: '🔮 Metafocus Skills'
    };

    const canonicalMap = new Map();
    ALL_CANONICAL_SKILLS.forEach(s => {
      canonicalMap.set(s.id.toLowerCase(), s);
      const cleanId = s.id.replace(/^[a-z]+-/, '').toLowerCase();
      canonicalMap.set(cleanId, s);
    });

    const trainedSkills = new Map();

    // Also include skills from pillar allocations if not yet written to skill-*-rank
    const rawSkillRanks = new Map();
    Object.entries(characterData).forEach(([key, val]) => {
      if (key.startsWith('skill-') && key.endsWith('-rank')) {
        const rank = parseInt(val, 10) || 0;
        if (rank > 0) {
          const rawId = key.replace('skill-', '').replace('-rank', '').toLowerCase();
          rawSkillRanks.set(rawId, rank);
        }
      }
    });
    ['speciesAllocations', 'occuAllocations', 'originAllocations', 'factionAllocations'].forEach(pk => {
      const allocSkills = characterData[pk]?.skills;
      if (allocSkills && typeof allocSkills === 'object') {
        Object.entries(allocSkills).forEach(([sId, rVal]) => {
          const rNum = parseInt(rVal, 10) || 0;
          const lowerId = sId.toLowerCase();
          if (rNum > 0 && !rawSkillRanks.has(lowerId)) {
            rawSkillRanks.set(lowerId, rNum);
          }
        });
      }
    });

    rawSkillRanks.forEach((rank, rawId) => {
      const cleanId = rawId.replace(/^[a-z]+-/, '');
      const canon = canonicalMap.get(rawId) || canonicalMap.get(cleanId);
      const fullSkillId = canon?.id || rawId;
      const name = canon?.name || characterData[`skill-${rawId}-name`] || characterData[`skill-${cleanId}-name`] || cleanId.replace(/-/g, ' ');
      const group = canon?.group === 'meta' ? 'metafocus' : (canon?.group || 'combat');
      const baseAttr = canon?.baseAttr || 'attr-agility';
      const attrKey = baseAttr.replace('attr-', '');
      const attrScore = getAttrTotal ? getAttrTotal(baseAttr) : parseInt(characterData[baseAttr] || 0, 10);

      let total = attrScore + getEffectiveSkillBonus(fullSkillId, characterData, computedModifiers);
      if (typeof getSkillBreakdown === 'function') {
        const bd = getSkillBreakdown(fullSkillId, attrKey);
        if (bd && typeof bd.total === 'number') {
          total = bd.total;
        }
      }

      if (!trainedSkills.has(cleanId) || rank > trainedSkills.get(cleanId).rank) {
        trainedSkills.set(cleanId, {
          id: cleanId,
          fullId: fullSkillId,
          name,
          group,
          rank,
          baseAttr,
          attrKey: attrKey.toUpperCase().slice(0, 3),
          attrScore,
          total,
          description: canon?.description || ''
        });
      }
    });

    const groups = {};
    trainedSkills.forEach(skill => {
      const grp = skill.group || 'combat';
      if (!groups[grp]) groups[grp] = [];
      groups[grp].push(skill);
    });

    Object.values(groups).forEach(list => {
      list.sort((a, b) => a.name.localeCompare(b.name));
    });

    const order = ['combat', 'physical', 'mental', 'social', 'metafocus'];
    const result = [];
    order.forEach(gKey => {
      if (groups[gKey] && groups[gKey].length > 0) {
        result.push({
          key: gKey,
          label: groupLabels[gKey] || `${gKey.toUpperCase()} Skills`,
          skills: groups[gKey]
        });
      }
    });

    Object.keys(groups).forEach(gKey => {
      if (!order.includes(gKey) && groups[gKey].length > 0) {
        result.push({
          key: gKey,
          label: groupLabels[gKey] || `${gKey.toUpperCase()} Skills`,
          skills: groups[gKey]
        });
      }
    });

    return result;
}

export function buildPillarTraitsData({ characterData, factionName, occuName, originName, speciesName }) {
const specObj = speciesName ? (resolveCatalogItem('species', speciesName) || DEFAULT_SPECIES.find(s => (s.name || s.id || '').toLowerCase() === String(speciesName).toLowerCase())) : null;

    // Helper to normalize trait entry
    const normalizeTrait = (raw, defaultSource, isGrantedDefault = false) => {
      if (!raw) return null;
      const feat = enrichItemWithModifiers(raw);
      const formatted = formatSpeciesTrait(raw, specObj);
      const rawName = typeof feat === 'object' ? (feat.name || feat.title || feat.id || '') : String(feat);
      const isSlugOrGen = !rawName || /^(?:trait|feature)[-_]/i.test(rawName) || isGeneratedTraitId(rawName);
      const bestName = (formatted?.name && formatted.name !== 'Species Adaptation') ? formatted.name : '';
      const name = (!isSlugOrGen && (!bestName || normalizeTraitLookupKey(rawName) !== normalizeTraitLookupKey(bestName)))
        ? rawName
        : (bestName || cleanTraitName(rawName));
      if (!name) return null;
      const rawDesc = typeof feat === 'object' ? (feat.description || feat.desc || feat.summary || feat.effect || '') : '';
      const rules = (typeof feat === 'object' ? (feat.rules || feat.mechanic || '') : '') || formatted?.mechanic || formatted?.tooltip?.rules || '';
      const desc = cleanTraitDescriptionText(
        (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || formatted?.description || formatted?.tooltip?.description || '',
        rules
      );
      const source = typeof feat === 'object' ? (feat.source || defaultSource) : defaultSource;
      const cp = typeof feat === 'object' && feat.cp !== undefined ? feat.cp : (isGrantedDefault ? 0 : 1);
      const isGranted = Boolean(isGrantedDefault || cp === 0 || feat.isGranted || feat.isInherent || source?.toLowerCase().includes('inherent') || defaultSource?.toLowerCase().includes('inherent'));
      return {
        id: (!isGeneratedTraitId(feat?.id) && feat?.id) || (!isGeneratedTraitId(formatted?.id) && formatted?.id) || name,
        name,
        description: desc,
        rules,
        source,
        cp: isGranted ? 0 : 1,
        isGranted,
        category: typeof feat === 'object' ? (feat.category || feat.type || 'Trait') : 'Trait',
        modifiers: Array.isArray(feat?.modifiers) ? feat.modifiers : []
      };
    };

    const seenNames = new Set();
    const addUnique = (list, item) => {
      if (!item) return;
      const key = normalizeTraitLookupKey(item.name) || String(item.name || '').toLowerCase().trim();
      if (key && !seenNames.has(key)) {
        seenNames.add(key);
        list.push(item);
      }
    };

    // 1. Species Pillar
    const speciesList = [];
    if (specObj) {
      const inherentList = getInherentSpeciesTraits(specObj);
      inherentList.forEach(t => {
        const canonical = formatSpeciesTrait(t, specObj);
        if (canonical) {
          addUnique(speciesList, {
            id: canonical.id || String(t),
            name: canonical.name || String(t),
            description: canonical.tooltip?.description || 'Inherent species trait.',
            rules: canonical.tooltip?.rules || '',
            source: 'Species Inherent',
            cp: 0,
            isGranted: true,
            category: 'Species Trait',
            modifiers: []
          });
        }
      });
    }
    const speciesAlloc = characterData.speciesAllocations?.traits || [];
    speciesAlloc.forEach(t => addUnique(speciesList, normalizeTrait(t, 'Species', false)));
    (characterData.speciesAllocations?.features || []).forEach(f => addUnique(speciesList, normalizeTrait(f, 'Species', false)));

    // 2. Occupation Pillar
    const occuList = [];
    const occuAlloc = characterData.occuAllocations?.traits || [];
    occuAlloc.forEach(t => addUnique(occuList, normalizeTrait(t, 'Occupation', false)));
    (characterData.occuAllocations?.features || []).forEach(f => addUnique(occuList, normalizeTrait(f, 'Occupation', false)));

    // 3. Origin Pillar
    const originList = [];
    const originAlloc = characterData.originAllocations?.traits || [];
    originAlloc.forEach(t => addUnique(originList, normalizeTrait(t, 'Origin', false)));
    (characterData.originAllocations?.features || []).forEach(f => addUnique(originList, normalizeTrait(f, 'Origin', false)));

    // 4. Faction Pillar
    const factionList = [];
    const factionAlloc = characterData.factionAllocations?.traits || [];
    factionAlloc.forEach(t => addUnique(factionList, normalizeTrait(t, 'Faction', false)));
    (characterData.factionAllocations?.features || []).forEach(f => addUnique(factionList, normalizeTrait(f, 'Faction', false)));

    // Sort characterData.traits into pillars or general
    const rawTraits = Array.isArray(characterData.traits) ? characterData.traits : [];
    rawTraits.forEach(t => {
      const src = (typeof t === 'object' ? (t.source || t.columnCategory || t.category || '') : '').toLowerCase();
      if (src.includes('species')) {
        addUnique(speciesList, normalizeTrait(t, 'Species', false));
      } else if (src.includes('occu')) {
        addUnique(occuList, normalizeTrait(t, 'Occupation', false));
      } else if (src.includes('origin')) {
        addUnique(originList, normalizeTrait(t, 'Origin', false));
      } else if (src.includes('faction')) {
        addUnique(factionList, normalizeTrait(t, 'Faction', false));
      }
    });

    // General Features
    const generalList = [];
    (Array.isArray(characterData.features) ? characterData.features : []).forEach(f => {
      const isAwakened = typeof f === 'object' && (f.source?.toLowerCase().includes('awakened') || (f.name || '').toLowerCase().startsWith('awakened:'));
      if (!isAwakened) {
        const norm = normalizeTrait(f, 'Purchased Feature', false);
        if (norm) {
          const key = String(norm.name || '').toLowerCase().trim();
          if (!seenNames.has(key)) {
            seenNames.add(key);
            generalList.push(norm);
          }
        }
      }
    });
    rawTraits.forEach(t => {
      const norm = normalizeTrait(t, 'General Trait', false);
      if (norm) {
        const key = String(norm.name || '').toLowerCase().trim();
        if (!seenNames.has(key)) {
          seenNames.add(key);
          generalList.push(norm);
        }
      }
    });

    // ONLY SHOW PILLAR IF PILLAR IS CHOSEN AND HAS AT LEAST 1 ENTRY
    const pillars = [
      {
        id: 'species',
        title: 'Species Traits',
        pillarName: speciesName,
        icon: '🧬',
        color: 'emerald',
        traits: speciesList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'occupation',
        title: 'Occupation Traits',
        pillarName: occuName,
        icon: '💼',
        color: 'cyan',
        traits: occuList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'origin',
        title: 'Origin Traits',
        pillarName: originName,
        icon: '🌍',
        color: 'amber',
        traits: originList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'faction',
        title: 'Faction Traits',
        pillarName: factionName,
        icon: '🏛️',
        color: 'purple',
        traits: factionList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      }
    ].filter(p => Boolean(p.pillarName && p.traits.length > 0));

    const totalTraitsCount = pillars.reduce((sum, p) => sum + p.traits.length, 0) + generalList.length;

    return {
      pillars,
      generalList,
      totalTraitsCount
    };
}

export function buildTacticalAspectsBundle({ attrWis, characterData, computedModifiers, pillarTraitsData }) {
  const awakenedDisciplines = (() => {
if (!Array.isArray(characterData.awakened)) return [];
    return characterData.awakened.filter(Boolean).map(awk => (
      typeof awk === 'object' ? awk : { name: String(awk) }
    ));
  })();
  const invocationsList = (() => {
if (!Array.isArray(characterData.invocations)) return [];
    return characterData.invocations.filter(Boolean).map((inv, idx) => {
      const obj = typeof inv === 'object' ? inv : { name: String(inv) };
      const metaInfo = resolveMetaSkillForInvocation(obj);
      const baseSkillId = obj.baseSkillId || metaInfo?.baseSkillId || 'meta-attune';
      const metaSkillBonus = getEffectiveSkillBonus(baseSkillId, characterData, computedModifiers);
      const rank = parseInt(obj.rank || obj.level || 1, 10) || 1;
      const mod = parseInt(obj.mod || 0, 10) || 0;
      const total = attrWis + metaSkillBonus + rank + mod;
      return {
        id: obj.id || `inv_${idx}`,
        name: obj.name || obj.title || 'Invocation',
        discipline: obj.discipline || metaInfo?.discipline || 'Metaphysics',
        subSkill: obj.subSkill || metaInfo?.subSkill || '',
        baseDC: obj.baseDC || 15,
        total,
        rank,
        desc: obj.description || obj.desc || ''
      };
    });
  })();
  const augmentationsList = (() => {
const list = [];
    const seen = new Set();
    const addAug = (aug) => {
      if (!aug) return;
      const name = typeof aug === 'object' ? (aug.name || aug.title || '') : String(aug);
      if (!name || seen.has(name.toLowerCase())) return;
      seen.add(name.toLowerCase());
      list.push(typeof aug === 'object' ? aug : { name, type: 'Chassis Cyberware' });
    };

    if (Array.isArray(characterData.augmentations)) {
      characterData.augmentations.forEach(addAug);
    }
    if (Array.isArray(characterData['property-augmentations'])) {
      characterData['property-augmentations'].forEach(addAug);
    }
    list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    return list;
  })();
  const allAspects = (() => {
const list = [];
    // 1. Pillar Traits
    pillarTraitsData.pillars.forEach(p => {
      p.traits.forEach(t => {
        list.push({
          ...t,
          subfeature: 'traits',
          pillarId: p.id,
          pillarTitle: p.title,
          aspectType: `${p.pillarName} ${t.isGranted ? '[Granted]' : '[Chosen]'}`
        });
      });
    });
    // General Features
    pillarTraitsData.generalList.forEach(t => {
      list.push({
        ...t,
        subfeature: 'traits',
        pillarId: 'general',
        pillarTitle: 'General Features',
        aspectType: 'Purchased Feature'
      });
    });
    // 2. Awakened Disciplines
    awakenedDisciplines.forEach((awk, idx) => {
      list.push({
        id: `awk_${idx}`,
        name: awk.name || 'Awakened Discipline',
        category: 'Awakened Domain',
        source: 'Metaphysics',
        description: awk.description || awk.desc || 'Awakened discipline resonance.',
        subfeature: 'metaphysics',
        aspectType: 'Awakened Domain'
      });
    });
    // 3. Learned Invocations
    invocationsList.forEach(inv => {
      list.push({
        id: inv.id,
        name: inv.name,
        category: inv.discipline || 'Metaphysics',
        source: 'Invocation',
        description: inv.desc || `Rank ${inv.rank} Invocation. Base Target DC ${inv.baseDC}.`,
        subfeature: 'metaphysics',
        aspectType: 'Learned Invocation',
        baseDC: inv.baseDC,
        total: inv.total,
        rank: inv.rank,
        discipline: inv.discipline
      });
    });
    // 4. Augmentations
    augmentationsList.forEach((aug, idx) => {
      list.push({
        id: aug.id || `aug_${idx}`,
        name: aug.name || `Augmentation #${idx + 1}`,
        category: aug.type || 'Chassis Cyberware',
        source: 'Augmentation',
        description: aug.description || aug.desc || aug.summary || 'Cybernetic / synthetic enhancement installed.',
        subfeature: 'augmentations',
        aspectType: 'Installed Augmentation',
        tl: aug.tl || null,
        cost: aug.cost || null
      });
    });
    return list;
  })();
  return { awakenedDisciplines, invocationsList, augmentationsList, allAspects };
}

export function buildTacticalPropertyCatalog({ getArray }) {
const rawCategories = [
      {
        id: 'weaponry',
        name: 'Weaponry',
        icon: '⚔️',
        color: 'amber',
        items: [...getArray('weapons', 'weaponry'), ...getArray('property-weaponry')]
      },
      {
        id: 'armoring',
        name: 'Armoring',
        icon: '🛡️',
        color: 'emerald',
        items: [...getArray('armoring', 'armor'), ...getArray('property-armoring')]
      },
      {
        id: 'gear',
        name: 'Gear & Equipment',
        icon: '🎒',
        color: 'cyan',
        items: [...getArray('gear', 'equipment'), ...getArray('property-gear')]
      },
      {
        id: 'mecha',
        name: 'Vehicles, Mechs & Drones',
        icon: '🤖',
        color: 'purple',
        items: [...getArray('mecha', 'mech'), ...getArray('property-mech')]
      },
      {
        id: 'architecture',
        name: 'Architecture & Real Estate',
        icon: '🏛️',
        color: 'blue',
        items: [...getArray('architecture', 'structures'), ...getArray('property-architecture')]
      },
      {
        id: 'other',
        name: 'Valuables & Misc',
        icon: '📦',
        color: 'slate',
        items: [...getArray('other', 'misc'), ...getArray('property-other')]
      }
    ];

    const categories = rawCategories.map(cat => {
      const seen = new Set();
      const cleanItems = [];
      cat.items.forEach((raw, idx) => {
        if (!raw) return;
        const itemObj = typeof raw === 'object' ? raw : { name: String(raw) };
        const name = itemObj.name || itemObj.title || itemObj.label || `Item #${idx + 1}`;
        const key = `${name.toLowerCase()}_${itemObj.id || idx}`;
        if (!seen.has(key)) {
          seen.add(key);
          cleanItems.push({
            id: itemObj.id || `prop_${cat.id}_${idx}`,
            name,
            qty: parseInt(itemObj.qty ?? itemObj.quantity ?? 1, 10) || 1,
            weight: parseFloat(itemObj.weight ?? itemObj.wt ?? itemObj.mass ?? 0) || 0,
            tl: itemObj.tl || itemObj.techLevel || null,
            cost: itemObj.cost || itemObj.price || null,
            category: cat.name,
            categoryId: cat.id,
            damage: itemObj.damage || itemObj.damageExpr || null,
            attackMod: parseInt(itemObj.attackMod || itemObj.mod || 0, 10),
            armorDr: itemObj.armor || itemObj.dr || itemObj.defense || null,
            range: itemObj.range || null,
            desc: itemObj.description || itemObj.desc || itemObj.effect || itemObj.summary || '',
            properties: itemObj.properties || itemObj.tags || []
          });
        }
      });
      return {
        ...cat,
        items: cleanItems
      };
    }).filter(cat => cat.items.length > 0);

    const allItems = categories.flatMap(c => c.items);
    return {
      categories,
      allItems
    };
}
