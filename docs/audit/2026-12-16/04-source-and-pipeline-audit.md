# 04 来源、采集与发布流水线审计

- 仓库：`https://github.com/howe12/embodied-ai-atlas`
- 审计分支：`audit/atlas-p0`；基线 commit：`d39ca4d8048a8d0b4f83edf01af5764eba628f6c`（`d39ca4d`）
- 审计日期：2026-12-16（Asia/Shanghai）；统计窗口：2026-12-09 00:00:00 至 2026-12-15 23:59:59（Asia/Shanghai，7 个完整自然日）
- 只读边界：未运行抓取、写库、合并、构建、打包、发布或 git 提交。生产工作树 `/develop/IDEA/Research/embodied-ai-atlas` 与审计工作树分开；生产工作树在本轮审计期间是干净的（`git status --porcelain` 无输出），当前 HEAD 为 `07a30fa`。
- 证据标注：**已验证**＝直接读到代码/数据/日志/公开 API；**推断**＝由多个已验证事实连接得出但未直接观测；**未核实**＝当前可见材料不足以判断。
- 编号：本文件风险已映射到 00 总账的统一编号 `ATLAS-001` 等。
- 完整指标、分子分母、未知原因和复算命令见 [09-data-statistics.json](09-data-statistics.json)。

## 0. 结论（先看这里）

| 待验证风险 | 结论 | 状态 | 关键证据 |
|---|---|---|---|
| 相同研究被多个 URL 重复处理 | **仍存在** | 已验证 | 849 条解读只有 841 个唯一标题、8 组同题重复；其中 5 组两个 URL 都有吸收卡，共 13 张卡落在 8 组同题记录上。见 2.1。 |
| 解读/吸收只看到摘要或截断正文 | **仍存在** | 已验证 | 849 条解读中 833 条为「无可用正文」或正文超过 1200 字符被截断；159 张吸收卡全部为摘要或正文前 900 字符。见 2.2。 |
| 老条目滑出 feed 后无法入队 | **仍存在** | 已验证 | 队列只读当前 `assets/feed.json`，不读 `assets/archive.json`。16 条合格旧条目（最早 2026-11-30）留在归档但从未入队；窗口内另有 477/786 条新条目未满足入队门槛。见 2.3。 |
| 四问完成后吸收队列未重建 | **配置文件存在顺序缺口；实际子代理任务已重建** | 已验证 + 推断 | `daily-update.sh` 在四问合并前生成吸收队列（窗口内仅 3/0/0/0/0/0/1 条）；实际 7/7 个 09:20 吸收子代理会话都运行了 `npm run absorb:queue` 重建队列。见 2.4。 |
| 抓取失败仍刷新版本或发布 | **仍存在** | 已验证 | 2026-12-02 `arxiv-ro` HTTP 403、`feed.json` 记 1 个错误，当日仍 bump 到 `v2026.11.51` 并 push 成功。见 2.5。 |
| 本地改动进入自动提交 | **机制仍存在，历史已发生** | 已验证 | `git add -A` 无路径白名单；历史 daily commit `7d7e642` 卷入 `data/observe-prompt.md`、`data/observe-queue.json`，`e08ae70` 卷入 `scripts/daily-update.sh`、`archive.html`。见 2.6。 |
| 公开部署范围过大（附加发现） | **受跟踪的 data 文件对公网可访问** | 已验证 | Pages 上传 `path: "."`；`data/xhs-account1.json` 等受跟踪文件公开返回 HTTP 200。见 2.7。 |

**额外发现：** 解读记录 ID 不唯一。`scripts/observe-merge.mjs:20` 每次合并从 `obs-1` 重新编号，849 条记录只有 525 个唯一 ID（57 组重复，最多 10 条同 ID）。这会直接削弱「用记录 ID 追踪」的能力。见 2.8。

值得保留的现有缓解：`observe-merge` 按 URL 幂等去重、`absorb-merge` 按 URL 幂等；DSH 的解读/吸收子代理用定向 `git add` 而不是 `git add -A`；`fetch-feeds` 对 429/timeout 有一次重试。

## 1. 方法与口径

### 1.1 数据快照

| 对象 | 取值 | 用途 |
|---|---|---|
| 代码/数据基线 | `d39ca4d` | 当前仓库全部代码与 2026-12-16 状态 |
| 生产工作树 HEAD | `07a30fa` | 观察 12-16 运行状态；数据与基线一致（基线只多 `docs/ATLAS-ROADMAP.md`） |
| 窗口末归档/feed/正文索引 | `4715c05`（2026-12-15 08:05 日更 commit） | 窗口内新增、已解读、入队门槛 |
| 窗口末解读 | `a141e76`（2026-12-15 08:48） | 截至 12-15 的解读集合（796 条） |
| 窗口末吸收卡 | `82674f0`（2026-12-15 09:29） | 截至 12-15 的吸收卡集合（145 张） |
| 当前吸收卡/待处理 | `07a30fa` + 生产工作树 ignored 文件 | 12-16 状态；不混入窗口占比 |
| 主日志 | `~/.dsh/logs/atlas-daily.log` | 窗口内 7 次日更；共 1484 行，覆盖 2026-11-28 至 2026-12-16 的 21 次 start/done |
| DSH 会话 | `~/.dsh/sessions/--develop-IDEA-Research--/` | 只用头部时间、父会话、工具命令，不做全文审计 |

### 1.2 指标定义

- **窗口内新增**：`firstSeen` 或提交差异落在 2026-12-09 至 2026-12-15 的记录。
- **唯一标题**：小写化后移除字母、数字、CJK 字符以外的字符再计数；它是「唯一研究」的代理指标，不会合并标题不同但同一研究的情况。
- **已观察运行/成功运行**：日志 `[日期 时间] start` / `ok <source>: N` 行。`ok` 只表示该次抓取和解析未抛异常，**不表示有内容变化**。
- **正文尝试/成功**：`data/contents.json` 中 `fetchedAt` 落在窗口内的 URL 数；成功为 `status=ok`。`fetch-content.py` 使用 `only_new`，同一 URL 正常只尝试一次，因此这里的尝试数也是窗口内被选中抓取的 URL 数。
- **当前队列**：2026-12-16 08:06 日更生成的 `data/observe-queue.json`（53 条），属于窗口后状态，只作为「最近一次队列积压」展示。
- **历史掉队合格积压**：归档中不在当前 feed、不在当前 `assets/observations.js`、但在归档摘要长度 >120 或有 >300 字符正文的条目。它们满足入队门槛却已离开队列候选集。

## 2. 逐项风险核查

### 2.1 同一研究被多个 URL 重复处理（ATLAS-003，仍存在）

**匹配规则**

| 位置 | 去重键 | 实际行为 | 证据 |
|---|---|---|---|
| `scripts/fetch-feeds.mjs:184-189` | `it.url \|\| it.title` | 几乎总有 URL，等价于只按 URL 精确去重；注释写的「dedup by url then title」中 title 只是 URL 缺失时的兜底 | `k = it.url || it.title`，无 URL 规范化、无 arXiv 版本/DOI 归一 |
| `scripts/archive.mjs:15-21` | `x.url \|\| x.title` | 只按 URL 精确去重；旧记录只更新 `lastSeen` | 小红书 `xsec_token` 变化会生成新 URL |
| `scripts/observe-queue.mjs:13,23-24` | URL | 只排除 `observations.js` 中同 URL 的记录 | 同一论文的 arXiv URL 与 HF URL 会各入一次队 |
| `scripts/observe-merge.mjs:13,18` | URL | `byUrl` 仅按 URL 去重 | 同上 |
| `scripts/absorb-queue.mjs:17-19` | URL | `done` 集合由吸收键、processed、result URL 组成 | 同一研究不同 URL 会各生成一次吸收队列项 |
| `scripts/absorb-merge.mjs:21` | URL | `abs[x.url]` 仅按 URL 判断是否已有卡 | 同上 |

**实际样本**

1. **同一论文的 arXiv 与 HF 两个 URL 都产生了独立解读**，共 8 组同题重复、16 条记录：
   - `UniWAVE: Unifying World as Video for Embodied Intelligence`：`http://arxiv.org/abs/2612.11656v1`（obs-493）与 `https://huggingface.co/papers/2612.11656`（obs-509），两条都有吸收卡。
   - `Steer-S1: Scaling World-Action Models via Steerability Pretraining`：`http://arxiv.org/abs/2612.15277v1`（obs-611）与 `https://huggingface.co/papers/2612.15277`（obs-681），两条都有吸收卡。
   - 8 组中有 **5 组两个 URL 都被吸收**，共 **10 张卡**；加上 3 组仅一张卡的，**13 张吸收卡**落在同题重复记录上（去重后同题研究为 8 项）。
2. **小红书同一帖子因 `xsec_token` 不同被反复归档**：
   - 帖子 `https://www.xiaohongshu.com/explore/6916fbd8000000000d03b935` 在 `assets/archive.json` 中有 **17 条 URL**（仅查询参数不同），`firstSeen` 从 2026-11-28 到 2026-12-16。
   - 窗口内小红书新增 322 个 URL，但只有 84 个唯一标题；归档全量小红书 776 个 URL，去查询参数后仅 126 个不同路径。
3. **全量归档膨胀**：`assets/archive.json` 2173 条 URL，仅去查询参数后 1493 条，再去 fragment 后 1344 条，唯一标题 1513 个。窗口内新增 786 条 URL，唯一标题 545 个（241 条重复标题）。
4. **feed 去重对跨源无效**：`arxiv-ro` 与 `hf-daily` 在窗口内分别新增 75、100 条，跨源去重后窗口内唯一标题为 545（分源唯一标题合计 548，说明至少 3 个标题跨源重复）。

**影响**：同一研究被多次调用模型、多次写入解读与吸收卡，页面与统计被放大；后续按 URL 做状态判断无法合并研究。**通过条件（建议）**：同一输入重跑两次不新增；同一研究的 arXiv/HF/报道 URL 能归为一组并保留版本关系；现有 8 组重复有合并或显式标记。

### 2.2 解读和吸收只看到摘要或截断正文（ATLAS-004，仍存在）

**提示词构造和输入上限**

- `scripts/fetch-content.py:47-52`：arXiv URL 只请求 arXiv API 的 `<summary>`，即**摘要**，不抓论文全文；`:54-56` HF papers 也只取页面 `meta description`；`:62-68` GitHub 取 description + README，最多 8000 字符；`:77` 通用页取 `article/main/body`，要求 >200 字符才记为成功；`:94` 全文落盘截到 12000 字符。
- `scripts/fetch-content.py:85`：默认 `only_new`，已在索引中的 URL 跳过；`:93-100` 抽取 ≤200 字符记为 `blocked`，**之后不会重试**（因为下次 `only_new` 仍会视其为已在索引）。
- `scripts/observe-queue.mjs:21` 读取正文文件 `slice(0,1500)`；`:33` 构造提示词时再 `slice(0,1200)`；提示词只包含 title、URL、summary、正文摘录。`:31` 规则明确「只根据给定摘要」。
- `scripts/absorb-queue.mjs:20` 读取正文 `slice(0,1200)`；`:24` 构造吸收提示词时再 `slice(0,900)`。
- **额外问题**：`observe-queue.mjs:33` 的条目块不包含 `date`（也不包含 `source`），但 `:31` 要求模型「保留原 title/url/date」；`observe-merge.mjs:20` 在模型没给 date 时用合并当天日期兜底。模型实际看不到日期，落库日期可能是合并日而非原条目日。
- `scripts/fetch-content.py:84` 先按摘要长度 ≤120 排序，再取前 60 条；短摘要条目先占满每日额度，arXiv（220 字符）和 HF Daily（180 字符）这类长摘要来源在窗口内没有获得正文抓取。`scripts/fetch-feeds.mjs:74,122` 分别把 HF 摘要截到 180、Atom 摘要截到 220。

**量化证据（基线数据）**

- **解读**：849 条中，**833 条**（98.1%）的输入属于以下两类之一：正文索引非 `ok`（594 条，只有摘要或标题）或正文已成功但原文 >1200 字符、提示词只取前 1200（239 条）。剩下 16 条正文 ≤1200 字符才可能完整进入提示词。
- **吸收**：159 张卡全部属于摘要或正文前 900 字符：其中 125 张对应正文非 `ok`；34 张有成功正文，但 **34/34** 的正文长度都 >900 字符，全部被截断。
- **窗口内容抓取**：窗口内 420 次正文尝试、81 次成功（19.3%）。按来源分：小红书 280/0、知乎热榜 21/0、Hacker News 81/44、GitHub Trending 38/37；arXiv、HF Daily、agents-radar 等来源窗口内 **0 次尝试**。`data/contents.json` 全量 1158 条中 789 条为 `blocked`。
- **直接样本**：URL `http://arxiv.org/abs/2611.34811v1`（HOG-WAM，记录 id=obs-4；该短 id 有重复，以 URL 定位）的正文文件为 1508 字符的 arXiv 摘要，解读提示词只放前 1200 字符；同一 URL 的吸收提示词只放前 900 字符。URL `https://zhuyun97.github.io/embodied-ai-learning/vla/papers/xiaohongshu`（记录 id=obs-1，同样有重复）正文 2368 字符，只取 1200。小红书条目 280 次正文尝试全部失败，解读只能依据作者/点赞等短摘要。

**影响**：模型无法看到完整方法、实验设置和数字；`basis` 字段大量出现「截断」本身就是证据。**通过条件（建议）**：结果记录实际输入材料长度/哈希；对摘要级输入单列置信度；正文抓取与解读的输入上限可配置并可审计。

### 2.3 老条目滑出 feed 后无法入队，以及入队门槛造成的遗漏（ATLAS-005，仍存在）

**候选集来源**

- `scripts/observe-queue.mjs:8` 只读 `assets/feed.json`；`:23-26` 只对当前 feed 条目按「未解读 + summary>120 或 content>300」筛选。
- `scripts/absorb-queue.mjs:8` 也只读 `assets/feed.json`，再与 `assets/observations.js` 求交集。
- 两个队列脚本都没有读取 `assets/archive.json`；`scripts/archive-db.py` 只做本地 FTS 检索，未被任何队列调用（`scripts/observe-queue.mjs`、`scripts/absorb-queue.mjs` 内无 archive 引用）。
- feed 窗口有限：arXiv 源 `max_results=15`（`assets/feeds.js:7`）；RSS 最多 10 条（`scripts/fetch-feeds.mjs:38`）。窗口内 feed 每天 263-269 条，条目每天都在变化。

**历史掉队样本**

- 归档中满足入队门槛、但不在当前 feed 且不在 `assets/observations.js` 的条目共 **16 条**，全部 `firstSeen=2026-11-30`：arXiv cs.RO 15 条、HuggingFace Daily 1 条。
- 样本：`http://arxiv.org/abs/2611.35521v1`（FloatGate，arXiv 摘要 220 字符）在 `assets/archive.json`、`assets/archive.js` 存在，在 `assets/feed.json`、`assets/observations.js`、`assets/absorption.js` 均为 0 次出现。
- 形成路径（推断但有记录）：2026-11-30 08:00 日更的 feed 中没有该论文（`f0a788f` 的 `feed.json` 检索为 0），当天 08:00 队列为 0 条（日志 `atlas-daily.log:120,161`）；当天 10:46 的手动提交 `93e2347` 才把它写入 feed，但该提交没有生成队列、也没有写入解读；下一日 12-01 的 arXiv 抓取换了新一批 15 条后，它滑出 feed。此后两个队列都不再可能看到它。
- 归档中「不在当前 feed 且未解读」共 1203 条，其中只有 16 条满足入队门槛；其余多为短摘要/无正文，因此不把它们全部算作「本可入队」的积压。

**窗口内新条目的门槛遗漏**

- 窗口内新增归档 786 条，截至 12-15 只有 **309 条**进入 `observations.js`；未解读 477 条中，按窗口末的摘要/正文判断，**477 条全部不满足入队门槛**（摘要 ≤120 字符且正文 ≤300 或不存在）。也就是说，未解读并非都因滑出 feed，更多是「从未合格入队」。
- 分源最明显：小红书 322 条新增只有 2 条解读（正文 0/280 成功）；Hacker News 138 条新增 43 条解读（正文 81 次尝试、44 次成功，剩余条目录不到正文）；知乎热榜 21 条新增 0 条解读（正文 0/21）；HF 热门模型 13 条新增 0 条解读（摘要仅为 likes/downloads）；Dev.to 19 条新增 1 条解读；Lobste.rs 10 条新增 1 条解读。
- 这些条目只要仍在 feed 内、后续正文抓取成功，还可能重新变为合格；一旦滑出 feed 就变成永久缺口。

**影响**：归档存在但不会被解读/吸收；XHS 等来源实际上被系统性跳过。**通过条件（建议）**：队列候选集回落到 `archive.json` 并带 `droppedFromFeed` 状态；对合格但未入队的条目可重跑、可观测；给出每个来源的「新增→合格→入队→解读」漏斗。

### 2.4 四问完成后吸收队列是否重建（ATLAS-006，配置有缺口，实际已重建）

- `scripts/daily-update.sh:14-15` 的顺序是 `observe-queue.mjs` → `absorb-queue.mjs`；日更脚本本身**没有** `observe-merge`，四问结果由 08:40 的 DSH 子代理在日更之后合并（窗口内 obs commit 08:43-08:50）。因此 08:05 生成的吸收队列只看到前一日的解读。
- 窗口内日志的 `absorb queue` 计数正好说明这一点：12-09 3、12-10 0、12-11 0、12-12 0、12-13 0、12-14 0、12-15 1（`atlas-daily.log:896,985,1067,1149,1231,1313,1395`）；而对应吸收 commit 处理的队列量为 59、60、48、58、20、22、46。
- 实际 DSH 侧：7/7 个 09:20 吸收子代理会话都运行了 `npm run absorb:queue`，随后用重建后的队列生成并 `npm run absorb:merge`；12-13 另有一次对旧队列的探测性读取，之后立即重建。会话目录见 05 报告；例如 2026-12-16 会话 `4c73a890-…` 在 09:20 生成 53 条吸收队列，09:29 提交 `07a30fa`。12-16 日志 08:06 的吸收队列为 0（`atlas-daily.log:1477`），09:20 的 `data/absorb-queue.json` 为 53 条。
- 但 `~/.dsh/storages/schedule.json` 里保存的「吸收卡日更」提示词只说读取队列并合并，**没有写重建队列**；重建来自主会话实际分派的子代理任务文本。也就是说这依赖模型按操作约定执行，而不是脚本保证。
- 保存的吸收任务提示词按固定时间描述顺序（08:40 解读之后执行），但没有任何机制检查 08:40 任务是否已完成；到点仍会单独触发 09:20 任务。

**结论**：不能判定「四问后吸收队列未重建」为已发生故障；窗口内 7/7 天实际重建了。但配置层面存在顺序缺口和隐式依赖，若某天模型漏做 `absorb:queue`，09:20 的任务会处理旧队列。**通过条件（建议）**：把 `absorb:queue` 放到四问合并之后，或将其设为吸收任务的强制前置步骤并记录队列哈希。

### 2.5 抓取失败仍刷新版本或发布（ATLAS-007，仍存在）

**失败分支与成功判据**

- `scripts/daily-update.sh:2` 只有 `set -u`，没有 `set -e`；`:8-10` 对小红书/微信读书用 `|| true`；`:11-19` 的 `node` 命令没有检查退出码；最后 `:26` 只是 `echo done`。即使中途失败，脚本通常仍以 0 退出，日志仍出现 `done`。
- `scripts/fetch-feeds.mjs:178-180` 单源失败只写入 `errors` 数组并继续；`:190-192` 无论错误多少都写 `feed.json`/`feed.js`。即使所有源都失败，也不会把失败传播给日更脚本。
- `scripts/archive.mjs:17-23` 对当前 feed 做增量合并；失败源当天不贡献新条目，但命令仍继续。
- `scripts/fetch-content.py:93-100` 失败只把 `status` 写成 `blocked`，不改变退出码；`:103` 打印成功数后正常结束。
- `scripts/bump-meta.mjs:12-24` 只看 `updatedAt` 是否等于今天，不改判断抓取是否成功；`:17-23` 递增版本、写 `updatedAt`/`nextReview` 并追加一条 changelog，然后 `daily-update.sh:21-24` 只要工作树有 diff 就 commit 并 push。
- `scripts/observe-queue.mjs`、`absorb-queue.mjs` 也没有把「来源失败」或「条目数为 0」当作失败条件。

**实际运行证据**

- **2026-12-02**：`arxiv-ro` 失败 HTTP 403（`atlas-daily.log:292`）；`feed.json: 251 items, 1 errors`（`:308`），比前一日少；当天仍生成 `assets/data.json` v2026.11.51（`:325`），并成功 push `bf603ed..8ce8e21 main -> main`（`:328`）。这直接证明「单源抓取失败仍刷新版本并发布」。
- **窗口内正文失败是常态**：窗口 420 次正文尝试仅 81 次成功（339 条 `blocked`），但每天都执行 `bump-meta` 和 `pack-site` 并 push（7/7）。
- **2026-12-09 push 失败**：日志 `:909` 记录 `[push failed]`，但本地 commit 已在 `:909` 前完成。生产工作树 reflog 显示 `2026-12-09 08:41:18` 执行了 `rebase (start)` 到 `FETCH_HEAD`、`rebase (pick)`，随后 Actions 在 `2026-12-09T00:41:35Z` 收到该 commit 的 push 并部署成功。rebase 的触发者未见日志（**未核实**）。
- `scripts/pack-site.mjs:20-23` 只做 zip；不校验内容是否来自成功的抓取；也不在 CI 前跑任何测试。

**影响**：版本号和 `updatedAt` 会在抓取只完成一部分时继续前进；下游读者无法从版本判断数据是否刷新成功。**通过条件（建议）**：定义每源成功判据；任一关键源失败或正文成功率低于阈值时，不 bump、不 push，并把非零退出码反馈给 cron；把上次成功快照与新快照差异写入 changelog。

### 2.6 本地改动进入自动提交（ATLAS-002，机制仍存在且历史已发生）

- `scripts/daily-update.sh:21-24`：只要工作树或暂存区有 diff，就 `git add -A`、提交 `daily update <date>`、`git push origin main`。没有路径白名单，也不检查 `git status` 中的未知文件。
- `.gitignore` 排除了 `dist/`、`node_modules/`、`*.log`、`data/*.db`、`data/contents/`、`data/observe-queue.json`、`data/observe-prompt.md`、`data/obs-result*.json`、`data/absorb-queue.json`、`data/absorb-prompt.md`、`data/absorb-result*.json`、`data/absorb-pending.json`。但**没有排除** `docs/`、任意脚本/页面代码、`data/xhs-account*.json`、`data/contents.json`、`data/observe-result.json`、`data/obs-part*.json`、`data/absorb-processed.json`。
- 历史证据（不在窗口内，但证明机制发生过）：
  - `7d7e642`（2026-11-29 `daily update 2026-11-29`）包含 `data/observe-prompt.md`、`data/observe-queue.json`（当时尚未被 ignore）。
  - `e08ae70`（2026-11-28 `daily update 2026-11-28`）包含 `scripts/daily-update.sh`、`archive.html`。这是本地/非流水线文件被自动 commit 的直接样本。
  - 这些路径后来被加入 `.gitignore`，但 `git add -A` 的范围仍没有白名单保护。
- 当前生产工作树干净，窗口内（12-09..12-15）的 7 次 daily commit 只改了 11 个预期文件（`assets/*` + `data/contents.json`），没有发现窗口内越界文件；这说明近期没有触发，不代表机制安全。
- 审计工作树 `audit/atlas-p0` 与生产工作树分开，因此本轮审计文件不会被 08:00 的 `git add -A` 带入 main；但如果后续把审计文件放到生产工作树，或有人在那里改代码/文档，下一次日更会一起提交。

**影响**：任何未提交的实验代码、审计草稿、个人数据文件都可能被 `daily update` 自动提交并推到 GitHub Pages。**通过条件（建议）**：将 `git add -A` 改为精确路径列表（如 `assets/` 白名单 + `data/contents.json`），提交前打印并检查 `git diff --cached --name-status`，遇到未知路径拒绝提交。

### 2.7 附加：公开部署的 `path: "."` 会把受跟踪的私有/半私有数据一起公开（ATLAS-001，已验证）

- `.github/workflows/pages.yml:20-24`：checkout 后 `actions/upload-pages-artifact@v3` 使用 `path: .`，即上传整个仓库工作树，**没有**只上传 HTML/CSS/JS/library 或排除 `data/`。
- `git ls-files data` 显示以下文件被跟踪：`data/contents.json`、`data/obs-result-1.json`、`data/obs-result-2.json`、`data/obs-result-3.json`、`data/obs-result-c1.json`、`data/obs-result-c2.json`、`data/observe-result.json`、`data/xhs-account1.json`、`data/xhs-account2.json`、`data/xhs-login2-ok.png`、`data/xhs-qr-1406.png`、`data/xhs-qr.png`、`data/xhs-sync-plan.json`、`data/xhs-sync-progress.json`、`data/absorb-processed.json`、`data/concept-candidates.json` 等。
- 只读 HEAD 请求验证（2026-12-16）：`https://howe12.github.io/embodied-ai-atlas/data/xhs-account1.json` 返回 **HTTP 200**，`data/contents.json`、`data/obs-result-1.json` 也返回 HTTP 200。
- `data/xhs-account1.json` 顶层字段为 `profile / uid / exportedAt / follows / collects`，`data/xhs-account2.json` 为 `uid / exportedAt / followTotal / follows / collects`；属于个人账号导出，不是公开知识内容。`data/xhs-qr*.png` 为扫码登录相关图片。本报告未复制这些文件内容。
- `data/contents.json` 存的是正文前 400 字符的 `excerpt`；即便不存全文，也会公开受版权保护文章的开头，并可能包含来源中本来需要登录的内容。
- 该路径不在本轮 P0 允许修改范围内，未做生产修复。**影响**：个人数据、登录相关图片、正文摘录已进入公开站点和 Git 历史；仅删除工作树文件不足以消除公开副本，还需要处理已部署文件、Git 历史和可能的凭据轮换。
- **通过条件（建议）**：部署改为显式静态文件白名单；`data/` 下非公开数据移出仓库并加入 `.gitignore`；检查 GitHub Pages 已发布文件；对登录二维码等一次性文件确认已失效。

### 2.8 附加：解读记录 ID 重复（ATLAS-008，已验证）

- `scripts/observe-merge.mjs:20`：对没有 `id` 的新记录生成 `id: (o.id || 'obs-' + (added + 1))`，而 `added` 在每次合并时从 0 开始。
- 结果：`assets/observations.js` 的 849 条记录只有 **525 个唯一 ID**，57 组重复；`obs-1` 出现 10 次（如 `http://arxiv.org/abs/2611.34864v1`、`https://zhuyun97.github.io/embodied-ai-learning/vla/papers/xiaohongshu`、`http://arxiv.org/abs/2612.06316v1` 等）。
- 影响：`id` 不能作为记录定位键，任何按 `obs-N` 引用的评审、链接或合并都会歧义。**通过条件（建议）**：用 URL 哈希或全局持久计数器生成 ID；迁移时保留旧 ID 映射。

## 3. 分源指标（2026-12-09 至 2026-12-15，Asia/Shanghai）

口径：成功运行按日志 `ok <source>` 计；它不是内容质量指标。正文尝试/成功来自 `data/contents.json` 的 `fetchedAt` 与 archive/feed 的 source 映射。窗口内 `ok` 但无新条目的来源会在备注中单列。

### 3.1 运行与正文

| 信源 (id / 名称) | 渠道 | 已观察/成功运行 | 非空解析条目行（7 次合计） | 窗口正文尝试/成功 | 窗口内最新新增 |
|---|---|---:|---:|---:|---|
| agents-radar / agents-radar 简报 | 简报 | 7/7 | 70 | 0/0 | 2026-12-14 |
| aihot-hot / AIHOT 热点榜 | 热点 | 7/7 | 0 | 0/0 | — |
| aihot-items / AIHOT 精选 | 精选 | 7/7 | 0 | 0/0 | — |
| arxiv-ro / arXiv cs.RO | 论文 | 7/7 | 105 | 0/0 | 2026-12-15 |
| atlas-changelog / 具身星图·更新 | 社区 | 7/7 | 84 | 0/0 | — |
| atlas-daily / 具身星图·每日论文 | 社区 | 7/7 | 84 | 0/0 | — |
| devto-ai / Dev.to | 社区 | 7/7 | 105 | 0/0 | 2026-12-15 |
| gh-trending / GitHub Trending | 代码 | 7/7 | 84 | 38/37 | 2026-12-15 |
| hf-daily / HuggingFace Daily | 模型 | 7/7 | 140 | 0/0 | 2026-12-15 |
| hf-models / HF 热门模型 | 模型 | 7/7 | 105 | 0/0 | 2026-12-15 |
| hn-ai / Hacker News | 社区 | 7/7 | 140 | 81/44 | 2026-12-15 |
| jqzx / 机器之心 | 媒体 | 7/7 | 0 | 0/0 | — |
| lobsters-ai / Lobste.rs | 社区 | 7/7 | 175 | 0/0 | 2026-12-15 |
| weread-mp / 微信读书·公众号 | 公众号 | 7/7 | 504 | 0/0 | — |
| xhs / 小红书 | 小红书 | 7/7 | 322 | 280/0 | 2026-12-15 |
| zhihu-hot / 知乎热榜 | 知乎 | 7/7 | 21 | 21/0 | 2026-12-15 |

备注：
- `jqzx` 7/7 返回 0 条；`aihot-hot`、`aihot-items` 7/7 返回 0 条（归档只有 2026-11-28 的旧数据）。
- `atlas-daily`、`atlas-changelog`、`weread-mp` 每天能解析出 12/12/72 条，但窗口内没有新归档条目；它们的内容是稳定旧数据。`README.md:141` 写的「08:00 抓取，08:40 生成四问，09:20 生成吸收卡」只说明计划时间，不能证明内容变化。
- 窗口内正文成功只出现在 GitHub Trending（最近成功 2026-12-15 08:03:28）和 Hacker News（最近成功 2026-12-15 08:05:10）；其余来源窗口内没有成功正文抓取（可能 0 次尝试，或尝试全部失败）。每个来源的最近正文成功时间见 09 JSON。
- 分母为 0 的原因：arXiv、HF Daily、agents-radar 等长摘要来源被 `fetch-content.py:84` 的「短摘要优先」排序排在 60 条/日额度之外；`weread-mp` 的 72 条内容在更早时已进入索引，`only_new` 在窗口内跳过。
- 每源「最近运行成功时间」统一取 2026-12-15 08:05:17（日志 `done` 时间；源行本身无时间戳，所以这是上界）；每源「最近正文成功时间」只有 GitHub Trending（2026-12-15 08:03:28）和 Hacker News（2026-12-15 08:05:10），其余为 null。每源待处理、最老积压和窗口新增唯一标题的完整字段见 09 JSON 的 `sources` 数组。

### 3.2 归档、解读与积压

「已解读」＝窗口内新增归档条目中，截至 2026-12-15 已出现在 `assets/observations.js` 的条目；「未解读」＝同集合中尚未出现的条目（窗口末检查时全部不满足入队门槛）。「12-16 08:06 队列」是窗口后下一日早上的队列，不是窗口内占比。

| 信源 | 窗口新增归档 URL | 唯一标题 | 已解读 | 未解读 | 12-16 08:06 队列 | 历史掉队合格积压 |
|---|---:|---:|---:|---:|---:|---:|
| agents-radar | 50 | 50 | 50 | 0 | 10 | 0 |
| aihot-hot | 0 | 0 | 0 | 0 | 0 | 0 |
| aihot-items | 0 | 0 | 0 | 0 | 0 | 0 |
| arxiv-ro | 75 | 75 | 75 | 0 | 15 | 15 |
| atlas-changelog | 0 | 0 | 0 | 0 | 0 | 0 |
| atlas-daily | 0 | 0 | 0 | 0 | 0 | 0 |
| devto-ai | 19 | 19 | 1 | 18 | 1 | 0 |
| gh-trending | 38 | 38 | 37 | 1 | 2 | 0 |
| hf-daily | 100 | 100 | 100 | 0 | 20 | 1 |
| hf-models | 13 | 13 | 0 | 13 | 0 | 0 |
| hn-ai | 138 | 138 | 43 | 95 | 4 | 0 |
| jqzx | 0 | 0 | 0 | 0 | 0 | 0 |
| lobsters-ai | 10 | 10 | 1 | 9 | 1 | 0 |
| weread-mp | 0 | 0 | 0 | 0 | 0 | 0 |
| xhs | 322 | 84 | 2 | 320 | 0 | 0 |
| zhihu-hot | 21 | 21 | 0 | 21 | 0 | 0 |

合计：窗口新增 786 条 URL、分源唯一标题合计 548（跨源去重后 545）、已解读 309、未解读 477；12-16 08:06 队列 53；历史掉队合格积压 16（arXiv 15、HF Daily 1，最早 2026-11-30）。12-16 08:06 队列里最早条目的 `firstSeen` 也是 2026-11-30（Hacker News 1 条）。

窗口末（12-15）合格待处理为 **0**：窗口内每次 obs 合并都提交了「队列全量」（新增 56/60/48/58/20/22/45 条，合计 309 条）。但历史掉队 16 条和窗口内 477 条不合格条目不在这个「待处理」计数里，不能把「待处理=0」理解成没有缺口。

### 3.3 全局汇总（窗口相关）

| 指标 | 值 | 分子/分母 | 说明 |
|---|---:|---|---|
| 日更观察/完成 | 7/7 | 7/7 | 日志 `start`/`done`；安装 cron 每天 08:00 |
| 信源-run 成功 | 112/112 | 112/112 | 16 个启用信源 × 7 天；`ok` 不代表有新内容 |
| 有新归档的信源 | 10/16 | 10/16 | 6 个来源窗口内无新增 |
| 窗口新增归档 URL | 786 | — | `firstSeen` 在窗口内 |
| 窗口新增唯一标题 | 545 | 545/786 | 标题归一化 |
| 窗口新增已解读 | 309 | 309/786 | 截至 12-15 解读集合 796 条 |
| 窗口新增未解读 | 477 | 477/786 | 全部不满足入队门槛 |
| 窗口正文尝试/成功 | 81/420 | 81/420（19.3%） | `contents.json` 的 `fetchedAt` 在窗口内 |
| 解读输入受限（非 ok 或 >1200） | 833/849 | 833/849（98.1%） | 594 条无成功正文 + 239 条 >1200 被截 |
| 吸收输入受限（非 ok 或 >900） | 159/159 | 159/159 | 34 条正文成功但全部 >900 被截 |
| 同题解读重复组 | 8 | — | 16 条记录；5 组双吸收卡 |
| 解读 ID 唯一性 | 525/849 | 525/849 | 57 组重复，最多 10 条同 ID |
| 历史掉队合格积压 | 16 | — | 全部 firstSeen=2026-11-30 |
| 12-16 08:06 观察队列 | 53 | — | 窗口后状态 |
| 吸收 pending（12-16 09:29） | 356 | — | 窗口后状态；无锚点/未映射且已被标 processed |
| 吸收 processed | 495 | — | 基线 `data/absorb-processed.json` |
| 窗口新增吸收卡 | 98 | — | 145（12-15）− 47（12-08） |
| 窗口新增框架解读 | 2 | — | 12-14 digest commit |

## 4. 失败路径与恢复能力（与 05 的分工）

| 机制 | 失败时行为 | 重试 | 断点/续跑 | 互斥 | 历史补处理 | 证据 |
|---|---|---|---|---|---|---|
| 系统 cron `daily-update.sh` | 单步失败后继续；末尾 `done`；通常退出 0 | 无脚本级重试 | 无；只有下一日重新从当前 feed 跑 | 无锁 | 无 | `scripts/daily-update.sh:2,11-26` |
| `fetch-feeds.mjs` | 单源失败写入 `errors`，继续写 feed | 仅 429/timeout/fetch failed 重试一次（`:165`） | 无 | 无 | 无 | `scripts/fetch-feeds.mjs:161-192` |
| `fetch-content.py` | 抽取失败写 `status=blocked`，不重试 | 无 | `only_new` 只跳过已索引，blocked 也在索引故不再尝试 | 无 | 无 | `scripts/fetch-content.py:79-103` |
| `observe-queue` / `absorb-queue` | 按当前 feed 重建，不报错 | 无 | 队列文件每次覆盖 | 无锁 | 无 archive 回查 | `scripts/observe-queue.mjs:8-27`、`scripts/absorb-queue.mjs:8-22` |
| `observe-merge` | 缺字段/重复 URL 跳过；写回 `observations.js` | 下次运行可用同一 URL 重试，但前提是条目仍在队列 | 仅靠 URL 幂等 | 无锁 | 无 | `scripts/observe-merge.mjs:13-30` |
| `absorb-merge` | 无合法 anchor 的条目标记 processed 并进 pending，之后不再入队 | 无 | 仅靠 URL 幂等 | 无锁 | 无 | `scripts/absorb-merge.mjs:21-34` |
| DSH 08:40/09:20/09:30 定时提醒 | 无显式失败重试；投递记录会被裁剪 | 无配置重试 | 每次新子代理；未完成任务需人工/模型再触发 | 无锁 | 无 | `schedule.json` + 会话；见 05 |
| `git push` | 失败只打印 `[push failed]`，不影响本地 commit | 无自动 rebase/pull | 下一次人工/任务 push 才能带上 | 无锁 | 无 | `daily-update.sh:21-24`；12-09 日志与 reflog |
| GitHub Actions | 部署工作流；不做内容测试 | 无业务重试 | 以每次 push 的新构建为准 | `concurrency: pages`、`cancel-in-progress: true` 只对 Pages 部署互斥 | 无 | `.github/workflows/pages.yml:10-12` |

补充：`scripts/archive-db.py:26-37` 对已存在行只更新 `last_seen/title`，不更新 FTS 的 title/summary，也不修正历史索引；这是本地检索一致性的次级风险。

## 5. 限制与未核实

- 本轮为只读审计，未重新执行抓取；无法验证当前上游页面是否可访问、模型输出内容是否正确，也没有重新运行 09 之外的测试。
- 日志本身不含每个 URL 的正文结果，也不含每个信源的正文成功归属；分源正文指标是 `contents.json` 的 `fetchedAt` + URL 来源映射推导的。窗口内 420 条全部能映射到来源，映射未命中为 0。
- 窗口结束后（12-16）的队列、pending 数据只作当前状态补充，不参与 7 天窗口的分子/分母。
- DSH 调度历史 `deliveryHistory` 已被裁剪为 `records` / `earlierRecordsUnavailable` / `earlierRecordsPruned`，只有 `lastDelivery` 可用；因此「每日被 DSH 提醒触发」主要由子代理会话时间和提交时间推断（见 05）。
- 12-09 push 失败的恢复过程只能从生产工作树 reflog 看到 rebase，实际是谁/哪条命令触发未核实。
- 「唯一研究」采用归一化标题代理；没有论文版本/DOI/研究实体的稳定 ID，因此不能给出严格的研究级去重数量。
- 未核实失败源（如 12-02 arXiv 403）之后是否补抓、补抓是否成功；日志显示之后每天正常抓取，但没有专门的补处理记录。
- README 中的 83 条解读、5 张吸收卡、248 条动态、372 条归档是旧快照（`README.md:23,27-28,105-106`），与本报告基线实际值不一致（849/159/265/2173）；本报告不使用 README 数字。
- 未审计模型产出质量本身（00/06 负责）；本报告只审计输入材料和流水线状态。

关键复算命令见 [09-data-statistics.json](09-data-statistics.json) 的 `recompute` 数组。最小复现示例：

```bash
cd /develop/IDEA/Research/atlas-p0
# 基线
git rev-parse HEAD && git rev-parse --abbrev-ref HEAD

# 窗口 7 次日更的 start/done
python3 - <<'PY'
import re
s=open('/home/nx_ros/.dsh/logs/atlas-daily.log',encoding='utf-8').read().splitlines()
print(sum(bool(re.match(r'^\[2026-12-(09|10|11|12|13|14|15) .*\] start$',l)) for l in s),
      sum(bool(re.match(r'^\[2026-12-(09|10|11|12|13|14|15) .*\] done$',l)) for l in s))
PY

# 窗口新增归档 URL 与唯一标题
python3 - <<'PY'
import json,re
a=json.load(open('assets/archive.json'))['items']
w=[x for x in a if '2026-12-09'<=str(x.get('firstSeen'))[:10]<='2026-12-15']
print(len(w), len({re.sub(r'[^\w\u4e00-\u9fff]+','',x['title'] or '').lower() for x in w}))
PY

# 解读总数、唯一 ID、同题重复组
node -e "const fs=require('fs'),w={};new Function('window',fs.readFileSync('assets/observations.js','utf8'))(w);const o=w.EA_OBS;const n=t=>String(t||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');const g={};o.forEach(x=>g[n(x.title)]=(g[n(x.title)]||0)+1);console.log(o.length,new Set(o.map(x=>x.id)).size,Object.values(g).filter(v=>v>1).length)"
```
