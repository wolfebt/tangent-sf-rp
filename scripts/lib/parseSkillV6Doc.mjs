/**
 * @file parseSkillV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 12 Chapter 1.07 Skill Directory modules
 * (`1.07.Physical`, `1.07.Mental.Core`, `1.07.Mental.Knowledge[.N_T]`, `1.07.Mental.Vocation.*`,
 * `1.07.Social.Manipulation`, `1.07.Social.Expression[.O_W]`, `1.07.Combat`, and `1.07.Metaphysics`).
 *
 * Reconciles the exact Chapter 1.07 closure:
 *   - 81 Base Skills (810 Specialties) + Attune (10 Specialties) + 6 Disciplines = 88 Plane B Staged Skills
 *   - 81 Base Skills + Attune + 12 Foci = 94 Local ALL_CANONICAL_SKILLS Foci-Expanded Tracks
 */

import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

export const BASE_SKILL_DOC_CONFIG = Object.freeze({
  'operator/skills/1.07.Physical': { macro: 'Physical', type: 'physical', defaultSubtype: 'core', hLevel: 2 },
  'operator/skills/1.07.Mental.Core': { macro: 'Mental (Core)', type: 'mental', defaultSubtype: 'core', hLevel: 2 },
  'operator/skills/1.07.Mental.Knowledge': { macro: 'Mental (Knowledge)', type: 'mental', defaultSubtype: 'knowledge', hLevel: 2 },
  'operator/skills/1.07.Mental.Knowledge.N_T': { macro: 'Mental (Knowledge)', type: 'mental', defaultSubtype: 'knowledge', hLevel: 2 },
  'operator/skills/1.07.Mental.Vocation.A_C': { macro: 'Mental (Vocation)', type: 'mental', defaultSubtype: 'vocation', hLevel: 2 },
  'operator/skills/1.07.Mental.Vocation.C_G': { macro: 'Mental (Vocation)', type: 'mental', defaultSubtype: 'vocation', hLevel: 2 },
  'operator/skills/1.07.Mental.Vocation.H_W': { macro: 'Mental (Vocation)', type: 'mental', defaultSubtype: 'vocation', hLevel: 2 },
  'operator/skills/1.07.Social.Manipulation': { macro: 'Social (Manipulation)', type: 'social', defaultSubtype: 'manipulation', hLevel: 2 },
  'operator/skills/1.07.Social.Expression': { macro: 'Social (Expression)', type: 'social', defaultSubtype: 'expression', hLevel: 2 },
  'operator/skills/1.07.Social.Expression.O_W': { macro: 'Social (Expression)', type: 'social', defaultSubtype: 'expression', hLevel: 2 },
  'operator/skills/1.07.Combat': { macro: 'Combat', type: 'combat', defaultSubtype: 'archaic', hLevel: 3 },
});

const ATTR_META = Object.freeze([
  { name: 'Strength', code: 'STR', baseAttr: 'attr-strength' },
  { name: 'Agility', code: 'AGI', baseAttr: 'attr-agility' },
  { name: 'Stamina', code: 'STA', baseAttr: 'attr-stamina' },
  { name: 'Intellect', code: 'INT', baseAttr: 'attr-intellect' },
  { name: 'Wisdom', code: 'WIS', baseAttr: 'attr-wisdom' },
  { name: 'Charisma', code: 'CHA', baseAttr: 'attr-charisma' },
]);

function titleCaseWord(word = '') {
  const s = String(word || '').trim();
  if (!s) return '';
  if (/^[A-Z0-9\s\-/]+$/.test(s)) {
    return s
      .toLowerCase()
      .replace(/(^|[\s\-/])([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
  }
  return s;
}

export const META_KEY_ABILITY_METADATA = Object.freeze({
  allowed_attributes: ['attr-wisdom', 'attr-intellect', 'attr-charisma'],
  governing_attribute_options: ['Wisdom (WIS)', 'Intellect (INT)', 'Charisma (CHA)'],
  alternate_attributes: ['Intellect (INT)', 'Charisma (CHA)'],
});

/**
 * Normalizes governing attribute text such as "**Agility (AGI)**",
 * "**Stamina (STA — forced marches...)**", or "Key Ability (WIS default...)"
 * into canonical single-attribute display + `baseAttr`.
 * Picks the EARLIEST mentioned canonical attribute so Transposed Bases mentioned
 * later in the text never override the primary LAW-44 governing attribute.
 */
export function normalizeSkillAttribute(rawAttr = '', fallback = 'Intellect') {
  const cleanDetail = stripInlineMarkdown(unescapeGdocMarkdown(rawAttr)).trim();
  const haystack = cleanDetail || String(fallback || 'Intellect');

  let bestAttr = null;
  let bestIdx = Infinity;

  for (const attr of ATTR_META) {
    const re = new RegExp(`\\b${attr.name}\\b|\\b${attr.code}\\b`, 'i');
    const match = re.exec(haystack);
    if (match && match.index < bestIdx) {
      bestIdx = match.index;
      bestAttr = attr;
    }
  }

  if (bestAttr) {
    return {
      governing_attribute: `${bestAttr.name} (${bestAttr.code})`,
      attribute_name: bestAttr.name,
      baseAttr: bestAttr.baseAttr,
      governing_attribute_detail: cleanDetail || `${bestAttr.name} (${bestAttr.code})`,
    };
  }

  return {
    governing_attribute: 'Wisdom (WIS)',
    attribute_name: 'Wisdom',
    baseAttr: 'attr-wisdom',
    governing_attribute_detail: cleanDetail || 'Key Ability (WIS default, or INT / CHA by Awakened tradition)',
  };
}

/**
 * Normalizes Chapter 1.07 headings such as:
 * - "Computers (Knowledge: Computers / Computers)" -> canonicalName: "Knowledge (Computers)", shortName: "Computers"
 * - "Appraisal (Knowledge: Appraisal)" -> canonicalName: "Knowledge (Appraisal)", shortName: "Appraisal"
 * - "Soldier (Vocation: Soldier)" -> canonicalName: "Vocation (Soldier)", shortName: "Soldier"
 * - "Defense (Combat: Defense)" -> canonicalName: "Defense", shortName: "Defense"
 * - "Attune (The Channel — Meta Skill & Meta Perception)" -> canonicalName: "Attune", shortName: "Attune"
 */
export function normalizeCanonicalSkillName(rawTitle = '') {
  const cleanTitle = stripInlineMarkdown(unescapeGdocMarkdown(rawTitle))
    .replace(/^\d+\.\s+/, '')
    .trim();

  if (/^Attune\b/i.test(cleanTitle)) {
    return { canonicalName: 'Attune', shortName: 'Attune', rawHeading: cleanTitle };
  }

  const parenMatch = cleanTitle.match(/^([^(]+?)\s*\(([^)]+)\)$/);
  if (!parenMatch) {
    const titled = titleCaseWord(cleanTitle);
    return { canonicalName: titled, shortName: titled, rawHeading: cleanTitle };
  }

  const outerName = parenMatch[1].trim();
  const inner = parenMatch[2].trim();

  if (/^Knowledge\s*:/i.test(inner)) {
    const subRaw = inner.replace(/^Knowledge\s*:\s*/i, '').split('/')[0].trim();
    const shortName = titleCaseWord(subRaw || outerName);
    return {
      canonicalName: `Knowledge (${shortName})`,
      shortName,
      rawHeading: cleanTitle,
    };
  }

  if (/^Vocation\s*:/i.test(inner)) {
    const subRaw = inner.replace(/^Vocation\s*:\s*/i, '').split('/')[0].trim();
    const shortName = titleCaseWord(subRaw || outerName);
    return {
      canonicalName: `Vocation (${shortName})`,
      shortName,
      rawHeading: cleanTitle,
    };
  }

  if (/^(Combat|Expression|Manipulation)\s*:/i.test(inner)) {
    const titled = titleCaseWord(outerName);
    return {
      canonicalName: titled,
      shortName: titled,
      rawHeading: cleanTitle,
    };
  }

  return {
    canonicalName: cleanTitle,
    shortName: outerName,
    rawHeading: cleanTitle,
  };
}

function extractCrBenchmarks(mechLines = []) {
  const joined = mechLines.join(' ');
  const benchmarks = {};
  const patterns = [
    ['cr10', /\bCR\s*10\b[^.;\n]*/i],
    ['cr15', /\bCR\s*15\b[^.;\n]*/i],
    ['cr20', /\bCR\s*20\b[^.;\n]*/i],
    ['cr25', /\bCR\s*25\b[^.;\n]*/i],
  ];
  for (const [key, re] of patterns) {
    const m = joined.match(re);
    if (m) benchmarks[key] = m[0].trim();
  }
  return benchmarks;
}

/**
 * Extracts structured governing attribute, full description, mechanics bullets,
 * CR benchmarks, 10 canonical specialties + specialty_details, and unabridged Markdown body
 * from a Chapter 1.07 skill section's AST blocks.
 */
export function extractSkillDetailsFromBlocks(blocks = [], displayTitle = '', fallbackAttr = 'Intellect') {
  const rawMd = unescapeGdocMarkdown(blocks.map((b) => b.text || '').join('\n'));
  const lines = rawMd.split('\n');

  let rawGovLine = '';
  let description = '';
  const mechanicBullets = [];
  const specialtyDetails = [];

  let mode = null; // 'mechanics' | 'specialties' | null

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    // 1. Governing Ability / Attribute line (handles both "* **Governing Ability:** AGI" and "* **Governing Ability: AGI** — ...")
    const govMatch = trimmed.match(
      /^[*-]\s+\*{2,3}([^*]*(?:Governing Ability|Governing Attribute|Default Governing Attribute|Key Ability|Primary Attribute|Ability)[^*]*)\*{2,3}:?\s*(.*)$/i
    );
    if (govMatch && !rawGovLine) {
      const labelPart = govMatch[1].replace(/^(?:Default\s+)?(?:Governing Ability|Governing Attribute|Key Ability|Primary Attribute|Ability)[^:]*:?\s*/i, '').trim();
      const valuePart = govMatch[2].trim();
      rawGovLine = [labelPart, valuePart].filter(Boolean).join(' ').replace(/^[:—–\s-]+/, '').trim();
      mode = null;
      continue;
    }

    // 2. Description line
    const descMatch = trimmed.match(/^[*-]\s+\*{2,3}Description:?\*{2,3}:?\s*(.+)$/i);
    if (descMatch && !description) {
      description = stripInlineMarkdown(descMatch[1]).trim();
      mode = null;
      continue;
    }

    // 3. Core Mechanics / Function header
    const mechStart = trimmed.match(/^[*-]\s+\*{2,3}(?:Core Mechanics|Mechanics|Function|Check|Damage|Mitigation|Resolution)[^*]*\*{2,3}:?\s*(.*)$/i);
    if (mechStart) {
      mode = 'mechanics';
      const inline = stripInlineMarkdown(mechStart[1]).trim();
      if (inline) mechanicBullets.push(inline);
      continue;
    }

    // 4. Canonical Specialties header
    if (/^[*-]\s+\*{2,3}(?:Canonical\s+)?Specialties[^*]*\*{2,3}:?\s*$/i.test(trimmed)) {
      mode = 'specialties';
      continue;
    }

    // 5. Numbered OR bulleted Specialty item (e.g. "1. **Tumbling:** ..." or "* **Tumbling:** ...")
    const specMatch =
      trimmed.match(/^\d+\.\s+\*{2,3}([^:*]+?):?\*{2,3}:?\s*(.+)$/) ||
      (mode === 'specialties' ? trimmed.match(/^[*-]\s+\*{2,3}([^:*]+?):?\*{2,3}:?\s*(.+)$/) : null);
    if (specMatch) {
      mode = 'specialties';
      const sName = stripInlineMarkdown(specMatch[1]).replace(/:$/, '').trim();
      const sDesc = stripInlineMarkdown(specMatch[2]).trim();
      if (sName) {
        specialtyDetails.push({ name: sName, description: sDesc });
      }
      continue;
    }

    // 6. Nested sub-bullets inside Core Mechanics or Attune block
    if (mode === 'mechanics' && /^[*-]\s+/.test(trimmed)) {
      const cleanedBullet = stripInlineMarkdown(trimmed.replace(/^[*-]\s+/, '')).trim();
      if (cleanedBullet) mechanicBullets.push(cleanedBullet);
      continue;
    }

    // 7. Also capture top-level *Maintaining Focus / Setting the Save CR / Meta Perception / Touch Attacks* on Attune
    if (!mode && /^[*-]\s+\*\*(?:Maintaining Focus|Setting the Save CR|Meta Perception Track|Touch \/ Ray Attacks|Type)\b/i.test(trimmed)) {
      const cleanedBullet = stripInlineMarkdown(trimmed.replace(/^[*-]\s+/, '')).trim();
      if (cleanedBullet) mechanicBullets.push(cleanedBullet);
    }
  }

  const attrInfo = normalizeSkillAttribute(rawGovLine, fallbackAttr);
  const specialties = specialtyDetails.map((s) => s.name);
  const crBenchmarks = extractCrBenchmarks(mechanicBullets);

  const mechanicParts = [`Governing Ability: ${attrInfo.governing_attribute_detail || attrInfo.governing_attribute}`];
  if (mechanicBullets.length > 0) {
    mechanicParts.push(`Mechanics:\n${mechanicBullets.map((b) => `• ${b}`).join('\n')}`);
  }
  if (specialtyDetails.length > 0) {
    mechanicParts.push(
      `Specialties:\n${specialtyDetails.map((s) => `• ${s.name}: ${s.description}`).join('\n')}`
    );
  }
  const mechanic = mechanicParts.join('\n\n');

  const bodyLines = [`## ${displayTitle}`, ''];
  bodyLines.push(`- **Governing Ability (LAW-44):** ${attrInfo.governing_attribute_detail || attrInfo.governing_attribute}`);
  if (description) {
    bodyLines.push(`- **Description:** ${description}`);
  }
  if (mechanicBullets.length > 0) {
    bodyLines.push('- **Core Mechanics & Benchmark CRs:**');
    for (const b of mechanicBullets) {
      bodyLines.push(`  - ${b}`);
    }
  }
  if (specialtyDetails.length > 0) {
    bodyLines.push(`- **Canonical Specialties (${specialtyDetails.length}):**`);
    specialtyDetails.forEach((s, idx) => {
      bodyLines.push(`  ${idx + 1}. **${s.name}:** ${s.description}`);
    });
  }
  const fullText = bodyLines.join('\n').trim();

  return {
    governing_attribute: attrInfo.governing_attribute,
    governing_attribute_detail: attrInfo.governing_attribute_detail,
    baseAttr: attrInfo.baseAttr,
    description,
    mechanic,
    cr_benchmarks: crBenchmarks,
    specialties,
    specializations: specialties,
    specialty_details: specialtyDetails,
    body: fullText,
    full_text: fullText,
  };
}

function resolveLegacySkill(legacyByName, canonicalName, shortName) {
  return (
    legacyByName.get(String(canonicalName || '').toLowerCase().trim()) ||
    legacyByName.get(String(shortName || '').toLowerCase().trim()) ||
    null
  );
}

/**
 * Parses `#### <Focus> Focus` subsections inside a Section B `### <N>. <Discipline>` section of `1.07.Metaphysics.md`.
 */
function parseDisciplineFociFromRaw(discBodyMd = '', parentDisciplineName = '') {
  const unescaped = unescapeGdocMarkdown(discBodyMd);
  const foci = [];
  const re = /^####\s+\*{0,3}([^*\n]+)\s+Focus\*{0,3}\s*\r?\n([\s\S]*?)(?=^####\s+\*{0,3}|(?![\s\S]))/gim;
  let m;
  while ((m = re.exec(unescaped)) !== null) {
    const focusName = titleCaseWord(stripInlineMarkdown(m[1]).trim());
    const sectionText = m[2].trim();
    const lines = sectionText.split('\n').map((l) => l.trim()).filter(Boolean);

    const overviewParas = [];
    const mechBullets = [];
    const invocations = [];
    let currentInv = null;
    let inInvocations = false;

    for (const line of lines) {
      if (/^\*\s+\*\*Invocations\b/i.test(line)) {
        inInvocations = true;
        continue;
      }
      if (!inInvocations) {
        if (/^[*-]\s+/.test(line)) {
          mechBullets.push(stripInlineMarkdown(line.replace(/^[*-]\s+/, '')).trim());
        } else {
          overviewParas.push(stripInlineMarkdown(line));
        }
      } else {
        const invMatch = line.match(/^[*-]\s+\*\*([^:*]+?):?\*\*:?\s*(.+)$/);
        if (invMatch && !/^\*?Effect:?$/i.test(invMatch[1])) {
          currentInv = {
            name: stripInlineMarkdown(invMatch[1]).replace(/:$/, '').trim(),
            description: stripInlineMarkdown(invMatch[2]).trim(),
            effect: '',
          };
          invocations.push(currentInv);
          continue;
        }
        const effMatch = line.match(/^[*-]\s+\*Effect:\*\s*(.+)$/i);
        if (effMatch && currentInv) {
          currentInv.effect = stripInlineMarkdown(effMatch[1]).trim();
        }
      }
    }

    const description = overviewParas.join(' ').trim();
    const specialtyDetails = invocations.map((inv) => ({
      name: inv.name,
      description: inv.effect ? `${inv.description} Effect: ${inv.effect}` : inv.description,
    }));
    const specialties = specialtyDetails.map((s) => s.name);
    const mechanicParts = [
      `Parent Discipline: ${parentDisciplineName}`,
      'Governing Ability: Key Ability (WIS default, or INT / CHA by Awakened tradition)',
    ];
    if (mechBullets.length > 0) {
      mechanicParts.push(`Mechanics:\n${mechBullets.map((b) => `• ${b}`).join('\n')}`);
    }
    if (specialtyDetails.length > 0) {
      mechanicParts.push(
        `Canonical Invocations (${specialtyDetails.length}):\n${specialtyDetails.map((s) => `• ${s.name}: ${s.description}`).join('\n')}`
      );
    }
    const mechanic = mechanicParts.join('\n\n');

    const bodyLines = [`## ${focusName} (${parentDisciplineName} Focus)`, ''];
    if (description) bodyLines.push(description, '');
    bodyLines.push('- **Governing Ability (LAW-44):** Key Ability (WIS default, or INT / CHA by Awakened tradition)');
    bodyLines.push('- **Starting Focus Cap (LAW-15):** 2 x Personal Metafocus Level (Rank 6 at Baseline ML 3)');
    for (const b of mechBullets) bodyLines.push(`- ${b}`);
    if (specialtyDetails.length > 0) {
      bodyLines.push(`- **Canonical Invocations (${specialtyDetails.length}):**`);
      specialtyDetails.forEach((inv, idx) => {
        bodyLines.push(`  ${idx + 1}. **${inv.name}:** ${inv.description}`);
      });
    }
    const fullText = bodyLines.join('\n').trim();

    foci.push({
      name: focusName,
      parentDiscipline: parentDisciplineName,
      description,
      mechanic,
      specialties,
      specializations: specialties,
      specialty_details: specialtyDetails,
      body: fullText,
      full_text: fullText,
    });
  }
  return foci;
}

/**
 * Extracts the 88 Canonical Plane B skills from any Chapter 1.07 doc entry:
 * - 81 non-meta skills across 11 base docs
 * - 1 Attune + 6 Disciplines from `operator/skills/1.07.Metaphysics`
 */
export function extractCanonicalSkillsFromDoc(entry, legacyByName = new Map()) {
  const rawMd = entry?.text ?? entry?.rawMarkdown ?? '';
  const canonicalPath = entry?.meta?.canonical_path || '';
  if (!rawMd) return [];

  const cfg = BASE_SKILL_DOC_CONFIG[canonicalPath];
  if (cfg) {
    const ast = parseMarkdownAst(rawMd);
    const out = [];
    let currentCombatSubtype = cfg.defaultSubtype;

    for (const sec of ast.sections) {
      if (cfg.type === 'combat' && sec.level === 2) {
        if (/Archaic/i.test(sec.heading)) currentCombatSubtype = 'archaic';
        else if (/Modern/i.test(sec.heading)) currentCombatSubtype = 'modern';
        else if (/Advanced/i.test(sec.heading)) currentCombatSubtype = 'advanced';
      }

      if (sec.level !== cfg.hLevel) continue;
      if (!/^\d+\.\s+/.test(sec.heading)) continue;

      const { canonicalName, shortName, rawHeading } = normalizeCanonicalSkillName(sec.heading);
      const subtype = cfg.type === 'combat' ? currentCombatSubtype : cfg.defaultSubtype;
      const legacy = resolveLegacySkill(legacyByName, canonicalName, shortName);
      const details = extractSkillDetailsFromBlocks(sec.blocks, canonicalName, 'Intellect');

      out.push({
        id: slugifyId('skill', canonicalName),
        v5_id: legacy?.id || '',
        name: canonicalName,
        short_name: shortName,
        raw_heading: rawHeading,
        type: cfg.type,
        subtype,
        group: cfg.type,
        skill_category: cfg.macro,
        category: 'skills',
        trained_only: false,
        cp_per_rank: 1,
        creation_cap_rank: 11,
        max_base_rank: 20,
        max_specialized_rank: 30,
        ...details,
        keywords: legacy?.keywords || `${shortName.toLowerCase()}, ${cfg.type}, ${subtype}, skill`,
        negative_keywords: legacy?.negative_keywords || '',
        queue_id: entry.meta.queue_id,
        source_gdoc_id: entry.meta.gdoc_id,
        canonical_path: canonicalPath,
        visibility: 'public',
      });
    }
    return out;
  }

  if (canonicalPath === 'operator/skills/1.07.Metaphysics') {
    const out = [];
    const ast = parseMarkdownAst(rawMd);
    const attuneSec = ast.sections.find((s) => s.level === 3 && /^1\.\s+Attune\b/i.test(s.heading));
    if (attuneSec) {
      const legacyAttune = resolveLegacySkill(legacyByName, 'Attune', 'Attune');
      const details = extractSkillDetailsFromBlocks(attuneSec.blocks, 'Attune (The Channel)', 'Wisdom');
      out.push({
        id: 'skill_attune',
        v5_id: legacyAttune?.id || 'meta-attune',
        name: 'Attune',
        short_name: 'Attune',
        raw_heading: stripInlineMarkdown(attuneSec.heading).replace(/^\d+\.\s+/, ''),
        type: 'meta',
        subtype: 'core',
        group: 'meta',
        skill_category: 'Metafocus',
        category: 'skills',
        trained_only: false,
        cp_per_rank: 1,
        creation_cap_rank: 11,
        max_base_rank: 20,
        max_specialized_rank: 30,
        ...details,
        ...META_KEY_ABILITY_METADATA,
        keywords: legacyAttune?.keywords || 'attune, meta, channeling, metaphysics, perception, essence',
        negative_keywords: legacyAttune?.negative_keywords || '',
        queue_id: entry.meta.queue_id,
        source_gdoc_id: entry.meta.gdoc_id,
        canonical_path: canonicalPath,
        visibility: 'public',
      });
    }

    // Parse Section B Disciplines using raw heading slices so nested #### Focus headings stay grouped under their ### Discipline
    const unescaped = unescapeGdocMarkdown(rawMd);
    const secBMatch = unescaped.match(/^##\s+\*{0,3}Section B\b[\s\S]*?(?=^##\s+\*{0,3}Section C\b|(?![\s\S]))/im);
    const secBText = secBMatch ? secBMatch[0] : unescaped;
    const discRe = /^###\s+\*{0,3}(\d+)\.\s+([^*\n]+)\*{0,3}\s*\r?\n([\s\S]*?)(?=^###\s+\*{0,3}\d+\.|(?![\s\S]))/gm;
    let dm;
    while ((dm = discRe.exec(secBText)) !== null) {
      const discTitle = titleCaseWord(stripInlineMarkdown(dm[2]).trim());
      const discBodyMd = dm[3].trim();
      const discName = `Discipline: ${discTitle}`;

      const fociMatch = discBodyMd.match(/^\*\s+\*\*Foci:?\*\*:?\s*(.+)$/im);
      const keyConceptMatch = discBodyMd.match(/^\*\s+\*\*Key Concept:?\*\*:?\s*(.+)$/im);
      const fociList = fociMatch
        ? stripInlineMarkdown(fociMatch[1]).split(',').map((s) => titleCaseWord(s.trim())).filter(Boolean)
        : [];
      const keyConcept = keyConceptMatch ? stripInlineMarkdown(keyConceptMatch[1]).trim() : '';

      const fociDetails = parseDisciplineFociFromRaw(discBodyMd, discName);
      const specialtyDetails = fociDetails.flatMap((f) => [
        { name: `${f.name} Focus`, description: f.description },
        ...f.specialty_details,
      ]);
      const specialties = fociDetails.map((f) => f.name);
      const description = keyConcept
        ? `${keyConcept} Governing Foci: ${fociList.join(', ')}. Requires the Awakened Feature (Starting Focus Cap = 2 x Personal ML per LAW-15).`
        : `Metafocus Discipline governing Foci: ${fociList.join(', ')}.`;

      const mechanic = [
        'Governing Ability: Key Ability (Wisdom [WIS] default, or Intellect [INT] / Charisma [CHA] by Awakened tradition per LAW-44)',
        `Foci: ${fociList.join(', ')}`,
        'Base Potency (LAW-52): 1d8 + 1d8 per Base Discipline Stage (Novice 2d8, Trained 3d8, Expert 4d8, Master 5d8) + 1d8 per Invocation Rank (0 KP — Essence only per LAW-20)',
        `Focus Details:\n${fociDetails.map((f) => `• ${f.name}: ${f.description}`).join('\n')}`,
      ].join('\n\n');

      const fullTextLines = [
        `## ${discName}`,
        '',
        `- **Governing Ability (LAW-44):** Key Ability (WIS default, or INT / CHA by Awakened tradition)`,
        `- **Foci:** ${fociList.join(', ')}`,
        `- **Key Concept:** ${keyConcept}`,
        '- **Starting Focus Cap (LAW-15):** 2 x Personal Metafocus Level (Rank 6 at Baseline ML 3)',
      ];
      for (const f of fociDetails) {
        fullTextLines.push('', f.full_text);
      }
      const fullText = fullTextLines.join('\n').trim();

      out.push({
        id: slugifyId('skill', `meta_${discTitle}`),
        v5_id: `meta-${discTitle.toLowerCase()}`,
        name: discName,
        short_name: discTitle,
        raw_heading: dm[2].trim(),
        type: 'meta',
        subtype: 'discipline',
        group: 'meta',
        skill_category: 'Metafocus',
        category: 'skills',
        trained_only: true,
        foci: fociList,
        governing_attribute: 'Wisdom (WIS)',
        governing_attribute_detail: 'Key Ability (WIS default, or INT / CHA by Awakened tradition)',
        baseAttr: 'attr-wisdom',
        ...META_KEY_ABILITY_METADATA,
        cp_per_rank: 1,
        creation_cap_rank: 6,
        max_base_rank: 20,
        max_specialized_rank: 30,
        description,
        mechanic,
        cr_benchmarks: {},
        specialties,
        specializations: specialties,
        specialty_details: specialtyDetails,
        body: fullText,
        full_text: fullText,
        keywords: `${discTitle.toLowerCase()}, ${fociList.map((f) => f.toLowerCase()).join(', ')}, discipline, metaphysics, awakened`,
        negative_keywords: 'unawakened, mundane',
        queue_id: entry.meta.queue_id,
        source_gdoc_id: entry.meta.gdoc_id,
        canonical_path: canonicalPath,
        visibility: 'public',
      });
    }

    return out;
  }

  return [];
}

/**
 * Extracts the 12 individual Focus skill profiles (`Summoning`, `Teleport`, ..., `Sense`)
 * from `1.07.Metaphysics.md` Section B for hydrating all 94 local Foci-expanded tracks.
 */
export function extractMetaphysicsFociFromDoc(entry) {
  const rawMd = entry?.text ?? entry?.rawMarkdown ?? '';
  if (!rawMd) return [];

  const unescaped = unescapeGdocMarkdown(rawMd);
  const secBMatch = unescaped.match(/^##\s+\*{0,3}Section B\b[\s\S]*?(?=^##\s+\*{0,3}Section C\b|(?![\s\S]))/im);
  const secBText = secBMatch ? secBMatch[0] : unescaped;
  const discRe = /^###\s+\*{0,3}(\d+)\.\s+([^*\n]+)\*{0,3}\s*\r?\n([\s\S]*?)(?=^###\s+\*{0,3}\d+\.|(?![\s\S]))/gm;

  const out = [];
  let dm;
  while ((dm = discRe.exec(secBText)) !== null) {
    const discTitle = titleCaseWord(stripInlineMarkdown(dm[2]).trim());
    const discName = `Discipline: ${discTitle}`;
    const foci = parseDisciplineFociFromRaw(dm[3].trim(), discName);
    for (const f of foci) {
      out.push({
        ...f,
        id: `meta-${f.name.toLowerCase()}`,
        v6_id: slugifyId('skill', `meta_${discTitle}`),
        type: 'meta',
        subtype: 'discipline',
        group: 'meta',
        governing_attribute: 'Wisdom (WIS)',
        governing_attribute_detail: 'Key Ability (WIS default, or INT / CHA by Awakened tradition)',
        baseAttr: 'attr-wisdom',
        ...META_KEY_ABILITY_METADATA,
        trained_only: true,
        queue_id: entry?.meta?.queue_id || 'Q-206',
      });
    }
  }
  return out;
}
