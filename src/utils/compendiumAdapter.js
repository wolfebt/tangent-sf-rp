/**
 * @file compendiumAdapter.js
 * @description Dual-key backward-compatible adapter for SSOT v6.309 Codex records & Folio items.
 * Ensures legacy readers (costs.bp, craft_dc, stats.ap, stats.max_dex, uwp) and canonical v6 keys
 * (cp, craft_cr, stats.penetration, stats.max_agi, stats.shield_mp, twp) coexist seamlessly.
 */

import { SSOT_VERSION } from '../constants/tangentCanonicalAxioms.ts';

function cloneRecord(record) {
  if (typeof structuredClone === 'function') {
    return structuredClone(record);
  }
  return JSON.parse(JSON.stringify(record));
}

/**
 * Attaches dual-key backward-compatible aliases and SSOT v6.309 provenance metadata non-destructively.
 */
export function attachDualKeyAliases(record, datasetKey = '') {
  if (!record || typeof record !== 'object') return record;

  const out = cloneRecord(record);
  const key = String(datasetKey || out.dataset_key || out.category || '').toLowerCase();

  // 1. Creation Points (CP) <-> Legacy Build Points (BP) read alias
  const resolvedCp =
    typeof out.cp === 'number'
      ? out.cp
      : typeof out.costs?.cp === 'number'
        ? out.costs.cp
        : typeof out.costs?.bp === 'number'
          ? out.costs.bp
          : typeof out.bp === 'number'
            ? out.bp
            : null;

  if (resolvedCp !== null) {
    out.cp = resolvedCp;
    out.costs = { ...(out.costs || {}), cp: resolvedCp, bp: resolvedCp };
  }

  // 2. Challenge Rating (CR) <-> Legacy Craft/Design/Purchase DC read alias
  const resolvedCraftCr =
    typeof out.craft_cr === 'number'
      ? out.craft_cr
      : typeof out.craft_dc === 'number'
        ? out.craft_dc
        : typeof out.design_dc === 'number'
          ? out.design_dc
          : null;

  if (resolvedCraftCr !== null) {
    out.craft_cr = resolvedCraftCr;
    out.craft_dc = resolvedCraftCr;
    out.design_dc = resolvedCraftCr;
  }

  const resolvedPurchaseCr =
    typeof out.purchase_cr === 'number'
      ? out.purchase_cr
      : typeof out.purchase_dc === 'number'
        ? out.purchase_dc
        : typeof out.cr === 'number'
          ? out.cr
          : null;

  if (resolvedPurchaseCr !== null) {
    out.cr = typeof out.cr === 'number' ? out.cr : resolvedPurchaseCr;
    out.purchase_cr = resolvedPurchaseCr;
    out.purchase_dc = resolvedPurchaseCr;
  }

  // 3. Weapon Penetration <-> Legacy weapon 'ap' read alias
  if (out.stats && typeof out.stats === 'object') {
    const resolvedPenetration =
      typeof out.stats.penetration === 'number'
        ? out.stats.penetration
        : typeof out.stats.ap === 'number'
          ? out.stats.ap
          : null;

    if (resolvedPenetration !== null && (key === '' || key === 'weaponry' || key === 'mecha' || key === 'augmentations')) {
      out.stats.penetration = resolvedPenetration;
      out.stats.ap = resolvedPenetration;
    }

    // 4. Armor Max AGI & Shield MP <-> Legacy 'max_dex' read alias
    const resolvedMaxAgi =
      typeof out.stats.max_agi === 'number'
        ? out.stats.max_agi
        : typeof out.stats.max_dex === 'number'
          ? out.stats.max_dex
          : null;

    if (resolvedMaxAgi !== null) {
      out.stats.max_agi = resolvedMaxAgi;
      out.stats.max_dex = resolvedMaxAgi;
    }

    if (typeof out.stats.field_dr === 'number' && typeof out.stats.shield_mp !== 'number') {
      const scaleMultiplier = Number(out.stats.scale_multiplier || out.scale_multiplier || 1) || 1;
      out.stats.shield_mp = 5 * out.stats.field_dr * scaleMultiplier;
    }
  }

  // Top-level penetration / max_agi mirrors if stored outside stats
  if (typeof out.penetration === 'number' && typeof out.ap !== 'number') {
    out.ap = out.penetration;
  } else if (typeof out.ap === 'number' && typeof out.penetration !== 'number') {
    out.penetration = out.ap;
  }

  if (typeof out.max_agi === 'number' && typeof out.max_dex !== 'number') {
    out.max_dex = out.max_agi;
  } else if (typeof out.max_dex === 'number' && typeof out.max_agi !== 'number') {
    out.max_agi = out.max_dex;
  }

  // 5. 9-Digit TWP <-> Legacy UWP display fallback
  const resolvedTwp = out.twp || out.uwp;
  if (resolvedTwp && (key === '' || key === 'world' || key === 'planetary_design' || Boolean(out.twp || out.uwp))) {
    out.twp = resolvedTwp;
    out.uwp = resolvedTwp;
  }

  // 6. Provenance & Homebrew Protection Metadata
  out._compendium = {
    ...(out._compendium || {}),
    source: out._compendium?.source || 'official_compendium',
    ssot_version: SSOT_VERSION,
    version: `v${SSOT_VERSION}`,
    errata_ledger_item: 464,
    dataset_key: key || out._compendium?.dataset_key || '',
    queue_id: out.queue_id ?? out._compendium?.queue_id ?? null,
    gdoc_id: out.source_gdoc_id ?? out._compendium?.gdoc_id ?? null,
    gdoc_url: out.source_gdoc_id
      ? `https://docs.google.com/document/d/${out.source_gdoc_id}/edit`
      : out._compendium?.gdoc_url ?? null,
    adapted_at: new Date().toISOString(),
  };

  return out;
}
