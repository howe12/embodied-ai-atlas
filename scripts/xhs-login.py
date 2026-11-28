#!/usr/bin/env python3
"""小红书登录（只跑一次，需要有界面）：持久化 profile，之后 fetch-xhs.py 复用。"""
import os
from playwright.sync_api import sync_playwright

PROFILE = os.path.expanduser("~/.dsh/xhs-profile")
os.makedirs(PROFILE, exist_ok=True)

with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(
        PROFILE, headless=False, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN")
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.goto("https://www.xiaohongshu.com/explore", wait_until="domcontentloaded")
    print("请在弹出的浏览器里登录小红书（扫码或手机号）。")
    input("登录成功、能看到推荐流后，回到终端按回车关闭…")
    ctx.close()
print("profile 已保存：" + PROFILE)
