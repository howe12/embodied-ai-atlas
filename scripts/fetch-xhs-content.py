#!/usr/bin/env python3
"""用登录态抓小红书笔记正文（HTTP 反爬，必须走 Playwright）。
读 assets/xhs.json，补 data/contents.json + data/contents/<sha1>.txt。"""
import hashlib, json, os, random, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
XHS = os.path.join(ROOT, "assets/xhs.json")
IDX = os.path.join(ROOT, "data/contents.json")
DIR = os.path.join(ROOT, "data/contents")
PROFILE = os.path.expanduser("~/.dsh/xhs-profile")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
limit = int(sys.argv[1]) if len(sys.argv) > 1 else 15
os.makedirs(DIR, exist_ok=True)
items = json.load(open(XHS, encoding="utf-8")).get("items", [])
idx = {}
if os.path.exists(IDX):
    try: idx = json.load(open(IDX, encoding="utf-8"))
    except Exception: idx = {}
todo = [x for x in items if x.get("url") and idx.get(x["url"], {}).get("status") != "ok"][:limit]
print("xhs-content todo", len(todo), flush=True)
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN", timezone_id="Asia/Shanghai", user_agent=UA)
    pg = ctx.pages[0] if ctx.pages else ctx.new_page()
    for it in todo:
        u = it["url"]
        try:
            pg.goto(u, wait_until="domcontentloaded", timeout=35000); pg.wait_for_timeout(2600)
            if "安全限制" in pg.title(): print("RISK", flush=True); break
            text = pg.evaluate("""() => { const s=['#detail-desc','.note-content','.desc','.note-text','#noteContainer .content']; for (const q of s){const e=document.querySelector(q); if(e && e.innerText.trim().length>80) return e.innerText.trim();} const b=document.querySelector('.note-scroller')||document.body; return (b.innerText||'').trim(); }""")
            text = (text or "").strip()
            if len(text) < 100: print("EMPTY", it["title"][:30], flush=True); continue
            fn = hashlib.sha1(u.encode()).hexdigest()[:16] + ".txt"
            open(os.path.join(DIR, fn), "w", encoding="utf-8").write(text)
            idx[u] = {"file": fn, "chars": len(text), "status": "ok", "title": it["title"], "excerpt": text[:400]}
            print("OK", it["title"][:30], len(text), flush=True)
        except Exception as e:
            print("FAIL", it["title"][:24], str(e)[:60], flush=True)
        time.sleep(random.uniform(1.4, 2.4))
    ctx.close()
json.dump(idx, open(IDX, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("index", len(idx), flush=True)
