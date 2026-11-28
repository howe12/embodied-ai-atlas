#!/usr/bin/env python3
"""归档 SQLite + FTS5（trigram，支持中文子串检索）。
   用法:
     python3 scripts/archive-db.py sync            # 把 assets/archive.json 同步进 data/archive.db
     python3 scripts/archive-db.py search 具身      # 全文检索（可加 --channel 公众号）
"""
import json, os, sqlite3, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB = os.path.join(ROOT, "data", "archive.db")
ARC = os.path.join(ROOT, "assets", "archive.json")

def conn():
    c = sqlite3.connect(DB)
    c.execute("""CREATE TABLE IF NOT EXISTS items(
        id INTEGER PRIMARY KEY, url TEXT UNIQUE, title TEXT, channel TEXT, source TEXT,
        summary TEXT, first_seen TEXT, last_seen TEXT)""")
    c.execute("""CREATE VIRTUAL TABLE IF NOT EXISTS items_fts USING fts5(
        title, summary, source, channel, tokenize='trigram')""")
    return c

def sync():
    data = json.load(open(ARC, encoding="utf-8"))
    c = conn()
    added = 0
    for it in data.get("items", []):
        cur = c.execute("SELECT id FROM items WHERE url=?", (it.get("url", ""),))
        row = cur.fetchone()
        if row:
            c.execute("UPDATE items SET last_seen=?, title=? WHERE id=?", (it.get("lastSeen", ""), it.get("title", ""), row[0]))
            continue
        cur = c.execute("INSERT INTO items(url,title,channel,source,summary,first_seen,last_seen) VALUES(?,?,?,?,?,?,?)",
                  (it.get("url", ""), it.get("title", ""), it.get("channel", ""), it.get("source", ""),
                   it.get("summary", ""), it.get("firstSeen", ""), it.get("lastSeen", "")))
        rid = cur.lastrowid
        c.execute("INSERT INTO items_fts(rowid,title,summary,source,channel) VALUES(?,?,?,?,?)",
                  (rid, it.get("title", ""), it.get("summary", ""), it.get("source", ""), it.get("channel", "")))
        added += 1
    c.commit()
    total = c.execute("SELECT COUNT(*) FROM items").fetchone()[0]
    print(f"sqlite: +{added} / 共 {total} 条 → {DB}")
    c.close()

def search(q, channel=None, limit=30):
    c = conn()
    if len(q) < 3:
        sql = """SELECT first_seen, channel, source, title, url FROM items
                 WHERE (title LIKE ? OR summary LIKE ? OR source LIKE ?)"""
        args = [f"%{q}%", f"%{q}%", f"%{q}%"]
        if channel:
            sql += " AND channel = ?"; args.append(channel)
        sql += " ORDER BY first_seen DESC LIMIT ?"; args.append(limit)
        rows = c.execute(sql, args).fetchall()
    else:
        sql = """SELECT i.first_seen, i.channel, i.source, i.title, i.url
                 FROM items_fts f JOIN items i ON i.id = f.rowid
                 WHERE items_fts MATCH ?"""
        args = [q]
        if channel:
            sql += " AND i.channel = ?"; args.append(channel)
        sql += " ORDER BY rank LIMIT ?"; args.append(limit)
        try:
            rows = c.execute(sql, args).fetchall()
        except sqlite3.OperationalError as e:
            print("fts err", e); rows = []
    for r in rows:
        print(f"{r[0]}  [{r[1]}] {r[2]}  {r[3]}\n    {r[4]}")
    print(f"-- {len(rows)} 条")
    c.close()

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "sync"
    if cmd == "sync": sync()
    elif cmd == "search":
        q = sys.argv[2] if len(sys.argv) > 2 else ""
        ch = sys.argv[sys.argv.index("--channel") + 1] if "--channel" in sys.argv else None
        search(q, ch)
    else: print(__doc__)
