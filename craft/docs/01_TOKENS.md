# 01 · Tokens: the swap layer

Only fonts and colors are swapped. Sizes, radii, spacing, shadows' shape, motion timings and easings are fixed values of the craft and live in `code/tokens/derived-tokens.css`.

Files:
- `code/tokens/swap-layer.css`: fill this. About 40 values.
- `code/tokens/derived-tokens.css`: everything else, expressed as `var(--bk-role)` or `color-mix(in srgb, var(--bk-role) N%, white|black|transparent)`. Do not edit unless a derived value needs a manual override.
- `code/tokens/brand-tokens.css`: both files concatenated; link this one.

## 1. Font roles

| Token | Used for | Pick |
|---|---|---|
| `--bk-font-head` | h1 to h4, eyebrows, labels, buttons, chips, tabs, nav, figures and stat numbers (with tabular numerals) | Geometric or neo-grotesque display sans with 500, 600, 700, 800 |
| `--bk-font-text` | Paragraphs, lists, captions, form text | Rounded or humanist sans, 400 and 600 (700 for bold) |
| `--bk-font-mono` | Small counters, axis ticks, timestamps, sources, day counters | Clean monospace, 500 to 600 |
| `--bk-font-quote` | Real quotes from real people only | Legible handwritten face, regular weight, about 19 to 23 px |

The pairing principle: a heavy, geometric voice for structure and a soft, friendly voice for reading. If the target brand has only one family, use it for both roles and create contrast with weight (800 for titles, 400 for body).

## 2. Color roles

| Role | What it does | How to pick it from a palette |
|---|---|---|
| `--bk-primary` | Dominant brand color: links, system button, active nav pill, gleam base, the brand's own data | Strongest brand color with 4.5:1 on white |
| `--bk-primary-light` | Top of the pill button gradient | Primary, about 10% lighter |
| `--bk-primary-deep` | Bottom of the pill button gradient | Primary, about 15% darker |
| `--bk-brand-ink` | **All titles**, button hover | A deep version of the brand hue (indigo-like for a blue brand). Never pure black. Not darker than about #2B3245 by luminance |
| `--bk-glint` | Gleam band edges, glows, dark mode links | Light, airy, more saturated version of primary |
| `--bk-gleam-highlight` | Bright center of the gleam sweep | Near-white with a whisper of primary |
| `--bk-accent` | Success, "live" dots, focus ring, featured borders, progress lines | Second brand color, ideally a green-teal |
| `--bk-accent-deep` | Small accent text | Accent darkened to 4.5:1 on white |
| `--bk-accent-bright` | Accent on dark surfaces, focus ring on dark | Accent lifted toward mint |
| `--bk-accent-2` | One measure or character, ambient glows | Third color, used rarely |
| `--bk-ink-deepest` | Map ink, the "today" marker | Primary hue at about 12% lightness |
| `--bk-dark` | Dark page, dark cinematic hero panel | Primary hue, saturation about 45%, lightness 8 to 10% |
| `--bk-chalk` | Page background of briefs and decks | Warm near-white (#FBFAF8 family). Only the page; panels and cards stay white |
| `--bk-paper`, `--bk-soft` | Tint panels, chip and tab tracks | Primary at 3 to 5% over white |
| `--bk-line`, `--bk-line-strong` | Hairline borders, hover borders | Cool or warm gray matching the primary's temperature |
| `--bk-ink-body` | Body text | Dark gray tinted toward primary, 4.5:1 or more |
| `--bk-ink-muted` | Marks and text 18 px and larger | Mid gray |
| `--bk-ink-muted-strong` | Small muted text | Darker mid gray, 4.5:1 |
| `--bk-ink-chart` | Chart axes, crosshairs, chart labels | Neutral slate, never a measure color |
| `--bk-warn`, `--bk-bad` | Warning; negative only | Muted, not alarming. Red never decorates |

**Text gray floor (light mode):** only three text grays: body, secondary, caption. Nothing lighter than the caption gray is ever used for text.

## 3. Deriving what the brand does not define

- Tints: `color-mix(in srgb, var(--bk-primary) 5%, white)` and similar (already done in derived tokens).
- Neutrals from a brand with only a primary: take the primary hue, saturation 10 to 20%; lightness 30% (body), 45% (muted strong), 52% (muted), 85% (line strong), 92% (line), 96% (soft), 97.5% (paper).
- Dark theme: the derived file maps every dark value to the swap roles. Rules behind it: page = dark; cards about 5% lighter than page; lines are white at 12%; text white, body text at about 80% lightness; links become glint; primary buttons become primary lifted (the brand-soft color) with white text; accent text becomes accent-bright; shadows pure black at 28 to 45%.

## 4. Characters (recurring entities)

A character is anything that recurs across the brand's world and must be recognized instantly: the brand itself, its customers or locations, its partners, a third party it works with, partner sub types. Each character gets:

- one **strong** color (icons, borders, large figures), a **soft** color (icons and borders on dark), a **tint** (tile and card backgrounds), a **text** ink that passes 4.5:1;
- one **icon** (a line icon from one family, for example Lucide);
- one **label**.

Rules:
- Color never travels alone. Always color plus icon plus label.
- A character keeps its color and icon everywhere: hero chips, selectors, cards, diagram nodes, form chips, charts, footers. Never repaint a character to match a section's theme.
- On light surfaces: strong color on its tint. On dark surfaces: soft color, with a 16% tint of itself.
- New character: give it a color and an icon before it appears anywhere.

Tokens: `--bk-char-brand-*`, `--bk-char-a-*`, `--bk-char-b-*`, `--bk-char-c-*`, `--bk-char-sub-1..4-*`. Use them with `data-bk-character="brand|a|b|c"` on a card, chip or tile; `effects/tint-gradient.css` sets `--bk-card-tint`, `--bk-icon-tint`, `--bk-icon-color`, `--bk-chip-tint` from it.

Reference (what the original used, for intent only): brand = primary blue; A (venues) = periwinkle; B (partners) = mint green; C (mobile networks) = sky cyan, represented by towers; sub types in quieter tones of those hues plus one warm ochre.

## 5. Measures (numbers the brand reports)

Numbers are characters too: each measure has one color, one icon, one label, and one "personality" sentence, the same in a page, a report and an app. Tokens `--bk-measure-<name>-strong|text|soft|tint`, attribute `data-bk-measure="volume|activity|reach|value|places"`. See `docs/12_DATA_VIEWS.md`.

## 6. Brand colors are for the brand

The brand's own colors are reserved for the brand's own figures, steps and message. Facts about others (third parties, market data, other brands) use a separate neutral professional palette (slates, the chart ink), so the reader never confuses someone else's number with the brand's.

## 7. Fixed values (not swapped)

| Group | Values |
|---|---|
| Radii | xs 4, sm 8, button 10, md 12, lg 16, xl 22, panel 28, pill 999 px |
| Spacing | 4, 8, 12, 16, 22, 28, 40, 56, 64 px; section 72 px (brief 56); gutter 20; inset clamp(10px, 1.6vw, 22px) |
| Containers | web 1320 px, brief 1140 px, prose 62ch, nav height 68 px |
| Type sizes | h1 clamp(32px, 4.65vw, 54px), h2 clamp(25px, 3.07vw, 37px), h3 18, stat 46, lead 18, body 17 (brief 16), small 15, caption 13, micro 11 |
| Leading | h1 1.08, h2 1.15, h3 1.3, body 1.6 |
| Tracking | headings -0.015em, eyebrow 0.16em, label 0.1em, mono 0.06em |
| Motion | fast 200, base 250, slow 350, words 900, enter 1000 ms; gleam 7 s; marquee 34 s; ease-out cubic-bezier(.2,.7,.2,1); glide cubic-bezier(.3,.7,.2,1); spring cubic-bezier(.3,1.5,.5,1); rise 34 px with 6 px blur; words 0.55em with 4 px blur; hover lift 2 px |
| Shadows (shape) | soft 0 4px 16px (primary at 7%); lift 0 14px 46px (primary at 12%); button 0 8px 22px (primary at 25%); glass 0 24px 60px (primary at 14%) plus inset 0 1px 0 white at 90% |
| Focus | 3 px solid accent ring, 3 px offset (accent-bright on dark) |
| Breakpoints | 560, 760, 1000, 1320 px |
