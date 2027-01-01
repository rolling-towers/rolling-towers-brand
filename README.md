# Rolling Towers brand

Version 1.0.0, 2026-12-14. The source of truth for how Rolling Towers looks: the logo, colors and font (the **identity**), and the way we build pages, briefs and websites with them (the **craft**). Every Rolling Towers page, brief, hub screen, report and AI agent should read from here. When a document and this repo disagree, this repo wins.

Owner and only approver: Jose M. Torres. Anyone on the team can read it, comment and propose changes.

This repo covers Rolling Towers Inc., the umbrella company: internal tools (hub, Karma, Lienzo), company documents, Journey (our Amazon market entry service) and other house-level material. Living Balance has its own brand repo (`rolling-towers/brand`). Living Oro is never part of this one.

## For the team

**The identity (approved 2026-11-29, "Moss and walnut")**

| What | Light backgrounds | Dark backgrounds |
|---|---|---|
| Accent (top tower, the r and t) | Deep moss `#4E7A3A` | Moss `#93C46E` |
| Neutral (towers, letters, titles) | Walnut `#3B2A1E` | Cream `#F2EBDD` |
| Background | Cream paper `#F7F2E8` | Soil `#16130F` |
| Font | Work Sans (wordmark 500, lowercase) | |

Logo files: [`identity/`](identity) (vectors in `svg/`, images in `png/`, favicons in `png/app-icons/`). Logo rules: [`identity/README.md`](identity/README.md).

**The craft.** [`craft/`](craft) is the General Branding Package v1.0: layout, glass, motion, components, heroes, briefs (single scroll and tabbed), websites and the QA checklist. It carries no colors or fonts of its own; it reads ours through the swap layer.

**The manual (draft for 1.1).** Open [`manual/index.html`](manual/index.html): the full brand on one live page, ending with the decisions still open. How it is built: [`manual/README.md`](manual/README.md).

**See it.** Open `explorer/index.html` in a browser: logos, every color with where it came from, fonts and the rulings.

**Ask for a change.** Open an issue or a pull request with the new value, the reason and a screenshot. Jose decides.

## For builders and agents

```bash
python3 tools/build.py   # tokens/rolling-towers.json -> tokens/swap-layer.css, dist/, explorer/
python3 tools/build_manual.py   # kit/ + tokens + identity -> manual/
python3 tools/check.py   # every role filled, contrast floors, no em or en dashes
```

On a new page, copy `manual/starter-page.html`, or load:

```html
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="manual/brand-tokens.css">
<link rel="stylesheet" href="kit/css/brand-system.css">
<link rel="stylesheet" href="manual/brand-overrides.css">
<body class="bk">
  <script src="kit/js/brand-system.js"></script>
</body>
```

Pages already built on the December craft package keep using `dist/rolling-towers-brand.css` and `craft/`. Never load both on one page.

Scripts and agents read `dist/tokens.flat.json`: role, CSS variable, value, status (`approved` from the identity, `proposed` when derived or a craft default) and origin.

## Map

| Path | What |
|---|---|
| `identity/` | v1.0 logo pack as approved: `tokens.json`, `svg/`, `png/`, `README.md` |
| `tokens/rolling-towers.json` | **Edit this.** Every swap role with value, status and origin |
| `tokens/swap-layer.css` | Built from the JSON |
| `dist/` | Built: `rolling-towers-brand.css`, `tokens.flat.json` |
| `craft/` | General Branding Package v1.0, unchanged as received |
| `kit/` | White-label style kit, unchanged as received 2027-01-01 (proposed, R-004) |
| `manual/` | Built: `index.html`, `brand-tokens.css`, `brand-overrides.css`, `starter-page.html`. Edit `manual/src/` |
| `story/rulings.json` | Every decision, dated, with status |
| `archive/v0.1-2026-11-14/` | The retired v0.1 identity (ink and blue pinwheel) |
| `explorer/index.html` | Built: the brand on one page |
| `tools/` | Build and check |

## Open decisions for Jose

1. Approve the craft (ruling R-003).
2. Approve the derived roles marked `proposed` in `tokens/rolling-towers.json`, chiefly the second color (teal moss `#367D65`, since the identity has one hue) and the warm ochre `#9B6B3B`.
3. A quote face (the craft asks for a handwritten face for real quotes). Work Sans until then.
4. Walnut titles are slightly darker than the craft's ceiling for title ink. The identity wins on color; confirm.
5. Approve the company line and writing habits in the manual's voice section. They are drafts.

Also to do: a trademark search for the name and symbol, listed in the v0.1 notes as due before external use, and print values for the colors.
