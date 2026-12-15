# 13 · QA checklist

Run all of it before handing anything over. A visible defect that breaks the brand (a broken or distorted logo, broken images in chrome, off-brand colors or fonts, visible placeholder text) is Critical, as serious as a functional failure.

## Tokens and color
- [ ] No raw hex, rgb or font family outside `swap-layer.css` (grep the page).
- [ ] Titles use the brand ink; no `#000`, `#111` or near-black on any title selector.
- [ ] Light-mode text passes 4.5:1 everywhere (body, muted small, links, accent text, character text inks, text on glass in both nav states).
- [ ] Brand colors only on the brand's own figures and message; third-party facts in neutral colors.
- [ ] Every character and measure shows color plus icon plus label, the same in every section.
- [ ] Red only for negatives; no gold or bright yellow as attention.

## Shape and layout
- [ ] No square corners on images, cards, panels or layers.
- [ ] No accent bars or side stripes (`border-left:` / `border-top:` in a brand color on cards, `::before` stripes).
- [ ] No full-width tinted bands; panels inset with 28 px radius.
- [ ] Hero text left, image right, equal heights, at 1440 px; stacked correctly at 390 px.
- [ ] No text or logo on photos.
- [ ] Prose spans at least 55 to 60% of the content width; no slim columns.
- [ ] Card rows aligned: same title line count, rows on the same baselines, buttons on the bottom line.
- [ ] No horizontal scroll bar at any width; no scroll box inside the page; table headers frozen.
- [ ] Each website section fits one laptop viewport.

## Type
- [ ] No heading or label ending with two words or fewer on its last line; no paragraph or bullet ending with four words or fewer (check every section, both widths, both languages).
- [ ] No title on three lines.
- [ ] Brand and product names never split; compound words use non-breaking hyphens.
- [ ] Trailing punctuation inside gleam spans (`</span>.` returns nothing).
- [ ] At most one eyebrow per section, only where it adds information.
- [ ] Fonts load (also behind the gate); no fallback serif.

## Glass
- [ ] Every glass surface sits over a gradient, light field, blob or photo, never flat white.
- [ ] Fill, blur with saturation, white edge, top highlight and tinted shadow all present.
- [ ] Dropdowns actually blur (no backdrop-root trap).
- [ ] Nav legible at the top, scrolled, over dark blocks and in dark mode.

## Motion
- [ ] Nothing below the hero animates before it is in view; sections play in order.
- [ ] Hero sequence: headline with image, then subhead, facts, buttons.
- [ ] No two gleams in one view are in sync; gleam never on a button; once per slide in decks; none on formal pages.
- [ ] Hovers are 2 px cues; icons grow, never tilt.
- [ ] Interactive controls rest on the first option and never auto-advance (except the timeline and security blocks as specified).
- [ ] Reduced motion: everything visible, nothing moving, final states shown.
- [ ] Scroll-driven scenes ask for at most three screens, with no empty scroll after them.

## Behavior and access
- [ ] Dark mode works everywhere (including the gate), no white bleed, and the choice is remembered.
- [ ] Keyboard: every control focusable with the accent focus ring; tooltips open on focus.
- [ ] Images have descriptive alt text; diagrams have `role="img"` and a one-sentence label.
- [ ] External links open in a new tab with `rel="noopener"`.
- [ ] Forms show the privacy line under the submit control; "not sure" paths lead somewhere specific.
- [ ] Favicon and page title set in the outer page head.
- [ ] Gate unlocks and the page initializes (styles, scripts, fonts).

## Content hygiene
- [ ] No placeholder text left (`lorem`, `{{BRAND}}`, `{{URL}}`, `contact@example.com`).
- [ ] Every figure has a footnote and a source.
- [ ] No secrets, internal system names or client data that the reader should not see.
