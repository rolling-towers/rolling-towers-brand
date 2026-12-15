# 08 · Heroes

Universal rules: text left, image right; never text or logos on the photo; the hero headline is the largest type on the page; no metrics in hero copy; at most one eyebrow; small, subtle buttons; the photo and the first line tell the same story.

## 1. Split hero (canonical for single scroll briefs, `code/blocks/hero-split/`)

- One screen tall: `min-height: calc(100svh - 104px)`, content centered vertically between the nav and the bottom (`display: grid; align-content: center`), padding-block 96 px 64 px; the next section peeks; a small mono scroll cue at the bottom center.
- Grid `minmax(0, 1.05fr) minmax(0, 1fr)`, gap clamp(32px, 5vw, 80px), vertically centered.
- Left column: h1 (head 700, clamp(28px, 2.55vw, 40px), line-height 1.12, balance, max-width 18em, three comfortable lines at most, a gleam on the key phrase); one or two short paragraphs; a **facts line** (one sentence of proof in small muted text, max 520 px); two pill buttons (primary with arrow chip, ghost) 28 px below.
- Right column: the photo in a rounded frame (16 to 22 px), height `min(58svh, 520px)`, `object-fit: cover`, with a soft brand-tinted shadow (`0 30px 80px` primary at 14%).
- Entrance: headline with image, then paragraph, facts line, buttons (doc 06, 2.3).
- Phones: stacked, image below at 260 px, buttons share one row (nowrap, smaller).

## 2. Marquee hero (default for tabbed briefs)

The two-panel opening that announces the show.

1. Two columns, equal heights: a gradient text panel on the left, the photo on the right.
2. Headline exactly two lines, white, bold, sentence case with a period.
3. Subhead: two short paragraphs a few lines each, never one dense block. Paragraph one opens with the use case the photo shows.
4. Panel background: a subtle dark gradient in the brand's deep family (dark to brand ink), the same radius as the photo.
5. Photo: indoor, human, the moment in use, rounded to match.
6. Staged entrance: the card fades in, then eyebrow (if any), headline, subhead and a prompt line rise in on a stagger.
7. When the hero is also a tab panel, give it a more specific rule (`.tabpanel.hero.active{display:grid}`) so the tab toggle does not collapse the grid.

## 3. Website hero (light)

- The navbar floats inside the hero gradient; no white strip above it.
- A light brand gradient under the nav (primary and glint at low strength over chalk or white), a two-line title (one phrase per line at all widths), pill buttons with the arrow chip, a proof line, a rounded photo on the right.
- Metrics blend into the hero with no cards: centered, icon on top (no tile, no dividers), the number and label in the measure's color.
- Section edges blend into the next (soft fades, never a hard white-to-gradient line).

## 4. Dark cinematic hero (story register, `.bk-hero-dark`)

An inset dark panel (`--bk-dark`), radius 28 px, held off the screen edge like a tint panel, white headline, ghost buttons in white at 8% with a white 30% inner ring. Everything below stays light. The navbar switches to its dark-hero state over it (doc 05, 3.4). Scene overlays (a message bubble, a status pill) may sit in empty space of the photo, subtle, never over a face.

## 5. Hero copy wrapping

The text column is narrow, so: no forced line breaks with stacked block spans; each sentence a normal `<p>` inside a hero-copy wrapper with `text-wrap: pretty` and max-width about 560 px; if a no-wrap phrase threatens to strand, shorten the sentence.
