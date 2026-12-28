# Full Redesign Protocol — Re-Architecture, Not Reskinning

When the user asks to **redesign** an existing website or app, changing colours and fonts on top of the old layout is a **failure**. A real designer rethinks the page architecture, visual storytelling, and imagery from the product's point of view.

## 1. Never Confuse "Redesign" With "Reskin"

| Reskin (FORBIDDEN for Redesign) | Real Redesign (REQUIRED) |
|---|---|
| Keeps the old page's exact section order, column splits, and wireframe skeleton. | Re-architects page hierarchy, section rhythm, and layout composition around the product's new point of view. |
| Reuses the old site's raw images, maps, or graphics in the same boxes. | Deprecates old raw assets unless explicitly kept; creates or art-directs fresh visuals composed into the UI. |
| Treats Paper as a flat box-drawer (rectangles + new hex codes). | Uses Paper's visual craft: custom art-directed imagery, crops, masking, depth/blur, UI-over-visual composition, and on-brand textures/shaders when appropriate. |

> **Important:** No layout pattern (such as a split login screen, editorial single-column, or asymmetric hero) is banned globally. What is banned is **blindly inheriting the old site's layout format** instead of making a fresh, deliberate architectural choice for this product.

---

## 2. The 4-Step Full Redesign Workflow

### Step A: Audit Inherited Patterns to Challenge (Not Copy)
When inspecting the old site or Paper snapshot, explicitly list:
1. **Inherited layouts** (e.g. "Hero: 2-col text left / map right", "Login: left copy / right form card") — mark these as **patterns to rethink**, not templates to preserve.
2. **Inherited visual assets** (maps, stock photos, illustrations, icons) — mark these as **deprecated** unless the user explicitly says to keep an asset.
3. **Real functional requirements** (what the user actually needs to do on each screen) — keep the *function*, discard the generic *form*.

### Step B: Propose 2–3 Distinct Layout Directions Before Coding
Before building in Paper or code, outline **2–3 genuinely different structural directions** for the key screen(s) driven by the brand's 3 feel words and 1 "not" word:
- Change the **focal point** (what the eye hits first).
- Change the **composition & rhythm** (asymmetric vs. editorial vs. full-bleed canvas vs. focal interactive preview).
- Pick the direction that best expresses the product's point of view — never default to the old DOM structure.

### Step C: Art-Direct & Compose Every Visual (No Raw Unedited Pictures)
A page feels "designed, not AI-generated" when visuals are **edited and composed into the experience**, not dropped into generic boxes:
1. **Replace old assets:** Do not keep old maps, stock photos, or generic illustrations in their old slots unless explicitly requested.
2. **Art-direct for the brand:** Follow the Design System's `Subject`, `Mood`, and `Crop` rules. Generate multiple attempts (`image-generator` or Paper's canvas image tooling) and pick the strongest — recreate with an improved prompt rather than patching a weak image.
3. **Compose and edit visuals in Paper / CSS:**
   - Use intentional framing, cropping, depth/atmosphere (soft blur, warm/cool lighting harmony, subtle vignette or mask transitions into the page canvas).
   - Layer real UI elements (live preview cards, interactive controls, typography) thoughtfully over or alongside visuals where it tells the product's story.
   - Use Paper's textures/shaders (Paper Texture, Fluted Glass, Dithering, Halftone) **only** when they match the brand's tactile character — never as generic decoration.
4. **Never copy another brand's signature look:** Study the *level of craft* in great editorial sites (e.g. how imagery and UI feel unified), but invent a visual language unique to *this* product every time.

### Step D: Run the Automated Reskin & Asset-Carryover Check
After redesigning, run `slop-audit.mjs` with `--old` pointing to the original site:
```bash
node scripts/slop-audit.mjs path/to/design-system.json path/to/new-src --old path/to/old-src
```
This deterministically flags:
- **`redesign-old-asset-carryover`**: old image files (`<img src="...">`) carried over unchanged from the old site.
- **`redesign-reskin-only`**: new HTML structural skeleton is >= 90% identical to the old site (indicating a colour-only reskin rather than a real redesign).
