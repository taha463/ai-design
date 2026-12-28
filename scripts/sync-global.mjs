#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const home = os.homedir();
const targets = [
  path.join(home, '.agent', 'skills', 'ai-design'),
  path.join(home, '.agents', 'skills', 'ai-design')
];

for (const dst of targets) {
  if (path.resolve(dst) === srcDir) continue;
  fs.mkdirSync(dst, { recursive: true });
  fs.cpSync(srcDir, dst, {
    recursive: true,
    force: true,
    filter: (p) => !p.split(path.sep).includes('.git')
  });
  console.log(`Synced -> ${dst}`);
}
