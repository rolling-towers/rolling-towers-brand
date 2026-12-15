# 09 · Briefs: single scroll and tabbed

A brief is a private, branded web page made for one reader or one audience: a proposal, a case story, a partner brief, a vertical one-pager, a presentation. Two formats share the same tokens, components and motion. Pick by how the reader should move.

| | Single scroll (default) | Tabbed |
|---|---|---|
| Reader moves | Down one story, guided by a glass nav | Section by section, like a guided presentation |
| Best for | Proposals, case stories, vertical briefs, one-pagers | Long programs with distinct chapters, partner onboarding, briefs the reader returns to |
| Hero | Split hero (doc 08, 1) | Marquee hero (doc 08, 2) |
| Entrances | Guided reveal and scroll-driven scenes | Tab cascade on every tab switch, scroll reveal for long tabs |
| Code | `code/briefs/single-scroll/` | `code/briefs/tabbed/` |

Both: chalk page, ambient layout, section glows, glass navigation, gleam on key words, dark mode with a remembered switch, a password gate when private, the brand icon as favicon, a title of the form `<Brief name> · <Brand>`.

## 1. Single scroll brief

### 1.1 Files
- `page.css`: the page layer (glass nav, pill buttons, hero, lists, ambient section glows, guided reveal, scroll-driven entrance, gleam timing, closing CTA, glass controls, timeline, security). Versioned sections inside the file show how the canon evolved; later rules win.
- `page.js`: `bReveal` (guided reveal), timeline, `bGleams` (gleam staggering), `bSDE` (scroll-driven scenes with reading pace), security steps with the gliding glass pane, navigation (glide pill, scroll-spy, reading line, phone sheet), proof map, fit check. Call the init (for example `bInit(document)`) at the end of `<body>` so the page also initializes after a gate unlock.
- `body.html`: the full canonical markup with placeholder copy. Keep its structure and class names.
- `brief-register.css`: the brief register values for single-file pages.
- Also load the system CSS and `brand-tokens.css` (doc 00, step 4) and the block CSS for the blocks you use.

### 1.2 Section order (story arc)

1. **Hero** `#top`: split hero with facts line and two buttons.
2. **Why** `#why`: the moments, as four photo cards (what the reader's customers experience), each with a line icon.
3. **How it works** `#how`: four steps (mono step numbers "01", icon, title, one line) with partner or network chips under them; on the website, the scroll-driven version (the product shown outside, then inside).
4. **What each side gains** `#owners`: value cards with icon lists (three across or two rows).
5. **Proven** `#proof`: the map of live locations with discrete dots, the KPI row of four, a real quote.
6. **Fit check** `#fit`: three questions with glass yes / not sure switches and a plain result; "not sure" leads to specific help or a meeting.
7. **Timeline** `#timeline`: the activation Gantt.
8. **Security** `#security`: the layered security steps (no section glow behind it).
9. **Questions** `#faq`: FAQ rows ("Common questions from owners", never presumptive).
10. **Next step** `#contact`: the closing call to action with the presenter's photo and two buttons.

Adapt names and count to the audience, keep the arc: experience, mechanism, value, proof, qualification, plan, trust, questions, next step. Build trust before the ask: proof comes before the final call to action.

### 1.3 Navigation
The floating glass bar (doc 05, 3.3): logo (and an optional small label after a hairline), section links with a gliding pill and scroll-spy, theme switch, booking pill; reading progress line; phone sheet. `scroll-padding-top` clears the bar on anchor jumps.

### 1.4 Rhythm and surfaces
`data-layout="ambient"`, `data-bg="chalk"`. Section glows alternate sides (`data-glow`, `data-side`). Section padding clamp(84px, 8.5vw, 132px); the first section after the hero tighter (clamp(56px, 6vw, 88px)). Text-heavy sections become interactive (steps, carousels, hover detail).

## 2. Tabbed brief

### 2.1 Files
- `tabbed-brief-template.html`: the template with tab mechanics, Marquee hero, feature classes and its own CSS (colors already converted to tokens).
- `november-17-practice-reference.html`: a complete tabbed brief showing the house aesthetic layer (gleaming headings, icon tiles, entrance and mouseover effects, glow accents, inset rounded tinted panels).

### 2.2 Anatomy
- Marquee hero.
- A sticky tab bar right under the hero (or in the glass nav): direct, story-carrying labels of one to two words, 7 to 9 tabs at most; a horizontally scrolling bar signals more with an edge fade and a chevron; the active tab is centered when it changes.
- Standard tab flow: Overview, The problem (named for the reader's felt problem), The solution, Fit check, Partner, Proof (named after the real proof: "Live at <named place>" beats "Proof"), Pilot or plan, Next step.
- Every tab ends with a **Continue** button that carries the beckon arrow (doc 06, 3), leading to the next tab.
- Contact lives only in the last tab.
- Tab switch plays the cascade (doc 06, 2.6) every time; long tabs also use the scroll reveal.
- Image card grids: at most three rows per tab.
- Hash links open the right tab; the hero grid survives the tab toggle (doc 08, 2.7).

### 2.3 Feature classes (template)
`.gleam-text` (platinum sweep on dark), `.signal-gleam` (primary sweep on light), `.accent` (single emphasized word in the accent), `.metal` (static platinum fill), `.reveal`, `.glow` (one item that must draw the eye), `.lift`, `.fit-row` (text-driven image height). Converted names keep the same roles.

## 3. Variants

- **Formal** (contracts, legal pages, proposals with terms): no gleam, no pulsing glows, flat system buttons, toned-down but not pale icons, clear status colors, rounded inset panels and gentle hover kept. A proposal stays a proposal: no slides, no hero theatrics, sticky top nav with section links. A new version of a proposal keeps the previous version's structure, order and layout; only the changed content moves.
- **Presentation (deck)**: slide by slide, not a scroll page, taking the brief's look: chalk page, gleam once per slide, summary slides with text straight on the background (no cards) and hover detail, embedded sections fitting one viewport, scroll-told scenes on autoplay that still answer the scroll, team slides with real photos and plain titles.
- **Data report** (estimates, projections, comparisons): a separate system: one conclusion per viewport, an action title per panel, one chart or table as evidence, a "so what" strip, a source line, a left section rail; brand colors only for the brand's own figures (doc 12).
- **Bilingual**: write everything in the first language, then translate; both live in the page (`.es` / `.en` classes, a segmented language switch, choice remembered, `?lang=` override, `<html lang>` updated).

## 4. Private briefs and publishing

- Gate: the canonical password screen (doc 07, 14). Encrypt the complete page.
- Favicon: the brand icon in the outer page head (not inside an encrypted payload).
- Asset paths root-absolute when served under a path (`/<slug>/assets/...`).
- Embed fonts as base64 woff2 inside gated pages.
- Revising a live page: rename the current version to an archived address first, then publish the new one.

## 5. Brief QA (in addition to doc 13)
- Hero is side by side at desktop width; the facts line and buttons are visible without scrolling.
- Every section starts only in view; guided reveal holds feel like reading time; scroll-driven scenes ask for at most three screens.
- No two gleams in one view are in sync.
- Nav links highlight the right section; the reading line advances; the phone sheet opens and closes.
- Fit check: every "not sure" path leads somewhere specific.
- The gate unlocks and the page initializes (styles, scripts, fonts, favicon).
