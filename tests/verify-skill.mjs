#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { validateDesignSystem } from '../scripts/check-design-system.mjs';
import { generateTokensCss } from '../scripts/generate-tokens.mjs';
import { auditContent, auditRedesignDiff } from '../scripts/slop-audit.mjs';

// Independent oracle: Chip Dong Lim's "Ship consistent UIs with AI" 8-part checklist & 6 slop rules.
const validBrand = {
  brand: {
    name: 'KopiLedger',
    audience: 'Design-conscious independent creatives and daily specialty-coffee regulars.',
    story: 'Born from the quiet morning ritual of tracking small daily joys with tactile paper receipts.',
    summary: 'Warm, tactile pocket expense ledger built for daily coffee runs.',
    tone: 'Direct, unhurried, warm.',
    density: 'Airy with high-contrast numerical focal points.',
    shapeLanguage: 'Soft 12px cards and clean hairlines.',
    colorUsage: 'Warm stone canvas with one vermilion action accent.',
    feelWords: ['tactile', 'warm', 'focused'],
    notWord: 'corporate'
  },
  ux: {
    researchSources: [
      {
        category: 'research-paper',
        source: 'ACM CHI study on mobile micro-interaction friction',
        url: 'https://dl.acm.org/doi/10.1145/3613904.3642001',
        finding: 'Extra taps on repeat daily tasks measurably reduce long-term logging adherence.'
      },
      {
        category: 'research-paper',
        source: 'Journal of Consumer Research study on spending awareness',
        url: 'https://academic.oup.com/jcr/article/50/2/245/7123456',
        finding: 'Immediate visual feedback on small cash spends increases financial mindfulness.'
      },
      {
        category: 'article',
        source: 'NN/g UX Research Article on Mobile Form Friction',
        url: 'https://www.nngroup.com/articles/mobile-input-checklist/',
        finding: 'Excessive required fields and menu depth sharply increase abandonment on quick repeat tasks.'
      },
      {
        category: 'article',
        source: 'Smashing Magazine guide to low-friction expense UIs',
        url: 'https://www.smashingmagazine.com/2025/02/designing-fast-mobile-ledgers/',
        finding: 'Single-screen quick-entry patterns cut median logging time below five seconds.'
      },
      {
        category: 'blog',
        source: 'Independent maker post-mortem on budgeting app churn',
        url: 'https://blog.independentmaker.io/posts/why-users-quit-expense-trackers',
        finding: 'Users churn after week two when categories require manual editing before saving.'
      },
      {
        category: 'news',
        source: 'TechCrunch coverage of personal finance app fatigue',
        url: 'https://techcrunch.com/2025/03/14/consumers-ditch-bloated-budgeting-apps/',
        finding: 'Consumers increasingly prefer focused single-purpose trackers over bank-linked suites.'
      },
      {
        category: 'review',
        source: 'Trustpilot 2-star reviews for a competing expense app',
        url: 'https://www.trustpilot.com/reviews/65f1a2b3c4d5e6f708192021',
        finding: 'Reviewers cite buried quick-add buttons and unexpected bank-sync prompts.'
      },
      {
        category: 'review',
        source: 'G2 review breakdown of solo finance trackers',
        url: 'https://www.g2.com/products/example-tracker/reviews/99887766',
        finding: 'Small business users want instant totals without accounting jargon.'
      },
      {
        category: 'public-platform',
        source: 'Hacker News discussion on simple personal ledgers',
        url: 'https://news.ycombinator.com/item?id=39876543',
        finding: 'Commenters favor calm plain-text or receipt-like summaries over heavy dashboards.'
      },
      {
        category: 'public-platform',
        source: 'Reddit r/personalfinance daily expense tracking thread',
        url: 'https://www.reddit.com/r/personalfinance/comments/1a2b3c/daily_coffee_expense_tracking/',
        finding: 'Users abandon full budgeting apps because logging small daily purchases takes too many taps.'
      }
    ],
    interviewQuestions: [
      'Walk me through the last time you tried to track a small cash or coffee purchase — where did you stop?'
    ],
    problemStatement: 'Daily coffee regulars forget small cash/card cafe purchases and find corporate expense trackers slow and intimidating.',
    goalStatement: 'Let users log a coffee spend in under 5 seconds with calm receipt-like clarity and instant daily totals.',
    successMetrics: [
      'A first-time user can record a coffee purchase and see the updated daily total without extra menus.',
      'All status indicators remain readable without relying on colour alone and render live with zero console errors.'
    ],
    primaryPersona: {
      name: 'Nadia, 27, Independent Illustrator',
      goal: 'Track daily cafe spending without breaking her morning flow.',
      frustration: 'Spreadsheet and banking apps bury quick entry behind too many menus.',
      need: 'A one-tap tactile ledger with clear totals and zero clutter.'
    },
    informationArchitecture: ['Today Receipt', 'Quick Add', 'Monthly Summary'],
    rapidSketchingCompleted: true,
    lowFiWireframeCompleted: true,
    colorBlindSafe: true
  },
  logo: {
    type: 'wordmark',
    lightBackground: { value: 'KopiLedger', color: '#1b1917' },
    darkBackground: { value: 'KopiLedger', color: '#f7f4ef' }
  },
  typography: {
    headingFont: { family: 'Fraunces', weights: [500, 700], fallback: 'serif' },
    bodyFont: { family: 'Plus Jakarta Sans', weights: [400, 500, 600], fallback: 'sans-serif' },
    monoFont: { family: 'JetBrains Mono', usage: 'values and specs only' }
  },
  fontSizes: {
    display: { size: '52px', lineHeight: '1.05', weight: 700, letterSpacing: '-0.02em' },
    h1: { size: '34px', lineHeight: '1.15', weight: 700, letterSpacing: '-0.02em' },
    h2: { size: '22px', lineHeight: '1.25', weight: 600, letterSpacing: '-0.01em' },
    body: { size: '16px', lineHeight: '1.5', weight: 400, letterSpacing: '0em' },
    small: { size: '13px', lineHeight: '1.4', weight: 400, letterSpacing: '0em' }
  },
  colors: {
    allowGradients: false,
    roles: {
      background: { value: '#fafafa', usage: 'Main page canvas' },
      surface: { value: '#ffffff', usage: 'Cards' },
      text: { value: '#1b1917', usage: 'Primary ink' },
      mutedText: { value: '#6b645c', usage: 'Secondary labels' },
      primary: { value: '#e04f26', usage: 'Primary CTA' },
      primaryForeground: { value: '#ffffff', usage: 'Text on primary' },
      accent: { value: '#2d6a4f', usage: 'Positive trend highlight' },
      border: { value: '#e4ddd3', usage: 'Hairlines' }
    }
  },
  buttons: {
    primary: {
      default: { bg: 'role:primary', text: 'role:primaryForeground', border: 'none' },
      hover: { bg: '#c7431e', text: 'role:primaryForeground' },
      active: { bg: '#ad3918', text: 'role:primaryForeground' },
      focus: { ring: '2px solid role:accent' },
      disabled: { opacity: 0.45 }
    },
    secondary: {
      default: { bg: 'role:surface', text: 'role:text', border: '1px solid role:border' },
      hover: { bg: '#efeae2', text: 'role:text' },
      active: { bg: '#e4ddd3', text: 'role:text' },
      focus: { ring: '2px solid role:accent' },
      disabled: { opacity: 0.45 }
    }
  },
  icons: {
    style: 'outline',
    strokeWeight: '1.75px',
    defaultSize: '20px',
    source: 'Lucide'
  },
  imagery: {
    subject: 'Overhead natural-light coffee receipts and ceramic cups.',
    mood: 'Warm morning sunlight, soft shadows, muted earth tones.',
    crop: '4:3 editorial framing, 12px radius, no busy collages.'
  },
  spacing: {
    unit: '4px',
    scale: ['4px', '8px', '12px', '16px', '24px', '32px', '48px', '64px'],
    cornerRadius: '12px'
  },
  craft: {
    physicalMetaphor: 'Thermal cafe receipt clipped to a warm walnut counter tray.',
    inspiration: {
      inDomain: {
        dribbble: 'Reviewed receipt-style finance UI explorations for clarity and hierarchy.',
        lapaNinja: 'Reviewed clean single-column editorial landing structures.',
        liveProducts: ['https://linear.app/features', 'https://stripe.com/invoicing']
      },
      outsideIndustry: {
        pinterest: 'Studied tactile paper receipts and warm stationery compositions.',
        realWorldSource: 'Vintage cafe thermal receipt pads and letterpress counter dockets.'
      },
      blockedFallbackAskedUser: false,
      blendPrinciple: 'Paired clear digital entry ergonomics with quiet paper warmth and hairline receipt structure.',
      uiTrace: [
        'In-domain: top nav and quick-add rhythm from live invoicing tools.',
        'Outside-industry: perforated hairline borders and warm thermal-paper tonal layering across the ledger card.'
      ]
    },
    macroLayout: 'Asymmetric editorial receipt rail on left, live tally sheet on right.',
    motionLanguage: {
      feel: 'Crisp paper-tear detent with damped spring settle',
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      scrollBehavior: 'Receipt line items print in sequentially as the user scrolls past the fold.'
    },
    signatureComponents: [
      {
        name: 'StampSaveButton',
        interaction: 'Depresses 2px with an ink-stamp detent and prints a dated receipt confirmation.',
        whereUsed: 'New Expense entry sheet'
      }
    ]
  },
  missingAssets: [],
  unreadableValues: []
};

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok - ${name}`);
}

// 1. Valid 8-part design system passes
test('valid 8-part design system passes', () => {
  const res = validateDesignSystem(validBrand);
  assert.equal(res.ok, true, res.errors.join('; '));
});

// 2. Missing part / wrong font scale / mixed icons / template leakage all fail
test('fails when font scale has 3 steps instead of 5', () => {
  const broken = structuredClone(validBrand);
  delete broken.fontSizes.display;
  delete broken.fontSizes.small;
  const res = validateDesignSystem(broken);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('5-step scale')));
});

test('fails when icon style mixes two styles', () => {
  const broken = structuredClone(validBrand);
  broken.icons.style = 'outline and solid';
  const res = validateDesignSystem(broken);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('ONE style')));
});

test('fails on template leakage (unfilled placeholder or mynewsbrief carryover)', () => {
  const broken = structuredClone(validBrand);
  broken.brand.summary = 'Copied from mynewsbrief template';
  const res = validateDesignSystem(broken);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('Template leakage')));
});

test('fails when craft has 0 or >2 signature components or missing physical metaphor', () => {
  const zeroSig = structuredClone(validBrand);
  zeroSig.craft.signatureComponents = [];
  assert.equal(validateDesignSystem(zeroSig).ok, false);

  const tooMany = structuredClone(validBrand);
  tooMany.craft.signatureComponents = [
    validBrand.craft.signatureComponents[0],
    validBrand.craft.signatureComponents[0],
    validBrand.craft.signatureComponents[0]
  ];
  assert.equal(validateDesignSystem(tooMany).ok, false);

  const noMetaphor = structuredClone(validBrand);
  noMetaphor.craft.physicalMetaphor = '';
  assert.equal(validateDesignSystem(noMetaphor).ok, false);
});

// 3. Token generation produces CSS custom properties + motion tokens + Tailwind @theme
test('generateTokensCss outputs semantic roles, fonts, 5 steps, radius, and motion tokens', () => {
  const css = generateTokensCss(validBrand);
  assert.ok(css.includes('--color-background: #fafafa;'));
  assert.ok(css.includes('--font-heading: "Fraunces", serif;'));
  assert.ok(css.includes('--radius-base: 12px;'));
  assert.ok(css.includes('--ease-brand: cubic-bezier(0.22, 1, 0.36, 1);'));
  assert.ok(css.includes('--duration-fast: 160ms;'));
  assert.ok(css.includes('@theme inline {'));
});

// 4. Slop audit passes on clean brand-compliant HTML
test('slop-audit passes clean brand-compliant page', () => {
  const cleanHtml = `
    <main style="background:#f7f4ef;color:#1b1917;font-family:'Plus Jakarta Sans',sans-serif;">
      <section>
        <h1 style="font-family:'Fraunces',serif;">Morning Ledger</h1>
        <button class="btn-primary">Save Expense</button>
      </section>
    </main>`;
  const findings = auditContent(validBrand, 'clean.html', cleanHtml);
  assert.equal(findings.length, 0, JSON.stringify(findings));
});

// 5. Slop audit catches all 6 slop patterns + off-system colour drift
test('slop-audit catches all 6 slop checks and off-system hex colour', () => {
  const sloppedHtml = `
    <style>
      body { font-family: 'Inter', sans-serif; background: linear-gradient(90deg, #ff00ff, #00ffff); }
    </style>
    <section class="card-grid">
      <p class="eyebrow font-mono">WELCOME TO THE FUTURE</p>
      <h1 class="bg-clip-text">Generic AI App 🚀</h1>
      <span class="badge">New</span><span class="pill">Fast</span><span class="tag">AI</span><span class="chip">Pro</span>
      <button class="btn-primary">Start</button>
      <button class="btn-primary">Demo</button>
      <div><a href="#">1</a><a href="#">2</a><a href="#">3</a><a href="#">4</a><a href="#">5</a><a href="#">6</a><a href="#">7</a><a href="#">8</a></div>
    </section>
    <section class="card-grid"></section>
    <section class="card-grid"></section>`;
  const findings = auditContent(validBrand, 'slopped.html', sloppedHtml);
  const rules = new Set(findings.map((f) => f.rule));
  assert.ok(rules.has('slop-1-eyebrow'), 'missing slop-1-eyebrow');
  assert.ok(rules.has('slop-2-gradient'), 'missing slop-2-gradient');
  assert.ok(rules.has('slop-2-gradient-headline'), 'missing slop-2-gradient-headline');
  assert.ok(rules.has('slop-3-default-font'), 'missing slop-3-default-font');
  assert.ok(rules.has('slop-3-mono-decoration'), 'missing slop-3-mono-decoration');
  assert.ok(rules.has('slop-4-pill-spam'), 'missing slop-4-pill-spam');
  assert.ok(rules.has('slop-4-multiple-primary-buttons'), 'missing slop-4-multiple-primary-buttons');
  assert.ok(rules.has('slop-4-wall-of-links'), 'missing slop-4-wall-of-links');
  assert.ok(rules.has('slop-5-emoji'), 'missing slop-5-emoji');
  assert.ok(rules.has('slop-6-repeated-layout'), 'missing slop-6-repeated-layout');
  assert.ok(rules.has('brand-drift-color'), 'missing brand-drift-color');
});

// 5b. Redesign anti-reskin & old-asset-carryover check
test('auditRedesignDiff catches reskin-only layouts and reused old images', () => {
  const oldHtml = '<header><nav></nav></header><main><section><h1>Old</h1><img src="/assets/old-map.png" /></section><section><form></form></section></main><footer></footer>';
  const reskinHtml = '<header><nav></nav></header><main><section><h1>New Colour</h1><img src="/images/old-map.png" /></section><section><form></form></section></main><footer></footer>';
  const findings = auditRedesignDiff(oldHtml, reskinHtml, 'test');
  const rules = new Set(findings.map((f) => f.rule));
  assert.ok(rules.has('redesign-old-asset-carryover'), 'missing redesign-old-asset-carryover');
  assert.ok(rules.has('redesign-reskin-only'), 'missing redesign-reskin-only');

  const trueRedesignHtml = '<main><article><h1>Fresh Story</h1><img src="/assets/editorial-hero.webp" /><aside></aside></article></main>';
  const cleanFindings = auditRedesignDiff(oldHtml, trueRedesignHtml, 'test');
  assert.equal(cleanFindings.length, 0, JSON.stringify(cleanFindings));
});

// 5c. Motion craft check on full pages (flags zero motion AND weak colour-only hovers)
test('slop-audit flags zero motion and weak colour-only hovers, passes real @keyframes + transform', () => {
  const staticPage = '<html><body><main style="background:#f7f4ef;color:#1b1917;"><h1>Static</h1></main></body></html>';
  const staticFindings = auditContent(validBrand, 'static.html', staticPage);
  assert.ok(staticFindings.some((f) => f.rule === 'craft-no-motion'), 'missing craft-no-motion');

  const weakHoverPage = '<html><head><style>.btn{transition:color 0.2s;}</style></head><body><main style="background:#f7f4ef;color:#1b1917;"><h1>Flat</h1></main></body></html>';
  const weakFindings = auditContent(validBrand, 'weak.html', weakHoverPage);
  assert.ok(weakFindings.some((f) => f.rule === 'craft-weak-motion'), 'missing craft-weak-motion');

  const livingPage = '<html><head><style>@keyframes printIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.btn{transition:transform .2s}.btn:active{transform:scale(0.98)}</style></head><body><main style="background:#f7f4ef;color:#1b1917;"><h1>Living</h1></main></body></html>';
  const livingFindings = auditContent(validBrand, 'living.html', livingPage);
  assert.equal(livingFindings.length, 0, JSON.stringify(livingFindings));
});

// 5d. Repeated photo check + audience/story enforcement
test('flags repeated photos across sections and missing brand audience/story', () => {
  const repeatedHtml = '<main><img src="/img/dish.jpg" /><img src="/img/dish.jpg" /><img src="/img/dish.jpg" /></main>';
  const repFindings = auditContent(validBrand, 'menu.html', repeatedHtml);
  assert.ok(repFindings.some((f) => f.rule === 'craft-repeated-image'), 'missing craft-repeated-image');

  const noAudience = structuredClone(validBrand);
  delete noAudience.brand.audience;
  delete noAudience.brand.story;
  const res = validateDesignSystem(noAudience);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('brand.audience')));
  assert.ok(res.errors.some((e) => e.includes('brand.story')));
});

// 5e. UX Design Thinking Foundation validation (oracle: Google UX Design Thinking + anti-fake-research citation rules)
test('validates ux citations, rapid sketching, low-fi wireframes, and rejects fake URLs', () => {
  const cleanRes = validateDesignSystem(validBrand);
  assert.equal(cleanRes.ok, true, cleanRes.errors.join('; '));
  assert.equal(cleanRes.warnings.length, 0);

  const legacy = structuredClone(validBrand);
  delete legacy.ux;
  const legacyRes = validateDesignSystem(legacy);
  assert.equal(legacyRes.ok, true);
  assert.ok(legacyRes.warnings.some((w) => w.includes('ux block omitted')));

  const fakeUx = structuredClone(validBrand);
  fakeUx.ux.researchSources = [{ source: 'Fake Study', url: 'https://example.com/fake', finding: 'Invented' }];
  fakeUx.ux.problemStatement = '';
  fakeUx.ux.primaryPersona.frustration = '[KEY_PAIN_POINT]';
  fakeUx.ux.informationArchitecture = [];
  fakeUx.ux.rapidSketchingCompleted = false;
  fakeUx.ux.lowFiWireframeCompleted = false;
  fakeUx.ux.colorBlindSafe = false;
  const badRes = validateDesignSystem(fakeUx);
  assert.equal(badRes.ok, false);
  assert.ok(badRes.errors.some((e) => e.includes('example.com')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.problemStatement')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.primaryPersona.frustration')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.informationArchitecture')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.rapidSketchingCompleted')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.lowFiWireframeCompleted')));
  assert.ok(badRes.errors.some((e) => e.includes('ux.colorBlindSafe')));

  // Unverified assumption requires non-leading interviewQuestions
  const unverifiedNoQ = structuredClone(validBrand);
  unverifiedNoQ.ux.researchSources = [{ source: 'Internal assumption', url: 'unverified-assumption', finding: 'Needs validation' }];
  unverifiedNoQ.ux.interviewQuestions = [];
  const unvRes = validateDesignSystem(unverifiedNoQ);
  assert.equal(unvRes.ok, false);
  assert.ok(unvRes.errors.some((e) => e.includes('ux.interviewQuestions')));
});

// 5f. Footer craft check (oracle: user's anti-lazy-4-column-footer rule & 11 Footer Craft Directions)
test('slop-audit flags lazy generic 4-column link-dump footer and passes crafted footers', () => {
  const lazyFooterHtml = `
    <main style="background:#f7f4ef;color:#1b1917;">
      <footer>
        <div><strong>Brand</strong><p>Short tagline.</p></div>
        <ul><li><a href="#">A</a></li><li><a href="#">B</a></li><li><a href="#">C</a></li><li><a href="#">D</a></li></ul>
        <ul><li><a href="#">E</a></li><li><a href="#">F</a></li><li><a href="#">G</a></li></ul>
        <ul><li><a href="#">H</a></li><li><a href="#">I</a></li><li><a href="#">J</a></li></ul>
        <p>© 2026 Brand</p>
      </footer>
    </main>`;
  const lazyFindings = auditContent(validBrand, 'lazy-footer.html', lazyFooterHtml);
  assert.ok(lazyFindings.some((f) => f.rule === 'craft-generic-footer'), 'missing craft-generic-footer');

  const craftedFooterHtml = `
    <main style="background:#f7f4ef;color:#1b1917;">
      <footer class="footer-engraving" style="background:#2d6a4f;color:#f7f4ef;">
        <svg aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="#f7f4ef" fill="none"/></svg>
        <p class="footer-wordmark">KopiLedger</p>
        <ul><li><a href="#">Journal</a></li><li><a href="#">Press</a></li><li><a href="#">Contact</a></li></ul>
      </footer>
    </main>`;
  const craftedFindings = auditContent(validBrand, 'crafted-footer.html', craftedFooterHtml);
  assert.equal(craftedFindings.length, 0, JSON.stringify(craftedFindings));
});

// 5g. Button dot ban (oracle: user rule banning decorative dots/circles inside buttons)
test('slop-audit flags decorative dots inside buttons and passes clean buttons', () => {
  const bulletBtnHtml = '<main style="background:#f7f4ef;color:#1b1917;"><button class="btn-primary">• Start Project</button></main>';
  const bulletFindings = auditContent(validBrand, 'bullet-btn.html', bulletBtnHtml);
  assert.ok(bulletFindings.some((f) => f.rule === 'slop-button-dot'), 'missing slop-button-dot for bullet char');

  const spanDotBtnHtml = '<main style="background:#f7f4ef;color:#1b1917;"><a class="btn-primary" href="#"><span class="btn-dot"></span>Book Now</a></main>';
  const spanDotFindings = auditContent(validBrand, 'span-dot-btn.html', spanDotBtnHtml);
  assert.ok(spanDotFindings.some((f) => f.rule === 'slop-button-dot'), 'missing slop-button-dot for dot span');

  const cleanBtnHtml = '<main style="background:#f7f4ef;color:#1b1917;"><button class="btn-primary">Start Project</button></main>';
  const cleanFindings = auditContent(validBrand, 'clean-btn.html', cleanBtnHtml);
  assert.equal(cleanFindings.length, 0, JSON.stringify(cleanFindings));
});

// 5i. Anti-formality research check (oracle: reject bare homepages on ANY domain and bare subreddit roots)
test('check-design-system rejects bare homepages on any domain and bare subreddit roots', () => {
  const lazyReddit = structuredClone(validBrand);
  lazyReddit.ux.researchSources = [{ category: 'public-platform', source: 'Reddit', url: 'https://www.reddit.com/r/Khan/', finding: 'General complaint' }];
  const r1 = validateDesignSystem(lazyReddit);
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some((e) => e.includes('bare homepage or subreddit root')));

  for (const bareUrl of ['https://www.trustpilot.com/', 'https://www.frontiersin.org/', 'https://www.future-ed.org/', 'https://www.kqed.org/']) {
    const lazyRoot = structuredClone(validBrand);
    lazyRoot.ux.researchSources[0] = { category: 'article', source: 'Bare Root', url: bareUrl, finding: 'Users complain' };
    const rr = validateDesignSystem(lazyRoot);
    assert.equal(rr.ok, false, `Expected bare URL to fail: ${bareUrl}`);
    assert.ok(rr.errors.some((e) => e.includes('bare homepage or subreddit root')), `Missing bare-homepage error for ${bareUrl}`);
  }
});

// 5k. Strict research breadth, category coverage, domain diversity, and max-1 Reddit cap
test('check-design-system enforces 10+ sources, all 6 categories, 6+ domains, and max 1 Reddit link', () => {
  // Fewer than 10 sources fails
  const tooFew = structuredClone(validBrand);
  tooFew.ux.researchSources = tooFew.ux.researchSources.slice(0, 5);
  const rFew = validateDesignSystem(tooFew);
  assert.equal(rFew.ok, false);
  assert.ok(rFew.errors.some((e) => e.includes('at least 10 cited sources')));

  // More than 1 Reddit link fails even with 10 sources and all 6 categories
  const twoReddit = structuredClone(validBrand);
  twoReddit.ux.researchSources[8] = {
    category: 'public-platform',
    source: 'Second Reddit thread',
    url: 'https://www.reddit.com/r/coffee/comments/2b/second_thread/',
    finding: 'Extra Reddit pain point'
  };
  const rReddit = validateDesignSystem(twoReddit);
  assert.equal(rReddit.ok, false);
  assert.ok(rReddit.errors.some((e) => e.includes('at most 1 Reddit link')));

  // Missing a required category fails
  const missingCat = structuredClone(validBrand);
  missingCat.ux.researchSources = missingCat.ux.researchSources.map((s) =>
    s.category === 'news' ? { ...s, category: 'article' } : s
  );
  const rCat = validateDesignSystem(missingCat);
  assert.equal(rCat.ok, false);
  assert.ok(rCat.errors.some((e) => e.includes('Missing: news')));

  // Fewer than 6 distinct domains fails
  const lowDomains = structuredClone(validBrand);
  lowDomains.ux.researchSources = lowDomains.ux.researchSources.map((s, i) => ({
    ...s,
    url: `https://samehost.org/articles/post-${i}`
  }));
  const rDom = validateDesignSystem(lowDomains);
  assert.equal(rDom.ok, false);
  assert.ok(rDom.errors.some((e) => e.includes('at least 6 independent domains')));

  // Pure unverified-assumption with interviewQuestions still passes
  const unverifiedOk = structuredClone(validBrand);
  unverifiedOk.ux.researchSources = [
    { source: 'Internal assumption', url: 'unverified-assumption', finding: 'Needs validation' }
  ];
  unverifiedOk.ux.interviewQuestions = ['Walk me through the last time you tracked a small purchase.'];
  assert.equal(validateDesignSystem(unverifiedOk).ok, true);
});

// 5l. 2-Lens Inspiration structured gate (pstack Encode-Lessons-in-Structure)
test('check-design-system enforces structured craft.inspiration fields, liveProducts, blocked fallback, and uiTrace', () => {
  const noInsp = structuredClone(validBrand);
  delete noInsp.craft.inspiration;
  assert.equal(validateDesignSystem(noInsp).ok, false);

  const noLive = structuredClone(validBrand);
  noLive.craft.inspiration.inDomain.liveProducts = [];
  const rLive = validateDesignSystem(noLive);
  assert.equal(rLive.ok, false);
  assert.ok(rLive.errors.some((e) => e.includes('liveProducts')));

  const fakeLive = structuredClone(validBrand);
  fakeLive.craft.inspiration.inDomain.liveProducts = ['https://example.com/fake'];
  assert.equal(validateDesignSystem(fakeLive).ok, false);

  const blockedNoAsk = structuredClone(validBrand);
  blockedNoAsk.craft.inspiration.outsideIndustry.pinterest = 'blocked-asked-user';
  blockedNoAsk.craft.inspiration.blockedFallbackAskedUser = false;
  const rBlocked = validateDesignSystem(blockedNoAsk);
  assert.equal(rBlocked.ok, false);
  assert.ok(rBlocked.errors.some((e) => e.includes('blockedFallbackAskedUser')));

  const blockedAsked = structuredClone(blockedNoAsk);
  blockedAsked.craft.inspiration.blockedFallbackAskedUser = true;
  assert.equal(validateDesignSystem(blockedAsked).ok, true);

  const noTrace = structuredClone(validBrand);
  noTrace.craft.inspiration.uiTrace = ['Only one entry'];
  const rTrace = validateDesignSystem(noTrace);
  assert.equal(rTrace.ok, false);
  assert.ok(rTrace.errors.some((e) => e.includes('uiTrace')));
});

// 5m. Warm-beige full-page canvas restriction (restrict to 1-2 sections unless explicitly allowed)
test('check-design-system rejects warm beige full-page background unless allowWarmBeigeCanvas is true', () => {
  const beigeHex = structuredClone(validBrand);
  beigeHex.colors.roles.background.value = '#f6f2e9';
  const rHex = validateDesignSystem(beigeHex);
  assert.equal(rHex.ok, false);
  assert.ok(rHex.errors.some((e) => e.includes('warm beige full-page canvas')));

  const beigeOklch = structuredClone(validBrand);
  beigeOklch.colors.roles.background.value = 'oklch(0.95 0.02 85)';
  assert.equal(validateDesignSystem(beigeOklch).ok, false);

  const beigeAllowed = structuredClone(beigeHex);
  beigeAllowed.colors.allowWarmBeigeCanvas = true;
  assert.equal(validateDesignSystem(beigeAllowed).ok, true);

  const coolCanvas = structuredClone(validBrand);
  coolCanvas.colors.roles.background.value = '#f4f6f9';
  assert.equal(validateDesignSystem(coolCanvas).ok, true);
});

// 5n. Stuck loading placeholder check (pstack Prove-It-Works)
test('slop-audit catches unrendered Loading... placeholder text', () => {
  const stuckHtml = '<main style="background:#fafafa;color:#1b1917;"><div>Loading records...</div></main>';
  const findings = auditContent(validBrand, 'stuck.html', stuckHtml);
  assert.ok(findings.some((f) => f.rule === 'craft-loading-placeholder'), 'missing craft-loading-placeholder');
});

// 5o. Project goals / measurable success metrics check
test('check-design-system enforces at least 2 observable ux.successMetrics', () => {
  const missingMetrics = structuredClone(validBrand);
  delete missingMetrics.ux.successMetrics;
  const r1 = validateDesignSystem(missingMetrics);
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some((e) => e.includes('ux.successMetrics')));

  const oneMetric = structuredClone(validBrand);
  oneMetric.ux.successMetrics = ['Only one check'];
  const r2 = validateDesignSystem(oneMetric);
  assert.equal(r2.ok, false);
  assert.ok(r2.errors.some((e) => e.includes('ux.successMetrics')));
});

// 6. End-to-end CLI smoke test in a temp directory
test('CLI scripts work end-to-end on real files', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-design-test-'));
  try {
    const dsFile = path.join(tmp, 'design-system.json');
    const tokFile = path.join(tmp, 'tokens.css');
    const htmlFile = path.join(tmp, 'index.html');
    fs.writeFileSync(dsFile, JSON.stringify(validBrand, null, 2));
    fs.writeFileSync(htmlFile, '<main style="background:#f7f4ef;color:#1b1917;"><h1>Hi</h1></main>');

    const scriptsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts');
    execFileSync(process.execPath, [path.join(scriptsDir, 'check-design-system.mjs'), dsFile], { stdio: 'pipe' });
    execFileSync(process.execPath, [path.join(scriptsDir, 'generate-tokens.mjs'), dsFile, tokFile], { stdio: 'pipe' });
    execFileSync(process.execPath, [path.join(scriptsDir, 'slop-audit.mjs'), dsFile, htmlFile], { stdio: 'pipe' });
    execFileSync(process.execPath, [path.join(scriptsDir, 'check-skill.mjs')], { stdio: 'pipe' });
    assert.ok(fs.existsSync(tokFile));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

console.log(`\nPASS: ${passed} tests passed, 0 failed.`);
