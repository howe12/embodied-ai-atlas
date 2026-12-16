# 00 执行摘要：Embodied AI Atlas P0 基线审计

**仓库**：`github.com/howe12/embodied-ai-atlas`
**审计分支**：`audit/atlas-p0`
**基线 commit**：`d39ca4d8048a8d0b4f83edf01af5764eba628f6c`（`d39ca4d`）
**审计日期**：2026-12-16（Asia/Shanghai；只读检查延续到 2026-12-17 凌晨）
**审计工作树**：`/develop/IDEA/Research/atlas-p0`（与生产工作树隔离）
**范围**：P0 只读审计；未运行抓取、写库、合并、构建、打包、发布或生产提交。
**证据标记**：**已验证** = 直接读取代码/数据/日志或只读 HTTP 检查；**推断** = 由已验证事实连接；**未核实** = 当前可见材料不足。详细方法和复算命令见 01–09 号文件及 `09-data-statistics.json`。

> **先看这一条（H0）**：`ATLAS-001` 已验证：Pages 工作流以 `path: "."` 上传仓库根目录，`data/xhs-account1.json`、`data/xhs-account2.json` 等被 Git 跟踪文件在公开站点返回 HTTP 200（只读检查，未复制内容）。这些是个人账号导出/登录相关文件，不是公开知识。**P0 不擅自修改生产；请您先决定是否立即单独处理这个发布边界。**

## 1. 结论

Atlas 当前的价值是真实的：它有可浏览的静态站点、849 条四问、159 张吸收卡、32 个概念、121 个 library 镜像页，以及 3 篇带 claim 证据表的 Deep Note。它也有一个明确的现状：**内容入口和活数据量大幅漂移，身份键不稳定，证据可见性不足，模型产出的内容远快于概念/课程的结构化吸收**。

### 前三项优先修复

1. **ATLAS-001｜公开发布边界（紧急，H0）**
   `pages.yml` 上传 `path: "."`；被跟踪账号导出、二维码截图、`data/contents.json` 等可能对公网可达。建议：先确认暴露范围，改为静态文件白名单部署，移出非公开数据，评估 Git 历史/已部署副本与一次性文件失效。**本轮未做生产修复。**

2. **ATLAS-008 / ATLAS-009｜身份与计数（H1）**
   四问只有 525 个唯一 `id`（57 组重复，最大 10 重）；849 条四问、159 张吸收卡、32 个概念却分别被 README/学习页/解读页写成 83/5/487 等旧值。先建立稳定 ID、旧 ID 别名和单一计数来源；再谈课程与学习记录。

3. **ATLAS-010｜Action Chunking 教学错误**
   概念页/自测把“块内通常开环、块边界才重新看观测”写成了动作块的一般定义。ACT 原论文描述了每步重新查询 + temporal ensemble 的推理方式，因此这是**单一执行方式被过度概括**。同时 ACT 链接 404、概念证据没有 ACT。P2 的第一项内容修正应在此完成。

### 十项主要风险

| 编号 | 等级 | 问题 | 关键证据/影响 |
|---|---|---|---|
| ATLAS-001 | 阻塞 | 公开发布范围过大 | Pages `path: "."`；账号导出/二维码/正文索引被跟踪；公开 URL HTTP 200 |
| ATLAS-002 | 高 | 自动提交无路径白名单 | `daily-update.sh` `git add -A`；历史 daily commit 已卷入非流水线文件 |
| ATLAS-003 | 高 | 同一研究多 URL 重复 | 同题四问 8 组；其中 5 组两个 URL 都有吸收卡；目前只按 URL 去重 |
| ATLAS-004 | 高 | 解读/吸收只见摘要或截断正文 | 849 条四问中 833 条为摘要/截断输入；159 卡全部为摘要/截断；提示词上限 1200/900 字符 |
| ATLAS-005 | 高 | 老条目滑出 feed 后无法入队 | 队列只读当前 feed，不读 archive；16 条合格旧条目从未入队 |
| ATLAS-006 | 中 | 吸收队列顺序依赖隐式操作 | `daily-update.sh` 在四问合并前建吸收队列；窗口内 7/7 天实际由 DSH 吸收任务自行重建，非脚本保证 |
| ATLAS-007 | 高 | 抓取失败仍更新版本并发布 | 12-02 `arxiv-ro` 403 仍 bump/push；脚本无 `set -e`，失败源不阻断版本 |
| ATLAS-008 | 高 | 四问 ID 非全局唯一 | 849 条仅 525 个唯一 id；DOM 用 `o-`+id 生成锚点，定位/互相引用不可靠 |
| ATLAS-009 | 高 | 计数和展示口径漂移 | README/学习页/解读页/测试分别写 83、487、5、47；实测 849、159、32 |
| ATLAS-010 | 阻塞（教学） | Action Chunking 的通用定义错误 | 概念页把开环块内执行写成通用定义；缺 ACT 证据且 ACT 链接 404 |

其余逐项明细（来源标签、截断措辞、推断当事实、重复卡、学习路径断点等）见 06/07 号文件；本表最多十项，不代表其余项不重要。

## 2. 值得保留的能力

- **静态优先**：纯 HTML/CSS/JS、无构建依赖，GitHub Pages 直接部署；纸面/像素阅读体验已经形成。
- **可追溯的 Deep Note 雏形**：`knowledge/papers/**` + `knowledge/concepts/**` 将“怎么设计/与谁不同”落到 claim 的 `quote / source / setting / baseline`；3 篇试点可复用。
- **内容生产已有闭环**：feed → archive → observe → obs/merge → absorb/merge → data/page；`observe-merge`/`absorb-merge` 已按 URL 幂等，吸收 pending 保留。
- **数量与边界可盘点**：所有主数据都在可读取的 JS/JSON/HTML 中；`content-audit.py` 等只读脚本可复算（本轮只把它们用于审计，未改生产）。
- **学习入口已有雏形**：`today.html` 的 6 分钟、复述、连续天数，以及概念页的零基础层/图/任务/自测，可继续做每日阅读；不需要重做整个站点。

## 3. 本轮实际完成与未核实范围

### 已做（只读）

- 盘点 HTML、library、数据资产、README/目录/学习页/解读页的口径。
- 追踪 WM4VLA（论文→归档→四问→吸收→概念→digest）和 RePace（滑出 feed、未吸收）两条链路。
- 对 59 个 VLA 条目建立十维矩阵，输出 CSV。
- 抽查 36 条四问 + 24 张吸收卡（固定种子 `20261216`），并核对 ACT 原论文与站内 Action Chunking。
- 核对系统 crontab、DSH schedule 元数据、GitHub Actions、7 个完整自然日的 daily 日志。
- 只读核验公开 Pages 工件中可疑文件的可达性。

### 未核实/限制

- DSH 长期是否每天都会投递：只有 `lastDelivery` 与窗口内子代理会话，`deliveryHistory` 已被裁剪。
- 公开泄露文件是否仍包含有效凭据/登录状态：**未核实**，也没有打开二维码/账号内容做内容级判断；不要把“文件公开”外推为“账号可用”。
- 多数外部原文的版权与全文可得性；抽样中部分只能读取摘要/截断正文，不能判定为已核实。
- 未执行生产抓取、模型调用、构建/打包、Pages 部署测试；本审计的页面结论来自基线静态副本 + 本地只读浏览，不能替代线上最终验收。
- 本轮的审计文件位于独立 worktree；尚未合并、未修改生产定时配置。所有修复建议都是 P1–P6 的输入，不是已实现事实。

## 4. 交付与评审材料

- [01-system-architecture.md](01-system-architecture.md)：权威源→脚本→产物→页面、公开/本地边界、两条追踪案例。
- [02-knowledge-inventory.md](02-knowledge-inventory.md)：数据统计口径、重复/缺失/孤立引用、文档漂移。
- [03-vla-gap-analysis.md](03-vla-gap-analysis.md) + [03-vla-coverage-matrix.csv](03-vla-coverage-matrix.csv)：十维矩阵与薄弱环节。
- [04-source-and-pipeline-audit.md](04-source-and-pipeline-audit.md)：来源、采集、失败路径、7 日指标、发布风险。
- [05-scheduled-tasks-audit.md](05-scheduled-tasks-audit.md)：cron / DSH / GitHub Actions 的实际依赖和时间线。
- [06-content-quality-audit.md](06-content-quality-audit.md)：36 条四问 + 24 张吸收卡抽样、Action Chunking 专项。
- [07-learning-experience-audit.md](07-learning-experience-audit.md)：从 `learn.html` 实际走 VLA 基础路径的断点。
- [08-refactoring-roadmap.md](08-refactoring-roadmap.md)：按证据修订的 P1–P6 路线图、依赖、验收、回退。
- [09-data-statistics.json](09-data-statistics.json)：基线、窗口、来源、指标、分子/分母、未知原因、复算命令。

### P0 完成检查

- [x] 十份文件齐全（含 CSV 附件），JSON 可解析；本目录内相对链接可定位。
- [x] 核心数字给出来源/复算命令；不可核实项已标出。
- [x] 两个追踪案例、VLA 矩阵、学习断点、内容抽样均有可核对记录。
- [x] 审计提交只新增 `docs/audit/2026-12-16/` 文件；未复制全文、凭据或账号内容。
- [x] `git diff --cached --check` 已通过（exit 0）；最终提交为仅新增本目录的 11 个文件，见 PR files。
- [x] 按 P0 停止；未进入 P1–P6，未合并 PR。

## 5. 需要负责人决定

1. **H0 是否立即单独处理**：是否先移除公开的 `data/xhs-account*` / 登录截图 / `data/contents.json` 等公开文件，再继续 P1；是否需评估 Git 历史、已部署副本与一次性登录文件失效。
2. **P0 评审与合并方式**：保持 draft PR，待独立评审核对后合并；或先只取 00/04 作为紧急修复依据。
3. **计数与 ID 的修复策略**：旧 `obs-%` 锚点如何保留兼容；是否以 URL 哈希作为新稳定键；谁批准重新生成课程/消化数据。
4. **模型调度**：是否把 DSH 提醒转成有记录的重试/补处理 runner；如果保持现状，需接受“定时之外需会话在线”的边界。
5. **课程内容准入**：Action Chunking 与 ACT 证据修正由谁审；摘要级/截断文本是否一律只能作为线索，不能作为已核实课程。

## 6. 交付反馈模板（P0）

- 阶段与完成范围：P0 只读审计，基线与当前工作树隔离。
- 基线 SHA / 分支：`d39ca4d` / `audit/atlas-p0`；最终提交 SHA 以 PR 分支 HEAD 为准。
- 变更文件：仅 `docs/audit/2026-12-16/`；清单见 PR 的 files 与最终 `git diff --name-status`。
- 主要发现：ATLAS-001、008、009、010（及 003/004/005/007）。
- 逐项验收：审计文件齐全、JSON 可解析、链接可定位；未运行生产测试/构建；未做线上最终复测。
- 未覆盖项：长期 DSH 投递、凭据有效性、线上最终部署状态、原文全文可得性。
- 风险与回退：本提交只新增文档，回退方式为删除该提交的文件；不改变生产行为。
- 需要负责人决定：H0 单独修复、P0 是否合并、P1 启动范围。

> 本审计不修改生产任务、发布、合并或进入 P1。所有发现优先通过 `00` 总账与 04–08 的证据响应复现；后续修改请按任务书第 4 节给出对应编号与修复提交。
