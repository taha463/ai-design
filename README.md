# ai-design

A **brand-first UI design & UX research skill** for AI coding agents — **Claude Code**, **Cursor**, **Codex**, and **Antigravity**.

Instead of jumping straight to generic templates, `ai-design` walks your agent through real cited research, coherent visual direction, tactile motion, an 8-part design system, and automated anti-slop checks — so **the whole page feels like one world**.

---

## What Makes It Different

- **Opens With Human Context:** Always starts by asking the user to *ramble freely* (plain thoughts, likes/dislikes, real details) and whether to *force creativity* away from category norms.
- **Real, Verified UX Research (Zero Fake Personas):** Enforces **10+ deep-linked sources** across **6 distinct domains** and **all 6 categories** (`research-paper`, `article`, `blog`, `news`, `review`, `public-platform`) with **at most 1 Reddit link** and **zero bare homepages** via `scripts/check-design-system.mjs`.
- **2-Lens Inspiration Blend:** Combines **in-domain** references (Dribbble, Lapa Ninja, live products) with **outside-industry** references (Pinterest and real-world visual worlds) — extracting underlying qualities into one original direction. If gated or disliked, guides the user to bring any real-world reference they love.
- **Mandatory Local Visual Boards:** Generates inspectable HTML boards on a free local live browser canvas (no Figma/Paper lock-in required):
  - `ux-foundation-and-wireframe.html` (Cited UX Foundation, Rapid Sketching & Grayscale Low-Fi Wireframes)
  - `concepts-board.html` (3 complete desktop landing-page concepts with visuals & live motion)
  - `design-system.html` (Visual 8-part Design System Board)
- **8-Part Design System + Automated Token Generation:** Validates logo, typography, 5-step type scale, named OKLCH/hex colour roles, button states, icons, imagery rules, spacing/radius, and creative craft — then compiles `tokens.css`.
- **Hero, Footer & Whole-Experience Coherence:** Includes 8 Hero Architecture Lenses, 11 Footer Craft Directions, tactile component & micro-animation lexicon, seamless image art-direction blending, and a final **Whole-Experience Coherence Check** (*even standout moments serve the whole, never show off on their own*).
- **Automated Anti-Slop & Redesign Audits:** `scripts/slop-audit.mjs` checks eyebrow spam, gradients, default fonts/mono decoration, pill spam, competing buttons, button dots, emojis, repeated layouts, weak motion, generic 4-column link-dump footers, repeated photos, and skin-deep redesigns.

---

## Install

Clone this repository into your agent's global skills folder:

```bash
# Antigravity / generic agent skills
git clone https://github.com/taha463/ai-design.git ~/.gemini/config/skills/ai-design

# Claude Code / Codex / Cursor (.agents)
git clone https://github.com/taha463/ai-design.git ~/.agents/skills/ai-design
```

Or copy the folder into your project's skills directory (e.g., `.agent/skills/ai-design` or `.agents/skills/ai-design`).

---

## Verification Scripts

Requires **Node.js 18+** (zero external dependencies):

```bash
# Validate all skill links, references, and assets
node scripts/check-skill.mjs

# Run the built-in test suite
node tests/verify-skill.mjs

# Validate a project's 8-part design system + research citations
node scripts/check-design-system.mjs path/to/design-system.json

# Generate CSS custom properties + Tailwind @theme tokens
node scripts/generate-tokens.mjs path/to/design-system.json path/to/tokens.css

# Run the anti-slop & brand-drift audit (optional --old for redesigns)
node scripts/slop-audit.mjs path/to/design-system.json path/to/src [--old path/to/old-src]
```

---

## Repository Structure

```text
ai-design/
├── SKILL.md                 # Core 4-step workflow & hard rules
├── references/              # Deep craft, UX, hero, footer, motion & blending guides
├── templates/               # Brand seed, 8-part design system, tokens & local HTML boards
├── scripts/                 # Validators, token generator, slop auditor & global sync
├── tests/                   # End-to-end automated verification (verify-skill.mjs)
└── assets/                  # Visual reference benchmarks & annotated DO/DON'T guides
```

---

## Credits & Inspiration

Inspired in part by design-system, UX, and anti-slop workflows shared publicly by the design community — including Chip Dong Lim's *"Ship consistent UIs with AI"* 8-part checklist and 6 slop checks, Paper canvas design workflows, and Google's UX design thinking process — extended heavily with original UX research guardrails, 2-lens inspiration blending, tactile motion craft, hero & footer direction guides, local live boards, and automated validation scripts.

---

## License

[MIT](./LICENSE) © 2026 taha463
