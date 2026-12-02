#!/usr/bin/env node
/* 合并吸收卡：已锚定 → absorption.js；无锚点 → absorb-pending.json；记录 processed */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => { const w = {}; new Function('window', readFileSync(path.join(root, f), 'utf8'))(w); return w; };
const abs = load('assets/absorption.js').EA_ABSORB || {};
const concepts = new Set((load('assets/concepts.js').EA_CONCEPTS || []).map((c) => c.id));
const files = readdirSync(path.join(root, 'data')).filter((f) => /^absorb-result.*\.json$/.test(f));
const pendingFile = path.join(root, 'data/absorb-pending.json');
const processedFile = path.join(root, 'data/absorb-processed.json');
const pending = existsSync(pendingFile) ? JSON.parse(readFileSync(pendingFile, 'utf8')) : [];
const pendingMap = new Map(pending.map((x) => [x.url, x]));
const processed = new Set(existsSync(processedFile) ? JSON.parse(readFileSync(processedFile, 'utf8')) : []);
let added = 0, skipped = 0, pendingCount = 0;
for (const f of files) {
  const arr = JSON.parse(readFileSync(path.join(root, 'data', f), 'utf8'));
  for (const x of arr) {
    if (!x || !x.url) { skipped++; continue; }
    if (abs[x.url]) { processed.add(x.url); skipped++; continue; }
    const anchor = (x.anchor || []).filter((id) => concepts.has(id));
    if (!anchor.length) {
      pendingMap.set(x.url, { url: x.url, anchor: [], same: x.same || '', delta: x.delta || '', cause: x.cause || '', transferable: x.transferable || '', evidence: x.evidence || '' });
      processed.add(x.url); pendingCount++; continue;
    }
    abs[x.url] = { anchor, same: x.same || '', delta: x.delta || '', cause: x.cause || '', transferable: x.transferable || '', evidence: x.evidence || '' };
    pendingMap.delete(x.url);
    processed.add(x.url); added++;
  }
}
writeFileSync(path.join(root, 'assets/absorption.js'), '/* 吸收卡（脚本合并） */\nwindow.EA_ABSORB = ' + JSON.stringify(abs, null, 2) + ';\n');
writeFileSync(pendingFile, JSON.stringify([...pendingMap.values()], null, 2));
writeFileSync(processedFile, JSON.stringify([...processed].sort(), null, 2));
console.log(`absorb merge: +${added}, pending ${pendingMap.size}, skipped ${skipped}, total ${Object.keys(abs).length}`);
