#!/usr/bin/env python3
"""小红书抓取：以关注博主为主、关键词搜索兜底。
   - 读 assets/xhs-creators.json（可编辑）逐个抓博主主页
   - 关键词搜索补充，并按标题相关性过滤
   - 输出 assets/xhs.json + assets/xhs-candidates.json（候选博主）
   未登录/被拦截则 0 条退出。"""
import json, os, re, sys
from datetime import date
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROFILE = os.path.expanduser("~/.dsh/xhs-profile")
OUT = os.path.join(ROOT, "assets", "xhs.json")
CAND = os.path.join(ROOT, "assets", "xhs-candidates.json")
CREATORS = os.path.join(ROOT, "assets", "xhs-creators.json")
KEYWORDS = ["具身智能", "人形机器人", "VLA 机器人"]
TOPICS = ["具身", "人形", "VLA", "WAM", "大模型", "智能体", "机械臂", "灵巧手", "世界模型"]

CARD_JS = """() => [...document.querySelectorAll('section.note-item')].map(c => {
  const a = c.querySelector('a[href*="/user/profile/"]');
  const id = c.getAttribute('data-note-id') || '';
  const title = (c.querySelector('.title')?.innerText || '').replace(/\\s+/g,' ').trim();
  const author = (a?.innerText || '').split('\\n')[0].trim();
  const likes = parseInt((c.querySelector('.like-wrapper')?.innerText || '0').replace(/[^0-9]/g,'')) || 0;
  const noteA = c.querySelector('a.cover[href*="xsec_token"]') || c.querySelector('a[href*="xsec_token"]') || c.querySelector('a[href*="/explore/"]');
  const noteHref = noteA ? noteA.getAttribute('href') : '';
  return { id, title, author, authorHref: a?.getAttribute('href') || '', noteHref, likes };
})"""

def load(p, default):
    try: return json.load(open(p, encoding="utf-8"))
    except Exception: return default

def save(p, obj):
    with open(p, "w", encoding="utf-8") as f: json.dump(obj, f, ensure_ascii=False, indent=2)

def relevant(t): return any(k in t for k in TOPICS)

if not os.path.isdir(PROFILE):
    print("xhs: 未登录，跳过"); save(OUT, {"updatedAt": date.today().isoformat(), "items": []}); sys.exit(0)

creators = load(CREATORS, {}).get("creators", [])
items, seen, cand = [], set(), {}

def add(g, src):
    if not g["id"] or g["id"] in seen: return
    t = re.sub(r"^置顶\s*[|｜]\s*", "", (g.get("title") or "")).strip()
    if not t or t in ("置顶", "置顶笔记"): return
    g["title"] = t
    if not g.get("author") and src != "关键词搜索": g["author"] = src
    seen.add(g["id"])
    href = g.get("noteHref") or ""
    m = re.search(r"/([0-9a-f]{24})\?xsec_token=([^&]+)", href)
    url = (f"https://www.xiaohongshu.com/explore/{m.group(1)}?xsec_token={m.group(2)}&xsec_source=pc_user" if m else ("https://www.xiaohongshu.com/explore/" + g["id"]))
    items.append({"title": g["title"], "url": url,
                  "author": g["author"], "likes": g["likes"], "channel": "小红书", "source": src,
                  "date": date.today().isoformat()})

with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN", timezone_id="Asia/Shanghai",
        user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
    pg = ctx.pages[0] if ctx.pages else ctx.new_page()

    # 1) 关注博主
    for c in creators[:30]:
        try:
            pg.goto(c["url"], wait_until="domcontentloaded", timeout=30000)
            pg.wait_for_timeout(2500); pg.mouse.wheel(0, 800); pg.wait_for_timeout(1000)
            if "安全限制" in pg.title(): print(f"xhs: creator 被拦截 {c.get('name')}"); continue
            cards = pg.evaluate(CARD_JS)
            n = 0
            for g in cards:
                if relevant(g["title"]) or g["author"] == c.get("name"):
                    add(g, c.get("name") or "关注博主"); n += 1
                if n >= 8: break
            print(f"xhs: creator {c.get('name')} -> {len(cards)} 卡 / 取 {n}")
        except Exception as e: print(f"xhs: creator 失败 {str(e)[:60]}")

    # 2) 关键词搜索（兜底 + 候选博主）
    for kw in KEYWORDS:
        try:
            pg.goto("https://www.xiaohongshu.com/search_result?keyword=" + kw + "&source=web_search_result_notes",
                    wait_until="domcontentloaded", timeout=30000)
            pg.wait_for_timeout(3000); pg.mouse.wheel(0, 500); pg.wait_for_timeout(1000)
            if "安全限制" in pg.title(): print(f"xhs: 搜索被拦截 {kw}"); continue
            cards = pg.evaluate(CARD_JS)
            hit = 0
            for g in cards:
                if not relevant(g["title"]): continue
                add(g, "关键词搜索"); hit += 1
                if g["author"] and g["authorHref"]:
                    x = cand.setdefault(g["author"], {"name": g["author"], "url": "https://www.xiaohongshu.com" + g["authorHref"], "notes": 0, "likes": 0})
                    x["notes"] += 1; x["likes"] += g["likes"]
            print(f"xhs: {kw} -> {len(cards)} 卡 / 相关 {hit}")
        except Exception as e: print(f"xhs: 搜索失败 {kw} {str(e)[:60]}")
    ctx.close()

creator_items = [x for x in items if x["source"] != "关键词搜索"]
kw_items = [x for x in items if x["source"] == "关键词搜索"]
final = creator_items[:36] + sorted(kw_items, key=lambda x: x["likes"], reverse=True)[:10]
save(OUT, {"updatedAt": date.today().isoformat(), "items": final})
save(CAND, {"updatedAt": date.today().isoformat(),
            "candidates": sorted(cand.values(), key=lambda x: x["likes"], reverse=True)[:20]})
print(f"xhs.json: {len(final)} 条（博主 {len(creator_items)} / 关键词 {len(kw_items)}）/ 候选博主 {len(cand)}")
