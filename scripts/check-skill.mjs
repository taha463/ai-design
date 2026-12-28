#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skillDir = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const errors = [];

const skillMdPath = path.join(skillDir, 'SKILL.md');
if (!fs.existsSync(skillMdPath)) {
  console.error(`FAIL: Missing SKILL.md at ${skillMdPath}`);
  process.exit(1);
}

const md = fs.readFileSync(skillMdPath, 'utf8');
const fmMatch = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fmMatch) {
  errors.push('SKILL.md is missing YAML frontmatter.');
} else {
  const fm = fmMatch[1];
  if (!/^name:\s*[a-z0-9-]+/m.test(fm)) errors.push('Frontmatter missing valid lowercase hyphenated "name".');
  if (!/^description:\s*\S+/m.test(fm)) errors.push('Frontmatter missing "description".');
}

// Check all relative links in SKILL.md and references/*.md
const mdFiles = [skillMdPath];
const refsDir = path.join(skillDir, 'references');
if (fs.existsSync(refsDir)) {
  for (const f of fs.readdirSync(refsDir)) {
    if (f.endsWith('.md')) mdFiles.push(path.join(refsDir, f));
  }
}

for (const file of mdFiles) {
  const body = fs.readFileSync(file, 'utf8');
  const links = [...body.matchAll(/\[[^\]]+\]\((\.\.?\/[^)#]+)\)/g)];
  for (const m of links) {
    const resolved = path.resolve(path.dirname(file), m[1]);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken link in ${path.relative(skillDir, file)}: ${m[1]}`);
    }
  }
}

// Verify non-empty assets
const assetsDir = path.join(skillDir, 'assets');
if (!fs.existsSync(assetsDir)) {
  errors.push('Missing assets/ directory.');
} else {
  const imgs = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.webp'));
  if (imgs.length < 19) errors.push(`Expected at least 19 visual reference assets (6 Paper + 5 DO/DON'T + 8 Craft), found ${imgs.length}.`);
  for (const p of imgs) {
    const sz = fs.statSync(path.join(assetsDir, p)).size;
    if (sz === 0) errors.push(`Asset ${p} is empty (0 bytes).`);
  }
}

if (errors.length > 0) {
  console.error(`FAIL: ${errors.length} skill validation error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`PASS: Skill "${path.basename(skillDir)}" validated (${mdFiles.length} markdown files, all links and assets verified).`);
