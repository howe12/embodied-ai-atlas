#!/usr/bin/env python3
"""探测微信读书书架结构（登录后运行），输出标签页/公众号分支/链接，便于写抽取器。"""
import os, json
from playwright.sync_api import sync_playwright
PROFILE = os.path.expanduser("~/.dsh/weread-profile")
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(PROFILE, headless=True, executable_path="/usr/bin/google-chrome",
        args=["--no-sandbox"], viewport={"width": 1280, "height": 900}, locale="zh-CN")
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    for url in ["https://weread.qq.com/web/shelf", "https://weread.qq.com/web/mp"]:
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=30000); page.wait_for_timeout(3500)
            print("==", url, "|", page.title(), "|", page.url)
            info = page.evaluate("""() => ({
              text: document.body.innerText.slice(0, 400),
              tabs: [...document.querySelectorAll('[class*=tab],[role=tab]')].map(e=>e.innerText.trim()).filter(Boolean).slice(0,20),
              links: [...document.querySelectorAll('a[href]')].map(a=>({t:a.innerText.replace(/\\s+/g,' ').trim().slice(0,50),h:a.getAttribute('href')})).filter(x=>x.t).slice(0,20)
            })""")
            print(json.dumps(info, ensure_ascii=False, indent=1)[:1200])
        except Exception as e:
            print("ERR", url, str(e)[:100])
    ctx.close()
