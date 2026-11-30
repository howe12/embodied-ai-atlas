#!/usr/bin/env python3
"""用浏览器导出的 cookies 注入第二个号 profile（无需扫码）。
用法：python3 scripts/xhs-cookie-login.py cookies.json
cookies.json 为 [{name,value,domain,path}, ...]，至少包含 web_session、a1、webId。"""
import json, os, sys
from playwright.sync_api import sync_playwright
PROFILE = os.path.expanduser("~/.dsh/xhs-profile2")
if len(sys.argv) < 2: print("usage: xhs-cookie-login.py cookies.json"); sys.exit(2)
raw = json.load(open(sys.argv[1], encoding="utf-8"))
cookies = []
for c in raw:
    c = dict(c)
    c["domain"] = c.get("domain") or ".xiaohongshu.com"
    c["path"] = c.get("path") or "/"
    cookies.append({k: c[k] for k in ("name", "value", "domain", "path")})
os.makedirs(PROFILE, exist_ok=True)
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN")
    ctx.add_cookies(cookies)
    pg = ctx.pages[0] if ctx.pages else ctx.new_page()
    pg.goto("https://www.xiaohongshu.com/explore", wait_until="domcontentloaded", timeout=40000)
    pg.wait_for_timeout(3000)
    j = {c["name"]: c["value"] for c in ctx.cookies()}
    print("has web_session:", bool(j.get("web_session")), "| title:", pg.title())
    print("BLOCKED" if "300012" in pg.content() or "安全限制" in pg.title() else "REACHABLE")
    ctx.close()
