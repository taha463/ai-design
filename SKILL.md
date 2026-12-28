---
name: ai-design
description: >-
  Brand-first UI design and design-system workflow modeled on Paper and
  "Ship consistent UIs with AI". Use whenever designing, redesigning, or
  building any website, web app, mobile screen, or design system so every
  product gets its own distinct brand identity instead of generic AI output.
---

# AI Design — Brand-First Design System Workflow

Every product gets its own design system before any page is coded. Do not carry over colours, fonts, copy, logos, icons, or imagery from any previous project or template.

## Hard Rules (Non-Negotiable)

1. **Never start with a generic style.** Every project starts from its own brand seed (existing website snapshot OR 3 feel words + 1 "not" word + fresh references).
2. **Inventory before building.** Extract exact computed values (`get_computed_styles` / `get_jsx` in Paper, or real CSS/DOM values in code). Do not estimate from screenshots. Show the inventory and flag anything ambiguous or inconsistent before building.
3. **Templates provide structure and depth only.** Never carry colours, fonts, copy, logos, icons, or imagery from a template's brand. If an asset is missing, leave a labelled placeholder and list it at the end. Never substitute an asset from another brand.
4. **All 8 design system parts are mandatory** before coding screens. Validate with `node scripts/check-design-system.mjs <design-system.json>`.
5. **No brand drift.** Every screen uses only the colours, fonts, sizes, radii, and spacing defined in that project's design system.
6. **Canvas Backend & Verification Gate (Never Fake Canvas Work — Always Build & Link All Local Boards).** Default to the **Unlimited Local Live Browser Canvas** ([concepts-board.template.html](./templates/concepts-board.template.html) + [design-system-page.template.html](./templates/design-system-page.template.html) opened in Chrome) so there is zero weekly action limit, zero dependency on Paper/Figma, and animations run live. **Always generate the visual `design-system.html` Design Board locally in Pass 3** (never skip it just because Paper isn't used). **Whenever pausing for user review or finishing a pass, NEVER ask them to choose blind** — ALWAYS output direct clickable links (`file:///...` and/or `http://localhost:...`) to every board created (`ux-foundation-and-wireframe.html`, `concepts-board.html`, `design-system.html`, and the live app). When the user explicitly asks to design in **Paper** or **Figma**, call the canvas MCP first (`get_guide` + `get_basic_info` in Paper) — if it errors or hits a rate limit, STOP and report the error or switch to the Local Live Browser Canvas; never claim to have drawn artboards without real tool calls.
7. **Run the Cover-the-Logo Test, 6 Slop Checks, and Visual DO/DON'T Cross-Check** on every generated page. Inspect [references/do-and-dont-visual-rules.md](./references/do-and-dont-visual-rules.md) and its annotated pictures (`assets/do-dont-*.png`), and validate statically with `node scripts/slop-audit.mjs <design-system.json> <target-dir-or-file>`.
8. **Redesign Means Re-Architecture, Not Reskinning.** When redesigning an existing site, NEVER just swap colours/fonts on top of the old layout or reuse old raw images/maps in the same slots. Follow [references/redesign-protocol.md](./references/redesign-protocol.md): challenge inherited wireframes, explore 2–3 distinct structural directions, art-direct and compose fresh visuals (using Paper's image editing, framing, masking, layering, and on-brand textures/shaders), and verify with `node scripts/slop-audit.mjs <design-system.json> <new-dir> --old <old-dir>`.
9. **Creative Direction, Tactile Lexicon & Signature Craft Before Coding.** Never settle for generic AI layouts or default fade-ins. Follow [references/creative-direction-and-craft.md](./references/creative-direction-and-craft.md), [references/tactile-component-lexicon.md](./references/tactile-component-lexicon.md), and [references/art-direction-and-image-blending.md](./references/art-direction-and-image-blending.md): derive a unique **physical metaphor**, sketch **3 radically different concepts** for user selection, pick & **always remix/tweak** tactile components fitting the site's nature, art-direct natural blended photography, add tiny-detail micro-animations (buttons, tabs, inputs, scroll), and budget **1–2 bespoke brand-native signature components** per page (enforced by `scripts/check-design-system.mjs`).
10. **No Rushed One-Shot Output — Execute the 5-Pass Craft Pipeline.** Follow [references/anti-rush-craft-pipeline.md](./references/anti-rush-craft-pipeline.md). Default to the **Unlimited Local Live Browser Canvas** for 3-concept divergence, 8-part design system boards, live `@keyframes`, tactile interactions, and browser polish; use **`image-generator`** for bespoke image creation/editing; keep **Paper MCP** and **Figma MCP** as optional canvas backends when explicitly requested.
11. **Audience, Brand Story, Nuanced Shades, Every-Page Craft & Human Imperfection.** Follow [references/brand-story-and-audience-craft.md](./references/brand-story-and-audience-craft.md): define the exact customer audience and brand story/legacy first; choose rich, nuanced OKLCH shades instead of generic crayon primaries; never repeat the same photo across sections; grade imagery warm/moody instead of harsh/over-bright; keep the exact same designer craft on secondary pages (Login, Reserve, Menu, Dashboards) as on the Hero; invent fresh human surface ideas organically rather than repeating a fixed list; and embrace **deliberate human imperfection** (intentional asymmetry, optical tension, candid warmth — never sterile robotic perfection, and never sloppy bugs).
12. **Evidence-Backed UX Design Thinking, Rapid Sketching, Low-Fi Wireframes & UX-to-UI Traceability (ZERO Fake Research).** Follow [references/ux-design-thinking-foundation.md](./references/ux-design-thinking-foundation.md): for new products, multi-page apps, and full redesigns, **NEVER invent fake personas, fake interview stats, fake quotes, or fake stories**. Run real internet research (`search_web`) on real user reviews, forums, and competitors and **cite every source URL** (or tag `[UNVERIFIED ASSUMPTION]` + provide real non-leading Research/Interview Questions when no data exists). Follow the exact sequence before visual polish: **Cited Research -> Persona & Empathy Map -> Competitor UX Gap -> Problem & Goal -> Information Architecture (IA) -> User Journey Map -> Real Storyboards (Open & Closed) -> Rapid Sketching (6–8 rough digital sketches) -> Low-Fidelity Digital Wireframes (grayscale structure only)** — plus a **lightweight Human Psychology lens** (cognitive calm, effortless reach, visual grouping, familiar mental models, reassuring closure) and **color-blindness accessibility** (never rely on colour alone; avoid color-blind-hostile pairs). **Build the final UI directly from these UX artifacts** and prove it with a **UX-to-UI Traceability Check** (every Persona frustration, Journey Map pain point, and IA section must map to real built UI — never disconnected paperwork). Prioritize user clarity over decoration in high-stakes moments.
13. **Mandatory Opening Gate & 2-Lens Inspiration (NEVER Skip — Never Tick as a Box).** On **every new project or full redesign**, **STOP BEFORE running UX research, building concepts, or writing code** and ask the user both opening questions (**Ramble on** + **Force creativity**) — wait for their reply unless they already answered both in their prompt. Then, **BEFORE writing a single line of `concepts-board.html`**, complete **both** inspiration lenses from [references/creative-direction-and-craft.md](./references/creative-direction-and-craft.md) (**in-domain:** Dribbble, Lapa Ninja, and live products; **outside-industry:** Pinterest and real-world visual worlds beyond web/app UI) and record `craft.inspiration.inDomain`, `craft.inspiration.outsideIndustry`, and `craft.inspiration.blendPrinciple` in `design-system.json` (enforced by `scripts/check-design-system.mjs`). **Actually build from both lenses** — every concept and final screen must visibly fuse concrete traits from *both* (structure/ergonomics from `inDomain` + materiality/colour/proportion/rhythm from `outsideIndustry`), never patching a photo onto a pre-written template — and **always tell the user clearly in chat** (when presenting `concepts-board.html` and at handoff) what your **in-domain inspiration** was, what your **outside-industry inspiration** was, and **how you blended both into the built design**. If any site is login-walled/gated, log it honestly and guide the user to share any real-world reference they love.

## What AI Must NOT Do (Hard Bans)

Cross-check every screen against [references/do-and-dont-visual-rules.md](./references/do-and-dont-visual-rules.md) and the annotated pictures in `assets/do-dont-*.png`. Never ship:
- One dark mood top to bottom with no people and no atmosphere (unless the brand explicitly demands it).
- The same layout repeated again and again with no rhythm (never more than 2 similar sections/card grids in a row).
- Tiny eyebrow or mono kicker text stacked above every headline.
- Gradient headlines or button gradients with no brand reason.
- Default fonts (Inter/Roboto/Arial) or monospace type used as marketing decoration (mono is strictly for values and specs).
- A row of pill badges or multiple primary buttons competing for one click in a section.
- Decorative dots (`•`, `●`, or `<span class="dot">`) placed inside buttons or CTAs — never put decorative bullet/status dots inside buttons (use clean typography, spacing, optional single-style icon/arrow, and tactile press physics instead; enforced by `slop-audit.mjs`).
- Navbar links styled like buttons or using heavy button-box hover fills — keep standard `<nav>` links as clean, quiet text links with modern restrained hovers (crisp animated hairline underline, subtle ink/opacity shift, or minimal active state) so they never look ugly or compete with the single optional primary CTA button.
- A wall of links and tiny text with no visual hierarchy.
- Raw emojis standing in for icons, mixed stock icons, or generic AI mascots with no brand story.
- Skin-deep reskins on a full redesign (same old layout skeleton + old unedited images/maps with only colour or font swaps).
- Relying on colour alone to convey meaning/status, or pairing color-blind-hostile combinations (`green/red`, `green/brown`, `blue/purple`, `green/blue`, `light green/yellow`, `blue/gray`, `green/gray`, `green/black`) without distinct lightness contrast, labels, or icons.
- Fabricating fake UX research: invented personas with zero cited sources, fake interview counts (e.g., *"4/5 participants said..."*), imaginary storyboard scenarios, or fake URLs (`example.com`). Always research real sources with citations or explicitly tag `[UNVERIFIED ASSUMPTION]`.
- Jumping straight to high-fidelity visual design on a new product/redesign without **Rapid Sketching** (6–8 rough structural sketches) and **Low-Fidelity Digital Wireframes** (grayscale boxes/labels) after Storyboarding.
- Lifeless, static pages with only flat colour-hover transitions — never ship a full page without real `@keyframes` choreography, tactile `:hover`/`:active` `transform` physics, and intentional scroll/state transitions (enforced by `slop-audit.mjs`).
- Default AI animations (`generic fadeInUp`, `generic hover translateY(-2px)`) used as the primary motion — always open [references/tactile-component-lexicon.md](./references/tactile-component-lexicon.md) and build real, theme-fitted interactive physics (remixed to this brand, never copied verbatim).
- Raw, unedited images slapped into plain rectangular boxes — **NEVER trap a hero photograph inside a hard-edged rounded rectangle box on one half of a 50/50 split**. Every hero, feature, or closing-CTA image must bleed and blend seamlessly into `--color-background` using real CSS art-direction & compositing (full-width feathered edge dissolve via `mask-image` + top/bottom background gradients, atmospheric colour-wash harmony, depth blur, or open physical compositions per [references/art-direction-and-image-blending.md](./references/art-direction-and-image-blending.md)).
- Generic SaaS **"icon-in-a-small-square-box at top-left + heading + paragraph + outline button"** feature cards (even inside a 2-column or Bento grid) — **NEVER build text-only icon-box cards**. Show real tactile product artifacts, interactive mini-previews, editorial typography spreads, or composed visual vignettes instead.
- Crude, basic hand-coded geometric/cartoon `<svg>` doodles — instead choose the visual medium the project actually demands ([references/art-direction-and-image-blending.md](./references/art-direction-and-image-blending.md)): **blended editorial photography** (`image-generator` + CSS compositing), **refined fine-line editorial / specimen-plate / monoline stamp-seal SVG illustrations** (delicate `1px–1.5px` ink strokes, archival framing, restrained accent dot, generous whitespace), refined tactile UI vignettes, or a thoughtful mix. Never force both everywhere when one medium carries the brand better.
- Hero-only or cramped mobile-width concept cards on `concepts-board.html` — always use the **full-width desktop tabbed studio** ([concepts-board.template.html](./templates/concepts-board.template.html)) and render a **complete landing page** (`Nav + Hero + 2–3 key body sections + Footer`) with real theme-matched imagery or refined illustrations **inside each concept on the first try** (never wait for the user to ask for visuals after picking).
- Repeating the 3 boring default AI section templates (centered text + 3-card grid, generic 50/50 split box, flat dark banner) across consecutive sections — keep **3-Concept Divergence** in Pass 1 intact, and build at least **2 scene-composed sections** per full page where typography, custom tactile vignette/illustration, and blended imagery work as one living composition.
- Sleepwalking into `Left Text + Right Image/Illustration` on every hero by autopilot — a clean side-by-side split is fine *only* when the project genuinely demands it. Always consult [references/hero-architecture-and-opening-craft.md](./references/hero-architecture-and-opening-craft.md) (8 Hero Architecture Lenses: *Full-Bleed Atmospheric Stage, Monumental Typographic Poster, Top Copy -> Wide Living Stage Below, Asymmetric Magazine Spread, Corner-Anchored Minimalism, Interactive Artifact Centerpiece, Horizontal Banded Panorama, Full-Bleed Architectural Split*), pull your Pass 1 concepts directly from the **top 3 structurally distinct Rapid Sketches**, and name `craft.heroArchitecture` upfront in `design-system.json` before coding hero CSS.
- Lazy, generic default AI footers on try #1 (small logo + 1-line blurb on left, 3–4 identical gray link columns on right, plain `©` bar with zero visual presence) — treat every footer as a **first-class closing experience** designed upfront from the **11 Footer Craft Directions** ([references/footer-craft-and-closing-experience.md](./references/footer-craft-and-closing-experience.md): *Editorial Layout, Artwork, Abstractions, Line & Wash, Long Exposure, Mega Footer, Accent-Color Flood, Pen & Ink, Blue Hour, Engraving, Film Grain*) strictly as inspiration adapted to the brand's story (never copied verbatim and never repeated across projects).

## The 4-Step Workflow

### Step 1: Evidence-Backed UX Framing, Rapid Sketching, Low-Fi Wireframes & Starting Point
Before starting UX research or design on a new project, **always ask the user two quick opening prompts**:
1. **Ramble on:** Invite them to share freely in plain, messy words — what they actually want, how it should feel, what they like/hate, and any real details (no neat prompt required).
2. **Force creativity:** Ask whether they want to break away from what others in the same industry are doing for an unconventional direction, or stay closer to familiar category patterns.

Then, before choosing fonts, colours, or visual layouts on any new product, multi-page app, or full redesign, run [references/ux-design-thinking-foundation.md](./references/ux-design-thinking-foundation.md) in order:
1. **Deep Secondary Research (`search_web`) with 10+ Specific Deep-Link Citations** (covering **all 6 mandatory categories**: `research-paper`, `article`, `blog`, `news`, `review`, `public-platform` across 6+ distinct domains, **at most 1 Reddit link**, and **zero bare homepages** — enforced by `check-design-system.mjs`) + **5–8 sharp, decision-changing Research/Interview Questions** (zero loose textbook filler).
2. **Evidence-Backed Persona, Empathy Map, Deep 5-Point Competitor Teardown** (*what they do & how they work, what they have, vulnerabilities/lacks, category visual/voice clichés, and how we grab the opportunity*), **Problem & Goal Statements**.
3. **Information Architecture (IA)** tree -> **User Journey Map** -> **Real Storyboards (Open & Closed)**.
4. **Rapid Sketching (6–8 rough digital sketches)** -> **Low-Fidelity Digital Wireframes** (strictly grayscale structure & flow).
*(For small single-component edits, scale down to a 2-line Problem/Goal + Accessibility check.)*

Then choose **A** (existing website) or **B** (starting from scratch):
- **A. Start from your website:** Snapshot the site (Paper Chrome extension -> Paper canvas, or inspect live CSS/DOM). Remember: the snapshot copies the current look, including anything generic — expect to change things. If the user asks for a **full redesign**, read [references/redesign-protocol.md](./references/redesign-protocol.md) and treat the old site's layout skeletons and raw images/maps as **inherited patterns to challenge and replace**, not blueprints to copy.
- **B. Start from scratch:**
  1. If the product still needs a **brand name**, follow the **4 Principles of Effective Brand Naming** in [references/brand-story-and-audience-craft.md](./references/brand-story-and-audience-craft.md) (*short & compact, easy to recall, smooth to pronounce, distinct from existing brands*) and score candidates rather than inventing generic AI names.
  2. Write **three words** for how the product should feel, and **one word** it should not.
  3. Pick a fresh reference, font pair, and colour palette (e.g., `getdesign.md` for design systems of big brands, `fontpair.co/playground` for font pairs and colours). Never reuse the last project's palette or fonts.
  4. Record the brand seed on one Paper artboard (or fill out [brand-seed.template.json](./templates/brand-seed.template.json)): logo/wordmark, named colours, and two fonts.

**Done when:** One Paper artboard or `brand-seed.json` shows the brand (snapshot A, or logo + colours + fonts B).

### Step 2: Build Your Design System & Local Visual Design Board
Always build one complete visual **Design System Board** (`design-system.html` using [design-system-page.template.html](./templates/design-system-page.template.html)) alongside `design-system.json` (from [design-system.template.json](./templates/design-system.template.json)) on the **Local Live Browser Canvas** — never skip the visual Design Board when Paper is not connected (Paper artboards are optional). Give the user a clickable link to inspect `design-system.html`.

Read [references/workbook-workflow.md](./references/workbook-workflow.md) for the exact 6-part prompt and rules, and [references/design-system-checklist.md](./references/design-system-checklist.md) for the specimen format (`label`, `example`, `spec line`).

**Mandatory 8-Part Checklist:**
- [ ] **Logo** — A wordmark in text is fine. Add versions for light and dark backgrounds.
- [ ] **Typography** — Two fonts: one for headings, one for body. (Mono optional, strictly for values and specs.)
- [ ] **Font sizes** — A short scale of five steps.
- [ ] **Color** — Named roles such as `background`, `text`, `primary`, and `accent`, not just hex codes. Use OKLCH / uniform contrast principles ([references/paper-canvas-and-color.md](./references/paper-canvas-and-color.md)).
- [ ] **Buttons** — Primary and secondary, with their states (`default`, `hover`, `active`, `focus`, `disabled`).
- [ ] **Icons** — One style, one stroke weight.
- [ ] **Photos, illustration** — The subject, the mood, and the crop, in a few rules.
- [ ] **Spacing** — One scale and one corner radius, used everywhere.

**Validate and emit tokens:**
```bash
node scripts/check-design-system.mjs path/to/design-system.json
node scripts/generate-tokens.mjs path/to/design-system.json path/to/tokens.css
```

**Done when:** All 8 parts exist on one design system page/spec, `check-design-system.mjs` passes with 0 errors, and tokens are bound to fills, text, radii, and spacing.

### Step 3: Build New Pages From the Design System (With Mandatory 4-Layer Motion)
Do not re-explain the brand when creating a screen (login, pricing, dashboard, landing, or mobile at `375 px` wide). Reference the design system artboard/file directly:
- In Paper MCP: `Referring to "[design system artboard]" artboard, please create a [page] for [product], which [what people can do or see on it]. Use only the colours, fonts, sizes and spacing from the design system artboard.`
- In code: import the generated `tokens.css` (from [tokens.template.css](./templates/tokens.template.css), including `--ease-brand` and `--duration-*`) and build with real CSS flex/grid layout so components map cleanly to React/Tailwind.
- **Mandatory 4-Layer Motion (Never Ship Flat Static Pages — Enforced by `slop-audit.mjs`):**
  1. **Entry & Scroll Choreography:** Real `@keyframes` + scroll reveal (`IntersectionObserver` / staggered entry) matched to the brand's physical metaphor (never generic fade-in-up on every element).
  2. **Tactile Button & Control Physics:** Real `transform` press detents (`:active { transform: scale(0.98) translateY(1px); }`), micro icon nudges, or `Fullstop`/`Relay` state transitions — never colour-only hovers.
  3. **Interactive State Transitions:** Smooth sliding active tab/pill indicators, smooth accordion/drawer expansion, and tactile input focus-ring glide using `var(--ease-brand)`.
  4. **1–2 Live Signature Brand-Native Interactions:** Open [references/tactile-component-lexicon.md](./references/tactile-component-lexicon.md) proactively (never wait for the user to ask for archetype names they don't know), pick 1–2 fitting tactile archetypes, remix at least 2 dimensions to match this brand's physical metaphor, and build them working live in CSS/JS (plus `@media (prefers-reduced-motion: reduce)` respect).
- **First-Try Hero & Footer Craft:** Before writing page CSS, commit to both `craft.heroArchitecture` ([references/hero-architecture-and-opening-craft.md](./references/hero-architecture-and-opening-craft.md), traced directly from your Rapid Sketches according to what the brand demands) and `craft.footerDirection` ([references/footer-craft-and-closing-experience.md](./references/footer-craft-and-closing-experience.md)) so both the opening impression and the closing exhale feel unmistakably human and brand-native on the very first try.

**Done when:** The new page uses the project's colours, fonts, buttons, spacing, and all 4 motion layers without extra instructions.

### Step 4: Spot the Slop & Fix It
First, **cover the logo**: *Could this page belong to any of 100 products?*

Run the 6 checks from [references/spot-the-slop.md](./references/spot-the-slop.md) and execute the deterministic auditor:
```bash
node scripts/slop-audit.mjs path/to/design-system.json path/to/src
```
Fix every finding using its exact one-sentence fix:
1. Tiny eyebrow text above every headline -> Remove the small text above each headline.
2. Gradients with no brand reason -> Remove all gradients unless the design system defines one.
3. Default fonts, with mono as decoration -> Use only the fonts in the design system. Use mono only for values and specs.
4. Pills, badges and too many buttons -> Remove the badges and pills. Keep one primary button in each section.
5. Emoji, stock icons and generic mascots -> Replace emoji and stock icons with icons in the design system's icon style.
6. The same layout again and again -> Vary the section layouts and spacing. Don't repeat the same card layout more than twice in a row.

**Done when:** `slop-audit.mjs` passes with 0 errors, every small part works together like a family (ask: *does it belong here, strengthen the whole, and sit right with the other elements?* — ordinary + coherent beats impressive + disconnected), and when you cover the logo again, it still looks unmistakably like this brand.

## References & Assets

- [Workbook Workflow & Exact Prompts](./references/workbook-workflow.md)
- [8-Part Design System Checklist & Specimen Pattern](./references/design-system-checklist.md)
- [Spot the Slop & One-Sentence Fixes](./references/spot-the-slop.md)
- [Visual DO vs. DO NOT Cross-Check Guide](./references/do-and-dont-visual-rules.md)
- [Full Redesign Protocol (Re-Architecture & Art Direction)](./references/redesign-protocol.md)
- [Creative Direction, Physical Metaphors & Signature Craft](./references/creative-direction-and-craft.md)
- [Tactile Component Lexicon & Micro-Animation Craft](./references/tactile-component-lexicon.md)
- [Designer Image Art Direction & Seamless Blending](./references/art-direction-and-image-blending.md)
- [Hero Architecture & Opening Craft (8 Inspiration Lenses)](./references/hero-architecture-and-opening-craft.md)
- [Footer Craft & Closing Experience (11 Artistic Directions)](./references/footer-craft-and-closing-experience.md)
- [Brand Story, Audience & Human Craft Principles](./references/brand-story-and-audience-craft.md)
- [UX Design Thinking Foundation (Personas, IA, Journey Maps, Storyboards & Accessibility)](./references/ux-design-thinking-foundation.md)
- [5-Pass Anti-Rush Craft Pipeline (Paper + Image Gen + Motion)](./references/anti-rush-craft-pipeline.md)
- [Paper Canvas, MCP, CSS Flex Handoff & OKLCH Color](./references/paper-canvas-and-color.md)
- [Structural Case Study: mynewsbrief](./references/case-study-mynewsbrief.md)
- Templates: [concepts-board.template.html](./templates/concepts-board.template.html), [brand-seed.template.json](./templates/brand-seed.template.json), [design-system.template.json](./templates/design-system.template.json), [design-system-page.template.html](./templates/design-system-page.template.html), [tokens.template.css](./templates/tokens.template.css)
- Visual References: [assets/](./assets/) (`craft-ref-01-*.jpg` through `craft-ref-08-*.png`, `do-dont-01-*.png` through `do-dont-05-*.png`, `paper-onboarding-a-mcp.png` through `paper-onboarding-e-oklch-color.png`, `paper-roadmap-tokens.png`)
