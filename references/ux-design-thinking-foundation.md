# UX Design Thinking Foundation (Evidence-Backed Google UX Process)

> *"Prioritize user needs over aesthetics — a design can look beautiful, but in high-stakes moments, clarity is more valuable than decoration."*

Visual craft alone creates pretty shells. **UX Design Thinking** ensures every layout, navigation item, button, and colour solves a **real, verified human problem** — never an imaginary persona invented by AI.

---

## Anti-Deception Law: ZERO Fake UX Research (Non-Negotiable)

AI models love to cheat on UX research by inventing fictional personas ("Sarah, 29"), fake quotes ("4/5 participants said..."), and made-up stories. **That is strictly forbidden.**

1. **Deep, Multi-Source Real Research First (Minimum 10 Deep-Linked Sources · All 6 Categories Mandatory · Max 1 Reddit Link):** Research is the foundation of the entire building — never rush it as a 5-row box-checking formality and **never lean on Reddit**. Before writing a Persona, Empathy Map, Competitor Teardown, User Journey Map, or Storyboard, run real web searches (`search_web`) and log **at least 10 real, deep-linked citations across at least 6 distinct domains**, covering **EVERY SINGLE ONE of the 6 mandatory source categories below** (and explore additional relevant platforms beyond them — this list is a floor, not a ceiling):
   - **`research-paper` — Research Papers & Academic Studies:** Read the **full body, methodology, evidence, and edge cases** — **NEVER** skim just the abstract and conclusion, and never link a bare journal homepage (`frontiersin.org/`).
   - **`article` — Full In-Depth Articles & Editorial Guides:** Read the full article, case study, or investigative report — link the exact article URL, never a bare publication homepage (`kqed.org/`, `future-ed.org/`).
   - **`blog` — Operator Blogs & Post-Mortems:** Practitioner write-ups, founder logs, and technical/UX teardowns showing how things break in real life.
   - **`news` — Industry News & Market Shifts:** Current news, regulation, launches, and cultural shifts shaping user expectations right now.
   - **`review` — Specific 1-star, 2-star, and 3-star Reviews:** Exact product review pages on App Store, Google Play, Trustpilot, G2, Capterra, Amazon, or Google Maps (never bare `trustpilot.com/` or `g2.com/`).
   - **`public-platform` — Public Platforms & Comment Sections:** Exact deep-linked threads on Quora, Medium, Hacker News, GitHub issues, Stack Exchange, Discord/community forums, and candid comments beneath articles, blogs, and videos — **plus at most ONE (1) Reddit thread (`reddit.com`) per project (HARD CAP: >1 Reddit link fails `check-design-system.mjs`)**.
   - **Zero Bare Homepages (Hard Rule):** Every web URL MUST be a deep link to the exact paper, article, blog post, news story, review page, or thread — bare domain homepages (`https://site.org/`) and bare subreddit roots (`reddit.com/r/sub/`) fail validation.
   - **What to Research (Open-Ended, Never Limited to One Lens):** Don't only look for surface "pain points." Research every dimension the product actually touches — **features, real bugs & vulnerabilities, trust/safety concerns, UI & interaction patterns, onboarding friction, pricing & business model, user language & mental models, accessibility, market trends, competitor strengths/weaknesses, and anything else you uncover that changes the design**.
2. **Cite Every Claim:** Every pain point, frustration, competitor weakness, and storyboard scenario MUST cite its real source (`Source Title + URL` or `[User-Supplied Research]`).
3. **Never Fabricate Interviews or Stats:**
   - NEVER invent fake interview transcripts, fake participant counts (e.g., *"3/5 users struggled with..."*), or fake quotes.
   - NEVER use fake/placeholder URLs (`example.com`, `placeholder.com`).
4. **Honesty Fallback When Research Is Unavailable:** If web search is unavailable or the product is a private internal tool with zero public user data, you MUST:
   - Explicitly label every unverified item **`[UNVERIFIED ASSUMPTION — NEEDS USER VALIDATION]`** (never disguise guesses as "UX Research").
   - Output **5–8 concrete, non-leading Research / Interview Questions** so the human can validate those exact assumptions with real users.

---

## Scope Scaling (Avoid Busywork)
- **New products, multi-page apps, and full redesigns:** Run the full UX Foundation below in order **before** visual design or coding.
- **Single-component tweaks or small visual edits:** Write a 2-line Problem/Goal check + run the Color-Blindness Accessibility check. Do not generate unnecessary paperwork.

---

## Exact Sequence (Mapped to the 5-Pass Craft Pipeline)

| Order | UX Step | Anti-Cheat Rule / Output |
|---|---|---|
| **1** | **Real Secondary Research + Research Questions + 2-Lens Design Inspiration** | Run `search_web` for real reviews/complaints/competitors + save verifiable URLs; write non-leading interview questions; AND complete **2-Lens Design Inspiration** ([creative-direction-and-craft.md](./creative-direction-and-craft.md)) and display both lenses inside `ux-foundation-and-wireframe.html` before sketching. |
| **2** | **Empathize (Persona, Empathy Map, Competitor UX Gap, Affinity)** | Every goal, frustration, and quote must trace to a cited source (or be tagged `[UNVERIFIED ASSUMPTION]`). |
| **3** | **Define (Problem Statement & Goal Statement)** | Grounded in the cited UX gap; clarity over decoration. |
| **4** | **Information Architecture (IA)** | Navigation & screen hierarchy tree (`Root -> Sections -> Actions`). |
| **5** | **User Journey Map** | 6-column table where every pain point cites real evidence and maps to a concrete UI solution. |
| **6** | **Real Storyboarding (Open + Closed)** | Real cited user scenario (Open = real-world context; Closed = screen-by-screen flow). Zero made-up fiction. |
| **7** | **Rapid Sketching (Digital Crazy Eights)** | 6–8 rough, unpolished structural sketches exploring radically different layouts for the core user problem. |
| **8** | **Low-Fidelity Digital Wireframes** | Strictly grayscale boxes/lines/labels (zero brand colours, zero final photos, zero shadows) to validate layout & flow *before* visual polish. |
| **9** | **High-Fidelity Visual Craft & Living Code** | Passes 2–5 of [anti-rush-craft-pipeline.md](./anti-rush-craft-pipeline.md) (3 Visual Concepts -> Bespoke Imagery -> 8-Part Design System -> Living Code -> Live Browser Usability Test). |

---

## 1. Empathize — Real Evidence, Never Fiction

### A. Deep Secondary Web Research & Specific Citations (Mandatory First Step — 10+ Sources, All 6 Categories, Max 1 Reddit)
Search deliberately across **all 6 mandatory categories** (`research-paper`, `article`, `blog`, `news`, `review`, `public-platform`) for **at least 10 specific, deep-linked sources** across **at least 6 distinct domains** — with **at most 1 Reddit link** total. Record a **Research Sources Log** (and include `"category"` in `design-system.json` -> `ux.researchSources`):
- `Category` (`research-paper` | `article` | `blog` | `news` | `review` | `public-platform`)
- `Source` (e.g., *Trustpilot 2-star reviews for Library of Things*, *Frontiers in Education 2025 full study on cognitive offloading*)
- `URL` (**specific deep-link `https://...` URL** to the exact paper, article, blog post, news piece, review page, or thread — **NEVER** a bare domain homepage like `https://frontiersin.org/` or a bare subreddit root like `https://reddit.com/r/.../` — or `"user-supplied"`)
- `Observed Finding` (the exact real complaint, study evidence, emotional trigger, exact user phrase, or workaround — never a generic homepage summary)

### B. Sharp, Decision-Changing Research / Interview Questions (Zero Loose Textbook Questions)
Whenever primary interviews have not been run yet, write **5–8 open-ended, non-leading, hypothesis-testing questions** designed to challenge the riskiest assumptions (never soft generic filler like *"How do you usually handle X?"* and never leading yes/no questions like *"Would you love a faster app?"*):
- **Abandonment & failure moments:** *"Walk me through the last time you gave up midway or walked away — what exact moment made you stop?"*
- **Trust vs. skepticism triggers:** *"Before trusting a new tool/service in this space, what specific proof do you look for — and what immediately makes you suspicious?"*
- **Real switching & payment history:** *"Tell me about the last time you actually paid for or switched to an alternative — what pushed you over the edge?"*
- **Hidden workarounds & refusal points:** *"What messy workaround are you using today, and what single flaw would make you refuse to use a new solution?"*

### C. Evidence-Backed User Persona (Who is the user?)
Build **1–2 personas grounded strictly in cited findings** (never invented stereotypes):
- **Name & Role / Context:** Representative archetype + real-world situation.
- **Goals:** What they are trying to accomplish `[Source]`.
- **Frustrations (Pain Points):** Real documented blockers `[Source]`.
- **Core Needs:** What the product must provide `[Source]`.

### D. Empathy Map (Before, During & After)
Capture four signals tied to real evidence:
1. **Says** — Real complaints/phrases from reviews, forums, or user notes `[Source]`.
2. **Thinks** — Documented doubts or hesitations `[Source]`.
3. **Does** — Observed behaviours/workarounds before, during, and after `[Source]`.
4. **Feels** — Real emotional arc in that situation `[Source]`.

### E. Deep Competitor Teardown, Category White Space & How We Grab the Opportunity
Never settle for a shallow 1-line "pros/cons" blurb. Dissect **2–3 real competitors** (with real verifiable URLs) across **5 concrete dimensions**:
1. **What they do & how they actually work:** Core user flow, onboarding, pricing/business model, and how users get from arrival to outcome.
2. **What they have (Real Strengths):** Features, trust signals, and moments real users praise `[Source]`.
3. **Vulnerabilities & What They Lack:** Where users complain, drop off, feel confused, or hit hidden friction (1–3 star reviews, forum complaints, missing workflows) `[Source]`.
4. **Category Visual & Voice Clichés:** What the *entire* category currently overuses visually and verbally (colours, layouts, buzzwords, sterile tone) so we deliberately avoid looking like another clone.
5. **How WE Grab the Opportunity:** The exact concrete product, UX, and brand/visual white space our design will own to beat them decisively — every item here must carry directly into Pass 1 Concepts and Pass 4 Living Code.

### F. Affinity Mapping (When Multiple Reviews/Notes Exist)
Cluster real observations into recurring themes with **actual observed counts** from the sources you read — never made-up numbers.

---

## 2. Define — Problem Statement & Goal Statement
- **Problem Statement:** *Who* faces *what* verified obstacle, in *which* real-world moment, and *why* existing options fail them.
- **Goal Statement:** *What* the interface lets them accomplish, *how* it removes the cited friction, and *what* measurable outcome defines success.

---

## 3. Structure & Real Flows (IA -> Journey Map -> Storyboard)

### A. Information Architecture (IA)
Map the full screen & navigation tree before designing any header or route:
```text
Product Root
├── Primary Screen / Section A
│   ├── Sub-view / Key Action 1
│   └── Sub-view / Key Action 2
├── Primary Screen / Section B
└── Utility / Account / Saved State
```

### B. User Journey Map (Evidence-Backed)
6-column table turning cited pain points directly into UI features:

| Stage | User Actions | Thoughts | Emotions | Cited Pain Points | Opportunities (Design Solutions) |
|---|---|---|---|---|---|
| Trigger / Entry | Real first action | Real doubt | Initial emotion | Documented friction `[Source]` | Exact UI element that fixes it |
| Core Action | Step-by-step flow | Mid-task friction | Shift in emotion | Cognitive load `[Source]` | Clarity aid (progress, concise steps) |
| Resolution | Task complete | Reflection | Relief / confidence | Follow-up fear `[Source]` | Confirmation + next step |

### C. Real Storyboarding (Open & Closed — Never Invented)
Ground both storyboards in a **real scenario from your cited research or user-supplied case** (never a fabricated fantasy):
- **Open (Big-Picture) Storyboard (4–6 beats):** Real-world trigger, environment, emotional shift, and outcome (*why and where* the user reaches for the product).
- **Closed (Close-Up) Storyboard (4–6 beats):** Exact screen-by-screen UI sequence — what the user taps, what each screen shows, and how the UI confirms success.

---

## 4. Rapid Sketching ("Crazy Eights" — Digital Equivalent of Paper)

Humans fold paper into 8 boxes and sketch 8 rough ideas in 8 minutes to break past their first obvious idea. Because AI does not have physical paper, **you MUST perform Rapid Sketching digitally right after Storyboarding and BEFORE Wireframing**:

- **What happens in Rapid Sketching:**
  1. Pick the **single most critical screen or user problem** from your Storyboard (including the opening hero flow).
  2. **Suspend judgment & break layout autopilot** — generate **6 to 8 rough, radically different structural sketches** (no colours, no typography polish, no final imagery, no CSS flair) **built directly from your Step 1 2-Lens Design Inspiration** (in-domain + outside-industry DNA) and diverse geometries from [hero-architecture-and-opening-craft.md](./hero-architecture-and-opening-craft.md) — **never** sketch 6–8 slight variations of the same left-text / right-image split.
  3. Render them as **rough ASCII box-sketches** OR a **quick 2×4 grayscale SVG/HTML thumbnail grid** showing different layout mechanics (e.g., single-action focus, split step-by-step, bottom-sheet quick trigger, timeline rail, card-guided flow, search-first, etc.).
  4. Write a **1-line critique** under each sketch explaining what works and what fails for the persona.
  5. **Bridge directly into Wireframe & 3 Concepts (Never Throw Away Your Sketches):** Advance the **#1 winning structure** (or a hybrid of 2) into the **Low-Fidelity Digital Wireframe**, AND carry the **top 3 strongest, structurally distinct sketches** directly into Pass 1's **3-Concept Divergence** (`concepts-board.html`) so each visual concept grows organically out of your Rapid Sketching exploration according to what the brand actually demands.

---

## 5. Low-Fidelity Digital Wireframes (Mandatory Before Visual Design)

Immediately after Rapid Sketching, build **Low-Fidelity Digital Wireframes** (in HTML/CSS grayscale or Paper artboards) for the core screens from your IA & Closed Storyboard:

- **Strict Low-Fi Rules (Do Not Skip Ahead to Visuals):**
  - **Grayscale only** (`#ffffff`, `#f2f2f2`, `#d9d9d9`, `#666666`, `#111111`) — zero brand colours, zero gradients, zero shadows.
  - **Simple geometric placeholders** (crossed boxes `[IMG]`, `[VIDEO]`, simple outlines) — zero final photos or illustrations.
  - **Real structural labels & hierarchy** (real button labels, real navigation items from IA, real step counts — avoid meaningless Lorem Ipsum on primary actions/headings so flow clarity is actually tested).
- **Why only Low-Fi here:** Once the user approves the Low-Fi Wireframe layout and flow, our existing **Pass 2–4** (3 Visual Concepts -> Bespoke Imagery -> 8-Part Design System -> Living Code) serves as the **High-Fidelity** stage — giving you clean separation between *structure/usability* and *visual craft* with zero wasted effort.

---

## 6. Accessible & Emotionally Aligned Color

### A. Emotional Hue Alignment
When entering Visual Design (Pass 2–3), verify that the brand's primary/accent OKLCH hue family matches the **emotional state** your persona needs (while still using **nuanced shades**, never generic crayon primaries):
- **Warm yellows / ambers:** Cheerfulness, stimulation, warmth.
- **Greens / olives / teals:** Comfort, calm, balance, honesty.
- **Blues / slates:** Trust, optimism, loyalty, clarity.
- **Purples / plums:** Reliability, depth, authority.
- **Roses / magentas:** Elegance, craft, intimacy.
- **Reds / vermilions / terracottas:** Urgency, excitement, energy, desire.

### B. Color-Blindness Accessibility (Hard Rule)
Never rely on colour alone to communicate state, status, or differences. **Avoid pairing these hard-to-distinguish colour combinations** for foreground/background, adjacent chart series, or status indicators:
- Green & red
- Green & brown
- Blue & purple
- Green & blue
- Light green & yellow
- Blue & gray
- Green & gray
- Green & black

**Always pair colour with a second cue:** clear text labels, distinct icons, underlines/borders, patterns, or strong OKLCH lightness (`L`) separation.

---

## 7. Lightweight Human Psychology Lens (Practical, Never Rigid)
Keep human behaviour in mind **without** turning design into a heavy academic checklist:
- **Cognitive calm:** Give each screen one clear primary action and chunk content into scannable groups (3–5 items, not dense walls of text).
- **Effortless reach:** Make primary actions unmistakable, generously sized, and easy to hit; keep destructive actions clearly separated.
- **Visual grouping:** Use spacing and alignment so the eye sees what belongs together instantly without reading every label.
- **Familiar mental models:** Keep core navigation and standard controls predictable; save novelty for brand craft and signature moments.
- **Reassuring closure:** High-stakes steps and task completion should feel responsive, calm, and clearly confirmed (progress cues, honest feedback, zero dark patterns).

---

## 8. Build Directly From Your UX Work & Traceability Check (Never Disconnect UX From UI)
Your Persona, Competitor UX Gap, IA, Journey Map, Storyboard, Rapid Sketches, and Low-Fi Wireframes are **the actual blueprint for the final UI — never decorative paperwork you ignore once coding starts**:
- **Every screen in Pass 1 (Concepts) and Pass 4 (Living Code) must be built directly on top of** the validated IA tree, Closed Storyboard flow, Low-Fi Wireframe layout, and Journey Map *Opportunities*.
- **Mandatory UX-to-UI Traceability Check (Pass 5):** Before declaring done, walk through the running app as the primary persona and explicitly verify:
  1. **Persona & Journey Pain Points → Real UI:** Each cited frustration / Journey Map pain point maps to a real, working UI solution on the built screen.
  2. **IA → Real Navigation:** Every top-level IA section exists in the real navigation/routes with nothing buried.
  3. **Closed Storyboard → Playable Flow:** A first-time user can complete the core goal step-by-step without guessing what to click next.
  4. **Accessibility:** Status changes, errors, and confirmations are readable without relying on colour alone.
- If the built UI drifts from the UX blueprint, fix the UI before finishing.
