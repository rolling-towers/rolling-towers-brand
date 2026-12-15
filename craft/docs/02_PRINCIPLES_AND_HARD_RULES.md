# 02 · Principles and hard rules

## The feel

Quiet confidence. A calm, premium document that breathes: content settles into place as the reader arrives, light moves slowly across a word, surfaces are soft and rounded, color glows instead of shouting. Impact comes from content, placement and contrast, never from size or loud color. "Titles way too big reduce the maturity of the page."

Five principles:

1. **Unhurried.** Nothing snaps. Entrances take about 1 s and resolve from a soft blur. Hovers take 0.2 to 0.35 s. Loops run 7 to 14 s.
2. **Story order.** Things appear in the order a person reads them. Motion is narration.
3. **Soft structure, no hard lines.** Space and the occasional hairline separate blocks, not boxes and dividers. Rounded inset panels, never full-width bands.
4. **Light, not loud color.** Color appears as gleam, glow, tinted tiles and one highlight. Large surfaces stay white, chalk or premium dark.
5. **Two voices in type.** Heavy geometric display for structure; soft body face for reading.

## Hard rules

### Color and type
- Titles use the brand ink (`--bk-brand-ink`), never `#000`, `#111` or any gray darker than about #2B3245. Body text is a dark gray, never black.
- Text on light surfaces passes WCAG AA 4.5:1 (3:1 only for 24 px text, or 18.66 px bold).
- Red (or red-leaning magenta) marks negative states only. Neutral and positive items never use it.
- No yellow or gold as an attention device on premium pieces. No bright yellow badges.
- No bland colors: always a touch of brand luminosity (gleam, glint, a soft glow).

### Shapes
- No square corners anywhere: images, cards, layers, panels, photo frames all end in rounded corners.
- No colored accent strips on cards, tiles, KPI boxes, callouts or panels: no top bar, no left border, no side stripe. They read as template design. Signal a recommendation with a subtle full-border tint, a soft background or a small pill inside.
- No full-width tinted bands. Tinted sections are rounded panels held off the screen edge (`--bk-space-inset`), radius 28 px.
- No divider lines as decoration (no `<hr>`, no underline rules under headings). Hairlines are allowed only to set blocks apart in the "less containerized" layout (doc 03).

### Photos and logos
- Never overlay text on a photo; never put a logo on any image. Logos live in chrome only (nav, panels, footer).
- Exception: on a website story hero, live HTML overlays that belong to the scene (a notification, a message bubble, a status pill) may sit in empty space of the photo, subtle and never covering a face.
- Hero: text left, image right, equal heights; stacks on phones with the image below.
- About five images per page (one top, three middle, one bottom). Never the same image twice.
- Images fill their frames (`object-fit: cover`, subject kept in frame), no letterboxing, no frames or halos.
- People and place first: candid, human, naturally lit, one or two people in the foreground, the moment the copy describes.
- Logos: dark logos on light backgrounds, light logos on dark backgrounds; no dark chip behind a logo on a white page. Similar sizes, equal visual weight.

### Layout
- Every section fits one laptop viewport (about 1512 by 982) on websites; vertical space is precious.
- No title takes three lines. Widen the title area so it fits in two.
- Prose never sits in a slim column: intro and standalone paragraphs span at least 55 to 60% of the content width on desktop.
- Never a scroll box inside the page and never a horizontal scroll bar. The page is the only scroller.
- Heavy text sections become interactive: a carousel, steps that appear in sequence, tabs, or hover detail. Easy to read, digest and navigate.
- Navigation on anything with more than a couple of sections: a sticky glass bar with section links and an active state.
- Dark mode is always available, including on password screens, and the choice is remembered.

### Motion
- Entrances start only when the content reaches the viewport (the hero is the one exception: it plays on load).
- Gleams on one screen are never synchronized: each has its own lead or lag.
- Interactive controls (toggles, steppers, carousels, selectors) never auto-advance or flicker. They rest on the first option and invite a click with a very subtle gleam or pulse. Carousel controls keep a fixed position as slides change. (Explicit exceptions: the security steps block and the timeline, whose specs define a play-once sequence.)
- Hover is a cue, not a bounce: 2 px lift, soft shadow, faint border shift. Icons grow slightly on hover; they never tilt or rotate.
- Everything collapses cleanly under `prefers-reduced-motion`, and nothing stays hidden.

### Calls to action
- One primary action per view, at most two buttons per block (one primary, one ghost), side by side, left aligned, never stacked on desktop.
- Buttons are compact and subtle, never large and dark. The gleam never goes on a button.
- The direct action has one label everywhere (for example "Book a short call") and one destination.
- A "not sure" answer in any check or quiz leads to specific information or a meeting, never a dead end.

### Orphans and line breaks
- No line of a heading, label, caption, button or paragraph may end with two words or fewer (paragraphs and bullets: four words or fewer in briefs).
- No single element (chip, button, tag) wraps onto a line by itself. Restructure, or turn it into text.
- Brand and product names never split across lines (non-breaking spaces or a `nowrap` span).
- See doc 04 for the mechanism.

### Diagrams and comparisons
- In a segmentation or "two lanes" diagram, the customer's existing systems sit on the left and the brand's lane on the right.
- In a head-to-head comparison, the featured option is the one white, softly glowing panel; alternatives sit in thin-outline panels in readable grays. Where every item is positive (features, benefits, paths), every panel glows equally in its own accent.
- Show the problem as an everyday inconvenience (waiting, retrying), never distress or alarm imagery. Visual weight goes to the solved experience.
