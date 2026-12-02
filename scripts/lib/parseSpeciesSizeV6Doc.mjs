/**
 * @file parseSpeciesSizeV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 14 Universal Size Categories
 * joining `docs/game_rules/operator/1.10 SCALING.md` (queue Q-222),
 * `docs/game_rules/architect/species/99.Species.ChassisAndMovement.md` (queue Q-276),
 * and `DEFAULT_SPECIES_SIZES` baseline descriptions.
 *
 * Cleans broken markdown suffixes (`Enormous ()**`, `Titanic ()**`, etc.),
 * preserves exact `size_*` Firestore IDs, sets canonical CP costs (`0/2/4/6` playable tiers),
 * parses numeric scaling ratios and modifiers, and hydrates `description`, `mechanic`, `body`, `full_text`.
 */

import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

const SIZE_CP_MAP = Object.freeze({
  miniscule: 8,
  fine: 6,
  diminutive: 6,
  tiny: 4,
  small: 2,
  medium: 0,
  large: 2,
  huge: 4,
  gargantuan: 6,
  colossal: 8,
  enormous: 12,
  titanic: 16,
  super_gargantuan: 20,
  mega_colossal: 24,
});

const SIZE_STABILITY_MAP = Object.freeze({
  miniscule: -20,
  fine: -16,
  diminutive: -12,
  tiny: -8,
  small: -4,
  medium: 0,
  large: 4,
  huge: 8,
  gargantuan: 12,
  colossal: 16,
  enormous: 20,
  titanic: 24,
  super_gargantuan: 28,
  mega_colossal: 32,
});

function cleanSizeText(raw = '') {
  return unescapeGdocMarkdown(String(raw || ''))
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\(\s*\*+\s*\)\*{0,2}/g, '')
    .replace(/\*{2,}/g, '')
    .replace(/\\([()+&.#!-])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function parseScalingNumeric(display = '') {
  const s = String(display || '');
  const frac = s.match(/(\d+)\s*\/\s*(\d+)/);
  if (frac) {
    return Number((parseInt(frac[1], 10) / parseInt(frac[2], 10)).toFixed(4));
  }
  const mult = s.match(/x\s*(\d+(?:\.\d+)?)/i);
  if (mult) {
    return Number(mult[1]);
  }
  return 1;
}

function parseSignedInt(raw = '', fallback = 0) {
  const s = cleanSizeText(raw);
  if (/impossible/i.test(s)) return null;
  const m = s.match(/[+-]?\d+/);
  return m ? parseInt(m[0], 10) : fallback;
}

function buildChassisSizeDescriptionMap(chassisEntry) {
  const map = new Map();
  if (!chassisEntry || !chassisEntry.text) return map;
  const ast = parseMarkdownAst(chassisEntry.text);
  for (const sec of ast.sections) {
    for (const blk of sec.blocks) {
      if (blk.type !== 'table' || !blk.table) continue;
      const tbl = blk.table;
      if (!tbl.headers.some((h) => /Size Category/i.test(h))) continue;
      for (const { record } of tbl.rows) {
        const rawName = cleanSizeText(record['Size Category (Scale)'] || record['Size Category'] || '');
        const cleanName = rawName.replace(/\s*\([^)]*\)\s*/g, '').trim();
        if (!cleanName) continue;
        map.set(cleanName.toLowerCase(), {
          attributeModifiers: cleanSizeText(record['Attribute Modifiers'] || ''),
          damageSpeedUDU: cleanSizeText(record['Damage, Speed & UDU Garaging (1 Mount = 1x Scale)'] || ''),
          knockbackStability: cleanSizeText(record['Knockback Stability'] || ''),
          dimensionsExamples: cleanSizeText(record['Typical Dimensions, Mass (LAW-25) & Canonical Examples'] || ''),
        });
      }
    }
  }
  return map;
}

/**
 * Extracts all 14 canonical Universal Size Categories from `operator/1.10 SCALING.md`
 * joined with `99.Species.ChassisAndMovement.md` and `DEFAULT_SPECIES_SIZES`.
 */
export function extractAllCanonicalSpeciesSizesFromDocs(docEntries = [], legacySizes = []) {
  const scalingEntry = docEntries.find((d) => d.meta.canonical_path === 'operator/1.10 SCALING');
  if (!scalingEntry || !scalingEntry.text) return [];

  const chassisEntry = docEntries.find(
    (d) => d.meta.canonical_path === 'architect/species/99.Species.ChassisAndMovement'
  );
  const chassisMap = buildChassisSizeDescriptionMap(chassisEntry);

  const legacyByName = new Map();
  for (const s of legacySizes || []) {
    if (s && s.name) legacyByName.set(String(s.name).toLowerCase().trim(), s);
  }

  const ast = parseMarkdownAst(scalingEntry.text);
  const sec = ast.sections.find((s) => /size.*table|14-tier|universal size/i.test(s.heading));
  const tbl = sec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  return tbl.rows
    .map(({ record }) => {
      const rawName = stripInlineMarkdown(record['Size Category'] || '');
      const isStarshipScale = /\(\*\*?\)|Enormous|Titanic|Super Gargantuan|Mega Colossal/i.test(rawName);
      const name = cleanSizeText(rawName).replace(/\s*\(\s*\)\s*/g, '').trim();
      if (!name) return null;

      const key = name.toLowerCase().replace(/\s+/g, '_');
      const id = slugifyId('size', name);
      const v5Id = `species_size-${name.toLowerCase().replace(/\s+/g, '-')}`;
      const cp = SIZE_CP_MAP[key] ?? 0;

      const scalingDisplay = cleanSizeText(record['Scaling Modifier (*)'] || record['Scaling Modifier'] || 'x1 (Base)');
      const scaling = parseScalingNumeric(scalingDisplay);
      const strengthMod = parseSignedInt(record['Strength Modifier'], 0) ?? 0;
      const combatMod = parseSignedInt(record['Combat Modifier (Def/Atk)'], 0) ?? 0;
      const rawStealth = cleanSizeText(record['Stealth Modifier'] || '0');
      const stealthMod = parseSignedInt(rawStealth, null);
      const stealthDisplay = stealthMod === null ? 'Impossible (NO)' : (stealthMod >= 0 ? `+${stealthMod}` : `${stealthMod}`);
      const stabilityMod = SIZE_STABILITY_MAP[key] ?? 0;

      const heightRange = cleanSizeText(record['Height / Length (LAW-25 Metric)'] || '');
      const weightRange = cleanSizeText(record['Typical Weight (Metric)'] || '');
      const reach = cleanSizeText(record['Natural Reach (Tactical Metric)'] || '—');
      const hangar = cleanSizeText(record['Hangar / Garaging Space (1 Mount = 1x Scale)'] || '');

      const legacy = legacyByName.get(name.toLowerCase()) || {};
      const chassisInfo = chassisMap.get(name.toLowerCase()) || {};

      const descParts = [];
      if (legacy.description) descParts.push(cleanSizeText(legacy.description));
      if (chassisInfo.dimensionsExamples) {
        descParts.push(`Canonical Classification (${name}): ${chassisInfo.dimensionsExamples}.`);
      } else {
        descParts.push(`${name} scale frame (${heightRange}; ${weightRange}) with Scaling Multiplier ${scalingDisplay}.`);
      }
      const description = descParts.join(' ');

      const mechParts = [
        `Scaling Multiplier: ${scalingDisplay} (${scaling}x) — applies to Weapon Damage Dice, Movement Speed, Area of Effect, Weapon Range, and biological/unlisted SP (Rule 12: pre-calculated Vehicle/Mecha table SP is never multiplied a second time).`,
        `Strength Modifier: ${strengthMod >= 0 ? '+' : ''}${strengthMod} | Relative Combat Modifier (vs. Medium): ${combatMod >= 0 ? '+' : ''}${combatMod} | Stealth Modifier: ${stealthDisplay} | Knockback Stability: ${stabilityMod >= 0 ? '+' : ''}${stabilityMod}.`,
        `Natural Reach: ${reach} | Hangar / Garaging Space: ${hangar}.`,
      ];
      if (name === 'Small') {
        mechParts.push('LAW-32 Valuation: Small personal armor and scaled weapons (-1ds) cost -1 CR (x0.75 EUFT Credit value) without lowering crafting CR.');
      } else if (name === 'Tiny') {
        mechParts.push('RIP-070 Valuation & Augmentations: Tiny personal armor and scaled weapons (-2ds) cost -2 CR (x0.50 EUFT Credit value) and Tiny frames carry 100 Augmentation Nodes (versus 200 on Medium).');
      } else if (isStarshipScale) {
        const proxRadius = Math.floor(Math.abs(strengthMod) / 2);
        mechParts.push(`Starship Scale Proximity Blast: Direct capital hits also inflict 1/10 (10%) Indirect Concussive Proximity Damage across a ${proxRadius} ft radius (half Size Strength Modifier in ft). Unassisted Stealth is Impossible.`);
      }
      const mechanic = mechParts.join('\n');

      const cleanColumns = Object.fromEntries(
        tbl.headers.map((h) => [cleanSizeText(h), cleanSizeText(record[h] ?? '')])
      );

      const fullBody = [
        `# Size Category: ${name}`,
        '',
        `- **CP Cost:** ${cp} CP | **Scaling Multiplier:** ${scalingDisplay} (${scaling}x)`,
        `- **Height / Length:** ${heightRange} | **Typical Weight:** ${weightRange}`,
        `- **Natural Reach:** ${reach} | **Hangar / Garaging:** ${hangar}`,
        '',
        '## Tactical & Attribute Modifiers',
        `- **Strength Modifier:** ${strengthMod >= 0 ? '+' : ''}${strengthMod}`,
        `- **Combat Modifier (Strike/Defense vs. Medium):** ${combatMod >= 0 ? '+' : ''}${combatMod}`,
        `- **Stealth Modifier:** ${stealthDisplay}`,
        `- **Knockback / Maneuver Stability:** ${stabilityMod >= 0 ? '+' : ''}${stabilityMod}`,
        '',
        '## Description & Role',
        description,
        '',
        '## Deterministic Scaling Mechanics (1.10 SCALING)',
        mechanic,
      ].join('\n').trim();

      return attachDualKeyAliases(
        {
          id,
          v5_id: v5Id,
          name,
          category: 'species_size',
          cp,
          bp: cp,
          costs: { cp, bp: cp },
          scaling,
          scaling_display: scalingDisplay,
          strength_mod: strengthMod,
          combat_mod: combatMod,
          stealth_mod: stealthMod,
          stealth_display: stealthDisplay,
          stability_mod: stabilityMod,
          height_length_range: heightRange,
          weight_range: weightRange,
          reach,
          hangar_garaging: hangar,
          starship_scale: isStarshipScale,
          description,
          mechanic,
          body: fullBody,
          full_text: fullBody,
          columns: cleanColumns,
          queue_id: scalingEntry.meta?.queue_id || 'Q-222',
          source_gdoc_id: scalingEntry.meta?.gdoc_id || '',
          canonical_path: scalingEntry.meta?.canonical_path || 'operator/1.10 SCALING',
          visibility: 'public',
        },
        'species_size'
      );
    })
    .filter(Boolean);
}
