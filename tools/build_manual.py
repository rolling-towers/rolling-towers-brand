#!/usr/bin/env python3
"""Build the Rolling Towers brand manual from the style kit, the tokens and the logos.

kit/ (as received) + tokens/rolling-towers.json + identity/svg + manual/src
  -> manual/brand-tokens.css   the kit's token file, filled
  -> manual/starter-page.html  the kit's starter page with our tokens, logo and font
  -> manual/index.html         the manual, one self-contained file
Run: python3 tools/build_manual.py (after tools/build.py)
"""
import base64, html, json, pathlib, re, urllib.parse
root = pathlib.Path(__file__).resolve().parent.parent
src, kit = root / 'manual/src', root / 'kit'
read = lambda p: (root / p).read_text()
t = {r['role']: r for r in json.loads(read('tokens/rolling-towers.json'))['roles']}
idn = json.loads(read('identity/tokens.json'))['color']
content = json.loads((src / 'content.json').read_text())
v = lambda role: t[role]['value']

# kit token -> role in tokens/rolling-towers.json
COLORS = [('primary', 'primary', 'Deep moss', 'Buttons, links, active states'), ('ink', 'brand-ink', 'Walnut', 'Titles'),
          ('accent', 'accent', 'Second color', 'Live dots, progress, second light'), ('accent-2', 'accent-2', 'Third color', 'One card, one glow, used rarely'),
          ('neutral', 'ink-body', 'Walnut gray', 'Reading text, lines'), ('page', 'chalk', 'Cream paper', 'Background'),
          ('night', 'dark', 'Soil', 'Dark mode and dark bands'), ('warn', 'warn', 'Warning', 'Needs attention'), ('danger', 'bad', 'Danger', 'Errors and risk only')]
FONTS = [('head', 'font-head'), ('text', 'font-text'), ('mono', 'font-mono'), ('quote', 'font-quote')]
css = ['/* Rolling Towers values for the style kit. Built by tools/build_manual.py from tokens/rolling-towers.json. Do not edit by hand. */', ':root {']
css += [f"  --brand-{k}: {v(r)}; /* {t[r]['status']} */" for k, r, _, _ in COLORS]
css += [f"  --brand-font-{k}: {v(r)};" for k, r in FONTS]
css += ['}', '/* Identity colors that the kit would otherwise calculate. The longer selectors win over the kit, which loads later. */',
        f"html:root {{ --bk-glow: {v('glint')}; }}",
        "html:root:not([data-theme=\"dark\"]) { --bk-tint-1: color-mix(in oklab, var(--brand-primary) 9%, var(--brand-page)); --bk-tint-2: color-mix(in oklab, var(--brand-accent) 10%, var(--brand-page)); --bk-tint-3: color-mix(in oklab, var(--brand-accent-2) 11%, var(--brand-page)); }",
        f"html[data-theme=\"dark\"], .bk .bk-deep {{ --bk-title: {idn['dark']['neutral']}; --bk-link: {idn['dark']['accent']}; }}", '']
tokens_css = '\n'.join(css)
(root / 'manual/brand-tokens.css').write_text(tokens_css)

# logos as CSS variables, so each file is embedded once
def uri(name): return 'url("data:image/svg+xml,' + urllib.parse.quote(read(f'identity/svg/{name}.svg')) + '")'
def ratio(name):
    w, h = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', read(f'identity/svg/{name}.svg')).groups(); return f'{w}/{h}'
logos = {'lock-light': 'lockup-horizontal-light', 'lock-dark': 'lockup-horizontal-dark', 'stack-light': 'lockup-stacked-light', 'sym-light': 'symbol-light',
         'sym-dark': 'symbol-dark', 'sym-dark-bg': 'symbol-dark-on-bg', 'sym-walnut': 'symbol-mono-walnut', 'mono-light': 'monogram-rt-light'}
logo_css = ':root{' + ''.join(f'--rt-{k}:{uri(f)};' for k, f in logos.items()) + f"--rt-stack-ratio:{ratio('lockup-stacked-light')};--rt-mono-ratio:{ratio('monogram-rt-light')};" \
    + f"--rt-moss:{idn['light']['accent']};--rt-moss-light:{idn['dark']['accent']};--rt-walnut:{idn['light']['neutral']};--rt-cream:{idn['dark']['neutral']};--rt-paper:{idn['light']['background']};--rt-paper-line:{v('line-strong')};--rt-body:{v('ink-body')}}}"
b64 = lambda p: base64.b64encode((src / 'fonts' / p).read_bytes()).decode()
face = lambda fam, f, w: f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(f)}) format("woff2")}}'
fonts_css = face('Work Sans', 'work-sans-latin-wght-normal.woff2', '100 900') + face('Caveat', 'caveat-latin-wght-normal.woff2', '400 700')

# generated blocks
def lum(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]; c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def cr(a, b): x, y = sorted([lum(a), lum(b)], reverse=True); return (x + .05) / (y + .05)
def rgb(h): return ', '.join(str(int(h[i:i+2], 16)) for i in (1, 3, 5))
def swatch(bg, name, value, status, use, key=None):
    ok = status.startswith('approved'); hexa = f'<span data-hex="{key}">{value}</span>' if key else value
    return f'<div><i style="background:{bg}"></i><b>{name}</b><code>{hexa}' + ('' if key in ('accent', 'accent-2') else f'<br>RGB {rgb(value)}') + f'</code><p>{use}</p><span class="rt-st{"" if ok else " p"}">{"Approved" if ok else "Proposed"}</span></div>'
approved = ''.join(swatch(c, n, c, 'approved', u) for n, c, u in [
    ('Deep moss', idn['light']['accent'], 'Accent on light: the top tower, buttons, links'), ('Walnut', idn['light']['neutral'], 'Logo and titles on light'),
    ('Cream paper', idn['light']['background'], 'Page on light'), ('Moss', idn['dark']['accent'], 'Accent on dark, and the glow in gradients'),
    ('Cream', idn['dark']['neutral'], 'Logo and titles on dark'), ('Soil', idn['dark']['background'], 'Page on dark, dark bands')])
proposed = ''.join(swatch(f'var(--brand-{k})', n, v(r), t[r]['status'], u, k) for k, r, n, u in COLORS if not t[r]['status'].startswith('approved'))
derived = ''.join(f'<span><i style="background:var(--bk-{k})"></i>--bk-{k}</span>' for k in 'primary-light primary-deep glow tint-1 tint-2 tint-3 meta line line-strong accent-text card'.split())
page, soil = v('chalk'), v('dark')
pairs = [('Walnut on cream', v('brand-ink'), page, 'Titles'), ('Walnut gray on cream', v('ink-body'), page, 'Reading text'), ('Deep moss on cream', v('primary'), page, 'Links'),
         ('White on deep moss', '#FFFFFF', v('primary'), 'Buttons'), ('Cream on soil', idn['dark']['neutral'], soil, 'Titles at night'), ('Moss on soil', idn['dark']['accent'], soil, 'Links at night'),
         ('Warning on cream', v('warn'), page, 'Notes'), ('Danger on cream', v('bad'), page, 'Errors'), ('Teal moss on cream', v('accent'), page, 'Fills and icons; small text uses the darker mix'), ('Warm ochre on cream', v('accent-2'), page, 'Fills and icons; small text uses the darker mix')]
contrast = ''.join(f'<tr><td>{n}</td><td>{cr(a, b):.2f} to 1</td><td>{u}</td></tr>' for n, a, b, u in pairs)
opts = {n: {k: v(r[1:]) for k, r in o.items()} for n, o in content['options'].items()}
decs = ''
for i, d in enumerate(content['decisions']):
    o = ''.join(f'<label class="o" for="d-{d["id"]}-{k}"><input type="radio" name="{d["id"]}" id="d-{d["id"]}-{k}" value="{k}" data-say="{html.escape(say)}"{" checked" if j == 0 else ""}><span>{a}<small>{b}</small></span></label>' for j, (k, a, b, say) in enumerate(d['options']))
    decs += f'<fieldset data-name="{d["name"]}"><legend>{d["title"]}</legend><p>{d["why"]}</p><div>{o}</div></fieldset>'

CHAPTERS = [('scope', 'General'), ('logo', 'Logo'), ('color', 'Color'), ('type', 'Type'), ('voice', 'Voice'), ('gradients', 'Light and color'), ('glass', 'Glass'), ('motion', 'Motion'), ('components', 'Parts'), ('in-use', 'In use'), ('decisions', 'Decisions')]

# the kit's manual: reuse its live chapters as they are
m = (kit / 'brand-manual.html').read_text()
body = m[m.index('<main'):m.index('</main>')]
secs = re.split(r'(?=<section\b)', body)[1:]
def sec(i): r = [s for s in secs if re.match(rf'<section[^>]*id="{i}"', s)]; assert len(r) == 1, i; return r[0]
i0 = secs.index(sec('shape')); i1 = secs.index(sec('rules'))
effects = ''.join(secs[i0:i1]); rules = sec('rules')
assert 'data-m-tokens' not in effects + rules
over = (src / 'overrides.css').read_text()
(root / 'manual/brand-overrides.css').write_text(over)
def swap(i, pairs):
    """Update one kit chapter so its text and code match our overrides."""
    global effects
    a = effects.rindex('<article', 0, effects.index(f'id="{i}"') + 1); b = effects.index('</article>', a); x = effects[a:b]
    for old, new in pairs: assert x.count(old) == 1, (i, old); x = x.replace(old, new)
    effects = effects[:a] + x + effects[b:]
block = lambda start, end: over[over.index(start):over.index(end)].strip()
tile_css = block('.bk .bk-tile {', '/* Use with'); quiet_css = block('.bk .bk-current.bk-quiet {', '[data-theme="dark"] .bk .bk-current')
pre = lambda label, code: f'<div class="m-pre"><button class="m-copy" type="button">Copy {label}</button><pre tabindex="0"><code>{html.escape(code)}</code></pre></div>'
swap('fx-color-tile', [('A light in the corner moves toward the center under the pointer and the shadow takes the color of the tile.', 'A wide, faint light rests in one corner and drifts a little under the pointer.'),
    ('22% to 7% of the color', '15% to 6% of the color'), ('34% of the color, moves in 900 ms', '15% of the color, wider than the tile, moves in 900 ms'), ('colored shadow at 48%', 'colored shadow at 34%')])
a = effects.index('id="fx-color-tile"'); a = effects.index('Copy CSS', a); a = effects.rindex('<div class="m-pre">', 0, a); b = effects.index('</details>', a)
effects = effects[:a] + pre('CSS, added to the kit', tile_css) + effects[b:]
swap('fx-glass-panel', [('white at 58%, dark mode 7%', 'white at 46%, dark mode 5%')])
i = effects.index('id="fx-ripple-field"'); a = effects.rindex('<article', 0, i); b = effects.index('</article>', a)
btn = re.search(r'<button class="bk-btn primary".*?</button>', effects[a:b], re.S).group(0)
effects = effects[:a] + f'''<article class="m-ef wide" id="fx-quiet-current"><div class="m-stage flush"><div class="m-fill bk-current bk-quiet m-tallbox"><div class="m-center"><h3 class="m-big">One promise, one action</h3>{btn}</div></div></div><header><h3>Quiet current</h3></header><p>Closing block with text only. The living current runs behind the words, so faint that it reads as moving light. It fades out before the top and bottom edges.</p><dl class="m-vals"><dt>Strength</dt><dd>26% of the full current, 30% at night</dd><dt>Edges</dt><dd>fade over the first and last 32%</dd><dt>Speed</dt><dd>one sway in about 12 s</dd><dt>Limit</dt><dd>one on a page, and never beside the full current</dd></dl><details class="m-code"><summary>Code</summary>''' + pre('HTML', '<div class="bk-current bk-quiet">\n  <h2>One promise, one action</h2>\n</div>') + pre('CSS', quiet_css) + '</details>' + effects[b:]
style = m[m.index('<style>') + 7:m.index('</style>')]
kit_css = (kit / 'css/brand-system.css').read_text(); kit_js = (kit / 'js/brand-system.js').read_text()
m_css = style[style.index('/* page-only styles of the manual */'):]
arrow = '<svg class="bk-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
fill = {'@ARROW@': arrow, '@APPROVED@': approved, '@PROPOSED@': proposed, '@DERIVED@': derived, '@CONTRAST@': contrast, '@TEAL@': v('accent'), '@OCHRE@': v('accent-2'), '@LINE@': content['company_line'], '@DECISIONS@': decs,
        '@CHAPTERS@': ''.join(f'<label><input type="radio" name="chapter" id="fb-{i}" value="{i}" data-name="{n}"{" checked" if k == 0 else ""}><span>{n}</span></label>' for k, (i, n) in enumerate(CHAPTERS))}
def part(n):
    s = (src / n).read_text()
    for k, x in fill.items(): s = s.replace(k, x)
    return s
links = ''.join(f'<a href="#{a}">{b}</a>' for a, b in [('logo', 'Logo'), ('color', 'Color'), ('type', 'Type'), ('voice', 'Voice'), ('gradients', 'Light'), ('glass', 'Glass'), ('motion', 'Motion'), ('components', 'Parts'), ('in-use', 'In use'), ('rules', 'Rules'), ('decisions', 'Decisions'), ('feedback', 'Feedback')])
go = re.search(r'<button class="m-round" id="m-go".*?</button>', m, re.S).group(0)
th = re.search(r'<button class="m-round" type="button" data-bk-theme.*?</button>', m, re.S).group(0)
nav = f'<nav class="bk-nav" id="m-nav" aria-label="Manual"><a href="#logo" aria-label="Rolling Towers"><span class="rt-l rt-auto rt-nav"></span></a><div class="bk-nav-links">{links}</div><div class="m-end">{th}<div style="position:relative">{go}<div class="bk-menu m-sheet">{links}</div></div></div></nav>'
keep = (src / 'keep-fields.html').read_text()
fav = 'data:image/svg+xml,' + urllib.parse.quote(read('identity/png/app-icons/favicon.svg'))
out = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rolling Towers brand manual</title>
<meta name="claude:search" content="The live Rolling Towers brand manual, also called a brand book or style guide. Shows the logo and its rules, moss and walnut colors, Work Sans type, writing voice, gradients, glass, motion, ready parts and sample applications. A last section collects five open decisions into a reply to copy. Light and dark modes.">
<meta name="robots" content="noindex"><link rel="icon" type="image/svg+xml" href="{fav}">
<style>
{fonts_css}
{tokens_css}
{kit_css}
{over}
{m_css}
{logo_css}
{(src / 'page.css').read_text()}</style></head><body class="bk">
{nav}
<main>
{part('front.html')}
{effects}
{part('back.html').replace('<section class="bk-sec" id="use">', rules + '<section class="bk-sec" id="use">', 1)}
{part('feedback.html')}
</main>
<script type="application/json" id="rt-options">{json.dumps(opts)}</script>
<script>
{kit_js}
</script>
<script>BK.keep=["Rolling Towers","Work Sans"];</script>
<script>
{(src / 'page.js').read_text()}</script>
{keep}</body></html>
'''
assert not re.search(r'@[A-Z]{3,}@', out), 'unfilled placeholder'
(root / 'manual/index.html').write_text(out)

s = (kit / 'starter-page.html').read_text()
s = s.replace('href="tokens/brand-tokens.css"', 'href="brand-tokens.css"').replace('href="css/', 'href="../kit/css/').replace('src="js/', 'src="../kit/js/')
s = s.replace('<link rel="stylesheet" href="../kit/css/brand-system.css">', '<link rel="stylesheet" href="../kit/css/brand-system.css"><link rel="stylesheet" href="brand-overrides.css">')
assert s.count('bk-ripple') == 1 and 'brand-overrides' in s
s = s.replace('bk-ripple', 'bk-current bk-quiet')
s = s.replace('<!-- 1. Load the brand fonts here. 2. Fill tokens/brand-tokens.css. 3. Replace the sample text. -->', '<!-- Rolling Towers starter: tokens, logo and font are set. Replace the sample text. -->\n<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">')
n = s.count('<b style="font:700 16px var(--bk-head);color:var(--bk-title)">Logo</b>'); assert n == 1
s = s.replace('<b style="font:700 16px var(--bk-head);color:var(--bk-title)">Logo</b>', '<picture class="rt-logo"><img src="../identity/svg/lockup-horizontal-light.svg" alt="Rolling Towers" width="150"><img src="../identity/svg/lockup-horizontal-dark.svg" alt="" width="150"></picture>')
s = s.replace('<style>', '<style>.rt-logo img+img,[data-theme=dark] .rt-logo img:first-child{display:none}[data-theme=dark] .rt-logo img+img{display:block}', 1)
(root / 'manual/starter-page.html').write_text(s)
print('manual', len(out) // 1024, 'KB')
