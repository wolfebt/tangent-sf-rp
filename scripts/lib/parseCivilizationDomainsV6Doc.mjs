/**
 * @file parseCivilizationDomainsV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 17 Canonical Civilization Domains (TL 0-5)
 * in `docs/game_rules/architect/technology/core/99.Tech.CivilizationDomains.md` (queue Q-281),
 * plus aligned TL 0-5 companion progression spheres (`society_computation`, `society_synthetics`)
 * so all 19 `society_*` Development Fields have 100% populated SSOT v6.309 records (19 x 6 = 114).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculateCreditValue } from '../../src/engines/tangentEconEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

const DEFAULT_DOMAINS_DOC_PATH = path.join(
  PROJECT_ROOT,
  'docs',
  'game_rules',
  'architect',
  'technology',
  'core',
  '99.Tech.CivilizationDomains.md'
);

export const CANONICAL_17_DOMAIN_KEY_MAP = {
  1: { key: 'society_agriculture', label: 'Agriculture & Biosphere', shortTitle: 'Agriculture' },
  2: { key: 'society_architecture', label: 'Architecture', shortTitle: 'Architecture' },
  3: { key: 'society_biotechnology', label: 'Biotechnology', shortTitle: 'Biotechnology' },
  4: { key: 'society_commerce', label: 'Commerce & Exchange', shortTitle: 'Commerce' },
  5: { key: 'society_communication', label: 'Communication', shortTitle: 'Communication' },
  6: { key: 'society_devices', label: 'Devices & Electronics', shortTitle: 'Devices' },
  7: { key: 'society_education', label: 'Education', shortTitle: 'Education' },
  8: { key: 'society_energy', label: 'Energy', shortTitle: 'Energy' },
  9: { key: 'society_manufacturing', label: 'Manufacturing', shortTitle: 'Manufacturing' },
  10: { key: 'society_materials', label: 'Materials Science', shortTitle: 'Materials' },
  11: { key: 'society_medicine', label: 'Medicine', shortTitle: 'Medicine' },
  12: { key: 'society_meta_sciences', label: 'Meta Sciences & Resonance', shortTitle: 'Meta Sciences' },
  13: { key: 'society_science', label: 'Science', shortTitle: 'Science' },
  14: { key: 'society_society', label: 'Society & Governance', shortTitle: 'Society' },
  15: { key: 'society_synthetic_intelligence', label: 'Synthetic Intelligence', shortTitle: 'Synthetic Intelligence' },
  16: { key: 'society_transportation', label: 'Transportation', shortTitle: 'Transportation' },
  17: { key: 'society_weaponry', label: 'Weaponry', shortTitle: 'Weaponry' },
};

const TL_EUFT_CEILINGS = {
  0: { cr: 10, stage: 'Novice', pp: 'Tier 0 Handmade Tools (x1 PP)', era: 'Stone Age (Primitive / Pre-Industrial)' },
  1: { cr: 15, stage: 'Trained', pp: 'Tier 1 Foundry & Lathe Tools (x10 PP)', era: 'Metal Age (Industrial / Mechanical)' },
  2: { cr: 20, stage: 'Expert', pp: 'Tier 2 Robotic & 3D Print Tools (x50 PP)', era: 'Data Age (Digital / Information)' },
  3: { cr: 25, stage: 'Master', pp: 'Tier 3 Automated Factories (x200 PP; 10-worker pool)', era: 'Space Age (Stellar / Gate Era)' },
  4: { cr: 30, stage: 'Grand Master', pp: 'Tier 4 Nanoforges & Bio-Vats (x1,000 PP)', era: 'Stellar Age (Galactic / Warp Era)' },
  5: { cr: 35, stage: 'Pinnacle', pp: 'Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)', era: 'Galactic Age (Cosmic / Singularity)' },
};

const MODULE_DISPLAY_REPLACEMENTS = [
  [/\b99\.Planetary\.CivilizationAndEconomy\b/g, 'Planetary Civilization & Economy'],
  [/\b99\.Tech\.Architecture\.ForgeProtocol\b/g, 'Architecture Forge Protocol'],
  [/\b99\.Tech\.Augmentations\.Biological\b/g, 'Biological Augmentations'],
  [/\b99\.Tech\.Mecha\.AutomataAndGear\b/g, 'Automata & Gear Reference'],
  [/\b99\.Tech\.Weaponry\.Catalog\b/g, 'Weaponry Catalog'],
  [/\b99\.Metaphysics\.MetaTechMatrix\b/g, 'Meta-Tech Matrix'],
  [/\b02\.Economy\.UnifiedFieldTheory\b/g, 'Economatrix EUFT'],
  [/\b06\.AetheriumAndAetherite\b/g, 'Aetherium & Aetherite'],
  [/\b06\.PolyMatterAndPicotech\b/g, 'Polymatter & Picotech'],
  [/\b1\.08\.GeneralFeatures\.N_Z\b/g, 'General Features'],
  [/\b1\.08\.SkillFeatures\b/g, 'Skill Features'],
  [/\b1\.03\.Synthetics\b/g, 'Synthetics'],
];

export function cleanDomainProse(raw = '') {
  let text = String(raw || '')
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\\([()+&.#!\-_*[\]])/g, '$1')
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\(\s*Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
    .replace(/\bQ-\d{3}\b/g, '')
    .replace(/;\s*Limited\s*[—–-]\s*Note\s*\d+/gi, '');

  for (const [re, replacement] of MODULE_DISPLAY_REPLACEMENTS) {
    text = text.replace(re, replacement);
  }

  return text
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+,/g, ',')
    .replace(/\s+\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildDomainEntry({ sphereKey, sphereLabel, level, stageTitle, detailText }) {
  const ceiling = TL_EUFT_CEILINGS[level];
  const credits = calculateCreditValue(ceiling.cr);
  const crDisplay = level === 5 ? `CR ${ceiling.cr}+` : `CR ${ceiling.cr}`;
  const creditsDisplay = level === 5 ? `${credits.toLocaleString()}+ Cr` : `${credits.toLocaleString()} Cr`;
  const cleanTitle = cleanDomainProse(stageTitle).replace(/:+$/, '');
  const cleanDetail = cleanDomainProse(detailText);
  const name = `${sphereLabel} (Level ${level}: ${cleanTitle})`;
  const description = `Level ${level} (${cleanTitle}) in ${sphereLabel}: ${cleanDetail}`;
  const mechanic = `TL ${level} (${ceiling.era}) | Max Native Domain Item: ${crDisplay} ${ceiling.stage} (${creditsDisplay}) | Production Tier: ${ceiling.pp}`;
  const body = [
    `# ${name}`,
    '',
    `**Category:** ${sphereKey.replace(/_/g, ' ').toUpperCase()}`,
    `**Tech Level Ceiling:** ${mechanic}`,
    '',
    '## Progression Details',
    description,
  ].join('\n');

  return {
    id: `${sphereKey}_lvl_${level}`,
    category: sphereKey,
    sphere_key: sphereKey,
    domain_label: sphereLabel,
    name,
    level,
    tech_level: level,
    max_domain_cr: ceiling.cr,
    max_domain_credits: credits,
    description,
    mechanic,
    body,
    costs: { cp: 0, bp: 0, credits: 0, nodes: 0, sockets: 0, strain: 0, focus: 0, ap: 0 },
    modifiers: [],
    modifications: [],
    critical_details: { score: '', effect: [], success_effect: [], failure_effect: [] },
    sockets: { max: 0, used: 0, tier: 'Socket', allocated: [] },
    visibility: 'public',
  };
}

function buildCompanionComputationStages() {
  const specs = [
    [0, 'Abacus, Counting Rods & Mechanical Tables', 'Manual counting tokens, tide tables, astronomical calendars, and deterministic clockwork cam calculators with zero electronic processing.'],
    [1, 'Electro-Mechanical Tabulators & Relay Logic', 'Punched-card electromechanical sorters, vacuum-tube analog differential analyzers, and fixed wired-relay industrial controllers.'],
    [2, 'Solid-State Microprocessors & Digital Grids', 'Silicon integrated circuits, PR 0 Automata microcontrollers, personal terminals, fiber networks, and early neural pattern models.'],
    [3, 'Quantum Co-Processors & Algorithmic Cores', 'PR 1 Algorithmic Automata processors, compact holographic cyberdecks, encrypted FTL Gate routers, and tactical targeting consoles (INT Transposed base).'],
    [4, 'Neural-Linked Photonic & Mnemonic Matrices', 'PR 2 Heuristic Automata and wireless neural BCI decks powering cortical backups, Aetherite logic gates, and multi-domain planetary meshes.'],
    [5, 'Zero-Latency Quantum & Matrioshka Substrates', 'PR 4 Sovereign Persona cores and Polymatter quantum computation lattices running interstellar consensus networks at near-zero latency.'],
  ];
  return specs.map(([level, stageTitle, detailText]) =>
    buildDomainEntry({
      sphereKey: 'society_computation',
      sphereLabel: 'Computation & Processing',
      level,
      stageTitle,
      detailText,
    })
  );
}

function buildCompanionSyntheticsStages() {
  const specs = [
    [0, 'Wind-Up Automatons & Unpowered Golems', 'Artisanal articulated wooden or bronze figures and simple counterweight toys without autonomous cognition or industrial actuators.'],
    [1, 'Steam & Clockwork Analytical Chassis', 'Perforated-card loom automatons and steam-actuated factory armatures performing deterministic, strictly pre-scripted mechanical motion.'],
    [2, 'Reactive Robotics & PR 0 Drone Frames', 'Industrial assembly arms, autonomous ground rovers, and PR 0 Automata remote drones operating on sensor-response software with zero self-awareness.'],
    [3, 'Algorithmic Automata (PR 1) & Prosthetic Cyborgs', 'PR 1 Automata drones with tactical autonomy alongside cybernetic limb-replacement medicine; self-aware AI emergence remains nascent or legally restricted.'],
    [4, 'Heuristic Combat Units (PR 2) & Sentient AGI Synthetics (PR 3)', 'Non-sapient PR 2 Heuristic Automata labor/combat platforms coexist with fully sapient 150-CP PR 3 AGI Synthetics (Androids, Sentient Machines, Intellect Constructs) recognized in galactic law.'],
    [5, 'Polymatter Synthetic Ascension & Post-Scarcity Parity', 'Full morphic Polymatter synthetic chassis, PR 4 Persona companions, and equal civic parity between biological, trans-organic Re-Sleeved, and synthetic citizens.'],
  ];
  return specs.map(([level, stageTitle, detailText]) =>
    buildDomainEntry({
      sphereKey: 'society_synthetics',
      sphereLabel: 'Synthetics & Automata',
      level,
      stageTitle,
      detailText,
    })
  );
}

/**
 * Extracts all 19 `society_*` Development Fields (17 SSOT Civilization Domains + 2 companion spheres)
 * across TL 0-5 (114 entries total).
 */
export function extractAllCanonicalSocietySpheresFromDoc(rawText = null) {
  const text = rawText || fs.readFileSync(DEFAULT_DOMAINS_DOC_PATH, 'utf8');
  const lines = String(text || '').split(/\r?\n/);

  const spheres = {};
  let currentMeta = null;
  let currentStageMap = null;

  const flushDomain = () => {
    if (!currentMeta || !currentStageMap) return;
    const entries = [];
    for (let tl = 0; tl <= 5; tl++) {
      const stage = currentStageMap.get(tl);
      if (!stage) {
        throw new Error(`Missing TL ${tl} stage for domain ${currentMeta.key} in 99.Tech.CivilizationDomains.md`);
      }
      entries.push(
        buildDomainEntry({
          sphereKey: currentMeta.key,
          sphereLabel: currentMeta.label,
          level: tl,
          stageTitle: stage.title,
          detailText: stage.detail,
        })
      );
    }
    spheres[currentMeta.key] = entries;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^#\s+\*{0,2}III\./i.test(line)) break;

    const domainMatch = line.match(/^##\s+\*{0,2}(\d+)\\?\.\s+(.+?)\*{0,2}$/);
    if (domainMatch) {
      flushDomain();
      const num = Number(domainMatch[1]);
      currentMeta = CANONICAL_17_DOMAIN_KEY_MAP[num] || null;
      currentStageMap = currentMeta ? new Map() : null;
      continue;
    }

    if (!currentMeta || !currentStageMap) continue;

    // Parse Section II TL bullets: "* **TL 0 — Title:** Detail" or combined "TL 0 to TL 1" / "TL 2 (Early)" / "TL 2 (Late)"
    const bulletMatch = line.match(/^\*\s+\*\*([^*]+?):\*\*\s*(.+)$/);
    if (!bulletMatch) continue;
    const headingClean = cleanDomainProse(bulletMatch[1]);
    const detailClean = cleanDomainProse(bulletMatch[2]);

    const rangeMatch = headingClean.match(/^TL\s*0\s+to\s+TL\s*1\s*[—–-]\s*(.+)$/i);
    if (rangeMatch) {
      currentStageMap.set(0, {
        title: `${rangeMatch[1].trim()} (Pre-Electronic Baseline)`,
        detail: `TL 0 baseline with zero mechanical computing architecture; deterministic linkages have not yet emerged. (${detailClean})`,
      });
      currentStageMap.set(1, {
        title: rangeMatch[1].trim(),
        detail: detailClean,
      });
      continue;
    }

    const singleMatch = headingClean.match(/^TL\s*(\d)(?:\s*\((Early|Late)\))?\s*[—–-]\s*(.+)$/i);
    if (singleMatch) {
      const tl = Number(singleMatch[1]);
      const phase = singleMatch[2] ? singleMatch[2].trim() : '';
      const stageTitle = singleMatch[3].trim();
      const prev = currentStageMap.get(tl);
      if (!prev) {
        currentStageMap.set(tl, {
          title: phase ? `Reactive & Limited-Memory Automata (PR 0)` : stageTitle,
          detail: phase ? `${phase} TL ${tl} — ${stageTitle}: ${detailClean}` : detailClean,
        });
      } else {
        currentStageMap.set(tl, {
          title: `${prev.title.replace(/\s*\(PR 0\)$/, '')} (PR 0)`,
          detail: `${prev.detail} ${phase} TL ${tl} — ${stageTitle}: ${detailClean}`,
        });
      }
    }
  }
  flushDomain();

  spheres.society_computation = buildCompanionComputationStages();
  spheres.society_synthetics = buildCompanionSyntheticsStages();

  return spheres;
}
