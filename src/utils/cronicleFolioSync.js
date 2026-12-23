import { buildVttUnitFromPersona } from './cortexAdeAssetBridge';

const normalizePersonaId = (raw) => {
  if (!raw) return '';
  return String(raw).trim().replace(/^folio_/, '');
};

/**
 * Resolves the live Folio roster persona linked to a Cronicle persona entry.
 */
export function findLinkedFolioPersona(croniclePersona, personaRoster = []) {
  if (!croniclePersona || !Array.isArray(personaRoster) || personaRoster.length === 0) {
    return null;
  }
  const sourceId = normalizePersonaId(
    croniclePersona.sourcePersonaId ||
      croniclePersona.folioPersonaId ||
      croniclePersona.personaData?.['character-doc-id'] ||
      croniclePersona.personaData?.id
  );
  if (!sourceId) return null;

  return (
    personaRoster.find((p) => {
      if (!p) return false;
      const pDocId = normalizePersonaId(p['character-doc-id']);
      const pId = normalizePersonaId(p.id);
      const pNestedId = normalizePersonaId(p.personaData?.['character-doc-id'] || p.personaData?.id);
      return pDocId === sourceId || pId === sourceId || pNestedId === sourceId;
    }) || null
  );
}

function buildStatsSnapshotFromFolio(folioPersona) {
  const vttUnit = buildVttUnitFromPersona(folioPersona, { uniqueInstance: false });
  return {
    vttUnit,
    name: folioPersona['char-name'] || folioPersona.name || vttUnit.name || 'Operative',
    role: folioPersona['char-occu'] || folioPersona.mcmRole || folioPersona['char-role'] || 'Operator',
    base_physical_stats: {
      str: vttUnit.attributes?.str ?? 2,
      dex: vttUnit.attributes?.agi ?? 2,
      int: vttUnit.attributes?.int ?? 2,
      hp: vttUnit.hp_max ?? 30,
      maxHp: vttUnit.hp_max ?? 30,
      vitality: vttUnit.vit_max ?? 30,
      defenseDC: vttUnit.defense_dc ?? 12,
      attackBonus: vttUnit.attack_bonus ?? 3
    }
  };
}

/**
 * Compares mechanical fields and timestamps between a Cronicle persona and its linked live Folio persona.
 */
export function detectCronicleFolioDrift(croniclePersona, folioPersona) {
  if (!croniclePersona || !folioPersona) {
    return { hasDrift: false, changedFields: [] };
  }
  const changedFields = [];
  const snap = buildStatsSnapshotFromFolio(folioPersona);
  const currentStats = croniclePersona.base_physical_stats || {};

  if (croniclePersona.name !== snap.name) changedFields.push('name');
  if ((croniclePersona.role || 'Operator') !== snap.role) changedFields.push('role');
  if (Number(currentStats.maxHp ?? currentStats.hp) !== Number(snap.base_physical_stats.maxHp)) {
    changedFields.push('maxHp');
  }
  if (Number(currentStats.vitality ?? 30) !== Number(snap.base_physical_stats.vitality)) {
    changedFields.push('vitality');
  }
  if (Number(currentStats.defenseDC ?? 12) !== Number(snap.base_physical_stats.defenseDC)) {
    changedFields.push('defenseDC');
  }
  if (Number(currentStats.attackBonus ?? 3) !== Number(snap.base_physical_stats.attackBonus)) {
    changedFields.push('attackBonus');
  }
  if (
    Number(currentStats.str ?? 2) !== Number(snap.base_physical_stats.str) ||
    Number(currentStats.dex ?? 2) !== Number(snap.base_physical_stats.dex) ||
    Number(currentStats.int ?? 2) !== Number(snap.base_physical_stats.int)
  ) {
    changedFields.push('attributes');
  }

  const folioUpdated = folioPersona.updatedAt ? Date.parse(folioPersona.updatedAt) : NaN;
  const lastSync = croniclePersona.lastFolioSyncAt ? Date.parse(croniclePersona.lastFolioSyncAt) : NaN;
  if (!Number.isNaN(folioUpdated) && (Number.isNaN(lastSync) || folioUpdated > lastSync)) {
    if (!changedFields.includes('updatedAt')) {
      changedFields.push('updatedAt');
    }
  }

  return {
    hasDrift: changedFields.length > 0,
    changedFields
  };
}

/**
 * Merges live Folio mechanical stats into a Cronicle persona while strictly preserving
 * Chronicle narrative state (relationships, status, physical/psychological traits, added inventory).
 */
export function mergeFolioIntoCroniclePersona(croniclePersona, folioPersona, nowIso = new Date().toISOString()) {
  if (!croniclePersona || !folioPersona) return croniclePersona;
  const snap = buildStatsSnapshotFromFolio(folioPersona);
  const existingInv = Array.isArray(croniclePersona.active_inventory) ? croniclePersona.active_inventory : [];
  const folioInv = [
    ...(snap.vttUnit.weapons || []).map((w) => (typeof w === 'object' ? (w.name || w.title) : w)),
    ...(snap.vttUnit.gear || []).map((g) => (typeof g === 'object' ? (g.name || g.title) : g))
  ].filter(Boolean);

  const seenInv = new Set();
  const mergedInv = [];
  for (const item of [...existingInv, ...folioInv]) {
    const key = String(item).trim().toLowerCase();
    if (key && !seenInv.has(key)) {
      seenInv.add(key);
      mergedInv.push(item);
    }
  }

  return {
    ...croniclePersona,
    name: snap.name,
    role: snap.role,
    base_physical_stats: snap.base_physical_stats,
    active_inventory: mergedInv,
    personaData: { ...folioPersona },
    vttUnitData: snap.vttUnit,
    lastFolioSyncAt: folioPersona.updatedAt || nowIso,
    // Explicitly preserved narrative state:
    current_status: croniclePersona.current_status || 'active',
    relationship_matrix: croniclePersona.relationship_matrix || {},
    acquired_physical_traits: Array.isArray(croniclePersona.acquired_physical_traits)
      ? croniclePersona.acquired_physical_traits
      : [],
    dynamic_psychological_traits: Array.isArray(croniclePersona.dynamic_psychological_traits)
      ? croniclePersona.dynamic_psychological_traits
      : []
  };
}

/**
 * Builds a safe, targeted patch to push Chronicle narrative state back to a Folio persona
 * without overwriting max attributes or core stats.
 */
export function buildFolioPatchFromCroniclePersona(croniclePersona, folioPersona, nowIso = new Date().toISOString()) {
  if (!croniclePersona) return null;
  const status = croniclePersona.current_status || 'active';
  const patch = {
    cronicle_status: status,
    cronicle_sync_updated_at: nowIso,
    cronicle_notes: {
      status,
      physical_traits: Array.isArray(croniclePersona.acquired_physical_traits)
        ? [...croniclePersona.acquired_physical_traits]
        : [],
      psychological_traits: Array.isArray(croniclePersona.dynamic_psychological_traits)
        ? [...croniclePersona.dynamic_psychological_traits]
        : []
    }
  };

  const maxHealth = Number(folioPersona?.health ?? croniclePersona.base_physical_stats?.maxHp ?? 30);
  const curHealth = Number(folioPersona?.current_health ?? maxHealth);
  if (status === 'deceased' || status === 'unconscious') {
    patch.current_health = 0;
  } else if (status === 'injured' && curHealth >= maxHealth && maxHealth > 1) {
    patch.current_health = Math.max(1, Math.floor(maxHealth / 2));
  }

  return patch;
}
