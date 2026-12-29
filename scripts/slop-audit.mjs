#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCAN_EXTS = new Set(['.html', '.htm', '.css', '.jsx', '.tsx', '.vue', '.astro']);
const DEFAULT_SLOP_FONTS = ['inter', 'roboto', 'open sans', 'arial', 'helvetica neue'];
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

function normalizeHex(hex) {
  const h = hex.toLowerCase();
  if (h.length === 4) {
    return `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
  }
  return h;
}

function collectAllowedColors(ds) {
  const set = new Set();
  const walk = (obj) => {
    if (!obj) return;
    if (typeof obj === 'string') {
      const m = obj.match(/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g);
      if (m) m.forEach((c) => set.add(normalizeHex(c)));
    } else if (typeof obj === 'object') {
      Object.values(obj).forEach(walk);
    }
  };
  walk(ds.colors);
  walk(ds.buttons);
  walk(ds.logo);
  return set;
}

function collectAllowedFonts(ds) {
  const set = new Set();
  if (ds.typography?.headingFont?.family) set.add(ds.typography.headingFont.family.toLowerCase());
  if (ds.typography?.bodyFont?.family) set.add(ds.typography.bodyFont.family.toLowerCase());
  if (ds.typography?.monoFont?.family) set.add(ds.typography.monoFont.family.toLowerCase());
  return set;
}

function listFiles(targetPath) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) return [targetPath];
  const out = [];
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else if (SCAN_EXTS.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

export function auditMotion(ds, filePath, content) {
  const findings = [];
  if (!ds.craft?.motionLanguage || !/<body\b/i.test(content)) return findings;

  const hasAnyMotion = /@keyframes\b|transition\s*:|animation\s*:|\btransition(?:-[a-z]+)?\b|\banimate-[a-z0-9-]+\b|\bgsap\.|\bmotion\./i.test(content);
  if (!hasAnyMotion) {
    findings.push({
      file: filePath,
      rule: 'craft-no-motion',
      message: 'Full page has zero CSS transitions, @keyframes, or animation classes despite craft.motionLanguage being defined.',
      fix: 'Implement purposeful brand motion (@keyframes, tactile transform press states, and scroll choreography) per references/tactile-component-lexicon.md.'
    });
    return findings;
  }

  const hasKeyframesOrEngine = /@keyframes\b|\banimate-[a-z0-9-]+\b|\.animate\s*\(|\bgsap\.|\bmotion\./i.test(content);
  const hasTactileTransform = /transform\s*:[^;{}]*(?:translate|scale|rotate)|\b(?:hover|active):(?:-?translate-|scale-|rotate-)/i.test(content);
  if (!hasKeyframesOrEngine || !hasTactileTransform) {
    const missing = [];
    if (!hasKeyframesOrEngine) missing.push('@keyframes / choreography animation');
    if (!hasTactileTransform) missing.push('tactile transform physics (translate/scale/rotate on hover/active)');
    findings.push({
      file: filePath,
      rule: 'craft-weak-motion',
      message: `Motion is too flat/generic (missing ${missing.join(' and ')}). Plain colour-only transitions do not satisfy brand motion craft.`,
      fix: 'Add real @keyframes choreography using var(--ease-brand) AND tactile button/card transform physics (e.g., active: scale(0.98) / translateY(1px), micro icon nudge, scroll reveal).'
    });
  }
  return findings;
}

export function auditContent(ds, filePath, content, options = {}) {
  const findings = [];
  const allowedColors = collectAllowedColors(ds);
  const allowedFonts = collectAllowedFonts(ds);

  // Check 1: Tiny eyebrow text above headlines
  if (/class(?:Name)?=["'][^"']*\b(eyebrow|kicker|overline)\b[^"']*["'][^>]*>[^<]*<\/(?:p|span|div)>\s*<h[12]\b/is.test(content)) {
    findings.push({
      file: filePath,
      rule: 'slop-1-eyebrow',
      message: 'Tiny eyebrow/kicker label stacked directly above a headline.',
      fix: 'Remove the small text above each headline.'
    });
  }

  // Check 2: Unapproved gradients (including gradient text on headlines)
  if (!ds.colors?.allowGradients) {
    if (/\b(?:linear-gradient|radial-gradient|conic-gradient)\s*\(|\bbg-gradient-to-[a-z]+\b/i.test(content)) {
      findings.push({
        file: filePath,
        rule: 'slop-2-gradient',
        message: 'Gradient detected but design system has allowGradients=false.',
        fix: 'Remove all gradients unless the design system defines one.'
      });
    }
    if (/<h[12]\b[^>]*class(?:Name)?=["'][^"']*\bbg-clip-text\b[^"']*["']|background-clip\s*:\s*text/i.test(content)) {
      findings.push({
        file: filePath,
        rule: 'slop-2-gradient-headline',
        message: 'Gradient text/clipping detected on headline with no brand reason.',
        fix: 'Remove all gradients unless the design system defines one.'
      });
    }
  }

  // Check 3: Default/off-system fonts & mono used as decoration
  const fontDeclMatches = [...content.matchAll(/font-family\s*:\s*([^;}\n]+)/gi)];
  for (const m of fontDeclMatches) {
    const rawFonts = m[1].split(',').map((s) => s.trim().replace(/^["']|["']$/g, '').toLowerCase());
    for (const f of rawFonts) {
      if (DEFAULT_SLOP_FONTS.includes(f) && !allowedFonts.has(f)) {
        findings.push({
          file: filePath,
          rule: 'slop-3-default-font',
          message: `Off-system default font "${f}" used.`,
          fix: 'Use only the fonts in the design system. Use mono only for values and specs.'
        });
      }
    }
  }
  if (/class(?:Name)?=["'][^"']*\bfont-mono\b[^"']*\b(?:eyebrow|kicker|tagline|subtitle|marketing|hero-meta)\b[^"']*["']|class(?:Name)?=["'][^"']*\b(?:eyebrow|kicker|tagline|subtitle|marketing|hero-meta)\b[^"']*\bfont-mono\b[^"']*["']/i.test(content)) {
    findings.push({
      file: filePath,
      rule: 'slop-3-mono-decoration',
      message: 'Monospace font used as decorative label/tagline instead of values and specs.',
      fix: 'Use only the fonts in the design system. Use mono only for values and specs.'
    });
  }

  // Check 4: Pills, badges, too many competing buttons, and wall of links
  const sections = content.match(/<section\b[\s\S]*?<\/section>/gi) || [];
  for (const sec of sections) {
    const pillCount = (sec.match(/\b(?:badge|pill|chip|tag)\b/gi) || []).length;
    const primaryBtnCount = (sec.match(/class(?:Name)?=["'][^"']*\bbtn-primary\b[^"']*["']/gi) || []).length;
    const linkCount = (sec.match(/<a\b/gi) || []).length;
    if (pillCount >= 4) {
      findings.push({
        file: filePath,
        rule: 'slop-4-pill-spam',
        message: `Section contains ${pillCount} badge/pill/tag tokens.`,
        fix: 'Remove the badges and pills. Keep one primary button in each section.'
      });
    }
    if (primaryBtnCount > 1) {
      findings.push({
        file: filePath,
        rule: 'slop-4-multiple-primary-buttons',
        message: `Section contains ${primaryBtnCount} primary buttons competing for one click.`,
        fix: 'Remove the badges and pills. Keep one primary button in each section.'
      });
    }
    if (linkCount >= 8) {
      findings.push({
        file: filePath,
        rule: 'slop-4-wall-of-links',
        message: `Section contains ${linkCount} links (wall of links & tiny text with no hierarchy).`,
        fix: 'Cut secondary links and establish clear hierarchy with the 5-step font scale.'
      });
    }
  }

  // Check 5: Emoji used as UI icons
  if (EMOJI_RE.test(content)) {
    findings.push({
      file: filePath,
      rule: 'slop-5-emoji',
      message: 'Raw emoji detected in UI source.',
      fix: "Replace emoji and stock icons with icons in the design system's icon style."
    });
  }

  // Check 6: Same card-grid layout repeated > 2 times in a row
  let consecutiveCardGrids = 0;
  for (const sec of sections) {
    if (/class(?:Name)?=["'][^"']*\bcard-grid\b[^"']*["']/i.test(sec)) {
      consecutiveCardGrids += 1;
      if (consecutiveCardGrids > 2) {
        findings.push({
          file: filePath,
          rule: 'slop-6-repeated-layout',
          message: 'Same card-grid layout repeated more than twice in a row.',
          fix: "Vary the section layouts and spacing. Don't repeat the same card layout more than twice in a row."
        });
        break;
      }
    } else {
      consecutiveCardGrids = 0;
    }
  }

  // Brand drift check: Off-system hex colours
  const hexMatches = content.match(/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g) || [];
  const offColors = new Set();
  for (const hex of hexMatches) {
    const norm = normalizeHex(hex);
    if (!allowedColors.has(norm)) offColors.add(hex);
  }
  if (offColors.size > 0) {
    findings.push({
      file: filePath,
      rule: 'brand-drift-color',
      message: `Off-system hex colour(s) found: ${[...offColors].join(', ')}.`,
      fix: 'Use only the colours, fonts, sizes and spacing from the design system artboard.'
    });
  }

  // Craft motion check: if a full page is audited standalone (or without external stylesheet),
  // enforce BOTH real @keyframes/choreography AND tactile transform physics (not flat colour-only hovers).
  const linksExternalCss = /<link\b[^>]*rel=["']stylesheet["']/i.test(content);
  if (!options.deferMotionCheck && !linksExternalCss) {
    findings.push(...auditMotion(ds, filePath, content));
  }

  // Repeated image check: reusing the same non-SVG photo >= 3 times destroys natural feel
  const imgCounts = new Map();
  for (const m of content.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
    const src = m[1].trim();
    if (src.startsWith('data:') || /\.svg(?:$|\?)/i.test(src)) continue;
    const key = path.basename(src.split('?')[0]).toLowerCase();
    if (key.includes('logo') || key.includes('icon')) continue;
    imgCounts.set(key, (imgCounts.get(key) || 0) + 1);
  }
  const repeatedImgs = [...imgCounts.entries()].filter(([, n]) => n >= 3).map(([k, n]) => `${k} (${n}x)`);
  if (repeatedImgs.length > 0) {
    findings.push({
      file: filePath,
      rule: 'craft-repeated-image',
      message: `Same photo reused repeatedly across sections: ${repeatedImgs.join(', ')}.`,
      fix: 'Give every key section its own distinct, mood-graded visual instead of repeating the same image (see references/brand-story-and-audience-craft.md).'
    });
  }

  // Footer craft check: catch lazy default 3-4 column AI link-dump footers with zero art direction or visual anchor
  const footers = content.match(/<footer\b[\s\S]*?<\/footer>/gi) || [];
  for (const foot of footers) {
    const listCols = (foot.match(/<ul\b/gi) || []).length;
    const footLinks = (foot.match(/<a\b/gi) || []).length;
    const hasVisualCraftAnchor = /<(?:svg|img|picture|canvas|form)\b|\b(?:wordmark|colophon|engraving|film-grain|grain|blue-hour|long-exposure|line-wash|pen-ink|artwork|abstract|accent-flood|mega-footer|seal|emblem|horizon)\b/i.test(foot);
    if (listCols >= 3 && footLinks >= 10 && !hasVisualCraftAnchor) {
      findings.push({
        file: filePath,
        rule: 'craft-generic-footer',
        message: `Generic multi-column link-dump footer detected (${listCols} link columns, ${footLinks} links, zero art-directed visual/editorial anchor).`,
        fix: 'Design the footer upfront as a calm, brand-native closing experience from the 11 Footer Craft Directions (see references/footer-craft-and-closing-experience.md).'
      });
    }
  }

  // Button dot ban: catch decorative bullet/status dots inside buttons and CTA links
  const buttonMatches = [
    ...(content.match(/<button\b[\s\S]*?<\/button>/gi) || []),
    ...(content.match(/<a\b[^>]*class(?:Name)?=["'][^"']*\b(?:btn|btn-primary|btn-secondary|cta)\b[^"']*["'][^>]*>[\s\S]*?<\/a>/gi) || [])
  ];
  for (const btn of buttonMatches) {
    const inner = btn.replace(/^<[^>]+>|<\/[^>]+>$/g, '');
    const hasDotChar = /(?:^|>\s*)[•●▪◦·]|&bull;/i.test(inner);
    const hasDotSpan = /<(?:span|i|div)\b[^>]*class(?:Name)?=["'][^"']*\b(?:[a-z0-9_-]*-)?dot\b[^"']*["']/i.test(inner);
    if (hasDotChar || hasDotSpan) {
      findings.push({
        file: filePath,
        rule: 'slop-button-dot',
        message: 'Decorative dot/bullet detected inside a button or CTA.',
        fix: 'Remove decorative dots from buttons; use clean typography, spacing, optional single-style icon/arrow, and tactile press physics instead.'
      });
      break;
    }
  }

  // Stuck loading placeholder check (pstack Prove-It-Works: catch unrendered "Loading..." states)
  const loadingMatch = content.match(/>[^<]{0,20}\bLoading\s+[^<]{2,40}\.{3}\s*</i);
  if (loadingMatch) {
    findings.push({
      file: filePath,
      rule: 'craft-loading-placeholder',
      message: `Unrendered loading placeholder found: "${loadingMatch[0].replace(/^>|<$/g, '').trim()}".`,
      fix: 'Render real initial data or verify the live page in Chrome after JS finishes loading so no chart or section ships stuck in a loading state.'
    });
  }

  return findings;
}

function extractImageAssets(content) {
  const assets = new Set();
  for (const m of content.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
    const src = m[1].trim();
    if (!src.startsWith('data:')) assets.add(path.basename(src.split('?')[0]).toLowerCase());
  }
  return assets;
}

function extractStructureSignature(content) {
  const tags = [...content.matchAll(/<(header|nav|main|section|article|aside|form|footer|h1|h2|table|ul|ol)\b/gi)]
    .map((m) => m[1].toLowerCase());
  return tags;
}

function sequenceSimilarity(a, b) {
  if (a.length === 0 || b.length === 0) return 0;
  const maxLen = Math.max(a.length, b.length);
  const minLen = Math.min(a.length, b.length);
  let same = 0;
  for (let i = 0; i < minLen; i++) {
    if (a[i] === b[i]) same += 1;
  }
  return same / maxLen;
}

export function auditRedesignDiff(oldContent, newContent, label = 'redesign') {
  const findings = [];
  const oldAssets = extractImageAssets(oldContent);
  const newAssets = extractImageAssets(newContent);
  const reused = [...newAssets].filter((a) => oldAssets.has(a));
  if (reused.length > 0) {
    findings.push({
      file: label,
      rule: 'redesign-old-asset-carryover',
      message: `Old design image asset(s) carried over unchanged: ${reused.join(', ')}.`,
      fix: 'Replace old raw images/maps with art-directed visuals composed for the new brand (see references/redesign-protocol.md).'
    });
  }

  const oldSig = extractStructureSignature(oldContent);
  const newSig = extractStructureSignature(newContent);
  if (oldSig.length >= 4 && sequenceSimilarity(oldSig, newSig) >= 0.9) {
    findings.push({
      file: label,
      rule: 'redesign-reskin-only',
      message: 'Page structural tag skeleton is >= 90% identical to the old design (reskin-only, not a structural redesign).',
      fix: 'Re-architect the layout hierarchy, section rhythm, and visual composition from first principles instead of swapping colours on the old wireframe.'
    });
  }
  return findings;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const oldIdx = args.indexOf('--old');
  let oldPath = null;
  if (oldIdx !== -1) {
    oldPath = args[oldIdx + 1];
    args.splice(oldIdx, 2);
  }
  const [dsPath, targetPath] = args;
  if (!dsPath || !targetPath) {
    console.error('Usage: node scripts/slop-audit.mjs <design-system.json> <target-file-or-dir> [--old <old-file-or-dir>]');
    process.exit(2);
  }
  const ds = JSON.parse(fs.readFileSync(dsPath, 'utf8'));
  const files = listFiles(targetPath);
  const allFindings = [];
  const multiFile = files.length > 1;
  const combinedParts = [];
  for (const f of files) {
    const content = fs.readFileSync(f, 'utf8');
    combinedParts.push(content);
    allFindings.push(...auditContent(ds, f, content, { deferMotionCheck: multiFile }));
  }
  if (multiFile) {
    allFindings.push(...auditMotion(ds, targetPath, combinedParts.join('\n')));
  }
  if (oldPath) {
    const oldFiles = listFiles(oldPath);
    const oldCombined = oldFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    const newCombined = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    allFindings.push(...auditRedesignDiff(oldCombined, newCombined, `${oldPath} -> ${targetPath}`));
  }
  if (allFindings.length > 0) {
    console.error(`FAIL: ${allFindings.length} slop/drift finding(s) across ${files.length} file(s):`);
    for (const item of allFindings) {
      console.error(`  [${item.rule}] ${item.file}: ${item.message}`);
      console.error(`    Fix: ${item.fix}`);
    }
    process.exit(1);
  }
  console.log(`PASS: 0 slop/drift findings across ${files.length} file(s) for "${ds.brand.name}".`);
}
