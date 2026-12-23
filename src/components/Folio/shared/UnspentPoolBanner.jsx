import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, X } from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { findCanonicalCatalogItem } from '../../../engines/tangentIdentityEngine';
import { extractNameList } from '../utils/identityStatusHelpers';

const PILLAR_META = [
  { key: 'species', label: 'Species', allocKey: 'speciesAllocations', nameKey: 'char-species', colKey: 'species' },
  { key: 'occupation', label: 'Occupation', allocKey: 'occuAllocations', nameKey: 'char-occu', colKey: 'occupations' },
  { key: 'origin', label: 'Origin', allocKey: 'originAllocations', nameKey: 'char-origin', colKey: 'origins' },
  { key: 'faction', label: 'Faction', allocKey: 'factionAllocations', nameKey: 'char-faction', colKey: 'factions' }
];

function getCatalogPoolTotals(catalogItem, pillarKey) {
  if (!catalogItem || typeof catalogItem !== 'object') {
    return { skill: 0, trait: 0, feature: 0, attr: 0 };
  }
  if (pillarKey === 'species') {
    return {
      attr: parseInt(catalogItem.bonus_attribute_points || catalogItem.bonus_attribute_choices || 0, 10) || 0,
      trait: parseInt(catalogItem.bonus_traits || (Array.isArray(catalogItem.bonus_trait_choices) && catalogItem.bonus_trait_choices.length > 0 ? 1 : 0), 10) || 0,
      feature: parseInt(catalogItem.bonus_features || (Array.isArray(catalogItem.bonus_feature_choices) && catalogItem.bonus_feature_choices.length > 0 ? 1 : 0), 10) || 0,
      skill: parseInt(catalogItem.bonus_skills || catalogItem.bonus_skill_points || 0, 10) || 0
    };
  }
  if (pillarKey === 'occupation') {
    const profSkills = extractNameList(catalogItem.professional_skills || catalogItem.skills);
    const occFeatures = extractNameList(catalogItem.features || catalogItem.bonus_features);
    return {
      attr: 0,
      skill: parseInt(catalogItem.skill_points ?? catalogItem.bonus_skill_points ?? catalogItem.bonus_skills ?? (profSkills.length > 0 ? 20 : 0), 10) || 0,
      trait: parseInt(catalogItem.bonus_traits || catalogItem.bonus_features || 2, 10) || 0,
      feature: parseInt(catalogItem.bonus_features || (occFeatures.length > 0 ? 1 : 0), 10) || 0
    };
  }
  if (pillarKey === 'origin') {
    const socSkills = extractNameList(catalogItem.society_skills || catalogItem.skills);
    return {
      attr: 0,
      skill: parseInt(catalogItem.skill_points ?? catalogItem.bonus_skill_points ?? catalogItem.bonus_skills ?? (socSkills.length > 0 ? 20 : 0), 10) || 0,
      trait: parseInt(catalogItem.bonus_traits || catalogItem.bonus_features || 2, 10) || 0,
      feature: parseInt(catalogItem.bonus_features || 0, 10) || 0
    };
  }
  if (pillarKey === 'faction') {
    const pkgSkills = extractNameList(catalogItem.skill_package || catalogItem.skills);
    return {
      attr: 0,
      skill: parseInt(catalogItem.skill_points || catalogItem.bonus_skill_points || catalogItem.bonus_skills || (pkgSkills.length > 0 ? 20 : 0), 10) || 0,
      feature: typeof catalogItem.bonus_features === 'number'
        ? catalogItem.bonus_features
        : (parseInt(catalogItem.bonus_feature_choices || 0, 10) || 0),
      trait: typeof catalogItem.bonus_traits === 'number'
        ? catalogItem.bonus_traits
        : (parseInt(catalogItem.bonus_traits || 0, 10) || 0)
    };
  }
  return { skill: 0, trait: 0, feature: 0, attr: 0 };
}

function computeRemainingForPool(pool = {}, alloc = {}, catalogItem = null, pillarKey = '') {
  // 1. Real FolioStatsContext identityPools[pillar].pools[] array
  let skillFromArray = 0;
  let traitFromArray = 0;
  let featureFromArray = 0;
  let attrFromArray = 0;
  if (Array.isArray(pool.pools)) {
    for (const entry of pool.pools) {
      if (!entry || typeof entry !== 'object') continue;
      const awarded = Number(entry.awarded) || 0;
      if (awarded <= 0) continue;
      const t = String(entry.type || '').trim();
      if (t === 'Skill Points') skillFromArray += awarded;
      else if (t === 'Trait Points') traitFromArray += awarded;
      else if (t === 'Feature Points') featureFromArray += awarded;
      else if (t === 'Attribute Points') attrFromArray += awarded;
    }
  }

  // 2. Catalog item fallback (matching IdentityTab allocation metrics)
  const catTotals = getCatalogPoolTotals(catalogItem, pillarKey);

  // 3. Flat precomputed keys (backward compatibility)
  const flatSkill = Number(
    pool.skillPoolTotal ??
      pool.totalSkillPoints ??
      pool.skillPoints ??
      pool.skill_points ??
      0
  ) || 0;
  const flatTrait = Number(pool.traitPoolTotal ?? pool.freeTraits ?? pool.free_traits ?? 0) || 0;
  const flatFeature = Number(pool.featurePoolTotal ?? pool.freeFeatures ?? pool.free_features ?? 0) || 0;
  const flatAttr = Number(pool.attrPoolTotal ?? pool.bonusAttrPoints ?? 0) || 0;

  const skillPoolTotal = Math.max(skillFromArray, catTotals.skill, flatSkill);
  const traitPoolTotal = Math.max(traitFromArray, catTotals.trait, flatTrait);
  const featurePoolTotal = Math.max(featureFromArray, catTotals.feature, flatFeature);
  const attrPoolTotal = Math.max(attrFromArray, catTotals.attr, flatAttr);

  const skillPoolSpent = Number(
    pool.skillPoolSpent ??
      pool.spentSkillPoints ??
      Object.values(alloc.skills || {}).reduce((sum, v) => sum + (Number(v) || 0), 0)
  );
  const traitPoolSpent = Number(
    pool.traitPoolSpent ??
      (Array.isArray(alloc.traits) ? alloc.traits.length : 0)
  );
  const featurePoolSpent = Number(
    pool.featurePoolSpent ??
      (Array.isArray(alloc.features) ? alloc.features.length : 0)
  );
  const attrPoolSpent = Number(
    pool.attrPoolSpent ??
      Object.values(alloc.attributes || {}).reduce((sum, v) => sum + (Number(v) || 0), 0)
  );

  const skillRemaining =
    typeof pool.skillRemaining === 'number'
      ? Math.max(0, pool.skillRemaining)
      : typeof pool.remainingSkillPoints === 'number'
      ? Math.max(0, pool.remainingSkillPoints)
      : Math.max(0, skillPoolTotal - skillPoolSpent);

  const traitRemaining =
    typeof pool.traitRemaining === 'number'
      ? Math.max(0, pool.traitRemaining)
      : Math.max(0, traitPoolTotal - traitPoolSpent);

  const featureRemaining =
    typeof pool.featureRemaining === 'number'
      ? Math.max(0, pool.featureRemaining)
      : Math.max(0, featurePoolTotal - featurePoolSpent);

  const attrRemaining =
    typeof pool.attrRemaining === 'number'
      ? Math.max(0, pool.attrRemaining)
      : Math.max(0, attrPoolTotal - attrPoolSpent);

  return {
    skillRemaining,
    traitRemaining,
    featureRemaining,
    attrRemaining,
    totalRemaining: skillRemaining + traitRemaining + featureRemaining + attrRemaining
  };
}

export const UnspentPoolBanner = ({ className = '' }) => {
  const { characterData } = useFolioIdentity();
  const { economyBreakdown } = useFolioStats();
  const dbm = useDBMCatalog();
  const dbData = dbm?.dbData || {};
  const [dismissedKey, setDismissedKey] = useState(null);

  const unspentPillars = useMemo(() => {
    const pools = economyBreakdown?.identityPools || {};
    const list = [];

    for (const meta of PILLAR_META) {
      const selectedName = characterData?.[meta.nameKey];
      const pool = pools[meta.key] || {};
      const hasExplicitPools =
        (Array.isArray(pool.pools) && pool.pools.length > 0) ||
        Boolean(pool.totalSkillPoints || pool.skillPoolTotal || pool.skillPoints || pool.traitPoolTotal || pool.featurePoolTotal || pool.attrPoolTotal);
      if (!selectedName && !hasExplicitPools) {
        continue;
      }
      const catalogItem = selectedName ? findCanonicalCatalogItem(meta.colKey, selectedName, dbData) : null;
      const alloc = characterData?.[meta.allocKey] || {};
      const rem = computeRemainingForPool(pool, alloc, catalogItem, meta.key);
      if (rem.totalRemaining > 0) {
        const parts = [];
        if (rem.attrRemaining > 0) parts.push(`${rem.attrRemaining} Attr`);
        if (rem.skillRemaining > 0) parts.push(`${rem.skillRemaining} SP`);
        if (rem.traitRemaining > 0) parts.push(`${rem.traitRemaining} Trait${rem.traitRemaining === 1 ? '' : 's'}`);
        if (rem.featureRemaining > 0) parts.push(`${rem.featureRemaining} Feature${rem.featureRemaining === 1 ? '' : 's'}`);
        list.push({
          key: meta.key,
          label: meta.label,
          summary: parts.join(' + '),
          total: rem.totalRemaining
        });
      }
    }
    return list;
  }, [characterData, economyBreakdown, dbData]);

  const totalRemaining = unspentPillars.reduce((sum, p) => sum + p.total, 0);
  const personaId = characterData?.['character-doc-id'] || characterData?.id || 'active';
  const currentDismissKey = `${personaId}:${unspentPillars.map((p) => `${p.key}=${p.total}`).join(',')}`;

  if (totalRemaining === 0 || dismissedKey === currentDismissKey) {
    return null;
  }

  const handleNavigate = (pillarKey) => {
    window.dispatchEvent(
      new CustomEvent('navigate-folio-tab', {
        detail: { tab: 'identity', pillar: pillarKey }
      })
    );
  };

  return (
    <div
      data-testid="unspent-pool-banner"
      className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border border-amber-500/40 bg-amber-950/30 text-amber-100 text-xs ${className}`}
    >
      <div className="flex flex-wrap items-center gap-2 min-w-0">
        <AlertCircle size={14} className="text-amber-400 shrink-0" />
        <span className="font-semibold text-amber-200">Unallocated Identity Pools:</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {unspentPillars.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => handleNavigate(p.key)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-100 font-mono text-[11px] transition-colors cursor-pointer"
              title={`Allocate ${p.summary} in Identity (${p.label})`}
            >
              <span>{p.label}: {p.summary}</span>
              <ArrowRight size={11} className="text-amber-300" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleNavigate(unspentPillars[0].key)}
          className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-amber-100 font-bold text-[10px] uppercase tracking-wider cursor-pointer"
        >
          Allocate in Identity -&gt;
        </button>
        <button
          type="button"
          onClick={() => setDismissedKey(currentDismissKey)}
          className="p-0.5 text-amber-300/70 hover:text-amber-100 cursor-pointer"
          aria-label="Dismiss unspent pool banner"
          title="Dismiss"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
};

export default UnspentPoolBanner;
