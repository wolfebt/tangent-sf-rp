import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELEMENT_TYPES } from '../src/pages/Foundry/ElementForge/elementSchemas.js';
import { generateCompleteFrameworkMarkdown } from '../src/services/elementIngestionFramework.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const workspaceRoot = path.resolve(repoRoot, '..');

const markdown = generateCompleteFrameworkMarkdown();

if (markdown.includes('$$')) {
  throw new Error('Generated framework markdown must not contain LaTeX $$ delimiters.');
}

for (const type of ELEMENT_TYPES) {
  if (!markdown.includes(`### 5.`) || !markdown.includes(type)) {
    throw new Error(`Missing canonical element type section for "${type}".`);
  }
}

const targets = [
  path.join(repoRoot, 'docs', 'ADE_ELEMENT_INGESTION_FRAMEWORK.md'),
  path.join(workspaceRoot, 'ELEMENTS.md')
];

for (const targetPath of targets) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, markdown, 'utf8');
  const stats = fs.statSync(targetPath);
  const lineCount = markdown.split('\n').length;
  console.log(`Wrote ${targetPath} (${stats.size} bytes, ${lineCount} lines, ${ELEMENT_TYPES.length} element types)`);
}
