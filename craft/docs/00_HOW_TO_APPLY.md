# 00 · How to apply this package to an existing brand

Think of the package as a building with the paint and the signage removed. The structure, rooms, lighting and doors are all here. The target brand brings the paint (colors) and the lettering (fonts). Nothing else changes.

## Step 1. Collect the target brand

| Need | Where it goes | If the brand does not have it |
|---|---|---|
| Display / heading font | `--bk-font-head` | Pick a geometric sans with 500 to 800 weights that sits well with the brand's body font |
| Body font | `--bk-font-text` | Use the brand's heading font at 400, or a rounded humanist sans |
| Mono font | `--bk-font-mono` | Any clean monospace (it is only used for small readouts) |
| Quote font | `--bk-font-quote` | A legible handwritten face, regular weight. Never decorative script |
| Main brand color | `--bk-primary` | Required. Must reach 4.5:1 on white; if it does not, darken it for this role and keep the original for fills |
| Second brand color | `--bk-accent` | Use a harmonious green-teal or the brand's success color |
| Third color | `--bk-accent-2` | Optional; used sparingly (one measure or character, ambient glows) |
| Dark color | `--bk-dark`, `--bk-ink-deepest` | Primary hue at very low lightness (8 to 12%) |
| Neutrals | `--bk-ink-*`, `--bk-line*`, `--bk-soft`, `--bk-paper`, `--bk-chalk` | Derive from the primary's temperature (doc 01, section 3) |
| Logo, light and white versions | nav, footer, gate | Ask. Never recreate a logo |
| Brand icon (favicon) | `<link rel="icon">` | Ask |

## Step 2. Fill `code/tokens/swap-layer.css`

Follow `docs/01_TOKENS.md`. Every other token (tints, shadows, glass fills, dark theme, data scales) is derived from these roles with `color-mix()`, so it follows automatically. After filling:

- Check contrast: `--bk-brand-ink`, `--bk-ink-body`, `--bk-ink-muted-strong`, `--bk-primary` and `--bk-accent-deep` on white and on `--bk-chalk` must each pass 4.5:1.
- Look at the gleam: `--bk-primary` to `--bk-glint` to `--bk-gleam-highlight` must read as one hue getting brighter.
- Look at dark mode (`data-bk-theme="dark"` on `<html>`): surfaces should feel like a premium dark of the primary hue, not black and not saturated.

## Step 3. Choose the register and the format

Registers set how much the page moves (`data-bk-register` on a container):

| Register | Where | Motion |
|---|---|---|
| `story` | Website heroes and sections | Full: entrances, gleam, glows, marquee |
| `brief` | Briefs, one-pagers, case stories, proposals | Entrances and gleam, quieter loops |
| `data` | Dashboards, reports, app screens | State changes only, 200 to 300 ms, gleam off |

Formats are described in `docs/09_BRIEFS.md` (single scroll, tabbed, formal, deck) and `docs/10_WEBSITES.md`.

## Step 4. Assemble

Load order in a page:

1. Fonts of the target brand (self-host or a font service). Embed them (base64 woff2) when the page sits behind a password gate so they load after unlock.
2. `code/tokens/brand-tokens.css`
3. System CSS: `code/system/css/base.css`, `layout.css`, `components/*.css`, `effects/*.css` (and `data/*.css` for numbers and charts)
4. The page layer: `code/briefs/single-scroll/page.css` (or the tabbed template's own CSS)
5. Block CSS from `code/blocks/<block>/source.css` for each block used
6. Behaviors at the end of `<body>`: `code/system/js/brand.js`, `navbar.js`, the page layer JS, block JS

Wrap the page in class `bk` (`<body class="bk">`) and set `<html data-bk-theme="light" data-layout="ambient" data-bg="chalk">` for briefs.

## Step 5. Write the copy into the blocks

The blocks hold placeholder text of the same length as the original. Replace it with real copy of a similar length, so card rows stay aligned. Keep the copy rules that shape layout (doc 04): last line of any heading or paragraph carries at least three words, titles fit in two lines, card titles in a group share one line count.

## Step 6. QA and deliver

Run `docs/13_QA_CHECKLIST.md`. Check both themes, both widths, reduced motion, and that nothing animates before it is in view.

## When the brand already has a design system

Keep its tokens and its logo rules; map them into the swap layer. Where the brand's own rules conflict with this package on **structure or motion**, ask the user which wins. Where they conflict on **color or type**, the brand wins.
