# Workbook Workflow & Exact Prompts

Source: *"Ship consistent UIs with AI: the workbook"* by Chip Dong Lim (AI Power Users · madebychip.com/ai-ui).
Wording and intent preserved without alteration.

## Four Steps Overview

1. **Pick your starting point** — Your website, or from scratch.
2. **Build your design system** — One prompt turns your brand into a Paper page (or standalone design system page).
3. **Vibe code a new page** — A login, pricing, dashboard, or mobile screen that matches.
4. **Spot the slop** — Run six checks, fix what you find.

---

## Step 1: Pick Your Starting Point

### A. Start from your website
1. Snapshot your site with the Paper Chrome extension, then paste it into Paper (or inspect the live site's CSS/DOM).
2. Go to Step 2 and build the design system from it.
- Note: *The snapshot copies your current look, including anything generic. Expect to change things.*

### B. Start from scratch
1. Write **three words** for how your product should feel, and **one word** it should not.
2. Pick a reference and your fonts and colours:
   - `getdesign.md` — design systems of big brands
   - `fontpair.co/playground` — font pairs and colours
3. Put your logo or name, colours and two fonts on one Paper artboard (or in `brand-seed.json`). Then go to Step 2.

**Done when:** you have one Paper artboard that shows your brand: a snapshot of your site (A), or your logo, colours and fonts (B).

---

## Step 2: Build Your Design System — The Exact 6-Part Prompt

Replace the details in `[brackets]` first. The mono font is optional.

```text
Inputs
• Source brand: [brand name], found in the artboard [artboard name] on the [page name] page of this Paper file.
• Template: [existing design system artboard]. Use it for structure and depth only.
• Document fonts: [heading font] for headings, [body font] for body text, [mono font] for values and specs.

Task
Build a complete design system for the source brand as a new artboard. Don't edit the template or the source artboard. Replace any earlier attempt I name, and leave everything else alone.

1. Record the source brand first, before designing anything
Read the source artboard and extract exact values with get_computed_styles and get_jsx. Don't estimate from screenshots. Build an inventory of everything that appears:
• every colour, with its hex, where it's used and what it's used for
• every font family, size, weight, line height, letter spacing and text case
• corner radii, borders, shadows, spacing and gaps
• every distinct component and its variants and states
• every icon, illustration, image and decorative device
• the wordmark and logo, in every colour version that appears
Show me the inventory in the chat before you build, and flag anything ambiguous or inconsistent.

2. Use the template for structure only
Copy its section order, how deep each section goes, and the pattern for each specimen: a label, the example, and a spec line. The sections are: Brand, Colour, Typography, Components, Icons, Illustration and imagery. Skip or add sections only where the source brand requires it.

3. Don't carry anything over from the template's brand
No colours, fonts, copy, logos, icons or imagery from the template's brand. Every image and icon must come from the source artboard or be drawn in its style. If the source doesn't contain an asset a section needs, leave a labelled placeholder and list it at the end. Don't substitute an asset from another brand.

4. Match the source brand's character
Describe the brand's style in your own words from what you recorded: its tone, density, shape language and use of colour. Make the document itself feel like the brand, with the same section styling, display type treatment and decorative devices. Keep the specimens clean and legible.

5. Tokens
Replace the template's tokens in the file with the source brand's: colour, font, radius and spacing. Bind the new artboard's fills and text to them.

6. Finish with
A screenshot review of every section, a list of values you could not read exactly, a list of missing assets, and the tokens you created.
```

### Fixing a Missing Part
```text
Add the missing [part] to the design system artboard. Use exact values from the source artboard. Don't use anything from the template's brand.
```

---

## Step 3: Vibe Code a New Page

Ask for a page. Don't re-explain your brand.

1. Pick a page. A login screen, a pricing page, a dashboard, or a mobile home screen. For mobile, say `375 px` wide.
2. Name your design system artboard in the prompt, and say what the page needs:

```text
Referring to "[your design system artboard]" artboard, please create a [page] for [my product], which [what people can do or see on it].
```

In Claude Code with Paper Desktop MCP, you can also add:
```text
/paper-desktop:code-to-design [link to your design system artboard]
```

### Anti-Drift Footer (End Every Prompt With This)
```text
Use only the colours, fonts, sizes and spacing from the design system artboard.
```

**Done when:** the new page uses your colours, fonts, buttons and spacing without extra instructions.

---

## Keep Going (Post-MVP Maturity)
1. **Sync with your code** — Keep the tokens in your code and in Paper the same.
2. **Stop AI drifting off-brand** — Add checks that catch colours and fonts outside your system (`scripts/slop-audit.mjs`).
3. **Run many products at once** — Share rules across products and versions, never brand assets.
4. **Roll it out to your team** — Decide who owns it and how changes get made.
