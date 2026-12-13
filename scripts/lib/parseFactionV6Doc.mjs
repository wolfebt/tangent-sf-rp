/**
 * @file parseFactionV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for Chapter 1.04 Faction modules (`Q-118..Q-159`).
 * Extracts clean TL/ML/WS calibration, 20-SP skill packages, Free Faction Traits,
 * Recommended Features (-1 CP), full sociological profiles, and unabridged v6 Markdown bodies.
 */

import { stripInlineMarkdown, unescapeGdocMarkdown, parseMarkdownAst } from '../stage2_parseEntities.mjs';

export const V5_TO_V6_FACTION_QUEUE_MAP = Object.freeze({
  'faction-ascendancy': 'Q-118',
  'faction-auluran-clans': 'Q-119',
  'faction-coalition': 'Q-120',
  'faction-dracon-dynasty': 'Q-121',
  'faction-entari-combine': 'Q-122',
  'faction-kitin-collective': 'Q-123',
  'faction-mekan': 'Q-124',
  'faction-outworlds': 'Q-125',
  'faction-syndicate': 'Q-126',
  'faction-aeld-providence': 'Q-127',
  'faction-alterian-enclave': 'Q-128',
  'faction-draconian-order': 'Q-129',
  'faction-kovian-tribunal': 'Q-130',
  'faction-silvermoon-vanguard': 'Q-131',
  'faction-vajar': 'Q-132',
  'faction-impyrium': 'Q-133',
  'faction-radiant-impyrium': 'Q-134',
  'template-alien': 'Q-135',
  'template-artificial-life': 'Q-136',
  'template-corporate': 'Q-137',
  'template-criminal': 'Q-138',
  'template-cosmic-justice': 'Q-139',
  'template-cosmic-horror': 'Q-140',
  'template-environmental': 'Q-141',
  'template-genetic-engineering': 'Q-142',
  'template-hive-mind': 'Q-143',
  'template-interstellar-diplomats': 'Q-144',
  'template-mercenary': 'Q-145',
  'template-military': 'Q-146',
  'template-mutant': 'Q-147',
  'template-planetary': 'Q-148',
  'template-political': 'Q-149',
  'template-post-apocalyptic': 'Q-150',
  'template-rebel': 'Q-151',
  'template-religious-cult': 'Q-152',
  'template-sentient-intelligence': 'Q-153',
  'template-space-exploration': 'Q-154',
  'template-space-pirate': 'Q-155',
  'template-space-religion': 'Q-156',
  'template-space-tourism': 'Q-157',
  'template-supernatural': 'Q-158',
  'template-technological': 'Q-159',
});

export const QUEUE_TO_V5_FACTION_ID = Object.freeze(
  Object.fromEntries(Object.entries(V5_TO_V6_FACTION_QUEUE_MAP).map(([k, v]) => [v, k]))
);

/**
 * Canonical 1.04 FACTIONS (Q-117) TL / ML / Wealth calibration across all 42 active modules.
 */
export const FACTION_CALIBRATION_TABLE = Object.freeze({
  'Q-118': { tl: 4, ml: 4, ws: 4, faction_type: 'Impyrium Subfaction', classification: 'Major Galactic Power', tl_ml_note: 'TL 4 (Psi-Tech) / ML 4', wealth_note: '+4 WS Core Baseline (Developing Frontier +1 WS)' },
  'Q-119': { tl: 4, ml: 4, ws: 2, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 4 (Biotech) / ML 4', wealth_note: '+2 WS External Bio-Export (+0 Internal Symbiosis)' },
  'Q-120': { tl: 3, ml: 1, ws: 0, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 3 / ML 1 (Selective ML 2 Enforcer Adepts)' },
  'Q-121': { tl: 3, ml: 3, ws: 2, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 3 (TL 2 Vassals) / ML 3' },
  'Q-122': { tl: 4, ml: 3, ws: 3, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 4 (Host TL 5 Bastion) / ML 3-4' },
  'Q-123': { tl: 3, ml: 3, ws: 2, faction_type: 'Special Species Faction', classification: 'Special Species Faction', tl_ml_note: 'TL 3-4 / ML 3-4 (Manelli & Syndess TL 4 / ML 4)', wealth_note: '+2 WS (Syndess +4 WS Property Boon)' },
  'Q-124': { tl: 5, ml: 5, ws: 6, faction_type: 'Special Species Faction', classification: 'Special Species Faction', tl_ml_note: 'TL 5 / ML 5 Consensus (Mekan ML 3 / Protocol ML 0)' },
  'Q-125': { tl: 3, ml: 2, ws: 0, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 2-3 / ML 2 Variable', wealth_note: '+0 WS Baseline (Impoverished drift pockets -1 to -2 WS)' },
  'Q-126': { tl: 4, ml: 2, ws: 4, faction_type: 'Major Polity', classification: 'Major Galactic Power', tl_ml_note: 'TL 4 / ML 2 Regulated (PsiCorp ML 2-3)' },
  'Q-127': { tl: 3, ml: 4, ws: 3, faction_type: 'Macro-Polity Hub', classification: 'Major Galactic Power', tl_ml_note: 'TL 3 / ML 4 across Core Schisms (Vajar TL 1 / ML 4)', wealth_note: '+3 WS across Core Schisms (+0 WS Vajar Tribes)' },
  'Q-128': { tl: 3, ml: 4, ws: 3, faction_type: 'Aeld Schism', classification: 'Aeld Providence Schism' },
  'Q-129': { tl: 3, ml: 4, ws: 3, faction_type: 'Aeld Schism', classification: 'Aeld Providence Schism' },
  'Q-130': { tl: 3, ml: 4, ws: 3, faction_type: 'Aeld Schism', classification: 'Aeld Providence Schism' },
  'Q-131': { tl: 3, ml: 4, ws: 3, faction_type: 'Aeld Schism', classification: 'Aeld Providence Schism' },
  'Q-132': { tl: 1, ml: 4, ws: 0, faction_type: 'Aeld Schism', classification: 'Aeld Providence Schism', tl_ml_note: 'TL 1 (Geothermal Alchemical Steel) / ML 4' },
  'Q-133': { tl: 3, ml: 3, ws: 3, faction_type: 'Impyrium Subfaction', classification: 'Major Galactic Power', tl_ml_note: 'TL 3 (Heirloom TL 4 Luxtech) / ML 3', wealth_note: '+3 WS Core (+4 WS Highborn Patricians)' },
  'Q-134': { tl: 4, ml: 4, ws: 5, faction_type: 'Impyrium Subfaction', classification: 'Major Galactic Power', tl_ml_note: 'TL 4+ / ML 4' },
  'Q-135': { tl: 3, ml: 3, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-136': { tl: 4, ml: 0, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-137': { tl: 4, ml: 1, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-138': { tl: 3, ml: 1, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-139': { tl: 4, ml: 4, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-140': { tl: 3, ml: 4, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-141': { tl: 3, ml: 3, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-142': { tl: 4, ml: 2, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-143': { tl: 3, ml: 4, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-144': { tl: 4, ml: 2, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-145': { tl: 3, ml: 1, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-146': { tl: 3, ml: 1, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-147': { tl: 2, ml: 3, ws: 0, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-148': { tl: 3, ml: 1, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-149': { tl: 3, ml: 1, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-150': { tl: 2, ml: 1, ws: 0, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-151': { tl: 3, ml: 1, ws: 0, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-152': { tl: 2, ml: 3, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-153': { tl: 5, ml: 3, ws: 4, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-154': { tl: 4, ml: 2, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-155': { tl: 3, ml: 1, ws: 1, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-156': { tl: 3, ml: 4, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-157': { tl: 4, ml: 2, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-158': { tl: 3, ml: 4, ws: 2, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
  'Q-159': { tl: 4, ml: 1, ws: 3, faction_type: 'Secondary Faction Template', classification: 'Faction Template' },
});

function splitTopLevelCommas(str = '') {
  const parts = [];
  let buf = '';
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      if (buf.trim()) parts.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts;
}

function sumSkillPackageSP(pkg = []) {
  return pkg.reduce((acc, item) => {
    const m = String(item).match(/\(\s*\+?(\d+)\s*(?:S[PR])?\s*\)/i);
    return acc + (m ? Number(m[1]) : 0);
  }, 0);
}

function extractLabeledField(cleanText, labelPattern) {
  const lines = cleanText.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('*') && !trimmed.startsWith('|')) continue;
    const bullet = trimmed.match(/^\*\s+\*\*([^:*]+?)(?::)?\*\*:?\s*(.+)$/);
    if (bullet) {
      const k = stripInlineMarkdown(bullet[1]).replace(/:$/, '').trim();
      if (labelPattern.test(k)) {
        return stripInlineMarkdown(bullet[2]);
      }
    }
    const tableRow = trimmed.match(/^\|\s*\*\*([^|*]+)\*\*\s*\|\s*([^|]+)\|/);
    if (tableRow) {
      const k = stripInlineMarkdown(tableRow[1]).replace(/:$/, '').trim();
      if (labelPattern.test(k)) {
        return stripInlineMarkdown(tableRow[2]);
      }
    }
  }
  return '';
}

function extractSkillPackageFromText(ast, cleanText, queueId) {
  if (queueId === 'Q-127') {
    return [
      'Academics (+4)',
      'Attune (+4)',
      'Diplomacy (+3)',
      'Discipline: Any (+3)',
      'Knowledge: History (+3)',
      'Insight (+3)',
    ];
  }
  if (queueId === 'Q-130') {
    return [
      'Stealth (+4)',
      'Discipline: Entropy or Illusion (+4)',
      'Intimidate (+3)',
      'Academics (+2)',
      'Knowledge: History or Metaphysics (+1)',
      'Melee (+3)',
      'Alertness (+3)',
    ];
  }
  if (queueId === 'Q-131') {
    return [
      'Stealth (+4)',
      'Bluff (+4)',
      'Expression: Disguise (+3)',
      'Insight (+3)',
      'Alertness (+2)',
      'Knowledge: Investigation (+2)',
      'Melee or Ballistic (+2)',
    ];
  }
  if (queueId === 'Q-134') {
    return [
      'Knowledge: History (The Grand Design) (+5)',
      'Athletics (+4)',
      'Diplomacy (+4)',
      'Combat: Melee / Energy / Ranged (+3)',
      'Technology (+2)',
      'Vocation: Architect / Forge-Master / Soldier (+2)',
    ];
  }

  // Case A: Inline Preset in Executive Summary (`Standard ... Preset (...): item (+4), item (+4)...`)
  const inlinePresetRe =
    /\*\*(?:Standard\s+[^\n:]+Preset[^:]*|Mode\s+A\s*—\s*Standard[^:]+Preset[^:]*):\*\*\s*([^\n]+)/i;
  const inlineM = cleanText.match(inlinePresetRe);
  if (inlineM) {
    const body = stripInlineMarkdown(inlineM[1]).replace(/\s*\(or\s+Early-Archive[\s\S]*$/i, '').replace(/\.$/, '').trim();
    if (/\(\+\d+/.test(body)) {
      const chunks = splitTopLevelCommas(body)
        .map((c) => c.replace(/^\s*(?:and|plus)\s+/i, '').trim())
        .filter(Boolean);

      const parsed = [];
      for (const ch of chunks) {
        if (/^4\s*S[PR]\s*allocated\s*freely/i.test(ch) || /\*\*4\s*S[PR]\*\*\s*allocated/i.test(ch)) {
          parsed.push('Combat or Utility Choice (+4)');
          continue;
        }
        const mPlus = ch.match(/^(?:plus\s+)?(.+?)\s*\(\+(\d+)[^)]*\)\s*(?:\([^)]*\))?$/i);
        if (mPlus) {
          let skName = mPlus[1].replace(/\.$/, '').trim();
          if (/^Discipline\s*\([^)]+\)/i.test(skName)) {
            skName = skName.replace(/^Discipline\s*\(([^)]+)\)/i, 'Discipline ($1)');
          }
          parsed.push(`${skName} (+${mPlus[2]})`);
          continue;
        }
        const mSp = ch.match(/(\d+)\s*S[PR]\s+allocated/i);
        if (mSp) {
          parsed.push(`Combat or Utility Choice (+${mSp[1]})`);
        }
      }
      if (parsed.length > 0 && sumSkillPackageSP(parsed) === 20) {
        return parsed;
      }
    }
  }

  // Case B: Extract from `Skill Package` AST section, slicing Preset A -> Preset B / Open
  const skillSec = ast.sections.find((s) => /Skill Package/i.test(s.heading));
  const secBody = skillSec
    ? skillSec.blocks.map((b) => b.text || '').join('\n')
    : cleanText;
  const presetIdx = secBody.search(/(?:\*\*|\b)(?:Preset\s+A|Track\s+A|Mode\s+A)\s*[—:-]/i);
  if (presetIdx !== -1) {
    let slice = secBody.slice(presetIdx);
    const stopIdx = slice.slice(10).search(/(?:Preset\s+B|Track\s+B|Mode\s+B|Open\s+(?:20-S[PR]|[A-Z][\w &]+\s+20-S[PR])\s+Choice-Bank)/i);
    if (stopIdx !== -1) {
      slice = slice.slice(0, stopIdx + 10);
    }

    const parsed = [];
    for (const rawLine of slice.split('\n').slice(1)) {
      const cleanLine = stripInlineMarkdown(rawLine).replace(/^[*\d.\s]+/, '').trim();
      if (!cleanLine) continue;
      const headMatch = cleanLine.match(/^(.+?\(\s*\+?\d+[^)]*\))(?:\s*:|\s*$)/);
      const head = headMatch ? headMatch[1] : (cleanLine.includes('):') ? cleanLine.split(/\)\s*:/)[0] + ')' : cleanLine);
      for (const seg of head.split(/\s*&\s*/)) {
        const m = seg.match(/^(.+?)\s*\(\s*\+?(\d+)(?:\s*[-—][^)]*)?\s*\)$/);
        if (m) {
          const skName = m[1]
            .replace(/\s*\([^)]*normalized[^)]*\)/gi, '')
            .replace(/\s*:\s*$/, '')
            .replace(/\s+/g, ' ')
            .trim();
          parsed.push(`${skName} (+${m[2]})`);
        }
      }
    }
    if (parsed.length > 0 && sumSkillPackageSP(parsed) === 20) {
      return parsed;
    }
  }

  return [];
}

function extractFactionTraitsFromText(cleanText, queueId) {
  if (queueId === 'Q-127') {
    return {
      traits: ['Long-View Heritage', 'Schism-Forged Sovereign Identity'],
      raw: 'Long-View Heritage & Schism-Forged Sovereign Identity (shared across the five sovereign Aeld polities; leaf schisms grant their dedicated pairs).',
    };
  }

  // Case A: Section heading (`Free Faction Background Traits`) followed by `* 1. Trait Name: description`
  const secMatch = cleanText.match(
    /^#{2,3}\s+\*{0,3}[\d.\\]*\s*Free Faction(?: Background)? Traits[^\n]*\n([\s\S]{0,2500}?)(?=\n#{2,3}\s|\n#\s|(?![\s\S]))/im
  );
  if (secMatch) {
    const names = [];
    for (const line of secMatch[1].split('\n')) {
      const trimmed = line.trim();
      if (!/^(?:(?:\*|\d+\\?\.)\s+|\*{0,3}\d+\\?\.\s+)/.test(trimmed)) continue;
      const strippedLead = trimmed.replace(/^(?:\*+\s*|\d+\\?\.\s*)+/, '');
      const cleaned = stripInlineMarkdown(strippedLead)
        .replace(/^(?:\*+\s*|\d+\\?\.\s*)+/, '')
        .trim();
      const bm = cleaned.match(/^(?:\d+\\?\.\s*)?([^:\n(]+)(?::|\s*\()/);
      if (bm) {
        const cleanName = bm[1]
          .replace(/^[\*\#\-\d\.\\\s]+/, '')
          .replace(/:$/, '')
          .replace(/\*+$/g, '')
          .trim();
        if (cleanName && !names.includes(cleanName)) names.push(cleanName);
      }
    }
    if (names.length >= 2) {
      return {
        traits: names,
        raw: `${names.slice(0, 2).join(' and ')} (plus ${names.length - 2} additional Free Faction Trait options; choose 2 at 0 CP).`,
      };
    }
  }

  // Case B: Executive Summary inline bullet `* **Two Free Faction Traits ...:** **A** and **B** (with optional ... **C** and **D**)`
  const execLineMatch = cleanText.match(/^\*\s+\*\*Two Free Faction Traits[^\n]*/im);
  if (execLineMatch) {
    const line = execLineMatch[0];
    const boldMatches = [...line.matchAll(/\*\*([^*]+)\*\*/g)]
      .map((m) => stripInlineMarkdown(m[1]).trim())
      .filter((t) => !/^Two Free Faction Traits/i.test(t));
    if (boldMatches.length >= 2) {
      return {
        traits: boldMatches,
        raw: stripInlineMarkdown(line.replace(/^\*\s+\*\*Two Free Faction Traits[^:]*:\*\*\s*/i, '')),
      };
    }
  }

  return { traits: [], raw: '' };
}

function cleanRecommendedFeatureList(rawItems = []) {
  const cleaned = [];
  for (const raw of rawItems) {
    let item = stripInlineMarkdown(raw)
      .replace(/^\s*(?:and|plus)\s+/i, '')
      .replace(/\.$/, '')
      .trim();
    if (!item) continue;
    // Skip prose suffixes like "plus Caste-Training...", "2 General or Skill Features...", "Frontier Adaptability (+2 Features...)", "Open ... Slot", "Universal Versatility..."
    if (
      /^(?:\d+\s+|Open\b|Frontier Adaptability|Universal Versatility|Caste-Training|alongside extremist|plus\s+(?:cosmo|innate|optional))/i.test(item) ||
      /\bFeatures?\s+from\s+ANY\s+Category\b/i.test(item) ||
      /\bCategory\s+eligible\b/i.test(item)
    ) {
      continue;
    }
    // Trim explanatory Codex notes inside trailing parens when long, or extract clean label
    item = item
      .replace(/\s*\(Codex:[^)]+\)/gi, '')
      .replace(/\s*\(\d+\s*CP[^)]*\)/gi, '')
      .replace(/^plus\s+/i, '')
      .trim();
    // Avoid category-wildcard leaks like "Category: Skill"
    if (/^cat_/i.test(item) || /\bCategory\b/i.test(item)) continue;
    if (item && !cleaned.includes(item)) cleaned.push(item);
  }
  return cleaned;
}

function extractRecommendedFeaturesFromText(ast, cleanText, queueId) {
  if (queueId === 'Q-127') {
    return [
      'Awakened',
      'Artificer',
      'Centering',
      'Discipline Focus',
      'Educated',
      'Fearless',
      'Iron Will',
      'Magical Aptitude',
      'Scholar',
      'Stealthy',
      'Telepathy',
    ];
  }

  // Case A: Inline bullet in Executive Summary (without pipe table)
  const inlineM = cleanText.match(
    /^\*\s+\*\*(?:Curated|Canonical)\s+Recommended Features[^:]*:\*\*\s*([^\n]+)/im
  );
  if (inlineM && inlineM[1] && !/\|/.test(inlineM[1])) {
    const rawStr = stripInlineMarkdown(inlineM[1])
      .replace(/\s*—\s*plus deterministic v6 mappings[^.]*/i, '')
      .replace(/,\s*(?:plus|alongside)\s+[^,]+$/i, '');
    const parts = splitTopLevelCommas(rawStr);
    const cleaned = cleanRecommendedFeatureList(parts);
    if (cleaned.length >= 6) return cleaned;
  }

  // Case B: AST section matching `Recommended Features` -> markdown table column 0 (or bold list)
  for (const sec of ast.sections) {
    if (!/Recommended Features/i.test(sec.heading)) continue;
    for (const blk of sec.blocks) {
      if (blk.type === 'table' && blk.table?.rows?.length) {
        const fromTable = blk.table.rows
          .map((r) => stripInlineMarkdown(r.cells?.[0] || '').trim())
          .filter(Boolean);
        const cleaned = cleanRecommendedFeatureList(fromTable);
        if (cleaned.length >= 6) return cleaned;
      }
    }
    const textJoined = sec.blocks.map((b) => b.text || '').join('\n');
    const boldLine = textJoined.split('\n').find((l) => /\*/.test(l) && l.includes(',') && !l.trim().startsWith('|'));
    if (boldLine) {
      const cleanedP = cleanRecommendedFeatureList(splitTopLevelCommas(stripInlineMarkdown(boldLine)));
      if (cleanedP.length >= 6) return cleanedP;
    }
  }

  return [];
}

function extractDescriptionFromText(ast, cleanText) {
  const execOverview = extractLabeledField(cleanText, /^Overview(?:\s*&\s*Doctrine)?$/i);
  for (const sec of ast.sections) {
    if (/Detailed Faction Description|Macro-Sociological Overview|Enlightened Age/i.test(sec.heading)) {
      for (const b of sec.blocks) {
        const blockText = String(b.text || '');
        const ovLine = blockText.split('\n').find((l) => /^\*\s+\*\*Overview:\*\*/i.test(l.trim()));
        if (ovLine) {
          return stripInlineMarkdown(ovLine.replace(/^\*\s+\*\*Overview:\*\*\s*/i, '')).slice(0, 1200);
        }
        if (b.type === 'paragraph' && stripInlineMarkdown(blockText).length > 80) {
          return stripInlineMarkdown(blockText).slice(0, 1200);
        }
      }
    }
  }
  return execOverview ? execOverview.slice(0, 1200) : '';
}

function deriveRecommendedSkillsFromPackage(pkg = []) {
  const out = [];
  for (const entry of pkg) {
    const base = String(entry)
      .replace(/\s*\(\+?\d+[^)]*\)\s*$/i, '')
      .trim();
    if (!base || /Choice/i.test(base)) continue;
    // Strip parenthetical sub-spec or take primary before 'or' / '/'
    const primary = base
      .split(/\s+or\s+|\s*\/\s*/i)[0]
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/^Knowledge:\s*/i, '')
      .replace(/^Vocation:\s*/i, '')
      .replace(/^Expression:\s*/i, '')
      .replace(/^Discipline:\s*/i, 'Discipline: ')
      .trim();
    if (primary && !out.includes(primary)) out.push(primary);
  }
  return out;
}

/**
 * Extracts a complete canonical SSOT v6.309 Faction record from a cached compendium doc entry.
 */
export function extractCanonicalFactionV6(entry, legacyMeta = null) {
  const cleanText = unescapeGdocMarkdown(entry.text || '');
  const cal = FACTION_CALIBRATION_TABLE[entry.meta.queue_id];
  if (!cal) {
    throw new Error(`Missing FACTION_CALIBRATION_TABLE entry for ${entry.meta.queue_id} (${entry.meta.canonical_path})`);
  }

  const ast = parseMarkdownAst(cleanText);
  const h1 = ast.sections.find((s) => s.level === 1)?.heading || entry.meta.name;
  const cleanName = stripInlineMarkdown(h1)
    .replace(/^1\.04\.(?:Major\.|AeldProvidence\.|Impyrium\.)?[^\s—]+\s*—\s*/i, '')
    .replace(/^(?:Secondary\s+Faction\s+\d+:|Impyrium\s+Subfaction:)\s*/i, '')
    .replace(/\([^)]*WS[^)]*\)\s*$/i, '')
    .trim();

  const designation =
    extractLabeledField(cleanText, /^Official Designation$/i) || cleanName;
  const colloquialisms =
    extractLabeledField(cleanText, /^Colloquialisms$/i) || '';
  const archetype =
    extractLabeledField(cleanText, /^(?:Sociological\s+)?Archetype$/i) ||
    legacyMeta?.archetype ||
    '';
  const capital_world =
    extractLabeledField(cleanText, /^(?:Territory\s*&\s*)?Capital(?:\s*(?:&|\/)\s*Key)?\s*World(?:s|\s*&\s*Territory)?$|^Capital\s*\/\s*Key World$|^Capital Entity$/i) ||
    legacyMeta?.capital_world ||
    '';
  const symbol_sigil =
    extractLabeledField(cleanText, /^Symbol\s*\/\s*Sigil$/i) ||
    legacyMeta?.symbol_sigil ||
    '';
  const driving_mandate =
    extractLabeledField(cleanText, /^Driving Mandate(?:\s*&\s*Motto)?$|^Core Mandate$/i) ||
    legacyMeta?.driving_mandate ||
    '';
  const motto =
    extractLabeledField(cleanText, /^(?:Canonical\s+)?Motto$/i) || '';
  const prominent_species =
    extractLabeledField(cleanText, /^Prominent(?: Playable)? Species/i) ||
    legacyMeta?.prominent_species ||
    '';
  const core_beliefs =
    extractLabeledField(cleanText, /^Core Beliefs$|^Ideology\s*&\s*Culture$/i) || '';
  const social_structure =
    extractLabeledField(cleanText, /^Social Structure/i) || '';
  const outsider_view =
    extractLabeledField(cleanText, /^View on Outsiders/i) || '';
  const law_order =
    extractLabeledField(cleanText, /^Law\s*&\s*Order/i) || '';
  const government_type =
    extractLabeledField(cleanText, /^Government Type$|^Political Structure$/i) || '';
  const leadership =
    extractLabeledField(cleanText, /^(?:Executive\s*&\s*Legislative\s*)?Leadership$/i) || '';
  const succession =
    extractLabeledField(cleanText, /^Succession(?:\s*&\s*Elevation)?$/i) || '';
  const primary_exports =
    extractLabeledField(cleanText, /^Primary Exports$/i) || '';
  const economic_model =
    extractLabeledField(cleanText, /^Economic Model$/i) || '';
  const military_doctrine =
    extractLabeledField(cleanText, /^Warfare Doctrine|^Military Doctrine/i) || '';
  const design_language =
    extractLabeledField(cleanText, /^(?:Dual\s+)?CRISP Visual Semiotics|^HI-FI(?:\s+(?:INK|CHROMA|SKETCH))?\s+Aesthetic Key$/i) || '';

  const skill_package = extractSkillPackageFromText(ast, cleanText, entry.meta.queue_id);
  if (sumSkillPackageSP(skill_package) !== 20) {
    throw new Error(
      `[parseFactionV6Doc] ${entry.meta.queue_id} (${cleanName}) skill_package sums to ${sumSkillPackageSP(skill_package)} instead of 20: ${JSON.stringify(skill_package)}`
    );
  }

  const { traits, raw: faction_traits_raw } = extractFactionTraitsFromText(cleanText, entry.meta.queue_id);
  if (traits.length < 2) {
    throw new Error(`[parseFactionV6Doc] ${entry.meta.queue_id} (${cleanName}) yielded fewer than 2 traits: ${JSON.stringify(traits)}`);
  }

  const recommended_features = extractRecommendedFeaturesFromText(ast, cleanText, entry.meta.queue_id);
  if (recommended_features.length < 6) {
    throw new Error(`[parseFactionV6Doc] ${entry.meta.queue_id} (${cleanName}) yielded fewer than 6 recommended_features: ${JSON.stringify(recommended_features)}`);
  }

  const description = extractDescriptionFromText(ast, cleanText) || legacyMeta?.description || '';
  const derivedRecSkills = deriveRecommendedSkillsFromPackage(skill_package);

  return {
    name: cleanName,
    title: cleanName,
    designation,
    colloquialisms,
    archetype,
    faction_type: cal.faction_type,
    faction_classification: cal.classification,
    is_secondary: entry.meta.canonical_path.includes('/secondary/'),
    capital_world,
    symbol_sigil,
    driving_mandate,
    motto,
    prominent_species,
    core_beliefs,
    social_structure,
    outsider_view,
    law_order,
    government_type,
    leadership,
    succession,
    primary_exports,
    economic_model,
    military_doctrine,
    design_language,
    tech_level: String(cal.tl),
    meta_level: String(cal.ml),
    tl: String(cal.tl),
    ml: String(cal.ml),
    tl_ml_note: cal.tl_ml_note || '',
    wealth_modifier: String(cal.ws),
    ws_modifier: cal.ws,
    wealth_note: cal.wealth_note || '',
    free_skill_ranks: 20,
    skill_package,
    recommended_skills:
      Array.isArray(legacyMeta?.recommended_skills) && legacyMeta.recommended_skills.length > 0
        ? legacyMeta.recommended_skills
        : derivedRecSkills,
    free_background_traits: 2,
    traits,
    faction_traits: traits,
    bonus_features: traits.slice(0, 2),
    faction_traits_raw,
    recommended_feature_discount_cp: 1,
    recommended_features,
    features: recommended_features,
    typical_archetypes: Array.isArray(legacyMeta?.typical_archetypes) ? legacyMeta.typical_archetypes : [],
    recommended_species: Array.isArray(legacyMeta?.recommended_species) ? legacyMeta.recommended_species : [],
    recommended_origins: Array.isArray(legacyMeta?.recommended_origins) ? legacyMeta.recommended_origins : [],
    recommended_occupations: Array.isArray(legacyMeta?.recommended_occupations) ? legacyMeta.recommended_occupations : [],
    keywords: legacyMeta?.keywords || '',
    negative_keywords: legacyMeta?.negative_keywords || '',
    social_strengths: legacyMeta?.social_strengths || '',
    social_weaknesses: legacyMeta?.social_weaknesses || '',
    cp: 0,
    bp: 0,
    costs: { cp: 0, bp: 0 },
    modifiers: Array.isArray(legacyMeta?.modifiers) ? legacyMeta.modifiers : [],
    description,
    body: cleanText.trim(),
    queue_id: entry.meta.queue_id,
    source_gdoc_id: entry.meta.gdoc_id,
    canonical_path: entry.meta.canonical_path,
    visibility: 'public',
  };
}
