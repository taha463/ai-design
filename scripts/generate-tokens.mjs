#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateDesignSystem } from './check-design-system.mjs';

function kebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}
export function generateTokensCss(ds) {
  const lines = [
    `/* Generated tokens for ${ds.brand.name} — do not mix with other brands */`,
    ':root {'
  ];

  lines.push('  /* Named Colour Roles */');
  for (const [role, def] of Object.entries(ds.colors.roles)) {
    lines.push(`  --color-${kebab(role)}: ${def.value};`);
  }

  lines.push('');
  lines.push('  /* Typography */');
  const hFallback = ds.typography.headingFont.fallback || 'serif';
  const bFallback = ds.typography.bodyFont.fallback || 'sans-serif';
  lines.push(`  --font-heading: "${ds.typography.headingFont.family}", ${hFallback};`);
  lines.push(`  --font-body: "${ds.typography.bodyFont.family}", ${bFallback};`);
  if (ds.typography.monoFont?.family) {
    lines.push(`  --font-mono: "${ds.typography.monoFont.family}", ui-monospace, monospace;`);
  } else {
    lines.push('  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;');
  }

  lines.push('');
  lines.push('  /* 5-Step Font Size Scale */');
  for (const [step, cfg] of Object.entries(ds.fontSizes)) {
    lines.push(`  --text-${kebab(step)}: ${cfg.size};`);
    lines.push(`  --leading-${kebab(step)}: ${cfg.lineHeight};`);
    if (cfg.letterSpacing) {
      lines.push(`  --tracking-${kebab(step)}: ${cfg.letterSpacing};`);
    }
  }

  lines.push('');
  lines.push('  /* Single Spacing Scale & Single Corner Radius */');
  ds.spacing.scale.forEach((val, idx) => {
    lines.push(`  --space-${idx + 1}: ${val};`);
  });
  lines.push(`  --radius-base: ${ds.spacing.cornerRadius};`);

  lines.push('');
  lines.push('  /* Brand Motion Tokens */');
  const brandEasing = ds.craft?.motionLanguage?.easing || 'cubic-bezier(0.22, 1, 0.36, 1)';
  lines.push(`  --ease-brand: ${brandEasing};`);
  lines.push('  --duration-fast: 160ms;');
  lines.push('  --duration-base: 320ms;');
  lines.push('  --duration-slow: 600ms;');
  lines.push('}');
  lines.push('');

  // Tailwind v4 @theme block
  lines.push('@theme inline {');
  for (const role of Object.keys(ds.colors.roles)) {
    const k = kebab(role);
    lines.push(`  --color-${k}: var(--color-${k});`);
  }
  lines.push('  --font-heading: var(--font-heading);');
  lines.push('  --font-sans: var(--font-body);');
  lines.push('  --font-mono: var(--font-mono);');
  lines.push('  --radius-base: var(--radius-base);');
  lines.push('  --ease-brand: var(--ease-brand);');
  lines.push('}');
  lines.push('');

  return lines.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [, , inputPath, outputPath] = process.argv;
  if (!inputPath || !outputPath) {
    console.error('Usage: node scripts/generate-tokens.mjs <design-system.json> <tokens.css>');
    process.exit(2);
  }
  const ds = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const check = validateDesignSystem(ds);
  if (!check.ok) {
    console.error('Refusing to generate tokens: design-system.json failed validation:');
    for (const e of check.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  const css = generateTokensCss(ds);
  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  fs.writeFileSync(outputPath, css, 'utf8');
  console.log(`Generated ${outputPath} for "${ds.brand.name}" (${Object.keys(ds.colors.roles).length} colour roles, ${ds.spacing.scale.length} spacing steps).`);
}
