#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const COLOR_RE = /^(#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|oklch\([^)]+\)|rgb\([^)]+\)|hsl\([^)]+\))$/;
const PLACEHOLDER_RE = /\[[A-Z0-9_ -]+\]/;

function isWarmBeigeCanvas(raw) {
  if (typeof raw !== 'string') return false;
  const s = raw.trim().toLowerCase();
  let r, g, b;
  const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].split('').map((c) => c + c).join('') : hex[1].slice(0, 6);
    r = parseInt(h.slice(0, 2), 16) / 255;
    g = parseInt(h.slice(2, 4), 16) / 255;
    b = parseInt(h.slice(4, 6), 16) / 255;
  } else {
    const rgb = s.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);
    if (rgb) {
      r = Number(rgb[1]) / 255;
      g = Number(rgb[2]) / 255;
      b = Number(rgb[3]) / 255;
    } else {
      const ok = s.match(/^oklch\(\s*([0-9.]+)(%?)\s+([0-9.]+)\s+([0-9.]+)/);
      if (ok) {
        const L = ok[2] === '%' ? Number(ok[1]) / 100 : Number(ok[1]);
        const C = Number(ok[3]);
        const H = Number(ok[4]);
        return L >= 0.90 && L <= 0.985 && C >= 0.01 && C <= 0.08 && H >= 50 && H <= 105;
      }
      const hsl = s.match(/^hsl\(\s*([0-9.]+)\s*,\s*([0-9.]+)%\s*,\s*([0-9.]+)%\s*\)$/);
      if (hsl) {
        const H = Number(hsl[1]);
        const S = Number(hsl[2]) / 100;
        const L = Number(hsl[3]) / 100;
        return L >= 0.86 && L <= 0.985 && H >= 22 && H <= 56 && S >= 0.08 && S <= 0.65;
      }
      return false;
    }
  }
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const L = (max + min) / 2;
  const d = max - min;
  if (d === 0) return false;
  const S = L > 0.5 ? d / (2 - max - min) : d / (max + min);
  let H;
  if (max === r) H = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) H = ((b - r) / d + 2) * 60;
  else H = ((r - g) / d + 4) * 60;
  return L >= 0.86 && L <= 0.985 && H >= 22 && H <= 56 && S >= 0.08 && S <= 0.65;
}

function isFilled(val) {
  return typeof val === 'string' && val.trim().length > 0 && !PLACEHOLDER_RE.test(val);
}

export function validateDesignSystem(ds) {
  const errors = [];
  const warnings = [];

  if (!ds || typeof ds !== 'object') {
    return { ok: false, errors: ['Design system JSON must be an object.'], warnings };
  }

  // Brand identity, audience & story
  if (!ds.brand || !isFilled(ds.brand.name)) {
    errors.push('brand.name is required and must not be a placeholder.');
  }
  if (!isFilled(ds.brand?.audience)) {
    errors.push('brand.audience is required (name who this product is designed for).');
  }
  if (!isFilled(ds.brand?.story)) {
    errors.push('brand.story is required (brand storytelling, legacy, and point of view).');
  }
  if (!Array.isArray(ds.brand?.feelWords) || ds.brand.feelWords.length !== 3 || !ds.brand.feelWords.every(isFilled)) {
    errors.push('brand.feelWords must contain exactly 3 filled feel words.');
  }
  if (!isFilled(ds.brand?.notWord)) {
    errors.push('brand.notWord is required (1 word the product should not feel like).');
  }

  // UX Design Thinking Foundation (real cited research, problem/goal, persona, IA, rapid sketching, low-fi wireframes, color-blindness check)
  if (ds.ux === undefined) {
    warnings.push('ux block omitted (recommended for new products/redesigns: researchSources, problemStatement, goalStatement, primaryPersona, informationArchitecture, rapidSketchingCompleted, lowFiWireframeCompleted, colorBlindSafe).');
  } else if (!ds.ux || typeof ds.ux !== 'object') {
    errors.push('ux must be an object when provided.');
  } else {
    const FAKE_URL_RE = /^https?:\/\/(?:www\.)?(?:example\.(?:com|org|net)|placeholder\.com|fake\.com|test\.com|localhost)(?:\/|$)/i;
    const REAL_URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
    const LAZY_SUBREDDIT_RE = /^https?:\/\/(?:www\.|old\.)?reddit\.com\/r\/[^/]+\/?$/i;
    const REQUIRED_CATEGORIES = ['research-paper', 'article', 'blog', 'news', 'review', 'public-platform'];
    const sources = ds.ux.researchSources;
    let hasUnverifiedAssumption = false;
    let webSourceCount = 0;
    let redditCount = 0;
    const uniqueDomains = new Set();
    const seenCategories = new Set();
    if (!Array.isArray(sources) || sources.length < 1) {
      errors.push('ux.researchSources must be a non-empty array of cited sources (never invent fake personas/journeys without citations).');
    } else {
      sources.forEach((src, idx) => {
        if (!isFilled(src?.source) || !isFilled(src?.finding)) {
          errors.push(`ux.researchSources[${idx}] must define non-empty source and finding.`);
        }
        const cat = typeof src?.category === 'string' ? src.category.trim().toLowerCase() : '';
        if (REQUIRED_CATEGORIES.includes(cat)) {
          seenCategories.add(cat);
        }
        const url = typeof src?.url === 'string' ? src.url.trim() : '';
        if (url === 'unverified-assumption') {
          hasUnverifiedAssumption = true;
        } else if (url === 'user-supplied') {
          // Valid user-supplied primary research
        } else if (!isFilled(url) || !REAL_URL_RE.test(url) || FAKE_URL_RE.test(url)) {
          errors.push(`ux.researchSources[${idx}].url must be a real http(s) URL (no fake example.com URLs), "user-supplied", or "unverified-assumption" (got: "${url}").`);
        } else {
          webSourceCount += 1;
          let parsed;
          try {
            parsed = new URL(url);
          } catch {
            parsed = null;
          }
          const host = parsed ? parsed.hostname.replace(/^(?:www\.|old\.)/i, '').toLowerCase() : '';
          const pathClean = parsed ? parsed.pathname.replace(/\/+$/, '') : '';
          const hasQuery = parsed ? parsed.search.length > 1 : false;
          if (host === 'reddit.com' || host.endsWith('.reddit.com')) {
            redditCount += 1;
          }
          if (host) {
            uniqueDomains.add(host);
          }
          if (LAZY_SUBREDDIT_RE.test(url) || (!pathClean && !hasQuery)) {
            errors.push(`ux.researchSources[${idx}].url ("${url}") is a bare homepage or subreddit root — cite a specific deep-linked paper, article, blog post, news story, review page, or thread.`);
          }
        }
      });
      // Hard guardrails for web research breadth, category coverage, and Reddit cap
      if (webSourceCount > 0) {
        if (sources.length < 10) {
          errors.push(`ux.researchSources must contain at least 10 cited sources across all research categories (found ${sources.length}).`);
        }
        if (redditCount > 1) {
          errors.push(`ux.researchSources allows at most 1 Reddit link per project (found ${redditCount}). Research across all independent source categories instead of leaning on Reddit.`);
        }
        if (uniqueDomains.size < 6) {
          errors.push(`ux.researchSources lacks domain diversity: found only ${uniqueDomains.size} distinct web domain(s), require at least 6 independent domains.`);
        }
        const missingCategories = REQUIRED_CATEGORIES.filter((c) => !seenCategories.has(c));
        if (missingCategories.length > 0) {
          errors.push(`ux.researchSources must cover all 6 required categories (${REQUIRED_CATEGORIES.join(', ')}). Missing: ${missingCategories.join(', ')}. Set "category" on each source entry.`);
        }
      }
    }
    if (hasUnverifiedAssumption) {
      if (!Array.isArray(ds.ux.interviewQuestions) || ds.ux.interviewQuestions.length < 1 || !ds.ux.interviewQuestions.every(isFilled)) {
        errors.push('ux.interviewQuestions is required when any researchSource is marked "unverified-assumption" (provide real non-leading questions for user validation).');
      }
    }
    if (!isFilled(ds.ux.problemStatement)) {
      errors.push('ux.problemStatement is required when ux block is present.');
    }
    if (!isFilled(ds.ux.goalStatement)) {
      errors.push('ux.goalStatement is required when ux block is present.');
    }
    if (!Array.isArray(ds.ux.successMetrics) || ds.ux.successMetrics.length < 2 || !ds.ux.successMetrics.every(isFilled)) {
      errors.push('ux.successMetrics must contain at least 2 concrete observable checks measuring project and flow success.');
    }
    for (const pk of ['name', 'goal', 'frustration', 'need']) {
      if (!isFilled(ds.ux.primaryPersona?.[pk])) {
        errors.push(`ux.primaryPersona.${pk} is required when ux block is present.`);
      }
    }
    if (!Array.isArray(ds.ux.informationArchitecture) || ds.ux.informationArchitecture.length < 1 || !ds.ux.informationArchitecture.every(isFilled)) {
      errors.push('ux.informationArchitecture must be a non-empty array of screen/section names.');
    }
    if (ds.ux.rapidSketchingCompleted !== true) {
      errors.push('ux.rapidSketchingCompleted must be true (complete 6-8 rough digital sketches before wireframing).');
    }
    if (ds.ux.lowFiWireframeCompleted !== true) {
      errors.push('ux.lowFiWireframeCompleted must be true (complete grayscale low-fidelity digital wireframes after storyboarding and before visual design).');
    }
    if (ds.ux.colorBlindSafe !== true) {
      errors.push('ux.colorBlindSafe must be true (confirm palette avoids color-blind-hostile pairs and does not rely on colour alone).');
    }
  }

  // 1. Logo
  if (!isFilled(ds.logo?.lightBackground?.value) || !isFilled(ds.logo?.darkBackground?.value)) {
    errors.push('1. Logo: both logo.lightBackground.value and logo.darkBackground.value are required.');
  }

  // 2. Typography
  if (!isFilled(ds.typography?.headingFont?.family) || !isFilled(ds.typography?.bodyFont?.family)) {
    errors.push('2. Typography: both typography.headingFont.family and typography.bodyFont.family are required.');
  }

  // 3. Font sizes (5-step scale)
  const sizeEntries = ds.fontSizes && typeof ds.fontSizes === 'object' ? Object.entries(ds.fontSizes) : [];
  if (sizeEntries.length !== 5) {
    errors.push(`3. Font sizes: expected a 5-step scale, found ${sizeEntries.length} steps.`);
  } else {
    for (const [step, cfg] of sizeEntries) {
      if (!isFilled(cfg?.size) || !isFilled(String(cfg?.lineHeight ?? ''))) {
        errors.push(`3. Font sizes: step "${step}" must define size and lineHeight.`);
      }
    }
  }

  // 4. Color (named roles)
  const requiredRoles = ['background', 'text', 'primary', 'accent'];
  const roles = ds.colors?.roles;
  if (!roles || typeof roles !== 'object') {
    errors.push('4. Color: colors.roles object with named semantic roles is required.');
  } else {
    for (const role of requiredRoles) {
      const val = roles[role]?.value;
      if (!isFilled(val) || !COLOR_RE.test(val.trim())) {
        errors.push(`4. Color: required role "${role}" must have a valid hex/oklch/rgb/hsl value (got: ${val}).`);
      }
    }
    for (const [role, def] of Object.entries(roles)) {
      if (isFilled(def?.value) && !COLOR_RE.test(def.value.trim())) {
        errors.push(`4. Color: role "${role}" has invalid colour syntax "${def.value}".`);
      }
    }
    if (ds.colors.allowWarmBeigeCanvas !== true && isWarmBeigeCanvas(roles.background?.value)) {
      errors.push(`4. Color: colors.roles.background ("${roles.background.value}") is a warm beige full-page canvas. Restrict warm beige to 1-2 sections only and choose a different canvas (or set colors.allowWarmBeigeCanvas: true only if the user explicitly requested it).`);
    }
  }

  // 5. Buttons (primary & secondary with states)
  const requiredStates = ['default', 'hover', 'active', 'focus', 'disabled'];
  for (const variant of ['primary', 'secondary']) {
    const btn = ds.buttons?.[variant];
    if (!btn || typeof btn !== 'object') {
      errors.push(`5. Buttons: buttons.${variant} is required.`);
      continue;
    }
    for (const st of requiredStates) {
      if (!btn[st] || typeof btn[st] !== 'object') {
        errors.push(`5. Buttons: buttons.${variant}.${st} state is required.`);
      }
    }
  }

  // 6. Icons (one style, one stroke weight)
  if (!isFilled(ds.icons?.style) || !isFilled(ds.icons?.strokeWeight)) {
    errors.push('6. Icons: icons.style and icons.strokeWeight are required.');
  } else if (/\band\b|,|\//i.test(ds.icons.style)) {
    errors.push(`6. Icons: icons.style must be ONE style, not mixed ("${ds.icons.style}").`);
  }

  // 7. Photos, illustration (subject, mood, crop)
  for (const key of ['subject', 'mood', 'crop']) {
    if (!isFilled(ds.imagery?.[key])) {
      errors.push(`7. Photos/Illustration: imagery.${key} is required.`);
    }
  }

  // 8. Spacing (one scale, one corner radius)
  if (!Array.isArray(ds.spacing?.scale) || ds.spacing.scale.length < 4) {
    errors.push('8. Spacing: spacing.scale must be an array of at least 4 spacing steps.');
  }
  if (!isFilled(ds.spacing?.cornerRadius)) {
    errors.push('8. Spacing: spacing.cornerRadius (single corner radius used everywhere) is required.');
  }

  // 9. Creative Direction & Craft (physical metaphor, motion language, 1-2 signature components)
  if (!ds.craft || typeof ds.craft !== 'object') {
    errors.push('9. Craft: craft object (physicalMetaphor, macroLayout, motionLanguage, signatureComponents) is required.');
  } else {
    if (!isFilled(ds.craft.physicalMetaphor)) {
      errors.push('9. Craft: craft.physicalMetaphor is required (concrete real-world material/artifact).');
    }
    if (!ds.craft.inspiration || typeof ds.craft.inspiration !== 'object') {
      errors.push('9. Craft: craft.inspiration object is required (inDomain, outsideIndustry, blockedFallbackAskedUser, blendPrinciple, uiTrace).');
    } else {
      const insp = ds.craft.inspiration;
      const FAKE_INSP_URL_RE = /^https?:\/\/(?:www\.)?(?:example\.(?:com|org|net)|placeholder\.com|fake\.com|test\.com|localhost)(?:\/|$)/i;
      const REAL_INSP_URL_RE = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
      let anyBlocked = false;

      if (!insp.inDomain || typeof insp.inDomain !== 'object') {
        errors.push('9. Craft: craft.inspiration.inDomain must be an object ({ dribbble, lapaNinja, liveProducts }).');
      } else {
        for (const key of ['dribbble', 'lapaNinja']) {
          const val = insp.inDomain[key];
          if (!isFilled(val)) {
            errors.push(`9. Craft: craft.inspiration.inDomain.${key} is required (notes or "blocked-asked-user").`);
          } else if (val.trim().toLowerCase() === 'blocked-asked-user') {
            anyBlocked = true;
          }
        }
        const live = insp.inDomain.liveProducts;
        if (!Array.isArray(live) || live.length < 1) {
          errors.push('9. Craft: craft.inspiration.inDomain.liveProducts must list at least 1 real http(s) URL of a live category product inspected in the browser.');
        } else {
          live.forEach((u, idx) => {
            if (!isFilled(u) || !REAL_INSP_URL_RE.test(u.trim()) || FAKE_INSP_URL_RE.test(u.trim())) {
              errors.push(`9. Craft: craft.inspiration.inDomain.liveProducts[${idx}] must be a real http(s) URL (got: "${u}").`);
            }
          });
        }
      }

      if (!insp.outsideIndustry || typeof insp.outsideIndustry !== 'object') {
        errors.push('9. Craft: craft.inspiration.outsideIndustry must be an object ({ pinterest, realWorldSource }).');
      } else {
        const pin = insp.outsideIndustry.pinterest;
        if (!isFilled(pin)) {
          errors.push('9. Craft: craft.inspiration.outsideIndustry.pinterest is required (notes or "blocked-asked-user").');
        } else if (pin.trim().toLowerCase() === 'blocked-asked-user') {
          anyBlocked = true;
        }
        if (!isFilled(insp.outsideIndustry.realWorldSource)) {
          errors.push('9. Craft: craft.inspiration.outsideIndustry.realWorldSource is required (concrete outside reference studied).');
        }
      }

      if (anyBlocked && insp.blockedFallbackAskedUser !== true) {
        errors.push('9. Craft: a site was marked "blocked-asked-user", so craft.inspiration.blockedFallbackAskedUser must be true (stop and ask the user for a reference before designing).');
      }

      if (!isFilled(insp.blendPrinciple)) {
        errors.push('9. Craft: craft.inspiration.blendPrinciple is required (how outside qualities merge with in-domain craft into one world).');
      }

      if (!Array.isArray(insp.uiTrace) || insp.uiTrace.length < 2 || !insp.uiTrace.every(isFilled)) {
        errors.push('9. Craft: craft.inspiration.uiTrace must contain at least 2 concrete entries naming the built sections/elements shaped by BOTH in-domain and outside-industry inspiration.');
      }
    }
    if (!isFilled(ds.craft.macroLayout)) {
      errors.push('9. Craft: craft.macroLayout is required.');
    }
    for (const mk of ['feel', 'easing', 'scrollBehavior']) {
      if (!isFilled(ds.craft.motionLanguage?.[mk])) {
        errors.push(`9. Craft: craft.motionLanguage.${mk} is required.`);
      }
    }
    const sigs = ds.craft.signatureComponents;
    if (!Array.isArray(sigs) || sigs.length < 1 || sigs.length > 2) {
      errors.push(`9. Craft: craft.signatureComponents must define 1 to 2 bespoke brand-native components (found ${Array.isArray(sigs) ? sigs.length : 0}).`);
    } else {
      sigs.forEach((sc, idx) => {
        for (const fk of ['name', 'interaction', 'whereUsed']) {
          if (!isFilled(sc?.[fk])) {
            errors.push(`9. Craft: craft.signatureComponents[${idx}].${fk} is required.`);
          }
        }
      });
    }
  }

  // Template leakage check
  const raw = JSON.stringify(ds);
  if (PLACEHOLDER_RE.test(raw)) {
    errors.push('Template leakage: found unfilled [PLACEHOLDER] tokens in design-system.json.');
  }
  const brandLower = (ds.brand?.name || '').toLowerCase();
  if (brandLower !== 'mynewsbrief' && /\bmynewsbrief\b/i.test(raw)) {
    errors.push('Template leakage: reference brand "mynewsbrief" appears in another brand\'s design system.');
  }

  if (Array.isArray(ds.missingAssets) && ds.missingAssets.length > 0) {
    warnings.push(`Missing assets recorded (${ds.missingAssets.length}): ${ds.missingAssets.join(', ')}`);
  }

  return { ok: errors.length === 0, errors, warnings };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const target = process.argv[2];
  if (!target) {
    console.error('Usage: node scripts/check-design-system.mjs <path/to/design-system.json>');
    process.exit(2);
  }
  const ds = JSON.parse(fs.readFileSync(target, 'utf8'));
  const result = validateDesignSystem(ds);
  if (result.warnings.length) {
    for (const w of result.warnings) console.warn(`WARN: ${w}`);
  }
  if (!result.ok) {
    console.error(`FAIL: ${result.errors.length} design system check(s) failed:`);
    for (const e of result.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`PASS: All 8 design system parts validated for "${ds.brand.name}".`);
}
