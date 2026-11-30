#!/usr/bin/env node
/* 生成待解读队列：有摘要且尚未解读的条目 → data/observe-queue.json + 提示词。 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const feed = JSON.parse(readFileSync(path.join(root, 'assets/feed.json'), 'utf8'));

// 读取现有 obs
const w = {};
new Function('window', readFileSync(path.join(root, 'assets/observations.js'), 'utf8'))(w);
const seen = new Set((w.EA_OBS || []).map((o) => o.url));

const contentIdxPath = path.join(root, 'data/contents.json');
const cidx = existsSync(contentIdxPath) ? JSON.parse(readFileSync(contentIdxPath, 'utf8')) : {};
const contentOf = (url) => {
  const c = cidx[url];
  if (!c || c.status !== 'ok' || !c.file) return '';
  const fp = path.join(root, 'data/contents', c.file);
  return existsSync(fp) ? readFileSync(fp, 'utf8').slice(0, 1500) : '';
};
const queue = (feed.items || [])
  .filter((x) => !seen.has(x.url))
  .map((x) => ({ ...x, content: contentOf(x.url) }))
  .filter((x) => (x.summary || '').length > 120 || (x.content || '').length > 300);
writeFileSync(path.join(root, 'data/observe-queue.json'), JSON.stringify(queue, null, 2));

const prompt = `请逐条解读下列条目，输出 JSON 数组，每条字段：
layer（层级，如“感知 · 定位”）、problem（根本问题）、idea（提出了什么）、innovation（相对谁改了什么假设）、knowledge（3 条知识点）、confidence（high/mid/low）、basis（依据，如“arXiv 摘要”）。
规则：只根据给定摘要，不编造；摘要不足则 confidence=low 并在 innovation 写“摘要未给出对比”。保留原 title/url/date。
条目：
${queue.map((x, i) => `\n[${i + 1}] ${x.title}\nURL: ${x.url}\n摘要: ${x.summary || '（无）'}\n正文摘录: ${(x.content || '（无）').slice(0, 1200)}`).join('\n')}`;
writeFileSync(path.join(root, 'data/observe-prompt.md'), prompt);
console.log(`queue: ${queue.length} 条 → data/observe-queue.json + observe-prompt.md`);
