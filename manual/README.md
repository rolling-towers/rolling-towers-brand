# Brand manual

Version 1.1, approved 2027-01-01. `index.html` is one file that works offline. It reuses the live chapters of the style kit in `kit/` and adds ours: scope, logo, color, type, voice, applications and a feedback form.

## Change it

Edit the source, then build. Never edit the built files.

| To change | Edit |
|---|---|
| A color or font | `tokens/rolling-towers.json` |
| Text and layout of our chapters | `manual/src/front.html`, `manual/src/back.html`, `manual/src/page.css` |
| Company line | `manual/src/content.json` |

```bash
python3 tools/build.py && python3 tools/build_manual.py && python3 tools/check.py
```

## Build a page

Start from `starter-page.html`. It loads `brand-tokens.css`, then the kit's stylesheet and script. Do not load `craft/` on the same page: both use `--bk-` variables and `bk-` classes with different values.

The kit says an override can go in the token file as `:root { ... }`. That does not work, because the kit's stylesheet loads later and wins. Our overrides use longer selectors (`html:root`).

## What differs from the kit

`brand-overrides.css` (source: `src/overrides.css`, ruling R-005) loads after the kit's stylesheet and wins over `kit/DESIGN-SPEC.md`.

| Part | Kit | Rolling Towers |
|---|---|---|
| Glass fill | white 58%, night 7% | white 46%, night 5% |
| Tile light | 34%, focused | 15%, wider than the tile |
| Quotes | weight 300, 22 to 30 px | weight 400, 25 to 31 px, in Caveat |
| Closing block | ripple field of small marks | quiet living current: `bk-current bk-quiet` |

## Fonts

Work Sans and Caveat are embedded from Fontsource, SIL Open Font License 1.1. Caveat is for the words of real people only (ruling R-007).
