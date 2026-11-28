#!/usr/bin/env node
/**
 * 把整站打包成 zip，方便发给别人或直接上传静态托管。
 *
 * 用法： node scripts/pack-site.mjs
 * 输出： dist/embodied-ai-atlas-site.zip
 */
import { execFileSync } from 'node:child_process';
import { mkdir, rm, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'dist');
const out = path.join(outDir, 'embodied-ai-atlas-site.zip');

await mkdir(outDir, { recursive: true });
await rm(out, { force: true });

const pages = (await readdir(root)).filter((f) => f.endsWith('.html')).sort();
const files = [...pages, 'assets/', 'library/', 'README.md'];

execFileSync('zip', ['-r', '-q', '-X', out, ...files], { cwd: root, stdio: 'inherit' });

console.log(`✓ dist/embodied-ai-atlas-site.zip  (${files.join(' ')}: ${pages.length} 个页面 + library/ 镜像)`);
