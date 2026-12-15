# 03 · Layout and surfaces

## 1. The page shell (canonical for briefs)

`<html data-bk-theme="light" data-bg="chalk" data-layout="ambient">`, `<body class="bk">`.

- **Chalk page.** The page background is a warm near-white (`--bk-chalk`). Only the page: panels, cards and brand colors are unchanged. Code: `code/blocks/page-shell/source.css` (`html[data-bg="chalk"]`).
- **Ambient layout ("less containerized").** Blocks are set apart by space and hairlines, not boxes. Under `data-layout="ambient"`:
  - cards lose their box: no background, no border, no shadow; a 1 px hairline on top and padding-top 22 px;
  - icon tiles lose their tile: the line icon stands alone at 30 px, stroke 1.3;
  - FAQ rows become hairline-separated rows (top hairline on the first, bottom on each), summary padding 18 px 0;
  - KPI tiles become open figures with a top hairline;
  - grid column gaps open up to 40 px.
- **Light fields instead of tinted boxes.** A tint panel (`.bk-tint`) in ambient mode loses its fill and edges and becomes soft radial light fields, masked so they fade at all four sides (mask: top and bottom fade over 22%, left and right over 14%):
  - default: glint at 15% from the top-left (10% 8%), a page glow from the bottom-right (94% 92%), accent-bright at 6% near the top-right (72% 12%);
  - `.bk-tint--blue`: glint at 24% top-left, glint 14% bottom-right, page glow at the bottom.
- **Section glows.** A section with `data-glow="accent-2|accent|glint|accent-bright"` and `data-side="l|r"` gets one soft radial glow (620 by 460 px, blurred 8 px) half off the edge of the page on that side, drifting slowly (`bGlow`, 14 s, alternate, translate 24 px 18 px, scale 1.06), plus a 1 px top light line across 46% of the width on the same side, with a 14 px glow, at 55% opacity. Strength per hue: accent-2 5%, accent 6%, glint 11%, accent-bright 8%. Alternate sides down the page. No glow behind a diagram that needs calm (for example the security block). On phones: 360 by 300 px, offset -160 px.
- **Frosted variant** (`data-layout="frosted"`): cards stay, as barely-there glass over the light fields: white at 55%, blur 14 px saturate 140%, white hairline at 80%, inset top highlight, shadow primary at 5%.
- **Dark mode**: `data-bk-theme="dark"` on `<html>`. Full uniform background, no white bleed anywhere. "Corporate dark, premium technology dark", never nightclub.

## 2. Containers and width

| Surface | Width |
|---|---|
| Website content | `min(1342px, 100vw - 48px)`; the nav at the very top of the page is 10% wider (up to 1452 px), then narrows when scrolled |
| Brief content | 1140 px (`--bk-size-container` can be set per register) with wider side padding than the web |
| Prose | at least 55 to 60% of the content width for intros and standalone paragraphs (`max-width: min(100%, max(62%, 640px))`); 62ch for long reading |
| Section head | up to 780 px (hero head up to 900 px) |

`.bk-wrap` centers content and respects the safe areas on phones.

## 3. Vertical rhythm

- Sections: `padding-block: clamp(84px, 8.5vw, 132px)` in ambient briefs; every gap between sections identical (no trailing margins that make some gaps larger). Long-scroll briefs: clamp(96px, 10vw, 144px) desktop, 80 px phone.
- Section head to content: 40 px. Grid to grid in a section: 48 to 64 px.
- Card grid gaps: 18 to 22 px (40 px column gap in ambient).
- Hero: one screen tall (`min-height: calc(100svh - 104px)`), content centered between the bar and the bottom, the next section peeks. A small mono "scroll" cue with a chevron bobbing 5 px every 2.2 s sits at the bottom center (hidden on phones).

## 4. Inset panels (when panels are used)

`.bk-tint`: background paper (or a tint), `margin-inline: var(--bk-space-inset)` (clamp 10 to 22 px), radius 28 px, a soft band gradient and an accent radial glow in the top-right corner. Never full width. Dark mid-page bands on websites follow the same rule: rounded floating panels at the container width.

## 5. Grids

| Class | Desktop | ≤1000 px | ≤760 px | ≤560 px |
|---|---|---|---|---|
| `.bk-grid--4` | 4 | 2 | 2 | 1 |
| `.bk-grid--3` | 3 | 2 | 1 | 1 |
| `.bk-grid--2` | 2 | 2 | 1 | 1 |
| `.bk-split` (text + media) | 1fr 1fr, gap 40 | same | stacked, media below, gap 22 | stacked |
| hero split | 1.05fr 1fr, gap clamp(32px, 5vw, 80px) | same | stacked | stacked |

Every grid child has `min-width: 0` so long words never force overflow.

## 6. Split rows (text beside an image)

- The text block and the image are the same height. The **text drives the height**; the image container stretches to it and the image fills with `object-fit: cover`.
- The top of the image aligns with the first line of the text block; the bottom with the last body line.
- Keep the subject in frame with `object-position`; crop as little as the box allows; never letterbox.
- On phones the image goes below the text, at a fixed height (about 260 px) or 16:10.
- Paired paragraphs side by side share padding and first-line baselines exactly.

## 7. Cards in rows

- Every card title in a group takes the same number of lines (default one; shrink the shared size until the longest fits).
- Every body occupies the same reserved height (shared `min-height`).
- Each content row (tag, title, body start, pills, footer link) starts on the same baseline across the row: card = flex column or a grid with named rows; footer link or button pinned with `margin-top: auto`.
- Prefer removing an element only some cards can fill over letting rows misalign.
- Image card grids: at most three rows per tab or section (two rows of image cards plus one image-and-text row is the house pattern).

## 8. One viewport per section

On websites every section fits one laptop viewport (1512 by 982 points): trim padding, cap media heights, crop images. Interactive data sections fit one viewport. Scroll-told scenes are the exception, and even they ask for at most three screens of scrolling.

## 9. Mobile type and spacing (≤600 px)

h1 26 to 30 px, h2 21 to 23 px, h3 16 px, lead 15 px, body 14.5 px, section padding 36 px, hero photo 16:10. Use `overflow-x: clip` (not hidden) on html and body so sticky and scroll-driven effects keep working.
