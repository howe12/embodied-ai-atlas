#!/usr/bin/env python3
"""微信读书「公众号」更新抓取：
   复用登录 profile → /web/shelf/sync 取 MP_WXS_* → /api/mp/cover 取每个号最新一篇。
   只存标题/公众号/原文链接，不抓正文（版权）。增量靠 reviewId 去重。"""
import json, os, sys, time
from datetime import date, datetime
from urllib.parse import quote
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROFILE = os.path.expanduser("~/.dsh/weread-profile")
OUT = os.path.join(ROOT, "assets", "weread.json")
SEEN = os.path.join(ROOT, "assets", "weread-seen.json")
BASE = "https://weread.qq.com"

def save(p, obj):
    with open(p, "w", encoding="utf-8") as f: json.dump(obj, f, ensure_ascii=False, indent=2)

def load(p, d):
    try: return json.load(open(p, encoding="utf-8"))
    except Exception: return d

def mp_link(review_id, book_id):
    token = review_id
    prefix = f"{book_id}_"
    if prefix and token.startswith(prefix): token = token[len(prefix):]
    elif "_" in token: token = token.split("_")[-1]
    return "https://mp.weixin.qq.com/s/" + quote(token.replace("~", "_"), safe="")

if not os.path.isdir(PROFILE):
    print("weread: 未登录，跳过。先运行 python3 scripts/weread-login.py")
    save(OUT, {"updatedAt": date.today().isoformat(), "items": []}); sys.exit(0)

seen = set(load(SEEN, {"ids": []}).get("ids", []))
items, new_ids = [], []
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN")
    api = ctx.request
    shelf = api.get(f"{BASE}/web/shelf/sync?userVid=&synckey=0", timeout=30000).json()
    books = shelf.get("books") or shelf.get("bookList") or []
    mps = [b for b in books if str(b.get("bookId", "")).startswith("MP_WXS_")]
    print(f"weread: 书架 {len(books)} 本 / 公众号 {len(mps)} 个")
    for b in mps:
        bid = b["bookId"]; name = b.get("title") or b.get("author") or bid
        try:
            r = api.get(f"{BASE}/api/mp/cover?bookId={bid}", timeout=20000).json()
            code = int(r.get("errCode") or r.get("errcode") or 0)
            if code: print(f"weread: {name} err {code}"); continue
            flat = []
            if r.get("reviewId"):
                flat = [r]
            else:
                for g in (r.get("reviews") or []):
                    for sub in (g.get("subReviews") or []):
                        rv = sub.get("review") or {}
                        if rv.get("reviewId"): flat.append({"reviewId": rv["reviewId"], "title": (rv.get("mpInfo") or {}).get("title", ""), "name": (rv.get("mpInfo") or {}).get("name", name)})
            for a in flat:
                rid = a.get("reviewId")
                if not rid or rid in seen: continue
                seen.add(rid); new_ids.append(rid)
                items.append({"title": a.get("title") or "", "url": mp_link(rid, bid), "author": a.get("name") or name,
                              "date": "", "channel": "公众号", "source": "微信读书"})
        except Exception as e:
            print(f"weread: {name} 失败 {str(e)[:60]}")
        time.sleep(2)  # 频率限制
    ctx.close()

# 保留历史条目（最多 200），新的置前
old = load(OUT, {"items": []}).get("items", [])
merged = items + [x for x in old if x["url"] not in {i["url"] for i in items}]
save(OUT, {"updatedAt": date.today().isoformat(), "items": merged[:200]})
save(SEEN, {"ids": list(seen)[-2000:]})
print(f"weread.json: 新增 {len(items)} / 共 {len(merged[:200])}")
