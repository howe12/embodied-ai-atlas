#!/usr/bin/env python3
"""导出小红书账号关注与收藏（捕获页面自身接口响应，避免虚拟列表漏抓）。
用法：python3 scripts/xhs-export2.py --profile ~/.dsh/xhs-profile2 --out data/xhs-account2.json"""
import argparse, json, os, sys
from datetime import date
from playwright.sync_api import sync_playwright
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--profile", default=os.path.expanduser("~/.dsh/xhs-profile2"))
    ap.add_argument("--out", default="data/xhs-account2.json")
    a = ap.parse_args()
    out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), a.out)
    follows, notes = {}, {}
    state = {"follow_total": None, "follow_more": True, "collect_more": True}
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(a.profile, headless=True, executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN", user_agent=UA)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()

        def on_resp(r):
            u = r.url
            if "followings/self" in u or "followings/extra" in u:
                try:
                    d = r.json().get("data") or {}
                    if d.get("total") is not None: state["follow_total"] = d["total"]
                    state["follow_more"] = bool(d.get("has_more"))
                    for x in d.get("user_list") or []:
                        uid = x.get("user_id")
                        if uid: follows[uid] = {"user_id": uid, "name": x.get("nickname") or x.get("nick_name") or x.get("name") or "", "url": f"https://www.xiaohongshu.com/user/profile/{uid}"}
                except Exception: pass
            elif "collect/page" in u:
                try:
                    d = r.json().get("data") or {}
                    state["collect_more"] = bool(d.get("has_more"))
                    for n in d.get("notes") or []:
                        nid = n.get("note_id")
                        if not nid: continue
                        user = n.get("user") or {}
                        tok = n.get("xsec_token") or ""
                        notes[nid] = {"note_id": nid, "title": n.get("display_title") or "",
                                      "author": user.get("nickname") or user.get("nick_name") or "",
                                      "url": f"https://www.xiaohongshu.com/explore/{nid}?xsec_token={tok}&xsec_source=pc_user" if tok else f"https://www.xiaohongshu.com/explore/{nid}"}
                except Exception: pass

        pg.on("response", on_resp)
        pg.goto("https://www.xiaohongshu.com/explore", wait_until="domcontentloaded", timeout=40000); pg.wait_for_timeout(2500)
        uid = pg.evaluate("""() => { const s=window.__INITIAL_STATE__||{}; const a=document.querySelector('a[href*="/user/profile/"]'); const m=a&&a.getAttribute('href').match(/profile\\/([0-9a-f]+)/); return (s.user&&s.user.userInfo&&s.user.userInfo.userId)||(m?m[1]:''); }""")
        if not uid: print("NOT_LOGGED_IN"); ctx.close(); return 3
        pg.goto(f"https://www.xiaohongshu.com/user/profile/{uid}", wait_until="domcontentloaded", timeout=40000); pg.wait_for_timeout(3500)
        # 关注
        try:
            pg.locator(".user-interactions .clickable").first.click(timeout=4000); pg.wait_for_timeout(2500)
            for _ in range(22):
                pg.mouse.move(640, 500); pg.mouse.wheel(0, 1800)
                pg.evaluate("() => { const b=document.querySelector('.xhs-following-scroll'); if(b) b.scrollTop = b.scrollHeight; }")
                pg.wait_for_timeout(1100)
            pg.evaluate("() => document.querySelector('.reds-mask')?.click()"); pg.wait_for_timeout(900)
        except Exception as e: print("follow err", str(e)[:80])
        # 收藏
        try:
            pg.get_by_text("收藏", exact=True).first.click(timeout=5000); pg.wait_for_timeout(2500)
            for _ in range(45):
                pg.mouse.move(640, 500); pg.mouse.wheel(0, 2800); pg.wait_for_timeout(1000)
        except Exception as e: print("collect err", str(e)[:80])
        data = {"uid": uid, "exportedAt": date.today().isoformat(), "followTotal": state["follow_total"],
                "follows": list(follows.values()), "collects": list(notes.values())}
        json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print(f"follows={len(follows)}/{state['follow_total']} collects={len(notes)} -> {out}")
        ctx.close(); return 0

if __name__ == "__main__": sys.exit(main())
