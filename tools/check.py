#!/usr/bin/env python3
"""Checks: every craft swap role is filled, text contrast floors pass, no em or en dashes in our own writing.
Run: python3 tools/check.py (exit 1 on failure)."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
roles = {r['role']: r['value'] for r in json.loads((root / 'tokens/rolling-towers.json').read_text())['roles']}
fail = []
need = set(re.findall(r'--bk-([a-z0-9-]+)\s*:', (root / 'craft/code/tokens/swap-layer.css').read_text()))
miss = need - set(roles)
if miss: fail.append('swap roles not filled: ' + ', '.join(sorted(miss)))
def lum(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def cr(a, b):
    x, y = sorted([lum(a), lum(b)], reverse=True); return (x + 0.05) / (y + 0.05)
for fg in ['brand-ink', 'ink-body', 'ink-muted-strong', 'primary', 'accent-deep']:
    for bg in ['#FFFFFF', roles['chalk']]:
        r = cr(roles[fg], bg)
        if r < 4.5: fail.append(f'{fg} on {bg}: {r:.2f}:1 (needs 4.5)')
for bg in [roles['dark']]:
    for fg in ['glint', 'accent-bright', 'char-brand-soft']:
        r = cr(roles[fg], bg)
        if r < 4.5: fail.append(f'{fg} on dark: {r:.2f}:1')
for p in ['README.md', 'CLAUDE.md', 'CHANGELOG.md', 'tokens/rolling-towers.json', 'story/rulings.json']:
    f = root / p
    if f.exists() and re.search('[–—]', f.read_text()): fail.append(f'em or en dash in {p}')
flat = (root / 'manual/brand-tokens.css').read_text()
for role in ['primary', 'brand-ink', 'accent', 'accent-2', 'ink-body', 'chalk', 'dark', 'warn', 'bad']:
    if roles[role] not in flat: fail.append(f'manual/brand-tokens.css is out of date: {role}. Run tools/build_manual.py')
for role in ['warn', 'bad', 'ink-body']:
    if cr(roles[role], roles['chalk']) < 4.5: fail.append(f'{role} on cream is under 4.5:1')
for p in ['manual/README.md', 'manual/index.html', 'manual/src/content.json']:
    if re.search('[\u2013\u2014]', (root / p).read_text()): fail.append(f'em or en dash in {p}')
for p in ['front.html', 'back.html', 'page.css', 'feedback.html']:
    x = [h for h in re.findall(r'#[0-9a-fA-F]{3,8}\b(?=[;\s"\'),}])', (root / 'manual/src' / p).read_text()) if h.lower() != '#fff']
    if x: fail.append(f'raw color in manual/src/{p}: {x}')
if 'proposed' in (root / 'tokens/rolling-towers.json').read_text(): print('Note: some values are still proposed')
print('\n'.join(fail) or 'All checks pass')
sys.exit(1 if fail else 0)
