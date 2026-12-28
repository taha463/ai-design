# Spot the Slop & Fix It With One Sentence

## First: The Cover-the-Logo Test
Cover the logo on the generated page.
Ask: **Could this page belong to any of 100 products?**
- If **yes**, the page has drifted into generic AI output. Run the six checks below and fix every issue.
- **Done when:** you cover the logo again and it still looks like you.

---

## The Six Slop Checks & Exact One-Sentence Fixes

| # | Slop Pattern to Look For | What It Looks Like | Exact One-Sentence Fix |
|---|--------------------------|--------------------|------------------------|
| 1 | **Tiny eyebrow text above every headline** | A small label that adds nothing (often uppercase, wide-tracked, or wrapped in a pill above every H1/H2). | `Remove the small text above each headline.` |
| 2 | **Gradients with no brand reason** | Colour that fades across text or buttons for no purpose. | `Remove all gradients unless the design system defines one.` |
| 3 | **Default fonts, with mono as decoration** | Inter-style sans everywhere, and monospace on labels that mean nothing. | `Use only the fonts in the design system. Use mono only for values and specs.` |
| 4 | **Pills, badges and too many buttons** | A row of tags, and four buttons competing for one click. | `Remove the badges and pills. Keep one primary button in each section.` |
| 5 | **Emoji, stock icons and generic mascots** | Pictures with no link to the product. | `Replace emoji and stock icons with icons in the design system's icon style.` |
| 6 | **The same layout again and again** | Five similar cards in a row, spaced the same, with a wall of text. | `Vary the section layouts and spacing. Don't repeat the same card layout more than twice in a row.` |

---

## Stop Drift on Every Future Prompt
End every page-generation or edit prompt with:
```text
Use only the colours, fonts, sizes and spacing from the design system artboard.
```

## Automated Enforcement
Run the deterministic static audit script against any generated HTML, CSS, JSX, or TSX file or directory:
```bash
node scripts/slop-audit.mjs path/to/design-system.json path/to/src
```
It checks:
- Off-system hex/rgb colours not declared in `design-system.json`
- Default/off-system fonts (e.g. `Inter`, `Roboto`, `Arial`) not declared in `design-system.json`
- Decorative gradients when `allowGradients` is `false`
- Eyebrow labels stacked above headlines
- Raw UI emojis used as decorative icons
- Excessive competing buttons / pill-badge clusters
- Repeated identical card grids appearing more than twice in a row
