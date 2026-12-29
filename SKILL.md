---
name: ai-design
description: >-
  Brand-first UI design and design-system workflow modeled on Paper and
  "Ship consistent UIs with AI". Use whenever designing, redesigning, or
  building any website, web app, mobile screen, or design system so every
  product gets its own distinct brand identity instead of generic AI output.
---

# AI Design — Brand-First Design System Workflow

Every product gets its own design system before any page is coded. Zero carryover of colours, fonts, copy, logos, icons, or imagery from prior projects or templates.

## Design Principles

- **One world:** even standout moments serve the whole, never show off on their own.
- **Coherence over flash:** ordinary + coherent beats impressive + disconnected.
- **Clarity in high-stakes moments:** never trade comprehension for decoration.
- **Structure before pixels:** research, inspiration, and wireframes come before CSS.
- **Evidence over guesses:** cite real sources, measure against `ux.successMetrics`, verify live output.

## Hard Rules (Trigger -> Action)

1. **New project or full redesign ->** STOP before research, concepts, or code. Ask both **Ramble on** (plain, messy thoughts on what they want) and **Force creativity** (break away from category norms vs. stay familiar), and wait for their reply unless already answered.
2. **Inside UX Foundation (before Rapid Sketching & Wireframes) ->** Complete both inspiration lenses ([creative-direction-and-craft.md](./references/creative-direction-and-craft.md)): **in-domain** (`dribbble`, `lapaNinja`, `liveProducts`) + **outside-industry** (`pinterest`, `realWorldSource`). Display them inside `ux-foundation-and-wireframe.html` and fill `craft.inspiration` in `design-system.json` (`check-design-system.mjs` rejects missing fields).
3. **Any inspiration site blocked/login-walled ->** Mark it `"blocked-asked-user"`, STOP, ask the user to inspect it or share any real-world image/object they love, and set `blockedFallbackAskedUser: true`.
4. **Building concepts or final UI ->** Derive each of the 3 concepts in `concepts-board.html` **directly from extracted inspiration DNA** (materiality, dividers/framing, typography/metadata rhythm, colour tension — 3 distinct blends, never internal AI defaults). Fill `data-insp-source`, `data-insp-dna`, and `craft.inspiration.uiTrace` (2+ built sections), and tell the user in chat: (1) in-domain inspiration, (2) outside-industry inspiration, (3) how both were blended into each concept.
5. **No brand yet ->** Start from a brand seed (snapshot A, OR 3 feel words + 1 "not" word + fresh references B) via [brand-seed.template.json](./templates/brand-seed.template.json).
6. **Existing site ->** Extract exact computed CSS/DOM values (never guess from screenshots). On a full redesign, follow [redesign-protocol.md](./references/redesign-protocol.md) and pass `--old <old-dir>` to `slop-audit.mjs`.
7. **Missing asset ->** Leave a labelled placeholder and list it in `missingAssets`. Never substitute another brand's asset.
8. **All 8 design system parts + UX + Craft ->** Validate with `node scripts/check-design-system.mjs <design-system.json>` before coding screens.
9. **Local Live Browser Canvas (default) ->** Always build & link `ux-foundation-and-wireframe.html`, `concepts-board.html`, and `design-system.html` (never ask the user to choose blind). Paper/Figma MCP is optional; if requested and it fails, stop and switch to local HTML.
10. **No brand drift ->** Every screen uses only the tokens in that project's `design-system.json` / `tokens.css` (plus audience, brand story, nuanced OKLCH shades, and equal craft on secondary pages per [brand-story-and-audience-craft.md](./references/brand-story-and-audience-craft.md)).
11. **Zero fake UX research ->** Follow [ux-design-thinking-foundation.md](./references/ux-design-thinking-foundation.md): real `search_web` citations (10+ deep links, all 6 categories, 6+ domains, max 1 Reddit link, zero bare homepages) or tag `[UNVERIFIED ASSUMPTION]` + non-leading interview questions.
12. **5-Pass pipeline ->** Execute [anti-rush-craft-pipeline.md](./references/anti-rush-craft-pipeline.md) in order; never rush to one-shot code.
13. **Verification gate ->** Run `node scripts/slop-audit.mjs <design-system.json> <target>`, cross-check [do-and-dont-visual-rules.md](./references/do-and-dont-visual-rules.md), and run the Whole-Experience Coherence Check + Cover-the-Logo Test.
14. **Before declaring done (`Prove It Works`) ->** Verify the live rendered page in Chrome after client scripts run, inspecting desktop + `375px` screenshots and console output directly. Proxies (static HTML, build logs) do not count. Fix any defect before handoff.

## Hard Bans (Never Ship)

- One dark mood top to bottom with no atmosphere (unless the brand explicitly demands it).
- Same layout or card grid repeated more than twice in a row.
- Tiny eyebrow/mono kicker above every headline, or mono used as marketing decoration (values/specs only).
- Gradients on headlines/buttons without a brand reason, default fonts (Inter/Roboto/Arial), pill/badge rows, or competing primary buttons.
- Decorative dots inside buttons (`•`, `●`, `<span class="dot">`), or `<nav>` links styled like heavy buttons (use quiet text links + subtle hover).
- Raw emojis as icons, mixed icon styles, or generic AI mascots.
- Color-only status cues or color-blind-hostile pairs (`green/red`, `green/brown`, `blue/purple`, `green/blue`, `light green/yellow`, `blue/gray`, `green/gray`, `green/black`).
- Fake personas, fake stats, fake quotes, bare homepages, or `example.com` URLs.
- Skipping **Rapid Sketching (6–8 sketches)** or **Low-Fi Grayscale Wireframes** before high-fi visual design.
- Static pages with flat colour-only hovers, or generic `fadeInUp` / `translateY(-2px)` as primary motion.
- Raw hero photos trapped inside a hard rounded box on a 50/50 split (bleed & blend per [art-direction-and-image-blending.md](./references/art-direction-and-image-blending.md)).
- Text-only SaaS icon-box feature cards, crude cartoon `<svg>` doodles, or hero-only/mobile-width cards on `concepts-board.html`.
- Autopilot `Left Text + Right Image` heroes ([hero-architecture-and-opening-craft.md](./references/hero-architecture-and-opening-craft.md)) or lazy 4-column gray link-dump footers ([footer-craft-and-closing-experience.md](./references/footer-craft-and-closing-experience.md)).

## The 4-Step Workflow

### Step 1: Opening Gate, UX Foundation, Sketches & Brand Seed
1. Ask **Ramble on** + **Force creativity** (Hard Rule #1). Wait for reply.
2. Run [ux-design-thinking-foundation.md](./references/ux-design-thinking-foundation.md): Cited Research (10+ deep links, 6 categories, 6+ domains, max 1 Reddit) + 5–8 sharp interview questions + **2-Lens Design Inspiration** (Hard Rules #2–#4, shown in `ux-foundation-and-wireframe.html`) -> Persona, Empathy Map & 5-Point Competitor Teardown -> Problem & Goal -> IA -> Journey Map -> Real Storyboards (Open & Closed) -> Rapid Sketching (6–8 rough digital sketches built FROM inspiration) -> Low-Fi Grayscale Wireframes. *(Single-component edits: 2-line Problem/Goal + Accessibility check.)*
3. Build 3 complete desktop concepts in `concepts-board.html` ([concepts-board.template.html](./templates/concepts-board.template.html)) directly from your inspiration DNA + sketches, and share links + inspiration blend summary.
4. Pick **A** (snapshot existing site; full redesign -> [redesign-protocol.md](./references/redesign-protocol.md)) or **B** (brand seed: 4 naming principles in [brand-story-and-audience-craft.md](./references/brand-story-and-audience-craft.md), 3 feel words + 1 "not" word, fresh palette/fonts via `getdesign.md` or `fontpair.co/playground`, save `brand-seed.json`).

**Done when:** User has seen `ux-foundation-and-wireframe.html`, `concepts-board.html`, and the 2-lens blend summary.

### Step 2: 8-Part Design System & Visual Design Board
Build `design-system.json` ([design-system.template.json](./templates/design-system.template.json)) AND `design-system.html` ([design-system-page.template.html](./templates/design-system-page.template.html)) locally. See [workbook-workflow.md](./references/workbook-workflow.md) and [design-system-checklist.md](./references/design-system-checklist.md).

Mandatory 8 parts: **Logo** (light/dark) · **Typography** (heading + body, optional mono) · **Font sizes** (5 steps) · **Color** (named OKLCH/hex roles per [paper-canvas-and-color.md](./references/paper-canvas-and-color.md)) · **Buttons** (primary + secondary, 5 states) · **Icons** (1 style, 1 stroke) · **Photos/illustration** (subject, mood, crop) · **Spacing** (1 scale, 1 corner radius).

```bash
node scripts/check-design-system.mjs path/to/design-system.json
node scripts/generate-tokens.mjs path/to/design-system.json path/to/tokens.css
```

**Done when:** `check-design-system.mjs` exits 0 and `design-system.html` is linked to the user.

### Step 3: Build Screens (With 4-Layer Motion)
Import `tokens.css` ([tokens.template.css](./templates/tokens.template.css)). Commit to `craft.heroArchitecture` (8 Hero Lenses) and `craft.footerDirection` (11 Footer Directions) upfront. Ship all 4 motion layers:
1. Entry & scroll choreography (`@keyframes` + reveal, matched to physical metaphor).
2. Tactile press/hover `transform` physics (never colour-only hovers).
3. Smooth state transitions (tabs, accordions, focus ring via `var(--ease-brand)`).
4. 1–2 live brand-native signature components from [tactile-component-lexicon.md](./references/tactile-component-lexicon.md) (respect `prefers-reduced-motion`).

**Done when:** Screens use only project tokens, visibly implement both inspiration lenses (`uiTrace`), and run all 4 motion layers.

### Step 4: Spot the Slop & Fix It
```bash
node scripts/slop-audit.mjs path/to/design-system.json path/to/src
```
Fix all 6 signs ([spot-the-slop.md](./references/spot-the-slop.md)): eyebrows -> cut · unbranded gradients -> remove · default/decorative mono -> use system fonts · pill/button spam -> 1 primary CTA · emoji/stock icons -> match icon style · repeated layouts -> vary rhythm.

**Done when:** `slop-audit.mjs` exits 0, every small part works together like a family (ask: *does it belong here, strengthen the whole, and sit right with the other elements?* — ordinary + coherent beats impressive + disconnected), and covering the logo still feels unmistakably like this brand.

## References & Assets

- [Workbook Workflow](./references/workbook-workflow.md) · [8-Part Checklist](./references/design-system-checklist.md) · [Spot the Slop](./references/spot-the-slop.md) · [Visual DO/DON'T](./references/do-and-dont-visual-rules.md)
- [Redesign Protocol](./references/redesign-protocol.md) · [Creative Direction & Craft](./references/creative-direction-and-craft.md) · [Tactile Lexicon](./references/tactile-component-lexicon.md) · [Image Blending](./references/art-direction-and-image-blending.md)
- [Hero Architecture (8 Lenses)](./references/hero-architecture-and-opening-craft.md) · [Footer Craft (11 Directions)](./references/footer-craft-and-closing-experience.md) · [Brand Story & Audience](./references/brand-story-and-audience-craft.md)
- [UX Design Thinking](./references/ux-design-thinking-foundation.md) · [5-Pass Pipeline](./references/anti-rush-craft-pipeline.md) · [Paper Canvas & OKLCH](./references/paper-canvas-and-color.md) · [Case Study: mynewsbrief](./references/case-study-mynewsbrief.md)
- Templates: [concepts-board.template.html](./templates/concepts-board.template.html), [brand-seed.template.json](./templates/brand-seed.template.json), [design-system.template.json](./templates/design-system.template.json), [design-system-page.template.html](./templates/design-system-page.template.html), [tokens.template.css](./templates/tokens.template.css)
- Visual References: [assets/](./assets/) (`craft-ref-01-*.jpg` through `craft-ref-08-*.png`, `do-dont-01-*.png` through `do-dont-05-*.png`, `paper-onboarding-a-mcp.png` through `paper-onboarding-e-oklch-color.png`, `paper-roadmap-tokens.png`)
