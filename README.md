# ai-design

A brand-first UI design and UX research skill for Claude Code, Cursor, Codex, and Antigravity.

Before your agent writes page code, `ai-design` walks it through real user research, a brand seed, three full-page visual concepts, an 8-part design system, and automated checks against common AI design habits. The goal is simple: every part of the page should feel like it belongs to the same world.

## Side-by-side test results

Every screenshot below was generated with **Gemini Neon at medium effort** inside **Antigravity**. No other model was used. Only projects with matching test runs are paired side by side; standalone builds are labeled clearly.

### Bakery: no skill vs. ai-design

With no skill (`Rye & Ember`), the model fell back to a boxed oven illustration, badge-heavy menu cards, and a thin footer. With `ai-design` (`FARO`), it paired a fine-line hero plate with real bakery photography, grounded pickup copy, a consistent secondary page (`Today's Bake`), and a calmer colophon footer.

| No skill (`Rye & Ember`) | With `ai-design` (`FARO`, welcome page) | With `ai-design` (`FARO`, Today's Bake) |
| --- | --- | --- |
| <img src="./assets/showcase/bakery-no-skill.jpg" alt="Rye and Ember bakery page made without a skill" width="280" /> | <img src="./assets/showcase/bakery-ai-design-home.jpg" alt="FARO bakery landing page made with ai-design" width="280" /> | <img src="./assets/showcase/bakery-ai-design-menu.jpg" alt="FARO Today's Bake menu page made with ai-design" width="280" /> |

### Invoicing app: no skill vs. ai-design

Without a skill, `Invoicr` opened with a floating eyebrow pill, a plain invoice box on the right, and three icon-box feature cards. With `ai-design`, it blended the hero workspace photo into the page background with layered live cards, replaced icon-box cards with working line-item and overdue-status previews, and added a direct comparison table against traditional accounting suites.

| No skill (`Invoicr`) | With `ai-design` (`invoicr.`) |
| --- | --- |
| <img src="./assets/showcase/invoicr-no-skill.jpg" alt="Invoicr page made without a skill" width="380" /> | <img src="./assets/showcase/invoicr-ai-design.jpg" alt="invoicr page made with ai-design" width="380" /> |

### Tool lending library: standalone `ai-design` run

No baseline run was captured for this prompt, so `Trestle` is shown on its own. It blends a sunlit pegboard workshop photo into the hero, pairs a real inspection-slip selector with a bench photograph, and closes on a deep green editorial footer.

<img src="./assets/showcase/trestle-ai-design.jpg" alt="Trestle tool lending library built with ai-design" width="420" />

### Photographer portfolio: `ai-design` vs. Hallmark

Here the same photographer prompt (`Mara Voss`) was tested against the Hallmark skill. `ai-design` leaned into centered serif typography, softer tonal plates, and quiet spacing. Hallmark went with condensed uppercase type, sharper monochrome contrast, and an amber primary button. Both stay cohesive in different ways.

| With `ai-design` (`Mara Voss`) | With Hallmark (`MARA VOSS`) |
| --- | --- |
| <img src="./assets/showcase/mara-voss-ai-design.jpg" alt="Mara Voss portfolio built with ai-design" width="380" /> | <img src="./assets/showcase/mara-voss-hallmark.jpg" alt="Mara Voss portfolio built with Hallmark" width="380" /> |

## How the workflow runs

On a new project, the agent opens by asking you two short prompts before doing any research or drawing:

1. Ramble on: tell it what you want in plain, messy words, with no need to format a neat prompt.
2. Force creativity: tell it whether to push away from what other sites in the category already do or stay closer to familiar patterns.

After that, it works through four stages:

- Step 1 runs UX research and structure. It collects at least 10 deep-linked sources across 6 distinct domains and all 6 source categories (`research-paper`, `article`, `blog`, `news`, `review`, `public-platform`), with at most 1 Reddit link and zero bare homepages. From there it builds the persona, empathy map, 5-point competitor breakdown, problem and goal statements, information architecture, journey map, storyboards, rough digital sketches, and grayscale low-fi wireframes.
- Step 2 builds the visual system. It combines in-domain references (Dribbble, Lapa Ninja, and live products) with outside-industry inspiration (Pinterest and real-world objects, art, print, or architecture) so the direction grows out of two complementary lenses. If any site hits a login wall or you dislike the first pass, it guides you to share any real-world image or object you like. It then generates three full-page desktop concepts on a local HTML board (`concepts-board.html`), followed by a visual 8-part design system board (`design-system.html`) and `tokens.css`.
- Step 3 builds the screens from `tokens.css`, committing to hero and footer directions up front, blending imagery into the background instead of dropping raw photos into boxes, and adding CSS/JS motion matched to the brand's feel (including 1 or 2 custom interactive moments).
- Step 4 runs `scripts/slop-audit.mjs`, checks the whole page together for coherence, and asks whether the layout still feels like the brand when you cover the logo.

Every visual board (`ux-foundation-and-wireframe.html`, `concepts-board.html`, and `design-system.html`) renders as plain local HTML in your browser, so you do not need Figma or Paper credits to use the skill. Paper and Figma remain optional when you want to edit frames by hand.

## Install

Clone the repo into your global skills directory:

```bash
# Antigravity / generic agent skills
git clone https://github.com/taha463/ai-design.git ~/.gemini/config/skills/ai-design

# Claude Code / Codex / Cursor (.agents)
git clone https://github.com/taha463/ai-design.git ~/.agents/skills/ai-design
```

You can also copy the folder straight into a project's `.agent/skills/ai-design` or `.agents/skills/ai-design` directory.

## Scripts and checks

Requires Node.js 18 or newer, with zero external dependencies:

```bash
# Check markdown links and asset references
node scripts/check-skill.mjs

# Run the built-in test suite
node tests/verify-skill.mjs

# Validate an 8-part design system and its research citations
node scripts/check-design-system.mjs path/to/design-system.json

# Compile CSS custom properties and Tailwind @theme tokens
node scripts/generate-tokens.mjs path/to/design-system.json path/to/tokens.css

# Run the anti-slop and brand-drift audit (add --old for redesigns)
node scripts/slop-audit.mjs path/to/design-system.json path/to/src [--old path/to/old-src]
```

## Folder layout

```text
ai-design/
├── SKILL.md                 # Core 4-step workflow and hard rules
├── references/              # UX, hero, footer, motion, blending, and craft guides
├── templates/               # Brand seed, 8-part design system, tokens, and HTML boards
├── scripts/                 # Validators, token generator, slop auditor, and global sync
├── tests/                   # End-to-end automated tests (verify-skill.mjs)
└── assets/                  # Reference benchmarks and README showcase screenshots
```

## Credits

This project builds on publicly shared design-system and UX workflows from the community, including Chip Dong Lim's "Ship consistent UIs with AI" checklist and 6 slop checks, Paper canvas workflows, and Google's UX design thinking process, extended with strict citation checks, 2-lens inspiration blending, local HTML studio boards, hero and footer direction guides, motion rules, and automated Node scripts.

## License

[MIT](./LICENSE) © 2026 taha463
