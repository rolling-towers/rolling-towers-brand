# 06 · Motion: entrances, gleam, glow, hover

Three layers: **entrance** (once, when content arrives), **ambient** (slow loops that make the page feel alive), **interaction** (hover, select, toggle). All of it is disabled under `prefers-reduced-motion` with a safety net so nothing ever stays hidden. The data register keeps only state changes of 200 to 300 ms.

## 1. When things start

- The hero plays on load (it is above the fold). Everything else starts only when it reaches the viewport.
- IntersectionObserver with threshold about 0.15 and `rootMargin: 0px 0px -12% 0px`, so a block animates as it comes into view, not while it is still below the fold.
- Long briefs: a section starts only after the reader has begun scrolling and the section top has reached the upper 62% of the window. Sections play in page order; a section never starts before the previous one has landed. If the reader scrolls past, the section still playing lands all at once so nothing below stays blank.
- Behind a password gate, the wrapper must re-run the page scripts after unlock.
- Safety net: about 2.5 s after load, anything above the fold that has not revealed is forced visible; without IntersectionObserver everything is visible.

## 2. Entrance effects

### 2.1 Rise (`.bk-rise`, code/system/css/effects/rise.css + system/js/brand.js)
From `opacity 0, translateY(34px), blur(6px)` to rest over 1000 ms with ease-out `cubic-bezier(.2,.7,.2,1)`. In the ambient brief layout the values are softer: 1100 ms, 14 px, 6 px blur, glide easing `cubic-bezier(.3,.7,.2,1)`. Delay per element via `--bk-rise-delay`.

### 2.2 Words (`.bk-words`)
Headlines enter word by word: each word from `translateY(0.55em), blur(4px), opacity 0`, 900 ms (950 ambient), 55 ms apart. The script wraps each word and keeps brand names and compound words unbroken.

### 2.3 Hero sequence
Slow and deliberate: headline and hero image together first, then the subheadline, then the facts line, then the buttons. About 0.85 s per element, 0.35 to 0.45 s apart. Hero image rises with its own soft brand-tinted shadow (`0 30px 80px` primary at 14%).

### 2.4 Guided reveal (`[data-rv]`, code/briefs/single-scroll/page.js `bReveal`)
Elements appear one after another in reading order as they come into view, each holding the next one back for a time scaled to what it says:

- start state: opacity 0, translateY 18 px, blur 6 px; transition duration `--rv-d`, glide easing;
- duration = `min(1050, 640 + 5 × words)` ms; hold before the next = `min(950, 160 + 13 × words + 70 × list items)` ms;
- `data-rv="line"` draws a hairline instead (scaleY from the top, scaleX on phones), 1100 ms, hold 260 ms;
- scroll speed shortens holds so nobody waits: pace factor 1, 0.7, 0.4 or 0.18 as the smoothed scroll velocity passes 0.5, 1.1 and 2.2 px per ms; elements already scrolled past appear at once;
- one queue per `[data-rv-group]`.

### 2.5 Scroll-driven entrance (`[data-sde-scene]`, page.js `bSDE`)
The section holds in the same viewport and the scroll action makes its items appear (content does not simply appear as the page scrolls past). Progress follows the scroll position forward and back.

- Each item has a window `data-sde="start end"` (0 to 1 of the scene's progress) and eases in across it with smoothstep: `opacity: e`, `translateY((1 - e) × 26px)`, `blur((1 - e) × 6px)`. Lines grow with scaleY (scaleX on phones).
- `data-sde-pin`: the scene is `position: sticky` while its items enter, when it fits on screen.
- Reading pace (`data-sde-read` with `data-sde-beat` groups): each beat gets scroll room of `220 + 22 × words` px, about the time an average reader (240 words a minute) needs, so nothing new arrives before the last line is read. In a diagram beat, the step text and the first piece of the drawing start together; the rest of the drawing follows within the first half of the beat; the remainder is reading time.
- A pinned scene asks for at most three screens of scrolling; no long empty scroll after a pinned block; one scroll engine per scene; each step lights up together with the part of the diagram it describes.

### 2.6 Tab cascade (tabbed briefs)
Switching a tab never flashes the whole panel in. Each top-level block of the panel (heading, paragraph, stat row, grid, media row, diagram, footnote) is a cascade item: incremental `transition-delay` 85 ms apart, capped near 900 ms; each item rises 20 px with a short blur-off over 0.58 s `cubic-bezier(.22,.61,.36,1)`. The cascade re-runs every time a tab is entered, including returning to a tab already seen.

### 2.7 Staggered grids
When a grid sits inside a revealing block, its children fade and rise in with a small stagger (50 ms to 260 ms apart, capped around four items). Cards reveal as one unit; their inner text does not animate separately.

### 2.8 Signal scan heading entrance (optional, animated briefs)
A soft wide band of light (about 120 px, primary at 13% fading to glint at 28%, slightly blurred) travels left to right across each line of a section heading; each letter sharpens from blur(8px) and fades in just behind it. About 1 px per ms (0.38 to 0.95 s per line), 55 ms pause at each word boundary, lines one at a time, the band fading out at the end of a line and in at the start of the next. Descenders are never cropped (bottom padding with an equal negative margin). Once complete, the gleam takes over.

## 3. Hover and interaction

| Element | Hover | Timing |
|---|---|---|
| Card, tile, KPI, FAQ row | lift 2 px, `--bk-shadow-lift`, border to `--bk-border-strong` | 250 ms |
| Step and list rows | shift 2 px sideways instead of up (reads as "next") | 250 ms |
| Photo inside a card | scale 1.03 to 1.04 inside its rounded frame | 350 ms ease-out |
| Button | lift 2 px (system button) or press `scale(.97)` on active (pill) | 200 ms |
| Arrow chip inside a pill button | slides 3 px right | 300 ms ease-out |
| Ghost button | border to primary at 45%; its arrow slides 3 px | 300 ms |
| Icon | grows slightly (scale 1.05 to 1.08); never tilts or rotates | 250 ms |
| FAQ row | border to strong (or accent) ; the "+" rotates 45 degrees when open | 250 ms |
| Nav link | gliding glass pill slides behind it | 350 ms |
| Map dot, timeline dot | scale 1.08 with a 6 px accent halo at 12% | 300 ms |
| Diagram step | selects the step (and stops any timer) | instant |
| Logo strip | pauses the marquee | instant |
| Glass chip | lift 1 px | 200 ms |

Professional and subtle: a cue, never a bounce or a large jump.

"Beckon" arrow: only on Continue or Next buttons (tabbed briefs), never on the primary call to action: an `::after` arrow that drifts 4 px right and back every 2.6 s; the label itself stays still.

## 4. Gleam (the light sweep on a power word)

`.bk-gleam` on a word or short phrase inside a heading (also hero headline and stat numbers):

```css
.bk-gleam{
  --gb: var(--bk-primary); --gh1: var(--bk-glint); --gh2: var(--bk-gleam-highlight);
  background: linear-gradient(100deg, var(--gb) 0%, var(--gb) 40%, var(--gh1) 46%, var(--gh2) 50%, var(--gh1) 54%, var(--gb) 60%, var(--gb) 100%);
  background-size: 280% 100%;
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
  padding-bottom: .2em; margin-bottom: -.2em;          /* descenders never cropped */
  animation: bGleam var(--g-cycle, 9s) ease-in-out infinite; animation-delay: var(--g-delay, 0s); animation-fill-mode: both;
}
@keyframes bGleam{0%{background-position:100% 0}38%,100%{background-position:0 0}}
```

- One sweep, then rest: the sweep takes 38% of the cycle (8 to 9 s), the rest of the cycle the word sits still. The rest color is the same at both ends so the loop never jumps.
- Never in sync: in each block, the next gleam starts after the previous one ends (`page.js bGleams`: delay = 1.2 s + i × (sweep + 0.25 s)); different blocks in one view get different leads.
- Dark mode: base = glint mixed 88% with white, bands toward white, plus `drop-shadow(0 0 18px)` glint at 30%.
- Presentations: the gleam runs once when a slide opens, then stays still.
- Formal pages and the data register: no gleam (solid primary).
- The system version (`code/system/css/effects/gleam.css`) uses a 7 s continuous loop ending in brand ink; the brief version above supersedes it for briefs.

## 5. Glows and ambient loops

| Name | Where | Spec |
|---|---|---|
| Section glow drift | ambient sections with `data-glow` | radial glow drifting 24 px by 18 px and scale 1.06, 14 s alternate |
| Live dot | "live today" markers, chips | accent dot 8 px with a 4 px ring at 20% that expands to 8 px and fades, 2 s |
| Breathing highlight | the one highlight box or the contact card | accent ring and halo breathe between 14% and 32% opacity, 22 to 38 px blur, 4 s |
| Panel glow | one featured panel | `0 0 0 1px` accent at 35% plus `0 10px 36px` accent at 16% (static) |
| Scroll cue | hero bottom | chevron bobs 5 px and 0.6 to 1 opacity, 2.2 s |
| Marquee | logo strips | track translates -50% linearly, 34 s (venue strip about 84 s, right to left); pauses on hover and focus; edges fade with a mask (transparent to solid in 8%) |
| Timeline live bar | Gantt | the live bar runs off the page edge with a slow, quiet shimmer |
| Carousel drift | carousels with more cards than fit | drift slowly so visitors see there is more; small arrows (34 px) in fixed positions |

Restraint: at most one breathing highlight, one pulse dot cluster, one float per view. Icons get no glow, halo or pulse; panels may glow.

## 6. Counters and sequences

- Count up (`[data-bk-count]`): numbers count from 0 when in view (about 1.2 to 1.6 s, ease-out), width reserved in `ch` so nothing shifts.
- Map: the heading is read first, then the dots light up over about 3.5 s, then counters run.
- Timeline: bars grow in sequence while a day counter runs to go-live (about 3.4 s) with a glowing "now" line (doc 11).
- Security steps: step 1 when 45% in view, then the next step every 2 s, holding on the last; hover or click takes over (doc 11).

## 7. Reduced motion

```css
@media (prefers-reduced-motion: reduce){
  .bk *, .bk *::before, .bk *::after{animation:none!important; transition:none!important; scroll-behavior:auto!important}
}
```
plus each effect's own fallback: rise and words shown at rest, gleam as solid primary, guided reveal and scroll-driven scenes fully visible, counters at their final values, sequences on their final step, print styles force everything visible.

## 8. Timing summary

| Thing | Duration | Easing |
|---|---|---|
| Hover | 200 to 350 ms | ease or ease-out |
| Rise entrance | 1000 ms (ambient 1100) | `cubic-bezier(.2,.7,.2,1)` / glide `cubic-bezier(.3,.7,.2,1)` |
| Words | 900 ms, 55 ms per word | ease-out |
| Guided reveal | 640 to 1050 ms, holds 160 to 950 ms | glide |
| Tab cascade | 580 ms, 85 ms apart, cap 900 ms | `cubic-bezier(.22,.61,.36,1)` |
| Glass glides (nav pill, selector, step pane) | 350 to 550 ms | ease-out / `cubic-bezier(.2,.8,.2,1)` |
| Nav shrink on scroll | 350 to 450 ms | ease-out |
| Gleam | 8 to 9 s cycle, 38% sweep | ease-in-out |
| Section glow drift | 14 s alternate | ease-in-out |
| Live dot | 2 s | ease-in-out |
| Highlight breath | 4 s | ease-in-out |
| Marquee | 34 to 84 s per loop | linear |
| Data register state change | 200 to 300 ms | ease-out |
