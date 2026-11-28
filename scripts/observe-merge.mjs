#!/usr/bin/env node
/* 合并模型产出：data/observe-result.json（数组）→ assets/observations.js */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const resPath = path.join(root, 'data/observe-result.json');
if (!existsSync(resPath)) { console.error('缺 data/observe-result.json'); process.exit(1); }
const incoming = JSON.parse(readFileSync(resPath, 'utf8'));
const w = {};
new Function('window', readFileSync(path.join(root, 'assets/observations.js'), 'utf8'))(w);
const byUrl = new Map((w.EA_OBS || []).map((o) => [o.url, o]));
let added = 0, skipped = 0;
for (const o of incoming) {
  const need = ['title', 'url', 'layer', 'problem', 'idea', 'innovation'];
  if (!o || need.some((k) => !o[k])) { skipped++; continue; }
  if (byUrl.has(o.url)) { skipped++; continue; }
  byUrl.set(o.url, {
    id: (o.id || 'obs-' + (added + 1)), date: o.date || new Date().toISOString().slice(0, 10),
    channel: o.channel || '论文', basis: o.basis || '摘要',
    title: o.title, url: o.url, layer: o.layer, problem: o.problem, idea: o.idea,
    innovation: o.innovation, knowledge: Array.isArray(o.knowledge) ? o.knowledge.slice(0, 5) : [],
    confidence: o.confidence || 'mid'
  });
  added++;
}
const all = [...byUrl.values()];
writeFileSync(path.join(root, 'assets/observations.js'),
  '/* 第一性原理解读（脚本生成，勿手改格式） */\nwindow.EA_OBS = ' + JSON.stringify(all, null, 2) + ';\n');
console.log(`merge: +${added}，跳过 ${skipped}，共 ${all.length}`);
