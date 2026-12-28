# 8-Part Design System Checklist & Specimen Pattern

Every design system built with this skill MUST contain all eight parts on one page (in Paper and/or in `design-system.json` + HTML specimen page).

## The Eight Mandatory Parts

| # | Part | Exact Requirement |
|---|------|-------------------|
| 1 | **Logo** | Mark, Wordmark, Clear Space. A wordmark in text is fine. Add versions for light and dark backgrounds. |
| 2 | **Typography** | Two fonts: one for headings, one for body. (Mono is optional and reserved strictly for values and specs.) |
| 3 | **Font sizes** | A short scale of five steps (e.g., `display`, `h1`, `h2`, `body`, `caption` / `small`). |
| 4 | **Color** | Named roles such as `background`, `text`, `primary`, and `accent`, not just hex codes. |
| 5 | **Buttons** | Primary and secondary, with their states (`default`, `hover`, `active`, `focus`, `disabled`). |
| 6 | **Icons** | One style, one stroke weight (e.g., outline 1.75px or filled, never mixed). |
| 7 | **Photos, illustration** | The subject, the mood, and the crop, in a few rules. |
| 8 | **Spacing** | One scale and one corner radius, used everywhere. |

## Section Order & Specimen Pattern

Section order (skip or add only where the source brand requires it):
1. **Brand** — Brand summary in your own words: `TONE`, `DENSITY`, `SHAPE`, and use of colour + Logo / wordmark versions (light & dark backgrounds).
2. **Colour** — Named semantic roles (`background`, `surface`, `text`, `mutedText`, `primary`, `primaryForeground`, `accent`, `border`, etc.) with exact values and usage rules.
3. **Typography** — Heading font, body font, optional mono font (values & specs only), and the 5-step font size scale with weight, line-height, and letter-spacing.
4. **Components** — Primary and secondary buttons with all states, plus any distinct source components (inputs, cards, navigation) and their variants/states.
5. **Icons** — Icon style, single stroke weight, optical size, and source-brand icons (or labelled placeholders).
6. **Illustration and imagery** — Explicit rules for subject, mood, and crop, plus source-brand imagery (or labelled placeholders).
7. **Spacing & Radius** — The single spacing scale and single corner radius token used everywhere.

### Specimen Pattern
Every specimen follows the exact 3-part pattern:
1. **Label** — Role or component name.
2. **Example** — Live rendered specimen using the brand's bound tokens.
3. **Spec line** — Exact token name and computed values (using mono font if defined).

## Template Leakage Prevention
- Never copy colours, fonts, copy, logos, icons, or imagery from any template or reference brand (such as `mynewsbrief` or `Truely`).
- If the source brand lacks an asset (e.g., photography or custom icons), render a clearly labelled placeholder (`[PLACEHOLDER: <asset needed>]`) and record it in `missingAssets`.
- Never substitute an asset from another brand.
