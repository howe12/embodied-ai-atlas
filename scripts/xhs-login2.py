#!/usr/bin/env python3
"""小红书第二个号登录：独立 profile，截图二维码，轮询等待扫码。"""
import os, sys, time
from playwright.sync_api import sync_playwright

PROFILE = os.path.expanduser("~/.dsh/xhs-profile2")
QR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "xhs-qr.png")
os.makedirs(PROFILE, exist_ok=True)
os.makedirs(os.path.dirname(QR), exist_ok=True)

with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(
        PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN", timezone_id="Asia/Shanghai",
        user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
    pg = ctx.pages[0] if ctx.pages else ctx.new_page()
    pg.goto("https://www.xiaohongshu.com/login", wait_until="domcontentloaded", timeout=40000)
    pg.wait_for_timeout(3500)
    pg.screenshot(path=QR)
    print("QR_SAVED", QR, flush=True)
    ok = False
    for _ in range(120):  # 约 6 分钟
        try:
            if "/login" not in pg.url:
                ok = True; break
            if pg.evaluate("() => { const s=window.__INITIAL_STATE__||{}; return !!(s.user && s.user.userInfo && s.user.userInfo.userId); }"):
                ok = True; break
        except Exception:
            pass
        time.sleep(3)
    if ok:
        pg.wait_for_timeout(2500)
        pg.screenshot(path=os.path.join(os.path.dirname(QR), "xhs-login2-ok.png"))
        print("LOGIN_OK", flush=True)
    else:
        print("LOGIN_TIMEOUT", flush=True)
    ctx.close()
