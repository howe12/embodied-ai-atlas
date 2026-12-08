#!/usr/bin/env node
/* 为 content-audit.py 生成数据盘点 JSON（避免 Python 解析 JS 对象字面量） */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (f) => { const w = {}; new Function('window', readFileSync(path.join(root, f), 'utf8'))(w); return w; };
const obs = load('assets/observations.js').EA_OBS || [];
const abs = load('assets/absorption.js').EA_ABSORB || {};
const concepts = load('assets/concepts.js').EA_CONCEPTS || [];
const digest = load('assets/digest.js').EA_DIGEST || [];
const notes = load('assets/pixel/notes-data.js').EA_NOTES || [];
const details = load('assets/pixel/concepts-detail-data.js').EA_CONCEPT_DETAILS || [];
const feed = JSON.parse(readFileSync(path.join(root, 'assets/feed.json'), 'utf8'));
const archive = JSON.parse(readFileSync(path.join(root, 'assets/archive.json'), 'utf8'));
const urls = (xs) => xs.map((x) => x && x.url).filter(Boolean);
const feedUrls = urls(feed.items || []), obsUrls = urls(obs), arcUrls = urls(archive.items || []);
const absVals = Object.values(abs);
const cids = new Set(concepts.map((c) => c.id));
const badAnchors = absVals.flatMap((a) => (a.anchor || []).filter((id) => !cids.has(id)));
const missing = (xs, keys) => xs.filter((x) => keys.some((k) => !x || !x[k])).length;
const dup = (xs) => xs.length - new Set(xs).size;
const out = {
  counts: {
    observations: obs.length, absorption: absVals.length, concepts: concepts.length,
    concept_details: details.length, notes: notes.length, digest: digest.length,
    feed: (feed.items || []).length, archive: (archive.items || []).length,
  },
  overlaps: {
    feed_obs: feedUrls.filter((u) => new Set(obsUrls).has(u)).length,
    obs_archive: obsUrls.filter((u) => new Set(arcUrls).has(u)).length,
    feed_duplicate_urls: dup(feedUrls), archive_duplicate_urls: dup(arcUrls),
  },
  quality: {
    observations_missing_required: missing(obs, ['title', 'url', 'layer', 'problem', 'idea', 'innovation']),
    observations_missing_knowledge3: obs.filter((o) => !Array.isArray(o.knowledge) || o.knowledge.length !== 3).length,
    absorption_invalid_anchors: badAnchors.length,
    absorption_empty_anchor: absVals.filter((a) => !(a.anchor || []).length).length,
    digest_missing_sources: digest.filter((d) => !(d.sources || []).length).length,
    notes_missing_claims: notes.filter((n) => !(n.claims || []).length).length,
    concept_details_without_evidence: details.filter((d) => !(d.evidence || []).length).length,
  },
  concept_coverage: concepts.map((c) => ({
    id: c.id, name: c.name, layer: c.layer,
    absorption: absVals.filter((a) => (a.anchor || []).includes(c.id)).length,
    detail: details.some((d) => d.id === c.id),
  })).sort((a, b) => b.absorption - a.absorption),
  digest: digest.map((d) => ({ id: d.id, title: d.title, date: d.date })),
  notes: notes.map((n) => ({ id: n.id, title: n.source && n.source.title, claims: (n.claims || []).length })),
  details: details.map((d) => ({ id: d.id, name: d.name, evidence: (d.evidence || []).length })),
};
writeFileSync(path.join(root, 'data/content-audit-data.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out.counts));
