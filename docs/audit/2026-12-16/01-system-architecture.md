# 01 系统架构与数据流审计

**审计截点**：2026-12-16（Asia/Shanghai；实际读取跨至 2026-12-17 00:xx，数据快照未变）
**仓库**：`github.com/howe12/embodied-ai-atlas`
**审计工作目录**：`/develop/IDEA/Research/atlas-p0`
**分支 / 基线**：`audit/atlas-p0` / `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`
**工作区状态**：审计开始时 `git status --porcelain` 为空（本次只新增 `docs/audit/2026-12-16/` 下的文件）
**环境**：Linux，Node v24.22.3，Python 3.10；未运行任何抓取、写库、合并、打包、发布脚本。

## 0. 结论（先看）

1. **站点当前不是“一个源生成全部页面”的系统，而是多条独立链路并存**：手工 JS 数据、GitHub Actions 部署的根目录静态站、外部镜像正文、外部模型产出的四问/吸收卡、以及手工维护的 Deep Note。链路之间主要靠 URL 字符串相遇，没有统一的 `research_id`、`concept_id` 外键或关系表。因此“同一研究”在论文 URL、HuggingFace URL、公众号 URL、镜像页之间没有稳定归并键。
2. **最权威的主数据仍是手工文件**：`assets/data.js`、`assets/papers.js`、`assets/concepts.js`、`assets/routes.js`、`assets/digest.js`；`assets/data.json`、`feed.json`、`archive.json` 是生成物，但页面数量、README 与目录页另有多份手写常量，已经与实测值漂移（详见 02）。
3. **四问与吸收卡的输入/输出链条基本可验证**：`feed.json → observe-queue → data/observe-result.json → observations.js`，以及 `observations.js + absorb-result* → absorption.js`。但在本 checkout 中队列、提示词、完整结果和本地全文目录都不存在（被忽略或未检出），所以无法从基线复现“抓取→正文→四问→吸收”的完整运行，只能复现数据形态与合并规则。
4. **本地全文与公开站点边界在配置上比 README 描述更宽**：`.gitignore` 忽略 `data/contents/`，但 `data/contents.json` 被跟踪；`papers.js` 的镜像正文与 `library/` 121 页被跟踪；GitHub Pages 工作流直接上传仓库根目录（`path: .`），因此 `data/`、`docs/`、`scripts/` 及其中被跟踪的账号导出/登录截图也会进入 Pages 工件。线上实际是否可访问本次未访问核实。
5. **两条追踪均无法同时满足“论文 + 外部二次报道 + 完整链路”**：未在归档的非论文渠道中找到与某篇 VLA 论文可核对配对的媒体二次报道。本文选择 WM4VLA（arXiv + HF + 站内 digest 二次解读）作为第一条，选择 RePace（有归档、有正文索引、但滑出当前 feed，未进入吸收）作为第二条；缺失处按实标为未知。

## 1. 数据流总图（权威源 → 脚本 → 生成物 → 页面）

```text
[手工] assets/data.js ── build-data-json.mjs ──> assets/data.json
   │                                                   └── shell.js checkUpdates()（HTTP 环境版本提示）
   └── 直接由各像素/经典页面读取 window.EA_DATA
          └─> index / embodied / concepts / interpretations / companies / benchmarks /
              leaderboard / feed / archive / data / learn / capability / models /
              playbook / routes / vla / wam / route-* / catalog / about / space / graph

[手工] assets/papers.js ──(只提供链接)──> library/vla|wam/*.html（88 个索引页；library 共 121 个镜像页）
          └─> vla.html / wam.html / route-*.html 的论文卡

[手工] assets/concepts.js ──> concepts.html、interpretations.html 的锚点与卡片
[手工·追加] assets/digest.js ──> feed.html 的“框架解读”区
[手工] assets/routes.js ──> routes.html；route-*.html 为独立手写页（无生成脚本）

[手工] knowledge/papers/vla/*.json ── build-notes.mjs ──> assets/pixel/notes-data.js
          └─> deep-read.html（3 篇 Deep Note / 8 条 claim）
[手工] knowledge/concepts/*.json ── build-concepts.mjs ──> assets/pixel/concepts-detail-data.js
          └─> concept.html（3 个完整概念页）

[外部信源注册表] assets/feeds.js
   └─ fetch-feeds.mjs ──> assets/feed.json + assets/feed.js
          ├─> feed.html（当前窗口）
          ├─ archive.mjs ──> assets/archive.json + assets/archive.js
          │       └─> archive.html；archive-db.py ──> data/archive.db（忽略/本 checkout 缺失）
          ├─ fetch-content.py ──> data/contents/<sha1>.txt（忽略/缺失）
          │       └─> data/contents.json（跟踪；索引）
          ├─ observe-queue.mjs ──> data/observe-queue.json + data/observe-prompt.md（忽略/缺失）
          │       └─ 外部模型 ──> data/observe-result.json（跟踪、存在）
          │               └─ observe-merge.mjs ──> assets/observations.js
          └─ absorb-queue.mjs ──> data/absorb-queue.json + data/absorb-prompt.md（忽略/缺失）
                  └─ 外部模型 ──> data/absorb-result*.json（忽略/缺失）
                          └─ absorb-merge.mjs ──> assets/absorption.js +
                              data/absorb-processed.json（跟踪、存在）+
                              data/absorb-pending.json（忽略/缺失）

[页面消费]
assets/observations.js + assets/absorption.js + assets/concepts.js
   └─> interpretations.html（四问卡 + 内联吸收卡）与 concepts.html（概念卡、吸收计数）
assets/feed.js + assets/digest.js ──> feed.html
assets/archive.js ──> archive.html
```

### 1.1 权威源、生成器、产物、页面

| 权威源（手工/输入） | 生成/合并脚本 | 生成物 | 主要页面/消费者 | 备注 |
|---|---|---|---|---|
| `README.md`、`package.json`、`.github/workflows/pages.yml` | 无 | 无 | 仓库入口、Pages 部署 | 说明文档与真实部署边界不一致，见 §2 |
| `assets/data.js`（自称“全站唯一内容数据源”，`:1-7`） | `scripts/build-data-json.mjs:14-31` | `assets/data.json` | 各页读取 `data.js`；`shell.js:545-575` 用 `data.json` 做版本检查/载入 | 两者当前 JSON 等价（已验证）；`data.json` 只用于在线版本提示 |
| `assets/feeds.js`（16 个 enabled 信源） | `scripts/fetch-feeds.mjs:11-12,184-192` | `assets/feed.json`、`assets/feed.js` | `feed.html`、归档、队列、正文抓取 | 只按 `url || title` 精确去重（`:184-189`） |
| `assets/feed.json` + 旧 `assets/archive.json` | `scripts/archive.mjs:9-28` | `assets/archive.json`、`assets/archive.js` | `archive.html` | 只增不删；旧 URL 仅更新 `lastSeen` |
| `assets/feed.json` + `data/contents.json` + `data/contents/` | `scripts/fetch-content.py:79-103` | `data/contents/<sha1>.txt`（忽略）、`data/contents.json`（跟踪） | `observe-queue.mjs`、`absorb-queue.mjs` | `data/contents/` 在本 checkout 缺失；`contents.json` 有 1158 条索引（369 ok / 789 blocked） |
| `assets/feed.json` + `assets/observations.js` + `data/contents.json` | `scripts/observe-queue.mjs:8-34` | `data/observe-queue.json`、`data/observe-prompt.md`（均忽略/缺失） | 外部模型 | 候选来自 `feed.items`（`:23-26`），不是 archive |
| `data/observe-result.json` | `scripts/observe-merge.mjs:8-30` | `assets/observations.js` | `interpretations.html`、`concepts.html` | 以 URL 去重；缺失 id 时生成 `obs-<计数>`，导致跨批次 ID 重复 |
| `assets/feed.json` + `assets/observations.js` + `assets/absorption.js` + `assets/concepts.js` + `data/absorb-processed.json` + `data/absorb-result*.json` | `scripts/absorb-queue.mjs:8-24` | `data/absorb-queue.json`、`data/absorb-prompt.md`（均忽略/缺失） | 外部模型 | 候选同时要求“在 feed”且“已在 obs”（`:17-20`）；滑出 feed 的条目不会重新入队 |
| `data/absorb-result*.json` | `scripts/absorb-merge.mjs:8-34` | `assets/absorption.js`、`data/absorb-processed.json`、`data/absorb-pending.json` | `interpretations.html`、`concepts.html` | 只校验 anchor 存在于 concepts，不限制最大 3 个 |
| `assets/papers.js` + `library/` | `scripts/convert-library.py:6-49` 只做模板套用；镜像正文的抓取/导入脚本不在仓库 | `library/vla/*.html`、`library/wam/*.html`、`library/topic/*.html`、`library/eco/*.html` | `vla.html`、`wam.html`、`route-*.html` | 正文来源是外部“具身星图”2026-08-19 快照（`assets/papers.js:3-8`）；当前转换脚本不负责取数 |
| `assets/concepts.js` | 无 | 无 | `concepts.html`、`interpretations.html` | 手工维护；与 `knowledge/concepts/*.json` 存在 3 个同名概念的重复定义 |
| `knowledge/papers/vla/*.json` | `scripts/build-notes.mjs:6-11` | `assets/pixel/notes-data.js` | `deep-read.html` | 3 篇 note；每篇 `claims` 带 quote/source/setting/baseline/confidence |
| `knowledge/concepts/*.json` | `scripts/build-concepts.mjs:6-11` | `assets/pixel/concepts-detail-data.js` | `concept.html` | 3 个完整概念页；其中 evidence 按 `(note?id, claim 索引)` 引用 claim |
| `assets/routes.js` | 无 | 无 | `routes.html` | 8 问 41 条分支；`route-*.html` 另有手写矩阵，与 routes.js 重复表达 |
| `assets/digest.js` | 无（文件注释称“定时任务会追加”，仓库内无对应生成脚本） | 无 | `feed.html` | 8 条框架解读；与吸收卡描述同一研究但无共享 ID |

## 2. 公开静态产物、本地全文、队列与私有数据

### 2.1 边界表（截至基线）

| 层 | 文件/目录 | 是否跟踪 | 本 checkout 是否存在 | 公开/本地判定 |
|---|---|---|---|---|
| 公开静态页面 | 根目录 `*.html`（52 个，其中 `*-classic.html` 24 个） | 是 | 是 | 由 Pages 工件提供 |
| 公开静态资源 | `assets/**`、`library/**`（121 个 HTML） | 是 | 是 | 由 Pages 工件提供 |
| 公开正文索引 | `data/contents.json`（1158 条，369 ok，excerpt 约 400 字符） | 是 | 是 | 在仓库根目录，按 Pages 配置会进入工件；不是全文 |
| 本地全文 | `data/contents/<sha1>.txt` | 否（`.gitignore:6`） | 否（目录不存在） | 当前无法核对；`contents.json` 中 369 个 ok 文件名没有对应文件 |
| 队列/提示词 | `data/observe-queue.json`、`observe-prompt.md`、`absorb-queue.json`、`absorb-prompt.md`、`absorb-pending.json` | 否（`.gitignore:7-14`） | 否 | 运行态中间物 |
| 模型原始产出 | `data/observe-result.json`、`data/obs-result-*.json`、`data/obs-part*.json`、`data/absorb-processed.json` | 是（其中 `observe-result` 与 `absorb-processed` 当前存在） | 是 | 被跟踪；部分结果文件亦被跟踪，脱敏/审计时需注意 |
| 本地信源快照 | `assets/xhs.json`、`assets/weread.json` | 是 | 是 | 被 feed 本地源读取；同时位于公开资源目录 |
| 账号/同步/登录截图 | `data/xhs-account1.json`、`data/xhs-account2.json`、`data/xhs-sync-plan.json`、`data/xhs-sync-progress.json`、`data/xhs-login2-ok.png`、`data/xhs-qr.png`、`data/xhs-qr-1406.png` | 是（见 `git ls-files`） | 是 | **潜在私有数据**：JSON 键含 `uid/follows/collects`（仅检查键名，未摘录内容）；PNG 名为登录/二维码截图（未打开）。位于 Pages 上传根目录下 |

### 2.2 关键边界结论

- **已验证**：`.github/workflows/pages.yml:22-24` 使用 `actions/upload-pages-artifact@v3` 且 `path: .`；Pages 工件覆盖仓库根目录的所有跟踪文件，而不只是 `*.html` 与 `assets/`、`library/`。
- **已验证**：`.gitignore:6-14` 仅忽略运行态全文、队列与结果；`data/contents.json`、`data/xhs-*`、`assets/xhs.json`、`assets/weread.json` 均未被忽略且被 Git 跟踪。
- **推断**：README “全文只存本地 `data/contents/`，公开站只放摘要与解读”（`README.md:143`）只覆盖了正文全文，不覆盖被跟踪的索引 `data/contents.json`（含 excerpt）以及 `data/xhs-*` 等本地数据。
- **未核实**：线上 `https://howe12.github.io/embodied-ai-atlas/` 是否真的可直达这些路径；本次按任务边界未访问线上站点。
- **高风险建议（不在本 P0 修改）**：若 `data/xhs-account*.json` 与登录/二维码截图属于私有数据，应在合并前移出 Pages 工件（改为忽略、移出仓库或收紧 `.github/workflows/pages.yml` 的上传路径白名单），并评估历史提交是否已经暴露。

### 2.3 工作目录差异（重要）

- 审计工作树 `/develop/IDEA/Research/atlas-p0` 在 `audit/atlas-p0` 分支、基线 `d39ca4d`。
- 生产/日更脚本硬编码的工作目录是另一个检出（`scripts/daily-update.sh:4`：`cd /develop/IDEA/Research/embodied-ai-atlas`）。该目录在审计时为 `main` 分支、`07a30fa`，git 状态干净；`07a30fa..d39ca4d` 只增加了 `docs/ATLAS-ROADMAP.md`（已验证）。
- 因此：**本次审计的只读统计不改变生产检出**；任何在本工作树运行的日更/合并脚本都指向另一个目录，两个检出存在漂移风险（推断）。

## 3. 手写常量、重复维护点与版本/快照口径

### 3.1 结论

- 站点没有统一的派生统计层：大量数量直接写在 README、页面 HTML 与页面 JS 中。`interpretations-page.js`、`page-about.js` 会在运行时回填部分统计，但 `concepts.html` 的吸收卡数量、`learn.html` 的 83、`page-catalog.js` 的 487/264/1265 等没有回填，用户可直接看到漂移。
- 同一数据有多份副本：`data.js`/`data.json`、`feed.js`/`feed.json`、`archive.js`/`archive.json`（当前内容等价，已验证）；另外 `concepts.js` 与 `knowledge/concepts/*.json`、`digest.js` 与吸收卡、`routes.js` 与 `route-*.html` 分别重复维护。
- 版本标签有至少四套：README `v2027.01-pixel`（`README.md:8`）、页脚 `v2027.01-pixel`（`assets/pixel/shell.js:18,28`）、`data.meta.version=2026.12.15`（`assets/data.js:10`）、`package.json` `3.0.0`（`:4`）。站点 `about.html` 显示 `data.meta.version`（`assets/pixel/page-about.js` 第 5 行读取），与页脚风格版本同时出现，未说明关系。

### 3.2 数量/筛选口径漂移（摘要，完整表见 02）

| 位置 | 手写值 | 实测 | 运行时是否回填 | 证据 |
|---|---|---|---|---|
| `README.md:23` | 83 条四问 | 849 | — | `assets/observations.js` 数组长度 849 |
| `README.md:27` | 动态 248，默认具身相关 55 | 265，关键词过滤后 78 | 动态页运行时显示 265，但 `initialFilter` 为 `具身相关` | `assets/feed.json`；`assets/pixel/page-feed.js:12,18` |
| `README.md:28` | 归档 372 | 2173 | — | `assets/archive.json` |
| `README.md:41` | 目录 25 页 | 非 classic 页 28 页 | — | `ls *.html`；`catalog.html:11` 与 `page-catalog.js:55` 为 28 |
| `README.md:105` | 83 条四问 | 849 | — | 同上 |
| `learn.html:18` | 83 条四问 | 849 | 否 | `page-learn.js` 只更新资源计数 |
| `interpretations.html:31,37` | 487 / 487 | 849 | 是（`interpretations-page.js:40-42`） | 静态回退值与 SEO 描述仍为旧值 |
| `interpretations.html:32` | 47 条吸收 | 159 | 是 | 同上 |
| `concepts.html:33` | 5 张吸收卡 | 159 | 否 | `concepts-page.js` 不更新 `statA` |
| `assets/pixel/page-catalog.js:8,35,36` | 487 / 264 / 1265 | 849 / 265 / 2173 | 否 | 目录页写死 |
| `assets/pixel/space-paper.js:307` | 23 个页面 | graph 页集合 25，非 classic 页 28 | 否 | 文本常量 |
| `about.html:12` | 51 次变更 | 66 | 是（`page-about.js` 第 6 行） | 静态回退值 |
| `assets/pixel/page-catalog.js:7,29,30` | 32 概念 / 55 VLA / 33 WAM | 与实测一致 | — | 无漂移，仅确认 |

筛选口径：`feed.html` 的默认“具身相关”不是存储字段，而是 `page-feed.js:12` 的关键词正则（命中 title/summary）；同一数据源在 README 中写成“默认具身相关 55 条”，实际为 78。`interpretations.html` 的渠道、有吸收筛选按 `observations.js` 的 `channel` 与 `absorption.js` 的 URL 键；`archive.html` 按 `date` 与 `channel`。

快照时间：`data.meta.updatedAt=2026-12-16`、`feed.updatedAt=2026-12-16`、`archive.updatedAt=2026-12-16`、`papers.meta.snapshot=2026-08-19`、`routes.updatedAt=2026-11-06`、`feeds.updatedAt=2026-11-28`、`notes.review.auditedAt=2026-12-08`。这些时间未在页面统一展示，不能互相代替“线上部署版本”。**线上部署版本：未核实**（未访问线上；本地只能确认上述标签）。

### 3.3 重复维护点

1. **`concepts.js` ↔ `knowledge/concepts/*.json`**：3 个概念（`action-chunk`、`dual-system`、`flow-matching`）各有一份卡片定义和一份 Deep Note 详情，字段名与文本不同（`assets/concepts.js` vs `knowledge/concepts/`）。这两个文件都是手工源，不是生成关系。
2. **`digest.js` ↔ `absorption.js`**：digest 的 `sources` 使用不带版本号的 arXiv URL（如 `https://arxiv.org/abs/2611.34811`），吸收卡键使用 `http://arxiv.org/abs/2611.34811v1`；两者描述同一工作但无共享 ID，不能直接联表（已验证：`assets/digest.js` 的 `hog-wam`、`cairn-steering` 与 `assets/absorption.js` 对应键）。
3. **`papers.js` ↔ `library/`**：`library/` 121 页中 88 页由 `papers.js` 索引，33 页未被索引：26 个 VLA 目录页（其中 4 个是研究/方法页：`faster`、`knowledge-insulation`、`predictive-vla`、`rl-token`；其余 22 个是资源/专题页）、1 个 WAM 页、5 个 topic 页和 1 个 eco 页。详见 02。
4. **`routes.js` ↔ `route-*.html`**：路线分支在 `routes.js` 手工列出，4 个可展开页的路线数/矩阵又各自手写（动作 5、架构 5、训练 6、实时 6）。页面显示与 routes.js 的 41 条分支合计一致，但无生成关系。
5. **`data.js` ↔ `data.json`、`feed.json` ↔ `feed.js`、`archive.json` ↔ `archive.js`**：成对存在，当前内容相等；但只要有人手改生成物、或只重建其中一份，就会出现双份漂移。页面读取哪一份取决于页面与协议（`file://` 多用 `*.js`，HTTP `shell.js` 做版本检查读取 `data.json`；`feed/archive` 页面分别加载 `feed.js`/`archive.js`）。
6. **`contents.json` 与 `data/contents/`**：索引跟踪、全文忽略；`observe-queue`/`absorb-queue` 在不存在的全文文件上退回摘要输入（见 §4 轨迹）。这是“公开/本地”边界上的重复索引。

## 4. 两条真实信息追踪

说明：未找到“论文 + 外部媒体二次报道”的可核对配对。检索方法：对 `archive.json` 中 203 个 arXiv 记录按 arXiv ID 聚合，未发现同一 ID 出现在多个渠道；对 8 组同标题的 VLA 观察（16 条）检查，均为 arXiv 与 HuggingFace 的同一论文，而非媒体二次报道。最接近“论文 + 二次解读”的是站内 digest；以下如实标为站内二次解读，不冒充外部报道。

### 4.1 案例一：WM4VLA（Real-Time VLAs with World Model Foresight）

**匹配键**：没有 research ID；所有环节以 URL 为主键（arXiv `http://arxiv.org/abs/2612.17132v1`、HF `https://huggingface.co/papers/2612.17132`）。digest 用不带 `v1` 的 arXiv URL 与项目主页/GitHub，说明它靠人工对齐，不是外键。

| 环节 | 记录/位置 | 证据 | 状态 |
|---|---|---|---|
| 来源 | 论文 arXiv 2612.17132；HF Papers 2612.17132；digest 还列 `https://wm4vla.github.io`、`https://github.com/ky-ji/WM4VLA` | `assets/digest.js` `wm4vla-foresight` 条目；`assets/archive.json` 两条记录 | 已验证（记录存在）；外部站点内容未访问 |
| 抓取 | `assets/feeds.js` 中 `arxiv-ro` 与 `hf-daily` 均 enabled；archive 两条记录的 `source` 分别为 `arXiv cs.RO`、`HuggingFace Daily`，`firstSeen=2026-12-12`、`lastSeen=2026-12-14` | `assets/archive.json`；当前 `assets/feed.json` 已不含这两个 URL | 抓取数据已验证；抓取运行日志未核对 |
| 正文 | `data/contents.json` 对两个 URL 均无条目；四问 `basis` 分别为“arXiv 摘要（截断）+ 标题”和“HuggingFace Daily 摘要（截断）+ 标题” | `data/contents.json`（无 entry）；`observations.js` obs-663、obs-679 | 已验证“无正文索引”；本地全文不具备 |
| 归档 | 论文渠道 `date=2026-12-10`，模型渠道 `date=2026-12-09`；两条均 `firstSeen=2026-12-12`、`lastSeen=2026-12-14` | `assets/archive.json` | 已验证 |
| 四问 | `obs-663`（论文，日期 2026-12-10，confidence mid）与 `obs-679`（模型，日期 2026-12-09，confidence mid）；其中 `obs-679` 的 `delta` 明确写“与同批 arXiv 版（2612.17132v1）的同一工作重复……两张卡分别按 URL 记录” | `assets/observations.js`；`assets/absorption.js` | 已验证；存在同研究重复记录（URL 不同） |
| 吸收 | 两个 URL 均有吸收卡；anchors 均为 `realtime-inference`、`wam`、`action-chunk`；吸收卡 evidence 引用了被截断的摘要片段 | `assets/absorption.js` 对应两个键 | 已验证 |
| 概念 | `realtime-inference`（实时推理，系统与部署）、`wam`（世界-动作模型，模型组织）、`action-chunk`（动作块，动作与控制）均存在 | `assets/concepts.js` | 已验证；`action-chunk` 有 Deep Note 概念详情，`realtime-inference`/`wam` 只有概念卡 |
| 深读 | `knowledge/papers/vla/` 只有 `pi0`、`pi05`、`groot-n1`，无 WM4VLA note | `knowledge/papers/vla/`；`assets/pixel/notes-data.js` | 已验证缺失 |
| 课程 | `data.courses` 的 22 条没有 WM4VLA；openpi 等通用资源不等价 | `assets/data.js:918-936` | 已验证缺失 |
| 页面 | `archive.html`（含两条）、`interpretations.html`（URL 键能显示两张四问/吸收卡）、`feed.html` 的框架解读区（digest）；`vla.html` 与 `deep-read.html` 无 WM4VLA | `assets/pixel/page-feed.js:30-37`；`assets/pixel/interpretations-page.js:4` | 已验证（静态页逻辑）；页面实际渲染未运行浏览器复核 |

**最后可验证状态**：已进入归档、四问、吸收与站内框架解读；当前 feed 窗口不含该条（推断：因此不会被只读当前 `feed.items` 的 `observe-queue`/`absorb-queue` 自动重新处理）；没有 Deep Note，也没有课程条目。缺失点明确：外部媒体二次报道（null）、抓取/队列运行日志（null）、本地全文（null）。

### 4.2 案例二：RePace（未进入吸收环节）

**记录**：`obs-1`，title `RePace: Reasoning about Demonstration Speedup for Faster Vision-Language-Action Policies`，URL `http://arxiv.org/abs/2611.34864v1`，日期 2026-11-25，channel `论文`，confidence mid。

| 环节 | 记录/位置 | 证据 | 状态 |
|---|---|---|---|
| 来源/抓取 | archive 记录 `source=arXiv cs.RO`，`date=2026-11-25`，`firstSeen=2026-11-28`、`lastSeen=2026-11-30` | `assets/archive.json` | 已验证；当前 `assets/feed.json` 无此 URL |
| 正文 | `data/contents.json` 有该 URL，`status=ok`，`chars=1393`，但 `data/contents/` 目录不存在；该脚本对 arXiv 只取摘要（`scripts/fetch-content.py:47-53`） | `data/contents.json`；`git check-ignore data/contents` | 索引已验证；全文/摘录文件不可核对 |
| 四问 | `assets/observations.js` 中 `id=obs-1` 的记录 | 四条问题/创新字段存在，`basis=arXiv 摘要` | 已验证 |
| 吸收 | `assets/absorption.js` 无该 URL；`data/absorb-processed.json` 无该 URL | 文件检查 | 已验证未吸收 |
| 页面 | `interpretations.html` 会显示该四问卡并标“待吸收”；因 URL 不在当前 feed，`feed.html` 不显示，`archive.html` 可按日期 2026-11-25 查到 | `assets/pixel/interpretations-page.js:62` | 静态逻辑已验证；浏览器渲染未复核 |

**未进入吸收的原因**：`scripts/absorb-queue.mjs:17-20` 的候选集只从当前 `feed.items` 取，且要求 URL 已在 observations；RePace 不在当前 feed，因而不进入 absorb-queue。`data/observe-queue.json`、`data/observe-prompt.md`、`data/absorb-result*.json`、`data/absorb-pending.json` 等队列/结果文件在本 checkout 缺失，无法确认它是否曾进入过队列或在某轮被拒绝。该结论为**推断**（代码路径 + 当前数据一致），不是运行日志证明。

**附带问题**：`obs-1` 这个 ID 在当前 849 条 observations 中被 10 条记录共用（最大 10 重）。这不是 RePace 独有，而是 `observe-merge.mjs:20` 的默认 ID 策略导致的；详见 02。

## 5. 限制

- 未运行 `fetch-feeds`、`archive`、`observe-*`、`absorb-*`、`build-*`、`daily-update`、`pack-site`、GitHub Actions；未触发任何发布。因此“是否曾经抓取/入队/合并成功”只能看基线文件，运行日志与调度状态不在本报告范围（见 04/05）。
- 本 checkout 不含 `data/contents/`、`data/observe-queue.json`、`data/observe-prompt.md`、`data/absorb-queue.json`、`data/absorb-prompt.md`、`data/absorb-pending.json`、`data/archive.db`；这些路径的指标记为 null/缺失，不当作 0。
- 未访问线上站点；线上部署版本、Pages 工件实际可访问路径、`data/` 文件是否被公开读取，均为**未核实**。
- 两条追踪的“页面”部分是基于源码逻辑的静态检查，未启动浏览器。
- 同一研究的多 URL 归并只按标题/URL 相似性检查，没有系统性的 research-ID 规则；“没有外部二次报道”是对当前归档的检索结论，不是对全网的不存在证明（未核实/推断）。

## 6. 可复现命令

```bash
cd /develop/IDEA/Research/atlas-p0
git rev-parse HEAD
git branch --show-current
git status --porcelain
# 生产检出与本审计检出的差异
git -C /develop/IDEA/Research/embodied-ai-atlas rev-parse HEAD
git diff --stat 07a30fa..d39ca4d
```

```bash
# 生成物与源数据等价性（只读）
node - <<'EOF'
const fs=require('fs'),vm=require('vm');
const load=(f,k)=>{const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});return w[k]};
for(const [src,gen,key] of [
  ['assets/data.js','assets/data.json','EA_DATA'],
  ['assets/feed.js','assets/feed.json','EA_FEED'],
  ['assets/archive.js','assets/archive.json','EA_ARCHIVE'],
]){
  const a=load(src,key), b=JSON.parse(fs.readFileSync(gen,'utf8'));
  console.log(src,gen,JSON.stringify(a)===JSON.stringify(b));
}
EOF
```

```bash
# 数组长度与关键计数
node - <<'EOF'
const fs=require('fs'),vm=require('vm');const L=(f,k)=>{const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});return w[k]};
const O=L('assets/observations.js','EA_OBS'),A=L('assets/absorption.js','EA_ABSORB'),C=L('assets/concepts.js','EA_CONCEPTS');
const F=JSON.parse(fs.readFileSync('assets/feed.json','utf8')),G=JSON.parse(fs.readFileSync('assets/archive.json','utf8'));
console.log({obs:O.length,absorbed:Object.keys(A).length,concepts:C.length,feed:F.items.length,archive:G.items.length});
console.log({obsUniqueIds:new Set(O.map(o=>o.id)).size, feedInArchive:F.items.filter(x=>new Set(G.items.map(y=>y.url)).has(x.url)).length});
EOF
```

```bash
# 追踪案例的关键 URL 命中
grep -n '2612.17132\|2611.34864' assets/feed.json assets/archive.json assets/observations.js assets/absorption.js assets/digest.js | head
```
