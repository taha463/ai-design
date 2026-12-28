# Tactile Component Lexicon & Micro-Animation Craft

Use this lexicon as a **designer's vocabulary for tactile, modern, human-crafted components and micro-animations** — NEVER as a fixed template to repeat verbatim.

## Mandatory Remix Rule (Non-Negotiable)
1. **Pick only what fits the nature of this site** (1–2 signature components per page, per the Signature Craft Budget).
2. **Always tweak and remix:** Never ship a carbon copy of any archetype below, and never reuse the exact same combination on two different brands. Always mutate at least **two** dimensions — geometry, surface materiality, motion curve, state transition, or interactive pairing — so it belongs exclusively to this brand's physical metaphor.
3. **Think in interaction physics, not screenshots:** Many modern scroll-driven component archetypes (such as Clutch, Kin, Kiss-cut, Volta, Ridge Stretch, Brim, Relay, Switch Input, Quarto, Guestbook, Fullstop, Merci — popularized by craft galleries like Scrolltide) work because of *how they feel in motion*, not because of one static screenshot. Always invent your own visual styling and motion curve from this brand's Design System rather than cloning a screenshot.

---

## Tactile Component Archetypes (Inspiration Vocabulary)

| Archetype | Tactile Feel & Mechanic | Best Fit By Site Nature | How to Tweak / Remix |
|---|---|---|---|
| **Clutch Cards** | Overlapping or stacked cards that fan, lift, or grip cleanly on hover/focus with spring physics. | Creator tools, social, portfolios, editorial decks. | Vary fan angles, depth shadows, peel-back corner, or click-to-bring-to-front ordering. |
| **Kin Cards** | Sibling cards that subtly react together (hovering one gently shifts or dims its neighbours to create spatial kinship). | Feature showcases, team/storytelling grids, collections. | Pair with subtle scale/blur shift, hairline dividers, or synchronized colour tint. |
| **Kiss-Cut Cards** | Sticker-like die-cut silhouettes or crisp white-bordered tactile cutouts with playful micro-tilt on hover. | Playful consumer apps, creative studios, indie brands. | Combine with subtle paper grain, shadow lift on drag, or brand-shaped die-cut contours. |
| **Volta Cards** | Crisp, high-energy technical cards with subtle border illumination, hairline precision, or live telemetry feedback. | Developer tools, hardware, fintech, AI utilities. | Keep restrained: hairline border shift or live sparkline, zero neon rainbow slop. |
| **Ridge Stretch Card** | A tactile card with a ribbed/ridged edge or expandable spine that stretches smoothly when hovered or opened. | Spec sheets, pricing tiers, interactive comparisons. | Animate flex-grow/grid-track expansion with damped easing so neighbours compress smoothly. |
| **Blueprint Card / Design** | Architectural drafting aesthetic: hairline registration marks, coordinate ticks, crisp mono specs strictly for real values. | Engineering tools, architecture, industrial design, SaaS infra. | Use hairline crosshairs at corners, subtle grid underlay, and tactile hover reveal of real specs. |
| **Quarto** | Editorial 4-part / folded-sheet print rhythm with generous margins, serif/sans contrast, and clear reading hierarchy. | Publishing, editorial products, journals, cultural brands. | Pair strong typographic scale with asymmetric 1/3 + 2/3 spreads and crisp horizontal rules. |
| **Guestbook** | A living, human community strip or interactive sign-in/note canvas (handwritten/stamped entries or live reader notes). | Community products, events, creator platforms, studios. | Let visitors leave a real interactive stamp, reaction, or signature entry with tactile settle. |
| **Fullstop Button** | Minimalist button anchored by a crisp dot/period indicator (`• Try it Free`) that expands, morphs, or shifts on hover/press. | Editorial, modern minimal, creative SaaS. | Morph the dot into an arrow, fill the pill from the dot origin, or add a crisp 1.5px press detent. |
| **Relay Button** | Multi-state tactile button that visually hands off states (`Idle -> Active/Loading -> Confirmed`) like a physical relay switch. | Checkout, form submits, deploy/run actions, file exports. | Slide text vertically with masked overflow, snap icon transition, and settle with confirmation state. |
| **Switch Input (File Drops)** | A tactile dropzone that flips state like a physical switch when a file hovers over it (snap border, magnetic pull, crisp upload confirmation). | Media tools, converters, AI workspaces, document apps. | Animate dropzone elevation, spring border contraction on drag-over, and instant file-chip settle. |
| **Brim Input** | An input field with a tactile floating brim/lip or bottom-edge mechanical focus bar that responds crisply to focus and typing. | Auth/login screens, search bars, command palettes. | Combine crisp focus-edge glide, subtle label tuck, and inline validation micro-shake on error. |
| **Merci Text** | Warm, human kinetic typography moments (editorial italic emphasis, letter-by-letter or mask-slide reveal, thoughtful confirmation copy). | Hero headlines, thank-you states, onboarding moments. | Mix upright + italic contrast on the key phrase; animate line-mask reveals (`translateY(100%) -> 0`) once on entry. |
| **Fanned Portrait Deck** | 3–5 real lifestyle portraits fanned in a curved arc with overlapping shadows (see [craft-ref-01-fanned-card-deck.jpg](../assets/craft-ref-01-fanned-card-deck.jpg)). | Social, creator, community, lifestyle platforms. | Adjust arc curvature, hover spread physics, and card click-to-focus. |
| **Living Multi-Scene Hero Switcher** | Interactive topic/mode switcher bar with expanding active pill + progress timer that smoothly cross-fades atmospheric photo, mood colour, and floating UI cards together (see [craft-ref-03](../assets/craft-ref-03-atmospheric-hero-business.jpg) & [craft-ref-04](../assets/craft-ref-04-atmospheric-hero-sports.jpg)). | Consumer apps, multi-use-case products, media & audio apps. | Always tie scenes to *this* product's real use cases and real UI artifacts. |

---

## Tiny-Detail Micro-Animations (What Makes a Site Feel Premium)

Great sites feel alive in the **smallest** details. Use GPU-composited properties (`transform`, `opacity`, `clip-path`) with deliberate easing (`cubic-bezier(0.22, 1, 0.36, 1)` or spring physics):
1. **Buttons (never flat colour-only hover):**
   - Subtle tactile press detent (`active: scale(0.98)` / `translateY(1px)`).
   - Micro icon nudge (`arrow` translates `3px` on hover) or dot-to-fill expansion (`Fullstop` / `Relay`).
2. **Active Tabs, Toggles & Segmented Controls:**
   - Sliding indicator pill or expanding active label with smooth width/opacity transition (never an abrupt jump).
   - If auto-cycling (like a hero showcase), show a subtle linear progress fill (`@keyframes progress`) and a real Pause/Play control.
3. **Links, Accordions & Inputs:**
   - Smooth height + opacity accordion expansion (`accordion-down` / `accordion-up`).
   - Crisp focus-ring glide and tactile label/brim transitions on inputs.
4. **Scroll Choreography (Intentional, Not Generic Fade-Up):**
   - Vary how sections enter: masked headline rise, subtle parallax on atmospheric imagery, animated SVG connector lines (`dash-flow`), or sequential item print-in — and respect `@media (prefers-reduced-motion: reduce)`.
