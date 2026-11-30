#!/usr/bin/env node
/* 合并吸收卡：data/absorb-result*.json（数组）→ assets/absorption.js */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => { const w = {}; new Function('window', readFileSync(path.join(root, f), 'utf8'))(w); return w; };
const abs = load('assets/absorption.js').EA_ABSORB || {};
const concepts = new Set((load('assets/concepts.js').EA_CONCEPTS || []).map((c) => c.id));
const files = readdirSync(path.join(root, 'data')).filter((f) => /^absorb-result.*\.json$/.test(f));
let added = 0, skipped = 0;
for (const f of files) {
  const arr = JSON.parse(readFileSync(path.join(root, 'data', f), 'utf8'));
  for (const x of arr) {
    if (!x || !x.url || abs[x.url]) { skipped++; continue; }
    const anchor = (x.anchor || []).filter((id) => concepts.has(id));
    if (!anchor.length) { skipped++; continue; }
    abs[x.url] = { anchor, same: x.same || '', delta: x.delta || '', cause: x.cause || '', transferable: x.transferable || '', evidence: x.evidence || '' };
    added++;
  }
}
writeFileSync(path.join(root, 'assets/absorption.js'), '/* 吸收卡（脚本合并） */\nwindow.EA_ABSORB = ' + JSON.stringify(abs, null, 2) + ';\n');
console.log(`absorb merge: +${added}, skipped ${skipped}, total ${Object.keys(abs).length}`);
