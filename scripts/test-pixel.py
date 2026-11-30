#!/usr/bin/env python3
"""像素页产品自检：功能、数量、响应式、键盘、错误。用法：
BASE_URL=http://127.0.0.1:8137 python3 scripts/test-pixel.py
"""
import asyncio, os, re, sys
from playwright.async_api import async_playwright

BASE = os.environ.get('BASE_URL', 'http://127.0.0.1:8137').rstrip('/')
PAGES = [
    ('index.html', '.folder', 6),
    ('embodied.html', '#sections .p-card', 6),
    ('concepts.html', '.p-card', 32),
    ('interpretations.html', '.obs-card', 83),
    ('data.html', '.method-card', 9),
    ('learn.html', '.course-card', 22),
    ('capability.html', '.form-card', 9),
    ('models.html', '.form-card', 26),
    ('playbook.html', '.form-card', 9),
    ('routes.html', '.route-card', 8),
    ('vla.html', '.paper-card', 55),
    ('wam.html', '.paper-card', 33),
    ('route-action.html', '.phase', 5),
    ('route-architecture.html', '.phase', 5),
    ('route-training.html', '.phase', 6),
    ('route-realtime.html', '.phase', 6),
    ('catalog.html', '.catalog-item', 25),
    ('about.html', '.tl-item', 12),
    ('graph.html', '.graph-shell', None),
    ('space.html', '.space-stage', None),
    ('library/vla/rt1.html', '.library-article', None),
    ('library/vla/timeline.html', '.library-article', None),
    ('library/vla/glossary.html', '.library-article', None),
    ('library/wam/lapa.html', '.library-article', None),
    ('companies.html', '.p-card', 59),
    ('benchmarks.html', '.p-table tbody tr', 21),
    ('leaderboard.html', '.p-table tbody tr', 27),
    ('feed.html', '.p-card', 40),
    ('archive.html', '.p-card', None),
]

async def check(page, path, sel, count):
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    r = await page.goto(f'{BASE}/{path}', wait_until='domcontentloaded', timeout=30000)
    await page.wait_for_timeout(500)
    title = await page.title()
    n = await page.locator(sel).count()
    overflow = await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
    problems = []
    if not r or r.status >= 400: problems.append(f'HTTP {r.status if r else "?"}')
    if count is not None and n != count: problems.append(f'count {n} != {count}')
    if overflow: problems.append('horizontal overflow')
    if errs: problems.append('JS: ' + errs[0][:80])
    if not title: problems.append('no title')
    a11y = await page.evaluate('''() => {
      const bad = [];
      document.querySelectorAll('button').forEach((b) => { if (!(b.innerText.trim() || b.getAttribute('aria-label'))) bad.push('button'); });
      document.querySelectorAll('input').forEach((i) => { if (!(i.getAttribute('aria-label') || (i.labels && i.labels.length))) bad.push('input'); });
      const h1 = document.querySelectorAll('h1').length;
      if (h1 > 1) bad.push('h1=' + h1);
      return bad;
    }''')
    if a11y: problems.append('a11y: ' + ','.join(a11y))
    perf = await page.evaluate("performance.getEntriesByType('navigation')[0]?.duration || 0")
    if perf > 3000: problems.append(f'slow {int(perf)}ms')
    return problems

def link_check():
    pages = [p for p, _, _ in PAGES] + ['embodied.html', 'concepts.html', 'interpretations.html']
    bad = []
    for p in pages:
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        for h in re.findall(r'href="([^"]+)"', s):
            if not h or h.startswith(('http', '#', 'mailto:', 'javascript')): continue
            path = h.split('?')[0].split('#')[0]
            target = os.path.normpath(os.path.join(os.path.dirname(p), path)) if not path.startswith('/') else path.lstrip('/')
            if path and not os.path.exists(target): bad.append((p, h))
    print('LINKS', 'PASS' if not bad else f'{len(bad)} missing')
    for b in bad[:8]: print('  missing', b)
    return len(bad)

async def main():
    bad = link_check()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        # desktop + mobile overflow
        for path, sel, count in PAGES:
            for w, h in [(1440, 900), (390, 844)]:
                pg = await b.new_page(viewport={'width': w, 'height': h}, has_touch=(w == 390))
                probs = await check(pg, path, sel, count if w == 1440 else None)
                if w == 390:
                    probs = [x for x in probs if 'count' not in x]
                if w == 390:
                    # mobile nav + touch targets
                    small = await pg.evaluate('''() => [...document.querySelectorAll('.nav-toggle,.chip-pixel,.search-pixel,.close,.deck-arrow')]
                      .filter(e => e.offsetParent !== null).map(e => { const r = e.getBoundingClientRect(); return [e.className, r.width, r.height]; })
                      .filter(([, w, h]) => w < 40 || h < 40)''')
                    if small: probs.append('touch ' + str(small[:2]))
                    if await pg.locator('.nav-toggle').count():
                        await pg.locator('.nav-toggle').click(); await pg.wait_for_timeout(150)
                        if not await pg.evaluate("document.querySelector('header.nav-open') && [...document.querySelectorAll('header.nav-open nav a')].filter(a=>a.offsetParent).length >= 4"):
                            probs.append('mobile menu')
                        await pg.locator('.nav-toggle').click()
                    if path in ('benchmarks.html', 'leaderboard.html'):
                        if await pg.evaluate("getComputedStyle(document.querySelector('.p-table')).display") != 'block':
                            probs.append('table not cards')
                state = 'PASS' if not probs else 'FAIL ' + '; '.join(probs)
                print(f'{path:24} {w:4} {state}')
                bad += bool(probs)
                await pg.close()
        # archive date switch
        pg = await b.new_page(viewport={'width': 1440, 'height': 900})
        await pg.goto(f'{BASE}/archive.html', wait_until='domcontentloaded'); await pg.wait_for_timeout(400)
        first = await pg.inner_text('#ledgerCount')
        await pg.select_option('#ledgerDate', index=1); await pg.wait_for_timeout(250)
        second = await pg.inner_text('#ledgerCount')
        if first == second: print('FAIL archive date switch'); bad += 1
        await pg.close()
        # interactions
        pg = await b.new_page(viewport={'width': 1440, 'height': 900})
        await pg.goto(f'{BASE}/companies.html', wait_until='domcontentloaded'); await pg.wait_for_timeout(400)
        await pg.keyboard.press('/')
        if await pg.evaluate('document.activeElement.id') != 'ledgerQ': print('FAIL / search focus'); bad += 1
        await pg.fill('#ledgerQ', 'zzzz'); await pg.wait_for_timeout(250)
        if not await pg.locator('.empty-pixel').count(): print('FAIL empty state'); bad += 1
        await pg.fill('#ledgerQ', ''); await pg.wait_for_timeout(200)
        await pg.locator('.p-card').first.click(); await pg.wait_for_timeout(200)
        if await pg.evaluate("document.querySelector('#ledgerDrawer').hidden"): print('FAIL drawer open'); bad += 1
        await pg.keyboard.press('Escape')
        if not await pg.evaluate("document.querySelector('#ledgerDrawer').hidden"): print('FAIL drawer close'); bad += 1
        # table row detail
        await pg.goto(f'{BASE}/benchmarks.html', wait_until='domcontentloaded'); await pg.wait_for_timeout(400)
        await pg.locator('.p-table tbody tr').first.click(); await pg.wait_for_timeout(200)
        if await pg.evaluate("document.querySelector('#ledgerDrawer').hidden"): print('FAIL table detail'); bad += 1
        await pg.close()
        await b.close()
    print('\nRESULT', 'PASS' if bad == 0 else f'{bad} FAIL')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    asyncio.run(main())
