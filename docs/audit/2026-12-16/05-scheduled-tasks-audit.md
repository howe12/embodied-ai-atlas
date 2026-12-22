# 05 定时任务、调度与日志覆盖审计

- 仓库：`https://github.com/howe12/embodied-ai-atlas`
- 审计分支/基线：`audit/atlas-p0` / `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`
- 审计日期：2026-12-16（Asia/Shanghai）；统计窗口：2026-12-09 00:00:00 至 2026-12-15 23:59:59（7 个完整自然日）
- 只读边界：未运行抓取、写库、合并、构建、打包、发布或 git 提交；未修改定时配置。
- 证据标注：**已验证 / 推断 / 未核实**。本文件只记录任务 ID、标题、时间、状态，不转录提示词全文或任何私人内容。
- 完整复算命令见 [09-data-statistics.json](09-data-statistics.json)。

## 0. 结论

1. **调用模型的是 DSH 会话/子代理，不是系统 cron，也不是仓库脚本。** 仓库脚本只做抓取、队列、合并结果文件、构建和打包；脚本中没有任何模型 API 调用。`scripts/daily-update.sh:2` 也明确写「不经过模型，0 token」。
2. **系统 crontab 负责 08:00 的无模型日更**：`0 8 * * * /develop/IDEA/Research/embodied-ai-atlas/scripts/daily-update.sh`。窗口内 7/7 天在 08:00:01 启动、08:05:09–08:05:52 结束。它负责抓 feed、归档、正文、建两个队列、同步 SQLite、bump 版本、构建、打包、commit/push，**不负责四问/吸收合并**。
3. **DSH 调度负责三个模型任务**：08:40「解读队列日更」、09:20「吸收卡日更」、周一 09:30「具身框架解读周报」。窗口内观测到 15 个子代理会话：7 个解读、7 个吸收、1 个周报；对应 7 个 obs commit、7 个 absorb commit、1 个 digest commit。
4. **GitHub Actions 只负责部署**：`pages.yml` 只有 `push main` 和 `workflow_dispatch`，没有定时任务，也没有业务测试。窗口内 22 次 push 触发了 44 个成功 workflow run（22 个 Deploy Pages + 22 个 Pages 内部 build）。
5. **DSH 提醒不是系统 cron 保证**。08:40/09:20/09:30 的到点触发依赖 DSH 运行时会话投递和主会话分派子代理；本审计只证明窗口内观测到了会话和提交，不能推导为长期必然触发。`schedule.json` 的 `deliveryHistory` 已被裁剪，只有 `lastDelivery`。
6. **没有重试/历史补处理**。cron 的 `daily-update.sh` 没有 `set -e`、没有锁、失败后继续；`fetch-content` 的 blocked 条目不会重试；队列只从当前 feed 取候选；吸收 pending 被标记 processed 后不再重试。**存在并发写入 main 的风险**：2026-12-09 08:05 push 被拒绝，日志只有 `[push failed]`，reflog 显示 08:41 有一次 rebase 才恢复。
7. **实际存在但不应误读**：`daily-update.sh` 的 08:05 `absorb-queue` 早于 08:40 的四问合并，因此早间吸收队列是旧的；09:20 吸收子代理会运行 `npm run absorb:queue` 重建队列后再生成/合并（窗口内 7/7 天如此；12-13 先探测性读过旧队列后立即重建）。这是操作约定，不是日更脚本的保证。

## 1. 配置清单（存在什么）

### 1.1 系统 crontab

只读复现：`crontab -l`

```
0 8 * * * /develop/IDEA/Research/embodied-ai-atlas/scripts/daily-update.sh
```

- 时区：主机本地为 CST（Asia/Shanghai，`date` 输出 `CST +0800`）。该 cron 每日 08:00 运行一次，不重试。
- 运行目录：`scripts/daily-update.sh:4` 显式 `cd /develop/IDEA/Research/embodied-ai-atlas`，即生产工作树，不是审计工作树 `atlas-p0`。
- 该脚本内**不调用模型**；它负责 12-09..12-15 的 feed/正文/队列/版本/打包/提交/推送。
- 其他 cron 条目（`intel_collect` 等）与本仓库无关，未纳入统计。

### 1.2 DSH 调度存储

只读来源：`~/.dsh/storages/schedule.json`（`tables.tasks` 共 3 条，均 `status=active`，目标为当前主会话；不记录会话 ID 与提示词全文）。

| 任务 ID | 标题 | 类型 | 计划时间（Asia/Shanghai） | 状态 | 下次计划（本地） | 最近投递（`lastDelivery`，本地） |
|---|---|---|---|---|---|---|
| `schedule-395e9eed-f868-4c09-8eef-30ecf1b35961` | 具身框架解读周报 | weekly，周一 | 09:30 | active | 2026-12-21 09:30 | 2026-12-14 09:30 |
| `schedule-49d15949-ebdf-4447-babe-936fda337062` | 解读队列日更 | daily | 08:40 | active | 2026-12-17 08:40 | 2026-12-16 08:40 |
| `schedule-19c1aec3-fac9-45d0-b3dd-f0e1d0db4839` | 吸收卡日更 | daily | 09:20 | active | 2026-12-17 09:20 | 2026-12-16 09:20 |

- 时间换算：`lastDelivery.deliveredAt` 为 UTC；例如 `2026-12-16T00:40:00.144Z` 对应本地 08:40。计划时间字段 `record.time` 为 `08:40:00.000` / `09:20:00.000` / `09:30:00.000`，`record.timeZone=Asia/Shanghai`。
- `deliveryHistory` 仅保留字符串标记 `records`、`earlierRecordsUnavailable`、`earlierRecordsPruned`，**没有窗口内逐日投递记录**；因此「每天 08:40/09:20 被提醒」只能用子代理会话时间 + commit 时间推断。

### 1.3 GitHub Actions

`GitHub` 仓库公开 API 与 `.github/workflows/pages.yml`：

- 触发：`push` 到 `main`；`workflow_dispatch`。**没有 `schedule` 触发器**。
- 行为：checkout → configure-pages → upload-pages-artifact（`path: .`）→ deploy-pages。**不做抓取、不调用模型、不做内容测试**。
- 并发：`concurrency.group=pages`、`cancel-in-progress=true`；这只对 Pages 部署互斥，不是数据/提交锁。
- 公开 API（2026-12-16 读取）窗口内统计：`created=2026-12-09..2026-12-15` 返回 44 个 run，全部 `conclusion=success`；其中 22 个 `Deploy Pages`（event=push）+ 22 个 `pages build and deployment`（event=dynamic，GitHub Pages 内部构建）。
- 22 个 push 与窗口内 commit 对得上：7 个 daily + 7 个 obs + 7 个 absorb + 1 个 digest = 22。

### 1.4 仓库脚本入口

`package.json:7-23` 和 `scripts/` 中的入口：

| 入口 | 谁调用 | 调用模型 | 合并/写入 | 是否推 main |
|---|---|---|---|---|
| `scripts/fetch-feeds.mjs` | cron `daily-update.sh:11` | 否 | 写 `assets/feed.json`/`feed.js`；按源抓取、错误写入 `errors` | 否 |
| `scripts/archive.mjs` | cron `:12` | 否 | feed → `assets/archive.json`；URL 去重 | 否 |
| `scripts/fetch-content.py` | cron `:13` | 否 | 写 `data/contents/` + `data/contents.json`；`only_new` | 否 |
| `scripts/observe-queue.mjs` | cron `:14` | 否 | 当前 feed/未解读 → `data/observe-queue.json` + prompt | 否 |
| `scripts/absorb-queue.mjs` | cron `:15`；DSH 吸收子代理会手动再跑 | 否 | 当前 feed∩已解读/未吸收 → `data/absorb-queue.json` + prompt | 否 |
| `scripts/observe-merge.mjs` | **DSH 08:40 子代理** | 否（消费模型产出） | `data/observe-result.json` → `assets/observations.js` | 否（子代理随后 commit/push） |
| `scripts/absorb-merge.mjs` | **DSH 09:20 子代理** | 否（消费模型产出） | `data/absorb-result*.json` → `assets/absorption.js` + pending/processed | 否（子代理随后 commit/push） |
| `scripts/archive-db.py` | cron `:16`；DSH obs 子代理 | 否 | `assets/archive.json` → `data/archive.db`（FTS5） | 否 |
| `scripts/bump-meta.mjs` | cron `:17` | 否 | `assets/data.js` meta 版本/日期/changelog | 否 |
| `scripts/build-data-json.mjs` | cron `:18`；DSH 子代理 | 否 | `assets/data.js` → `assets/data.json` | 否 |
| `scripts/pack-site.mjs` | cron `:19`；DSH 子代理 | 否 | 打 `dist/embodied-ai-atlas-site.zip`（`dist/` 被 ignore） | 否 |
| `scripts/observe-queue.mjs` / `absorb-queue.mjs` | 各模型子代理也可手动运行 | 否 | 重建队列 | 否 |

**结论**：仓库脚本都不调用模型；模型只能由 DSH 会话/子代理发起。合并动作按类型分给不同执行者：feed→archive 由 cron 合并；obs 结果由 08:40 子代理合并；absorb 结果由 09:20 子代理合并。cron 的 `daily-update.sh` 从不调用 `observe-merge` 或 `absorb-merge`。

## 2. 任务依赖与时间线

### 2.1 依赖图

```text
系统 cron 0 8 * * *  (Asia/Shanghai)
  └─ scripts/daily-update.sh  [无模型]
       ├─ fetch-xhs / fetch-xhs-content / fetch-weread   (|| true)
       ├─ fetch-feeds.mjs        (当前 feed)
       ├─ archive.mjs            (feed -> archive)
       ├─ fetch-content.py 60    (only_new; 短摘要优先)
       ├─ observe-queue.mjs      (feed + observations)
       ├─ absorb-queue.mjs       (feed + observations)  <-- 早于四问合并，通常是旧的
       ├─ archive-db.py sync
       ├─ bump-meta.mjs          (无条件按日期 bump)
       ├─ build-data-json.mjs
       ├─ pack-site.mjs
       └─ git add -A / commit / push main ──► GitHub Actions Deploy Pages

DSH 调度 08:40 解读队列日更
  └─ 主会话接收提醒 → 08:40–08:44 子代理
       ├─ 读 data/observe-queue.json + observe-prompt
       ├─ 模型生成 data/observe-result.json
       ├─ npm run obs:merge → observations.js
       ├─ archive-db sync / build-data-json / pack-site
       └─ git add observations.js observe-result.json / commit / push main ──► Actions

DSH 调度 09:20 吸收卡日更
  └─ 主会话接收提醒 → 09:20–09:24 子代理
       ├─ npm run absorb:queue   (重建，纳入 08:40 新解读)
       ├─ 读 absorb-queue.json + absorb-prompt
       ├─ 模型生成 data/absorb-result-N.json
       ├─ npm run absorb:merge → absorption.js / pending / processed
       ├─ build-data-json / pack-site
       └─ git add 指定文件 / commit / push main ──► Actions

DSH 调度 周一 09:30 具身框架解读周报
  └─ 主会话接收提醒 → 子代理
       ├─ 读 feed/papers 选 1–2 个框架
       ├─ 追加 assets/digest.js
       ├─ build-data-json / pack-site
       └─ git add digest.js / commit / push main ──► Actions
```

### 2.2 窗口内逐日时间线（Asia/Shanghai）

| 日期 | cron 起止 | feed 条数/错误 | 正文 成功/尝试 | 08:05 解读队列 | obs commit（时间，新增） | 08:05 吸收队列 | absorb commit（时间，新增卡） | Actions push 数 |
|---|---|---|---:|---:|---|---:|---|---:|
| 12-09 | 08:00:01–08:05:52 | 264/0 | 11/60 | 56 | `6b47155` 08:50，+56 | 3 | `1ed7329` 09:29，+17（队列 59） | 3 |
| 12-10 | 08:00:01–08:05:32 | 263/0 | 15/60 | 60 | `e128f69` 08:46，+60 | 0 | `196375d` 09:30，+22（队列 60） | 3 |
| 12-11 | 08:00:01–08:05:29 | 264/0 | 13/60 | 48 | `3f07f72` 08:47，+48 | 0 | `df01da5` 09:26，+24（队列 48） | 3 |
| 12-12 | 08:00:01–08:05:34 | 264/0 | 11/60 | 58 | `6c28384` 08:46，+58 | 0 | `b83b704` 09:26，+22（队列 58） | 3 |
| 12-13 | 08:00:01–08:05:45 | 266/0 | 9/60 | 20 | `b8d0700` 08:43，+20 | 0 | `0dc42fd` 09:25，+1（队列 20） | 3 |
| 12-14 | 08:00:01–08:05:09 | 265/0 | 12/60 | 22 | `25a43bf` 08:43，+22 | 0 | `3ecbe35` 09:28，+0（队列 22，全部 pending） | 4（含周报） |
| 12-15 | 08:00:01–08:05:17 | 269/0 | 10/60 | 45 | `a141e76` 08:48，+45 | 1 | `82674f0` 09:29，+12（队列 46） | 3 |

窗口内 DSH 子代理会话（由 `session.v4.jsonl.zstd` 头部 `createdAt`、`origin=subagent`、parentSession 指向主会话统计，共 15 个）：

- 08:40 解读：12-09 08:42:00、12-10 08:40:24、12-11 08:40:23、12-12 08:40:52、12-13 08:40:34、12-14 08:40:26、12-15 08:44:04；
- 09:20 吸收：12-09 09:20:19、12-10 09:20:20、12-11 09:20:39、12-12 09:20:20、12-13 09:20:21、12-14 09:23:49、12-15 09:21:22；
- 周报：12-14 09:35:29（周一；commit `5c4ad39` 09:43，`assets/digest.js` +2）。

另有 12-09 08:05 push 失败后的手工/会话恢复：日志 `atlas-daily.log:909` 只有 `[push failed]`；生产工作树 reflog 显示 `08:41:18 rebase (start) → FETCH_HEAD`，随后 Actions 接收 `5b71516` 并部署；触发者未记录（**未核实**）。

### 2.3 四种状态逐项区分

| 机制 | 配置存在 | 被触发 | 成功完成 | 内容实际变化 |
|---|---|---|---|---|
| 系统 cron daily | 已验证（`crontab -l`） | 已验证（窗口 7/7 08:00:01 start） | 已验证（7/7 done；但脚本不传播失败，无 exit code 记录） | 7/7 新增归档；正文 81/420 成功；7/7 bump 版本；最终 7/7 push 成功（12-09 首次 push 被拒，08:41 rebase 后成功）；12-02（窗口外）单源失败仍发布 |
| DSH 解读 08:40 | 已验证（schedule.json） | 推断 + 会话验证（7/7 子代理，08:40–08:44 启动） | 已验证（7/7 obs commit，共 +309 条解读） | 12-15 解读数 796（窗口初 487；+309） |
| DSH 吸收 09:20 | 已验证（schedule.json） | 推断 + 会话验证（7/7 子代理，09:20–09:24 启动） | 已验证（7/7 absorb commit） | +98 张吸收卡；12-14 处理 22 条但 0 张卡，全部进 pending；pending 未消失 |
| DSH 周报 周一 09:30 | 已验证（schedule.json，weekdays=[1]） | 会话验证（12-14 09:35 周报子代理，窗口内 1/1 个周一） | 已验证（`5c4ad39` 09:43） | `assets/digest.js` +2（WM4VLA / WarpGeo-VLA） |
| GitHub Actions | 已验证（pages.yml，无 schedule） | 已验证（窗口 22 次 push；44 个 run） | 已验证（44/44 success） | 每次 push 均部署；未逐页比对公开页面 diff（未核实） |

**证据说明**：`schedule.json` 的 `lastDelivery` 只保留最近一次（周报 12-14、解读/吸收 12-16，均晚于窗口）。窗口内「被触发」不是直接读取投递历史，而是由「固定计划时间 + 子代理会话头部时间 + 同一上午 commit」三组证据连接得出。若未来 DSH 会话被人工提前/延后创建，这种方法可能误分类；当前窗口没有异常会话（除周报在 09:35 创建，符合 09:30 计划）。

## 3. 重试、断点、互斥与历史补处理

| 机制 | 重试 | 断点恢复 | 并发互斥 | 历史补处理 | 证据 |
|---|---|---|---|---|---|
| `daily-update.sh` | 无 | 无；失败步骤后的步骤继续 | 无（无 flock/锁文件） | 无 | `scripts/daily-update.sh:2,8-26` |
| `fetch-feeds.mjs` | 仅对 HTTP 429/timeout/aborted/fetch failed 等第 4 秒重试一次 | 无；每次从当前 feed 列表重新开始 | 无 | 无 | `scripts/fetch-feeds.mjs:161-167` |
| `fetch-content.py` | 无；`blocked` 条目仍在 contents 索引，`only_new` 下次跳过 | 仅 URL 级 `only_new`，没有“仅重试 blocked”的路径 | 无 | 无 | `scripts/fetch-content.py:85,99-100` |
| `observe-queue` / `absorb-queue` | 无 | 每次覆盖队列文件；只能从当前 feed 重建 | 无 | 无；不读 archive | `scripts/observe-queue.mjs:8-27`、`scripts/absorb-queue.mjs:8-22` |
| `observe-merge` | URL 幂等：同 URL 已存在则跳过，可再次运行 | 结果文件 `data/observe-result.json` 每次整份覆盖；无 per-item checkpoint | 无 | 无；未合并项只有在仍留在 feed 时才会再进队列 | `scripts/observe-merge.mjs:13-30` |
| `absorb-merge` | URL 幂等；无 anchor 的条目会记 `processed` 并进 pending，之后队列不再包含 | 无 | 无 | 无；pending 不会自动重试 | `scripts/absorb-merge.mjs:21-34` |
| DSH 子代理 | 无配置重试；失败或超时后需要主会话/人工再次分派 | 无 per-batch checkpoint；每次全量读取队列 | 无；与 cron 并发写 main 没有锁 | 无；队列只覆盖当前 feed | 会话工具命令 + `schedule.json`（无 retry 字段） |
| `git push` | 无 pull/rebase；失败只有 `[push failed]` | 本地 commit 保留；下次 push 可携带未推 commit | 无；与模型子代理 push 竞争 | 无 | `scripts/daily-update.sh:21-24`；12-09 日志 `:909` 与 reflog |
| GitHub Actions | 无业务重试；GitHub 平台重跑不等于数据重抓 | 以新 commit 构建为准 | `concurrency: pages`、`cancel-in-progress: true` 只防 Pages 部署并发 | 无 | `.github/workflows/pages.yml:10-12` |

**12-09 恢复样本**：08:05 daily commit 完成、push 被拒（`atlas-daily.log:909`）；08:41 reflog 执行 rebase 到 `FETCH_HEAD`；08:41 Actions 收到 `5b71516` 并部署；08:50 obs commit 后再次 push。说明 push 失败不会丢本地 commit，但恢复依赖人工/后续会话的 rebase/push，不是自动化保证。窗口内其他 6 天没有 push 失败。

**历史补处理缺失**：无任何代码读取 `assets/archive.json` 来补建 observe/absorb 队列；无 backfill 脚本或定时任务。`scripts/archive-db.py` 的本地 FTS 只用于检索（`archive-db.py:44-69`），且对已存在行不更新 FTS 索引（`:26-31` 只更新 `last_seen/title`）。因此一旦条目滑出 feed 或未满足门槛，当前系统没有自动补处理路径。

## 4. 日志覆盖与未知项

### 4.1 可用日志与覆盖

| 来源 | 覆盖 | 内容 | 缺口 |
|---|---|---|---|
| `~/.dsh/logs/atlas-daily.log` | 2026-11-28 至 2026-12-16，共 21 次 start/done；窗口 7 次完整 | cron 脚本 stdout/stderr；含每源 `ok/fail`、feed/归档/队列/正文计数、meta、push 结果 | 无退出码记录；无逐 URL 正文结果；无每源正文成功归属；无重试记录；12-09 只有 `[push failed]`，没有后续 rebase 记录 |
| `~/.dsh/storages/schedule.json` | 当前 3 条任务，仅最近投递 | 任务 ID/标题/类型/时间/状态/`lastDelivery` | `deliveryHistory` 已裁剪；无逐日投递记录；无失败记录 |
| `~/.dsh/sessions/--develop-IDEA-Research--/` | 窗口内 15 个子代理会话（7+7+1） | 会话头部时间、父会话、任务委派、工具调用/结果 | 不能证明每次投递都成功；没有模型 token/成本字段；会话文件体量大，不是运行日志 |
| GitHub Actions 公开 API | 窗口内 44 个 run | 触发事件、head SHA、conclusion、时间 | 不提供每次页面内容 diff；不是业务数据日志 |
| Git 历史/reflog | 全仓库 | commit 时间、文件变化；生产 worktree reflog 显示 12-09 rebase | reflog 不含执行者/命令来源；无法替代运行日志 |
| `data/contents.json` | 当前 1158 条 URL 的最新生效状态 | `fetchedAt`、`status`、`chars` | 每次尝试覆盖，无历史；blocked 不会变成记录可重试事件 |

窗口内 7 次日更和 22 次 push 的事件都能从上述来源重建；但「每次正文尝试的失败原因」「每次 DSH 提醒是否实际送达」「模型调用次数/耗时」不可从现有日志得到。

### 4.2 未知项（未核实）

1. **DSH 逐日投递成功记录**：`deliveryHistory` 已裁剪；窗口内「触发」是会话时间推断，不是 store 的直接记录。
2. **模型调用次数、token、耗时**：仓库脚本没有模型调用；本审计未从会话或日志中取得可审计的 token 统计（也未读取模型计费记录）。
3. **`jqzx` / `aihot-hot` / `aihot-items` 连续 7 天返回 0 条的原因**：日志只记 `ok …: 0`；未执行抓取，无法区分上游改版、解析器不匹配或源停更。
4. **`fetch-content` blocked 条目是否可通过重试恢复**：当前代码永久跳过；未做网络复测。
5. **12-09 08:41 rebase 的触发者**：reflog 只有时间与操作，没有操作者/命令来源。
6. **Actions 每次部署后页面内容是否与 commit 一致**：API 显示部署 `success`，未逐页抓取比对。
7. **窗口外/更早的调度与失败历史**：`atlas-daily.log` 最早 2026-11-28；更早记录不在本日志。
8. **生产工作树中 ignored 的 pending/队列文件在窗口末的精确值**：`data/absorb-pending.json` 被该日任务覆盖，窗口末值不可恢复；当前值 356（2026-12-16 09:29）。

### 4.3 后续最小记录字段（建议）

若后续用独立日志补齐可观测性，建议每条任务记录至少包含：

- `run_id`、`trigger`（cron / dsh_schedule / manual）、`task_id`（DSH schedule ID 或 `daily`）、`parent_session_id`、`started_at`、`ended_at`（含时区）；
- `source` 或 `stage`、`attempt`、`status`（ok/fail/skipped）、`exit_code`、`error_type`、`error_message`（脱敏）；
- 抓取：`items_fetched`、`items_new`、`content_attempts`、`content_succeeded`；
- 队列：`queue_in`、`queue_eligible`、`queue_processed`、`queue_pending`；
- 模型任务：`prompt_version`、`input_chars`、`input_hash`、`model`、`tokens`（如可得）、`result_items`、`result_rejected`；
- 合并/发布：`merged_items`、`commit_sha`、`push_attempted`、`push_result`、`actions_run_id`、`deployment_result`。
- 对每个 URL 保留最新 `fetched_at/status` 的追加历史，而不是覆盖。

## 5. 限制

- 本报告是只读审计与日志核对，未实际触发任何 DSH 提醒、cron 或 Actions，也未重跑抓取/模型；所有「被触发/完成」均来自既有文件、日志、会话和公开 API。
- DSH 调度依赖宿主会话/运行时；08:40/09:20/09:30 的到点行为不能由系统 crontab 的存在推导，也不能把「定时提醒」理解为「系统 cron 保证」。
- 文中匿名/脱敏：不转录任务提示词全文、不列出账号导出/二维码内容、不贴整份运行日志。
- 09 JSON 中的窗口指标以 2026-12-09..2026-12-15 为准；12-16 数据只作为当前状态补充。
