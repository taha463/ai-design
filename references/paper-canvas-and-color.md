# Paper Canvas, MCP, CSS Flex Handoff & Uniform Color

Reference distilled from Paper's official canvas documentation (`assets/paper-onboarding-*.png` and `assets/paper-roadmap-tokens.png`).

## A. Design or Build With AI via MCP
- **Paper Desktop (Local MCP):** Install from `https://paper.design/downloads`. Opening Paper Desktop starts the local MCP server (`~/.paper/bin/paper mcp`) for direct read/write on the open file (`get_computed_styles`, `get_jsx`, artboard inspection, token binding).
- **Paper Remote MCP:** `https://mcp.paper.design` (streamable HTTP + OAuth) for cloud agents or machines without Paper Desktop installed.
- **Official Plugin Repo:** `github.com/paper-design/agent-plugins` (`plugins/paper` and `plugins/paper-desktop`).
- **Why Paper works well with AI:** Paper is built on real web technology (HTML/CSS), so agents read exact computed styles and JSX rather than guessing from raster screenshots.

See: [paper-onboarding-a-mcp.png](../assets/paper-onboarding-a-mcp.png)

## B. Image Generation & Iteration on an Infinite Canvas
- Retexture low-quality images or mockups, recolor, combine, and remix images to create original graphics and photorealistic typographic renders.
- **Key Iteration Rule (Tip):**
  > If you don't like the resulting image, it's often best to recreate it with a few more attempts and pick a favorite. Trying again with an improved prompt often works better than asking a model to add a fix onto an existing image.

See: [paper-onboarding-b-images.png](../assets/paper-onboarding-b-images.png)

## C. Animated Shaders (Use Only When On-Brand)
- Browser-native shader effects (Paper Texture, Fluted Glass, Water, Image Dithering, Halftone Dots, Halftone CMYK, Logo animations) can be customized with exact brand hex colours and copied as React code.
- Only use shaders when the brand's character and design system call for them; never add them as generic decoration.

See: [paper-onboarding-c-shaders.png](../assets/paper-onboarding-c-shaders.png)

## D. Hand Off Designs as Real Code
- Unlike vector-only tools, Paper uses **real CSS flex** for layout as you design.
- Components export directly as React + Tailwind code with first-class theme tokens and slots, so spacing, alignment, and hierarchy copy out exactly as designed.

See: [paper-onboarding-d-handoff.png](../assets/paper-onboarding-d-handoff.png) and [paper-roadmap-tokens.png](../assets/paper-roadmap-tokens.png)

## E. Create Better Color Palettes With Uniform Color Tooling (OKLCH / Display P3)
When generating colour scales and semantic tokens for a brand, follow Paper's perceptually uniform colour rules (OKLCH + Display P3):
1. **Consistent hue across lightness:** In OKLCH, blue hues stay consistent across lightness steps instead of shifting toward purple as in HSL/RGB.
2. **Automatic contrast preservation across hues:** Keeping lightness (`L`) and chroma (`C`) aligned while shifting hue (`H`) maintains consistent perceived contrast across badges, states, and semantic accents.
3. **Wide gamut support:** Use Display P3 / `oklch(...)` cleanly where appropriate while preserving sRGB fallbacks or hex equivalents in token specs.
4. **Vivid gradients without gray midpoints:** If (and only if) the design system explicitly defines a gradient, interpolate in OKLCH (`linear-gradient(in oklch, ...)`) so vivid colour transitions do not muddy through gray.

See: [paper-onboarding-e-oklch-color.png](../assets/paper-onboarding-e-oklch-color.png)

## F. Emotional Color Alignment & Color-Blindness Guardrails
Pair OKLCH precision with human accessibility ([ux-design-thinking-foundation.md](./ux-design-thinking-foundation.md)):
1. **Emotional alignment:** Verify the brand's primary/accent hue family matches the user's needed emotional state (e.g., calm/trust vs. urgency/excitement vs. elegance) while staying in **nuanced shades** rather than raw crayon primaries.
2. **Color-blindness pair ban:** Never rely on colour alone to convey meaning or status, and avoid pairing `green & red`, `green & brown`, `blue & purple`, `green & blue`, `light green & yellow`, `blue & gray`, `green & gray`, or `green & black` without strong lightness separation plus labels/icons.
