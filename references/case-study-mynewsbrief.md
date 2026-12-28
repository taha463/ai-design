# Structural Case Study: mynewsbrief

Live reference: `https://mynewsbrief-site-da05fc.gitlab.io/`

> **CRITICAL RULE:** This case study is for **structure, token discipline, and restraint ONLY**. NEVER copy mynewsbrief's colours, fonts, logo, or copy into another brand's design system.

## Why This Redesign Works
When you cover the `mynewsbrief` logo, it still feels like a calm, editorial morning news brief — not a generic SaaS landing page. Every visual decision reinforces the product's purpose ("Pick your topics and how many minutes you have. Listen or read, with sources for every story.").

## Observed Computed Tokens (Extracted Directly From Live CSS)

### 1. Semantic Colour Roles (Not Raw Hex Dumps)
- `--background`: `#f3f1ef` (warm newsprint canvas)
- `--foreground`: `#0e0f11` (high-contrast primary ink)
- `--ink`: `#23221f` (body copy ink)
- `--card`: `#ffffff` / `--card-foreground`: `#23221f`
- `--secondary`: `#eae6e1` / `--secondary-foreground`: `#23221f`
- `--muted`: `#f0ede9` / `--muted-foreground`: `#5f5b58`
- `--faint`: `#7d7975`
- `--border`: `#ddd8d1` / `--input`: `#c9c3bb`
- `--brand`: `#3e86b8` (and `--ring`: `#3e86b8`)
- `--amber`: `#d9a35f`
- `--destructive`: `oklch(57.7% 0.245 27.325)` (perceptually uniform OKLCH)

### 2. Deliberate Two-Font Typography
- **Heading font:** `"Source Serif 4", Georgia, serif` (weights `400`, `600`, optical sizing `opsz`)
- **Body font:** `"Work Sans", ui-sans-serif, system-ui, sans-serif` (weights `400`, `500`, `600` — only the weights actually used are loaded)
- **Tight editorial display tracking:** `-0.02em`
- **Clear type scale:**
  - Display: `5.5rem` (`88px`, line-height `92/88`)
  - Headline LG: `4rem` (`64px`, line-height `68/64`)
  - Headline: `3.5rem` (`56px`, line-height `60/56`)
  - Body: `1rem` (`16px`, line-height `1.5`)
  - Small / UI: `0.875rem` (`14px`) and `0.75rem` (`12px`)

### 3. Single Radius & Spacing System
- Base spacing unit: `0.25rem` (`4px` scale)
- Base corner radius: `--radius: 0.75rem` (`12px`, derived `md` = `calc(var(--radius) * 0.8)`)

### 4. Restraint (Zero Slop)
- No random purple/blue SaaS gradients on headings or buttons (only a subtle brand-matched gradient inside the 28px SVG app mark).
- No Inter-everywhere default fonts; no decorative monospace labels.
- Clean 3-link header (`Sources`, `Listen`, `FAQ`) with a tactile segmented language toggle instead of pill/button clutter.
