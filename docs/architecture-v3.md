# 架构重构提案 v3：从「主题页」到「实体图谱」

> 现状：9 个手写页面 + 一个 `data.js` + 一个共享外壳。
> 问题：内容停在“主题级”，没有实体级深度；页面靠手写，新增内容成本高；实体之间不能互相跳转。
> 目标：把站点改造成「实体层 → 关系层 → 页面层 → 交互层」四层结构，页面由数据生成。

---

## 1. 现状诊断

| # | 问题 | 表现 | 后果 |
|---|---|---|---|
| 1 | 数据是展示型，不是实体型 | 公司、模型、基准都是数组里的字符串 | 没有稳定 ID，模型不能链到论文/成绩/公司 |
| 2 | 页面靠手写 | 9 个 HTML，正文与视图耦合 | 新增一篇论文要改 HTML；改版成本高 |
| 3 | 深度被页面容量限制 | 一个模型只有 `org/kind/note/url` 四个字段 | 装不下 27×12 规格、榜单成绩、许可、部署笔记 |
| 4 | 检索是字符串匹配 | 全站搜索只返回“某页某段” | 无法回答“用 LIBERO 测过的 7B 以下开源模型” |
| 5 | 没有溯源模型 | 只有一个 `conf: high/mid` | 无法记录“这句话来自哪、截止哪天” |

对照参考站（具身星图）：130 页 / 93 万字 / 88 篇细读 / 323 张表。差距不在页面数量，而在**实体粒度**：它有“π0 这一篇”，我们只有“模型家族里的一个名字”。

---

## 2. 目标架构：四层

```
L0 实体层      data/entities/*.json     8 类实体，各有 id / 属性 / provenance
L1 关系层      data/relations.json      实体之间的边（开发、评测、引用、使用）
L2 页面层      build 生成              Hub（9）+ Entity（~200）+ Topic（~10）
L3 交互层      浏览器                  分面搜索 / 图谱 / 对比 / 关联跳转
```

### 2.1 实体类型（八类）

| 实体 | 例子 | 关键字段 |
|---|---|---|
| company | 银河通用 | region / founded / funding / products[] / models[] / sources[] |
| robot | Galbot G1 | company / form / dof / payload / height / price / status |
| model | π0 | org / params / architecture / action_space / license / weights_url / benchmarks[] / papers[] |
| paper | π0 (arXiv 2410.24164) | authors / venue / year / tldr / method / results / limits / arxiv / code |
| benchmark | LIBERO | org / tasks / metric / protocol / splits / leaderboard[] / papers[] |
| dataset | AgiBot World | scale / modality / collection / license / used_by[] |
| task | 精密装配 | level / metrics / acceptance[] / companies[] |
| venue | CoRL | type / deadline / fit[] |

每个实体统一带：

```json
{
  "id": "model.pi0",
  "type": "model",
  "name": "π0",
  "updatedAt": "2026-11-05",
  "provenance": [
    { "source": "https://...", "asOf": "2026-07-28", "confidence": "high" }
  ],
  "body": "可选的长文（markdown），用于深度页"
}
```

### 2.2 关系层

```json
[
  { "from": "company.galbot", "rel": "develops", "to": "model.graspvla" },
  { "from": "model.pi0", "rel": "evaluated_on", "to": "benchmark.libero", "score": 96.5, "setting": "LIBERO-4suite" },
  { "from": "paper.pi0", "rel": "introduces", "to": "model.pi0" },
  { "from": "benchmark.libero", "rel": "used_by", "to": "dataset.libero-130" }
]
```

关系是自动渲染“相关实体”的唯一来源；不再手写“相关章节”。

### 2.3 页面层

| 页面 | 路由 | 生成方式 |
|---|---|---|
| 9 个 Hub | `/companies.html` 等 | 模板 + 数据（外观不变） |
| 公司详情 | `/c/galbot.html` | 模板 |
| 模型详情 | `/m/pi0.html` | 模板 |
| 基准详情 | `/b/libero.html` | 模板 |
| 论文详情 | `/p/pi0-2410-24164.html` | 模板 |
| 数据集详情 | `/d/agibot-world.html` | 模板 |
| 主题路线 | `/route/vla.html`、`/route/wam.html` | 模板 + 手写导语 |
| 图谱探索 | `/graph.html` | 前端渲染（可选） |

每个详情页的结构固定为：**概览 → 关键指标 → 关系（谁做的/测过什么/引用了谁）→ 深度正文 → 来源与截止日期**。

### 2.4 构建管线

```
data/                →  validate (schema)  →  derive relations  →  render templates  →  dist/
  entities/*.json                                                      ├─ sitemap.xml
  relations.json                                                       ├─ search-index.json
  sources.json                                                         └─ link-check report
```

- `scripts/build.mjs`：零依赖 Node，读 JSON + 模板，输出 HTML。
- 页面不再手写；改内容 = 改 JSON。
- 构建时校验：id 唯一、关系两端存在、必填字段、外链可达（可选）。

---

## 3. 深度从哪来

| 页面 | 现在 | 重构后 |
|---|---|---|
| 模型 | 4 个字段 | 参数/架构/动作空间/训练数据/许可/权重/端侧可行性 + 每个基准的成绩（带口径）+ 相关论文 + 相关公司 |
| 公司 | 8 个字段 | 产品线、模型、任务、融资、交付阶段、代表客户、来源 |
| 基准 | 6 个字段 | 协议、指标定义、split、leaderboard（模型×分数×日期）、复现要点 |
| 论文 | 无 | TL;DR、问题、方法、实验、局限、引用、关联模型/基准/数据集 |
| 数据集 | 9 种采法 | 20+ 数据集：规模、模态、采集方式、许可、被哪些模型使用 |

这样“一个模型”才装得下 27×12 的规格表，而不是挤在 4 个字段里。

---

## 4. 参考站内容如何并入

| 参考站模块 | 映射到 | 方式 |
|---|---|---|
| 88 篇论文细读 | `paper` 实体 | 每篇生成 4 段结构化摘要（问题/方法/结论/局限）+ 原文链接 + asOf；不整段复制 |
| 27 模型 × 12 维 | `model` 实体属性 | 表格解析为 JSON，保留口径与来源 |
| 20 数据集/仿真 | `dataset` 实体 | 表格解析 |
| 54 行公司分档 | `company.tier` + `sources` | 作为属性，不作为排名页 |
| 基准成绩/榜单 | `relation.evaluated_on` | 解析成绩，带 setting 字段 |
| 术语/时间线/投稿 | `topic` 页 | 索引 + 链接 |
| 每日论文/新闻 | 不并入 | 外链，时效太强 |

---

## 5. 迁移步骤

| 阶段 | 内容 | 产出 | 工时 |
|---|---|---|---|
| **P0** | 定义 schema；把 `data.js` 拆成实体 JSON；迁移 59 公司 / 11 模型 / 21 基准 / 12 权重 | `data/` + 校验脚本 | 1.5 天 |
| **P1** | 写 `build.mjs` 与模板；用数据重新生成 9 个 Hub，外观保持不变 | 构建管线 | 1.5 天 |
| **P2** | 公司 / 模型 / 基准三类详情页 + 关系区块 | ~90 个详情页 | 2 天 |
| **P3** | 并入参考站：88 论文、27 规格、20 数据集、成绩 | 实体 + 关系 + 详情页 | 3 天 |
| **P4** | 分面搜索、图谱页、对比页；sitemap/SEO | 交互层 | 2 天 |
| **P5** | 同步脚本、provenance 面板、链接检查 | 维护机制 | 1 天 |

合计约 **11 人日**，可分阶段上线，P1 完成前页面不变。

---

## 6. 关键决策

1. **URL 方案**：`/c/`、`/m/`、`/b/`、`/p/` 短路径，还是 `/companies/galbot.html` 语义路径？建议后者（利于分享与 SEO）。
2. **是否保留手写正文**：Hub 的导语仍手写；实体页正文优先结构化字段 + 可选 markdown `body`。
3. **数据规模**：预计 200 个实体、~400 条关系、~1.5 万行 JSON；构建时间 < 3 秒。
4. **来源策略**：每个实体至少 1 条 provenance；页面显示“截至日期”，过期自动变黄。
5. **不做的**：不做数据库、不做服务端；仍是纯静态，可托管在任何地方。

---

## 7. 风险

| 风险 | 对策 |
|---|---|
| 关系数据错漏 | 构建时校验两端存在；渲染前跑 lint |
| 页面数量膨胀 | 只给“有内容”的实体生成详情页；空实体不生成 |
| 内容过期 | 每个实体带 `updatedAt`；顶栏与页脚显示快照日期 |
| 参考站改版 | 解析脚本失败时保留旧 JSON 并报警，不覆盖 |
| 重复内容 | 摘要改写 + 原文链接；不做整段镜像 |
| 构建复杂度 | 零依赖 Node + 原生模板字符串；不引入框架 |

---

## 8. 建议先做的两步

1. **P0 + P1**：把数据迁到实体层，建立构建管线，9 个 Hub 外观不变——先把“地基”换掉。
2. **P2 的模型详情页**：先做一个 `π0` 样板，验证“规格 + 成绩 + 论文 + 公司”四块关系的呈现，再批量生成。

完成后，新增一个模型 = 加一个 JSON 文件；新增一篇论文 = 加一个 JSON + 一条关系；搜索结果能按类型、参数、许可、基准成绩过滤。
