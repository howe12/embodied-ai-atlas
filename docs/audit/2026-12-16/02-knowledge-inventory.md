# 02 知识资产盘点与口径漂移

**审计截点**：2026-12-16（Asia/Shanghai）
**仓库 / 分支 / 基线**：`github.com/howe12/embodied-ai-atlas` / `audit/atlas-p0` / `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`
**方法**：只读加载 `assets/*.js`、`assets/*.json`、`knowledge/**`、`library/**` 与页面源码；不运行生成器、不改数据。数字为基线文件中实际数组/对象/文件的数量；没有可读到的运行指标写 null，“看不到”不当作 0。

## 0. 结论（先看）

1. 除概念（32）与课程资源（22）外，**README/学习页/解读页/目录页的数量普遍落后于数据**：四问 849 被写成 83/487，吸收卡 159 被写成 5/47，动态 265 被写成 248/264，归档 2173 被写成 372/1265。其中 `concepts.html` 的“5 张吸收卡”、`learn.html` 的“83 条四问”、目录页的“487/264/1265”不会被页面 JS 回填，用户可直接看到。
2. **四问的 `id` 共 849 条、唯一 id 仅 525 个**：57 个 id 重复（最大 10 重），共 381 条记录落在重复 id 组内，多出 324 条同 id 记录。`interpretations.html` 用 `o.id` 生成 DOM 锚点（`interpretations-page.js:49`），重复 id 会造成锚点歧义。
3. **归档按规范 URL 只有 1493 条，不是 2173 条**：82 组、680 条是 query 变化造成的重复；其中小红书 776 条只有 126 个不同笔记地址（多出 650 条）。动态窗口 265 条本身当前没有重复 URL（按同一规范化方式）。
4. **知识闭环存在“断头”**：3 篇 Deep Note、8 条 claim，但概念详情的 evidence 只引用到 4 条 claim（4 条 claim 无概念页引用）；32 个概念只有 3 个有完整 Deep Note；2 个概念没有任何吸收卡；4 个概念例子链接指向不存在的 `library/vla/*.html`。
5. **“VLA 论文 55 + library 121”是两套口径**：121 个镜像页中只有 88 个进入 `papers.js` 索引；另有 4 个已进入吸收/四问的 VLA 研究页（`faster`、`knowledge-insulation`、`predictive-vla`、`rl-token`）没有进入 VLA 索引。

## 1. 盘点口径

- **总量**：基线中该对象数组/对象键/表中条目的实际数量。
- **唯一量**：按对象自身键去重；无键时用 URL 或 name 作代理，并注明代理。
- **缺失 ID**：对象存在 id/slug 字段但为空；无 ID 字段的对象记为“—（无 ID 字段；键=…）”，不当作 0 个缺失。
- **重复**：精确键重复，或按下述规范化后的重复（URL 去掉 query 用于识别小红书 `xsec_token` 变体；标题规范化去掉大小写和标点/空白）。
- **孤立/悬空引用**：引用目标不存在、不可达或没有进入规定的索引/引用链；同时说明“全库内是否还有入链”，避免把“未进入主索引”误写成“完全没有入链”。
- **站内镜像、深读笔记、普通链接的区分**：
  - 站内镜像：`library/**/*.html` 的 121 个页面，其中 VLA 81、WAM 34、topic 5、eco 1；这些是外部“具身星图”2026-08-19 快照的模板化版本（`assets/papers.js:3-8`）。
  - 深读笔记：`knowledge/papers/**` 的 3 个 JSON → `notes-data.js`；`knowledge/concepts/**` 的 3 个 JSON → `concepts-detail-data.js`。
  - 普通链接：`papers.js.source`、`data.scores.src`、`concepts.examples`、`absorption.anchor` 等外链或站内链接，不计为镜像。
- **动态窗口与历史累计分开**：`feed` 是当前窗口，`archive` 是累计；不能拿累计解读量除以当前动态量算覆盖率。本报告不计算这类比率。

## 2. 总量 / 唯一量 / 重复 / 缺失 / 孤立

数据来源：`assets/data.js`、`assets/papers.js`、`assets/observations.js`、`assets/absorption.js`、`assets/concepts.js`、`assets/feed.json`、`assets/archive.json`、`data/contents.json`、`knowledge/**`、`library/**`。

| 对象 | 总量 | 唯一量 | 缺失 ID | 重复 | 孤立/悬空引用 | 备注 |
|---|---:|---|---|---|---|---|
| 概念 | 32 | id 32 | 0 | 0 | 2 个概念无吸收卡；4 个 `examples` 链接悬空 | 6 层；3 个有完整概念页（`knowledge/concepts`） |
| 课程（`kind=课程`） | 9 | name 9；URL 8 | —（无 ID 字段；键=name） | 0 | — | 1 个空 URL |
| 课程与开源资源（`courses` 全量） | 22 | name 22；URL 18 | —（无 ID 字段；键=name） | 0（非空 URL 无重复） | — | 10 种 kind；4 个空 URL |
| VLA 论文（`papers.js.vla`） | 55 | slug 55；URL 55 | 0 | 0 | — | 5 个 `group` |
| WAM 论文（`papers.js.wam`） | 33 | slug 33；URL 33 | 0 | 0 | — | 6 个 `group`；镜像页 34 个，多出 1 个未入索引 |
| 论文镜像页（`library`） | 121 | 路径 121 | —（无 ID 字段；键=路径） | 0（路径无重复） | 33 个未进入 `papers.js`；19 个无 `library/` 之外入链；4 个悬空链接回指 | 全部 121 页在 `library/` 内至少有一处入链 |
| 模型家族（`models.families`） | 11 | name 11 | —（无 ID 字段；键=name） | 0 | — | 1 个 family 的 URL 为 `#openModelGrid` |
| 开源权重（`openModels`） | 12 | name 12；非空 URL 10 → 唯一 URL 8 | —（无 ID 字段；键=name） | 2 组共享 URL（OpenVLA/OpenVLA-OFT、π0/π0-FAST） | 2 个空 URL（TinyVLA、WALL-OSS） | `models.html` 页头写 12 |
| 成绩记录（`data.scores`） | 27 | (model, bench, setting) 27；24 个 model-bench 对 | —（无 ID 字段） | 0（按三者组合） | 0 个 bench 名称失效；0 个 `src` 文件不存在 | 指标/来源字段见 `data.js:856-884` |
| 基准（`data.benchmarks`） | 21 | name 21 | —（无 ID 字段；键=name） | 0 | 0 个空 URL | 与 `data.html`、README 的 21 一致 |
| 技术路线（`routes.questions`） | 8 个问题 / 41 条分支 | question id 8；分支名称 40 个唯一（“双系统”出现 2 次） | 0 | 分支名称 1 组重复（跨问题有意复用） | 4 个 `ready` 页的 `href` 均存在；4 个 `planned` 无 `href`（预期） | 4 个可展开页：动作、架构、训练、实时 |
| 数据集（`datasets-catalog` 页） | 20（真机 10 + 人类视频 3 + 仿真/合成 7） | 20 条 entry（页面声明） | —（无结构化记录/ID；仅镜像页文本） | 未发现同名重复 | 数据页只链接整页，没有数据集实体表 | 不是 `assets/data.js` 的字段；来自手工策展页（转录日期 2026-07-01） |
| 动态（当前窗口 `feed.json`） | 265 | 精确 URL 265；规范化 URL 265 | —（无 ID 字段；键=URL） | 精确/规范化 URL 均无重复组 | 0 个空 URL；42 条空日期、10 条非 ISO 日期；`具身相关` 78 条 | 窗口日期（可解析部分）2026-11-12..2026-12-16；`updatedAt=2026-12-16` |
| 归档（累计 `archive.json`） | 2173 | 精确 URL 2173；规范化 URL 1493；规范化标题 1513 | —（无 ID 字段；键=URL） | 82 组/680 条 URL 规范化重复；90 组/750 条记录落在重复标题组（多出 660 条） | 0 个空 URL；194 条空日期、150 条非 ISO 日期 | 小红书 776 条 → 126 个 base URL（80 组/650 条重复）；265 条当前 feed 全部在 archive |
| 四问（`observations.js`） | 849 | URL 849；`id` 525 | 0 | 57 个重复 id（381 条位于重复组，最大 10 重，多出 324 条）；8 组同标题（16 条） | 0 个缺 title/url/layer/problem/idea/innovation；2 条不在 archive（`library/vla/pi0.html`、`library/vla/helix.html`） | channel：论文 246、模型 241、社区 114、简报 130、代码 62、公众号 52、小红书 2、站内 2；confidence：high 53 / mid 525 / low 271；159 条已吸收、690 条未吸收 |
| 吸收卡（`absorption.js`） | 159 | URL 键 159 | —（无 ID 字段；键=URL） | 0 个重复键；0 个 anchor 无效 | 1 张卡有 4 个 anchor（超过 1–3 约束）；全部 159 个键都在 observations 中 | 0 条缺 `same/delta/cause/transferable/evidence`；evidence 长度 6..358 字符，均值 171 |
| Deep Note | 3 | `paper:vla-pi0`、`paper:vla-pi05`、`paper:vla-groot-n1` | 0 | 0 | 3 个 note 的 anchors 都能在概念表中找到 | 32 个概念中只有 3 个有完整 Deep Note 页 |
| Claim | 8 | —（无 id；键=(note id, 数组下标)） | — | 4 条未被任何概念 evidence 引用 | 8 条均含 claim/metric/setting/baseline/quote/source/confidence；review.status 均为 `warn` | `knowledge/README.md:42` 规定无 quote/source 不得进页面；本基线 0 条违反该字段门控 |
| Evidence | 8 个概念证据引用（指向 4 条不同 claim） | 4 条被引用 claim | —（无 id） | 1 条 claim 被多个概念引用是允许的；4 条 claim 无引用 | 0 个断链 (note, claim)；吸收卡另有 159 条文本 evidence 字段（不是结构化链接） | 概念详情的 evidence 引用只在 3 个概念中出现 |

### 2.1 其他主数据（便于核对总数）

| 对象 | 总量 | 来源/备注 |
|---|---:|---|
| 企业 | 59（唯一 name 59） | 2 个空 URL |
| 本体形态 | 9 | |
| 任务类别 | 10 | |
| 数据采集方式 | 9 | |
| 开源权重 | 12 | |
| 训练步骤 | 9 | |
| 基准 | 21 | |
| 成绩记录 | 27 | |
| 课程与开源资源 | 22 | |
| changelog | 66 | |
| sources | 6 | |
| 验收分组/规则/表 | 4 / 4 / 6 | |
| 落地场景动作/训练/模型/问题/计划 | 9 / 6 / 8 / 8 / 6 个（W1–W12 共 6 段） | |

## 3. README / 学习页 / 解读页 / 目录页的数量、筛选口径与快照差异

### 3.1 数量与文案漂移

| 位置 | 静态写死的内容 | 基线实测 | 页面运行时行为 / 影响 | 判定 |
|---|---|---|---|---|
| `README.md:23,105` | 83 条四问 | 849 | 不会更新，文档读者直接看到旧值 | 已验证漂移 |
| `README.md:27` | 动态 248 条，默认具身相关 55 条 | 265 条，关键词筛后 78 条 | 动态页显示实时 265；文档数字旧 | 已验证漂移 |
| `README.md:28` | 归档 372 条 | 2173 | — | 已验证漂移 |
| `README.md:41` | 目录/全站 25 个页面 | 非 classic 页面 28；含 classic 共 52；`page-graph.js` 的导航集合是 25 | 25 是“导航图页面”口径，28 是“目录条目/非 classic 页面”口径；README 未说明口径 | 口径漂移（非单纯错字） |
| `README.md:50` | library 121 页 | 121 | 一致 | 已验证正确 |
| `README.md:77` | 2802 条相对链接 | 2802（121 页内，missing=0） | 一致 | 已验证正确 |
| `README.md:35,36` | VLA 55 / WAM 33 | 55 / 33 | 一致 | 已验证正确 |
| `README.md:43` | 关系图 63 节点 / 106 边 | 6 领域 + 25 页 + 32 概念 = 63；25 + 32 + 49（概念对照边）= 106 | 一致 | 已验证正确 |
| `README.md:44` | 空间 25 页面 + 32 概念 | 25 / 32 | 一致（25 为 graph 页面集合） | 已验证正确 |
| `learn.html:12` | 04 步 / 22 资源 / 10 类型 | 22 / 10 kind | 一致 | 已验证正确 |
| `learn.html:18` | 83 条四问 | 849 | `page-learn.js` 不回填该文案 | 已验证漂移（可见） |
| `interpretations.html:31,37` | 487 条解读 / 显示 487 / 487 | 849 | `interpretations-page.js:40-43` 会回填 `statO`、`countLine`；静态/SEO 回退仍是旧值 | 静态回退漂移 |
| `interpretations.html:32` | 47 条吸收 | 159 | `interpretations-page.js:41` 回填 | 静态回退漂移 |
| `concepts.html:33` | 5 张吸收卡 | 159 | `concepts-page.js` 不回填 `statA`；页面会直接显示 5 | 已验证漂移（可见） |
| `concepts.html:31,32` | 32 概念 / 6 层级 | 32 / 6 | 一致 | 已验证正确 |
| `assets/pixel/page-catalog.js:8` | 487 条四问 | 849 | 硬编码描述 | 已验证漂移 |
| `assets/pixel/page-catalog.js:35` | 动态 264 条 | 265 | 硬编码描述 | 已验证漂移 |
| `assets/pixel/page-catalog.js:36` | 归档 1265 条 | 2173 | 硬编码描述 | 已验证漂移 |
| `assets/pixel/page-catalog.js:7,29,30,55` | 32 概念 / 55 VLA / 33 WAM / 28 页 | 一致 | 目录条目数 28；`countLine` 用 28 | 已验证正确 |
| `about.html:12` | 51 次变更、6 条来源 | 66、6 | `page-about.js:6-7` 会回填；静态回退值 51 旧 | 静态回退漂移 |
| `assets/pixel/space-paper.js:307` | “23 个页面” | 导航页面集合 25 | 文本常量，不回填 | 已验证漂移 |

### 3.2 筛选口径

- **动态页默认筛选**：`page-feed.js:18` 的 `initialFilter: '具身相关'`；`related` 由 `page-feed.js:12` 的正则匹配 title/summary 得出，基线命中 78/265。README 的“55 条”不是可复算的存储字段。
- **解读页**：按 `observations.channel` 的 8 类、`absorption[url]` 是否存在（“有吸收”）筛选；不加筛选时显示 849 条。`absorption` 没有“按概念”之外的版本字段。
- **学习页**：按 `courses.kind`（10 种）与关键词筛选；22 条资源中有 9 条 `kind=课程`，其余是教程/框架/权重/仿真/数据集/资料索引，README 把它们统称“课程与开源资源”。
- **目录页**：28 条手写条目，既不是完整根页面清单（52 个 HTML 含 24 个 classic），也不是 `page-graph.js` 的 25 页导航集合；与 README 的“25 个页面”口径不一致。
- **归档页**：按日期和 channel 筛选；`firstSeen`/`lastSeen` 是归档脚本按运行日写入的日期，不是事件发生日。`archive.mjs:11` 取的是本机 UTC 日期字符串，审计的所有日期都按 Asia/Shanghai 记录，跨日运行时应再次核对。

### 3.3 版本与快照时间

| 标签 | 值 | 位置 | 备注 |
|---|---|---|---|
| 文档/页脚风格版本 | `v2027.01-pixel` | `README.md:8`、`assets/pixel/shell.js:18,28` | 页面页脚固定显示 |
| 内容版本 | `2026.12.15` | `assets/data.js:10`；`about.html` 的 `#stVersion` | `page-about.js` 运行时显示 `data.meta.version` |
| 包版本 | `3.0.0` | `package.json:4` | 与页面/文档无对应展示 |
| 主数据 updatedAt | `2026-12-16` | `assets/data.js:11` | |
| 论文镜像快照 | `2026-08-19` | `assets/papers.js:7` | 不是本次抓取日期 |
| routes 更新时间 | `2026-11-06` | `assets/routes.js:4` | |
| 信源注册更新时间 | `2026-11-28` | `assets/feeds.js:3` | |
| notes 审查日期 | `2026-12-08` | `assets/pixel/notes-data.js` 中各 note 的 `review.auditedAt` | 3 篇均为 `warn` |
| 线上部署版本 | null | 未访问线上站点 | 未核实；不能用 README/版本号代替线上证据 |

## 4. 重复、孤立与数据质量问题（明细）

1. **四问 ID 冲突（连续 `obs-N` 编号）**：`observe-merge.mjs:20` 在新的 `id` 缺失时使用 `'obs-' + (added + 1)`，每批次重新从 1 开始。基线 57 个重复 id，例如 `obs-1` 被 10 条记录共用（RePace、一条 Dev.to 文章、一条站内镜像等）。`observations.js` 的 `id` 同时被 `interpretations-page.js:49` 用作 DOM id；用户直接访问 `interpretations.html#o-obs-1` 时目标不确定。
2. **同一研究被论文/HF 两个 URL 记录**：同标题组 8 组、16 条记录，5 组两端都已吸收（Diffusion-Based View Synthesis Revisited、UniWAVE、Steer-S1、Real-Time VLAs with World Model Foresight、LiveSpace）。这是 `observe-queue.mjs` 按 URL 去重（`:13`）的必然结果；没有 research ID 把两个 URL 合并成一个研究。
3. **归档 URL 的 query 变体**：小红书条目带会轮换的 `xsec_token`/`xsec_source`，`archive.mjs:15` 只按精确 URL 去重，导致 776 条→126 个 base URL（80 组、多出 650 条）。如果研究去重按 URL 而非 base URL，会把这 650 条当成不同研究。
4. **概念例子悬空**：`assets/concepts.js:26`（ACT → `library/vla/act.html`）、`:105`（ALOHA → `library/vla/aloha.html`）、`:110`（RoboTwin → `library/vla/robotwin.html`）、`:125`（Open X-Embodiment → `library/vla/open-x-embodiment.html`）均指向不存在的文件。
5. **概念无吸收卡 / 无详情**：32 个概念中 30 个至少被 1 张吸收卡锚定；`libero`、`simplerenv` 没有。32 个概念中只有 3 个有 `knowledge/concepts/*.json` 的完整 Deep Note 概念页（`action-chunk`、`dual-system`、`flow-matching`），其余 29 个只有卡片/锚点（`page-concept.js` 对没有详情的概念显示“还没有完整页”）。
6. **吸收卡约束**：159 张卡全部有 anchor，且 anchor 全在概念表中；但有 1 张卡（键 `library/vla/pi0.html`）有 4 个 anchor。PRD/README 的“吸收卡必须挂 1–3 个概念”在此不成立；`absorb-merge.mjs:22-27` 只过滤不存在的 anchor，不限制最大数量。
7. **`library/` 索引覆盖**：`papers.js` 的 88 个条目覆盖 88 个镜像页；剩余 33 个中，26 个在 `library/vla/`（4 个研究/方法页：`faster`、`knowledge-insulation`、`predictive-vla`、`rl-token`；22 个资源/专题页），1 个在 `library/wam/`，6 个在 `library/topic/` 与 `library/eco/`。如果从 `library/` 之外（根页面、assets 页、README）看，19 个镜像页没有任何外部入链，但在 `library/` 内部仍有入链。这 19 个是：`eco/brain-ranking`、`topic/ecosystem`、`topic/index`、`topic/news`、`vla/codebases`、`vla/data-processing`、`vla/embodied-data-papers`、`vla/embodied-data`、`vla/failure-modes`、`vla/getting-started`、`vla/inference-deployment`、`vla/knowledge-insulation`、`vla/motion-control`、`vla/predictive-vla`、`vla/references`、`vla/resources`、`vla/roadmap`、`vla/training-pipeline`、`vla/xiaohongshu`。
8. **日期格式不统一**：feed 中 42 条空日期、10 条非 ISO 日期；archive 中 194 条空日期、150 条非 ISO；observations 中 130 条非 ISO（如 `Wed, 16 Dec 2026`）。页面用 `new Date()` 归一化（`page-feed.js:4-9`、`page-archive.js:4-9`），在时区/浏览器解析不一致时会漂移。
9. **声称的本地全文不等于实际**：`data/contents.json` 有 1158 条索引（369 ok / 789 blocked），但 `data/contents/` 不在 checkout。且 `fetch-content.py:47-53` 对 arXiv 取的是 API 的 `<summary>`，本质是摘要而非论文正文；因此即使目录存在，也不能把 arXiv 的“ok”当作全文可得。

## 5. 版本与快照之外的口径提醒

- `papers.js` 的 `meta.count=88` 是 VLA+WAM 合计；不能用来回答“VLA 共多少篇”（VLA 单独 55）。
- `library/` 121 页不能直接当作“论文数”：其中只有 88 页在 `papers.js`，其余 33 页含 4 个研究/方法页和 29 个资源/专题/生态页；`library/wam/` 34 页与 WAM 索引 33 页也有 1 页差。
- `models` 至少有三种口径：`data.models.families=11`、`data.openModels=12`、镜像 `models-spec` 页上的 27 项“代表模型/动作接口”对照；三者范围不同，不能互相替代。
- `data.scores=27` 是成绩记录，不是基准数；`data.benchmarks=21` 个基准并非每个都有成绩。
- “动态 265”是当前 feed 窗口；“归档 2173”包含 2026-08-10 起的历史累计。两者不要相除；本报告未计算覆盖率。
- 当前 feed 的 265 条全部能在 archive 按 URL 找到；反过来 archive 的 2173 条不会全部出现在当前 feed。`observations` 的 849 条中有 142 条 URL 出现在当前 feed。这是窗口/历史差异，不是覆盖率。

## 6. 复算命令

```bash
cd /develop/IDEA/Research/atlas-p0
git rev-parse HEAD
git branch --show-current
git status --porcelain
```

```bash
# 主要总量与唯一 id
node - <<'EOF'
const fs=require('fs'),vm=require('vm');
const L=(f,k)=>{const w={};vm.runInNewContext(fs.readFileSync(f,'utf8'),{window:w});return w[k]};
const D=L('assets/data.js','EA_DATA'),P=L('assets/papers.js','EA_PAPERS'),O=L('assets/observations.js','EA_OBS'),
      A=L('assets/absorption.js','EA_ABSORB'),C=L('assets/concepts.js','EA_CONCEPTS'),
      F=JSON.parse(fs.readFileSync('assets/feed.json','utf8')),G=JSON.parse(fs.readFileSync('assets/archive.json','utf8')),
      N=L('assets/pixel/notes-data.js','EA_NOTES');
const idGroups=(a)=>{const m={};a.forEach(x=>m[x.id]=(m[x.id]||0)+1);return Object.entries(m).filter(([,n])=>n>1)};
console.log({concepts:C.length,layers:new Set(C.map(x=>x.layer)).size,papersVla:P.vla.length,papersWam:P.wam.length,
  library:fs.readdirSync('library',{recursive:true}).filter(f=>String(f).endsWith('.html')).length,
  obs:O.length,obsUniqueIds:new Set(O.map(x=>x.id)).size,dupIdGroups:idGroups(O).length,
  absorbed:Object.keys(A).length,feed:F.items.length,archive:G.items.length,notes:N.length,
  claims:N.reduce((s,n)=>s+n.claims.length,0),courses:D.courses.length,
  coursesMissingUrl:D.courses.filter(x=>!x.url).length,benchmarks:D.benchmarks.length,
  scores:D.scores.length,companies:D.companies.length});
EOF
```

```bash
# 归档重复 URL（去掉 query 后比较）
node - <<'EOF'
const fs=require('fs');const G=JSON.parse(fs.readFileSync('assets/archive.json','utf8'));
const canon=(u)=>{const x=new URL(String(u).replace(/^http:\/\//,'https://'));x.search='';return (x.hostname+x.pathname+x.hash).toLowerCase()};
const m=new Map();G.items.forEach(x=>{const k=canon(x.url);m.set(k,(m.get(k)||0)+1)});
const groups=[...m].filter(([,n])=>n>1);
console.log({items:G.items.length,unique: m.size,groups:groups.length,extra:G.items.length-m.size,
  xhsItems:G.items.filter(x=>x.channel==='小红书').length,
  xhsUnique:new Set(G.items.filter(x=>x.channel==='小红书').map(x=>canon(x.url))).size});
EOF
```

```bash
# 关键漂移点
grep -n '83 条四问\|248 条\|372 条\|25 个页面' README.md
grep -n '83 条四问\|22 条资源\|10 种类型' learn.html
grep -n '487\|47\|1265\|264' assets/pixel/page-catalog.js interpretations.html
grep -n '5</b>吸收卡\|statA' concepts.html assets/pixel/concepts-page.js
grep -n 'library/vla/act.html\|library/vla/aloha.html\|library/vla/robotwin.html\|library/vla/open-x-embodiment.html' assets/concepts.js
```
