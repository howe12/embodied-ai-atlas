#!/usr/bin/env node
/* 多信源抓取：读 assets/feeds.js 注册表，抓 enabled 信源，归一化写 assets/feed.json。
   新增信源只需在 feeds.js 加一条。失败信源记录但不中断。 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const win = {};
new Function('window', readFileSync(path.join(root, 'assets/feeds.js'), 'utf8'))(win);
const sources = win.EA_FEEDS.sources.filter((s) => s.enabled);

const dec = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const strip = (t) => dec(t.replace(/<[^>]+>/g, ''));

const PROXY = process.env.CLASH_PROXY || 'http://127.0.0.1:7897';
async function get(url, useProxy) {
  if (useProxy) {
    try {
      return execFileSync('curl', ['-sL', '--max-time', '25', '-A', 'Mozilla/5.0 (atlas-feed)', '-x', PROXY, url], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
    } catch (e) { throw new Error('proxy fetch failed: ' + (e.message || '').slice(0, 60)); }
  }
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (atlas-feed)' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}

function parseRss(xml, src) {
  const out = [];
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/g) || [];
  for (const it of items) {
    const title = strip((it.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').replace(/<!\[CDATA\[(.*?)\]\]>/, '$1');
    const link = ((it.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '').trim();
    const date = ((it.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '').slice(0, 16);
    const body = strip(((it.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/) || [])[1] || '')).slice(0, 600);
    if (title && link) out.push({ title, url: link, date, summary: body, source: src.name, channel: src.channel });
    if (out.length >= 10) break;
  }
  return out;
}
function parseJson(txt, src) {
  const d = JSON.parse(txt);
  if (src.parser === 'hot') return (d.items || []).map((x) => ({
    title: x.title, url: (x.links && (x.links.aihot || x.links.story)) || '', date: (x.latestAt || '').slice(0, 10),
    summary: `热度 ${x.signalCount ?? '-'} · ${x.sourceCount ?? '-'} 源`, source: src.name, channel: src.channel }));
  if (src.parser === 'items') return (d.items || []).map((x) => ({
    title: x.title, url: (x.links && (x.links.aihot || x.links.original)) || ('https://aihot.news/items/' + x.id), date: (x.publishedAt || x.latestAt || '').slice(0, 10),
    summary: (x.summary || '').slice(0, 180), source: src.name, channel: src.channel }));
  if (src.parser === 'hn') return (d.hits || []).map((h) => ({
    title: h.title, url: h.url || ('https://news.ycombinator.com/item?id=' + h.objectID),
    date: (h.created_at || '').slice(0, 10), summary: '', source: src.name, channel: src.channel }));
  if (src.parser === 'devto') return (Array.isArray(d) ? d : []).map((a) => ({
    title: a.title, url: a.url, date: (a.published_at || '').slice(0, 10),
    summary: (a.description || '').slice(0, 180), source: src.name, channel: src.channel }));
  if (src.parser === 'lobsters') return (Array.isArray(d) ? d : []).map((a) => ({
    title: a.title, url: a.url || a.short_id_url, date: (a.created_at || '').slice(0, 10),
    summary: (a.description_plain || '').slice(0, 180), source: src.name, channel: src.channel }));
  if (src.parser === 'hfmodels') return (Array.isArray(d) ? d : []).map((m) => ({
    title: m.id, url: 'https://huggingface.co/' + m.id, date: '',
    summary: `likes ${m.likes || 0} · downloads ${m.downloads || 0}`, source: src.name, channel: src.channel }));
  if (src.parser === 'zhihu') {
    const rows = (d.data || []).map((x) => {
      const t = x.target || {};
      const url = t.type === 'question' ? `https://www.zhihu.com/question/${t.id}` : (t.url || '').replace('api.zhihu.com', 'www.zhihu.com');
      return { title: t.title, url, date: '', summary: x.detail_text || '', source: src.name, channel: src.channel };
    });
    const hit = (src.filter || []).length ? rows.filter((r) => (src.filter || []).some((k) => r.title.includes(k))) : rows;
    return (hit.length ? hit : rows.slice(0, 5)).slice(0, 12);
  }
  if (src.parser === 'hf') return (Array.isArray(d) ? d : []).map((x) => {
    const p = x.paper || x;
    return { title: p.title, url: 'https://huggingface.co/papers/' + p.id, date: (x.publishedAt || p.publishedAt || '').slice(0, 10),
      summary: (p.ai_summary || p.summary || '').slice(0, 180), source: src.name, channel: src.channel };
  });
  return [];
}
function parseStories(html, src) {
  const out = [];
  const re = /<a[^>]+href="(\/story\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const title = strip(m[2]);
    if (!title || title.length < 6) continue;
    out.push({ title, url: 'https://aihot.news' + m[1], date: '', summary: '', source: src.name, channel: src.channel });
    if (out.length >= 12) break;
  }
  return out;
}
function parseGithub(html, src) {
  const out = [];
  const re = /<h2[^>]*>\s*<a[^>]+href="(\/[^"\/]+\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const title = strip(m[2]).replace(/\s+/g, ' ');
    if (!title) continue;
    out.push({ title, url: 'https://github.com' + m[1], date: '', summary: '', source: src.name, channel: src.channel });
    if (out.length >= 12) break;
  }
  return out;
}
function parseHF(html, src) {
  const out = [];
  const re = /<a[^>]+href="(\/papers\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const title = strip(m[2]);
    if (!title || title.length < 8) continue;
    out.push({ title, url: 'https://huggingface.co' + m[1], date: '', summary: '', source: src.name, channel: src.channel });
    if (out.length >= 12) break;
  }
  return out;
}

function parseAtom(xml, src) {
  const out = [];
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  for (const e of entries) {
    const title = strip((e.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const url = ((e.match(/<id>([\s\S]*?)<\/id>/) || [])[1] || '').trim();
    const date = ((e.match(/<published>([\s\S]*?)<\/published>/) || [])[1] || '').slice(0, 10);
    const summary = strip((e.match(/<summary>([\s\S]*?)<\/summary>/) || [])[1] || '').slice(0, 220);
    if (title) out.push({ title, url, date, summary, source: src.name, channel: src.channel });
  }
  return out;
}
function parseLinks(html, src, base) {
  const out = [];
  const re = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1]; const text = strip(m[2]);
    if (!text || text.length < 8 || text.length > 120) continue;
    if (/papers\/|\/article\/|\/news\//.test(href) && !/changelog|guide/.test(href)) {
      const url = href.startsWith('http') ? href : base + href.replace(/^\//, '');
      out.push({ title: text, url, date: '', summary: '', source: src.name, channel: src.channel });
    }
    if (out.length >= 12) break;
  }
  return out;
}

const items = []; const errors = [];
for (const src of sources) {
  if (src.type === 'local') {
    const lp = path.join(root, 'assets', src.file || 'xhs.json');
    if (existsSync(lp)) {
      try {
        const j = JSON.parse(readFileSync(lp, 'utf8'));
        const all = (j.items || []);
        const keep = (src.filter || []).length ? all.filter((x) => (src.filter || []).some((k) => (x.title || '').includes(k))) : all;
        const got = keep.map((x) => ({ title: x.title, url: x.url, date: x.date || j.updatedAt || '', summary: [x.author ? x.author : '', x.likes ? '赞 ' + x.likes : ''].filter(Boolean).join(' · '), source: src.name, channel: src.channel }));
        items.push(...got);
        console.log(`ok ${src.id}: ${got.length}`);
      } catch (e) { errors.push({ id: src.id, err: 'local parse' }); console.log(`fail ${src.id}: local parse`); }
    } else {
      console.log(`skip ${src.id}: no ${src.file || 'xhs.json'}`);
    }
    continue;
  }
  try {
    let txt;
    try { txt = await get(src.url, src.proxy); }
    catch (e1) {
      if (/429|timeout|aborted|fetch failed/i.test(String(e1.message))) { await new Promise((r) => setTimeout(r, 4000)); txt = await get(src.url, src.proxy); }
      else throw e1;
    }
    const base = new URL(src.url).origin + '/';
    const got = src.type === 'atom' ? parseAtom(txt, src)
      : src.type === 'json' ? parseJson(txt, src)
      : src.type === 'rss' ? parseRss(txt, src)
      : src.type === 'stories' ? parseStories(txt, src)
      : src.type === 'github' ? parseGithub(txt, src)
      : src.type === 'hf' ? parseHF(txt, src)
      : parseLinks(txt, src, base);
    items.push(...got);
    console.log(`ok ${src.id}: ${got.length}`);
  } catch (e) {
    errors.push({ id: src.id, err: String(e.message || e) });
    console.log(`fail ${src.id}: ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 800));
}
// dedup by url then title
const seen = new Set(); const uniq = [];
for (const it of items) {
  const k = it.url || it.title;
  if (seen.has(k)) continue; seen.add(k); uniq.push(it);
}
const feed = { updatedAt: new Date().toISOString().slice(0, 10), count: uniq.length, errors, items: uniq };
writeFileSync(path.join(root, 'assets/feed.json'), JSON.stringify(feed, null, 2));
writeFileSync(path.join(root, 'assets/feed.js'), 'window.EA_FEED = ' + JSON.stringify(feed) + ';');
console.log(`feed.json: ${uniq.length} items, ${errors.length} errors`);
