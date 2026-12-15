# 04 · Typography

Families are tokens (`--bk-font-head`, `--bk-font-text`, `--bk-font-mono`, `--bk-font-quote`). Everything below is fixed.

## 1. Scale and hierarchy

| Element | Family | Size | Weight | Notes |
|---|---|---|---|---|
| Website hero h1 | head | clamp(32px, 4.65vw, 54px) | 800 | two lines, one phrase per line |
| Brief hero h1 | head | clamp(28px, 2.55vw, 40px), line-height 1.12, max-width 18em | 700 | three comfortable lines at most |
| Section h2 | head | clamp(25px, 3.07vw, 37px) | 800 | 5 to 10% smaller than the hero h1 maximum |
| h3, card title | head | 18 px (17 to 19) | 700 | one line per group |
| Lead | text | 18 px | 400 | |
| Body | text | 17 px web, 16 px brief | 400 | line-height 1.6 |
| Small, card body | text | 15 px | 400 | |
| Caption, eyebrow | head | 13 px | 700 | eyebrow uppercase, tracking 0.16em, primary |
| Micro | text or mono | 11 px | | |
| Stat figure | head | 46 px (34 on phones) | 800 | tabular numerals, line-height 1 |
| Buttons | head | 14 to 15 px (13 to 13.5 in nav) | 600 | |
| Tabs, chips, nav links | head | 13 to 14 px | 500 to 600 | |
| Mono readouts | mono | 11 to 13 px | 500 to 600 | tracking 0.06em, tabular |
| Quote | quote | clamp(19px, 1.6vw, 23px), line-height 1.45 | 400 | curly quotation marks; name in head bold |

Rules:
- The hero headline is the largest text on the page. Size it first; cap h2 at 0.90 to 0.95 of it.
- Restrained sizes. No title takes three lines; widen the title area so it fits in two.
- Titles color `--bk-text-title` (brand ink). Body `--bk-text-body`. Muted small text `--bk-text-muted-small`.
- Heading letter-spacing -0.015em; headings `text-wrap: balance`; paragraphs and list items `text-wrap: pretty`.
- On a site builder that sets global heading sizes, put title sizes in the page stylesheet with enough specificity (an ID scope and `!important`), never inline styles, or the builder inflates them.
- Contract, legal and proposal pages are formal: no gleam text, toned-down icon colors (moderate saturation, never gray or pale), clear status colors kept.

## 2. Eyebrows

Titles stand on their own. Use an eyebrow only when it adds information the title cannot carry, at most one per section head. Never stack logo plus program label plus eyebrow plus partner label.

## 3. Orphans and line breaks (fail-proof mechanism)

The threshold: the last line of any heading, sub-heading, label, caption, button or standalone line carries **three or more words**. In brief paragraphs and bullets the last line carries **five or more words**.

Do all of these together:

1. Global CSS once, near the top: `h1,h2,h3,h4{text-wrap:balance} p,li{text-wrap:pretty}`.
2. Join the last three words of every heading, label, caption and short paragraph with `&nbsp;` (two joins in a row).
3. For brief paragraphs: a small script narrows a paragraph in 10 px steps (down to 55% of its width) until its last line carries five or more words; re-run after fonts load, on resize and after filtering. If it cannot, rewrite the sentence.
4. Brand and product names never split: `Brand&nbsp;Product` or a `.bk-nowrap` span. Compound words with hyphens use a non-breaking hyphen (`&#8209;`). The words engine in `brand.js` keeps them whole while animating.
5. Never force breaks with stacked `display:block` spans in hero copy; let `<p>` wrap naturally inside a tight max-width (about 560 px) and shorten the sentence if a `nowrap` phrase still threatens to strand.
6. Trailing punctuation sits **inside** a gleam span (`<span class="bk-gleam">experience.</span>`), or balance can strand the period on its own line. Scan for `</span>.` `</span>,` `</span>!` `</span>?` before publishing.
7. Two-line headings: only the second line gleams.

## 4. Gleam text

The animated light sweep across a power word inside a heading (doc 06, section 4). Rules: one gleamed phrase per heading, on a few headings per page, never on a button, never synchronized with another gleam in the same view, solid primary under reduced motion and in the data register. In dark mode the gleam base becomes glint mixed with white, with a soft glint drop shadow.

## 5. Numbers

Figures in the heading family with tabular numerals (`font-variant-numeric: tabular-nums`), counters reserve their width so nothing shifts (`[data-bk-count]`, `min-width` in `ch`). Small counters, axis ticks and timestamps in mono. Every figure carries a footnote (superscript) mapped to a muted footnote line.

## 6. Quotes

Real people's words only, in the quote family (a legible handwritten face), regular weight, about 19 to 23 px, line-height 1.45, curly marks, max-width about 1040 px. Name in the heading family, bold, lead size, in the color of that person's character; place in small muted text. Never for headings, figures or body. Component: `code/system/css/components/quote.css`.

## 7. Lists

No check marks as bullets. Use thin line icons (stroke 1.5, 19 px) with more spacing (gap 14 px, 12 px between icon and text), the icon in the character's color. Each item can open with a bold lead phrase ending in a period.

## 8. Copy shapes that keep layouts clean

- Card bodies of similar length in a row (one or two sentences).
- Links in cards end with a right arrow; time pills say durations ("1 to 2 weeks"), not dates.
- Humble headings ("Common questions from owners"), never presumptive ("What owners ask first").
- In polished collateral, third person rather than "you".
