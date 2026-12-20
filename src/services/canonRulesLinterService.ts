/**
 * @file canonRulesLinterService.ts
 * @description Live Tangent SF RP v6 Canonical Rules Drift Linter for Scenario prose & Element schemas.
 * Detects legacy d20 checks, Action Point terminology, synthetic Structure vs Vitality drift,
 * out-of-bounds TL/ML ratings, creation skill cap violations, and broken [[Wiki Links]].
 */

export type CanonLintSeverity = 'error' | 'warning' | 'info';

export interface CanonLintDiagnostic {
  id: string;
  ruleCode:
    | 'NO_D20_RESOLUTION'
    | 'NO_ACTION_POINTS'
    | 'NO_5E_TERMINOLOGY'
    | 'NO_LEGACY_DC'
    | 'NO_LEGACY_BP'
    | 'NO_LEGACY_ATTRIBUTES'
    | 'NO_RETIRED_SKILLS'
    | 'NO_LEGACY_VISUAL_TERMS'
    | 'NO_LATEX_OR_DOLLAR'
    | 'NO_LEGACY_COMPANION_SPLIT'
    | 'NO_LEGACY_FORGE_MATH'
    | 'NO_LEGACY_LAW61_SCALING'
    | 'NO_LEGACY_LAW62_MATERIALS'
    | 'SYNTHETIC_STRUCTURE_CANON'
    | 'ORGANIC_BASELINE_VITALS'
    | 'TECH_LEVEL_BOUNDS'
    | 'META_LEVEL_BOUNDS'
    | 'SKILL_RANK_CAP'
    | 'UNRESOLVED_WIKI_LINK';
  severity: CanonLintSeverity;
  message: string;
  suggestion: string;
  matchText?: string;
  autoFixReplacement?: string;
}

const SAFE_AP_CONTEXT_RE =
  /\b(?:DR\s*\d+\s*[/|,-]\s*AP\s*\d+|AP\s*\d+|Armor\s+Penetration|Award\s+Points|\d+\s*AP\s+(?:penetration|piercing|ammo|round|rounds|shell|shells|slug|slugs))\b/gi;

function maskSafeApTokens(raw: string): string {
  return raw.replace(SAFE_AP_CONTEXT_RE, (m) => '\u0000'.repeat(m.length));
}

export interface CanonLintInput {
  text?: string;
  element?: Record<string, any> | null;
  knownTitles?: string[];
  isCreationPhase?: boolean;
}

export function lintCanonContent(input: CanonLintInput): CanonLintDiagnostic[] {
  const diagnostics: CanonLintDiagnostic[] = [];
  const rawText = String(input.text || '');
  const plainText = rawText.replace(/<[^>]+>/g, ' ');

  // 1. Legacy d20 references -> 2d10 Dual Resolution
  const d20Match = plainText.match(/\b(?:1d20|d20)\b/i);
  if (d20Match) {
    diagnostics.push({
      id: `lint_d20_${diagnostics.length}`,
      ruleCode: 'NO_D20_RESOLUTION',
      severity: 'error',
      message: `Detected non-canonical dice token "${d20Match[0]}". Tangent v6 strictly uses 2d10 Dual Resolution.`,
      suggestion: 'Replace d20 checks with 2d10 + Modifier vs CR/Defense.',
      matchText: d20Match[0],
      autoFixReplacement: '2d10'
    });
  }

  // 2. Legacy Action Points / AP cost terminology -> Skill Tier Action Economy
  // Ignore Armor Penetration ("DR 6 / AP 4", "AP 4", "Armor Penetration") and "Award Points"
  const maskedForAp = maskSafeApTokens(plainText);
  const apMatch = maskedForAp.match(/\b(\d+\s*AP|Action Points?)\b/i);
  if (apMatch) {
    diagnostics.push({
      id: `lint_ap_${diagnostics.length}`,
      ruleCode: 'NO_ACTION_POINTS',
      severity: 'warning',
      message: `Detected legacy Action Point phrase "${apMatch[0]}". Tangent v6 uses Skill Tier Action Economy.`,
      suggestion: 'Express action budget via Skill Stage (Trained/Veteran/Master Actions).',
      matchText: apMatch[0],
      autoFixReplacement: 'Action Tier'
    });
  }

  // 2b. Non-canonical 5e terminology -> Tangent v6 Skill Actions / Focus
  const dnd5eMatch = plainText.match(/\b(bonus\s+actions?|legendary\s+actions?|proficiency\s+bonus|spell\s+slots?)\b/i);
  if (dnd5eMatch) {
    diagnostics.push({
      id: `lint_5e_${diagnostics.length}`,
      ruleCode: 'NO_5E_TERMINOLOGY',
      severity: 'warning',
      message: `Detected non-Tangent 5e term "${dnd5eMatch[0]}". Tangent v6 uses Skill Actions & Metaphysics Focus.`,
      suggestion: 'Replace 5e mechanics with Tangent v6 Skill Actions or Resonance cost.',
      matchText: dnd5eMatch[0],
      autoFixReplacement: 'Skill Action'
    });
  }

  // 2c. Legacy DC -> Challenge Rating (CR)
  const dcMatch = plainText.match(/\b(?:Save|Defense|Crafting|Cost|Target|Hazard)\s+DC\b|\bDC\s*\d+\b/i);
  if (dcMatch) {
    diagnostics.push({
      id: `lint_dc_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_DC',
      severity: 'error',
      message: `Detected legacy DC term "${dcMatch[0]}". Tangent v6 uses Challenge Rating (CR).`,
      suggestion: 'Replace DC with CR.',
      matchText: dcMatch[0],
      autoFixReplacement: 'CR'
    });
  }

  // 2d. Legacy BP / Build Points -> Character Points (CP)
  const bpMatch = plainText.match(/\b(?:\d+\s*BP|Build\s+Points?)\b/i);
  if (bpMatch) {
    diagnostics.push({
      id: `lint_bp_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_BP',
      severity: 'warning',
      message: `Detected legacy Build Points token "${bpMatch[0]}". Tangent v6 uses Character Points (CP).`,
      suggestion: 'Replace BP / Build Points with CP.',
      matchText: bpMatch[0],
      autoFixReplacement: 'CP'
    });
  }

  // 2e. Legacy Attribute Names/Codes -> STR/AGI/STA/INT/WIS/CHA
  const attrMatch = plainText.match(/\b(?:Constitution|Dexterity)\b|\b(?:MGT|FOC|RES|INS|CON|DEX)\b/);
  if (attrMatch) {
    diagnostics.push({
      id: `lint_attr_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_ATTRIBUTES',
      severity: 'warning',
      message: `Detected non-canonical attribute token "${attrMatch[0]}". Use STR, AGI, STA, INT, WIS, CHA.`,
      suggestion: 'Map Constitution -> STA, Dexterity -> AGI, MGT/FOC/RES/INS -> STR/INT/WIS/CHA.',
      matchText: attrMatch[0]
    });
  }

  // 2f. Retired Skill Names -> 1.07 Canonical Skills
  const retiredSkillMatch = plainText.match(/\b(?:Animal\s+Handling|Subterfuge|Thievery)\b/i);
  if (retiredSkillMatch) {
    diagnostics.push({
      id: `lint_skill_retired_${diagnostics.length}`,
      ruleCode: 'NO_RETIRED_SKILLS',
      severity: 'warning',
      message: `Detected retired skill "${retiredSkillMatch[0]}". Use canonical 1.07 SKILLS tracks.`,
      suggestion: 'Use Vocation (Handler) / Knowledge (Survival), Stealth / Bluff, or Legerdemain / Knowledge (Sabotage) alongside Core Mental Medicine & Technology.',
      matchText: retiredSkillMatch[0]
    });
  }

  // 2g. Legacy Visual Tokens -> 00.03 Tri-Modal HI-FI (LAW-42 Rev. 2, LAW-55 retired)
  const visualMatch = plainText.match(/\b(?:CRISP|photorealistic|hyper-realistic|4k\s+raw\s+imagery|8k|16k)\b/i);
  if (visualMatch) {
    diagnostics.push({
      id: `lint_visual_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_VISUAL_TERMS',
      severity: 'warning',
      message: `Detected retired visual directive "${visualMatch[0]}". Use 00.03 Tri-Modal HI-FI (HI-FI INK default, HI-FI SKETCH, HI-FI CHROMA).`,
      suggestion: 'Replace retired CRISP or 4k/8k/16k resolution tags with HI-FI INK / HI-FI SKETCH / HI-FI CHROMA and lowercase void black.',
      matchText: visualMatch[0]
    });
  }

  // 2h. LaTeX delimiters or $ currency -> Plain-text Markdown & Credits (Ꞓ)
  const latexOrDollarMatch = plainText.match(/\$\$|\\text\{|\$\d+/);
  if (latexOrDollarMatch) {
    diagnostics.push({
      id: `lint_latex_${diagnostics.length}`,
      ruleCode: 'NO_LATEX_OR_DOLLAR',
      severity: 'warning',
      message: `Detected LaTeX delimiter or $ currency symbol ("${latexOrDollarMatch[0]}"). Tangent docs require 100% plain-text Markdown and Credits (Ꞓ).`,
      suggestion: 'Convert LaTeX formulas to plain text and replace $ currency with Credits (Ꞓ) / Ꞓ / MꞒ / BꞒ.',
      matchText: latexOrDollarMatch[0]
    });
  }

  // 2i. Rule 13 / LAW-59 Retired Companion Split & Drifted Size Names
  const legacyCompanionMatch = plainText.match(/\b(?:15\s+CP\s+Form\s*\+\s*25\s+CP\s+Function|Super\s+Colossal)\b/i);
  if (legacyCompanionMatch) {
    diagnostics.push({
      id: `lint_law59_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_COMPANION_SPLIT',
      severity: 'warning',
      message: `Detected retired LAW-59 phrase "${legacyCompanionMatch[0]}". Companions use 40 CP x Stage Companion Capacity on the Unified Species Engine (and "Super Gargantuan" / "Mega Colossal" sizes).`,
      suggestion: 'Use 40 CP x Stage Companion Capacity and canonical 14-tier Size names (Super Gargantuan / Mega Colossal).',
      matchText: legacyCompanionMatch[0]
    });
  }

  // 2j. Rule 14 / LAW-60 Retired Shield MP (2x Field DR) & TL X
  const legacyForgeMatch = plainText.match(/\b(?:2\s*[x×*]\s*Field\s*DR|TL\s*X)\b/i);
  if (legacyForgeMatch) {
    diagnostics.push({
      id: `lint_law60_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_FORGE_MATH',
      severity: 'warning',
      message: `Detected retired LAW-60 token "${legacyForgeMatch[0]}". Force Fields strictly use MP = 5 x Field DR and Precursor Tech uses TL 6.`,
      suggestion: 'Replace 2x Field DR with MP = 5 x Field DR and replace TL X with TL 6.',
      matchText: legacyForgeMatch[0]
    });
  }

  // 2k. Rule 15 / LAW-61 Thermal Lance Base Pen 8 drift
  const legacyLaw61Match = plainText.match(/Thermal\s+Lance[^.\n]{0,80}\bPen(?:etration)?\s*[:=]?\s*8\b/i);
  if (legacyLaw61Match) {
    diagnostics.push({
      id: `lint_law61_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_LAW61_SCALING',
      severity: 'warning',
      message: `Detected retired LAW-61 value "${legacyLaw61Match[0]}". Thermal Lance is unified to Base Pen 10 (x Scale Multiplier).`,
      suggestion: 'Update Thermal Lance Base Penetration to 10 (multiplied linearly by Scale Multiplier on Tier 2 platforms).',
      matchText: legacyLaw61Match[0]
    });
  }

  // 2l. Rule 16 / LAW-62 & LAW-36 Trademarked Kevlar / Vulcan Minigun drift
  const legacyLaw62Match = plainText.match(/\b(?:Kevlar|Vulcan\s+(?:Minigun|Cannon|Autocannon))\b/i);
  if (legacyLaw62Match) {
    diagnostics.push({
      id: `lint_law62_${diagnostics.length}`,
      ruleCode: 'NO_LEGACY_LAW62_MATERIALS',
      severity: 'warning',
      message: `Detected trademarked term "${legacyLaw62Match[0]}" prohibited under LAW-36 / LAW-62.`,
      suggestion: 'Replace Kevlar with Aramid Ballistic Weave, Scalar (Dracon Dynasty layered mini-scales), or Nanofiber (Syndicate micro-hexagon overlapping scale weave), and Vulcan Minigun with Rotary Autocannon.',
      matchText: legacyLaw62Match[0]
    });
  }

  // 3. Unresolved [[Wiki Links]]
  if (Array.isArray(input.knownTitles) && input.knownTitles.length > 0 && plainText.includes('[[')) {
    const normalizedTitles = new Set(input.knownTitles.map((t) => String(t).trim().toLowerCase()));
    const linkMatches = plainText.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g);
    for (const m of linkMatches) {
      const target = String(m[1] || '').trim();
      if (target && !normalizedTitles.has(target.toLowerCase())) {
        diagnostics.push({
          id: `lint_wiki_${target}_${diagnostics.length}`,
          ruleCode: 'UNRESOLVED_WIKI_LINK',
          severity: 'info',
          message: `Unlinked reference [[${target}]] does not match any Element in the active catalog.`,
          suggestion: `Create a Story Element titled "${target}" or fix spelling.`,
          matchText: m[0]
        });
      }
    }
  }

  // 4. Structured Element Mechanical Canon Checks
  const elem = input.element;
  if (elem && typeof elem === 'object') {
    const fields = elem.fields || {};
    const species = String(fields.species || fields['char-species'] || elem.species || '').toLowerCase();
    const isSynthetic = Boolean(
      fields.is_synthetic ||
        fields.isSynthetic ||
        fields.physiology === 'Synthetic' ||
        elem.is_synthetic ||
        elem.isSynthetic ||
        species.includes('synthetic') ||
        species.includes('android') ||
        species.includes('automaton') ||
        species.includes('mecha')
    );

    if (isSynthetic) {
      const structure = Number(fields.structure ?? fields.structurePoints ?? fields.base_structure ?? elem.base_structure ?? 0);
      const vitality = Number(fields.vitality ?? fields.base_vitality ?? 0);
      if (vitality > 0 || (structure > 0 && structure < 60)) {
        diagnostics.push({
          id: `lint_synth_${diagnostics.length}`,
          ruleCode: 'SYNTHETIC_STRUCTURE_CANON',
          severity: 'warning',
          message: 'Synthetic entities combine Vitality + Health into a 60+ Structure Point (SP) pool with 0 Vitality.',
          suggestion: 'Set Vitality to 0 and baseline Structure to at least 60 SP.'
        });
      }
    } else if (elem.type === 'Persona') {
      const vit = fields.vitality ?? fields.base_vitality;
      const hp = fields.health ?? fields.base_health;
      if ((vit !== undefined && Number(vit) > 0 && Number(vit) < 30) || (hp !== undefined && Number(hp) > 0 && Number(hp) < 30)) {
        diagnostics.push({
          id: `lint_org_${diagnostics.length}`,
          ruleCode: 'ORGANIC_BASELINE_VITALS',
          severity: 'info',
          message: 'Standard Tangent v6 Organic Personas initialize with 30 Vitality / 30 Health (+5 per 1 CP).',
          suggestion: 'Confirm lower pool values are intentional for sub-medium/frail NPCs.'
        });
      }
    }

    const rawTl = fields['tech-level'] ?? fields.tech_level ?? fields.techLevel ?? elem.tech_level;
    if (rawTl !== undefined && rawTl !== '') {
      const tlNum = Number(String(rawTl).replace(/[^0-9.-]/g, ''));
      if (Number.isFinite(tlNum) && (tlNum < 0 || tlNum > 5)) {
        diagnostics.push({
          id: `lint_tl_${diagnostics.length}`,
          ruleCode: 'TECH_LEVEL_BOUNDS',
          severity: 'error',
          message: `Tech Level TL-${tlNum} is outside canonical TL 0–5 bounds.`,
          suggestion: 'Clamp Tech Level between TL 0 (Archaic) and TL 5 (Theoretical).'
        });
      }
    }

    const rawMl = fields['meta-level'] ?? fields.meta_level ?? fields.metaLevel ?? elem.meta_level;
    if (rawMl !== undefined && rawMl !== '') {
      const mlNum = Number(String(rawMl).replace(/[^0-9.-]/g, ''));
      if (Number.isFinite(mlNum) && (mlNum < 0 || mlNum > 5)) {
        diagnostics.push({
          id: `lint_ml_${diagnostics.length}`,
          ruleCode: 'META_LEVEL_BOUNDS',
          severity: 'error',
          message: `Meta Level ML-${mlNum} is outside canonical ML 0–5 bounds.`,
          suggestion: 'Clamp Meta Level between ML 0 (Null) and ML 5 (Ascendant).'
        });
      }
    }

    const skills = (fields.skills || elem.skills || {}) as Record<string, any>;
    const maxAllowedRank = input.isCreationPhase ? 11 : 30;
    for (const [skillName, rawVal] of Object.entries(skills)) {
      const rank = Number(rawVal);
      if (Number.isFinite(rank) && rank > maxAllowedRank) {
        diagnostics.push({
          id: `lint_skill_${skillName}_${diagnostics.length}`,
          ruleCode: 'SKILL_RANK_CAP',
          severity: 'warning',
          message: `Skill "${skillName}" rank ${rank} exceeds ${input.isCreationPhase ? 'creation cap (11)' : 'maximum cap (30)'}.`,
          suggestion: `Reduce "${skillName}" rank to <= ${maxAllowedRank}.`
        });
      }
    }
  }

  return diagnostics;
}

export function applyAutoFix(text: string, diagnostic: CanonLintDiagnostic): string {
  if (!diagnostic.autoFixReplacement) return text;
  if (diagnostic.ruleCode === 'NO_D20_RESOLUTION') {
    return String(text || '').replace(/\b(?:1d20|d20)\b/gi, diagnostic.autoFixReplacement);
  }
  if (diagnostic.ruleCode === 'NO_ACTION_POINTS') {
    const src = String(text || '');
    const masked = maskSafeApTokens(src);
    let out = '';
    let last = 0;
    for (const m of masked.matchAll(/\b(\d+\s*AP|Action Points?)\b/gi)) {
      const idx = m.index ?? 0;
      out += src.slice(last, idx) + diagnostic.autoFixReplacement;
      last = idx + m[0].length;
    }
    return out + src.slice(last);
  }
  if (diagnostic.ruleCode === 'NO_5E_TERMINOLOGY') {
    return String(text || '').replace(
      /\b(bonus\s+actions?|legendary\s+actions?|proficiency\s+bonus|spell\s+slots?)\b/gi,
      diagnostic.autoFixReplacement
    );
  }
  if (diagnostic.ruleCode === 'NO_LEGACY_DC') {
    return String(text || '').replace(
      /\b((?:Save|Defense|Crafting|Cost|Target|Hazard)\s+)DC\b|\bDC(\s*\d+)\b/gi,
      (_, prefix, num) => (prefix ? `${prefix}${diagnostic.autoFixReplacement}` : `${diagnostic.autoFixReplacement}${num || ''}`)
    );
  }
  if (diagnostic.ruleCode === 'NO_LEGACY_BP') {
    return String(text || '').replace(/\b((\d+\s*)BP|Build\s+Points?)\b/gi, (_, __, numPrefix) =>
      numPrefix ? `${numPrefix}${diagnostic.autoFixReplacement}` : diagnostic.autoFixReplacement || 'CP'
    );
  }
  return text;
}
