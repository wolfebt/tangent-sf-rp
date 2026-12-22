import React, { useState, useMemo, useRef, useEffect, useId } from 'react';
import { ChevronDown, ChevronUp, Check, Plus, Minus, X, Search, Sparkles, Layers, Info, Shield, Dna, BookOpen, Filter, Lock, ArrowUpDown } from 'lucide-react';
import { ALL_CANONICAL_TRAITS } from '../../../data/speciesTraitsData';
import { DEFAULT_FEATURES, FEATURE_CATEGORIES } from '../../../data/featuresData';
import { ALL_CANONICAL_SKILLS, buildNormalizedSkillsCatalog, resolveAllCortexSkillsFromSpec } from '../../../data/skillsData';
import { checkPrerequisite } from '../../../utils/prerequisiteEvaluator';
import { enrichItemWithModifiers } from '../../../engines/tangentModifierEngine';
import {
  extractPillarFeatureSets,
  getPillarFeatureRecommendations,
  PillarMarkerDots
} from '../../../utils/pillarRecommendations.jsx';
import FolioTooltip from './FolioTooltip';
import SkillChoiceSelector from './SkillChoiceSelector';
import { showToast } from '../../../context/ToastContext';

const PRIMARY_ATTRIBUTES = [
  { id: 'attr-strength', name: 'Strength', short: 'STR', category: 'Physical' },
  { id: 'attr-agility', name: 'Agility', short: 'AGI', category: 'Physical' },
  { id: 'attr-stamina', name: 'Stamina', short: 'STA', category: 'Physical' },
  { id: 'attr-intellect', name: 'Intellect', short: 'INT', category: 'Mental' },
  { id: 'attr-wisdom', name: 'Wisdom', short: 'WIS', category: 'Mental' },
  { id: 'attr-charisma', name: 'Charisma', short: 'CHA', category: 'Mental' }
];

const SUB_ATTRIBUTES = [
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

const identityCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/**
 * Accessible native <dialog> modal wrapper used by Step 7/8 multi-select pools in Guided Creator.
 */
export const PoolMultiSelectDialog = ({
  isOpen,
  onClose,
  title,
  subtitle = '',
  badgeContent = null,
  theme = {},
  children
}) => {
  const titleId = useId();
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (isOpen) {
      if (typeof el.showModal === 'function') {
        if (!el.open) el.showModal();
      } else {
        el.setAttribute('open', '');
      }
    } else if (typeof el.close === 'function') {
      if (el.open) el.close();
    } else {
      el.removeAttribute('open');
    }
  }, [isOpen]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const handleNativeClose = () => {
      if (isOpen && onClose) onClose();
    };
    const isOutsideDialog = (e) => {
      const r = el.getBoundingClientRect();
      if (!r || (r.width === 0 && r.height === 0)) return false;
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e) => {
      pressedOutsideRef.current = isOutsideDialog(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutsideRef.current && isOutsideDialog(e)) {
        if (onClose) onClose();
      }
      pressedOutsideRef.current = false;
    };
    el.addEventListener('close', handleNativeClose);
    el.addEventListener('pointerdown', handlePointerDown);
    el.addEventListener('pointerup', handlePointerUp);
    return () => {
      el.removeEventListener('close', handleNativeClose);
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-[95vw] max-w-3xl max-h-[85dvh] rounded-xl border border-slate-700 bg-slate-950 text-slate-100 shadow-2xl p-0 open:flex open:flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/95 shrink-0">
        <div className="min-w-0">
          <h1 id={titleId} className={`text-sm font-bold uppercase tracking-wider truncate ${theme.text || 'text-cyan-300'}`}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {badgeContent}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
        {children}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-slate-800 bg-slate-900/95 shrink-0">
        <span className="text-[11px] font-mono text-slate-400">
          Click rows to multi-select, then click Done.
        </span>
        <button
          type="button"
          onClick={onClose}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${theme.btn || 'bg-cyan-600 hover:bg-cyan-500 text-white border-cyan-500'}`}
        >
          Done
        </button>
      </div>
    </dialog>
  );
};

/**
 * Intelligent Skill Pattern Expander: Expands group patterns (e.g. "Vocations", "Any Social Skills",
 * "Disciplines (Attune or any known Metafocus Skill)", "Stealth and one Social or Vocation Skill")
 * into the full list of selectable individual skills.
 */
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

const THEME_STYLES = {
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

/**
 * 1. ATTRIBUTE POOL ALLOCATOR PULDOWN
 * Allows allocating bonus attribute points (e.g. +1 to any chosen attribute or restricted physical/mental).
 */
export const AttributePoolPulldown = ({
  title = 'Bonus Attribute Points',
  maxPoints = 1,
  allocatedAttrs = {},
  onAllocate,
  allowedOptions = null, // e.g. ['Physical', 'Mental'] or specific attribute IDs
  colorTheme = 'cyan',
  subtitle = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.cyan;
  const dropdownRef = useRef(null);

  // Calculate total spent
  const spentPoints = useMemo(() => {
    return Object.values(allocatedAttrs).reduce((acc, val) => acc + (parseInt(val, 10) || 0), 0);
  }, [allocatedAttrs]);

  const pointsRemaining = Math.max(0, maxPoints - spentPoints);

  // Filter available attributes
  const availableAttrs = useMemo(() => {
    let list = PRIMARY_ATTRIBUTES;
    if (allowedOptions) {
      const lowerAllowed = (Array.isArray(allowedOptions) ? allowedOptions : [allowedOptions]).map(o => String(o).toLowerCase());
      if (lowerAllowed.includes('physical') && !lowerAllowed.includes('mental')) {
        list = list.filter(a => a.category === 'Physical');
      } else if (lowerAllowed.includes('mental') && !lowerAllowed.includes('physical')) {
        list = list.filter(a => a.category === 'Mental');
      } else if (lowerAllowed.length > 0) {
        list = list.filter(a => {
          const aName = a.name.toLowerCase();
          const aId = a.id.toLowerCase();
          return lowerAllowed.some(opt => opt.includes(aName) || opt.includes(aId) || aName.includes(opt));
        });
      }
    }
    return list;
  }, [allowedOptions]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="space-y-1.5" ref={dropdownRef}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
            pointsRemaining === 0
              ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
              : 'bg-slate-900 border-slate-700 text-amber-300'
          }`}>
            {spentPoints} / {maxPoints} Spent ({pointsRemaining} Left)
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen ? 'bg-slate-800 border-slate-600 text-white' : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{isOpen ? 'Close' : 'Allocate'}</span>
            {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
      </div>

      {/* Selected Attributes Chips */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {Object.entries(allocatedAttrs).filter(([_, pts]) => pts > 0).length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            No bonus attribute points assigned yet ({maxPoints} available).
          </span>
        ) : (
          Object.entries(allocatedAttrs).filter(([_, pts]) => pts > 0).map(([attrKey, pts]) => {
            const attrObj = PRIMARY_ATTRIBUTES.find(a => a.id === attrKey || a.name.toLowerCase() === attrKey.toLowerCase());
            const attrLabel = attrObj?.name || attrKey.replace('attr-', '').toUpperCase();
            return (
              <span
                key={attrKey}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold flex items-center gap-1.5 ${theme.tag}`}
              >
                <span>{attrLabel} +{pts}</span>
                <button
                  type="button"
                  onClick={() => onAllocate && onAllocate(attrKey, -1)}
                  className="text-slate-400 hover:text-red-400 font-bold ml-0.5"
                  title="Remove point"
                >
                  <X size={10} />
                </button>
              </span>
            );
          })
        )}
      </div>

      {/* Pulldown Allocation Tray */}
      {isOpen && (
        <div className="p-2.5 bg-slate-950 border border-slate-700 rounded-lg space-y-2 shadow-2xl animate-in fade-in-50 duration-100 mt-1">
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-800 pb-1.5">
            <span>Select Attribute to Increase:</span>
            <span className={pointsRemaining > 0 ? theme.text : 'text-slate-500'}>
              {pointsRemaining > 0 ? `${pointsRemaining} Points Available` : 'Pool Fully Allocated'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {availableAttrs.map(attr => {
              const currentPts = allocatedAttrs[attr.id] || allocatedAttrs[attr.name] || 0;
              const canAdd = pointsRemaining > 0;
              const canSub = currentPts > 0;

              return (
                <div
                  key={attr.id}
                  className={`p-1.5 rounded border flex items-center justify-between text-xs transition-colors ${
                    currentPts > 0
                      ? `${theme.bgActive} ${theme.border} text-white font-bold`
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="truncate mr-1">
                    <span className="font-mono text-[11px] block truncate">{attr.name}</span>
                    <span className="text-[9px] font-mono text-slate-500">{attr.category}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={!canSub}
                      onClick={() => onAllocate && onAllocate(attr.id, -1)}
                      className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                      title="Decrease point"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="w-4 text-center font-mono font-bold text-xs text-cyan-300">
                      {currentPts}
                    </span>
                    <button
                      type="button"
                      disabled={!canAdd}
                      onClick={() => onAllocate && onAllocate(attr.id, 1)}
                      className={`w-5 h-5 rounded disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs cursor-pointer ${
                        canAdd ? theme.btn : 'bg-slate-800 text-slate-500'
                      }`}
                      title="Add point"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * 2. FEATURE MULTISELECT PULLDOWN (Dedicated for Features from DEFAULT_FEATURES / dbData.features)
 * Allows multiselecting 1 or 2 (or N) features from recommended choices,
 * or searching global database features, with chip tag removal and capacity limits.
 */
export const FeatureMultiselectPulldown = ({
  title = 'Recommended Features',
  categoryLabel = 'Feature',
  maxSelectable = 2,
  selectedFeatures = [],
  recommendedFeatures = [],
  allFeatures = DEFAULT_FEATURES,
  onToggleFeature,
  onRemoveFeature,
  colorTheme = 'amber',
  subtitle = '',
  characterData = null,
  presentation = 'inline',
  hideCapacityCounter = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedFeatures && recommendedFeatures.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.amber;
  const dropdownRef = useRef(null);

  const featCatalog = allFeatures?.length > 0 ? allFeatures : DEFAULT_FEATURES;

  // Normalized selected set
  const selectedNormSet = useMemo(() => {
    const set = new Set();
    selectedFeatures.forEach(f => {
      const name = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
      if (name) {
        set.add(normalizeTraitName(name).toLowerCase());
        set.add(name.toLowerCase());
      }
    });
    return set;
  }, [selectedFeatures]);

  const selectedCount = selectedFeatures.length;
  const isAtCapacity = selectedCount >= maxSelectable;

  // Expand group expressions into full candidate feature list
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandFeatureGroupPatterns(recommendedFeatures, featCatalog);
  }, [recommendedFeatures, featCatalog]);

  // 5-Pillar Feature Sets
  const pillarFeatureSets = useMemo(() => {
    if (!characterData) return null;
    return extractPillarFeatureSets(characterData);
  }, [characterData]);

  // Derived Category Filter Chips
  const featureCategoryChips = useMemo(() => {
    const list = (viewMode === 'recommended' && groupFilters.length > 1) ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [viewMode, groupFilters]);

  // Displayed items in pulldown tray
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = viewMode === 'recommended' ? recommendedItems : featCatalog;

    return sourceList.filter(item => {
      const name = (item.name || item.title || '').toLowerCase();
      const desc = (item.description || item.mechanic || '').toLowerCase();
      const cat = (item.category || item.groupLabel || '').toLowerCase();
      const sourceTag = (item.sourceTag || '').toLowerCase();

      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const matchesGroup = cat.includes(target) || sourceTag.includes(target) || (item.category && item.category.toLowerCase() === target);
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        desc.includes(query) ||
        cat.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query)
      );
    }).sort((a, b) => {
      const aName = normalizeTraitName(a.name || a.title || a.id);
      const bName = normalizeTraitName(b.name || b.title || b.id);
      if (sortBy === 'name-desc') return identityCollator.compare(bName, aName);
      if (sortBy === 'category') {
        const cCmp = identityCollator.compare(a.category || a.groupLabel || '', b.category || b.groupLabel || '');
        if (cCmp !== 0) return cCmp;
      } else if (sortBy === 'selected') {
        const aSel = selectedNormSet.has(aName.toLowerCase()) || selectedNormSet.has(String(a.name || '').toLowerCase()) ? 1 : 0;
        const bSel = selectedNormSet.has(bName.toLowerCase()) || selectedNormSet.has(String(b.name || '').toLowerCase()) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
      }
      return identityCollator.compare(aName, bName);
    });
  }, [viewMode, recommendedItems, featCatalog, searchQuery, activeGroupFilter, sortBy, selectedNormSet]);

  const sortedSelectedFeatures = useMemo(() => {
    return [...selectedFeatures].sort((a, b) => {
      const aName = normalizeTraitName(typeof a === 'object' ? (a.name || a.title || a.id) : a);
      const bName = normalizeTraitName(typeof b === 'object' ? (b.name || b.title || b.id) : b);
      return identityCollator.compare(aName, bName);
    });
  }, [selectedFeatures]);

  // Click outside to close inline popover tray
  useEffect(() => {
    if (presentation === 'modal') return undefined;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, presentation]);

  // If maxSelectable is 0 or nil and nothing is selected, do not render
  if ((!maxSelectable || maxSelectable <= 0) && (!selectedFeatures || selectedFeatures.length === 0)) {
    return null;
  }
  // If recommended options are explicitly empty/nil and nothing is selected, do not render
  const hasFeatureOptions = (recommendedFeatures && (!Array.isArray(recommendedFeatures) || recommendedFeatures.length > 0));
  if (!hasFeatureOptions && (!selectedFeatures || selectedFeatures.length === 0) && maxSelectable < 50) {
    return null;
  }

  const shouldHideCounter = Boolean(hideCapacityCounter || maxSelectable >= 99);

  const capacityBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      selectedCount === maxSelectable
        ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
        : selectedCount > maxSelectable
          ? 'bg-red-950/80 border-red-500/50 text-red-300'
          : 'bg-slate-900 border-slate-700 text-amber-300'
    }`}>
      {selectedCount} / {maxSelectable} Selected
    </span>
  );

  const selectionTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-500/40 flex items-start gap-2 text-xs text-amber-200">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-amber-300 block">
              Package Group Selection:
            </span>
            <p className="text-[11px] text-slate-300">
              {packageNotes.join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* Header Controls: Search, Mode Switch, Sort */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="relative flex-1 min-w-[180px]">
          <input
            type="text"
            autoFocus={presentation === 'modal'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate features...` : 'Search all features...'}
            className="w-full bg-slate-900 border border-slate-700 rounded px-7 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 outline-none font-mono"
          />
          <Search size={12} className="absolute left-2.5 top-2.5 text-slate-500" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
            >✕</button>
          )}
        </div>

        <label className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
          <ArrowUpDown size={11} className="text-slate-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            aria-label="Sort features"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="category">Category</option>
            <option value="selected">Selected First</option>
          </select>
        </label>

        {/* Mode Switcher */}
        <div className="flex border border-slate-800 rounded bg-slate-900 p-0.5 shrink-0 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => { setViewMode('recommended'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'recommended' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended ({recommendedItems.length})
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('all'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'all' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({featCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Filter Chips */}
      {featureCategoryChips.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar shrink-0">
          <Filter size={11} className="text-slate-500 shrink-0" />
          {featureCategoryChips.map(grp => {
            const grpPillars = pillarFeatureSets ? getPillarFeatureRecommendations(grp, pillarFeatureSets, characterData) : [];
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroupFilter(grp)}
                className={`px-2 py-0.5 rounded-full border transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                  activeGroupFilter === grp
                    ? 'bg-amber-500/30 border-amber-400 text-amber-200 font-bold shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <span>{grp}</span>
                {grpPillars.length > 0 && <PillarMarkerDots recommendations={grpPillars} />}
              </button>
            );
          })}
        </div>
      )}

      {/* Feature List */}
      <div className="space-y-1.5 flex-1">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 font-mono">
            No matching features found.
          </div>
        ) : (
          displayedItems.map((rawFeat) => {
            const feat = enrichItemWithModifiers(rawFeat);
            const fName = typeof feat === 'object' ? (feat.name || feat.title || feat.id) : String(feat);
            const cleanTitle = normalizeTraitName(fName);
            const isSelected = selectedNormSet.has(cleanTitle.toLowerCase()) || selectedNormSet.has(fName.toLowerCase());
            const desc = typeof feat === 'object' ? (feat.description || feat.mechanic || '') : '';
            const cat = typeof feat === 'object' ? (feat.category || feat.groupLabel || categoryLabel) : categoryLabel;
            const featMods = Array.isArray(feat?.modifiers) ? feat.modifiers : [];
            const featPillars = pillarFeatureSets ? getPillarFeatureRecommendations(feat, pillarFeatureSets, characterData) : [];

            const prereqResult = checkPrerequisite(feat, characterData, 'features');
            const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

            return (
              <div
                key={cleanTitle || fName}
                onClick={() => {
                  if (isSelected) {
                    onRemoveFeature && onRemoveFeature(fName);
                  } else {
                    if (isAtCapacity) {
                      showToast({
                        type: 'warn',
                        title: 'Capacity Reached',
                        text: `You have already selected the maximum of ${maxSelectable} features in this pool. Remove one first to swap.`
                      });
                      return;
                    }
                    onToggleFeature && onToggleFeature(cleanTitle, feat);
                  }
                }}
                className={`px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-all flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-amber-950/60 border-amber-400/80 text-amber-100 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
                    : isPrereqUnmet
                      ? 'bg-slate-950/70 border-dashed border-rose-900/60 opacity-60 grayscale-[70%] text-slate-400 hover:opacity-100 hover:grayscale-0'
                      : isAtCapacity
                      ? 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  <span className={`font-bold truncate ${isSelected ? 'text-amber-200' : isPrereqUnmet ? 'text-slate-400' : 'text-slate-200'}`}>
                    {cleanTitle}
                  </span>
                  <FolioTooltip
                    title={cleanTitle}
                    badge={cat || 'Feature'}
                    badgeColor="amber"
                    description={desc || 'No description provided.'}
                    cost={typeof feat === 'object' && feat.cp !== undefined ? `${feat.cp} CP` : undefined}
                    modifiers={featMods}
                    prerequisites={typeof feat === 'object' ? feat.prerequisite : undefined}
                    prerequisiteMet={!isPrereqUnmet}
                    prerequisiteUnmetReasons={prereqResult?.unmetReasons}
                    rules={typeof feat === 'object' ? (feat.rules || feat.rule) : undefined}
                    notes={typeof feat === 'object' ? (feat.notes || feat.note) : undefined}
                    asWrapper={false}
                  />

                  <PillarMarkerDots recommendations={featPillars} />

                  {cat && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400 shrink-0 hidden sm:inline-block">
                      {cat}
                    </span>
                  )}

                  {isPrereqUnmet && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[8.5px] font-mono uppercase bg-rose-950/90 border border-rose-800 text-rose-300 shrink-0">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Prereq</span>
                    </span>
                  )}
                </div>

                <div className="shrink-0 flex items-center">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-amber-500 border-amber-400 text-slate-950'
                      : 'bg-slate-950 border-slate-700 text-transparent'
                  }`}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-1.5 min-w-0" ref={dropdownRef}>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {!shouldHideCounter && capacityBadge}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen && presentation !== 'modal'
                ? 'bg-slate-800 border-slate-600 text-white'
                : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{presentation === 'modal' ? 'Select Features' : (isOpen ? 'Close' : 'Choose')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Selected Features Chips */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {sortedSelectedFeatures.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            {shouldHideCounter
              ? 'No additional features selected yet.'
              : `No features selected in this pool yet (Choose up to ${maxSelectable}).`}
          </span>
        ) : (
          sortedSelectedFeatures.map((feat) => {
            const fName = typeof feat === 'object' ? (feat.name || feat.title || feat.id) : String(feat);
            const enrichedFeat = enrichItemWithModifiers(feat) || feat;
            const cleanTitle = normalizeTraitName(enrichedFeat?.name || fName);
            const desc = enrichedFeat?.description || enrichedFeat?.mechanic || '';
            const featPillars = pillarFeatureSets ? getPillarFeatureRecommendations(enrichedFeat, pillarFeatureSets, characterData) : [];
            const cat = enrichedFeat?.category || enrichedFeat?.groupLabel || categoryLabel;
            const featMods = Array.isArray(enrichedFeat?.modifiers) ? enrichedFeat.modifiers : [];
            return (
              <div key={cleanTitle || fName} className="w-full space-y-1">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold inline-flex items-center gap-1.5 ${theme.tag}`}
                >
                  {featPillars.length > 0 ? (
                    <PillarMarkerDots recommendations={featPillars} />
                  ) : (
                    <Sparkles size={10} className="shrink-0 text-amber-400" />
                  )}
                  <FolioTooltip
                    title={cleanTitle}
                    badge={cat || 'Feature'}
                    badgeColor="amber"
                    description={desc || 'No description provided.'}
                    cost={typeof enrichedFeat === 'object' && enrichedFeat.cp !== undefined ? `${enrichedFeat.cp} CP` : undefined}
                    modifiers={featMods}
                    prerequisites={typeof enrichedFeat === 'object' ? enrichedFeat.prerequisite : undefined}
                    rules={typeof enrichedFeat === 'object' ? (enrichedFeat.rules || enrichedFeat.rule) : undefined}
                    notes={typeof enrichedFeat === 'object' ? (enrichedFeat.notes || enrichedFeat.note) : undefined}
                    showInfoIcon={false}
                  >
                    <span className="truncate max-w-[200px] cursor-help">{cleanTitle}</span>
                  </FolioTooltip>
                  <button
                    type="button"
                    onClick={() => onRemoveFeature && onRemoveFeature(fName)}
                    className="text-slate-400 hover:text-red-400 font-bold ml-0.5 shrink-0 cursor-pointer"
                    title="Remove feature"
                  >
                    <X size={10} />
                  </button>
                </span>
                <SkillChoiceSelector item={enrichedFeat} itemType="feature" compact />
              </div>
            );
          })
        )}
      </div>

      {presentation === 'modal' ? (
        <PoolMultiSelectDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={title}
          subtitle={subtitle || (shouldHideCounter ? `Select additional ${categoryLabel.toLowerCase()}s (open CP budget)` : `Select up to ${maxSelectable} ${categoryLabel.toLowerCase()}s`)}
          badgeContent={shouldHideCounter ? null : capacityBadge}
          theme={theme}
        >
          {selectionTrayBody}
        </PoolMultiSelectDialog>
      ) : (
        isOpen && (
          <div className="p-3 bg-slate-950 border border-slate-700 rounded-lg space-y-2.5 shadow-2xl animate-in fade-in-50 duration-100 mt-1 flex flex-col">
            {selectionTrayBody}
          </div>
        )
      )}
    </div>
  );
};

/**
 * 3. TRAIT MULTISELECT PULLDOWN (Dedicated for Traits from speciesTraitsData / ALL_CANONICAL_TRAITS)
 * Allows multiselecting 1 or 2 (or N) traits from recommended choices or the global traits database.
 */
export const TraitMultiselectPulldown = ({
  title = 'Recommended Traits',
  categoryLabel = 'Origin Trait',
  maxSelectable = 2,
  selectedTraits = [],
  recommendedTraits = [],
  allTraits = ALL_CANONICAL_TRAITS,
  onToggleTrait,
  onRemoveTrait,
  colorTheme = 'emerald',
  subtitle = '',
  allowExtraWithCpCost = false,
  extraCpCost = 1,
  presentation = 'inline',
  hideCapacityCounter = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedTraits && recommendedTraits.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.emerald;
  const dropdownRef = useRef(null);

  const isDupText = (m, d) => {
    if (!m || typeof m !== 'string') return true;
    const cm = m.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
    if (!cm) return true;
    if (!d || typeof d !== 'string') return false;
    const cd = d.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
    return cm === cd;
  };

  const traitCatalog = useMemo(() => {
    const map = new Map();
    ALL_CANONICAL_TRAITS.forEach(t => {
      const key = (t.id || t.name || '').toLowerCase();
      if (key) map.set(key, t);
    });
    if (Array.isArray(allTraits)) {
      [...allTraits].reverse().forEach(t => {
        const key = (t.id || t.name || '').toLowerCase();
        if (key) {
          const base = map.get(key);
          const desc = t.description || t.desc || base?.description || base?.desc || '';
          const incMech = t.mechanic || t.mechanics || '';
          const mechanic = base?.mechanic || base?.mechanics || (!isDupText(incMech, desc) ? incMech : '') || '';
          map.set(key, { ...(base || {}), ...t, description: desc, desc, mechanic, mechanics: mechanic });
        }
      });
    }
    return Array.from(map.values());
  }, [allTraits]);

  // Normalize selected traits
  const selectedNormSet = useMemo(() => {
    const set = new Set();
    selectedTraits.forEach(t => {
      const name = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
      if (name) {
        set.add(normalizeTraitName(name).toLowerCase());
        set.add(name.toLowerCase());
      }
    });
    return set;
  }, [selectedTraits]);

  const selectedCount = selectedTraits.length;
  const isAtCapacity = allowExtraWithCpCost ? false : selectedCount >= maxSelectable;

  // Expand group expressions into full candidate traits list
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandTraitGroupPatterns(recommendedTraits, traitCatalog);
  }, [recommendedTraits, traitCatalog]);

  // Lookup helper for resolving selected trait strings/objects against recommendedItems & traitCatalog
  const resolveTraitRecord = (rawTrait) => {
    const tName = typeof rawTrait === 'object' ? (rawTrait.name || rawTrait.title || rawTrait.id || '') : String(rawTrait || '');
    const clean = normalizeTraitName(tName).toLowerCase();
    const lower = tName.toLowerCase().trim();
    const match = recommendedItems.find(i =>
      (i.name || '').toLowerCase() === lower ||
      normalizeTraitName(i.name || '').toLowerCase() === clean ||
      (i.id || '').toLowerCase() === lower ||
      (i.id || '').toLowerCase() === `trait-${clean.replace(/\s+/g, '-')}`
    ) || traitCatalog.find(i =>
      (i.name || '').toLowerCase() === lower ||
      normalizeTraitName(i.name || '').toLowerCase() === clean ||
      (i.id || '').toLowerCase() === lower ||
      (i.id || '').toLowerCase() === `trait-${clean.replace(/\s+/g, '-')}`
    );
    if (typeof rawTrait === 'object' && rawTrait !== null) {
      const desc = rawTrait.description || rawTrait.desc || match?.description || match?.desc || '';
      const rawMech = rawTrait.mechanic || rawTrait.mechanics || '';
      const mechanic = match?.mechanic || match?.mechanics || (!isDupText(rawMech, desc) ? rawMech : '') || '';
      return { ...(match || {}), ...rawTrait, description: desc, mechanic, mechanics: mechanic };
    }
    return match || null;
  };

  // Derived Category Filter Chips
  const traitCategoryChips = useMemo(() => {
    const list = groupFilters.length > 1 ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [groupFilters]);

  // Filter items based on search query and group mode
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = viewMode === 'recommended' ? recommendedItems : traitCatalog;

    return sourceList.map(item => {
      const name = item.name || item.title || '';
      const cleanName = normalizeTraitName(name);
      const rawMech = (item.mechanic || item.mechanics || item.bonus || '').replace(/^\[|\]$/g, '').trim();
      const rawDesc = (item.description || item.desc || '').trim();
      const validMech = !isDupText(rawMech, rawDesc) ? rawMech : '';
      return {
        id: item.id || `trait_${name}`,
        name: cleanName || name,
        rawName: name,
        category: item.trait_type || item.category || categoryLabel,
        tier: item.trait_tier || 'Basic',
        classification: item.classification || item.type || 'General',
        description: rawDesc,
        mechanic: validMech,
        modifiers: item.modifiers,
        rules: item.rules || item.special_rules,
        notes: item.notes || item.note,
        groupLabel: item.groupLabel || item.classification || 'Trait',
        sourceTag: item.sourceTag || 'General',
        keywords: item.keywords || '',
        negative_keywords: item.negative_keywords || '',
        recommended_tl: item.recommended_tl,
        recommended_ml: item.recommended_ml,
        bp: item.bp !== undefined ? item.bp : 1
      };
    }).filter(item => {
      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const matchesGroup = (item.classification && item.classification.toLowerCase().includes(target)) ||
          (item.tier && item.tier.toLowerCase() === target) ||
          (item.sourceTag && item.sourceTag.toLowerCase().includes(target));
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const name = item.name.toLowerCase();
      const desc = item.description.toLowerCase();
      const mech = (item.mechanic || '').toLowerCase();
      const cat = item.category.toLowerCase();
      const tier = (item.tier || '').toLowerCase();
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        desc.includes(query) ||
        mech.includes(query) ||
        cat.includes(query) ||
        tier.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query)
      );
    }).sort((a, b) => {
      if (sortBy === 'name-desc') return identityCollator.compare(b.name, a.name);
      if (sortBy === 'category') {
        const cCmp = identityCollator.compare(a.classification || a.tier || '', b.classification || b.tier || '');
        if (cCmp !== 0) return cCmp;
      } else if (sortBy === 'selected') {
        const aSel = selectedNormSet.has(a.name.toLowerCase()) || selectedNormSet.has(a.rawName.toLowerCase()) ? 1 : 0;
        const bSel = selectedNormSet.has(b.name.toLowerCase()) || selectedNormSet.has(b.rawName.toLowerCase()) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
      }
      return identityCollator.compare(a.name, b.name);
    });
  }, [viewMode, recommendedItems, traitCatalog, searchQuery, activeGroupFilter, categoryLabel, sortBy, selectedNormSet]);

  const sortedSelectedTraitsWithCostFlag = useMemo(() => {
    return selectedTraits
      .map((trait, idx) => ({
        trait,
        isExtraPaid: allowExtraWithCpCost && idx >= maxSelectable,
        sortKey: normalizeTraitName(typeof trait === 'object' ? (trait.name || trait.title || trait.id) : trait)
      }))
      .sort((a, b) => identityCollator.compare(a.sortKey, b.sortKey));
  }, [selectedTraits, allowExtraWithCpCost, maxSelectable]);

  // Click outside to close inline tray
  useEffect(() => {
    if (presentation === 'modal') return undefined;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, presentation]);

  // If maxSelectable is 0 or nil and nothing is selected, do not render
  if ((!maxSelectable || maxSelectable <= 0) && (!selectedTraits || selectedTraits.length === 0)) {
    return null;
  }
  const hasTraitOptions = (recommendedTraits && (!Array.isArray(recommendedTraits) || recommendedTraits.length > 0));
  if (!hasTraitOptions && (!selectedTraits || selectedTraits.length === 0) && maxSelectable < 50) {
    return null;
  }

  const shouldHideCounter = Boolean(hideCapacityCounter || maxSelectable >= 99);

  const capacityBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      allowExtraWithCpCost
        ? selectedCount >= maxSelectable
          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
          : 'bg-slate-900 border-slate-700 text-amber-300'
        : selectedCount === maxSelectable
          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
          : selectedCount > maxSelectable
            ? 'bg-red-950/80 border-red-500/50 text-red-300'
            : 'bg-slate-900 border-slate-700 text-amber-300'
    }`}>
      {allowExtraWithCpCost
        ? selectedCount <= maxSelectable
          ? `${selectedCount} / ${maxSelectable} Free Selected`
          : `${maxSelectable} Free + ${selectedCount - maxSelectable} Purchased (${extraCpCost} CP each)`
        : `${selectedCount} / ${maxSelectable} Selected`
      }
    </span>
  );

  const selectionTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex items-start gap-2 text-xs text-emerald-200">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-emerald-300 block">
              Trait Group Package:
            </span>
            <p className="text-[11px] text-slate-300">
              {packageNotes.join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* Header Controls: Search, Mode Switch, Sort */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="relative flex-1 min-w-[180px]">
          <input
            type="text"
            autoFocus={presentation === 'modal'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate traits...` : `Search all ${traitCatalog.length} traits...`}
            className="w-full bg-slate-900 border border-slate-700 rounded px-7 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 outline-none font-mono"
          />
          <Search size={12} className="absolute left-2.5 top-2.5 text-slate-500" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
            >✕</button>
          )}
        </div>

        <label className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
          <ArrowUpDown size={11} className="text-slate-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            aria-label="Sort traits"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="category">Classification</option>
            <option value="selected">Selected First</option>
          </select>
        </label>

        {/* Mode Switcher */}
        <div className="flex border border-slate-800 rounded bg-slate-900 p-0.5 shrink-0 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => { setViewMode('recommended'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'recommended' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended ({recommendedItems.length})
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('all'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'all' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Catalog ({traitCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Classification Filter Badges */}
      {traitCategoryChips.length > 1 && (
        <div className="flex flex-wrap gap-1 shrink-0 pb-1 border-b border-slate-800">
          {traitCategoryChips.map(gf => (
            <button
              key={gf}
              type="button"
              onClick={() => setActiveGroupFilter(gf)}
              className={`px-2 py-0.5 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                activeGroupFilter === gf
                  ? 'bg-emerald-700/80 border-emerald-400 text-white font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {gf}
            </button>
          ))}
        </div>
      )}

      {/* Trait Selection List */}
      <div className="space-y-1.5 divide-y divide-slate-800/40">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 italic">
            No matching traits found for &quot;{searchQuery}&quot;.
          </div>
        ) : (
          displayedItems.map(trait => {
            const isSelected = selectedNormSet.has(trait.name.toLowerCase()) || selectedNormSet.has(trait.rawName.toLowerCase());
            const tierColor = trait.tier === 'Elite'
              ? 'bg-purple-950 text-purple-300 border-purple-800'
              : trait.tier === 'Advanced'
                ? 'bg-sky-950 text-sky-300 border-sky-800'
                : 'bg-slate-900 text-slate-400 border-slate-800';
            const traitMods = Array.isArray(trait?.modifiers) ? trait.modifiers : [];

            return (
              <div
                key={trait.id || trait.name}
                onClick={() => {
                  if (isSelected) {
                    onRemoveTrait && onRemoveTrait(trait.name);
                  } else {
                    if (isAtCapacity && !allowExtraWithCpCost) {
                      showToast({
                        type: 'warn',
                        title: 'Capacity Reached',
                        text: `You have already selected the maximum of ${maxSelectable} traits in this pool. Remove one first to swap.`
                      });
                      return;
                    }
                    onToggleTrait && onToggleTrait(trait.name, trait, maxSelectable);
                  }
                }}
                className={`px-2.5 py-2 rounded-lg border text-xs cursor-pointer transition-all flex items-start justify-between gap-2 ${
                  isSelected
                    ? 'bg-emerald-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                    : isAtCapacity && !allowExtraWithCpCost
                      ? 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`font-bold ${isSelected ? 'text-emerald-200' : 'text-slate-100'}`}>
                      {trait.name}
                    </span>
                    <FolioTooltip
                      title={trait.name}
                      badge={trait.tier || trait.classification || 'Trait'}
                      badgeColor={trait.tier === 'Elite' ? 'purple' : trait.tier === 'Advanced' ? 'sky' : 'emerald'}
                      description={trait.description || 'No description provided.'}
                      formula={trait.mechanic ? `[${trait.mechanic}]` : undefined}
                      modifiers={traitMods}
                      rules={trait.rules || trait.rule}
                      notes={trait.notes || trait.note}
                      asWrapper={false}
                    />

                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono border shrink-0 ${tierColor}`}>
                      {trait.tier}
                    </span>

                    {trait.classification && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400 shrink-0 hidden sm:inline-block">
                        {trait.classification}
                      </span>
                    )}

                    {allowExtraWithCpCost && !isSelected && selectedCount >= maxSelectable && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-amber-950/80 border border-amber-500/60 text-amber-300 font-bold shrink-0">
                        +{extraCpCost} CP
                      </span>
                    )}
                  </div>

                  {trait.description && (
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {trait.description}
                    </p>
                  )}
                  {trait.mechanic && (
                    <p className="text-[10px] font-mono text-emerald-400/90 leading-snug">
                      [{trait.mechanic}]
                    </p>
                  )}
                </div>

                <div className="shrink-0 flex items-center pt-0.5">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                      : 'bg-slate-950 border-slate-700 text-transparent'
                  }`}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-1.5 min-w-0" ref={dropdownRef}>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {!shouldHideCounter && capacityBadge}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen && presentation !== 'modal'
                ? 'bg-slate-800 border-slate-600 text-white'
                : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{presentation === 'modal' ? 'Select Traits' : (isOpen ? 'Close' : 'Choose')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Selected Traits Cards */}
      <div className="space-y-1.5 min-h-[26px]">
        {sortedSelectedTraitsWithCostFlag.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5 block">
            {allowExtraWithCpCost
              ? `No traits selected in this pool yet (Choose ${maxSelectable} free, +${extraCpCost} CP each for extra).`
              : shouldHideCounter
                ? 'No additional traits selected yet.'
                : `No traits selected in this pool yet (Choose up to ${maxSelectable}).`}
          </span>
        ) : (
          sortedSelectedTraitsWithCostFlag.map(({ trait, isExtraPaid }) => {
            const tName = typeof trait === 'object' ? (trait.name || trait.title || trait.id) : String(trait);
            const resolved = resolveTraitRecord(trait);
            const cleanTitle = normalizeTraitName(resolved?.name || tName);
            const desc = resolved?.description || resolved?.desc || '';
            const rawMech = (resolved?.mechanic || resolved?.mechanics || resolved?.bonus || '').replace(/^\[|\]$/g, '').trim();
            const mech = !isDupText(rawMech, desc) ? rawMech : '';
            const tier = resolved?.trait_tier || resolved?.tier;
            const cat = resolved?.classification;
            const traitMods = Array.isArray(resolved?.modifiers) ? resolved.modifiers : [];
            return (
              <div
                key={cleanTitle || tName}
                className={`p-2 rounded-lg border text-xs flex flex-col gap-0.5 ${
                  isExtraPaid ? 'bg-amber-950/30 border-amber-500/50 text-amber-100' : 'bg-slate-900/80 border-slate-700/80 text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Sparkles size={11} className={`shrink-0 ${isExtraPaid ? 'text-amber-400' : 'text-emerald-400'}`} />
                    <FolioTooltip
                      title={cleanTitle}
                      badge={isExtraPaid ? `+${extraCpCost} CP Paid Trait` : (tier || cat || 'Trait')}
                      badgeColor={isExtraPaid ? 'amber' : (tier === 'Elite' ? 'purple' : tier === 'Advanced' ? 'sky' : 'emerald')}
                      description={desc || 'No description provided.'}
                      formula={mech ? `[${mech}]` : undefined}
                      modifiers={traitMods}
                      rules={resolved?.rules || resolved?.special_rules}
                      notes={resolved?.notes || resolved?.note}
                      showInfoIcon={true}
                    >
                      <span className={`font-bold font-mono text-[11px] cursor-help ${isExtraPaid ? 'text-amber-200' : 'text-emerald-200'}`}>
                        {cleanTitle} {isExtraPaid ? `(+${extraCpCost} CP)` : ''}
                      </span>
                    </FolioTooltip>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveTrait && onRemoveTrait(tName)}
                    className="text-slate-400 hover:text-red-400 font-bold ml-1 shrink-0 p-0.5 cursor-pointer"
                    title="Remove trait"
                  >
                    <X size={11} />
                  </button>
                </div>
                {desc && (
                  <p className="text-[11px] text-slate-300 leading-snug pl-4">
                    {desc}
                  </p>
                )}
                {mech && (
                  <p className="text-[10px] font-mono text-emerald-400/90 leading-snug pl-4">
                    [{mech}]
                  </p>
                )}
                <div className="pl-4">
                  <SkillChoiceSelector item={resolved || trait} itemType="trait" compact />
                </div>
              </div>
            );
          })
        )}
      </div>

      {presentation === 'modal' ? (
        <PoolMultiSelectDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={title}
          subtitle={subtitle || (shouldHideCounter ? `Select additional ${categoryLabel.toLowerCase()}s (open CP budget)` : `Choose ${allowExtraWithCpCost ? `${maxSelectable} free (+${extraCpCost} CP extra)` : `up to ${maxSelectable}`}`)}
          badgeContent={shouldHideCounter ? null : capacityBadge}
          theme={theme}
        >
          {selectionTrayBody}
        </PoolMultiSelectDialog>
      ) : (
        isOpen && (
          <div className="p-3 bg-slate-950 border border-slate-700 rounded-lg space-y-2.5 shadow-2xl animate-in fade-in-50 duration-100 mt-1 flex flex-col">
            {selectionTrayBody}
          </div>
        )
      )}
    </div>
  );
};

/**
 * 4. SKILL POOL RANK INCREASER PULDOWN (Dedicated for Skills with Group Contents expansion)
 */
export const SkillPoolRankPulldown = ({
  title = 'Skill Point Pool',
  categoryLabel = 'Society Skills',
  maxSP = 20,
  allocatedSkills = {}, // { [skillName]: rank }
  recommendedSkills = [],
  allSkills = ALL_CANONICAL_SKILLS,
  onUpdateRank,
  onRemoveSkill,
  colorTheme = 'emerald',
  subtitle = '',
  presentation = 'inline'
}) => {
  // Start collapsed for modal presentation; inline expands automatically when SP remains
  const [isOpen, setIsOpen] = useState(() => {
    if (presentation === 'modal') return false;
    const initialSpent = Object.values(allocatedSkills || {}).reduce((acc, rank) => acc + (parseInt(rank, 10) || 0), 0);
    return initialSpent < maxSP;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedSkills && recommendedSkills.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.emerald;
  const dropdownRef = useRef(null);

  const skillCatalog = useMemo(() => {
    const raw = allSkills?.length > 0 ? allSkills : ALL_CANONICAL_SKILLS;
    return buildNormalizedSkillsCatalog(raw, { includeSkillGroups: false }).map(normalizeSkillRecord);
  }, [allSkills]);

  // Calculate total spent SP
  const spentSP = useMemo(() => {
    return Object.values(allocatedSkills).reduce((acc, rank) => acc + (parseInt(rank, 10) || 0), 0);
  }, [allocatedSkills]);

  const spRemaining = Math.max(0, maxSP - spentSP);

  // Expand group expressions (e.g. "Vocations", "Any Social Skills", "Disciplines", "Stealth and one Social or Vocation Skill")
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandSkillGroupPatterns(recommendedSkills, skillCatalog);
  }, [recommendedSkills, skillCatalog]);

  // Derived Category Filter Chips
  const skillCategoryChips = useMemo(() => {
    const list = (viewMode === 'recommended' && recommendedItems.length > 0 && groupFilters.length > 1) ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [viewMode, recommendedItems, groupFilters]);

  // Displayed items in pulldown tray
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = (viewMode === 'recommended' && recommendedItems.length > 0) ? recommendedItems : skillCatalog;

    return sourceList.filter(item => {
      const name = (item.name || item.title || '').toLowerCase();
      const group = (item.group || '').toLowerCase();
      const sub = (item.subcategory || item.groupLabel || '').toLowerCase();
      const sourceTag = (item.sourceTag || '').toLowerCase();

      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const targetSingular = target.endsWith('s') ? target.slice(0, -1) : target;
        const matchesGroup = (
          group.includes(target) || group.includes(targetSingular) ||
          sub.includes(target) || sub.includes(targetSingular) ||
          sourceTag.includes(target) || sourceTag.includes(targetSingular)
        );
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        group.includes(query) ||
        sub.includes(query) ||
        sourceTag.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query) ||
        (item.description && item.description.toLowerCase().includes(query))
      );
    }).sort((a, b) => {
      const aName = a.name || a.title || '';
      const bName = b.name || b.title || '';
      if (sortBy === 'name-desc') return identityCollator.compare(bName, aName);
      if (sortBy === 'group') {
        const gCmp = identityCollator.compare(a.groupLabel || a.group || '', b.groupLabel || b.group || '');
        if (gCmp !== 0) return gCmp;
      } else if (sortBy === 'allocated') {
        const aRank = parseInt(allocatedSkills[aName], 10) || 0;
        const bRank = parseInt(allocatedSkills[bName], 10) || 0;
        if (aRank !== bRank) return bRank - aRank;
      }
      return identityCollator.compare(aName, bName);
    });
  }, [viewMode, recommendedItems, skillCatalog, searchQuery, activeGroupFilter, sortBy, allocatedSkills]);

  const sortedAllocatedEntries = useMemo(() => {
    return Object.entries(allocatedSkills || {})
      .filter(([_, rank]) => (parseInt(rank, 10) || 0) > 0)
      .sort(([aName], [bName]) => identityCollator.compare(aName, bName));
  }, [allocatedSkills]);

  // Click outside to close inline tray
  useEffect(() => {
    if (presentation === 'modal') return undefined;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, presentation]);

  // If maxSP is 0 or nil and nothing is allocated, do not render
  if ((!maxSP || maxSP <= 0) && (!allocatedSkills || Object.keys(allocatedSkills).length === 0)) {
    return null;
  }

  const spBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      spRemaining === 0
        ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
        : 'bg-slate-900 border-slate-700 text-cyan-300'
    }`}>
      {spentSP} / {maxSP} SP Spent ({spRemaining} SP Left)
    </span>
  );

  const skillTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-sky-950/40 border border-sky-500/40 flex items-start gap-2 text-xs text-sky-200">
          <Layers className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-sky-300 block">
              Package Group Requirements:
            </span>
            <p className="text-[11px] text-slate-300">
              {packageNotes.join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* Header Controls: Search, Mode Switch, Sort */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="relative flex-1 min-w-[180px]">
          <input
            type="text"
            autoFocus={presentation === 'modal'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate skills...` : 'Search all skills...'}
            className="w-full bg-slate-900 border border-slate-700 rounded px-7 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 outline-none font-mono"
          />
          <Search size={12} className="absolute left-2.5 top-2.5 text-slate-500" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
            >✕</button>
          )}
        </div>

        <label className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
          <ArrowUpDown size={11} className="text-slate-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            aria-label="Sort skills"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="group">Category</option>
            <option value="allocated">Allocated First</option>
          </select>
        </label>

        {/* Mode Switcher */}
        <div className="flex border border-slate-800 rounded bg-slate-900 p-0.5 shrink-0 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => { setViewMode('recommended'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'recommended' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended ({recommendedItems.length})
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('all'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'all' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Skills ({skillCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Filter Chips */}
      {skillCategoryChips.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar shrink-0">
          <Filter size={11} className="text-slate-500 shrink-0" />
          {skillCategoryChips.map(grp => (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroupFilter(grp)}
              className={`px-2 py-0.5 rounded-full border transition-all shrink-0 cursor-pointer ${
                activeGroupFilter === grp
                  ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-bold shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      )}

      {/* Skill Items List */}
      <div className="space-y-1.5 flex-1">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 font-mono">
            No matching skills found.
          </div>
        ) : (
          displayedItems.map((sk) => {
            const sName = sk.name || sk.title;
            const allocatedRank = parseInt(allocatedSkills[sName], 10) || 0;
            const canAdd = spRemaining > 0 && allocatedRank < 11;
            const canSub = allocatedRank > 0;
            const grpBadge = sk.groupLabel || sk.subcategory || sk.group;

            return (
              <div
                key={sName}
                className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-between gap-2 ${
                  allocatedRank > 0
                    ? 'bg-emerald-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-start gap-2 flex-1 min-w-0">
                  {presentation === 'modal' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (allocatedRank > 0) {
                          onRemoveSkill && onRemoveSkill(sName);
                        } else if (spRemaining > 0) {
                          onUpdateRank && onUpdateRank(sName, 1, 1);
                        }
                      }}
                      disabled={allocatedRank === 0 && spRemaining <= 0}
                      aria-label={allocatedRank > 0 ? `Remove ${sName}` : `Select ${sName}`}
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors cursor-pointer disabled:opacity-40 ${
                        allocatedRank > 0
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'bg-slate-950 border-slate-700 text-transparent hover:border-emerald-500/60'
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </button>
                  )}

                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`font-bold truncate ${allocatedRank > 0 ? 'text-emerald-200' : 'text-slate-200'}`}>
                        {sName}
                      </span>
                      {grpBadge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400">
                          {grpBadge}
                        </span>
                      )}
                      {allocatedRank > 6 && (
                        <span
                          className="text-[9px] px-1 py-0.2 rounded bg-amber-950/70 border border-amber-500/50 text-amber-300 font-mono"
                          title="Recommended creation limit is Rank 6 (Trained/Professional). Rank 7-11 allowed for specialized persona concept."
                        >
                          Specialized (R{allocatedRank})
                        </span>
                      )}
                    </div>
                    {sk.description && (
                      <p className="text-[10px] text-slate-400 line-clamp-1 leading-relaxed">
                        {sk.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Rank Stepper Controls */}
                <div className="flex items-center gap-1 shrink-0">
                  {spRemaining >= 5 && (allocatedRank + 5 <= 11) && (
                    <button
                      type="button"
                      onClick={() => onUpdateRank && onUpdateRank(sName, allocatedRank + 5, 5)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-emerald-700 text-[9px] font-mono text-emerald-300 font-bold border border-slate-700 transition-colors cursor-pointer"
                      title="Allocate +5 SP"
                    >
                      +5
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!canSub}
                    onClick={() => {
                      if (allocatedRank > 1) {
                        onUpdateRank && onUpdateRank(sName, allocatedRank - 1, -1);
                      } else {
                        onRemoveSkill && onRemoveSkill(sName);
                      }
                    }}
                    className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                    title="Reduce 1 rank"
                  >
                    <Minus size={10} />
                  </button>

                  <span className="w-6 text-center font-mono font-bold text-xs text-emerald-300">
                    {allocatedRank > 0 ? `+${allocatedRank}` : '0'}
                  </span>

                  <button
                    type="button"
                    disabled={!canAdd}
                    onClick={() => onUpdateRank && onUpdateRank(sName, allocatedRank + 1, 1)}
                    className={`w-5 h-5 rounded disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs cursor-pointer ${
                      canAdd ? theme.btn : 'bg-slate-800 text-slate-500'
                    }`}
                    title={allocatedRank >= 11 ? "Creation Cap reached (Max Rank 11)" : "Add 1 rank"}
                  >
                    <Plus size={10} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-1.5 min-w-0" ref={dropdownRef}>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <BookOpen size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {spBadge}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen && presentation !== 'modal'
                ? 'bg-slate-800 border-slate-600 text-white'
                : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{presentation === 'modal' ? 'Allocate Skills' : (isOpen ? 'Close' : 'Allocate')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Allocated Skills Display */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {sortedAllocatedEntries.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            No skill ranks allocated yet ({maxSP} SP pool available).
          </span>
        ) : (
          sortedAllocatedEntries.map(([sName, rank]) => {
            const numRank = parseInt(rank, 10) || 0;
            return (
              <div
                key={sName}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold flex items-center gap-1.5 ${theme.tag}`}
              >
                <span className="text-slate-200">{sName}</span>
                <span className={`font-bold ${theme.text}`}>+{numRank}</span>
                <div className="flex items-center gap-0.5 ml-1 border-l border-slate-700 pl-1">
                  <button
                    type="button"
                    disabled={spRemaining < 1 || numRank >= 11}
                    onClick={() => onUpdateRank && onUpdateRank(sName, numRank + 1, 1)}
                    className="text-cyan-400 hover:text-cyan-200 disabled:opacity-30 disabled:cursor-not-allowed font-bold px-0.5 cursor-pointer"
                    title={numRank >= 11 ? "Creation cap reached (Rank 11)" : "Add 1 rank"}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (numRank > 1) {
                        onUpdateRank && onUpdateRank(sName, numRank - 1, -1);
                      } else {
                        onRemoveSkill && onRemoveSkill(sName);
                      }
                    }}
                    className="text-red-400 hover:text-red-200 font-bold px-0.5 cursor-pointer"
                    title="Reduce 1 rank"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSkill && onRemoveSkill(sName)}
                    className="text-slate-500 hover:text-red-400 font-bold ml-0.5 cursor-pointer"
                    title="Remove skill"
                  >
                    <X size={10} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {presentation === 'modal' ? (
        <PoolMultiSelectDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={title}
          subtitle={subtitle || `${maxSP} SP pool available • Rank 11 creation cap`}
          badgeContent={spBadge}
          theme={theme}
        >
          {skillTrayBody}
        </PoolMultiSelectDialog>
      ) : (
        isOpen && (
          <div className="p-3 bg-slate-950 border border-slate-700 rounded-lg space-y-2.5 shadow-2xl animate-in fade-in-50 duration-100 mt-1 flex flex-col">
            {skillTrayBody}
          </div>
        )
      )}
    </div>
  );
};
