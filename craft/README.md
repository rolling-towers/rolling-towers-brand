# General Branding Package

How we build branded pages: briefs (single scroll and tabbed), websites, heroes, cards, layout, glass, hover and motion. Written down completely so another Claude, in another account, can rebuild the same craft **on top of an existing brand**.

**What travels:** every structural and behavioral decision (sizes, radii, spacing, shadows, glass recipes, timings, easings, hover rules, entrance sequences, layouts, component anatomy, block behavior, QA).
**What does not travel:** fonts and colors. They are tokens. The target brand fills them in one file: `code/tokens/swap-layer.css`.

Version 1.0, 2026-12-14. Source: the design system behind LongFi Solutions' briefs and websites (brand repository 0.9.x, canonical blocks of 2026-12-08 to 2026-12-14). All names, clients, links, figures and copy from the source were removed; HTML copy is placeholder text.

## Start here (for Claude)

1. Read `SKILL.md`. It is the operating procedure.
2. Read `docs/00_HOW_TO_APPLY.md`, then the docs that match the job (table below).
3. Get the target brand's tokens (colors, fonts, logo). Fill `code/tokens/swap-layer.css` using the role guide in `docs/01_TOKENS.md`.
4. Build from the code in `code/`, never from memory. Every color in it already reads a token.
5. Run `docs/13_QA_CHECKLIST.md` before handing anything over.

## Map

| Path | What it holds |
|---|---|
| `SKILL.md` | Operating procedure for Claude. Can be installed as a skill. |
| `docs/00_HOW_TO_APPLY.md` | Step by step: from a target brand to a finished page |
| `docs/01_TOKENS.md` | The swap layer: every font and color role, how to derive tints and dark mode, characters and measures |
| `docs/02_PRINCIPLES_AND_HARD_RULES.md` | The design philosophy and the non-negotiables |
| `docs/03_LAYOUT_AND_SURFACES.md` | Page shell, chalk page, ambient light fields, inset panels, containers, rhythm, grids, split rows |
| `docs/04_TYPOGRAPHY.md` | Scale, hierarchy, weights, orphan control, eyebrows, quotes, numbers |
| `docs/05_GLASS.md` | Every glass recipe: panels, controls, navigation, gliding pills, mega panels, dropdowns, glass over gradients, dark glass |
| `docs/06_MOTION.md` | Entrances, scroll-driven entrances, gleam, glows, hover, counters, timing tables, reduced motion |
| `docs/07_COMPONENTS.md` | Buttons, cards, icons, chips, tabs, segmented controls, FAQ, quotes, stats, tooltips, tables, forms, contact, footer, gate |
| `docs/08_HEROES.md` | Split hero (canon), Marquee hero (tabbed briefs), website light hero, dark cinematic hero |
| `docs/09_BRIEFS.md` | Single scroll briefs and tabbed briefs: anatomy, navigation, section order, gate, variants |
| `docs/10_WEBSITES.md` | Website shell: navbar with mega panels, dark mode engine, bands, cards, carousels, footer, mobile |
| `docs/11_BLOCK_CATALOG.md` | The canonical blocks, what each does, how it behaves, where its code is |
| `docs/12_DATA_VIEWS.md` | Measures as characters, KPI tiles, charts, maps |
| `docs/13_QA_CHECKLIST.md` | Everything to check before shipping |
| `code/tokens/` | `swap-layer.css` (fill this), `derived-tokens.css` (everything else, derived), `brand-tokens.css` (both, concatenated) |
| `code/system/` | The component system: base, layout, components, effects (glass, gleam, rise, words, glow, marquee), data layer, behaviors (JS), templates (navbar, password gate) |
| `code/briefs/single-scroll/` | The canonical single scroll brief: page layer CSS, page JS (guided reveal, scroll-driven entrance, gleam stagger, security steps, timeline, fit check), body markup |
| `code/briefs/tabbed/` | The tabbed brief template and the "November 17" aesthetic reference |
| `code/blocks/` | One folder per canonical block, with its manifest (behavior notes) |
| `reference/` | The earlier portable single scroll spec (complete component CSS, partly superseded) and role intent notes |

## Prefixes in the code

- CSS variables: `--bk-*` (brand kit). Classes: `bk-*` for the system, `b-*` for brief page parts, `nav*` for the website navbar.
- Data attributes: `data-bk-theme="dark"`, `data-bk-register="brief|story|data"`, `data-bk-character="brand|a|b|c"`, `data-bk-measure="volume|activity|reach|value|places"`.
- Placeholders in copy and code: `{{BRAND}}`, `{{PRODUCT}}`, `{{URL}}`, `{{BOOKING_URL}}`, `contact@example.com`.
