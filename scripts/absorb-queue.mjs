#!/usr/bin/env node
/* 吸收队列：有正文/摘要、已有解读、尚未吸收的条目 → data/absorb-queue.json + 提示词 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => { const w = {}; new Function('window', readFileSync(path.join(root, f), 'utf8'))(w); return w; };
const feed = JSON.parse(readFileSync(path.join(root, 'assets/feed.json'), 'utf8'));
const obs = load('assets/observations.js').EA_OBS || [];
const abs = load('assets/absorption.js').EA_ABSORB || {};
const processedFile = path.join(root, 'data/absorb-processed.json');
const processed = existsSync(processedFile) ? JSON.parse(readFileSync(processedFile, 'utf8')) : [];
const resultUrls = readdirSync(path.join(root, 'data')).filter((f) => /^absorb-result.*\.json$/.test(f))
  .flatMap((f) => { try { return JSON.parse(readFileSync(path.join(root, 'data', f), 'utf8')).map((x) => x.url); } catch { return []; } });
const concepts = load('assets/concepts.js').EA_CONCEPTS || [];
const cidx = existsSync(path.join(root, 'data/contents.json')) ? JSON.parse(readFileSync(path.join(root, 'data/contents.json'), 'utf8')) : {};
const obsUrls = new Set(obs.map((o) => o.url));
const done = new Set([...Object.keys(abs), ...processed, ...resultUrls.filter(Boolean)]);
const items = (feed.items || []).filter((x) => obsUrls.has(x.url) && !done.has(x.url));
const contentOf = (u) => { const c = cidx[u]; if (!c || c.status !== 'ok') return ''; const fp = path.join(root, 'data/contents', c.file); return existsSync(fp) ? readFileSync(fp, 'utf8').slice(0, 1200) : ''; };
const queue = items.map((x) => ({ ...x, content: contentOf(x.url) }));
writeFileSync(path.join(root, 'data/absorb-queue.json'), JSON.stringify(queue, null, 2));
const conceptList = concepts.map((c) => `${c.id} | ${c.name} | ${c.def}`).join('\n');
writeFileSync(path.join(root, 'data/absorb-prompt.md'), `概念表（锚点只能从这里选）：\n${conceptList}\n\n条目：\n${queue.map((x, i) => `[${i + 1}] ${x.title}\nURL: ${x.url}\n摘要: ${x.summary || '（无）'}\n正文: ${(x.content || '').slice(0, 900)}`).join('\n')}`);
console.log('absorb queue:', queue.length);
