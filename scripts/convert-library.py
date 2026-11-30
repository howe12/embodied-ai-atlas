#!/usr/bin/env python3
"""把 library 静态正文页批量套成像素/纸张阅读模板（保留 URL 与正文链接）。"""
import re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
pages = sorted((ROOT / 'library').rglob('*.html'))
converted = 0
for path in pages:
    s = path.read_text(encoding='utf-8')
    if 'paper-library' in s:
        continue
    m_title = re.search(r'<title>(.*?)</title>', s, re.S)
    m_h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    m_lead = re.search(r'<p class="page-lead">(.*?)</p>', s, re.S)
    m_art = re.search(r'<article class="paper-content">(.*?)</article>', s, re.S)
    if not (m_title and m_h1 and m_art):
        print('SKIP', path.relative_to(ROOT)); continue
    title = re.sub(r'<[^>]+>', '', m_title.group(1)).strip()
    h1 = re.sub(r'<[^>]+>', '', m_h1.group(1)).strip()
    lead = re.sub(r'<[^>]+>', '', m_lead.group(1)).strip() if m_lead else ''
    art = m_art.group(1)
    # source note
    m_src = re.search(r'<div class="source-note">(.*?)</div>', s, re.S)
    src = m_src.group(1).strip() if m_src else ''
    # heading toc
    heads = re.findall(r'<h2[^>]*id="([^"]+)"[^>]*>(.*?)</h2>', art, re.S)
    toc = ''.join(f'<a href="#{hid}">{re.sub("<[^>]+>","",h).strip()}</a>' for hid, h in heads[:14])
    # meta stats
    metas = re.findall(r'<span class="pm"><b>(.*?)</b>\s*(.*?)</span>', s, re.S)
    stats = ''.join(f'<div><b>{re.sub("<[^>]+>","",a).strip()}</b>{re.sub("<[^>]+>","",b).strip()}</div>' for a, b in metas[:3])
    page = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="description" content="{lead[:120]}">
<link rel="stylesheet" href="../../assets/pixel/pixel.css"></head>
<body class="content-body paper-library">
<header class="content-top" id="pixelHeader"></header>
<main class="content-page">
  <section class="page-head"><div><p class="eyebrow">LIBRARY / {path.parent.name.upper()}</p><h1>{h1}</h1><p>{lead}</p></div><div class="page-stats">{stats}</div></section>
  <nav class="paper-toc" aria-label="本页目录">{toc}</nav>
  {f'<div class="source-note">{src}</div>' if src else ''}
  <article class="paper-legacy library-article">{art}</article>
  <footer class="content-foot" id="pixelFooter"></footer>
</main>
<script src="../../assets/pixel/shell.js"></script>
<script>PixelShell.mount(null, '../../');</script>
<script src="../../assets/pixel/nav.js"></script>
</body></html>'''
    path.write_text(page, encoding='utf-8')
    converted += 1
print('converted', converted, 'of', len(pages))
