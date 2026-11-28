#!/usr/bin/env node
/**
 * 从 assets/data.js（唯一数据源）生成 assets/data.json。
 *
 * 用法： node scripts/build-data-json.mjs
 * 说明： 页面在 HTTP 环境下会读取 data.json 做“在线数据源/版本检查”；
 *        file:// 打开时直接使用 data.js，二者等价。
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcPath = path.join(root, 'assets', 'data.js');
const outPath = path.join(root, 'assets', 'data.json');

const src = await readFile(srcPath, 'utf8');
const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(src, sandbox, { filename: 'data.js' });

const data = sandbox.window.EA_DATA;
if (!data || !data.meta) {
  console.error('✗ 未能在 data.js 中找到 window.EA_DATA');
  process.exit(1);
}

const json = JSON.stringify(data, null, 2) + '\n';
await writeFile(outPath, json, 'utf8');

const size = (Buffer.byteLength(json) / 1024).toFixed(1);
console.log(`✓ assets/data.json 已生成  v${data.meta.version}  ${data.companies.length} 家企业  ${size} KB`);
