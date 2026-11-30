#!/usr/bin/env python3
"""library 121 页静态验收：模板标记、H1、正文、相对链接。"""
import re, pathlib, urllib.parse, sys
root = pathlib.Path(__file__).resolve().parent.parent
pages = sorted((root / 'library').rglob('*.html'))
bad, short, links, missing = [], [], 0, []
for p in pages:
    s = p.read_text(encoding='utf-8')
    if 'paper-library' not in s or '<h1>' not in s: bad.append(str(p.relative_to(root)))
    m = re.search(r'<article class="paper-legacy library-article">(.*?)</article>', s, re.S)
    if not m: bad.append('no-article:' + str(p.relative_to(root))); continue
    if len(m.group(1)) < 1200: short.append((str(p.relative_to(root)), len(m.group(1))))
    for h in re.findall(r'href="([^"]+)"', s):
        if not h or h.startswith(('http', '#', 'mailto:', 'javascript')): continue
        links += 1
        target = (p.parent / urllib.parse.unquote(h.split('#')[0].split('?')[0])).resolve()
        if not target.exists(): missing.append((str(p.relative_to(root)), h))
print(f'pages={len(pages)} bad={len(bad)} short={len(short)} links={links} missing={len(missing)}')
for x in bad[:8]: print('BAD', x)
for x in short[:8]: print('SHORT', x)
for x in missing[:8]: print('MISSING', x)
sys.exit(1 if bad or missing else 0)
