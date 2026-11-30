#!/usr/bin/env python3
"""用第一个号同步第二个号的关注与筛选后的收藏。
- 117 关注 + cat in (embodied, ai, design) 的收藏
- 断点续跑：data/xhs-sync-progress.json
- 每 20 次冷却；遇风控立即停
"""
import json, os, random, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAN = os.path.join(ROOT, "data/xhs-sync-plan.json")
PROG = os.path.join(ROOT, "data/xhs-sync-progress.json")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

def load(p, d):
    try: return json.load(open(p, encoding="utf-8"))
    except Exception: return d
def save(p, o): json.dump(o, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
def risk(pg):
    try:
        t = pg.title() + " " + pg.inner_text("body")[:500]
        return any(k in t for k in ["安全限制", "300012", "操作频繁", "请稍后再试", "访问过于频繁"])
    except Exception: return False

plan = load(PLAN, {})
follows = plan.get("follows", [])
collects = [x for x in plan.get("collects", []) if x.get("cat") in ("embodied", "ai", "design")]
prog = load(PROG, {"followed": [], "collected": [], "failed": []})
fs, cs = set(prog["followed"]), set(prog["collected"])
print(f"plan follows={len(follows)} collects={len(collects)} done={len(fs)}/{len(cs)}", flush=True)

with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(os.path.expanduser("~/.dsh/xhs-profile"), headless=True,
        executable_path="/usr/bin/google-chrome", args=["--no-sandbox"], viewport={"width": 1280, "height": 900},
        locale="zh-CN", user_agent=UA)
    pg = ctx.pages[0] if ctx.pages else ctx.new_page()
    pg.goto("https://www.xiaohongshu.com/explore", wait_until="domcontentloaded", timeout=40000); pg.wait_for_timeout(2500)
    if risk(pg): print("RISK_AT_START", flush=True); ctx.close(); sys.exit(2)
    n = 0
    for u in follows:
        if u["user_id"] in fs: continue
        try:
            pg.goto(u["url"], wait_until="domcontentloaded", timeout=35000); pg.wait_for_timeout(2200)
            if risk(pg): print("RISK_FOLLOW", u.get("name"), flush=True); break
            btn = pg.locator("button.follow-button").first
            txt = (btn.inner_text(timeout=3000) or "").strip()
            if "已关注" in txt or "互相关注" in txt:
                fs.add(u["user_id"]); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]}); continue
            btn.click(timeout=4000); pg.wait_for_timeout(1200)
            fs.add(u["user_id"]); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]})
            print("FOLLOW", u.get("name"), flush=True)
        except Exception as e:
            prog["failed"].append({"type": "follow", "id": u["user_id"], "err": str(e)[:80]}); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]})
            print("FOLLOW_FAIL", u.get("name"), str(e)[:60], flush=True)
        n += 1
        time.sleep(random.uniform(1.2, 2.4))
        if n % 20 == 0:
            print("COOLDOWN", n, flush=True); time.sleep(random.uniform(18, 30))
    for c in collects:
        if c["note_id"] in cs: continue
        try:
            pg.goto(c["url"], wait_until="domcontentloaded", timeout=35000); pg.wait_for_timeout(2400)
            if risk(pg): print("RISK_COLLECT", c.get("title"), flush=True); break
            el = pg.locator(".collect-wrapper").first
            cls = el.get_attribute("class") or ""
            if "collected" in cls:
                cs.add(c["note_id"]); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]}); continue
            el.click(timeout=4000); pg.wait_for_timeout(1000)
            cs.add(c["note_id"]); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]})
            print("COLLECT", c.get("title", "")[:40], flush=True)
        except Exception as e:
            prog["failed"].append({"type": "collect", "id": c["note_id"], "err": str(e)[:80]}); save(PROG, {"followed": list(fs), "collected": list(cs), "failed": prog["failed"]})
            print("COLLECT_FAIL", c.get("title", "")[:30], str(e)[:60], flush=True)
        n += 1
        time.sleep(random.uniform(1.4, 2.6))
        if n % 15 == 0:
            print("COOLDOWN", n, flush=True); time.sleep(random.uniform(20, 32))
    print(f"DONE follows={len(fs)} collected={len(cs)} failed={len(prog['failed'])}", flush=True)
    ctx.close()
