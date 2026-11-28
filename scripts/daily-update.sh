#!/bin/bash
# 每日抓取 + 重建 + 打包（不经过模型，0 token）
set -u
cd /develop/IDEA/Research/embodied-ai-atlas || exit 1
LOG="${ATLAS_LOG:-$HOME/.dsh/logs/atlas-daily.log}"
{
  echo "[$(date '+%F %T')] start"
  python3 scripts/fetch-xhs.py >>"$LOG" 2>&1 || true
  [ -d "$HOME/.dsh/weread-profile" ] && python3 scripts/fetch-weread.py >>"$LOG" 2>&1 || true
  node scripts/fetch-feeds.mjs
  node scripts/archive.mjs
  python3 scripts/archive-db.py sync
  node scripts/build-data-json.mjs
  node scripts/pack-site.mjs
  echo "[$(date '+%F %T')] done"
} >>"$LOG" 2>&1
