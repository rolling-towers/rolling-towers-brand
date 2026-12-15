#!/usr/bin/env python3
"""Build the Rolling Towers brand files.

tokens/rolling-towers.json  ->  tokens/swap-layer.css  (the filled swap layer)
                            ->  dist/rolling-towers-brand.css  (swap layer + the craft's derived tokens)
                            ->  dist/tokens.flat.json  (for scripts and agents)
                            ->  explorer/index.html  (see every value)
Run: python3 tools/build.py
"""
import json, html, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
t = json.loads((root / 'tokens/rolling-towers.json').read_text())
roles = t['roles']

lines = ['/* Rolling Towers swap layer, built from tokens/rolling-towers.json. Do not edit by hand. */', ':root {']
for r in roles:
    lines.append(f"  {r['css']}: {r['value']}; /* {r['status']}: {r['origin']} */")
lines.append('}')
swap = '\n'.join(lines) + '\n'
(root / 'tokens/swap-layer.css').write_text(swap)

derived = (root / 'craft/code/tokens/derived-tokens.css').read_text()
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/rolling-towers-brand.css').write_text(
    f"/* Rolling Towers brand {t['version']} ({t['date']}): swap layer + General Branding Package derived tokens. Built, do not edit. */\n"
    + swap + '\n' + derived)
(root / 'dist/tokens.flat.json').write_text(json.dumps(roles, indent=2, ensure_ascii=False))

# Explorer page
symbol = (root / 'identity/svg/symbol-light.svg').read_text()
lock = (root / 'identity/svg/lockup-horizontal-light.svg').read_text()
lockd = (root / 'identity/svg/lockup-horizontal-dark.svg').read_text()
rul = json.loads((root / 'story/rulings.json').read_text())
sw = ''.join(
    f"<div class=sw><i style=\"background:{html.escape(r['value'])}\"></i><b>{r['role']}</b><code>{html.escape(r['value'])}</code><span class=\"st {r['status'].split()[0]}\">{html.escape(r['status'])}</span><small>{html.escape(r['origin'])}</small></div>"
    for r in roles if r['value'].startswith('#'))
fonts = ''.join(f"<div class=sw><b>{r['role']}</b><code>{html.escape(r['value'])}</code><span class=\"st {r['status'].split()[0]}\">{html.escape(r['status'])}</span><small>{html.escape(r['origin'])}</small></div>" for r in roles if r['role'].startswith('font'))
rl = ''.join(f"<li><b>{x['id']} · {x['date']} · {x['status']}</b> {html.escape(x['ruling'])}</li>" for x in rul)
page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rolling Towers brand {t['version']}</title>
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>{swap}
body{{margin:0;background:var(--bk-chalk);color:var(--bk-ink-body);font:16px/1.6 var(--bk-font-text)}}
.w{{max-width:1140px;margin:0 auto;padding:40px 22px}}h1,h2{{color:var(--bk-brand-ink);font-family:var(--bk-font-head);letter-spacing:-.015em}}
h1{{font-size:44px;margin:0 0 8px}}h2{{font-size:26px;margin:48px 0 16px}}
.logos{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}}
.logos div{{border-radius:22px;padding:28px;display:grid;place-items:center;min-height:150px}}.logos svg{{max-width:100%;height:auto;max-height:90px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}}
.sw{{background:#fff;border:1px solid var(--bk-line);border-radius:16px;padding:14px;display:grid;gap:4px}}
.sw i{{height:56px;border-radius:12px;border:1px solid var(--bk-line)}}.sw code{{font-size:13px}}.sw small{{color:var(--bk-ink-muted-strong);font-size:13px}}
.st{{font-size:12px;font-weight:600;border-radius:99px;padding:2px 9px;justify-self:start;background:var(--bk-soft)}}.st.approved{{color:var(--bk-primary-deep)}}
li{{margin-bottom:10px}}
</style></head><body><div class=w>
<h1>Rolling Towers brand {t['version']}</h1><p>{html.escape(t['note'])}</p>
<h2>Logo</h2><div class=logos><div style="background:#fff">{symbol}</div><div style="background:var(--bk-chalk);border:1px solid var(--bk-line)">{lock}</div><div style="background:var(--bk-dark)">{lockd}</div></div>
<h2>Colors</h2><div class=grid>{sw}</div>
<h2>Fonts</h2><div class=grid>{fonts}</div>
<h2>Rulings</h2><ul>{rl}</ul>
<p>Craft (layout, glass, motion, components, briefs): <code>craft/</code>. Start with <code>craft/README.md</code>.</p>
</div></body></html>"""
(root / 'explorer').mkdir(exist_ok=True)
(root / 'explorer/index.html').write_text(page)
print('built', len(roles), 'roles')
