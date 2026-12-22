/**
 * @file identityStatusHelpers.js
 * @description Pure helper utilities extracted from IdentityTab for normalizing trait names,
 * formatting identity pillar lists, and checking trained skills / acquired features / hindrances.
 */

export const normalizeTraitName = (trait) => {
  if (!trait) return '';
  const raw = typeof trait === 'object' ? (trait.name || trait.title || trait.id || '') : String(trait);
  const cleaned = raw.replace(/^(trait|feature)-/i, '').replace(/[-_]/g, ' ').trim();
  return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
};

export const extractNameList = (raw) => {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list
    .map((item) => {
      if (typeof item === 'object' && item !== null) {
        return item.name || item.title || item.skill || item.id || '';
      }
      return String(item);
    })
    .filter(Boolean);
};

export const formatList = (items) => {
  if (!items) return '—';
  if (Array.isArray(items)) {
    if (items.length === 0) return '—';
    return items.map((i) => (typeof i === 'object' ? (i.name || i.title || i.id || '') : String(i))).join(', ');
  }
  return String(items);
};

export const formatTraitsList = (items) => {
  if (!items) return '—';
  const list = Array.isArray(items) ? items : [items];
  if (list.length === 0) return '—';
  return list.map(normalizeTraitName).join(', ');
};

// Check if a skill name is trained on characterData and return rank
export const getSkillTrainingStatus = (skillName, characterData) => {
  if (!skillName || !characterData) return { isTrained: false, rank: 0 };
  const cleanTarget = skillName.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (Array.isArray(characterData.skills)) {
    const match = characterData.skills.find((s) => {
      const n = (typeof s === 'object' ? (s.name || s.id) : String(s)).toLowerCase().replace(/[^a-z0-9]/g, '');
      return n === cleanTarget;
    });
    if (match) {
      const r = typeof match === 'object' ? (match.rank || match.value || 1) : 1;
      return { isTrained: true, rank: r };
    }
  } else if (characterData.skills && typeof characterData.skills === 'object') {
    for (const [k, v] of Object.entries(characterData.skills)) {
      if (k.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanTarget) {
        const r = typeof v === 'object' ? (v.rank || v.value || 1) : Number(v) || 1;
        return { isTrained: true, rank: r };
      }
    }
  }

  for (const key of Object.keys(characterData)) {
    if (key.startsWith('skill-') && key.endsWith('-rank')) {
      const rawId = key.replace('skill-', '').replace('-rank', '');
      const cleanId = rawId.replace(/[^a-z0-9]/g, '');
      const storedName = characterData[`skill-${rawId}-name`];
      if (storedName && storedName.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanTarget) {
        const r = parseInt(characterData[key], 10);
        if (!isNaN(r) && r > 0) return { isTrained: true, rank: r };
      }
      if (cleanId === cleanTarget || cleanId.includes(cleanTarget) || cleanTarget.includes(cleanId)) {
        const r = parseInt(characterData[key], 10);
        if (!isNaN(r) && r > 0) return { isTrained: true, rank: r };
      }
    }
  }

  return { isTrained: false, rank: 0 };
};

// Check if a trait or feature is acquired on characterData
export const getFeatureAcquiredStatus = (featRef, characterData) => {
  if (!featRef || !characterData) return false;
  const targetNorm = normalizeTraitName(featRef).toLowerCase();
  const targetRaw = (typeof featRef === 'object' ? (featRef.name || featRef.id || '') : String(featRef)).toLowerCase();

  const items = [
    ...(Array.isArray(characterData.features) ? characterData.features : []),
    ...(Array.isArray(characterData.traits) ? characterData.traits : [])
  ];
  return items.some((f) => {
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const norm = normalizeTraitName(fName).toLowerCase();
    const raw = fName.toLowerCase();
    return norm === targetNorm || raw === targetRaw || (targetNorm.length > 3 && (norm.includes(targetNorm) || targetNorm.includes(norm)));
  });
};

// Check if a disadvantage is active on characterData
export const getDisadvantageActiveStatus = (disRef, characterData) => {
  if (!disRef || !characterData) return false;
  const targetNorm = normalizeTraitName(disRef).toLowerCase();
  const targetRaw = (typeof disRef === 'object' ? (disRef.name || disRef.id || '') : String(disRef)).toLowerCase();

  const disList = Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [];
  return disList.some((d) => {
    const dName = typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d);
    const norm = normalizeTraitName(dName).toLowerCase();
    const raw = dName.toLowerCase();
    return norm === targetNorm || raw === targetRaw || (targetNorm.length > 3 && (norm.includes(targetNorm) || targetNorm.includes(norm)));
  });
};
