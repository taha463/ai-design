# Visual DO vs. DO NOT Cross-Check Guide

Before shipping any UI, cross-check your output against these annotated visual examples so the AI knows **exactly what NOT to do** and **what to do instead**.

> *"A design system turns taste into rules AI can follow. Written once."*
> *"Design is the silent ambassador of your brand."*
> *"Products are made in the factory, but brands are created in the mind."* — Walter Landor (1913–1995)

---

## Visual Cross-Check Table (DO NOT vs. DO)

| # | DO NOT (Exact Anti-Pattern From Reference) | DO (Required Standard) | Visual Reference |
|---|--------------------------------------------|------------------------|------------------|
| 1 | **One dark mood top to bottom: no people, no atmosphere** | Give the product a real point of view, natural light or intentional surface contrast, and human atmosphere where the product lives. | [do-dont-02-point-of-view-vs-dark-mood.png](../assets/do-dont-02-point-of-view-vs-dark-mood.png) |
| 2 | **The same layout, six times in a row (again & again, with no rhythm)** | Vary section layouts, density, and visual rhythm. Never repeat the same 2-column or card-grid layout more than twice in a row. | [do-dont-03-same-layout-and-6-signs.png](../assets/do-dont-03-same-layout-and-6-signs.png) |
| 3 | **A tiny mono eyebrow above the headline** (`TC 00:00:00:01` / small label above every H1/H2 that adds nothing) | Let the headline carry the section on its own. Remove decorative eyebrow labels above headlines. | [do-dont-05-eyebrow-gradient-mono-and-brand-truth.png](../assets/do-dont-05-eyebrow-gradient-mono-and-brand-truth.png) |
| 4 | **Gradient headline, no brand reason** (colour fading across text or buttons for no purpose) | Use solid, high-contrast colours from the design system's named roles. Only use a gradient if the design system explicitly defines one. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) · [do-dont-05-eyebrow-gradient-mono-and-brand-truth.png](../assets/do-dont-05-eyebrow-gradient-mono-and-brand-truth.png) |
| 5 | **Default type, with mono used as decoration** (Inter-style sans everywhere; monospace on marketing taglines or labels that mean nothing) | Use only the two fonts defined in the design system (one for headings, one for body). Use mono strictly for values and specs. | [do-dont-02-point-of-view-vs-dark-mood.png](../assets/do-dont-02-point-of-view-vs-dark-mood.png) · [do-dont-05-eyebrow-gradient-mono-and-brand-truth.png](../assets/do-dont-05-eyebrow-gradient-mono-and-brand-truth.png) |
| 6 | **A row of pill badges** (`14 categories`, `Instant results`, `PDF & JSON`, `AI visibility tests`) | Remove decorative pill/badge rows. Communicate value through clear hierarchy and concise copy. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) |
| 7 | **Too many buttons competing for one click** | Keep **one primary button** in each section; subordinate any secondary action clearly. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) |
| 8 | **A wall of links & tiny text, with no hierarchy** | Establish clear visual hierarchy using the 5-step font scale. Group or cut secondary links so the primary action stands out immediately. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) |
| 9 | **An emoji standing in for an icon** | Replace every UI emoji and mixed stock icon with icons matching the design system's single icon style and stroke weight. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) |
| 10 | **A generic AI mascot with no brand story** | Follow the design system's Photos & Illustration rules (subject, mood, crop) tied directly to the real product. | [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) |
| 11 | **Lazy default 4-column gray link-dump footer on try #1** (tiny logo + 1-line blurb left, 3–4 identical generic link columns right, plain `©` bar) | Design the footer upfront as a calm, art-directed closing experience inspired by the 11 Footer Craft Directions (*Editorial Layout, Artwork, Abstractions, Line & Wash, Long Exposure, Mega Footer, Accent-Color Flood, Pen & Ink, Blue Hour, Engraving, Film Grain*) tailored to this brand — never copied verbatim. | [footer-craft-and-closing-experience.md](./footer-craft-and-closing-experience.md) |
| 12 | **Autopilot `Left Text + Right Image/Illustration` hero on every project** (ignoring Rapid Sketching and snapping back to a 2-column split by reflex) | Pick the opening geometry strictly according to brand demand from the 8 Hero Architecture Lenses (*Full-Bleed Atmospheric Stage, Monumental Typographic Poster, Top Copy -> Wide Living Stage Below, Asymmetric Magazine Spread, Corner-Anchored Minimalism, Interactive Artifact Centerpiece, Horizontal Banded Panorama, Full-Bleed Architectural Split*), carry the top 3 distinct Rapid Sketches straight into the 3 Concepts, and name `craft.heroArchitecture` upfront. | [hero-architecture-and-opening-craft.md](./hero-architecture-and-opening-craft.md) |
| 13 | **Decorative dots (`•` / glowing circles) inside buttons & CTAs** (`• Draft your first invoice →`) | Keep buttons clean: crisp label typography, balanced padding, optional single-style icon/arrow, and tactile press physics — zero decorative dots inside buttons. | — |
| 14 | **Navbar links styled or hovering like heavy CTA buttons** (bordered boxes or solid fill hovers on every `<nav>` item) | Style `<nav>` items as clean, quiet text links with modern restrained hovers (animated hairline underline, subtle ink/opacity shift, or quiet active state) so only the single optional primary CTA reads as a button. | — |

---

## Visual Reference Index (Cross-Check Pictures)

1. [do-dont-01-starting-point-and-flow.png](../assets/do-dont-01-starting-point-and-flow.png) — Starting point (`A: Paper Snapshot` or `B: getdesign.md + fontpair.co/playground`) and vibe-coding flow (`Pick a page -> Ask for it with your design system -> Run the 6 signs`).
2. [do-dont-02-point-of-view-vs-dark-mood.png](../assets/do-dont-02-point-of-view-vs-dark-mood.png) — Before & After `mynewsbrief`: *"Same product, now with a point of view"* vs. *"One dark mood top to bottom: no people, no atmosphere"* and *"Default type, with mono used as decoration"*.
3. [do-dont-03-same-layout-and-6-signs.png](../assets/do-dont-03-same-layout-and-6-signs.png) — *"The same layout, six times in a row"* and the *"Spot slop in 60 seconds"* 6-sign summary card.
4. [do-dont-04-pills-buttons-mascot-gradient-links-emoji.png](../assets/do-dont-04-pills-buttons-mascot-gradient-links-emoji.png) — Real annotated DO NOT examples: row of pill badges, too many buttons competing for one click, generic AI mascot, gradient headline, wall of links & tiny text with no hierarchy, emoji standing in for an icon.
5. [do-dont-05-eyebrow-gradient-mono-and-brand-truth.png](../assets/do-dont-05-eyebrow-gradient-mono-and-brand-truth.png) — Real annotated DO NOT example: tiny mono eyebrow above headline, gradient on headline with no brand reason, mono type used as decoration + Paul Rand & Walter Landor brand truth.
