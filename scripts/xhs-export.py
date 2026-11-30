#!/usr/bin/env python3
"""导出小红书账号的关注列表与收藏笔记。
用法：python3 scripts/xhs-export.py [--profile ~/.dsh/xhs-profile] [--out data/xhs-account.json]
只读，不点赞不关注；登录态失效或被风控时退出并说明。"""
import argparse, json, os, re, sys, time
from datetime import date
from playwright.sync_api import sync_playwright

def text(s): return re.sub(r"\s+", " ", s or "").strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--profile", default=os.path.expanduser("~/.dsh/xhs-profile"))
    ap.add_argument("--out", default="data/xhs-account.json")
    ap.add_argument("--max", type=int, default=500)
    a = ap.parse_args()
    out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), a.out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(a.profile, headless=True, executable_path="/usr/bin/google-chrome",
            args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN", timezone_id="Asia/Shanghai",
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        pg.goto("https://www.xiaohongshu.com/explore", wait_until="domcontentloaded", timeout=40000)
        pg.wait_for_timeout(2500)
        if "安全限制" in pg.title() or "300012" in pg.content():
            print("XHS_BLOCKED 当前网络被风控（安全限制 300012），换网络/代理后重试"); ctx.close(); return 2
        uid = pg.evaluate("""() => {
          const s = window.__INITIAL_STATE__ || {};
          return (s.user && s.user.userPageData && s.user.userPageData.basicInfo && s.user.userPageData.basicInfo.userId)
              || (s.user && s.user.userInfo && s.user.userInfo.userId) || '';
        }""")
        if not uid:
            # 从头像链接兜底
            uid = pg.evaluate("""() => { const a=document.querySelector('a[href*="/user/profile/"]'); const m=a&&a.getAttribute('href').match(/profile\\/([0-9a-f]+)/); return m?m[1]:''; }""")
        print("uid", uid)
        if not uid:
            print("XHS_NOT_LOGGED_IN 未登录或登录态失效"); ctx.close(); return 3

        def collect_users():
            js = """() => [...document.querySelectorAll('a[href*="/user/profile/"]')].map(a => {
              const name = (a.innerText||'').split('\\n').map(x=>x.trim()).filter(Boolean)[0] || '';
              return { name, url: a.href };
            }).filter(x => x.name && !x.url.includes('/user/profile/' + %s))""" % json.dumps(uid)
            return pg.evaluate(js)

        def collect_notes():
            js = """() => [...document.querySelectorAll('section.note-item')].map(c => {
              const a = c.querySelector('a[href*="/explore/"], a[href*="/discovery/item/"]');
              const u = c.querySelector('a[href*="/user/profile/"]');
              const title = (c.querySelector('.title')?.innerText || c.innerText || '').split('\\n').map(x=>x.trim()).filter(Boolean)[0] || '';
              return { title, url: a ? a.href : '', author: (u?.innerText||'').split('\\n')[0].trim() };
            }).filter(x => x.url)"""
            return pg.evaluate(js)

        # 关注：打开弹层，滚到底（虚拟列表）
        follows = {}
        try:
            pg.goto(f"https://www.xiaohongshu.com/user/profile/{uid}", wait_until="domcontentloaded", timeout=35000)
            pg.wait_for_timeout(3000)
            pg.locator('.user-interactions .clickable').first.click(timeout=4000)
            pg.wait_for_timeout(2000)
            stable = 0
            for _ in range(60):
                users = pg.evaluate("""() => [...document.querySelectorAll('.xhs-relation-item')].map(it => {
                  const name = (it.querySelector('.xhs-relation-name')?.innerText || '').trim();
                  const img = it.querySelector('img')?.getAttribute('src') || '';
                  const m = img.match(/\/avatar\/([0-9a-f]+)\./);
                  return { name, url: m ? 'https://www.xiaohongshu.com/user/profile/' + m[1] : '' };
                }).filter(x => x.name && x.url)""")
                for u in users:
                    key = u["url"].split("?")[0]
                    if key not in follows: follows[key] = u
                before = len(follows)
                pg.evaluate("() => { const b=document.querySelector('.xhs-following-scroll'); if(b) b.scrollTop += 1400; }")
                pg.wait_for_timeout(700)
                if len(follows) == before:
                    stable += 1
                    if stable >= 3: break
                else:
                    stable = 0
            print("follows", len(follows))
            pg.evaluate("() => document.querySelector('.reds-mask')?.click()")
            pg.wait_for_timeout(800)
        except Exception as e:
            print("follow fail", str(e)[:80])

        # 收藏：只点“收藏”tab，滚到底
        collects = {}
        try:
            pg.get_by_text("收藏", exact=True).first.click(timeout=5000)
            pg.wait_for_timeout(2500)
            stable = 0
            for _ in range(80):
                for n in collect_notes():
                    key = n["url"].split("?")[0]
                    if key not in collects: collects[key] = n
                before = len(collects)
                pg.mouse.wheel(0, 2000)
                pg.evaluate("() => { [...document.querySelectorAll('div')].filter(d => d.scrollHeight > d.clientHeight + 300).forEach(d => { d.scrollTop += 1400; }); }")
                pg.wait_for_timeout(700)
                if len(collects) == before:
                    stable += 1
                    if stable >= 4: break
                else:
                    stable = 0
            print("collects", len(collects))
        except Exception as e:
            print("collect fail", str(e)[:80])

        data = {"profile": a.profile, "uid": uid, "exportedAt": date.today().isoformat(),
                "follows": list(follows.values()), "collects": list(collects.values())}
        json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print(f"XHS_EXPORT follows={len(follows)} collects={len(collects)} -> {out}")
        ctx.close(); return 0

if __name__ == "__main__":
    sys.exit(main())
