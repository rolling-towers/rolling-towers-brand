> Kept for its complete component CSS. Superseded where docs/ say otherwise (chalk page, no icon glow, pill buttons with arrow chip, gleam timing, ambient layout). Its hex values are the old reference palette: replace them with the swap tokens.

# Brief Design System (a partner pattern)

A portable, fully specified UX/UI design system extracted from the a partner x {{BRAND}} partnership brief (`briefs.brandsolutions.com/compunetwork`, November 2026).

**How to use this file:** everything here is reproducible with any brand. Colors and fonts live in one swap layer (Section 2). Every other value (sizes, weights, radii, spacing, shadows, timings, easings, layouts, interactions) is fixed and should be copied exactly. Components never reference a hex code or a font family directly; they reference tokens.

---

## Table of contents

1. Design philosophy
2. The swap layer: color and font tokens
3. Typography scale (family-independent)
4. Spacing, layout and grid
5. Radii, borders and shadows
6. Surfaces: page, bands and cards
7. Motion system (entrance, ambient, hover)
8. Components (with full CSS)
9. Diagrams (segmentation diagram, roadmap timeline)
10. Iconography
11. Dark mode
12. Responsive behavior
13. Accessibility and motion safety
14. Content and UX patterns
15. Page skeleton (HTML)
16. Full JavaScript
17. Instructions for an AI design assistant (ChatGPT prompt block)

---

## 1. Design philosophy

The page reads like a calm, premium, single-scroll story. Five principles drive every decision:

1. **Unhurried.** Nothing snaps. Entrances take 1.4 s and blur in from soft focus, one element at a time, in reading order. Hovers take 0.35 to 0.4 s. Ambient loops run 2.2 to 6 s. The feel is "a document that breathes," not "an app that bounces."
2. **Story order.** Elements reveal in the order a person reads them (eyebrow, title, paragraph, then cards left to right). Motion is narration.
3. **Soft structure, no hard lines.** Sections are separated by rounded tinted "bands" with a faint corner glow, never by divider rules. Cards use 1 px hairline borders and very soft shadows. No colored accent bars, side stripes or top strips on cards.
4. **Light glows, not loud color.** Color appears as glowing icon tiles, gradient numerals, tinted pills and one highlight box. Large surfaces stay white (or near-black in dark mode).
5. **Two-voice typography.** A geometric, heavy display face for headings, labels, pills and buttons; a rounded, friendly humanist face for body text.

Hard rules carried from the source:

* Titles are never pure black; use the `--title` token (a dark slate, never darker than about #2B3245 on white).
* Never overlay text or logos on photos. Photos sit in their own rounded frames.
* No colored accent strips on cards, tiles or callouts.
* No orphan words on last lines of headings and paragraphs (use `text-wrap: balance/pretty` plus a non-breaking space between the last two words).
* The "featured" side of any comparison diagram sits on the right.

---

## 2. The swap layer: color and font tokens

Replace only the values in this block. Names are semantic roles, not colors. The right column describes what each role should be so you can map a new palette correctly.

```css
:root{
  /* ---------- FONTS (swap) ---------- */
  --head: 'YOUR_DISPLAY_FONT', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font: 'YOUR_BODY_FONT',    -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  /* ---------- BRAND COLORS (swap) ---------- */
  --primary:       #244899;  /* main brand color: links, active tab, buttons, numerals start */
  --primary-deep:  #2C2C6E;  /* darker partner of primary: gate gradient, button hover */
  --primary-soft:  #EEF2FA;  /* very light tint of primary: time pills, "together" box */
  --primary-glint: #5FB8F0;  /* lighter, brighter version of primary: gleam highlight */
  --accent:        #1FA58E;  /* secondary brand color: checkmarks, featured borders, flow dots */
  --accent-deep:   #0E7C68;  /* darker accent: eyebrows, step numbers, badges, role labels */
  --accent-soft:   #E8F6F2;  /* very light tint of accent: featured card backgrounds */
  --accent-glow:   51,195,167; /* accent as an R,G,B triplet (no rgb()) for glows */

  /* ---------- ICON GLOW HUES (swap, 4 triplets) ---------- */
  /* Used in rotation on card icons: card 1, 2, 3, 4. Pick 4 harmonious mid-saturation hues. */
  --g1: 30,143,216;   /* blue   */
  --g2: 16,163,127;   /* green  */
  --g3: 124,92,255;   /* violet */
  --g4: 232,140,30;   /* amber  */

  /* ---------- WARNING / BARRIER HUE (swap) ---------- */
  --wall:       #E07A3A;  /* stripe color for "separation wall" in diagrams */
  --wall-light: #F3B37F;  /* alternate stripe */
  --wall-text:  #B4561F;  /* label on the wall */

  /* ---------- NEUTRALS (swap if your brand has its own grays) ---------- */
  --title: #3B4357;   /* headings: dark slate, never black */
  --body:  #4A5268;   /* paragraph text */
  --muted: #7A8299;   /* secondary text, inactive tabs, footnotes */
  --line:  #E6EAF2;   /* hairline borders */
  --soft:  #F7F9FC;   /* pill and chip fill, tab hover */
  --white: #FFFFFF;

  /* ---------- SURFACES (derive from the above) ---------- */
  --bg:   #FFFFFF;                       /* page */
  --card: #FFFFFF;                       /* cards */
  --bar:  rgba(255,255,255,.94);         /* sticky top bar, translucent */
  --band1:#F3F6FC;                       /* band gradient top (primary at ~4% on white) */
  --band2:#F8FAFE;                       /* band gradient bottom (primary at ~2%) */
  --bandline: rgba(36,72,153,.07);       /* band inner outline: primary at 7% */
  --bandglow: rgba(51,195,167,.10);      /* band corner glow: accent at 10% */

  /* ---------- SHADOWS (tint with your primary/ink) ---------- */
  --shadow:      0 18px 44px rgba(20,32,64,.10);   /* lifted: hover state, hero photo, diagrams */
  --shadow-soft: 0 4px 16px rgba(36,72,153,.07);   /* resting: cards */

  /* ---------- LAYOUT (do not swap) ---------- */
  --wrap: 1160px;
}
```

**Mapping guide for a new palette**

| Role | Pick from your palette |
|---|---|
| `--primary` | Your strongest brand color with at least 4.5:1 contrast on white |
| `--primary-deep` | Same hue, 15 to 25% darker |
| `--primary-soft` | Same hue at 6 to 8% over white |
| `--primary-glint` | Same hue family, lighter and more saturated (used only as a moving shine) |
| `--accent` | A second brand color that pairs with primary; it signals "featured" and "yes" |
| `--accent-deep` | Accent darkened until it passes 4.5:1 on white (used for small uppercase text) |
| `--accent-soft` | Accent at 6 to 8% over white |
| `--g1..--g4` | Four distinct hues at similar lightness; `--g1` can equal primary, `--g2` can equal accent |
| Neutrals | Cool or warm grays matched to the temperature of your primary |

**Any rgba() in this document** that uses `36,72,153` is primary, `51,195,167` or `31,165,142` is accent, `30,143,216` is `--g1`, and `20,32,64` is the shadow ink. Replace those triplets with yours.

---

## 3. Typography scale (family-independent)

Base: `body{font-size:17px; line-height:1.65; -webkit-font-smoothing:antialiased}`.
All headings: `font-family:var(--head); color:var(--title); margin:0; line-height:1.2; text-wrap:balance`.
All paragraphs: `margin:0 0 14px; text-wrap:pretty`.

| Element | Font | Size | Weight | Extras |
|---|---|---|---|---|
| Hero H1 | head | `clamp(34px, 4.6vw, 54px)` | 800 | `letter-spacing:-.01em`, mb 20px |
| Hero accent word | head | inherits | inherits | `color:var(--primary)` |
| Section H2 | head | `clamp(28px, 3.4vw, 40px)` | 800 | mb 16px |
| Lede (hero paragraph) | body | 19px | 400 | mb 28px |
| Section intro paragraph | body | 18.5px | 400 | |
| Eyebrow | head | 12.5px | 700 | `letter-spacing:.14em; text-transform:uppercase; color:var(--accent-deep)`, mb 14px |
| Stat-group label | head | `clamp(22px, 2.4vw, 28px)` | 800 | `color:var(--title)`, margin `64px 0 20px` |
| Card title (pillar) | head | 19px | 700 | mb 8px |
| Card title (step, phase, resource) | head | 17 to 17.5px | 700 | |
| Partner card title | head | 21px | 800 | |
| Contact name | head | 24px | 800 | |
| Card body | body | 15 to 15.5px | 400 | |
| Big stat numeral | head | 34px (proof: `clamp(44px,4.6vw,56px)`) | 800 | gradient text, line-height 1.1 |
| Step/phase number ("01", "1.2") | head | 12.5 to 13px | 800 | `letter-spacing:.1em to .14em` |
| Pills, chips, tabs | head | 13 to 13.5px | 600 | |
| Buttons | head | 15px | 700 | |
| "More →" link | head | 14px | 600 | `color:var(--primary)` |
| Footnotes | body | 13px | 400 | `color:var(--muted); line-height:1.6` |
| Footer | body | 13.5px | 400 | muted, centered |

Font loading pattern (Google Fonts example; swap families, keep weights):
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DISPLAY:wght@500;600;700;800&family=BODY:wght@400;500;600;700&display=swap" rel="stylesheet">
```
Display face needs 600, 700, 800. Body face needs 400 and 600 (700 for `<b>`).
Original pairing for reference only: var(--bk-font-head) (display) + var(--bk-font-text) (body). Pick a new pair with the same contrast: geometric and heavy for display, rounded and soft for body.

---

## 4. Spacing, layout and grid

```css
*{box-sizing:border-box}
html{scroll-behavior:smooth; scroll-padding-top:84px}   /* clears the sticky bar on anchor jumps */
body{margin:0; background:var(--bg); color:var(--body); font-family:var(--font)}
img{max-width:100%; display:block}
.wrap{max-width:var(--wrap); margin:0 auto; padding:0 24px}
section{padding:88px 0}
.hero{padding:64px 0 72px}
.sec-head{max-width:780px; margin-bottom:40px}   /* hero sec-head widens to 900px */
.nowrap{white-space:nowrap}
```

**Vertical rhythm**
* Section padding: 88px (64px on phones).
* Section head to content: 40px.
* Grid to grid inside a section: 48 to 64px (pillars 64px, steps 56px, roadmap 48px).
* Card grid gaps: 18 to 22px.
* Two-column splits: gap 52px (hero, split), 48px (security), 56px (photo split).

**Grids used**

| Name | Desktop | ≤980px | ≤560px |
|---|---|---|---|
| Hero | `1.02fr 1fr`, gap 52 | 1 col, gap 32 | 1 col |
| Pillars | 4 cols, gap 20 | 2 cols | 1 col |
| Steps / flow | 4 cols, gap 18 | 2 cols | 1 col |
| Stats | 3 cols, gap 18 | 2 cols | 1 col |
| Duo (two partners) | 2 cols, gap 22 | 2 cols | 1 col |
| Resources | 3 cols, gap 18 | 2 cols | 1 col |
| Roadmap phases | 4 cols (`.road.four`) | 2 cols | 1 col |
| Text + photo | `1fr 360px`, gap 56 | 1 col, photo first, 16:10 | 1 col |
| Text + diagram | `.8fr 1.3fr`, gap 48 | 1 col, gap 32 | 1 col |

---

## 5. Radii, borders and shadows

| Element | Radius |
|---|---|
| Bands (section backgrounds) | 36px (24px on phones) |
| Large diagrams, contact card, roadmap panel | 22px |
| Hero photo | 20px |
| Partner cards | 20px |
| Standard cards (pillar, stat, step, phase, resource, person) | 18px |
| Lane boxes inside diagrams | 16px |
| Diagram header box | 14px |
| Icon tiles | 12px |
| Small list rows inside diagrams | 10px |
| Inline code-like tag (password tag) | 8px |
| Pills, chips, tabs, buttons, toggles | 999px (full pill) |
| Avatar | 50% |
| Photo in split | 24px |

Borders: always `1px solid var(--line)`. Featured elements use `1.5px solid var(--accent)`. Partner tints use `1px solid` of the hue at 28%. Dashed only on the "together" box: `1px dashed` primary at 35%.

Shadows: resting cards use `--shadow-soft`; hover, photos and diagram panels use `--shadow`. No other shadow values except the glows in Section 7.

---

## 6. Surfaces: page, bands and cards

The page alternates **plain sections** (white) and **band sections** (rounded, tinted panels inset 14px from the viewport edge). Never use horizontal dividers.

```css
section{border-bottom:0}
section.band{
  position:relative;
  background:linear-gradient(180deg,var(--band1),var(--band2));
  border-radius:36px; margin:0 14px;
  box-shadow:inset 0 0 0 1px var(--bandline);
}
section.band::before{          /* soft accent glow in the top-right corner */
  content:""; position:absolute; inset:0; border-radius:36px; pointer-events:none;
  background:radial-gradient(900px 300px at 85% 0%, var(--bandglow), transparent 70%);
}
section.band > .wrap{position:relative}
section.band .stat, section.band .step, section.band .party:not(.lf),
section.band .re, section.band .segd, section.band .rm{background:var(--card)}
@media (max-width:560px){section.band{margin:0 6px;border-radius:24px}section.band::before{border-radius:24px}}
```

Pattern used in the source, top to bottom: hero (plain), band, plain, band, plain, band, plain, band, plain (contact). Strict alternation.

**Base card recipe** (every card type starts here):
```css
.card{background:var(--card); border:1px solid var(--line); border-radius:18px;
      padding:24px 22px; box-shadow:var(--shadow-soft);
      display:flex; flex-direction:column}
.card .more, .card .time{margin-top:auto}   /* pins the footer link or pill to the bottom so rows align */
```

---

## 7. Motion system

Three layers of motion: **entrance** (one time, on scroll), **ambient** (slow loops that make the page feel alive), **interaction** (hover and toggles). All of it is disabled under `prefers-reduced-motion`.

### 7.1 Entrance: story-style blur-in

Every eligible element starts invisible, blurred 12px and 10px low, then resolves into focus.

```css
.bi{
  opacity:0; filter:blur(12px); transform:translateY(10px);
  transition:
    opacity   1.4s cubic-bezier(.25,.6,.3,1),
    filter    1.4s cubic-bezier(.25,.6,.3,1),
    transform 1.4s cubic-bezier(.25,.6,.3,1);
  will-change:opacity,filter,transform;
}
.bi.in{opacity:1; filter:blur(0); transform:none}
```

Exact parameters:

| Parameter | Value |
|---|---|
| Start state | opacity 0, blur 12px, translateY 10px |
| Duration | 1400ms for all three properties |
| Easing | `cubic-bezier(.25,.6,.3,1)` (soft ease-out, no overshoot) |
| First element delay in a block | 150ms |
| Stagger between elements in a block | 180ms |
| Trigger | IntersectionObserver, `threshold:0.12`, `rootMargin:'0px 0px -8% 0px'` |
| Plays | Once per element (observer unobserves after firing) |
| Safety net | At 2.5s after load, anything already above the fold that has not revealed is forced visible |
| Handoff | At `delay + 1500ms` the element gets `.done`, which swaps its transition to the fast hover transition so hovers feel instant afterwards |

**What gets the effect (reveal units).** Inside `<main>` and direct children of `<footer>`:
`.eyebrow, h1, h2, h3, .lede, .sec-head p, .list li, .carriers, .chip, .stat-label, .fine, .road-note` plus whole cards:
`.pillar, .stat, .step, .phase, .party, .re, .contact-card, .segd, .together, .rm, .badge, .lf-photo`.

Rule: **a card reveals as one unit.** Text inside a card does not animate separately (the script skips any element whose ancestor is a card).

**How sequencing works (blocks).** The observer watches "blocks," not individual elements:
`.lf-split, .sec-head, .chips-row, .pillars, .stats, .carriers, .steps, .sec-grid, .duo, .together, .stat-label, .rm, .ph1, .road-note, .res, .contact-card, .fine, footer`.
When a block enters view, all `.bi` elements inside it get delays of `150 + index × 180` ms in DOM order. Result: section head lines appear eyebrow, title, paragraph; then a card row cascades left to right; list items drip in top to bottom.

Example timing for a section head with a 4-card grid below:
```
eyebrow   150ms
h2        330ms
p         510ms
(grid block triggers when it scrolls in)
card 1    150ms
card 2    330ms
card 3    510ms
card 4    690ms
```

### 7.2 Ambient loops

| Name | Applies to | Keyframes | Duration / easing |
|---|---|---|---|
| `icGlow` | Icon tiles on pillars and steps | box-shadow ring and halo breathe between 16% and 28 to 30% hue opacity | 5s ease-in-out infinite |
| `hlglow` | The one highlight box | accent halo breathes 22px→38px blur, 14%→32% | 4s ease-in-out infinite |
| `lffloat` | Floating 3D logo (optional) | translateY 0 → -10px → 0 | 6s ease-in-out infinite |
| `segflow` | Data packets in the featured lane of the diagram | 3 small bars slide top→bottom, fade in at 15%, out at 85% | 3.2s linear infinite, staggered 0 / 1.05 / 2.1s |
| `rmpulse` | "You are here" dot on the roadmap | ring scales .85→1.35 while fading .9→0 | 2.2s ease-out infinite |
| `rmfill` | Roadmap progress line | scaleX 0→1 from the left | 2.4s `cubic-bezier(.25,.6,.3,1)`, once, paused until the panel has revealed |
| `gleam` (optional) | A single headline word | a bright band sweeps across gradient text | 4.5s ease-in-out infinite |

```css
@keyframes icGlow{
  0%,100%{box-shadow:0 0 0 1px rgba(var(--g),.16),0 0 12px rgba(var(--g),.16)}
  50%    {box-shadow:0 0 0 1px rgba(var(--g),.28),0 0 22px rgba(var(--g),.30)}
}
@keyframes hlglow{
  0%,100%{box-shadow:0 0 0 1px rgba(var(--accent-glow),.15),0 0 22px rgba(var(--accent-glow),.14)}
  50%    {box-shadow:0 0 0 1px rgba(var(--accent-glow),.35),0 0 38px rgba(var(--accent-glow),.32)}
}
@keyframes lffloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes segflow{0%{top:0;opacity:0}15%{opacity:.8}85%{opacity:.8}100%{top:100%;opacity:0}}
@keyframes rmpulse{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.35);opacity:0}}
@keyframes rmfill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes rmfillv{from{transform:scaleY(0)}to{transform:scaleY(1)}}   /* mobile vertical version */
@keyframes gleam{0%{background-position:100% 0}60%,100%{background-position:0 0}}

.gleam{
  background:linear-gradient(100deg,var(--primary) 0%,var(--primary) 35%,var(--primary-glint) 50%,var(--primary) 65%,var(--primary) 100%);
  background-size:250% 100%;
  -webkit-background-clip:text; background-clip:text;
  -webkit-text-fill-color:transparent; color:transparent;
  animation:gleam 4.5s ease-in-out infinite;
}
```

Restraint rule: ambient loops are low amplitude and slow. Never more than one breathing highlight box per page, one pulse dot, one float.

### 7.3 Interaction (hover and state)

Unified hover for every card type, applied after the entrance has finished:

```css
.pillar,.stat,.step,.party,.phase,.re,.segd,.together,.contact-card,.rm,.ph1{
  transition:transform .35s ease, box-shadow .35s ease, border-color .35s ease;
}
.bi.done{transition:transform .35s ease, box-shadow .35s ease, border-color .35s ease !important; transition-delay:0s !important}
.pillar:hover,.stat:hover,.step:hover,.party:hover,.phase:hover,.re:hover,.segd:hover,.contact-card:hover{
  transform:translateY(-4px) !important;
  box-shadow:var(--shadow);
  border-color:rgba(var(--accent-glow),.45);
}
.together.hl:hover{transform:translateY(-3px) !important; box-shadow:0 0 0 2px rgba(var(--accent-glow),.55),0 0 48px rgba(var(--accent-glow),.45)}
```

| Element | Hover | Timing |
|---|---|---|
| Any card | lift 4px, deep shadow, border turns accent at 45% | .35s ease |
| Button | lift 2px, soft shadow | .4s |
| Tab link | text to `--title`, background `--soft` | .4s (background, color) |
| Contact link pill | lift 2px, border to accent | .3s |
| Roadmap dot | scale 1.08, 6px accent halo ring at 12% | .3s |
| Highlight box | lift 3px, stronger 2px ring and 48px halo | .35s |

Clicks: anchor links scroll smoothly (`scroll-behavior:smooth`) and land 84px below the top so the sticky bar never covers a heading.

---

## 8. Components

### 8.1 Sticky top bar (frosted)

Layout: logos left, section tabs fill the middle and right-align, then theme toggle, then language toggle. 66px tall.

```css
.topbar{position:sticky; top:0; z-index:50; background:var(--bar);
  backdrop-filter:saturate(1.4) blur(10px); -webkit-backdrop-filter:saturate(1.4) blur(10px);
  border-bottom:1px solid var(--line)}
.topbar .wrap{display:flex; align-items:center; gap:22px; height:66px}
.brand{display:flex; align-items:center; gap:12px; flex-shrink:0; text-decoration:none}
.brand img{height:24px; width:auto}            /* partner mark 26x28 */
.brand .b-name{font-family:var(--head); font-weight:700; font-size:15px; color:var(--title); white-space:nowrap}
.brand .b-x{color:var(--muted); font-family:var(--head); font-size:14px}   /* the "×" between co-brands */
```

Co-brand lockup: `[partner mark] Partner name × [your logo]`. Hide the partner name under 1440px, hide the "×" and your logo under 560px.

### 8.2 Section tabs with scroll-spy

```css
.tabs{display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; flex:1 1 0; width:0; min-width:0}
.tabs::-webkit-scrollbar{display:none}
.tabs a:first-child{margin-left:auto}           /* right-align when there is room */
.tabs a{font-family:var(--head); font-weight:600; font-size:13px; color:var(--muted);
  text-decoration:none; padding:8px 9px; border-radius:999px; white-space:nowrap;
  transition:background .4s, color .4s}
.tabs a:hover{color:var(--title); background:var(--soft)}
.tabs a.active{color:#fff; background:var(--primary)}
```
Behavior: the tab for the section crossing the middle band of the viewport (`rootMargin:'-40% 0px -55% 0px'`) becomes active. If the tab strip overflows, it auto-scrolls horizontally to center the active tab. Keep labels to 1 to 2 words; 7 to 9 tabs max.

### 8.3 Theme toggle and language toggle

```css
.theme{flex-shrink:0; width:36px; height:36px; border-radius:999px; border:1px solid var(--line);
  background:var(--soft); display:grid; place-items:center; cursor:pointer; color:var(--title)}
.theme svg{width:17px; height:17px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round}
/* show moon in light mode, sun in dark mode */

.lang{display:flex; flex-shrink:0; border:1px solid var(--line); border-radius:999px; padding:3px; background:var(--soft)}
.lang button{border:0; background:transparent; font-family:var(--head); font-weight:700; font-size:12.5px;
  color:var(--muted); padding:6px 11px; border-radius:999px; cursor:pointer; letter-spacing:.04em}
.lang button.on{background:var(--card); color:var(--primary); box-shadow:0 1px 4px rgba(20,32,64,.12)}
```
The language toggle is a segmented pill: the active segment looks like a raised white chip inside a grey track. Bilingual content is authored twice with `.es` / `.en` classes; `html.lang-en` hides `.es` and vice versa. Choice persists in `localStorage` and can be forced with `?lang=en`. (Drop this component if your project is single language.)

### 8.4 Hero

Section head (max 900px) with eyebrow, H1 (optionally one word in `.accent` primary color), one or two lede paragraphs (19px), the second starting with a bold lead-in ("**The plan is simple:**").

Below it, a **chips row**: 3 proof chips spread evenly across the width.
```css
.chips-row{display:flex; justify-content:space-evenly; align-items:center; gap:14px; margin-top:40px}
.chip{display:inline-flex; align-items:center; gap:8px; font-family:var(--head); font-weight:600; font-size:13.5px;
  color:var(--title); background:var(--soft); border:1px solid var(--line); border-radius:999px; padding:8px 16px; white-space:nowrap}
.chip svg{width:16px; height:16px; stroke:var(--accent)}      /* checkmark icon */
@media (max-width:860px){.chips-row{flex-direction:column; align-items:flex-start}}
```

Then a row of 4 **pillar cards** (64px below), each linking to a deeper section.

### 8.5 Pillar card with glowing icon tile

```css
.pillars{display:grid; grid-template-columns:repeat(4,1fr); gap:20px; margin-top:64px}
.pillar{display:flex; flex-direction:column; text-decoration:none; color:inherit; background:var(--card);
  border:1px solid var(--line); border-radius:18px; padding:26px 24px; box-shadow:var(--shadow-soft); --g:var(--g1)}
.pillar:nth-child(2){--g:var(--g2)} .pillar:nth-child(3){--g:var(--g3)} .pillar:nth-child(4){--g:var(--g4)}
.pillar h3{font-size:19px; font-weight:700; margin-bottom:8px}
.pillar p{font-size:15.5px; margin-bottom:18px}
.pillar .more{margin-top:auto}
.more{font-family:var(--head); font-weight:600; font-size:14px; color:var(--primary)}  /* text ends with " →" */

/* the icon tile */
.ic{width:46px; height:46px; border-radius:12px; display:grid; place-items:center; margin-bottom:18px;
  background:linear-gradient(145deg,var(--card),rgba(var(--g),.10));
  box-shadow:0 0 0 1px rgba(var(--g),.18),0 0 16px rgba(var(--g),.22);
  animation:icGlow 5s ease-in-out infinite}
.ic svg{width:22px; height:22px; fill:none; stroke:rgb(var(--g)); stroke-width:2; stroke-linecap:round; stroke-linejoin:round;
  filter:drop-shadow(0 0 3px rgba(var(--g),.55))}
```
Signature detail: each card in a row gets the next hue (`--g1..--g4`), so a 4-card row reads blue, green, violet, amber. The icon line itself has a soft neon drop-shadow and the tile breathes. Because all four tiles share the same 5s loop and start together, they pulse in unison, which feels calm, not busy.

Note: in the source, `--g` holds a raw triplet (`30,143,216`). If your build tool cannot nest a custom property inside `rgba()` this way, write the triplets directly on each `nth-child`.

### 8.6 Static icon tile (resource and revenue cards)

A quieter tile without the breathing loop:
```css
.ri{width:44px; height:44px; border-radius:12px; display:grid; place-items:center; margin-bottom:16px;
  background:linear-gradient(145deg,var(--primary-soft),var(--accent-soft)); box-shadow:0 0 0 1px var(--line)}
.ri svg{width:22px; height:22px; fill:none; stroke:var(--primary); stroke-width:2; stroke-linecap:round; stroke-linejoin:round}
/* rotate stroke color per card: primary, accent-deep, g3, g4, g1, accent-deep */
```

### 8.7 Stat cards (gradient numerals)

```css
.stats{display:grid; grid-template-columns:repeat(3,1fr); gap:18px}
.stat{border:1px solid var(--line); border-radius:18px; padding:26px 24px; background:var(--card); box-shadow:var(--shadow-soft)}
.stat .v{font-family:var(--head); font-weight:800; font-size:34px; line-height:1.1;
  background:linear-gradient(100deg,var(--primary) 0%,var(--accent) 100%);
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent}
.stat .t{font-family:var(--head); font-weight:700; font-size:15px; color:var(--title); margin-top:8px}   /* optional name, e.g. venue */
.stat .l{font-size:15px; margin-top:4px}                                                                     /* description + <sup>n</sup> */
.stat-label{font-family:var(--head); font-weight:800; font-size:clamp(22px,2.4vw,28px); color:var(--title); margin:64px 0 20px}
```
Variants: proof stats use numerals at `clamp(44px,4.6vw,56px)`, padding 32px 28px. Word stats (e.g. "Monthly", "No cost") use 23 to 26px with a static icon tile above.
Each number carries a superscript footnote marker that maps to the footnote block at the bottom.

### 8.8 Status pills (e.g. partners or availability)

```css
.carriers{display:flex; flex-wrap:wrap; gap:10px; margin-top:22px}
.car{font-family:var(--head); font-size:13.5px; font-weight:600; color:var(--muted); background:var(--soft);
  border:1px solid var(--line); border-radius:999px; padding:7px 14px}
.car.on{color:var(--primary); background:var(--card); border-color:rgba(36,72,153,.35)}   /* "live" state */
.car b{font-weight:800}
```
Live item is white with a primary outline; future items are grey with a date.

### 8.9 Numbered process flow (steps)

```css
.steps{display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-top:48px}
.step{display:flex; flex-direction:column; align-items:flex-start; background:var(--card); border:1px solid var(--line);
  border-radius:18px; padding:24px 22px; --g:var(--g1)}
.step:nth-child(2){--g:var(--g2)} .step:nth-child(3){--g:var(--g3)} .step:nth-child(4){--g:var(--g4)}
.step .n{font-family:var(--head); font-weight:800; font-size:12.5px; letter-spacing:.14em; margin-bottom:12px; color:rgb(var(--g))}
.step .ic{margin-bottom:16px}         /* same glowing tile as pillars */
.step h4{font-size:17px; font-weight:700; margin:4px 0 8px}
.step p{font-size:15px; margin:0 0 18px}
```
Order inside each card: number ("01") colored in the card's hue, glowing icon, title, one-line body. The number color matches the icon so each step owns a color.

### 8.10 Check list

```css
.list{list-style:none; margin:0; padding:0}
.list li{position:relative; padding-left:34px; margin-bottom:14px}
.list li svg{position:absolute; left:0; top:3px; width:22px; height:22px; stroke:var(--accent); fill:none;
  stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round}   /* path: M20 6 9 17l-5-5 */
.list b{color:var(--title)}
```
Each item opens with a bold lead phrase ending in a period, then plain text: "**Encrypted.** WPA2 or WPA3-Enterprise…". Items reveal one by one.

### 8.11 Partner duo cards

Two equal-weight cards side by side, each tinted lightly with its own hue.
```css
.duo{display:grid; grid-template-columns:1fr 1fr; gap:22px}
.party{display:flex; flex-direction:column; border-radius:20px; padding:28px 26px; box-shadow:var(--shadow-soft)}
.party .head{display:flex; align-items:center; gap:14px; margin-bottom:6px}
.party .head img{height:34px; width:auto}
.party h3{font-size:21px; font-weight:800}
.party .role{font-family:var(--head); font-weight:600; font-size:14px; margin-bottom:16px}
.party.a{background:linear-gradient(160deg,rgba(var(--g1),.07),rgba(var(--g1),.02) 70%),var(--card); border:1px solid rgba(var(--g1),.28)}
.party.a .role{color:rgb(var(--g1))}
.party.b{background:linear-gradient(160deg,rgba(var(--accent-glow),.07),rgba(var(--accent-glow),.02) 70%),var(--card); border:1px solid rgba(var(--accent-glow),.28)}
.party.b .role{color:var(--accent-deep)}
```
Structure per card: logo + name, small colored role line, 4-item check list. Below the duo, a dashed "together" box summarizing the shared work.

### 8.12 "Together" box and highlight box

```css
.together{margin-top:22px; border:1px dashed rgba(36,72,153,.35); border-radius:18px; padding:20px 24px;
  background:var(--primary-soft); font-size:16.5px}
.together b{color:var(--title)}

/* highlight variant: the single most important callout on the page */
.together.hl{border:1.5px solid var(--accent); background:linear-gradient(135deg,var(--accent-soft),var(--card) 70%);
  box-shadow:0 0 0 1px rgba(var(--accent-glow),.15),0 0 28px rgba(var(--accent-glow),.18);
  font-size:17.5px; padding:24px 28px; animation:hlglow 4s ease-in-out infinite}
.together.hl b{color:var(--accent-deep)}
```
Copy pattern: starts with a bold lead-in ("**Then, the local carriers.**"). Use `.hl` once per page.

### 8.13 Phase cards (plan)

```css
.road{display:grid; grid-template-columns:repeat(3,1fr); gap:18px}
.road.four{grid-template-columns:repeat(4,1fr)}
.phase{display:flex; flex-direction:column; background:var(--card); border:1px solid var(--line); border-radius:18px;
  padding:24px 22px; box-shadow:var(--shadow-soft)}
.phase .n{font-family:var(--head); font-weight:800; font-size:13px; color:var(--accent-deep); letter-spacing:.1em}
.phase h4{font-size:17.5px; font-weight:700; margin:10px 0 8px}
.phase p{font-size:15px; margin:0 0 16px}
.phase .time{display:inline-block; margin-top:auto; align-self:flex-start; font-family:var(--head); font-weight:600;
  font-size:12.5px; color:var(--primary); background:var(--primary-soft); border-radius:999px; padding:5px 11px}
.phase.now{border:1.5px solid var(--accent); background:var(--accent-soft)}       /* current step */
.phase.now .time{color:#fff; background:var(--accent-deep)}
.phase.later{background:var(--soft)}                                               /* future, de-emphasized */
```
States: **now** (accent border and tint, solid accent time pill), **next** (plain white), **later** (grey fill).
The current phase group is wrapped in a featured container:
```css
.ph1{border:1.5px solid var(--accent); border-radius:22px; padding:26px 24px; background:var(--accent-soft)}
.ph1 .road{margin-top:20px}
.badge{display:inline-block; font-family:var(--head); font-weight:700; font-size:12.5px; letter-spacing:.06em;
  text-transform:uppercase; color:#fff; background:var(--accent-deep); border-radius:999px; padding:5px 12px}
```

### 8.14 Resource cards

```css
.res{display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:40px}
.re{display:flex; flex-direction:column; text-decoration:none; color:inherit; border:1px solid var(--line);
  border-radius:18px; padding:24px 22px; background:var(--card); box-shadow:var(--shadow-soft)}
.re h4{font-size:17px; font-weight:700; margin-bottom:8px}
.re p{font-size:15px; margin:0 0 14px}
.re .more{margin-top:auto}
.re .pw{font-family:var(--head); font-size:13px; color:var(--title); background:var(--soft); border:1px solid var(--line);
  border-radius:8px; padding:4px 9px; display:inline-block; margin-bottom:12px}   /* small tag, e.g. "Password: xyz" */
```
Whole card is the link (opens in new tab). Order: static icon tile, title, optional tag, one-sentence description, "Open the demo →".

### 8.15 Contact card

```css
.contact-card{display:grid; grid-template-columns:150px 1fr auto; gap:30px; align-items:center;
  border:1px solid var(--line); border-radius:22px; padding:30px; box-shadow:var(--shadow)}
.contact-card .pic{width:150px; height:150px; border-radius:50%; object-fit:cover;
  box-shadow:0 0 0 4px var(--card),0 0 0 6px var(--accent)}       /* white gap ring + accent ring */
.contact-card h3{font-size:24px; font-weight:800; margin-bottom:8px}
.contact-card .who{font-size:15px; color:var(--muted); margin-bottom:12px}
.contact-card .links{display:flex; flex-wrap:wrap; gap:10px}
.contact-card .links a{display:inline-flex; align-items:center; gap:7px; font-family:var(--head); font-weight:600; font-size:14px;
  text-decoration:none; color:var(--title); background:var(--soft); border:1px solid var(--line); border-radius:999px; padding:7px 14px;
  transition:transform .3s,border-color .3s}
.contact-card .links a:hover{transform:translateY(-2px); border-color:var(--accent)}
.contact-card .links svg{width:16px; height:16px; fill:none; stroke:var(--accent-deep); stroke-width:2; stroke-linecap:round; stroke-linejoin:round}
@media (max-width:980px){.contact-card{grid-template-columns:1fr; text-align:center}.contact-card .pic{margin:0 auto}.contact-card .links{justify-content:center}}
```
Columns: round avatar with double ring, then eyebrow + name + role line + icon link pills (chat, profile, calendar), then the primary CTA button on the right.

### 8.16 Buttons

```css
.btn{display:inline-block; text-align:center; font-family:var(--head); font-weight:700; font-size:15px; color:#fff;
  background:var(--primary); border-radius:999px; padding:14px 24px; text-decoration:none; white-space:nowrap;
  transition:transform .4s,box-shadow .4s}
.btn:hover{transform:translateY(-2px); box-shadow:var(--shadow-soft)}
.btn.ghost{background:var(--card); color:var(--primary); border:1.5px solid var(--primary)}
```
One primary CTA per page, in the contact card. Label is a concrete action with a duration ("Book 30 minutes with Jose").

### 8.17 Photo frames

```css
.photo{border-radius:20px; overflow:hidden; box-shadow:var(--shadow); background:linear-gradient(135deg,#E9EEF6,#DDE6F3); aspect-ratio:3/2}
.photo img{width:100%; height:100%; object-fit:cover}
.lf-photo{border-radius:24px; overflow:hidden; aspect-ratio:4/5; box-shadow:var(--shadow); background:var(--soft)}
.lf-photo img{width:100%; height:100%; object-fit:cover; object-position:50% 35%}
```
The tinted gradient background is a placeholder that shows while the image loads. Portrait 4:5 photo beside text on desktop; becomes 16:10 and moves above the text on tablet and phone. Photos are lifestyle and human (people connecting), never product screenshots, and never carry text.

### 8.18 Footnotes and footer

```css
.fine{font-size:13px; color:var(--muted); line-height:1.6; margin-top:32px; max-width:none}
footer{padding:18px 0 48px; text-align:center; color:var(--muted); font-size:13.5px}
.foot-brands{display:flex; align-items:center; justify-content:center; gap:12px; margin-bottom:12px}
```
Footnotes run as one paragraph: "1. Source, date. 2. Source, date. …". Every number on the page carries a `<sup>` that maps here. The footer repeats the co-brand lockup and one plain sentence describing the product.

---

## 9. Diagrams

Both diagrams are built in pure HTML/CSS (no images, no SVG canvas), so they inherit tokens, dark mode and responsiveness automatically.

### 9.1 Segmentation diagram ("two lanes, one source")

Purpose: show one shared source splitting into two isolated lanes with a wall between them. The featured lane is on the right, tinted with the accent and animated with flowing data packets.

Anatomy:
```
┌──────────────── [icon] Shared source (e.g. access points) ────────────────┐
              ┌──────────┴──────────┐        ← connector: grey left, accent right
┌──── Existing lane ────┐ ║wall║ ┌──── Featured lane (accent) ────┐
│ [row] item            │ ║ V  ║ │ [row] item                 ▮  │ ← packets flowing down
│ [row] item            │ ║ L  ║ │ [row] item                 ▮  │
│ [row] item            │ ║ A  ║ │ [row] item                    │
└───────────────────────┘ ║ N  ║ └───────────────────────────────┘
        Footnote sentence explaining the separation
```

```html
<div class="segd" role="img" aria-label="Describe the diagram in one sentence">
  <div class="segd-top"><svg viewBox="0 0 24 24">…</svg><span>Shared source</span></div>
  <div class="segd-split"><span></span><span></span></div>
  <div class="segd-lanes">
    <div class="segd-lane"><h4>Existing lane</h4><ul><li>Item</li><li>Item</li></ul></div>
    <div class="segd-wall"><span>Separate VLAN</span></div>
    <div class="segd-lane lf"><h4>Featured lane</h4><ul><li>Item</li><li>Item</li></ul>
      <div class="segd-flow"><i></i><i></i><i></i></div></div>
  </div>
  <div class="segd-foot">One sentence on why the lanes never mix.</div>
</div>
```
```css
.segd{border:1px solid var(--line); border-radius:22px; padding:26px; background:var(--card); box-shadow:var(--shadow)}
.segd-top{display:flex; align-items:center; justify-content:center; gap:10px; font-family:var(--head); font-weight:700; font-size:15px;
  color:var(--title); background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px 18px}
.segd-top svg{width:22px; height:22px; stroke:var(--primary); fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round}
.segd-split{display:grid; grid-template-columns:1fr 1fr; height:26px; margin:0 22%}
.segd-split span{border-top:2px solid #C9D3E6; border-left:2px solid #C9D3E6}            /* neutral connector */
.segd-split span:last-child{border-left:0; border-right:2px solid var(--accent); border-top-color:var(--accent)}  /* featured connector */
.segd-lanes{display:grid; grid-template-columns:1fr 34px 1fr; align-items:stretch}
.segd-lane{border-radius:16px; padding:18px 18px 20px; background:var(--card); border:1px solid var(--line)}
.segd-lane h4{font-size:15px; font-weight:700; margin-bottom:12px}
.segd-lane ul{list-style:none; margin:0; padding:0; display:grid; gap:8px}
.segd-lane li{font-size:14px; line-height:1.4; background:var(--soft); border:1px solid var(--line); border-radius:10px; padding:8px 11px}
.segd-lane.lf{position:relative; border:1.5px solid var(--accent); background:var(--accent-soft); overflow:hidden}
.segd-lane.lf h4{color:var(--accent-deep)}
.segd-lane.lf li{background:var(--card); border-color:rgba(var(--accent-glow),.25)}
/* the wall: vertical striped barrier with a rotated label */
.segd-wall{display:flex; align-items:center; justify-content:center; position:relative}
.segd-wall::before{content:""; position:absolute; top:8px; bottom:8px; left:50%; width:6px; margin-left:-3px; border-radius:3px;
  background:repeating-linear-gradient(180deg,var(--wall) 0 10px,var(--wall-light) 10px 20px)}
.segd-wall span{position:relative; writing-mode:vertical-rl; transform:rotate(180deg); font-family:var(--head); font-weight:700;
  font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:var(--wall-text); background:var(--card); padding:8px 2px; border-radius:6px}
/* flowing packets on the right edge of the featured lane */
.segd-flow{position:absolute; right:10px; top:16px; bottom:16px; width:4px}
.segd-flow i{position:absolute; left:0; width:4px; height:14px; border-radius:2px; background:var(--accent); opacity:0;
  animation:segflow 3.2s linear infinite}
.segd-flow i:nth-child(2){animation-delay:1.05s} .segd-flow i:nth-child(3){animation-delay:2.1s}
.segd-foot{font-size:13.5px; color:var(--muted); text-align:center; margin-top:16px; line-height:1.5}
/* phones: stack lanes, wall becomes horizontal stripes, hide connector */
@media (max-width:560px){
  .segd{padding:16px} .segd-lanes{grid-template-columns:1fr; gap:10px} .segd-wall{height:30px}
  .segd-wall::before{top:50%; bottom:auto; left:8px; right:8px; width:auto; height:6px; margin:-3px 0 0;
    background:repeating-linear-gradient(90deg,var(--wall) 0 10px,var(--wall-light) 10px 20px)}
  .segd-wall span{writing-mode:horizontal-tb; transform:none; padding:2px 8px} .segd-split{display:none}
}
```
Placed in a `.sec-grid` (`.8fr 1.3fr`) to the right of a check list that explains the same thing in words.

### 9.2 Roadmap timeline with progress fill, pulse and parallel fork

Purpose: show sequential steps in phase 1, then two later phases that run in parallel.

Anatomy:
```
[ Phase 1 · label (accent band, 4fr) ]  [ Phases 2 & 3 · in parallel (grey band, 2fr) ]
 (1.1)·····(1.2)·····(1.3)·····(1.4)          ┌─(2)──gradient──(3)─┐
  ◎pulse                                         label        label
 label     label     label     label
 [Today]   [1-2 wks] [2-3 wks] [60-90 d]       [When…]      [With results]
 ════════ gradient fill line grows left→right to ~66% ═══════
```

```html
<div class="rm" role="img" aria-label="One-sentence description of the roadmap">
  <div class="rm-bands"><div class="rm-band b1">Phase 1 · Prove it</div><div class="rm-band b2">Phases 2 and 3 · in parallel</div></div>
  <div class="rm-line"><i class="fill"></i></div>
  <ol class="rm-track">
    <li class="now"><span class="dot">1.1<b class="pulse"></b></span><span class="lbl">Step</span><span class="t">Today</span></li>
    <li class="p1"><span class="dot">1.2</span><span class="lbl">Step</span><span class="t">1 to 2 weeks</span></li>
    <li class="p1"><span class="dot">1.3</span><span class="lbl">Step</span><span class="t">2 to 3 weeks</span></li>
    <li class="p1"><span class="dot">1.4</span><span class="lbl">Step</span><span class="t">60 to 90 days</span></li>
    <li class="par"><div class="fork">
      <div class="fk p2"><span class="dot">2</span><span class="lbl">Phase 2</span><span class="t">When ready</span></div>
      <div class="fk p3"><span class="dot">3</span><span class="lbl">Phase 3</span><span class="t">With results</span></div>
    </div></li>
  </ol>
</div>
```
```css
.rm{position:relative; margin:8px 0 44px; padding:20px 22px 26px; border:1px solid var(--line); border-radius:22px;
  background:var(--card); box-shadow:var(--shadow-soft)}
.rm-bands{display:grid; grid-template-columns:4fr 2fr; gap:10px; margin-bottom:22px}
.rm-band{font-family:var(--head); font-weight:700; font-size:13px; letter-spacing:.02em; text-align:center; padding:9px 10px;
  border-radius:12px; background:var(--soft); color:var(--muted); border:1px solid var(--line)}
.rm-band.b1{background:var(--accent-soft); color:var(--accent-deep); border-color:rgba(var(--accent-glow),.4)}
/* dashed track + animated gradient fill, aligned to the dot centers (top:104px) */
.rm-line{position:absolute; left:calc(22px + 100%/12 - 44px/12); right:calc(22px + 100%/6 - 22px); top:104px; height:4px;
  border-radius:2px; background:repeating-linear-gradient(90deg,var(--line) 0 8px,transparent 8px 14px)}
.rm-line .fill{position:absolute; left:0; top:0; bottom:0; width:66%; border-radius:2px;
  background:linear-gradient(90deg,var(--accent),var(--primary)); transform-origin:left;
  animation:rmfill 2.4s cubic-bezier(.25,.6,.3,1) both}
.rm:not(.in) .rm-line .fill{animation-play-state:paused}   /* starts only when the panel reveals */
.rm-track{list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(4,1fr) 2fr; gap:10px; position:relative}
.rm-track li{display:flex; flex-direction:column; align-items:center; text-align:center; gap:8px}
.rm-track .dot{position:relative; width:44px; height:44px; border-radius:50%; display:grid; place-items:center;
  font-family:var(--head); font-weight:800; font-size:13px; background:var(--card); color:var(--muted);
  border:2px solid var(--line); z-index:1; transition:transform .3s,box-shadow .3s}
.rm-track .p1 .dot{color:var(--accent-deep); border-color:var(--accent)}
.rm-track .now .dot{color:#fff; background:linear-gradient(135deg,var(--accent),rgb(var(--g1))); border-color:transparent}
.rm-track .pulse{position:absolute; inset:-6px; border-radius:50%; border:2px solid var(--accent); animation:rmpulse 2.2s ease-out infinite}
.rm-track .p2 .dot{color:var(--primary); border-color:var(--primary)}
.rm-track .p3 .dot{color:rgb(var(--g3)); border-color:rgb(var(--g3))}
.rm-track li:hover .dot, .rm-track .fk:hover .dot{transform:scale(1.08); box-shadow:0 0 0 6px rgba(var(--accent-glow),.12)}
.rm-track .lbl{font-family:var(--head); font-weight:700; font-size:14px; color:var(--title); line-height:1.3}
.rm-track .t{font-family:var(--head); font-weight:600; font-size:12px; color:var(--primary); background:var(--primary-soft); border-radius:999px; padding:3px 10px}
.rm-track .now .t{color:#fff; background:var(--accent-deep)}
/* parallel fork: two dots joined by a short primary→violet gradient bar */
.rm-track .fork{position:relative; display:grid; grid-template-columns:1fr 1fr; gap:10px; width:100%}
.rm-track .fork::before{content:""; position:absolute; top:20px; left:25%; right:25%; height:4px; border-radius:2px;
  background:linear-gradient(90deg,var(--primary),rgb(var(--g3))); opacity:.55}
.rm-track .fk{display:flex; flex-direction:column; align-items:center; gap:8px; text-align:center}

/* ≤760px: timeline turns vertical, fill grows top→bottom */
@media (max-width:760px){
  .rm{padding:18px 16px} .rm-bands{display:none}
  .rm-line{left:37px; right:auto; top:28px; bottom:28px; width:4px; height:auto;
    background:repeating-linear-gradient(180deg,var(--line) 0 8px,transparent 8px 14px)}
  .rm-line .fill{width:auto; right:0; height:62%; background:linear-gradient(180deg,var(--accent),var(--primary));
    transform-origin:top; animation-name:rmfillv}
  .rm-track{grid-template-columns:1fr; gap:14px}
  .rm-track li,.rm-track .fk{flex-direction:row; text-align:left; gap:12px; flex-wrap:wrap}
  .rm-track .lbl{flex:1; min-width:0}
  .rm-track .fork{grid-template-columns:1fr; gap:14px} .rm-track .fork::before{display:none}
}
```
Dot states: **now** = solid gradient fill with white text and an expanding pulse ring; **upcoming in the same phase** = white with accent border; **later phases** = white with their own hue border; neutral = grey.
The fill line deliberately stops at about two thirds, signaling "in progress."
Below the graphic: the detailed `.ph1` container with 4 phase cards, then a duo of `.phase.later` cards for the parallel phases, then a muted `.road-note` sentence.

---

## 10. Iconography

* Style: outline, Lucide-compatible. `viewBox="0 0 24 24"`, `fill="none"`, `stroke-width:2` (2.2 for checkmarks), round caps and joins.
* Rendered size: 22px in tiles and lists, 16 to 17px in pills and toggles.
* Color comes only from CSS (`stroke`), never baked into the SVG.
* Glow treatment (tiles in pillars and steps): `filter:drop-shadow(0 0 3px rgba(hue,.55))`.

Path library used (copy as is):

| Meaning | Paths |
|---|---|
| Wi-Fi | `M2 8.5a16 16 0 0 1 20 0` `M5 12a11 11 0 0 1 14 0` `M8.5 15.5a6 6 0 0 1 7 0` `M12 19h.01` |
| Globe | `circle 12,12 r9` `M3 12h18` `M12 3a14 14 0 0 1 0 18` `M12 3a14 14 0 0 0 0 18` |
| Card / payment | `rect x2 y5 w20 h14 rx2` `M2 10h20` |
| Trend up | `M3 17l6-6 4 4 8-8` `M14 7h7v7` |
| Phone | `rect x7 y2 w10 h20 rx2` `M11 18h2` |
| Lock | `rect x3 y11 w18 h11 rx2` `M7 11V7a5 5 0 0 1 10 0v4` |
| Check | `M20 6 9 17l-5-5` |
| Shield check | `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z` `m9 12 2 2 4-4` |
| Pie chart | `M21.21 15.89A10 10 0 1 1 8 2.83` `M22 12A10 10 0 0 0 12 2v10z` |
| Calendar | `M8 2v4` `M16 2v4` `rect w18 h18 x3 y4 rx2` `M3 10h18` |
| Dashboard | `rect w7 h9 x3 y3 rx1` `rect w7 h5 x14 y3 rx1` `rect w7 h9 x14 y12 rx1` `rect w7 h5 x3 y16 rx1` |
| Book | `M12 7v14` `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z` |
| Chat bubble | `M7.9 20A9 9 0 1 0 4 16.1L2 22Z` |
| Moon / Sun | `M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z` / circle r4 + 8 rays |

Rule: one icon per card, at the top-left, inside a tile. Never decorative icons inline in body text except checkmarks in lists and chips.

---

## 11. Dark mode

Follows the system setting by default; a toggle overrides and persists (`localStorage`). Implemented by redefining tokens only, so every component adapts automatically.

```css
:root[data-theme="dark"]{   /* also wrap the same block in @media (prefers-color-scheme:dark){ :root:not([data-theme="light"]){…} } */
  --bg:#0C1120; --card:#141B2E; --bar:rgba(12,17,32,.9); --soft:#1A2239; --line:#27314B;
  --title:#E9EDF6; --body:#B8C1D6; --muted:#8C96AE;
  --primary:#86A9F2; --primary-soft:#1A2A4E;
  --accent:#33C3A7; --accent-deep:#5ED8BF; --accent-soft:#0F2E2A;
  --band1:#121A30; --band2:#0F1628; --bandline:rgba(134,169,242,.10); --bandglow:rgba(51,195,167,.10);
  --shadow:0 18px 44px rgba(0,0,0,.45); --shadow-soft:0 4px 16px rgba(0,0,0,.35);
  color-scheme:dark;
}
/* solid fills that need a mid-tone, not the light primary */
:root[data-theme="dark"] .tabs a.active, :root[data-theme="dark"] .btn{background:#3563C9; color:#fff}
:root[data-theme="dark"] .btn.ghost{background:transparent; color:#B9CCF7; border-color:#5C7FD0}
```

**How to derive dark tokens from a new palette**

| Role | Rule |
|---|---|
| `--bg` | Primary hue, saturation ~45%, lightness ~8% |
| `--card` | Same hue, lightness ~12% |
| `--soft` | Lightness ~16% |
| `--line` | Lightness ~23% |
| `--title / --body / --muted` | Near-white tinted toward primary at 92% / 78% / 62% lightness |
| `--primary` (dark) | Primary lightened to ~74% lightness so it reads as text on dark |
| Solid buttons and active tab (dark) | Primary at ~50% lightness with white text |
| `--accent / --accent-deep` (dark) | Accent lightened; `-deep` becomes the lighter of the two (it is used for text) |
| `*-soft` (dark) | Hue at ~14% lightness, low saturation |
| Shadows | Pure black at 35 to 45% |

Logos: ship a light and a dark version; toggle with `.logo-light` / `.logo-dark` classes.

---

## 12. Responsive behavior

| Breakpoint | Changes |
|---|---|
| ≤1440px | Partner name text in top bar hidden (logos stay) |
| ≤1100px | Stat descriptions allowed to wrap |
| ≤980px | Hero, splits, security grid → 1 column (gap 32px). Pillars, steps, stats, duo, resources, phases → 2 columns. Partner people grid → 2 columns. Contact card stacks and centers. Photo moves above text, 16:10. |
| ≤860px | Chips row stacks vertically, left-aligned |
| ≤760px | Roadmap becomes a vertical timeline, phase bands hidden, fork stacks |
| ≤560px | Wrap padding 16px; section padding 64px; every grid 1 column; bands inset 6px with 24px radius; diagram lanes stack with horizontal wall; top bar hides your logo and "×"; tabs shrink to 13px; theme button 32px |

Tabs never wrap; they scroll horizontally with hidden scrollbars and auto-center on the active item.

---

## 13. Accessibility and motion safety

```css
@media (prefers-reduced-motion:reduce){
  .bi{opacity:1; filter:none; transform:none; transition:none}
  .ic, .gleam, .segd-flow i, .rm-line .fill, .rm-track .pulse, .together.hl, .lf-logo img{animation:none}
  html{scroll-behavior:auto}
}
```
* The script also skips the reveal entirely when reduced motion is set or IntersectionObserver is unavailable (everything shows immediately).
* Diagrams are `role="img"` with a one-sentence `aria-label`.
* Toggle buttons have `aria-label`; the language group is `role="group" aria-label="Language"`.
* Text tokens keep at least 4.5:1 on their surfaces; small uppercase labels use the `-deep` accent for contrast.
* Every image has descriptive alt text. External links use `target="_blank" rel="noopener"`.
* `<html lang>` updates when the language changes.

---

## 14. Content and UX patterns

The visual system works because the content is shaped to it.

**Section order (narrative arc)**
1. **Overview (hero):** who it is for (eyebrow), the promise (H1), the plan in two short paragraphs, 3 proof chips, 4 pillar cards that link down the page.
2. **About us (band):** text + human photo, then 3 proof stats, then status pills.
3. **How it works (plain):** 4 numbered steps.
4. **Trust / security (band):** check list + diagram.
5. **The opportunity today (plain):** 3 local stats + the one highlight box.
6. **The partnership (band):** duo cards, together box, 3 value stats.
7. **Roadmap (plain):** timeline graphic, current-phase detail, later phases, note.
8. **Resources (band):** 6 link cards.
9. **Next step (plain):** short paragraph, contact card with one CTA, footnotes.
10. Footer: co-brand lockup and one sentence.

**Copy rules that shape the layout**
* Eyebrows: 2 to 4 words, uppercase via CSS.
* Headings: one line on desktop where possible; non-breaking space between the last two words to prevent orphans (`Los&nbsp;Molinos`).
* Card bodies: one or two sentences, all cards in a row of similar length so heights align.
* Lead-in pattern: bold phrase + period, then the detail (lists, highlight box, together box, second lede).
* Links inside cards end with a right arrow (" →").
* Time pills say durations, not dates ("1 to 2 weeks").
* Every statistic has a footnote; footnotes are one muted paragraph at the bottom.
* Brand words that must not split across lines are wrapped in `.nowrap`.
* Third person in copy (names of the parties), not "you."

---

## 15. Page skeleton (HTML)

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Partner × Brand</title>
<!-- fonts (swap) -->
<style>/* Section 2 tokens + Sections 3–13 CSS */</style>
</head>
<body>
<header class="topbar"><div class="wrap">
  <a class="brand" href="#overview">…logos…</a>
  <nav class="tabs" aria-label="Sections"><a href="#overview" class="active">Overview</a> … </nav>
  <button class="theme" id="themeBtn" aria-label="Light or dark mode">…moon/sun…</button>
  <div class="lang" role="group" aria-label="Language"><button data-l="es" class="on">ES</button><button data-l="en">EN</button></div>
</div></header>
<main>
  <section id="overview" class="hero"><div class="wrap">
    <div class="sec-head" style="max-width:900px"><div class="eyebrow">Prepared for X</div><h1>…</h1><p class="lede">…</p></div>
    <div class="chips chips-row"><span class="chip">…</span>×3</div>
    <div class="pillars"><a class="pillar" href="#how"><div class="ic">svg</div><h3>…</h3><p>…</p><span class="more">… →</span></a>×4</div>
  </div></section>
  <section id="about" class="band"><div class="wrap">…</div></section>
  <section id="how"><div class="wrap">…steps…</div></section>
  <section id="security" class="band"><div class="wrap"><div class="sec-grid"><ul class="list">…</ul><div class="segd">…</div></div></div></section>
  …
  <section id="contact"><div class="wrap">…contact-card…<p class="fine">1. … 2. …</p></div></section>
</main>
<footer><div class="foot-brands">…</div>One sentence.</footer>
<script>/* Section 16 */</script>
</body></html>
```

---

## 16. Full JavaScript

Vanilla, no dependencies, about 60 lines. Handles language, theme, the blur-in sequencer and scroll-spy.

```js
(function(){
  var root = document.documentElement;

  /* ---- language (optional) ---- */
  function setLang(l){
    root.classList.toggle('lang-en', l === 'en');
    root.setAttribute('lang', l);
    document.querySelectorAll('.lang button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-l') === l); });
    try { localStorage.setItem('site-lang', l); } catch(_){}
  }
  var start = 'es';
  try { var q = new URLSearchParams(location.search).get('lang');
        if (q === 'en' || q === 'es') start = q;
        else { var s = localStorage.getItem('site-lang'); if (s === 'en' || s === 'es') start = s; } } catch(_){}
  setLang(start);
  document.querySelectorAll('.lang button').forEach(function(b){ b.addEventListener('click', function(){ setLang(b.getAttribute('data-l')); }); });

  /* ---- theme ---- */
  var tb = document.getElementById('themeBtn');
  function sysDark(){ return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  try { var th = localStorage.getItem('site-theme'); if (th === 'dark' || th === 'light') root.setAttribute('data-theme', th); } catch(_){}
  if (tb) tb.addEventListener('click', function(){
    var cur = root.getAttribute('data-theme') || (sysDark() ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('site-theme', next); } catch(_){}
  });

  /* ---- story-style blur-in ---- */
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var UNITS = '.pillar,.stat,.step,.phase,.party,.re,.contact-card,.segd,.together,.rm,.badge,.lf-photo';
  var SEL = '.eyebrow,h1,h2,h3,.lede,.sec-head p,.list li,.carriers,.chip,.stat-label,.fine,.road-note,' + UNITS;
  var els = Array.prototype.filter.call(
    document.querySelectorAll('main ' + SEL.split(',').join(',main ') + ',footer > *'),
    function(el){ return !el.parentElement.closest(UNITS); }      // cards animate as one unit
  );
  els.forEach(function(e){ e.classList.add('bi'); });

  if (still || !('IntersectionObserver' in window)) {
    els.forEach(function(e){ e.classList.add('in','done'); });
  } else {
    var BLOCKS = '.lf-split,.sec-head,.chips-row,.pillars,.stats,.carriers,.steps,.sec-grid,.duo,.together,.stat-label,.rm,.ph1,.road-note,.res,.contact-card,.fine,footer';
    var blocks = Array.prototype.filter.call(document.querySelectorAll(BLOCKS), function(b){ return !b.parentElement.closest(BLOCKS); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var b = en.target, seq = b.classList.contains('bi') ? [b] : [];
        seq = seq.concat(Array.prototype.slice.call(b.querySelectorAll('.bi')));
        seq.forEach(function(el, i){
          var d = 150 + i * 180;                       // first delay 150ms, stagger 180ms
          el.style.transitionDelay = d + 'ms';
          el.classList.add('in');
          setTimeout(function(){ el.style.transitionDelay = ''; el.classList.add('done'); }, d + 1500);
        });
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    blocks.forEach(function(b){ io.observe(b); });
    setTimeout(function(){                              // safety net for anything visible on load
      els.forEach(function(e){ if (!e.classList.contains('in') && e.getBoundingClientRect().top < innerHeight) e.classList.add('in','done'); });
    }, 2500);
  }

  /* ---- scroll-spy tabs ---- */
  var links = document.querySelectorAll('.tabs a'), map = {};
  links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting && map[en.target.id]) {
        links.forEach(function(a){ a.classList.remove('active'); });
        var a = map[en.target.id]; a.classList.add('active');
        var nav = document.querySelector('.tabs');
        if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = (a.offsetLeft - nav.offsetLeft) - (nav.clientWidth - a.offsetWidth) / 2;
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(function(s){ spy.observe(s); });
})();
```

Note: the roadmap fill line waits for its panel to receive `.in` (`.rm:not(.in) .rm-line .fill{animation-play-state:paused}`), so the line draws as the panel comes into focus.

---

## 17. Instructions for an AI design assistant (ChatGPT prompt block)

Paste this at the top of your ChatGPT project instructions, followed by this whole file.

```
You are designing single-page web briefs using the attached "Brief Design System (a partner pattern)".

FIXED (copy exactly): typography scale, weights, letter-spacing, spacing, grid, radii, borders,
shadows, band surfaces, every component structure, icon style, the full motion system
(1.4s blur-in from blur(12px)+translateY(10px) with cubic-bezier(.25,.6,.3,1), 150ms first delay,
180ms stagger in reading order, cards reveal as one unit, hover lift 4px in .35s, breathing icon
glows 5s, highlight glow 4s, roadmap fill 2.4s, pulse 2.2s, flowing packets 3.2s), dark mode
mechanics, responsive breakpoints and reduced-motion handling.

SWAPPABLE (from my project only): the font families in --head and --font, and every color
token in Section 2 (primary, primary-deep, primary-soft, primary-glint, accent, accent-deep,
accent-soft, accent-glow triplet, g1..g4 glow hues, wall hues, neutrals). Derive dark-mode
tokens with the rules in Section 11. Replace hard-coded rgba triplets as Section 2 explains.

My palette: [paste hex codes and say which is primary / accent]
My fonts:   [display font] for headings, labels, pills, buttons; [body font] for paragraphs.

Rules: never use pure black for titles; no colored accent strips on cards; no text on photos;
sections separated by alternating rounded bands, never divider lines; one highlight box, one CTA,
one pulse per page; featured side of any comparison on the right; footnote every statistic;
prevent orphan words with a non-breaking space; output one self-contained HTML file with
inline CSS and the vanilla JS from Section 16.
```

---

*Source: `99_Projects/12. Marketing Brief Creator/brand-briefs/public/compunetwork/index.html` (v5, 2026-11-11). Extracted 2026-11-14.*
