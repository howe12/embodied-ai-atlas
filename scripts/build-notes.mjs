#!/usr/bin/env node
/* 读取 knowledge/papers 下的 JSON，生成 assets/pixel/notes-data.js */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = path.join(root, 'knowledge/papers');
const files = existsSync(base) ? readdirSync(base, { recursive: true }).filter((f) => String(f).endsWith('.json')) : [];
const notes = files.map((f) => JSON.parse(readFileSync(path.join(base, f), 'utf8')));
notes.sort((a, b) => (a.order || 99) - (b.order || 99) || String(a.id).localeCompare(String(b.id)));
writeFileSync(path.join(root, 'assets/pixel/notes-data.js'), 'window.EA_NOTES = ' + JSON.stringify(notes, null, 2) + ';\n');
console.log(`notes: ${notes.length}`);
