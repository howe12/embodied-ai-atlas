#!/usr/bin/env python3
"""抓正文：按域名处理，全文存 data/contents/<sha1>.txt（不进仓库），索引 data/contents.json。
   仅把摘要（前 400 字）暴露给站点，避免公开全文。"""
import hashlib, json, os, re, subprocess, sys, time
from datetime import datetime
from urllib.parse import urlparse
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FEED = os.path.join(ROOT, "assets/feed.json")
IDX = os.path.join(ROOT, "data/contents.json")
DIR = os.path.join(ROOT, "data/contents")
PROXY = os.environ.get("CLASH_PROXY", "http://127.0.0.1:7897")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"

def curl(url, proxy=False, timeout=25):
    cmd = ["curl", "-sL", "--max-time", str(timeout), "-A", UA]
    if proxy: cmd += ["-x", PROXY]
    return subprocess.run(cmd + [url], capture_output=True, text=True).stdout

def clean(html):
    s = BeautifulSoup(html, "html.parser")
    for t in s(["script", "style", "nav", "header", "footer", "aside", "form"]): t.decompose()
    return s

def pick(s, sels):
    for sel in sels:
        n = s.select_one(sel)
        if n:
            t = re.sub(r"\s+", " ", n.get_text(" ", strip=True))
            if len(t) > 200: return t
    return ""

def extract(url):
    host = urlparse(url).netloc
    if "mp.weixin.qq.com" in host:
        s = clean(curl(url)); return pick(s, ["#js_content"])
    if "dev.to" in host:
        m = re.search(r"-([a-z0-9]{6,})$", url.rstrip("/"))
        if m:
            j = curl(f"https://dev.to/api/articles/{m.group(1)}")
            try:
                d = json.loads(j)
                if d.get("body_markdown"): return re.sub(r"\s+", " ", d["body_markdown"])
            except Exception: pass
        s = clean(curl(url)); return pick(s, [".crayons-article__body", "article", "main"])
    if "arxiv.org" in host:
        aid = re.search(r"abs/([0-9.]+)", url)
        if aid:
            x = curl(f"https://export.arxiv.org/api/query?id_list={aid.group(1)}")
            m = re.search(r"<summary>(.*?)</summary>", x, re.S)
            if m: return re.sub(r"\s+", " ", m.group(1)).strip()
        return ""
    if "huggingface.co/papers" in url:
        s = clean(curl(url, proxy=True)); m = s.find("meta", attrs={"name": "description"})
        return (m.get("content") or "") if m else ""
    if "github.com" in host:
        parts = [p for p in urlparse(url).path.split("/") if p]
        if len(parts) >= 2:
            desc = ""
            try:
                d = json.loads(curl(f"https://api.github.com/repos/{parts[0]}/{parts[1]}", proxy=True))
                desc = d.get("description") or ""
            except Exception: pass
            for br in ("HEAD", "main", "master"):
                rd = curl(f"https://raw.githubusercontent.com/{parts[0]}/{parts[1]}/{br}/README.md", proxy=True)
                if rd and len(rd) > 200:
                    return (desc + " " + re.sub(r"[#*`>\-]", " ", rd))[:8000]
            return desc
        return ""
    if "zhihu.com" in host:
        s = clean(curl(url))
        t = pick(s, [".RichContent-inner", "article", "main"])
        return t
    if "xiaohongshu.com" in host:
        return ""  # 交给 Playwright（可选）
    s = clean(curl(url)); return pick(s, ["article", "main", ".post-content", ".entry-content", "body"])

def main(limit=40, only_new=True):
    feed = json.load(open(FEED, encoding="utf-8"))
    idx = json.load(open(IDX, encoding="utf-8")) if os.path.exists(IDX) else {}
    items = [x for x in feed.get("items", []) if x.get("url")]
    # 无摘要的优先补正文
    items.sort(key=lambda x: 0 if len(x.get("summary") or "") <= 120 else 1)
    if only_new: items = [x for x in items if x["url"] not in idx]
    items = items[:limit]
    ok = 0
    for x in items:
        u = x["url"]; text = ""
        try: text = extract(u)
        except Exception as e: text = ""
        h = hashlib.sha1(u.encode()).hexdigest()[:16]
        if len(text) > 200:
            open(os.path.join(DIR, h + ".txt"), "w", encoding="utf-8").write(text[:12000])
            idx[u] = {"file": h + ".txt", "chars": len(text), "status": "ok", "title": x.get("title", ""),
                      "excerpt": text[:400], "fetchedAt": datetime.now().strftime("%F %T")}
            ok += 1
        else:
            idx[u] = {"chars": 0, "status": "blocked", "title": x.get("title", ""), "excerpt": "",
                      "fetchedAt": datetime.now().strftime("%F %T")}
        time.sleep(1)
    json.dump(idx, open(IDX, "w"), ensure_ascii=False, indent=2)
    print(f"content: {ok}/{len(items)} 成功，索引 {len(idx)}")

if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 40
    main(n)
