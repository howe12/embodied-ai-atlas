# Deep Note：深读笔记层

## 为什么

`assets/observations.js` 是摘要级的四问，适合铺广度；它不足以支撑“这个框架怎么设计、与谁同族、改了什么假设”的深读页。

Deep Note 是论文/文档与站点页面之间的**唯一事实源**：页面上的结论必须能回落到 claim 表中的证据。

## 文件

```
knowledge/papers/<track>/<slug>.json
knowledge/concepts/<id>.json   （下一阶段）
knowledge/claims/<id>.json     （下一阶段）
```

## Schema

| 字段 | 必填 | 说明 |
|---|---|---|
| `id` | 是 | `paper:<track>-<slug>` |
| `source` | 是 | title/url/venue/year/code |
| `problem` | 是 | 它要解决的根本问题 |
| `priorAssumptions` | 是 | 前作默认了什么 |
| `method` | 是 | summary/modules/trainingObjective/actionRepresentation/worldRepresentation |
| `claims` | 是 | claim/metric/setting/baseline/quote/source/confidence |
| `limitations` | 是 | 作者自述与读者应保留的边界 |
| `relations` | 是 | sameFamily/delta/cause/transferable |
| `anchors` | 是 | 1–3 个概念 id |
| `review` | 是 | status/reviewer/auditedAt/issues |

### Claim 的证据门控

一条 claim 至少要有：

- `quote`：摘要/正文中的原话或紧邻转述
- `source`：可访问的一手链接
- `setting`：实验条件
- `baseline`：对照
- `confidence`：high/mid/low；厂商自评不得标 high

没有 `quote` 或 `source` 的 claim 不允许进页面结论。

## 与 Supervisor-Skills 的对应

| 阶段 | Skill | 产出 |
|---|---|---|
| 上下文 | `deep-research` | 同族、前作、争议 |
| 写笔记 | `paper-writer` | 证据门控的 claim 表 |
| 评估 | `idea-evaluator` | delta/cause/transferable |
| 审查 | `pre-submission-reviewer` | review.status/issues |

只借用方法论；不把 Skill 文本直接嵌入站点。Supervisor-Skills 为 CC BY-NC-SA 4.0，商业使用需另行确认。

## 页面

`deep-read.html` 是样例视图：三篇笔记的对照、claim 表、同族/差异、局限与 review 状态。


## 零基础层（参考课程编写简则）

概念页必须先有一层“不需要前置术语”的入口，原有深内容保留在后：

| 块 | 要求 |
|---|---|
| 开篇场景 | 具体动作/现象，不写“本章将介绍…” |
| 术语表 | 概念首次出现即解释；控制频率、动作块、去噪、流匹配 |
| 时间线 | 写清 ms / Hz / 步，标出哪段不计入控制周期 |
| 你可能卡在这里 | 现象 → 原因 → 判断，≤5 条 |
| 任务卡 | 3 张，最后一张无 AI 区 |
| 检查清单 | 可勾选，能独立复现 |
| 分层练习 | 基础 / 进阶 / 挑战 |

课程简则的 900–1100 行针对教材章节，不硬套到网页；网页只保留同等原则：场景开场、单位显式、可观察对象、先做再懂、事实可溯源。

## 路线图

候选概念、证据量与优先级见 [CONCEPT_ROADMAP.md](CONCEPT_ROADMAP.md)。只有完成零基础层/图/任务卡/自测的概念，才进入今日页轮换。
