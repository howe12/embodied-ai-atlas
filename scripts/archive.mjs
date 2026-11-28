#!/usr/bin/env node
/* 归档：把每次 feed.json 的新条目并入 archive.json（只增不删，按 url/标题去重）。
   同时生成 archive.js 供 file:// 页面读取。 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const feedPath = path.join(root, 'assets/feed.json');
const arcPath = path.join(root, 'assets/archive.json');
const today = new Date().toISOString().slice(0, 10);

const feed = JSON.parse(readFileSync(feedPath, 'utf8'));
const arc = existsSync(arcPath) ? JSON.parse(readFileSync(arcPath, 'utf8')) : { items: [], updatedAt: today };
const byKey = new Map(arc.items.map((x) => [x.url || x.title, x]));
let added = 0;
for (const it of feed.items || []) {
  const key = it.url || it.title;
  const old = byKey.get(key);
  if (old) { old.lastSeen = today; continue; }
  byKey.set(key, { ...it, firstSeen: today, lastSeen: today });
  added++;
}
arc.items = [...byKey.values()];
arc.updatedAt = today;
arc.count = arc.items.length;
writeFileSync(arcPath, JSON.stringify(arc));
writeFileSync(path.join(root, 'assets/archive.js'), 'window.EA_ARCHIVE = ' + JSON.stringify(arc) + ';');
const ch = {}; arc.items.forEach((x) => { ch[x.channel] = (ch[x.channel] || 0) + 1; });
console.log(`archive: +${added} / 共 ${arc.items.length} ·`, ch);
