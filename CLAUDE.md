# Instructions for AI assistants working in the Rolling Towers brand repo

This repo is the approved Rolling Towers brand (identity and craft) and the source of truth for every page, tool and agent that uses it. Jose M. Torres is the owner and the only approver.

1. **Never invent a value.** Every color, font or rule traces to `identity/`, `craft/` or a dated ruling in `story/rulings.json`. A new derived value is marked `proposed` until Jose approves it.
2. **Edit `tokens/rolling-towers.json`, never `dist/` or `tokens/swap-layer.css`.** Run `python3 tools/build.py` then `python3 tools/check.py` before every pull request; checks must pass.
3. **The craft is fixed, the brand is swapped in.** Build pages from `craft/code/`, never from memory, and never hardcode a color or font family. Read `craft/SKILL.md` and `craft/docs/00_HOW_TO_APPLY.md` first.
4. **Logo:** use the files in `identity/` as they are. Never recolor, stretch, rotate further or add effects. No gleam or glow on the logo.
5. **Rules change only with Jose's approval.** Each approved change gets a ruling, a changelog line and a version bump. Keep old values marked `retired`.
6. **Branch, small commits, pull request.** Never push to `main`. Jose merges with "Create a merge commit".
7. **Never delete files.** Move them to `archive/` with a dated name.
8. **Rolling Towers only.** Living Balance has its own brand repo; Living Oro never appears here; the two never share customer-facing material.
9. **No secrets, client data or passwords.** This repo is public.
10. **Writing:** plain American English, no em or en dashes, U.S. time zones only.
11. **Never contact anyone** on the team's behalf.
