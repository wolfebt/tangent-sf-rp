/**
 * Strips internal developer/audit Discrepancy & Restoration Ledger from player/user view
 */
export const stripDiscrepancyLedger = (text) => {
  if (!text) return '';
  return text.split(/^#{2,3}\s+(?:\*{0,3}(?:Part\s+(?:III|[0-9]+)|Stage\s+[0-9]+)\s*[—:-]\s*\*{0,3})?(?:Discrepancy|Errata)\s*&?\s*(?:Restoration|Errata|Matrix|Entries)?\s*(?:Ledger|Matrix|Entries)?/im)[0].trimEnd();
};

const MECHANICAL_AUTHORITY_HEADING_RE =
  /^#{1,3}\s+\*{0,3}(?:(?:I{1,3}|[0-9]+)\.\s+)?(?:(?:Overview\s*(?:&|and)\s*Mechanical\s+Authority\s+Block)|(?:Core\s+System\s+Axioms\s*(?:&|and)\s*Mechanical\s+Authority\s+Block(?:\s*\([^)]*\))?)|(?:Mechanical\s+Authority\s*(?:&|and)\s*Canonical\s+Rules\s+Block)|(?:Canonical\s+Mechanical\s+Authority\b[^\n]*))\*{0,3}\s*:?\s*$/i;

const AUTHORITY_HEADER_META_BULLET_RE =
  /^\s*\*\s+\*{2,3}(?:Queue ID|Compendium Path|Primary Authorities Integrated|Focus Statement|Document Classification|Subtitle|Compendium Volume|Pinned Cross-References|Compendium Classification|Compendium Root|Master Queue|Volume I|Upstream Archival|Primary Consolidated|Governing Cross-References|Module Scope)/i;

const AUTHORITY_CANON_SUB_BULLET_RE =
  /^\s*\*\s+\*{2,3}Canonical Mechanical Authority\b/i;

const AUTHORITY_BOILERPLATE_LEADIN_RE =
  /^(?:Every\s+(?:term|rule|calculation|document|BASTION\s+adjudication|native\s+Google\s+Document|species\s+profile)\b|\*{2,3}PINNED\s+MEMORY\s+REFERENCE:\*{2,3})/i;

const AUTHORITY_BOLD_LAW_LINE_RE =
  /^\s*\*{2,3}(?:Core\s+Resolution|Character\s+Point|Symmetrical\s+60-S[PR]|Universal\s+Straight|Dual-Track\s+Integrity|Personal\s+Hindrance|Advantage\s*&|Critical\s+Hit|Fumble|Vitality,|Economic\s+Unified|Feature\s+Pricing|Saving\s+Throws|Resonance\s+Essence|6-Layer|Mecha\s+Scale|Pre-Calculated|10:1\s+UDU|Persona\s+Scale|Base\s+5-CR|Pristine\s+Materials|Down-Tier|Strict\s+10:1|7-Action|Operator\s+Creation|Post-Creation|Core\s+2d10)/i;

/**
 * Returns true when the article is the canonical 1.00 INTRODUCTION hub,
 * which is the sole compendium article permitted to display the Overview & Mechanical Authority Block.
 */
export const isIntroductionArticle = (article) => {
  if (!article) return false;
  const id = String(article.id || '').trim().toLowerCase();
  const fileName = String(article.fileName || '').trim().toLowerCase();
  const name = String(article.name || '').trim();
  return (
    id === 'doc-operator-1-00-introduction' ||
    fileName === '1.00 introduction.md' ||
    /^1\.00\s+introduction$/i.test(name)
  );
};

/**
 * Strips repeated Overview & Mechanical Authority blocks from all compendium articles
 * except 1.00 INTRODUCTION, while preserving unique chapter metadata, nested subheadings,
 * and chapter-specific narrative prose.
 */
export const stripMechanicalAuthorityBlock = (text, article = null) => {
  if (!text) return '';
  if (isIntroductionArticle(article)) {
    return text;
  }

  const lines = text.split(/\r?\n/);
  const out = [];
  let i = 0;
  let matchedAny = false;

  while (i < lines.length) {
    if (!MECHANICAL_AUTHORITY_HEADING_RE.test(lines[i])) {
      out.push(lines[i]);
      i++;
      continue;
    }

    matchedAny = true;
    let end = i + 1;
    while (end < lines.length && !/^#{1,6}\s+/.test(lines[end])) {
      end++;
    }

    const preserved = [];
    let j = i + 1;
    let inMetaBullet = false;

    while (j < end) {
      const line = lines[j];
      const trimmed = line.trim();

      if (!trimmed) {
        if (preserved.length > 0 && preserved[preserved.length - 1] !== '') {
          preserved.push('');
        }
        j++;
        continue;
      }

      if (AUTHORITY_HEADER_META_BULLET_RE.test(line)) {
        inMetaBullet = true;
        preserved.push(line);
        j++;
        continue;
      }

      if (inMetaBullet && /^\s{2,}\*\s+/.test(line)) {
        preserved.push(line);
        j++;
        continue;
      }

      if (AUTHORITY_CANON_SUB_BULLET_RE.test(line) || /^\s*[*+-]\s+/.test(line)) {
        inMetaBullet = false;
        j++;
        continue;
      }

      inMetaBullet = false;
      if (AUTHORITY_BOILERPLATE_LEADIN_RE.test(trimmed) || AUTHORITY_BOLD_LAW_LINE_RE.test(trimmed)) {
        j++;
        continue;
      }

      preserved.push(line);
      j++;
    }

    while (preserved.length > 0 && preserved[preserved.length - 1] === '') {
      preserved.pop();
    }

    if (preserved.length > 0) {
      out.push(...preserved);
      out.push('');
    }
    i = end;
  }

  if (!matchedAny) return text;
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
};

/**
 * Formats a compendium article body for player/user view and search indexing by stripping
 * internal discrepancy ledgers and non-introduction Mechanical Authority blocks.
 */
export const formatCompendiumArticleBody = (text, article = null) =>
  stripMechanicalAuthorityBlock(stripDiscrepancyLedger(text), article);

const preProcessWikiText = (text, article = null) => {
  if (!text) return '';
  const userViewText = formatCompendiumArticleBody(text, article);
  return userViewText
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, label, target) => `[${label.trim()}](wiki:${target.trim()})`)
    .replace(/\[\[([^\]]+)\]\]/g, (_, target) => `[${target.trim()}](wiki:${target.trim()})`);
};

const LEGACY_DRIVE_TITLE_ALIASES = Object.freeze({
  '1.05 origin guidelines': 'doc-operator-1-05-origins',
  '1.05 origins': 'doc-operator-1-05-origins',
  '1.06 occupation guidelines': 'doc-operator-1-06-occupations',
  '1.06 occupations': 'doc-operator-1-06-occupations',
  '06. tangent - economic unified theory (eut)': 'doc-operator-2-00-economatrix',
  'tangent - economic unified theory (eut)': 'doc-operator-2-00-economatrix',
  '00.08 2d10 resolution system': 'doc-operator-1-00-2d10-analysis',
  '2d10 resolution system': 'doc-operator-1-00-2d10-analysis',
});

function normalizeDriveLinkLabel(raw = '') {
  return String(raw || '')
    .replace(/\\([_*`[\]()#+\-.!])/g, '$1')
    .replace(/\u00a0/g, ' ')
    .replace(/\.md$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTitleNumberingAndArticlePrefix(raw = '') {
  return normalizeDriveLinkLabel(raw)
    .replace(/^codex\s+/i, '')
    .replace(/^(?:\d+(?:\.\d+)*\.?\s*[-—:.]?\s*)+/, '')
    .replace(/\s*\((?:codex|source of truth|special species faction)\)\s*$/i, '')
    .replace(/^the\s+/i, '')
    .trim()
    .toLowerCase();
}

export function resolveCompendiumHref({ href, linkText = '', articles = [], articleByDriveIdMap = null }) {
  if (!href || typeof href !== 'string') return null;
  const trimmed = href.trim();

  // 1. Resolve internal Google Docs/Drive Compendium cross-references in-app
  const gdocMatch = trimmed.match(/^https?:\/\/(?:docs|drive)\.google\.com\/(?:document|file)\/d\/([a-zA-Z0-9_-]+)/i);
  if (gdocMatch) {
    const driveId = gdocMatch[1];
    if (articleByDriveIdMap && typeof articleByDriveIdMap.get === 'function') {
      const byMap = articleByDriveIdMap.get(driveId);
      if (byMap) return byMap;
    }
    const byDriveScan = (articles || []).find(item => item.driveDocId === driveId);
    if (byDriveScan) return byDriveScan;

    // Safe exact normalized link-text fallback for the small tail of legacy Drive IDs
    const cleanLabel = normalizeDriveLinkLabel(linkText);
    if (cleanLabel) {
      const cleanLower = cleanLabel.replace(/^codex\s+/i, '').replace(/\s*\(codex\)\s*$/i, '').trim().toLowerCase();
      const aliasTargetId = LEGACY_DRIVE_TITLE_ALIASES[cleanLabel.toLowerCase()] || LEGACY_DRIVE_TITLE_ALIASES[cleanLower];
      if (aliasTargetId) {
        const aliasHit = (articles || []).find(item => item.id === aliasTargetId);
        if (aliasHit) return aliasHit;
      }

      const exactNameHit = (articles || []).find(item => {
        const n = normalizeDriveLinkLabel(item.name || '').toLowerCase();
        const fn = normalizeDriveLinkLabel(item.fileName || '').toLowerCase();
        return n === cleanLower || fn === cleanLower;
      });
      if (exactNameHit) return exactNameHit;

      const strippedQuery = stripTitleNumberingAndArticlePrefix(cleanLabel);
      if (strippedQuery.length >= 5) {
        const exactStrippedHit = (articles || []).find(item => {
          const strippedName = stripTitleNumberingAndArticlePrefix(item.name || '');
          const strippedFile = stripTitleNumberingAndArticlePrefix(item.fileName || '');
          return strippedName === strippedQuery || strippedFile === strippedQuery;
        });
        if (exactStrippedHit) return exactStrippedHit;
      }
    }
    return null;
  }

  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return null;

  if (trimmed.startsWith('wiki:')) {
    const rawTarget = trimmed.replace('wiki:', '').trim();
    const targetName = rawTarget.toLowerCase().replace(/\.md$/i, '');
    const exact = (articles || []).find(item => {
      const n = (item.name || '').toLowerCase();
      const id = (item.id || '').toLowerCase();
      const fn = (item.fileName || '').toLowerCase().replace(/\.md$/i, '');
      const stripped = n.replace(/^[\d.a-z_-]+\s*[—\-:]\s*/i, '').trim();
      return n === targetName || id === targetName || fn === targetName || stripped === targetName;
    });
    if (exact) return exact;

    if (targetName.length >= 3) {
      return (articles || []).find(item => {
        const n = (item.name || '').toLowerCase();
        const fn = (item.fileName || '').toLowerCase().replace(/\.md$/i, '');
        return n.includes(targetName) || fn.includes(targetName);
      }) || null;
    }
    return null;
  }

  let withoutHash = trimmed.split('#')[0].split('?')[0];
  try {
    withoutHash = decodeURIComponent(withoutHash);
  } catch {}
  withoutHash = withoutHash.replace(/\\/g, '/');
  if (!withoutHash.toLowerCase().endsWith('.md')) return null;

  const baseFileName = withoutHash.split('/').pop().toLowerCase();
  const cleanRel = withoutHash.replace(/^(\.\/|\.\.\/)+/, '').toLowerCase();
  const slugCandidate = baseFileName.replace(/\.md$/i, '').replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');

  return (articles || []).find(item => {
    if (item.fileName && item.fileName.toLowerCase() === baseFileName) return true;
    if (item.relPath && item.relPath.toLowerCase().endsWith(cleanRel)) return true;
    if (item.id && (item.id.toLowerCase().endsWith(`-${slugCandidate}`) || item.id.toLowerCase() === slugCandidate)) return true;
    return false;
  }) || null;
}

const OP_PARENT = '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)';
const ARCH_PARENT = '5.00 ARCHITECT & MODULAR MATRICES (SOURCE OF TRUTH)';
const GAZ_PARENT = 'GAZETTEER (ATLAS & BESTIARY)';
const GEAR_PARENT = 'GEAR CATALOG (PREMADE ASSETS)';

const COMPENDIUM_TABS = ['operator', 'architect', 'gazetteer', 'gear'];

const SECTION_THEMES = {
  operator: {
    key: 'operator',
    railLabel: 'OPER',
    drawerTitle: 'OPERATOR',
    fullLabel: 'Operator',
    ariaLabel: 'Operator Rules',
    icon: '📘',
    titleColorClass: 'text-slate-200 font-extrabold [text-shadow:0_0_8px_rgba(226,232,240,0.45)]',
    railLabelActiveClass: 'text-slate-200 font-extrabold [text-shadow:0_0_8px_rgba(226,232,240,0.5)]',
    railLabelIdleClass: 'text-slate-300/80 font-bold group-hover:text-slate-100',
    railActiveClass: 'bg-slate-800/85 border-slate-300/80 text-slate-100 shadow-[0_0_14px_rgba(203,213,225,0.25)]',
    railBarClass: 'bg-slate-300 shadow-[0_0_8px_rgba(226,232,240,0.8)]',
    railIconActiveClass: 'bg-slate-400/20 border-slate-300 text-slate-100 shadow-[0_0_12px_rgba(203,213,225,0.35)]',
    railIconIdleClass: 'bg-slate-500/10 border-slate-400/30 text-slate-300 group-hover:bg-slate-500/20 group-hover:border-slate-300',
    badgeClass: 'bg-slate-800/90 text-slate-200 border-slate-400/50',
    selectedItemClass: 'bg-slate-800/90 border-slate-300/75 text-slate-100 shadow-[0_0_12px_rgba(203,213,225,0.22)] font-bold',
    treeBorderClass: 'border-slate-400/35',
    pillThemeClass: 'bg-slate-800/85 text-slate-200 border-slate-400/45 shadow-[0_0_6px_rgba(203,213,225,0.18)]',
    switchBtnClass: 'bg-slate-800/85 border border-slate-400/60 text-slate-200 hover:bg-slate-700/80',
    footerClass: 'text-slate-200 font-extrabold',
    crumbClass: 'text-slate-200 hover:text-white font-bold',
    subsectionCardClass: 'bg-slate-900/50 border-slate-500/40',
    subsectionHeaderClass: 'bg-slate-900/90 hover:bg-slate-800/90 border-slate-700/80',
    subsectionTitleClass: 'text-slate-200 font-extrabold'
  },
  architect: {
    key: 'architect',
    railLabel: 'ARCH',
    drawerTitle: 'ARCHITECT',
    fullLabel: 'Architect',
    ariaLabel: 'Architect Matrices',
    icon: '🏛️',
    titleColorClass: 'text-amber-300 font-extrabold [text-shadow:0_0_8px_rgba(251,191,36,0.65)]',
    railLabelActiveClass: 'text-amber-300 font-extrabold [text-shadow:0_0_8px_rgba(251,191,36,0.7)]',
    railLabelIdleClass: 'text-amber-400/80 font-bold group-hover:text-amber-200',
    railActiveClass: 'bg-amber-950/75 border-amber-400/85 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.28)]',
    railBarClass: 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]',
    railIconActiveClass: 'bg-amber-500/25 border-amber-400 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.4)]',
    railIconIdleClass: 'bg-amber-500/10 border-amber-500/30 text-amber-400 group-hover:bg-amber-500/20 group-hover:border-amber-400',
    badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/50',
    selectedItemClass: 'bg-amber-950/85 border-amber-500/80 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.3)] font-bold',
    treeBorderClass: 'border-amber-500/30',
    pillThemeClass: 'bg-amber-950/80 text-amber-300 border-amber-500/40 shadow-[0_0_6px_rgba(245,158,11,0.18)]',
    switchBtnClass: 'bg-amber-950/80 border border-amber-500/60 text-amber-300 hover:bg-amber-900/80',
    footerClass: 'text-amber-300 font-extrabold',
    crumbClass: 'text-amber-300 hover:text-amber-200 font-bold',
    subsectionCardClass: 'bg-amber-950/20 border-amber-500/35',
    subsectionHeaderClass: 'bg-amber-950/60 hover:bg-amber-900/50 border-amber-500/35',
    subsectionTitleClass: 'text-amber-300 font-extrabold'
  },
  gazetteer: {
    key: 'gazetteer',
    railLabel: 'GAZ',
    drawerTitle: 'GAZETTEER',
    fullLabel: 'Gazetteer',
    ariaLabel: 'Gazetteer (Atlas & Bestiary)',
    icon: '🗺️',
    titleColorClass: 'text-blue-400 font-extrabold [text-shadow:0_0_8px_rgba(59,130,246,0.65)]',
    railLabelActiveClass: 'text-blue-400 font-extrabold [text-shadow:0_0_8px_rgba(59,130,246,0.7)]',
    railLabelIdleClass: 'text-blue-400/80 font-bold group-hover:text-blue-200',
    railActiveClass: 'bg-blue-950/75 border-blue-400/85 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.3)]',
    railBarClass: 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.85)]',
    railIconActiveClass: 'bg-blue-500/25 border-blue-400 text-blue-200 shadow-[0_0_12px_rgba(59,130,246,0.4)]',
    railIconIdleClass: 'bg-blue-500/10 border-blue-500/30 text-blue-400 group-hover:bg-blue-500/20 group-hover:border-blue-400',
    badgeClass: 'bg-blue-950/80 text-blue-300 border-blue-500/50',
    selectedItemClass: 'bg-blue-950/85 border-blue-500/80 text-blue-200 shadow-[0_0_12px_rgba(59,130,246,0.3)] font-bold',
    treeBorderClass: 'border-blue-500/30',
    pillThemeClass: 'bg-blue-950/80 text-blue-300 border-blue-500/40 shadow-[0_0_6px_rgba(59,130,246,0.18)]',
    switchBtnClass: 'bg-blue-950/80 border border-blue-500/60 text-blue-300 hover:bg-blue-900/80',
    footerClass: 'text-blue-400 font-extrabold',
    crumbClass: 'text-blue-400 hover:text-blue-300 font-bold',
    subsectionCardClass: 'bg-blue-950/20 border-blue-500/35',
    subsectionHeaderClass: 'bg-blue-950/60 hover:bg-blue-900/50 border-blue-500/35',
    subsectionTitleClass: 'text-blue-400 font-extrabold'
  },
  gear: {
    key: 'gear',
    railLabel: 'GEAR',
    drawerTitle: 'GEAR',
    fullLabel: 'Gear',
    ariaLabel: 'Gear Catalogs',
    icon: '🎒',
    titleColorClass: 'text-emerald-400 font-extrabold [text-shadow:0_0_8px_rgba(16,185,129,0.65)]',
    railLabelActiveClass: 'text-emerald-400 font-extrabold [text-shadow:0_0_8px_rgba(16,185,129,0.7)]',
    railLabelIdleClass: 'text-emerald-400/80 font-bold group-hover:text-emerald-200',
    railActiveClass: 'bg-emerald-950/75 border-emerald-400/85 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.28)]',
    railBarClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]',
    railIconActiveClass: 'bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.4)]',
    railIconIdleClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:border-emerald-400',
    badgeClass: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50',
    selectedItemClass: 'bg-emerald-950/85 border-emerald-500/80 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.3)] font-bold',
    treeBorderClass: 'border-emerald-500/30',
    pillThemeClass: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-[0_0_6px_rgba(16,185,129,0.18)]',
    switchBtnClass: 'bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 hover:bg-emerald-900/80',
    footerClass: 'text-emerald-400 font-extrabold',
    crumbClass: 'text-emerald-400 hover:text-emerald-300 font-bold',
    subsectionCardClass: 'bg-emerald-950/20 border-emerald-500/35',
    subsectionHeaderClass: 'bg-emerald-950/60 hover:bg-emerald-900/50 border-emerald-500/35',
    subsectionTitleClass: 'text-emerald-400 font-extrabold'
  }
};

const GAZETTEER_SUBSECTIONS = [
  { key: 'Atlas', title: 'Atlas', subtitle: 'Star Systems, Worlds & Notable Locations', icon: '🌌' },
  { key: 'Bestiary', title: 'Bestiary', subtitle: 'Non-Player Species, Creatures & Entities', icon: '👾' }
];

const GEAR_SUBSECTIONS = [
  { key: 'Augmentations', title: 'Augmentations', subtitle: 'Cybernetic, Biotech & Meta-Tech', icon: '🧬' },
  { key: 'Equipment', title: 'Equipment', subtitle: 'Utility, Biotech, Computers & Medical', icon: '🧰' },
  { key: 'Weapons', title: 'Weapons', subtitle: 'Archaic, Ballistic, Energy & Mods', icon: '⚔️' },
  { key: 'Armor', title: 'Armor', subtitle: 'Personal Suits, Biotech/Meta & Shields', icon: '🛡️' },
  { key: 'Mecha & Vehicles', title: 'Mecha & Vehicles', subtitle: 'Ground, Air, Space, Sea & Walkers', icon: '🚀' },
  { key: 'Architecture', title: 'Architecture', subtitle: 'Fortifications, Facilities & Exemplars', icon: '🏗️' }
];

export function resolveArticleSection(item) {
  if (!item) return 'operator';
  const perspective = String(item.perspective || '').trim().toLowerCase();
  const parent = String(item.parent || '').trim();
  const category = String(item.category || '').trim().toLowerCase();
  const id = String(item.id || '').trim().toLowerCase();

  if (perspective === 'gazetteer' || parent === GAZ_PARENT || category === 'gazetteer_catalog') {
    return 'gazetteer';
  }
  if (perspective === 'gear' || parent === GEAR_PARENT || category === 'gear_catalog') {
    return 'gear';
  }
  if (perspective === 'architect' || parent === ARCH_PARENT || category === 'architect_matrix') {
    return 'architect';
  }
  if (perspective === 'operator' || parent === OP_PARENT || category === 'operator_rule') {
    return 'operator';
  }
  if (id.startsWith('doc-gazetteer-')) return 'gazetteer';
  if (id.startsWith('doc-gear-')) return 'gear';
  if (id.startsWith('doc-architect-')) return 'architect';
  return 'operator';
}

const getSectionIcon = (sectionName = '') => {
  const s = sectionName.toUpperCase();
  if (s.includes('SOURCE OF TRUTH') || s.includes('OPERATOR CORE')) return '📘';
  if (s.includes('ARCHITECT & MODULAR') || s.includes('ARCHITECT MATRICES')) return '🏛️';
  if (s.includes('SYSTEM') || s.includes('MANUAL')) return '⚙️';
  if (s.includes('CHARACTER CREATION')) return '👤';
  if (s.includes('SECONDARY FACTION') || s.includes('GENERIC') || s.includes('25 TEMPLATES')) return '🏛️';
  if (s.includes('PRIMARY FACTION') || s.includes('FACTION')) return '👑';
  if (s.includes('ORIGIN')) return '🌐';
  if (s.includes('OCCUPATION')) return '🎯';
  if (s.includes('SKILL')) return '📊';
  if (s.includes('FEATURE')) return '🛡️';
  if (s.includes('HINDRANCE')) return '⚠️';
  if (s.includes('COMBAT') || s.includes('TACTICAL')) return '⚔️';
  if (s.includes('METAPHYSIC')) return '🔮';
  if (s.includes('ECONOMATRIX') || s.includes('TECHNOLOGY')) return '📦';
  if (s.includes('WORLDBUILDING') || s.includes('ARCHITECTURE')) return '🏗️';
  if (s.includes('BESTIARY') || s.includes('ADVERSARY')) return '👾';
  if (s.includes('SPECIES')) return '🧬';
  return '📁';
};

const CANONICAL_SECTION_ALIASES = {
  '1.00 CHARACTER CREATION & ECONOMY': '1.00 CHARACTER CREATION & PROFILES',
  '1.04 PRIMARY FACTIONS (MAJOR POLITIES)': '1.04 FACTIONS & GALACTIC POLITIES',
  '4.00 METAPHYSICS': '4.00 METAPHYSICS & REALITY MANIPULATION',
  '4.00 METAPHYSICS & DISCIPLINES': '4.00 METAPHYSICS & REALITY MANIPULATION'
};

const SUBSECTION_PARENT_MAP = {
  '1.04.10 SECONDARY FACTIONS (25 TEMPLATES)': '1.04 FACTIONS & GALACTIC POLITIES'
};

export {
  preProcessWikiText,
  OP_PARENT,
  ARCH_PARENT,
  GAZ_PARENT,
  GEAR_PARENT,
  COMPENDIUM_TABS,
  SECTION_THEMES,
  GAZETTEER_SUBSECTIONS,
  GEAR_SUBSECTIONS,
  getSectionIcon,
  CANONICAL_SECTION_ALIASES,
  SUBSECTION_PARENT_MAP
};
