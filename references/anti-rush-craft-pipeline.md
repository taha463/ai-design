# 5-Pass Anti-Rush Craft Pipeline

Never try to rush concept, visuals, design system, interactive code, and polish in a single hurried pass. Execute these **five distinct passes** in order, using the right tool for each job.

## Studio Mode & Tool Capability Boundary

**Default Studio Mode (100% Free, Unlimited, Real Motion):** Use the **Local Live Browser Canvas** (`concepts-board.html` from [concepts-board.template.html](../templates/concepts-board.template.html), `design-system.html` from [design-system-page.template.html](../templates/design-system-page.template.html), and the live app in Chrome). Paper MCP (100 actions/week on free plan) and Figma MCP are **optional canvas backends** — only use them when the user explicitly wants to inspect or sync frames in Paper or Figma.

| Tool | What It CAN Do | What It CANNOT Do |
|---|---|---|
| **Local Live Browser Canvas (Default)** | Unlimited side-by-side interactive artboards (`Desktop` + `375px` toggle + built-in **Cover-the-Logo** button), real fonts, real `image-generator` visuals, AND live CSS `@keyframes` / tactile JS interactions in Chrome with zero weekly limits. | Does not provide a mouse-driven vector drag editor (use Paper/Figma optionally for manual drag edits). |
| **Paper MCP / Figma MCP (Optional)** | Create/edit static artboards (`create_artboard`, `write_html`, `update_styles`), bind design tokens, extract exact `get_computed_styles` / `get_jsx`, capture `get_screenshot`. | Paper free plan caps at 100 actions/week; neither Paper MCP nor Figma MCP runs live CSS animations or exposes Paper's GUI Nano Banana image editor / shaders menu. |
| **`image-generator`** | Generate AND edit/retexture/remix custom art-directed brand visuals to local image files from a brief. | Does not write layout code. |

---

## The Five Mandatory Passes

### Pass 1 — Cited UX Foundation, Rapid Sketching, Low-Fi Wireframes & 3-Concept Divergence
- Follow [ux-design-thinking-foundation.md](./ux-design-thinking-foundation.md) first (for new products, multi-page apps, and full redesigns):
  1. Run **deep, multi-source web research (`search_web`) with at least 10 verifiable deep-link URLs** covering **all 6 mandatory categories** (`research-paper`, `article`, `blog`, `news`, `review`, `public-platform`) across 6+ distinct domains with **at most 1 Reddit link** and **zero bare domain homepages or subreddit roots** (enforced by `check-design-system.mjs`) + **5–8 sharp, decision-changing Research/Interview Questions** — **AND complete 2-Lens Design Inspiration** ([creative-direction-and-craft.md](./creative-direction-and-craft.md)) right inside `ux-foundation-and-wireframe.html` before sketching.
  2. Define the **User Persona** + **Empathy Map**, **Deep 5-Point Competitor Teardown & Category White Space** (*how they work, what they have, vulnerabilities/lacks, category clichés, and how we grab the opportunity*), **Problem & Goal Statements**, **Information Architecture (IA)** tree, **User Journey Map**, and **Real Storyboards (Open & Closed)**.
  3. Run **Rapid Sketching** (6–8 rough digital structural sketches **built directly from your 2-Lens Design Inspiration** and diverse opening geometries from [hero-architecture-and-opening-craft.md](./hero-architecture-and-opening-craft.md) — never 6–8 clones of left-text/right-image) and select the #1 structure for the wireframe **plus the top 3 distinct sketches to carry straight into your 3 Concepts**.
  4. Build **Low-Fidelity Digital Wireframes** (strictly grayscale boxes, lines, and real labels — zero brand colours or final imagery) to validate hierarchy and user flow *before* visual polish.
- Then follow [creative-direction-and-craft.md](./creative-direction-and-craft.md): derive a concrete **physical metaphor**, split inspiration across **3 orthogonal axes**, and build **3 radically different COMPLETE landing-page concepts** (`Nav + Hero + 2–3 key body sections + Footer`) **grown directly from your top 3 Rapid Sketches** (matching hero geometry strictly to brand demand — never sleepwalking into `Left Text + Right Visual` on every concept) in the **full-width desktop tabbed studio** (`concepts-board.html` from [concepts-board.template.html](../templates/concepts-board.template.html) — never squeezed into 3 narrow mobile-width columns and never hero-only stubs).
  - **Include real theme-matched visuals or refined fine-line editorial/specimen-plate SVG illustrations ALREADY inside each concept on the first try** (choose blended photography, refined fine-line code illustration, or a mix strictly based on what the project demands — never wait for the user to ask for visuals after picking) — and give the 3 concepts **3 genuinely different, intentional closing footers** (exploring artwork, abstract linework, atmospheric horizons, engraving/ink craft, 2–3 style hybrids, or fresh inventions from [footer-craft-and-closing-experience.md](./footer-craft-and-closing-experience.md) — **never** repeating a giant bottom wordmark or generic 4-column box across concepts).
- **Pause for the user's pick (NEVER Ask Blind):** Before or alongside presenting the concept choices, **ALWAYS** give the user direct clickable links (`file:///...` and/or `http://localhost:...` or the Paper/Figma canvas URL) to **both** the **Concepts Board** (`concepts-board.html`) and the **Low-Fi Wireframe / UX Foundation board** (`ux-foundation-and-wireframe.html`), and open the board in the browser when possible so they can inspect each full-width landing page before choosing or mixing.

### Pass 2 — Expand Bespoke Visuals, Refined Illustrations & Image Compositing (Chosen Concept)
- For the **chosen concept** (and all secondary screens), expand and polish every visual slot — do **not** leave empty placeholder boxes, generic stock photos, crude geometric `<svg>` doodles, or old unedited images/maps on a full redesign.
- Choose the medium the brand actually demands ([art-direction-and-image-blending.md](./art-direction-and-image-blending.md)): bespoke **`image-generator`** photography with CSS compositing (feathered edge dissolve/`mask-image`, depth blur, colour-wash harmony, matching shadows/lighting — never a trapped rectangular box and never repeating the desk/coffee example scene on unrelated brands), **refined fine-line editorial / specimen-plate / monoline stamp-seal SVG illustrations**, or a thoughtful combination.
- If an image looks weak or off-brand, **recreate it with an improved prompt** rather than settling for the first output.

### Pass 3 — 8-Part Design System & Visual Design Board (Always Build Locally — No Paper Required)
- Build the complete 8-part Design System + `craft` + `ux` blocks (`design-system.json`) **AND ALWAYS generate the interactive visual Design System Board** (`design-system.html` from [design-system-page.template.html](../templates/design-system-page.template.html)) on the **Local Live Browser Canvas** — never skip the visual Design Board just because Paper or Figma is not connected. (Paper/Figma artboards are strictly optional extras.)
- Run:
  ```bash
  node scripts/check-design-system.mjs path/to/design-system.json
  node scripts/generate-tokens.mjs path/to/design-system.json path/to/tokens.css
  ```
- **Always give the user clickable links** (`file:///...` and/or `http://localhost:...`) to inspect `design-system.html` alongside `ux-foundation-and-wireframe.html` and `concepts-board.html` so every single artifact is visible in the browser.

### Pass 4 — Living Code Built Directly From UX Blueprint, Custom Motion & Signature Craft
- Build the real screens in code importing `tokens.css` (including `--ease-brand`, `--duration-fast`, `--duration-base`, `--duration-slow`) — **never stop at static boxes, and never ignore your Pass 1 UX work**.
- Every navigation link, screen structure, section order, and interactive aid must be **built directly from** your IA tree, User Journey Map *Opportunities*, Closed Storyboard steps, and validated Low-Fi Wireframe.
- **Break the 3 Default AI Section Templates, Ban Icon-Box Cards & Craft First-Try Footers:** Never trap hero photography inside a hard-edged rounded rectangle on a 50/50 split (bleed and dissolve edges seamlessly into `--color-background` using the CSS recipe in [art-direction-and-image-blending.md](./art-direction-and-image-blending.md)), and **NEVER** build generic SaaS feature cards with a tiny icon-box at top-left + heading + paragraph + button (even in a Bento grid). Every full page must include at least **2 scene-composed sections** where typography, refined tactile product/editorial vignettes (never crude geometric `<svg>`), and borderless CSS-composited imagery work as one living physical composition — and a **deliberate, art-directed closing `<footer>`** crafted on try #1 from [footer-craft-and-closing-experience.md](./footer-craft-and-closing-experience.md) (never an end-of-file 4-column gray link dump).
- **Mandatory Dedicated Motion & Tactile Craft (Ban Default AI Animations):**
  - **Never** rely on generic `fadeInUp` or plain `hover: translateY(-2px)` as your main motion. Open [tactile-component-lexicon.md](./tactile-component-lexicon.md) and implement all **4 motion layers** from `SKILL.md` Step 3 tailored strictly to this product's theme:
    1. Purposeful brand `@keyframes` + scroll choreography (`IntersectionObserver` / staggered section reveal, animated SVG connector dashes, or living multi-scene photo + colour-wash + widget sync) — never generic fade-in-up on every element.
    2. Tactile button & card `transform` physics (`:active` press detent `scale(0.98)` / `translateY(1px)`, micro icon nudge) — flat colour-only hovers fail `slop-audit.mjs` (`craft-weak-motion`).
    3. Smooth interactive state transitions (sliding tab/pill indicators, smooth accordions/drawers, crisp focus-ring glide) using `var(--ease-brand)`.
    4. The **1–2 signature brand-native components** defined in `craft.signatureComponents` running live in CSS/JS, respecting `@media (prefers-reduced-motion: reduce)`.

### Pass 5 — Live Browser Critique, UX-to-UI Traceability & Dedicated Polish Pass
- Open the running site in a real browser (desktop + `375 px` mobile) **after JS finishes loading** and inspect the real full-page screenshots directly (*never trust static HTML as a proxy*). Fix before handoff if you see: stuck `"Loading..."` text, empty charts/SVGs, console errors, bare-bones stub shapes inside hero cards, flat stacked box-after-box middle sections, or a timid/unfinished footer wash.
- **UX-to-UI & 2-Lens Inspiration-to-UI Traceability Check:** Walk through the **User Journey Map** and **Closed Storyboard** as the primary persona and explicitly verify that each Persona frustration / Journey pain point is solved by a real UI element on the built screen, every IA top-level item exists in navigation, and no status cue relies on colour alone. **Then verify both inspiration lenses actually shaped the rendered pixels** (concrete `inDomain` structural/UI traits + concrete `outsideIndustry` materiality/colour/composition traits visibly built into the page — never just logged in `design-system.json` or patched on as a single image).
- **Whole-Experience Coherence Check (Parts as One Family):** Step back from individual components and judge the complete page together — ask *"what should this complete experience feel like?"* and check the relationships between typography, colour, imagery, layout, and motion:
  1. *Does this element belong in this particular design?*
  2. *Does it strengthen the overall experience or distract from it?*
  3. *If I change this element, do the other elements sit together better?*
  *(The whole page should feel like one world — even standout moments should serve the whole, never show off on their own. Ordinary + coherent always beats impressive + disconnected.)*
- Visually inspect every section, test hover/active/focus states and animations, and run:
  ```bash
  node scripts/slop-audit.mjs path/to/design-system.json path/to/src [--old path/to/old-src]
  ```
- Perform **at least one dedicated polish pass** fixing typography rhythm, image-to-UI integration, contrast, spacing, and animation timing before declaring done.
- **Deliver all clickable links** at handoff: `ux-foundation-and-wireframe.html`, `concepts-board.html`, `design-system.html`, and the live app URL/path.
- **Done when:** covering the logo still feels unmistakably like this brand, every visual looks art-directed and composed, every UX blueprint decision is traceable in the live UI, and interactions feel alive.
