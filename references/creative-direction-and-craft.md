# Creative Direction & Interaction Craft

> Why AI websites look the same: telling an AI *"be creative"* does nothing. Without structural constraints, it falls back to the statistical average of its training data (generic cards, safe rounded buttons, `opacity: 0 -> 1` fade-ups).

This protocol breaks the statistical average **before** any final screen is built.

---

## 1. Derive a Physical Metaphor First (Before Layout or Colour)
Do not start with *"a SaaS landing page."* Start with a concrete real-world object, material, or editorial artifact that belongs to **this product's world**:
- Define **Materiality:** what physical surface does the UI feel like? (e.g., newsprint broadsheet, architectural blueprint vellum, brushed aluminum hardware panel, vinyl kiss-cut stickers, thermal receipt paper, tactile leather notebook).
- Define **Interaction Physics:** how do buttons, cards, and inputs behave when touched, hovered, dragged, or pressed? (e.g., crisp mechanical click, springy deck fan, magnetic snap, smooth editorial glide, ink-stamp detent).
- **Rule:** Never reuse the same physical metaphor across different projects.

---

## 2. Split Inspiration Across 3 Orthogonal Axes (Anti-Copying Rule)
Never copy one whole reference site. Combine three separate axes so no single template in training data matches the combination:
1. **Macro Layout / Grid:** How the page breathes and moves (e.g., Swiss print index, asymmetric editorial spread, full-bleed interactive stage, horizontal specimen rail, modular hardware spec sheet).
2. **Interaction & Motion Language:** Exact easing curve (`cubic-bezier(...)` or spring params) and scroll choreography (scroll-linked reveals, sticky stage transitions, parallax depth, tactile drag/drop) — **never** default generic fade-in-up on every card.
3. **Brand Materiality & Type:** Derived strictly from this brand's 8-part Design System.

### 2-Lens Inspiration Blend (In-Domain + Outside Industry)
Never stop at one source or recycle a single site's look. Combine two complementary lenses — merging an outside reference's underlying qualities with in-domain craft — to invent one coherent, original direction:
- **In-Domain (don't settle for just one):** Browse **Dribbble**, **Lapa Ninja**, and **live real-world products** using your browser tool to understand category clarity and craft — treat flashy shots as sparks, never layouts to copy.
- **Outside the Industry:** Browse **Pinterest** and real-life visual worlds *outside* web/app UI (art, photography, print, architecture, objects, nature). Extract a colour harmony, proportion, mood, or rhythm — never paste the literal object onto a normal template.
- **No Post-Hoc Box-Ticking (Trace & Show Both Lenses to the User):** Finish both inspiration lenses **before** writing a single line of `concepts-board.html` or page CSS. Never log references after the fact or patch a photo onto an existing layout. Every concept must visibly fuse concrete traits from **both** lenses (structural/UI craft from `inDomain` + materiality, colour tension, proportion, or rhythm from `outsideIndustry`) — and **always share a short summary with the user in chat** naming (1) the **in-domain inspiration**, (2) the **outside-industry inspiration**, and (3) **how both were blended** into the exact built sections/elements.
- **Blocked or Disliked Fallback (Guide the User):** If Dribbble, Lapa Ninja, or Pinterest hits a login wall/bot gate — OR if the user dislikes the first design — guide the user to try visiting them and share **any** real-world picture or object they genuinely love so you can derive a fresh visual direction directly from it.

---

## 3. The Signature Craft Budget (1–2 Bespoke Moments Per Page)
- **0 bespoke interactions** = generic AI template.
- **10 bespoke interactions** = chaotic, unusable gimmick soup.
- **1–2 brand-native signature components** = unmistakable designer craft.

For every project, invent **1 to 2 signature components** grounded in the product's physical metaphor (examples of the *level of craft*, NOT fixed templates to repeat: tactile file-drop switch inputs, spring-loaded card decks, interactive specimen/blueprint cards, kinetic typography stops, scroll-scrubbed live product demos, custom micro-interaction buttons).
- Keep the rest of the page calm, disciplined, and legible so the 1–2 signature moments carry real weight.
- Record them in `design-system.json` under `craft.signatureComponents` (validated by `scripts/check-design-system.mjs` to enforce 1–2 entries).

---

## 4. 3-Concept Divergence (Full-Width Desktop Landing Pages, Never Hero-Only Mobile Strips)
An AI's first design idea is almost always its most generic average. Before building secondary pages or locking the final system:
1. Propose **3 radically different art-direction concepts** — **built directly from the top 3 strongest, structurally distinct Rapid Sketches** from Pass 1 ([ux-design-thinking-foundation.md](./ux-design-thinking-foundation.md)) using the **8 Hero Architecture Lenses** ([hero-architecture-and-opening-craft.md](./hero-architecture-and-opening-craft.md)) strictly according to what the brand demands (never falling into `Left Text + Right Visual` autopilot across all 3 concepts), each with a *different* physical metaphor, *different* layout skeleton, *different* visual medium fit, *different* footer direction, and *different* signature interaction.
2. Render all 3 concepts in the **full-width desktop tabbed Local Live Browser Canvas** (`concepts-board.html` from [concepts-board.template.html](../templates/concepts-board.template.html)) — **NEVER** squeeze 3 concepts into narrow mobile-width columns on desktop, and **NEVER** stop at hero-only stubs. Each concept tab must show a **complete landing page** (`Nav + Hero + 2–3 key body sections + Footer`) with its **real theme-matched visuals or refined illustrations already built in on the first try** so the user can genuinely feel each direction (secondary pages come *after* the user picks).
3. **Never ask the user to pick blind:** When presenting the 3 options (in chat text or a multiple-choice prompt), **ALWAYS include clickable links** (`file:///...` and/or `http://localhost:...` or Paper/Figma canvas URL) to the **Concepts Board** and **Wireframe board** right in your message — and open the board in the browser if available — so the user can visually inspect each full-width landing-page concept before picking one (or grafting the best parts of two).
