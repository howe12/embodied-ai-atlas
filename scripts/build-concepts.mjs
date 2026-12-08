#!/usr/bin/env node
/* 读取 knowledge/concepts 下的 JSON，生成 assets/pixel/concepts-detail-data.js */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = path.join(root, 'knowledge/concepts');
const files = existsSync(base) ? readdirSync(base).filter((f) => f.endsWith('.json')) : [];
const details = files.map((f) => JSON.parse(readFileSync(path.join(base, f), 'utf8')));
writeFileSync(path.join(root, 'assets/pixel/concepts-detail-data.js'), 'window.EA_CONCEPT_DETAILS = ' + JSON.stringify(details, null, 2) + ';\n');
console.log(`concept details: ${details.length}`);
