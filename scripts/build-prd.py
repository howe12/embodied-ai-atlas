#!/usr/bin/env python3
"""把 docs/PRD.md 渲染成独立可读的 docs/prd.html（仅文档，不进站点构建）。"""
import os, markdown
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(ROOT, "docs", "PRD.md")
out = os.path.join(ROOT, "docs", "prd.html")
md = open(src, encoding="utf-8").read()
body = markdown.markdown(md, extensions=["tables", "fenced_code", "toc", "sane_lists"])
css = """
:root{--bg:#05060a;--panel:#0a0e17;--ink:#e9edf7;--muted:#9aa4b8;--line:rgba(255,255,255,.1);--accent:#5eead4;--amber:#fbbf24}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.75 "Inter","Noto Sans SC",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.wrap{max-width:1040px;margin:0 auto;padding:48px 28px 96px}
h1{font-size:38px;line-height:1.2;margin:0 0 8px;letter-spacing:-.01em}h2{font-size:26px;margin:48px 0 12px;padding-top:18px;border-top:1px solid var(--line)}
h3{font-size:18px;margin:28px 0 8px;color:#dfe6f5}h4{font-size:15px;margin:20px 0 6px;color:var(--accent)}
p,li{color:#cfd6e2}strong{color:#fff}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
code{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.88em;background:rgba(94,234,212,.08);border:1px solid rgba(94,234,212,.14);padding:1px 5px;border-radius:4px}
pre{background:#070b12;border:1px solid var(--line);border-radius:10px;padding:14px 16px;overflow:auto;line-height:1.55}pre code{background:none;border:0;padding:0;font-size:12.5px;color:#bfe9ff}
table{width:100%;border-collapse:collapse;margin:12px 0 18px;font-size:13.5px}th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}th{background:rgba(94,234,212,.06);color:#dff8f2;font-weight:600}
blockquote{margin:16px 0;padding:10px 16px;border-left:2px solid var(--accent);background:rgba(94,234,212,.05);color:#d7e2ef}
hr{border:0;border-top:1px solid var(--line);margin:32px 0}
.meta{color:var(--muted);font-size:12px;margin-bottom:24px}
.toc{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin:24px 0 8px;font-size:13px}
.toc ul{margin:6px 0 0;padding-left:18px}.toc li{margin:2px 0}
@media print{body{background:#fff;color:#111}.wrap{max-width:none;padding:0}h2{page-break-after:avoid}pre,table{page-break-inside:avoid}}
"""
html = f"""<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>具身智能全景台 · PRD v1.0</title><style>{css}</style></head><body><div class="wrap">
<div class="meta">具身智能全景台 · 产品需求文档 · v1.0 · 2026-11-30 · 站点 v2026.11.51</div>
{body}
</div></body></html>"""
open(out, "w", encoding="utf-8").write(html)
print("wrote", out, len(html))
