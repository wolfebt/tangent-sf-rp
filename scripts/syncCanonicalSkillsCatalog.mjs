import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DEFAULT_SKILLS, ALL_CANONICAL_SKILLS } from '../src/data/skillsData.js';
import {
  BASE_SKILL_DOC_CONFIG,
  extractCanonicalSkillsFromDoc,
  extractMetaphysicsFociFromDoc,
} from './lib/parseSkillV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const gameRulesDir = path.join(projectRoot, 'docs', 'game_rules');
const skillsDataPath = path.join(projectRoot, 'src', 'data', 'skillsData.js');
const omnicortexSkillsDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'skills');

const DOC_QUEUE_IDS = {
  'operator/skills/1.07.Physical': 'Q-194',
  'operator/skills/1.07.Mental.Core': 'Q-195',
  'operator/skills/1.07.Mental.Knowledge': 'Q-196',
  'operator/skills/1.07.Mental.Knowledge.N_T': 'Q-197',
  'operator/skills/1.07.Mental.Vocation.A_C': 'Q-199',
  'operator/skills/1.07.Mental.Vocation.C_G': 'Q-200',
  'operator/skills/1.07.Mental.Vocation.H_W': 'Q-201',
  'operator/skills/1.07.Social.Expression': 'Q-202',
  'operator/skills/1.07.Social.Expression.O_W': 'Q-203',
  'operator/skills/1.07.Social.Manipulation': 'Q-204',
  'operator/skills/1.07.Combat': 'Q-205',
  'operator/skills/1.07.Metaphysics': 'Q-206',
};

const legacyByName = new Map();
for (const s of ALL_CANONICAL_SKILLS || []) {
  if (s?.name) {
    legacyByName.set(String(s.name).toLowerCase().trim(), s);
  }
}

const v6ByShortName = new Map();
const docPaths = [...Object.keys(BASE_SKILL_DOC_CONFIG), 'operator/skills/1.07.Metaphysics'];

for (const canonicalPath of docPaths) {
  const fullPath = path.join(gameRulesDir, `${canonicalPath}.md`);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing SSOT v6.309 skill module: ${fullPath}`);
  }
  const entry = {
    meta: {
      canonical_path: canonicalPath,
      queue_id: DOC_QUEUE_IDS[canonicalPath] || '',
      gdoc_id: '',
    },
    text: fs.readFileSync(fullPath, 'utf8'),
  };

  for (const parsed of extractCanonicalSkillsFromDoc(entry, legacyByName)) {
    if (parsed.subtype !== 'discipline') {
      v6ByShortName.set(String(parsed.short_name || parsed.name).toLowerCase().trim(), parsed);
    }
  }

  if (canonicalPath === 'operator/skills/1.07.Metaphysics') {
    for (const focus of extractMetaphysicsFociFromDoc(entry)) {
      v6ByShortName.set(String(focus.name).toLowerCase().trim(), focus);
    }
  }
}

const DEPRECATED_SKILL_IDS = new Set(['physical-endurance', 'mental-arcane']);

for (const groupKey of Object.keys(DEFAULT_SKILLS)) {
  for (const subgroup of DEFAULT_SKILLS[groupKey]) {
    subgroup.skills = subgroup.skills.filter((s) => !DEPRECATED_SKILL_IDS.has(s.id));
  }
}

let matchedCount = 0;
let totalCanonicalCount = 0;

for (const groupKey of Object.keys(DEFAULT_SKILLS)) {
  for (const subgroup of DEFAULT_SKILLS[groupKey]) {
    const subgroupSubtype = (subgroup.title || 'core').toLowerCase().trim();
    for (const skill of subgroup.skills) {
      totalCanonicalCount++;
      const lookupKey = String(skill.name || '').toLowerCase().trim();
      const v6 = v6ByShortName.get(lookupKey);
      if (!v6) {
        throw new Error(`No SSOT v6.309 match found for canonical skill '${skill.name}' (${skill.id})`);
      }

      matchedCount++;
      skill.v6_id = v6.id || v6.v6_id || `skill_${lookupKey}`;
      skill.type = skill.group;
      skill.subtype = v6.subtype || subgroupSubtype;
      skill.category = 'skills';
      if (v6.skill_category) skill.skill_category = v6.skill_category;
      skill.governing_attribute = v6.governing_attribute;
      skill.governing_attribute_detail = v6.governing_attribute_detail;
      skill.baseAttr = v6.baseAttr || skill.baseAttr;
      if (Array.isArray(v6.allowed_attributes)) {
        skill.allowed_attributes = v6.allowed_attributes;
        skill.governing_attribute_options = v6.governing_attribute_options;
        skill.alternate_attributes = v6.alternate_attributes;
      } else {
        delete skill.allowed_attributes;
        delete skill.governing_attribute_options;
        delete skill.alternate_attributes;
      }
      skill.trained_only = Boolean(v6.trained_only);
      const normalizeLaw59SkillProse = (txt) => (typeof txt === 'string'
        ? txt.replace(
            /\(40 CP = 15 CP Form \+ 25 CP Function, \+10 CP per extra rank in 99\.Companion\.FormPackages and 1\.08\.GeneralFeatures\)/g,
            '(Capacity = 40 CP x Stage per LAW-59 in 99. MODULAR COMPANION MATRIX, 99.Companion.FormPackages Q-267, and 1.08.SpecialFeatures)'
          )
        : txt);
      skill.description = normalizeLaw59SkillProse(v6.description);
      skill.mechanic = normalizeLaw59SkillProse(v6.mechanic);
      skill.cr_benchmarks = v6.cr_benchmarks || {};
      skill.specialties = v6.specialties;
      skill.specializations = v6.specializations || v6.specialties;
      skill.specialty_details = v6.specialty_details;
      skill.body = normalizeLaw59SkillProse(v6.body || v6.full_text);
      skill.full_text = normalizeLaw59SkillProse(v6.full_text);
      if (v6.parentDiscipline) skill.parent_discipline = v6.parentDiscipline;
      if (v6.queue_id) skill.queue_id = v6.queue_id;
    }
  }
}

console.log(`Matched and hydrated ${matchedCount} / ${totalCanonicalCount} canonical skill tracks from v6.309 SSOT.`);

// Rewrite src/data/skillsData.js preserving all exports and helper functions
const currentSkillsFile = fs.readFileSync(skillsDataPath, 'utf8');
const exportDefaultIdx = currentSkillsFile.indexOf('export const DEFAULT_SKILLS =');
const afterDefaultSkillsIdx = currentSkillsFile.indexOf('export const METAPHYSICAL_DISCIPLINES');

if (exportDefaultIdx === -1 || afterDefaultSkillsIdx === -1) {
  throw new Error('Could not locate DEFAULT_SKILLS boundaries in src/data/skillsData.js');
}

const newDefaultSkillsBlock = `export const DEFAULT_SKILLS = ${JSON.stringify(DEFAULT_SKILLS, null, 2)};\n\n/**\n * Canonical 6 Metaphysical Disciplines and their associated skills\n */\n`;
const updatedSkillsFile =
  currentSkillsFile.slice(0, exportDefaultIdx) +
  newDefaultSkillsBlock +
  currentSkillsFile.slice(afterDefaultSkillsIdx);

fs.writeFileSync(skillsDataPath, updatedSkillsFile, 'utf8');
console.log(`Updated ${skillsDataPath} (${(fs.statSync(skillsDataPath).size / 1024).toFixed(1)} KB)`);

// Remove deprecated skill markdown files if present
for (const depId of DEPRECATED_SKILL_IDS) {
  const depPath = path.join(omnicortexSkillsDir, `${depId}.md`);
  if (fs.existsSync(depPath)) {
    fs.unlinkSync(depPath);
  }
}

// Update all 94 canonical markdown files in src/data/omnicortex/skills/*.md
for (const groupKey of Object.keys(DEFAULT_SKILLS)) {
  for (const subgroup of DEFAULT_SKILLS[groupKey]) {
    for (const skill of subgroup.skills) {
      const mdPath = path.join(omnicortexSkillsDir, `${skill.id}.md`);
      const specYaml =
        skill.specialty_details && skill.specialty_details.length > 0
          ? skill.specialty_details
              .map((s) => `  - "${(s.description ? `${s.name}: ${s.description}` : s.name).replace(/"/g, '\\"')}"`)
              .join('\n')
          : (skill.specialties || []).map((s) => `  - "${s.replace(/"/g, '\\"')}"`).join('\n');

      const altYaml =
        Array.isArray(skill.governing_attribute_options) && skill.governing_attribute_options.length > 0
          ? `governing_attribute_options:\n${skill.governing_attribute_options.map((opt) => `  - "${opt.replace(/"/g, '\\"')}"`).join('\n')}\n`
          : '';

      const mdContent = `---
id: ${skill.id}
v6_id: ${skill.v6_id}
name: "${skill.name.replace(/"/g, '\\"')}"
type: ${skill.type || skill.group}
subtype: "${(skill.subtype || subgroup.title || 'core').toLowerCase()}"
category: skills
governing_attribute: "${(skill.governing_attribute || '').replace(/"/g, '\\"')}"
${altYaml}description: "${(skill.description || '').replace(/"/g, '\\"')}"
specialties:
${specYaml || '  []'}
keywords: "${(skill.keywords || '').replace(/"/g, '\\"')}"
negative_keywords: "${(skill.negative_keywords || '').replace(/"/g, '\\"')}"
---

${skill.full_text || skill.body || `# ${skill.name}\n\n${skill.description}`}
`;
      fs.writeFileSync(mdPath, mdContent, 'utf8');
    }
  }
}
console.log(`Updated ${matchedCount} canonical skill markdown files in ${omnicortexSkillsDir}`);
