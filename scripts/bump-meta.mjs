#!/usr/bin/env node
/* 每日自动更新 meta.version / updatedAt / nextReview，并追加 changelog */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'assets/data.js');
let s = readFileSync(file, 'utf8');
const today = new Date();
const fmt = (d) => d.toISOString().slice(0, 10);
const todayStr = fmt(today);
const oldUpdated = /updatedAt:\s*'([^']+)'/.exec(s)?.[1] || '';
if (oldUpdated === todayStr) { console.log('meta already bumped for', todayStr); process.exit(0); }
const oldVersion = /version:\s*'([^']+)'/.exec(s)?.[1] || '';
const m = /^(\d{4})\.(\d{2})\.(\d+)$/.exec(oldVersion);
const year = today.getFullYear(), month = String(today.getMonth() + 1).padStart(2, '0');
const nextVersion = m && m[1] === String(year) && m[2] === month ? `${year}.${month}.${Number(m[3]) + 1}` : `${year}.${month}.1`;
const review = new Date(today); review.setDate(review.getDate() + 45);
const reviewStr = fmt(review);
if (oldVersion) s = s.replace(`version: '${oldVersion}'`, `version: '${nextVersion}'`);
s = s.replace(/updatedAt:\s*'[^']*'/, `updatedAt: '${todayStr}'`);
s = s.replace(/nextReview:\s*'[^']*'/, `nextReview: '${reviewStr}'`);
s = s.replace(/changelog:\s*\[/, `changelog: [\n    { v: '${nextVersion}', date: '${todayStr}', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },`);
writeFileSync(file, s);
console.log(`meta ${oldVersion} -> ${nextVersion}, updatedAt ${todayStr}, nextReview ${reviewStr}`);
