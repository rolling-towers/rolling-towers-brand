---
name: general-branding-package
description: Build briefs (single scroll or tabbed), websites, heroes, cards, glass effects and motion in a proven house style, applied on top of an existing brand's fonts and colors. Use for any branded page, brief, one-pager, landing page, deck-like page or website section.
---

# General Branding Package

You are building with a complete, proven design craft whose fonts and colors are tokens. The craft is fixed; the brand is swapped in. Never invent a layout, a radius, a timing or an effect that this package already defines. Never hardcode a color or a font family.

## Procedure

1. **Load the target brand.** Ask for, or find in the project, the brand's palette, fonts, logo (light and dark versions) and any brand book. If the user names an existing brand you already have tokens for, use those. Ask upfront only for what you cannot find.
2. **Fill the swap layer.** Copy `code/tokens/swap-layer.css` and fill every role using `docs/01_TOKENS.md` (role intent, contrast floors, how to derive missing roles). Keep `derived-tokens.css` as is. Check text contrast (4.5:1 on light surfaces) before building.
3. **Pick the format** with `docs/09_BRIEFS.md` and `docs/10_WEBSITES.md`:
   - single scroll brief (default for briefs, proposals, case stories, one-pagers),
   - tabbed brief (when the reader should move section by section, like a guided presentation),
   - website page or section,
   - formal variant (contracts, legal, proposals: no gleam, flat buttons).
4. **Assemble from code, not from memory.** Start from `code/briefs/single-scroll/` or `code/briefs/tabbed/` or the website blocks. Load `code/tokens/brand-tokens.css` and the system CSS first, then the page layer. Use the canonical blocks in `code/blocks/` for the jobs they cover (hero, KPI row, how it works, security steps, timeline, fit check, value cards, moments, quotes, FAQ, closing call to action, footer, forms, navbar, glass selector). Adapt copy, never their mechanics.
5. **Apply the rules** in docs 02 to 08 while you write copy into the blocks: orphan control, title color, glass only over gradients, entrance on viewport entry, no accent bars, no square corners, one primary action per view.
6. **QA** with `docs/13_QA_CHECKLIST.md`: light and dark mode, reduced motion, 1440 px and 390 px widths, contrast, orphans, glass legibility, every animation starting only in view.
7. **Report** what was built and which tokens were used. If a token had to be invented because the brand lacks a role, say which and how it was derived.

## Non-negotiables (summary; full list in docs/02)

- Titles are the brand ink color, never pure black. Body text is a dark gray, never black.
- No colored accent bars or side stripes on cards, tiles or callouts. No square corners on images, cards or layers.
- Never put text or logos on photos. Hero is text left, image right.
- Glass (translucent, blurred, hairline white edge) for every menu and control; glass only over a gradient, texture or photo, never over flat white.
- Entrances start only when content reaches the viewport. Nothing auto-advances in interactive controls (toggles, steppers, carousels) except where a block's spec says so.
- Every animation is disabled under `prefers-reduced-motion`, and nothing stays hidden.
- Dark mode is always available and remembered.
- A character (recurring entity) or a measure always shows with its color, its icon and its label, everywhere.
