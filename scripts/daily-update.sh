#!/bin/bash
# 每日抓取 + 重建 + 打包（不经过模型，0 token）
set -u
cd /develop/IDEA/Research/embodied-ai-atlas || exit 1
LOG="${ATLAS_LOG:-$HOME/.dsh/logs/atlas-daily.log}"
{
  echo "[$(date '+%F %T')] start"
  python3 scripts/fetch-xhs.py >>"$LOG" 2>&1 || true
  python3 scripts/fetch-xhs-content.py 12 >>"$LOG" 2>&1 || true
  [ -d "$HOME/.dsh/weread-profile" ] && python3 scripts/fetch-weread.py >>"$LOG" 2>&1 || true
  node scripts/fetch-feeds.mjs
  node scripts/archive.mjs
  python3 scripts/fetch-content.py 60 >>"$LOG" 2>&1 || true
  node scripts/observe-queue.mjs
  node scripts/absorb-queue.mjs
  python3 scripts/archive-db.py sync
  node scripts/bump-meta.mjs
  node scripts/build-data-json.mjs
  node scripts/pack-site.mjs
  # 提交并推送（公开站才会更新）；失败不影响本地
  if ! git diff --quiet || ! git diff --cached --quiet; then
    git add -A
    git -c user.name="huohaijie" -c user.email="10360882+huo-haijie@user.noreply.gitee.com" commit -qm "daily update $(date '+%F')"
    https_proxy="${CLASH_PROXY:-http://127.0.0.1:7897}" git push origin main || echo "[push failed]"
  fi
  echo "[$(date '+%F %T')] done"
} >>"$LOG" 2>&1
