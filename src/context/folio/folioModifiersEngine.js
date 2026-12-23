import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias, resolveCanonicalOrCortexSkill, resolveAllCortexSkillsFromSpec, BANNED_SKILL_CATEGORY_TOKENS } from '../../data/skillsData';
import {
  enrichItemWithModifiers,
  parseModifiersFromText,
  isSkillTargetMatch,
  extractEquipmentSkillModifiers
} from '../../engines/tangentModifierEngine';
import { resolveCatalogItem, formatGrantedCost } from '../../engines/tangentEntityEngines';
import { getEnrichedTraitData } from '../../data/speciesTraitsData';
import { getEnrichedFeatureData } from '../../data/featuresData';
import {
  formatSpeciesTrait,
  cleanTraitDescriptionText,
  isCorruptedTraitDescription,
  isGeneratedTraitId
} from '../../utils/speciesDisplayUtils';
import { ATTR_NAME_TO_ID, normalizeTraitName } from './folioStatsConstants';

export function computeFolioModifiers({ characterData, dbData }) {
    const attributeMods = {
      'attr-strength': 0,
      'attr-might': 0,
      'attr-agility': 0,
      'attr-reflex': 0,
      'attr-stamina': 0,
      'attr-fortitude': 0,
      'attr-intellect': 0,
      'attr-logic': 0,
      'attr-wisdom': 0,
      'attr-will': 0,
      'attr-charisma': 0,
      'attr-etiquette': 0
    };

    const combatMods = {
      'initiative-mod': 0,
      'defense-mod': 0,
      'attack-mod': 0,
      'move-walk': 0,
      'move-swim': 0,
      'move-climb': 0,
      'move-fly': 0
    };

    const saveMods = {
      Fortitude: 0,
      Reflex: 0,
      Will: 0,
      Concentration: 0
    };

    const attributeModSources = {
      'attr-strength': [],
      'attr-might': [],
      'attr-agility': [],
      'attr-reflex': [],
      'attr-stamina': [],
      'attr-fortitude': [],
      'attr-intellect': [],
      'attr-logic': [],
      'attr-wisdom': [],
      'attr-will': [],
      'attr-charisma': [],
      'attr-etiquette': []
    };

    const mapSaveToAttrId = (saveTarget) => {
      const s = String(saveTarget || '').toLowerCase().trim();
      if (s.includes('fortitude') || s === 'fort') return 'attr-fortitude';
      if (s.includes('reflex') || s === 'ref') return 'attr-reflex';
      if (s.includes('will')) return 'attr-will';
      return null;
    };

    const addAttrModSource = (attrKey, entry) => {
      if (!attrKey || !entry || !entry.val) return;
      const canonicalKey = attrKey === 'attr-reason' ? 'attr-logic' : attrKey === 'attr-willpower' ? 'attr-will' : attrKey;
      if (attributeModSources[canonicalKey]) {
        attributeModSources[canonicalKey].push(entry);
      }
    };

    const activeFeatureModifiers = [];
    const activeTraitModifiers = [];
    const activeHindranceModifiers = [];
    const activeSkillModifiers = [];

    const skillMods = {};

    const resolveItem = (key, colName) => {
      const val = characterData?.[key];
      if (!val) return null;
      if (typeof val === 'object' && val !== null) return val;
      return resolveCatalogItem(colName, val, dbData);
    };

    const isSituationalMod = (m) => Boolean(m?.isSituational || m?.mode === 'situational' || m?.mode === 'conditional' || m?.condition);

    const processIdentity = (identityItem, identityKey, identityTitle) => {
      const pools = [];
      const activeModifiers = [];
      if (!identityItem) return { title: identityTitle, name: 'Not Selected', pools, activeModifiers };

      const name = typeof identityItem === 'object' ? (identityItem.name || identityItem.title || 'Selected') : String(identityItem);

      if (typeof identityItem === 'object') {
        // 1. Inherent Attribute Modifiers (Set values per attribute or sub-attribute)
        const inherentAttrMods = (Array.isArray(identityItem.attribute_modifiers) && identityItem.attribute_modifiers.length > 0)
          ? identityItem.attribute_modifiers
          : (identityItem.inherent_attribute_modifiers || identityItem.specific_attribute_bonuses);
        const hasInherentAttrMods = Array.isArray(inherentAttrMods) && inherentAttrMods.length > 0;
        const inherentSkills = identityItem.inherent_skill_bonuses || identityItem.specific_skill_bonuses || identityItem.granted_skills;
        const hasInherentSkillMods = Array.isArray(inherentSkills) && inherentSkills.length > 0;

        if (hasInherentAttrMods) {
          inherentAttrMods.forEach(b => {
            const aName = typeof b === 'object' ? (b.attribute || b.name || '') : String(b).split(/[:+(]/)[0].trim();
            const aVal = typeof b === 'object' ? (b.bonus ?? b.value ?? 1) : (parseInt(String(b).replace(/[^0-9-]/g, ''), 10) || 1);
            if (aName) {
              const cleanName = aName.toLowerCase().trim();
              const attrKeyMap = {
                'strength': 'attr-strength',
                'might': 'attr-might',
                'agility': 'attr-agility',
                'reflex': 'attr-reflex',
                'stamina': 'attr-stamina',
                'fortitude': 'attr-fortitude',
                'constitution': 'attr-fortitude',
                'intellect': 'attr-intellect',
                'logic': 'attr-logic',
                'wisdom': 'attr-wisdom',
                'will': 'attr-will',
                'charisma': 'attr-charisma',
                'etiquette': 'attr-etiquette'
              };
              const targetKey = attrKeyMap[cleanName] || (cleanName.startsWith('attr-') ? cleanName : `attr-${cleanName}`);
              if (attributeMods[targetKey] !== undefined) {
                attributeMods[targetKey] = (attributeMods[targetKey] || 0) + aVal;
                addAttrModSource(targetKey, {
                  val: aVal,
                  source: `${identityTitle}: ${name}`,
                  name: `${identityTitle}: ${name}`,
                  isSituational: false
                });
              }
              activeModifiers.push({ name: `[${identityTitle}: ${name}] ${aName} ${aVal >= 0 ? '+' : ''}${aVal}`, target: aName.toUpperCase(), value: aVal, type: 'Attribute' });
              pools.push({ name: `Inherent Attr: ${aName} (${aVal >= 0 ? '+' : ''}${aVal})`, awarded: aVal, type: 'Inherent Attr' });
            }
          });
        }

        // Direct Bonus Attribute Point Pools
        const bonusAttrPts = parseInt(identityItem.bonus_attribute_points, 10);
        if (!isNaN(bonusAttrPts) && bonusAttrPts !== 0) {
          pools.push({ name: 'Bonus Attribute Points (ANY)', awarded: bonusAttrPts, type: 'Attr Points' });
        }
        const bonusAttrPhys = parseInt(identityItem.bonus_attribute_points_physical, 10);
        if (!isNaN(bonusAttrPhys) && bonusAttrPhys !== 0) {
          pools.push({ name: 'Bonus PHYSICAL Attribute Points (STR, AGI, STA)', awarded: bonusAttrPhys, type: 'Physical Attr' });
        }
        const bonusAttrMent = parseInt(identityItem.bonus_attribute_points_mental, 10);
        if (!isNaN(bonusAttrMent) && bonusAttrMent !== 0) {
          pools.push({ name: 'Bonus MENTAL Attribute Points (INT, WIS, CHA)', awarded: bonusAttrMent, type: 'Mental Attr' });
        }
        const bonusAttrPrim = parseInt(identityItem.bonus_attribute_points_primary, 10);
        if (!isNaN(bonusAttrPrim) && bonusAttrPrim !== 0) {
          pools.push({ name: 'Bonus Primary Attribute Points', awarded: bonusAttrPrim, type: 'Primary Attr' });
        }
        const bonusAttrSub = parseInt(identityItem.bonus_attribute_points_sub, 10);
        if (!isNaN(bonusAttrSub) && bonusAttrSub !== 0) {
          pools.push({ name: 'Bonus Sub-Attribute Points', awarded: bonusAttrSub, type: 'Sub-Attr Points' });
        }

        // 2. Modifiers Array Resolution
        const applyModifier = (modRef, sourceLabel, skipDuplicateInherent = false) => {
          let mod = null;
          if (typeof modRef === 'object' && modRef !== null) {
            mod = modRef;
          } else if (typeof modRef === 'string') {
            const allMods = dbData.modifiers || [];
            mod = allMods.find(m => 
              (m.name && m.name.toLowerCase() === modRef.toLowerCase()) || 
              m.id === modRef
            ) || { name: modRef };
          }
          if (!mod) return;

          const mName = mod.name || mod.id || 'Modifier';
          const val = parseInt(mod.value, 10) || 0;
          const target = (mod.target || '').toLowerCase().trim();
          const modType = (mod.type || '').toLowerCase().trim();
          const isSit = isSituationalMod(mod);

          if (modType === 'attribute' || target.startsWith('attr-') || ATTR_NAME_TO_ID[target]) {
            if (mod.mode === 'bonus_pool' || mod.mode === 'choice_pool') return;
            if (skipDuplicateInherent && hasInherentAttrMods && mod.mode !== 'size_modifier') return;
            if (mod.mode === 'size_modifier' && identityKey === 'species') {
              const rawSpSize = Array.isArray(identityItem.size) ? identityItem.size[0] : (identityItem.size || identityItem.species_size || 'Medium');
              if (String(rawSpSize || 'Medium').toLowerCase().includes('medium')) return;
            }
            const mapped = ATTR_NAME_TO_ID[target] || (target.startsWith('attr-') ? target : `attr-${target}`);
            const cleanSrc = sourceLabel.replace(/^\[|\]$/g, '').trim();
            if (attributeMods[mapped] !== undefined) {
              if (!isSit) {
                attributeMods[mapped] += val;
              }
              addAttrModSource(mapped, {
                val,
                source: cleanSrc,
                name: cleanSrc,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
            activeModifiers.push({ name: `${sourceLabel} ${mName}`, target: mapped.replace('attr-', '').toUpperCase(), value: val, type: 'Attribute' });
          } else if (modType === 'save') {
            const saveKey = mod.target || 'Fortitude';
            const cleanSrc = sourceLabel.replace(/^\[|\]$/g, '').trim();
            if (!isSit) {
              if (saveMods[saveKey] !== undefined) saveMods[saveKey] += val;
              else saveMods[saveKey] = val;
            }
            const saveAttrId = mapSaveToAttrId(saveKey);
            if (saveAttrId) {
              addAttrModSource(saveAttrId, {
                val,
                source: cleanSrc,
                name: cleanSrc,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
            activeModifiers.push({ name: `${sourceLabel} ${mName}`, target: `${saveKey} Check`, value: val, type: 'Save' });
          } else if (modType === 'combat') {
            const cKey = mod.target || 'initiative-mod';
            if (!isSit) {
              if (combatMods[cKey] !== undefined) combatMods[cKey] += val;
              else combatMods[cKey] = val;
            }
            activeModifiers.push({ name: `${sourceLabel} ${mName}`, target: cKey.toUpperCase(), value: val, type: 'Combat' });
          } else if (modType === 'skill') {
            if (skipDuplicateInherent && hasInherentSkillMods && mod.mode === 'inherent') return;
            const sKey = target;
            if (sKey) {
              if (!isSit) {
                skillMods[sKey] = (skillMods[sKey] || 0) + val;
              }
              activeModifiers.push({ name: `${sourceLabel} ${mName}`, target: mod.target, value: val, type: 'Skill' });
            }
          }
        };

        const rawMods = identityItem.modifiers || identityItem.modifier;
        const modList = Array.isArray(rawMods) ? rawMods : (rawMods ? [rawMods] : []);
        modList.forEach(m => applyModifier(m, `[${identityTitle}: ${name}]`, true));

        // 3. Inherent Traits & Features of Species / Archetype / Faction (Display only in identityPools; actual stat application happens once in uniqueFeatures / uniqueTraits)
        const resolveSubTraits = (traitList, label) => {
          if (!Array.isArray(traitList)) return;
          traitList.forEach(tRef => {
            let tObj = null;
            if (typeof tRef === 'object' && tRef !== null) {
              tObj = tRef;
            } else if (typeof tRef === 'string') {
              const allTraits = dbData.traits || [];
              tObj = allTraits.find(t => 
                (t.name && t.name.toLowerCase() === tRef.toLowerCase()) || 
                t.id === tRef
              ) || { name: tRef };
            }
            if (!tObj) return;

            const tName = tObj.name || tObj.id || label;
            const enriched = enrichItemWithModifiers(tObj);
            if (enriched && Array.isArray(enriched.modifiers)) {
              enriched.modifiers.forEach(em => {
                const val = parseInt(em.value, 10) || 0;
                if (em.type === 'attribute') {
                  const aKey = (em.target || '').toLowerCase().trim();
                  const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
                  if (attributeMods[mapped] !== undefined) {
                    activeModifiers.push({ name: `[${label}: ${tName}]`, target: mapped.replace('attr-', '').toUpperCase(), value: val, type: 'Attribute' });
                  }
                } else if (em.type === 'skill') {
                  const sKey = (em.target || '').toLowerCase().trim();
                  if (sKey) {
                    activeModifiers.push({ name: `[${label}: ${tName}]`, target: em.target, value: val, type: 'Skill' });
                  }
                } else if (em.type === 'save') {
                  const saveKey = em.target || 'Fortitude';
                  activeModifiers.push({ name: `[${label}: ${tName}]`, target: `${saveKey} Check`, value: val, type: 'Save' });
                } else if (em.type === 'combat') {
                  const cKey = em.target || 'initiative-mod';
                  activeModifiers.push({ name: `[${label}: ${tName}]`, target: cKey.toUpperCase(), value: val, type: 'Combat' });
                }
              });
            }
          });
        };

        resolveSubTraits(identityItem.inherent_traits, `${identityTitle} Trait`);
        resolveSubTraits(identityItem.inherent_features, `${identityTitle} Feature`);
        resolveSubTraits(identityItem.signature_traits || identityItem.signature_features, `${identityTitle} Signature Trait`);
        resolveSubTraits(identityItem.bonus_features, `${identityTitle} Feature`);
        resolveSubTraits(identityItem.benefits, `${identityTitle} Benefit`);

        // 4. Inherent Skill Bonuses & Point Pools
        if (hasInherentSkillMods) {
          inherentSkills.forEach(s => {
            const sName = typeof s === 'object' ? (s.skill || s.name || '') : String(s).split(/[:+(]/)[0].trim();
            const sVal = typeof s === 'object' ? (s.rank ?? s.value ?? s.bonus ?? 1) : (parseInt(String(s).replace(/[^0-9-]/g, ''), 10) || 1);
            if (sName) {
              const cleanSkillName = sName.toLowerCase().trim();
              skillMods[cleanSkillName] = (skillMods[cleanSkillName] || 0) + sVal;
              activeModifiers.push({ name: `[${identityTitle}: ${name}] ${sName} +${sVal}`, target: sName, value: sVal, type: 'Skill' });
              pools.push({ name: `Granted Skill: ${sName} (+${sVal})`, awarded: sVal, type: 'Skill' });
            }
          });
        }

        const bonusSkillPts = parseInt(identityItem.bonus_skill_points, 10);
        if (!isNaN(bonusSkillPts) && bonusSkillPts !== 0) {
          pools.push({ name: 'Bonus Skill Points', awarded: bonusSkillPts, type: 'Skill Points' });
        }

        // 5. Inherent Trait & Feature Point Pools
        const bonusTraitPts = parseInt(identityItem.bonus_trait_points, 10);
        if (!isNaN(bonusTraitPts) && bonusTraitPts !== 0) {
          pools.push({ name: 'Bonus Trait Points', awarded: bonusTraitPts, type: 'Trait Points' });
        }
        const bonusFeaturePts = parseInt(identityItem.bonus_feature_points, 10);
        if (!isNaN(bonusFeaturePts) && bonusFeaturePts !== 0) {
          pools.push({ name: 'Bonus Feature Points', awarded: bonusFeaturePts, type: 'Feature Points' });
        }

        // Dynamic Trait Bonus Pools
        const traitsBonusList = Array.isArray(identityItem.traits) ? identityItem.traits : [];
        traitsBonusList.forEach(tRef => {
          let tObj = typeof tRef === 'object' && tRef !== null ? tRef : (dbData.traits || []).find(t => (t.name && t.name.toLowerCase() === String(tRef).toLowerCase()) || t.id === tRef);
          if (!tObj) return;
          const tName = tObj.name || tObj.id || 'Trait';
          const tSkillPts = parseInt(tObj.bonus_skill_points, 10);
          if (!isNaN(tSkillPts) && tSkillPts !== 0) {
            pools.push({ name: `[Trait: ${tName}] Bonus Skill Points`, awarded: tSkillPts, type: 'Skill Points' });
          }
          const tFeatPts = parseInt(tObj.bonus_feature_points, 10);
          if (!isNaN(tFeatPts) && tFeatPts !== 0) {
            pools.push({ name: `[Trait: ${tName}] Bonus Feature Points`, awarded: tFeatPts, type: 'Feature Points' });
          }
        });

        // 6. Resolve attached species subcategories (types, sizes, movements)
        const resolveSubComponent = (fieldKey, colKey, labelPrefix) => {
          const rawItems = identityItem[fieldKey] || [];
          const items = Array.isArray(rawItems) ? rawItems : (rawItems ? [rawItems] : []);
          const allCol = dbData[colKey] || [];

          items.forEach(ref => {
            let itemObj = null;
            if (typeof ref === 'object' && ref !== null) {
              itemObj = ref;
            } else if (typeof ref === 'string') {
              itemObj = allCol.find(c => 
                (c.name && c.name.toLowerCase() === ref.toLowerCase()) || 
                c.id === ref
              ) || { name: ref };
            }
            if (!itemObj) return;

            const iName = itemObj.name || itemObj.id || labelPrefix;
            const iModRefs = Array.isArray(itemObj.modifier) ? itemObj.modifier : (itemObj.modifier ? [itemObj.modifier] : []);
            iModRefs.forEach(modRef => applyModifier(modRef, `[${labelPrefix}: ${iName}]`));
          });
        };

        resolveSubComponent('type', 'species_type', 'Type');
        resolveSubComponent('size', 'species_size', 'Size');
        resolveSubComponent('movement', 'species_movement', 'Movement');
      }

      // Check for custom pools attached to characterData
      const customPoolKey = `char-${identityKey}-pools`;
      if (Array.isArray(characterData[customPoolKey])) {
        characterData[customPoolKey].forEach(p => pools.push(p));
      }

      return {
        title: identityTitle,
        name,
        pools,
        activeModifiers
      };
    };

    const speciesObj = resolveItem('char-species', 'species');
    const occuObj = resolveItem('char-occu', 'occupations');
    const originObj = resolveItem('char-origin', 'origins');
    const factionObj = resolveItem('char-faction', 'factions');
    const archetypeObj = resolveItem('char-archetype', 'archetypes');

    const identityPools = {
      species: processIdentity(speciesObj, 'species', 'Species'),
      occupation: processIdentity(occuObj, 'occu', 'Occupation'),
      origin: processIdentity(originObj, 'origin', 'Origin'),
      faction: processIdentity(factionObj, 'faction', 'Faction'),
      archetype: processIdentity(archetypeObj, 'archetype', 'Archetype')
    };

    // Include allocated bonus attribute points from identity pools (Species, Occupation, Origin, Faction) under Modifiers
    const poolAttrSources = [
      { alloc: characterData.speciesAllocations?.attributes, label: `Species Bonus (${identityPools.species?.name || 'Species'})` },
      { alloc: characterData.occuAllocations?.attributes, label: `Occupation Bonus (${identityPools.occupation?.name || 'Occupation'})` },
      { alloc: characterData.originAllocations?.attributes, label: `Origin Bonus (${identityPools.origin?.name || 'Origin'})` },
      { alloc: characterData.factionAllocations?.attributes, label: `Faction Bonus (${identityPools.faction?.name || 'Faction'})` }
    ];
    poolAttrSources.forEach(({ alloc, label }) => {
      if (!alloc || typeof alloc !== 'object') return;
      Object.entries(alloc).forEach(([attrKey, pts]) => {
        const val = parseInt(pts, 10) || 0;
        if (val !== 0 && attributeMods[attrKey] !== undefined) {
          attributeMods[attrKey] += val;
          addAttrModSource(attrKey, {
            val,
            source: label,
            name: label,
            isSituational: false
          });
        }
      });
    });

    // 1. Process Features for all active modifiers (including inherent species/archetype/faction features)
    const rawFeats = Array.isArray(characterData.features) ? [...characterData.features] : [];
    const addedFeatNames = new Set(rawFeats.map(f => (typeof f === 'object' ? (f.name || f.title || f.id) : String(f)).toLowerCase()));

    // Ensure inherent species features are evaluated even if not yet explicitly in array
    if (speciesObj && Array.isArray(speciesObj.inherent_features)) {
      speciesObj.inherent_features.forEach(inf => {
        const n = typeof inf === 'object' ? (inf.name || inf.title || inf.id) : String(inf);
        if (n && !addedFeatNames.has(n.toLowerCase())) {
          rawFeats.push(inf);
          addedFeatNames.add(n.toLowerCase());
        }
      });
    }
    // Ensure faction benefits are evaluated
    if (factionObj) {
      const rawBonus = factionObj.bonus_features || factionObj.bonusFeatures || factionObj.benefits;
      if (Array.isArray(rawBonus)) {
        rawBonus.forEach(b => {
          const n = typeof b === 'object' ? (b.name || b.title || b.id) : String(b);
          if (n && !addedFeatNames.has(n.toLowerCase())) {
            rawFeats.push(b);
            addedFeatNames.add(n.toLowerCase());
          }
        });
      }
    }
    // Ensure identity allocation pools are evaluated
    const poolFeats = [
      ...(characterData.speciesAllocations?.features || []),
      ...(characterData.occuAllocations?.features || []),
      ...(characterData.originAllocations?.features || []),
      ...(characterData.factionAllocations?.features || [])
    ];
    poolFeats.forEach(pf => {
      const n = typeof pf === 'object' ? (pf.name || pf.title || pf.id) : String(pf);
      if (n && !addedFeatNames.has(n.toLowerCase())) {
        rawFeats.push(pf);
        addedFeatNames.add(n.toLowerCase());
      }
    });

    const seenFeatNames = new Set();
    const uniqueFeatures = rawFeats.filter(f => {
      if (!f) return false;
      const n = (typeof f === 'object' ? (f.name || f.title || f.id) : String(f)).toLowerCase();
      if (seenFeatNames.has(n)) return false;
      seenFeatNames.add(n);
      return true;
    });

    uniqueFeatures.forEach(feat => {
      if (!feat) return;
      const enriched = enrichItemWithModifiers(feat);
      const fName = enriched?.name || (typeof feat === 'object' ? (feat.name || feat.title || feat.id) : String(feat));
      if (enriched && Array.isArray(enriched.modifiers)) {
        enriched.modifiers.forEach(mod => {
          if (!mod || typeof mod !== 'object') return;
          const val = parseInt(mod.value, 10) || 0;
          const isSit = isSituationalMod(mod);
          if (mod.type === 'save') {
            const targetSave = mod.target;
            if (!isSit) {
              if (saveMods[targetSave] !== undefined) saveMods[targetSave] += val;
              else saveMods[targetSave] = val;
            }
            const saveAttrId = mapSaveToAttrId(targetSave);
            if (saveAttrId) {
              addAttrModSource(saveAttrId, {
                val,
                source: `Feature: ${fName}`,
                name: `Feature: ${fName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
            activeFeatureModifiers.push({ source: fName, target: `${targetSave} Check`, value: val, description: mod.description });
          } else if (mod.type === 'skill' && mod.mode !== 'group_choice') {
            const sKey = (mod.target || '').toLowerCase().trim();
            if (sKey) {
              if (!isSit) {
                skillMods[sKey] = (skillMods[sKey] || 0) + val;
              }
              activeFeatureModifiers.push({ source: fName, target: mod.target, value: val, description: mod.description });
              activeSkillModifiers.push({ source: fName, sourceType: 'feature', target: mod.target, value: val, description: mod.description || `${val >= 0 ? '+' : ''}${val} to ${mod.target}` });
            }
          } else if (mod.type === 'attribute') {
            const aKey = (mod.target || '').toLowerCase().trim();
            const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
            if (attributeMods[mapped] !== undefined) {
              if (!isSit) {
                attributeMods[mapped] += val;
              }
              addAttrModSource(mapped, {
                val,
                source: `Feature: ${fName}`,
                name: `Feature: ${fName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
              activeFeatureModifiers.push({ source: fName, target: mod.target, value: val, description: mod.description });
            }
          } else if (mod.type === 'combat') {
            const cKey = mod.target;
            if (!isSit) {
              if (combatMods[cKey] !== undefined) combatMods[cKey] += val;
              else combatMods[cKey] = val;
            }
            activeFeatureModifiers.push({ source: fName, target: cKey, value: val, description: mod.description });
          }
        });
      }

      // Check choice-based modifier_options (group_pool or single/pair options) or group_choice modifiers
      const rawOptions = (typeof feat === 'object' && feat.modifier_options) ? feat.modifier_options : enriched?.modifier_options;
      const groupChoiceMod = Array.isArray(enriched?.modifiers) ? enriched.modifiers.find(m => m.type === 'skill' && m.mode === 'group_choice') : null;
      const featRank = Math.max(1, parseInt((typeof feat === 'object' ? feat.rank : undefined) ?? enriched?.rank ?? 1, 10) || 1);
      const isRankedFeat = Boolean((typeof feat === 'object' && feat.is_ranked) || enriched?.is_ranked);
      const rankMult = isRankedFeat ? featRank : 1;

      const cleanFeatId = String((typeof feat === 'object' ? feat.id : '') || enriched?.id || '').trim().toLowerCase();
      const cleanFeatName = normalizeTraitName(fName || '').toLowerCase();
      const featSelMap = characterData?.featureSkillSelections || {};
      const featMapEntry = (cleanFeatId && featSelMap[cleanFeatId]) || (cleanFeatName && featSelMap[cleanFeatName]) || null;

      if ((rawOptions && rawOptions.enabled && rawOptions.mode === 'group_pool') || groupChoiceMod) {
        const baseOptValue = parseInt(rawOptions?.value ?? groupChoiceMod?.value ?? 2, 10) || 2;
        const optValue = baseOptValue * rankMult;
        const rawSel = (typeof feat === 'object' && Array.isArray(feat.selected_skills) && feat.selected_skills.length > 0)
          ? feat.selected_skills
          : ((typeof feat === 'object' && feat.selected_skill) ? [feat.selected_skill] : null);
        const mapSel = Array.isArray(featMapEntry?.selected_skills)
          ? featMapEntry.selected_skills
          : (Array.isArray(featMapEntry) ? featMapEntry : (featMapEntry?.selected_skill ? [featMapEntry.selected_skill] : null));
        const selectedSkills = rawSel || mapSel || (Array.isArray(enriched?.selected_skills) ? enriched.selected_skills : []);
        const groupLabel = rawOptions?.group_label || groupChoiceMod?.group_label || groupChoiceMod?.target || 'Skill Group Choice';

        selectedSkills.forEach(skillTarget => {
          const sKey = (skillTarget || '').toLowerCase().trim();
          if (sKey) {
            skillMods[sKey] = (skillMods[sKey] || 0) + optValue;
            activeFeatureModifiers.push({
              source: `${fName} [${skillTarget}]`,
              target: skillTarget,
              value: optValue,
              description: `${fName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${groupLabel})`
            });
            activeSkillModifiers.push({
              source: `${fName} [${skillTarget}]`,
              sourceType: 'feature',
              target: skillTarget,
              value: optValue,
              description: `${fName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${groupLabel})`
            });
          }
        });
      } else if (rawOptions && rawOptions.enabled && Array.isArray(rawOptions.options) && rawOptions.options.length > 0) {
        const selectedId = (typeof feat === 'object' && feat.selected_option_id)
          ? feat.selected_option_id
          : (featMapEntry?.selected_option_id || (typeof featMapEntry === 'string' ? featMapEntry : enriched?.selected_option_id));
        const activeOption = rawOptions.options.find(opt => typeof opt === 'object' && opt.id === selectedId)
          || (rawOptions.options.length === 1 && typeof rawOptions.options[0] === 'object' ? rawOptions.options[0] : null);

        if (activeOption) {
          const baseOptValue = parseInt(activeOption.value !== undefined ? activeOption.value : (rawOptions.value || 2), 10) || 2;
          const optValue = baseOptValue * rankMult;
          const targetSkills = Array.isArray(activeOption.skills) 
            ? activeOption.skills 
            : (activeOption.skill ? [activeOption.skill] : []);

          targetSkills.forEach(skillTarget => {
            const sKey = (skillTarget || '').toLowerCase().trim();
            if (sKey) {
              skillMods[sKey] = (skillMods[sKey] || 0) + optValue;
              activeFeatureModifiers.push({
                source: `${fName} [${activeOption.label || activeOption.id || 'Selected Option'}]`,
                target: skillTarget,
                value: optValue,
                description: `${fName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${activeOption.label || activeOption.id})`
              });
              activeSkillModifiers.push({
                source: `${fName} [${activeOption.label || activeOption.id || 'Selected Option'}]`,
                sourceType: 'feature',
                target: skillTarget,
                value: optValue,
                description: `${fName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${activeOption.label || activeOption.id})`
              });
            }
          });
        }
      }
    });

    // 2. Process Traits for active modifiers (including archetype signature traits)
    const rawTraits = Array.isArray(characterData.traits) ? [...characterData.traits] : [];
    const speciesInherentTraits = speciesObj ? (speciesObj.inherent_traits || speciesObj.species_traits || speciesObj.traits || []) : [];
    const archetypeSigTraits = archetypeObj ? (archetypeObj.signature_traits || archetypeObj.traits || archetypeObj.signature_features || []) : [];
    const poolTraits = [
      ...(Array.isArray(speciesInherentTraits) ? speciesInherentTraits : []),
      ...(Array.isArray(archetypeSigTraits) ? archetypeSigTraits : []),
      ...(characterData.archetypeAllocations?.traits || []),
      ...(characterData.speciesAllocations?.traits || []),
      ...(characterData.occuAllocations?.traits || []),
      ...(characterData.originAllocations?.traits || []),
      ...(characterData.factionAllocations?.traits || [])
    ];
    poolTraits.forEach(pt => {
      const n = typeof pt === 'object' ? (pt.name || pt.title || pt.id) : String(pt);
      if (n && !rawTraits.some(rt => (typeof rt === 'object' ? (rt.name || rt.title || rt.id) : String(rt)).toLowerCase() === n.toLowerCase())) {
        rawTraits.push(pt);
      }
    });

    const seenTraitNames = new Set();
    const uniqueTraits = rawTraits.filter(t => {
      if (!t) return false;
      const n = (typeof t === 'object' ? (t.name || t.title || t.id) : String(t)).toLowerCase();
      if (seenTraitNames.has(n) || seenFeatNames.has(n)) return false;
      seenTraitNames.add(n);
      return true;
    });

    uniqueTraits.forEach(trait => {
      if (!trait) return;
      const enriched = enrichItemWithModifiers(trait);
      const tName = enriched?.name || (typeof trait === 'object' ? (trait.name || trait.title || trait.id) : String(trait));
      if (enriched && Array.isArray(enriched.modifiers)) {
        enriched.modifiers.forEach(mod => {
          if (!mod || typeof mod !== 'object') return;
          const val = parseInt(mod.value, 10) || 0;
          const isSit = isSituationalMod(mod);
          if (mod.type === 'save') {
            const targetSave = mod.target;
            if (!isSit) {
              if (saveMods[targetSave] !== undefined) saveMods[targetSave] += val;
              else saveMods[targetSave] = val;
            }
            const saveAttrId = mapSaveToAttrId(targetSave);
            if (saveAttrId) {
              addAttrModSource(saveAttrId, {
                val,
                source: `Trait: ${tName}`,
                name: `Trait: ${tName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
            activeTraitModifiers.push({ source: tName, target: `${targetSave} Check`, value: val, description: mod.description });
          } else if (mod.type === 'skill') {
            const sKey = (mod.target || '').toLowerCase().trim();
            if (sKey) {
              if (!isSit) {
                skillMods[sKey] = (skillMods[sKey] || 0) + val;
              }
              activeTraitModifiers.push({ source: tName, target: mod.target, value: val, description: mod.description });
              activeSkillModifiers.push({ source: tName, sourceType: 'trait', target: mod.target, value: val, description: mod.description || `${val >= 0 ? '+' : ''}${val} to ${mod.target}` });
            }
          } else if (mod.type === 'attribute') {
            const aKey = (mod.target || '').toLowerCase().trim();
            const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
            if (attributeMods[mapped] !== undefined) {
              if (!isSit) {
                attributeMods[mapped] += val;
              }
              addAttrModSource(mapped, {
                val,
                source: `Trait: ${tName}`,
                name: `Trait: ${tName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
              activeTraitModifiers.push({ source: tName, target: mod.target, value: val, description: mod.description });
            }
          } else if (mod.type === 'combat') {
            const cKey = mod.target;
            if (!isSit) {
              if (combatMods[cKey] !== undefined) combatMods[cKey] += val;
              else combatMods[cKey] = val;
            }
            activeTraitModifiers.push({ source: tName, target: cKey, value: val, description: mod.description });
          }
        });
      }

      // Check choice-based modifier_options (group_pool or single/pair options) on Traits
      const rawTraitOptions = (typeof trait === 'object' && trait.modifier_options) ? trait.modifier_options : enriched?.modifier_options;
      const traitGroupChoiceMod = Array.isArray(enriched?.modifiers) ? enriched.modifiers.find(m => m.type === 'skill' && m.mode === 'group_choice') : null;
      const traitRank = Math.max(1, parseInt((typeof trait === 'object' ? trait.rank : undefined) ?? enriched?.rank ?? 1, 10) || 1);
      const isRankedTrait = Boolean((typeof trait === 'object' && trait.is_ranked) || enriched?.is_ranked);
      const traitRankMult = isRankedTrait ? traitRank : 1;

      const cleanTraitId = String((typeof trait === 'object' ? trait.id : '') || enriched?.id || '').trim().toLowerCase();
      const cleanTraitName = normalizeTraitName(tName || '').toLowerCase();
      const traitSelMap = characterData?.traitSkillSelections || {};
      const traitMapEntry = (cleanTraitId && traitSelMap[cleanTraitId]) || (cleanTraitName && traitSelMap[cleanTraitName]) || null;

      if ((rawTraitOptions && rawTraitOptions.enabled && rawTraitOptions.mode === 'group_pool') || traitGroupChoiceMod) {
        const baseOptValue = parseInt(rawTraitOptions?.value ?? traitGroupChoiceMod?.value ?? 2, 10) || 2;
        const optValue = baseOptValue * traitRankMult;
        const rawSel = (typeof trait === 'object' && Array.isArray(trait.selected_skills) && trait.selected_skills.length > 0)
          ? trait.selected_skills
          : ((typeof trait === 'object' && trait.selected_skill) ? [trait.selected_skill] : null);
        const mapSel = Array.isArray(traitMapEntry?.selected_skills)
          ? traitMapEntry.selected_skills
          : (Array.isArray(traitMapEntry) ? traitMapEntry : (traitMapEntry?.selected_skill ? [traitMapEntry.selected_skill] : null));
        const selectedSkills = rawSel || mapSel || (Array.isArray(enriched?.selected_skills) ? enriched.selected_skills : []);
        const groupLabel = rawTraitOptions?.group_label || traitGroupChoiceMod?.group_label || traitGroupChoiceMod?.target || 'Skill Group Choice';

        selectedSkills.forEach(skillTarget => {
          const sKey = (skillTarget || '').toLowerCase().trim();
          if (sKey) {
            skillMods[sKey] = (skillMods[sKey] || 0) + optValue;
            activeTraitModifiers.push({
              source: `${tName} [${skillTarget}]`,
              target: skillTarget,
              value: optValue,
              description: `${tName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${groupLabel})`
            });
            activeSkillModifiers.push({
              source: `${tName} [${skillTarget}]`,
              sourceType: 'trait',
              target: skillTarget,
              value: optValue,
              description: `${tName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${groupLabel})`
            });
          }
        });
      } else if (rawTraitOptions && rawTraitOptions.enabled && Array.isArray(rawTraitOptions.options) && rawTraitOptions.options.length > 0) {
        const selectedId = (typeof trait === 'object' && trait.selected_option_id)
          ? trait.selected_option_id
          : (traitMapEntry?.selected_option_id || (typeof traitMapEntry === 'string' ? traitMapEntry : enriched?.selected_option_id));
        const activeOption = rawTraitOptions.options.find(opt => typeof opt === 'object' && opt.id === selectedId)
          || (rawTraitOptions.options.length === 1 && typeof rawTraitOptions.options[0] === 'object' ? rawTraitOptions.options[0] : null);

        if (activeOption) {
          const baseOptValue = parseInt(activeOption.value !== undefined ? activeOption.value : (rawTraitOptions.value || 2), 10) || 2;
          const optValue = baseOptValue * traitRankMult;
          const targetSkills = Array.isArray(activeOption.skills)
            ? activeOption.skills
            : (activeOption.skill ? [activeOption.skill] : []);

          targetSkills.forEach(skillTarget => {
            const sKey = (skillTarget || '').toLowerCase().trim();
            if (sKey) {
              skillMods[sKey] = (skillMods[sKey] || 0) + optValue;
              activeTraitModifiers.push({
                source: `${tName} [${activeOption.label || activeOption.id || 'Selected Option'}]`,
                target: skillTarget,
                value: optValue,
                description: `${tName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${activeOption.label || activeOption.id})`
              });
              activeSkillModifiers.push({
                source: `${tName} [${activeOption.label || activeOption.id || 'Selected Option'}]`,
                sourceType: 'trait',
                target: skillTarget,
                value: optValue,
                description: `${tName}: ${optValue >= 0 ? '+' : ''}${optValue} to ${skillTarget} (${activeOption.label || activeOption.id})`
              });
            }
          });
        }
      }
    });

    // 3. Process Hindrances & Disadvantages for active modifiers & penalties
    const rawHindrances = [
      ...(Array.isArray(characterData.hindrances) ? characterData.hindrances : []),
      ...(Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [])
    ];
    const seenHindNames = new Set();
    const uniqueHindrances = rawHindrances.filter(h => {
      if (!h) return false;
      const n = (typeof h === 'object' ? (h.name || h.title || h.id) : String(h)).toLowerCase();
      if (seenHindNames.has(n)) return false;
      seenHindNames.add(n);
      return true;
    });

    uniqueHindrances.forEach(hindrance => {
      if (!hindrance) return;
      const enriched = enrichItemWithModifiers(hindrance);
      const hName = enriched?.name || (typeof hindrance === 'object' ? (hindrance.name || hindrance.title || hindrance.id) : String(hindrance));
      if (enriched && Array.isArray(enriched.modifiers)) {
        enriched.modifiers.forEach(mod => {
          if (!mod || typeof mod !== 'object') return;
          const val = parseInt(mod.value, 10) || 0;
          const isSit = isSituationalMod(mod);
          if (mod.type === 'save') {
            const targetSave = mod.target;
            if (!isSit) {
              if (saveMods[targetSave] !== undefined) saveMods[targetSave] += val;
              else saveMods[targetSave] = val;
            }
            const saveAttrId = mapSaveToAttrId(targetSave);
            if (saveAttrId) {
              addAttrModSource(saveAttrId, {
                val,
                source: `Hindrance: ${hName}`,
                name: `Hindrance: ${hName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
            activeHindranceModifiers.push({ source: hName, target: `${targetSave} Check`, value: val, description: mod.description });
          } else if (mod.type === 'skill') {
            const sKey = (mod.target || '').toLowerCase().trim();
            if (sKey) {
              if (!isSit) {
                skillMods[sKey] = (skillMods[sKey] || 0) + val;
              }
              activeHindranceModifiers.push({ source: hName, target: mod.target, value: val, description: mod.description });
              activeSkillModifiers.push({ source: hName, sourceType: 'hindrance', target: mod.target, value: val, description: mod.description || `${val >= 0 ? '+' : ''}${val} to ${mod.target}` });
            }
          } else if (mod.type === 'attribute') {
            const aKey = (mod.target || '').toLowerCase().trim();
            const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
            if (attributeMods[mapped] !== undefined) {
              if (!isSit) {
                attributeMods[mapped] += val;
              }
              addAttrModSource(mapped, {
                val,
                source: `Hindrance: ${hName}`,
                name: `Hindrance: ${hName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
              activeHindranceModifiers.push({ source: hName, target: mod.target, value: val, description: mod.description });
            }
          } else if (mod.type === 'combat') {
            const cKey = mod.target;
            if (!isSit) {
              if (combatMods[cKey] !== undefined) combatMods[cKey] += val;
              else combatMods[cKey] = val;
            }
            activeHindranceModifiers.push({ source: hName, target: cKey, value: val, description: mod.description });
          } else if (mod.type === 'condition' || mod.type === 'disadvantage') {
            activeHindranceModifiers.push({ source: hName, target: mod.target, value: val, description: mod.description });
          }
        });
      }
    });

    // 4. Process Augmentations
    const rawAugs = Array.isArray(characterData.augmentations) ? characterData.augmentations : [];
    rawAugs.forEach(aug => {
      if (!aug) return;
      const enriched = enrichItemWithModifiers(aug);
      const aName = enriched?.name || (typeof aug === 'object' ? (aug.name || aug.title || aug.id) : String(aug));
      if (enriched && Array.isArray(enriched.modifiers)) {
        enriched.modifiers.forEach(mod => {
          if (!mod || typeof mod !== 'object') return;
          const val = parseInt(mod.value, 10) || 0;
          const isSit = isSituationalMod(mod);
          if (mod.type === 'skill') {
            const sKey = (mod.target || '').toLowerCase().trim();
            if (sKey) {
              if (!isSit) {
                skillMods[sKey] = (skillMods[sKey] || 0) + val;
              }
              activeSkillModifiers.push({ source: aName, sourceType: 'augmentation', target: mod.target, value: val, description: mod.description || `${val >= 0 ? '+' : ''}${val} to ${mod.target}` });
            }
          } else if (mod.type === 'attribute') {
            const aKey = (mod.target || '').toLowerCase().trim();
            const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
            if (attributeMods[mapped] !== undefined) {
              if (!isSit) {
                attributeMods[mapped] += val;
              }
              addAttrModSource(mapped, {
                val,
                source: `Augmentation: ${aName}`,
                name: `Augmentation: ${aName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
          } else if (mod.type === 'save') {
            const targetSave = mod.target;
            if (!isSit && targetSave) {
              if (saveMods[targetSave] !== undefined) saveMods[targetSave] += val;
              else saveMods[targetSave] = val;
            }
            const saveAttrId = mapSaveToAttrId(targetSave);
            if (saveAttrId) {
              addAttrModSource(saveAttrId, {
                val,
                source: `Augmentation: ${aName}`,
                name: `Augmentation: ${aName}`,
                isSituational: isSit,
                condition: mod.condition || null
              });
            }
          } else if (mod.type === 'combat') {
            const cKey = mod.target;
            if (!isSit) {
              if (combatMods[cKey] !== undefined) combatMods[cKey] += val;
              else combatMods[cKey] = val;
            }
          }
        });
      }
    });

    // 5. Process Possessed Equipment Across All Property Lists
    const activeEquipmentModifiers = [];
    const propertyLists = [
      characterData.gear,
      characterData.equipment,
      characterData.weapons,
      characterData.weaponry,
      characterData.armor,
      characterData.armoring,
      characterData.other,
      characterData.misc,
      characterData.mecha,
      characterData.architecture
    ];

    const seenEqItemKeys = new Set();
    propertyLists.forEach(propList => {
      if (!Array.isArray(propList)) return;
      propList.forEach(eqItem => {
        if (!eqItem) return;
        const itemKey = typeof eqItem === 'object' ? (eqItem.id || eqItem.name) : String(eqItem);
        if (itemKey && seenEqItemKeys.has(itemKey)) return;
        if (itemKey) seenEqItemKeys.add(itemKey);

        const parsedEq = typeof eqItem === 'object' ? eqItem : { name: String(eqItem) };
        const enrichedEq = enrichItemWithModifiers(parsedEq);
        const eqTitle = enrichedEq?.name || parsedEq.name || 'Equipment';
        if (enrichedEq && Array.isArray(enrichedEq.modifiers)) {
          enrichedEq.modifiers.forEach(mod => {
            if (!mod || typeof mod !== 'object') return;
            const val = parseInt(mod.value, 10) || 0;
            if (!val) return;
            const isSit = isSituationalMod(mod);
            if (mod.type === 'attribute') {
              const aKey = (mod.target || '').toLowerCase().trim();
              const mapped = ATTR_NAME_TO_ID[aKey] || (aKey.startsWith('attr-') ? aKey : `attr-${aKey}`);
              if (attributeMods[mapped] !== undefined) {
                if (!isSit) attributeMods[mapped] += val;
                addAttrModSource(mapped, {
                  val,
                  source: `Equipment: ${eqTitle}`,
                  name: `Equipment: ${eqTitle}`,
                  isSituational: isSit,
                  condition: mod.condition || null
                });
              }
            } else if (mod.type === 'save') {
              const targetSave = mod.target;
              if (!isSit && targetSave) {
                if (saveMods[targetSave] !== undefined) saveMods[targetSave] += val;
                else saveMods[targetSave] = val;
              }
              const saveAttrId = mapSaveToAttrId(targetSave);
              if (saveAttrId) {
                addAttrModSource(saveAttrId, {
                  val,
                  source: `Equipment: ${eqTitle}`,
                  name: `Equipment: ${eqTitle}`,
                  isSituational: isSit,
                  condition: mod.condition || null
                });
              }
            }
          });
        }
        const eqMods = extractEquipmentSkillModifiers(parsedEq);
        eqMods.forEach(em => {
          const sKey = (em.target || '').toLowerCase().trim();
          if (sKey) {
            skillMods[sKey] = (skillMods[sKey] || 0) + em.value;
            activeEquipmentModifiers.push(em);
            activeSkillModifiers.push(em);
          }
        });
      });
    });

    return {
      attributeMods,
      attrMods: attributeMods,
      attributeModSources,
      combatMods,
      skillMods,
      saveMods,
      identityPools,
      activeFeatureModifiers,
      activeTraitModifiers,
      activeHindranceModifiers,
      activeEquipmentModifiers,
      activeSkillModifiers
    };
}
