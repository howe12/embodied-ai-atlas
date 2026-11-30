# 像素化迁移计划（v1.0）

> 进度：P0–P5 全部完成。25 个栏目页 + 121 个 library 页已迁移并通过全站验收。
>
> 目标：把 main 上剩余的 20 个栏目页 + 121 个 library 镜像页，从旧深色 HUD 迁移到 Rover 像素 + 纸张体系，**URL 不变、内容不减、可分批次上线**。

---

## 1. 现状

### 已完成（4 页）

| 页面 | 模板 | 说明 |
|---|---|---|
| `index.html` | T1 桌面 | 6 场所 + 8 上游 hub + MicroDuck + 卡片堆叠 |
| `embodied.html` | T2 领域 | 点阵双手 hero + 6 入口 |
| `concepts.html` | T3 账本/长文 | 32 概念、筛选、详情、吸收卡 |
| `interpretations.html` | T3 账本 | 83 条四问 + 吸收卡 |

旧版保留：`index-classic.html`、`concepts-classic.html`、`interpretations-classic.html`。

### 待迁移（20 页 + library）

| 页面 | 当前量 | 建议模板 | 数据源 | 复杂度 | 批次 |
|---|---|---|---|---|---|
| `companies` | 59 家 | T3 账本 | `EA_DATA.companies` | 中 | P1 |
| `benchmarks` | 21 个 | T3 账本 | `EA_DATA.benchmarks` | 中 | P1 |
| `leaderboard` | 27 条 | T3 账本 | `EA_DATA.scores` | 中 | P1 |
| `feed` | 248 条 | T3 账本/时间线 | `EA_FEED` | 中 | P1 |
| `archive` | 372 条 | T3 账本 | `EA_ARCHIVE` | 中 | P1 |
| `data` | 9 方法 | T2 领域 | `EA_DATA.dataMethods` | 中 | P2 |
| `learn` | 22 课程 | T2/T3 | `EA_DATA.courses` | 中 | P2 |
| `capability` | 9 形态/10 任务/4 验收 | T4 长文 | `EA_DATA.forms/taskCategories` | 中 | P2 |
| `models` | 4 层/12 开源 | T4 长文 | `EA_DATA.models/openModels` | 中 | P2 |
| `playbook` | 8 类问题 | T4 长文 | `EA_DATA.roadmap` | 中 | P2 |
| `routes` | 8 问题/41 路线 | T4 长文 | `EA_ROUTES` | 高 | P3 |
| `route-action` | 5 路线 | T4 长文 | `EA_ROUTES` | 高 | P3 |
| `route-architecture` | 5 路线 | T4 长文 | `EA_ROUTES` | 高 | P3 |
| `route-training` | 6 路线 | T4 长文 | `EA_ROUTES` | 高 | P3 |
| `route-realtime` | 6 路线 | T4 长文 | `EA_ROUTES` | 高 | P3 |
| `vla` | 55 论文 | T4 长文 | `EA_PAPERS.vla` | 高 | P3 |
| `wam` | 33 论文 | T4 长文 | `EA_PAPERS.wam` | 高 | P3 |
| `catalog` | 24 入口 | T5 工具 | `PAGES` | 低 | P4 |
| `about` | 来源/更新 | T5 工具 | `EA_DATA.meta/sources` | 低 | P4 |
| `space` | 59 节点/83 边 | T6 3D | `EA_*` | 高 | P4 |
| `graph` | 实体关系 | T6 3D/Canvas | `EA_DATA` | 高 | P4 |
| `library/*` | 121 页 | T4 阅读 | 静态 HTML | 量高/单页低 | P5 |

---

## 2. 模板定义

### T1 桌面（已完成）
- 用途：首页。
- 组成：像素桌面、6 场所文件夹、8 hub 场景、MicroDuck、纸张面板/卡片堆叠。
- 入口：点击文件夹 → 卡片堆叠 → 叶子页；「进入该领域」→ 领域总览。

### T2 领域（已有一个样板 `embodied.html`）
- 用途：6 个场所的 L1 页。
- 组成：点阵 hero（内容相关图 + 标题/CTA）+ 纸面索引（6–8 张入口卡）。
- 点阵图按领域换：具身=双手；上游=芯片/大脑；数据=数据表；工程=机械臂；产业=城市；学习=书。
- 验收：hero 不遮挡文字；移动端降级静态图。

### T3 账本
- 用途：列表/筛选/表格/时间线页面。
- 组成：标题 + 统计 + 像素筛选 chips + 纸张表格/卡片 + 分页/日期控制。
- 组件：`pixel-shell` 顶栏、`chip-filter`、`paper-table`、`pager`、`empty`。
- 验收：筛选计数、URL 参数、移动端卡片化、键盘可达。

### T4 长文
- 用途：路线、论文、capability/models/playbook、library。
- 组成：左侧目录（当前小节）、右侧衬线正文、像素边注/编号、表格/对照矩阵、脚注。
- 组件：`paper-article`、`toc-rail`、`compare-table`、`callout`、`anchor-link`。
- 验收：正文 14–16px、行宽 68–76ch、锚点/返回顶部、打印样式。

### T5 工具
- 用途：catalog、about、搜索。
- 组成：纸面目录/信件；搜索浮层（页面/概念/解读/论文/企业/基准）。
- 验收：`⌘K`/`/`、Esc、键盘上下、空结果兜底。

### T6 3D
- 用途：space、graph。
- 组成：Three.js/Canvas，纸白背景 + 钴蓝线框 + 橙色选中 + 像素标签。
- 验收：2D 等价路径、WebGL 回退、移动端 30fps 或降级。

---

## 3. 共享基础（P1 必须先做）

在批量迁移前，抽出 5 个共享件，避免每页复制：

1. `assets/pixel/shell.js`：顶栏、页脚、主题、键盘、移动菜单；
2. `assets/pixel/ledger.js`：筛选 chips、搜索、表格/卡片、分页、空态；
3. `assets/pixel/longform.js`：TOC、锚点、对照表、阅读进度；
4. `assets/pixel/search.js` + `assets/search-index.json`：统一搜索；
5. `assets/pixel/paper.css`：在 `pixel.css` 上拆出模板层，页面只引需要的部分。

原则：**旧 `shell.js`/`app.js`/`styles.css` 不动**，新页面独立；全部迁完后统一移除旧壳。

---

## 4. 分批计划

### P0（已完成）
首页、概念库、解读库、具身技术；旧版 fallback。

### P1：账本 + 共享壳（已完成）
- 页面：`companies`、`benchmarks`、`leaderboard`、`feed`、`archive`。
- 先做 `shell.js` + `ledger.js` + `search.js`。
- 产出：5 个像素页 + 搜索浮层 + 移动端。
- 验收：59/21/27/248/372 条数据不丢；筛选/日期/分页可用。

### P2：领域页（已完成）
- 页面：`data`、`learn`、`capability`、`models`、`playbook`。
- 每页一个领域 hero（点阵图可复用组件，换图/文案）+ 纸面索引。
- 验收：与 embodied 一致的 hero/索引节奏；移动端静态图。

### P3：长文与路线（已完成）
- 页面：`routes`、`route-action`、`route-architecture`、`route-training`、`route-realtime`、`vla`、`wam`。
- 先做 `longform.js` + 对照矩阵；路线页共用一套模板。
- 验收：锚点、TOC、表格横向滚动、论文筛选/排序、旧 URL 兼容。

### P4：工具与 3D（已完成）
- 页面：`catalog`、`about`、`space`、`graph`。
- 3D 改为纸白/钴蓝配色，保留 Three.js；graph 可先 Canvas/SVG。
- 验收：2D 回退、移动端降级、键盘可达。

### P5：library 121 页（已完成）
- 先统一套 `paper-article` CSS（批量替换壳），再逐页校对。
- 保留原始 URL；生成目录/上下页；图片与公式样式统一。
- 验收：121 页 0 404；标题/正文/引用完整；390/1440 无溢出；2802 条相对链接 0 缺失；站内锚点 0 失效。

---

## 5. 单页迁移流程（每页都走）

1. **盘点**：数据量、筛选、URL/锚点、外链、旧交互；
2. **选模板**：T2/T3/T4/T5/T6；
3. **接数据**：复用 `assets/*.js`，不改数据结构；
4. **保 URL**：保留 `.html`、`#anchor`、`?query`；
5. **做移动端**：390px 无横向滚动；
6. **留 fallback**：`<page>-classic.html`；
7. **测试**：数量、筛选、链接、键盘、对比截图；
8. **提交**：一页一 commit，消息 `feat(pixel): migrate <page>`。

---

## 6. 验收门槛（每批）

- 内容数量与旧页一致（脚本对比）；
- 站内链接 0 404（构建期检查）；
- 390 / 768 / 1440 三档截图；
- 键盘可完成主流程；对比度 ≥4.5:1；
- LCP <2.0s；初始 JS（不含 3D）<120KB；
- 旧页仍可访问（classic）；
- README/迁移表更新。

---

## 7. 风险与对策

| 风险 | 影响 | 对策 |
|---|---|---|
| 旧 `app.js` 渲染逻辑与数据耦合 | 重写成本高 | 先复用数据，重写渲染；不一次性删旧壳 |
| 121 个 library 页 | 工作量大 | 最后批量套模板 + 抽查 |
| 双风格长期并存 | 体验割裂 | 每批合并 main，README 标注迁移状态 |
| 搜索缺失 | 新页不可检索 | P1 先做统一搜索索引 |
| 3D 性能/可读性 | 移动端差 | 纸白配色、降级、2D 路径 |
| URL/锚点破坏 | 外链失效 | 保留原文件名与锚点；构建期检查 |

---

## 8. 完成定义（DoD）

- 20 个栏目页 + 121 个 library 页全部像素/纸张化；
- 旧 `styles.css`/`shell.js`/`app.js` 不再被引用；
- 统一搜索覆盖 6 类实体；
- 3D 页面配色统一且有 2D 回退；
- README/PRD/迁移表同步；
- `main` 全量验收通过，删除 `*-classic.html`。
