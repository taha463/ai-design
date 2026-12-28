# Designer Image Art Direction & Seamless Blending

Why most AI websites still look "AI-made" even with nice fonts: they drop **glossy, synthetic-looking AI pictures into harsh rectangular boxes**.
Study these four real visual benchmarks bundled in `assets/` — **borrow the craft standard, never copy any site's brand look**.

---

## 1. What Kind of Images AI Must Generate (When Calling `image-generator`)

| DO Generate (Human, Editorial, Natural) | DO NOT Generate (Generic AI Slop) |
|---|---|
| **Natural light & real atmosphere:** golden-hour morning sun, soft window light, warm tabletop shadows, subtle 35mm film grain or painterly motion blur. | Glossy 3D plastic renders, hyper-saturated purple/cyan neon glow, synthetic "futuristic AI brain/robot" graphics. |
| **Candid, authentic human moments:** people actually living in the product's context (running, working in soft focus, pouring morning coffee, laughing naturally). | Stiff stock-photo models staring dead-eyed at the camera, or generic cartoon mascots with no brand story. |
| **Intentional negative space for UI:** compose the subject on one side (e.g., right third) with calm, uncluttered atmosphere on the other side so floating UI cards stay 100% legible. | Busy, cluttered edge-to-edge scenes where text or UI cards clash with the background. |
| **Palette harmony:** grade the photograph's temperature (warm stone, dusty rose, sky blue, forest shadow) to harmonize with the brand's named colour roles. | Random clashing stock colours unrelated to the design system palette. |

---

## 2. Four Seamless Image-to-Website Blending Techniques

Never just drop `<img src="..." class="rounded-lg">` onto a flat page. Blend imagery into the architecture using these techniques:

### Technique A — Edge Feathering / Full-Bleed Canvas Dissolve (NO Boxed Hero Rectangles)
**NEVER** trap a hero photograph inside a hard-edged `rounded-xl` rectangle with a heavy drop shadow on one side of a 50/50 split. Instead, bleed atmospheric photography edge-to-edge (`width: 100%`) and softly dissolve its top, bottom, and side edges directly into `--color-background` using CSS `mask-image`, layered `linear-gradient` edge melts, subtle atmospheric blur, and a radial mood colour wash so the photo feels like **atmosphere emerging from the page**:
```css
.atmospheric-stage {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 0; /* Never trap atmospheric hero scenes in a hard rounded box */
}
.atmospheric-stage__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(1.5px) saturate(1.06);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%);
}
.atmospheric-stage::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, var(--color-background) 0%, transparent 22%, transparent 78%, var(--color-background) 100%),
    radial-gradient(ellipse at 25% 50%, var(--scene-wash) 0%, transparent 65%);
  pointer-events: none;
}
```
- Visual benchmark: [craft-ref-03-atmospheric-hero-business.jpg](../assets/craft-ref-03-atmospheric-hero-business.jpg) and [craft-ref-04-atmospheric-hero-sports.jpg](../assets/craft-ref-04-atmospheric-hero-sports.jpg)

### Technique B — UI-Inside-Physical-Scene Composition
Place real HTML UI (a card, form, or closing CTA) **physically inside** a photographed environment (for example, a tactile newsprint sheet resting on a sunlit wooden desk beside a real coffee mug and folded paper, with feathered outer edges blending into the surrounding tone).
- **Anti-Anchoring Rule:** That desk-and-coffee photo is **strictly one technique example**, NEVER a default scene to reuse. Invent a completely different physical world that belongs exclusively to *this* project (e.g., stadium turf, chef's steel counter, botanical greenhouse, architectural drafting table, street market, music studio, clinical desk).
- Visual benchmark: [craft-ref-02-seamless-desk-newspaper-cta.jpg](../assets/craft-ref-02-seamless-desk-newspaper-cta.jpg)

### Technique C — Living Multi-Scene Sync (Photo + Colour Mood + Floating UI)
Tie interactive product controls directly to the imagery: when a user clicks a topic/mode (or every 5 seconds with a visible progress indicator + pause button), smoothly cross-fade:
1. The atmospheric background image and colour mood
2. The floating UI card content (notification, metrics, waveform, or preview)
3. The active switcher pill and progress bar
- Visual benchmarks: [craft-ref-03-atmospheric-hero-business.jpg](../assets/craft-ref-03-atmospheric-hero-business.jpg) (`Business` dusty plum mood) -> [craft-ref-04-atmospheric-hero-sports.jpg](../assets/craft-ref-04-atmospheric-hero-sports.jpg) (`Sports` sunlit blue mood)

### Technique D — Physical Depth, Angle & Tactile Stacking
For collections of real human photos or product moments, fan or tilt cards with calibrated rotation (`-14deg`, `-7deg`, `0deg`, `+7deg`, `+14deg`), overlapping z-index depth, crisp borders, and responsive hover spread instead of a flat 4-column grid.
- Visual benchmark: [craft-ref-01-fanned-card-deck.jpg](../assets/craft-ref-01-fanned-card-deck.jpg)

### Technique E — Full-Page Visual Rhythm (Zero Section Repetition)
Study how every section on a human-designed page shifts visual rhythm, framing, and image treatment instead of repeating the same card layout:
- **Full-page rhythm overview:** [craft-ref-05-mynewsbrief-full-rhythm.png](../assets/craft-ref-05-mynewsbrief-full-rhythm.png)
- **Sources section (publisher logos + animated SVG `dash-flow` + editorial visual):** [craft-ref-06-mynewsbrief-sources-flow.png](../assets/craft-ref-06-mynewsbrief-sources-flow.png)
- **Listen section (real lifestyle atmosphere integrated cleanly):** [craft-ref-07-mynewsbrief-listen-lifestyle.png](../assets/craft-ref-07-mynewsbrief-listen-lifestyle.png)
- **FAQ & closing transition (restrained accordion + breathing room):** [craft-ref-08-mynewsbrief-faq-rhythm.png](../assets/craft-ref-08-mynewsbrief-faq-rhythm.png)

---

## 3. Choose the Right Visual Medium (Photography vs. Refined Fine-Line Illustration vs. Mix)
Do **not** force photography AND illustrations onto every single site. Choose the visual medium strictly according to what the brand and scenario demand:
- **Blended Editorial Photography (`image-generator` + CSS compositing):** Best when human emotion, real spaces, food, lifestyle, sports, or physical atmosphere sell the product.
- **Refined Fine-Line Code Illustrations (Editorial Specimen Plate / Monoline / Engraved Seal SVG):** Best for artisanal, editorial, botanical, architectural, literary, craft, or calm minimalist brands where **zero photography** (or restrained spot art) feels more timeless than photos.
  - **What makes coded SVG illustration look museum-grade (like an editorial botanical/specimen plate):**
    1. **Delicate, consistent thin strokes** (`stroke-width: 1px–1.5px`, `stroke-linecap: round`, `stroke-linejoin: round`) in the brand's ink colour.
    2. **Framed editorial composition:** Set the drawing inside a quiet archival/specimen plate frame with generous breathing room, a subtle fine-dot or hatched geometric backdrop, and a single restrained brand-accent dot or highlight.
    3. **Matching maker marks & circular stamp seals:** Pair hero specimen art with tiny custom monoline emblem marks on cards and circular typographic stamp seals (e.g., curved-path text around a fine emblem) beside editorial story sections.
  - **NEVER** ship crude, chunky, brightly-filled cartoon `<svg>` shapes or basic geometric clip-art.
- **Thoughtful Combination:** Combine blended atmospheric photography in hero/closing scenes with refined tactile UI vignettes or monoline spot illustrations in middle sections when both elevate the story.

---

## 4. Image Iteration Rule
When generating brand visuals with `image-generator`:
- Always specify **Subject + Lighting/Mood + Film/Lens Texture + Composition/Negative Space + Brand Colour Harmony**.
- Generate separate desktop and mobile crops when a wide horizontal scene would lose its focal point at `375 px`.
- If the first image looks synthetic or cluttered, **recreate it with a tighter, more grounded photographic prompt** rather than keeping a mediocre visual.
