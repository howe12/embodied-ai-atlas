# 具身智能全景台 · Embodied AI Atlas

把具身智能的产业、技术路线、论文、数据、评测与概念，组织成一张**可检索、可对照、可吸收**的知识网。

当前正在从深色 HUD 旧版迁移到 **Rover Folio 像素 + 纸张**风格：像素负责入口与导航，纸张负责长文与表格。

- 线上：https://howe12.github.io/embodied-ai-atlas/
- 版本：`v2027.01-pixel`（全站已迁移）
- 迁移计划：[docs/MIGRATION.md](docs/MIGRATION.md)
- 产品需求：[docs/PRD.md](docs/PRD.md)

---

## 1. 当前状态

### 已迁移（像素/纸张）

| 页面 | 说明 |
|---|---|
| `index.html` | 6 个场所像素桌面：基础与上游 / 具身技术 / 数据与评测 / 工程与落地 / 产业与生态 / 学习；MicroDuck 跳跃引导；点开场所为卡片堆叠面板 |
| `embodied.html` | 具身技术领域页：点阵双手 hero + 6 个入口 |
| `concepts.html` | 概念库：32 个概念、6 层筛选、概念详情/对照/吸收卡 |
| `interpretations.html` | 解读与吸收：83 条四问、渠道/有吸收筛选、吸收卡内联 |
| `companies.html` | 企业图谱：59 家、区域/形态筛选、详情抽屉 |
| `benchmarks.html` | 基准：21 个、分组筛选、口径详情 |
| `leaderboard.html` | 成绩榜：27 条、基准筛选、来源链接 |
| `feed.html` | 动态：248 条，默认「具身相关」55 条，可切全部 |
| `archive.html` | 归档：372 条、按日期 + 渠道筛选 |
| `data.html` | 数据与评测：9 种采法、选择顺序、数据集/基准入口 |
| `learn.html` | 学习：4 步路径 + 22 条课程与开源资源 |
| `capability.html` | 本体·任务·验收：9 形态、10 任务、L0–L4、四层验收 |
| `models.html` | 技术底座：端/边/云、11 个模型家族、12 个开源权重、9 步训练 |
| `playbook.html` | 落地路线：9 个场景动作、8 类工程问题、12 周计划 |
| `routes.html` | 路线总览：8 个问题、四层模型、41 条路线 |
| `vla.html` | VLA：55 篇论文、5 条细读路线、筛选/搜索 |
| `wam.html` | WAM：33 篇论文、6 条细读路线、筛选/搜索 |
| `route-action.html` | 动作表示：5 条路线、差异矩阵、选型、失败模式 |
| `route-architecture.html` | 模型组织：单体/双系统/分层/MoE/记忆 |
| `route-training.html` | 怎么训练：6 条路线与真实配方 |
| `route-realtime.html` | 怎么做到实时：延迟预算与 6 条加速路线 |
| `catalog.html` | 全站目录：25 个页面、6 个分组、搜索 |
| `about.html` | 更新与维护：数据源状态、变更记录、来源与免责声明 |
| `graph.html` | 关系图：63 节点 / 106 边，纸面力导向图 |
| `space.html` | 3D 空间：25 页面 + 32 概念，纸白/钴蓝配色 |

旧版保留为 `*-classic.html`（首页、概念、解读、企业、基准、成绩、动态、归档），便于回退。

### 已迁移（全站）

`library/` 下的 121 个镜像正文页也已套上同一套纸面阅读模板：保留原 URL、正文链接与锚点。

---

## 2. 本地预览

```bash
# 站点（当前分支）
python3 -m http.server 8137
# http://127.0.0.1:8137/

# 关键页面
# /                 像素桌面
# /embodied.html    点阵双手 + 具身技术入口
# /concepts.html    概念库
# /interpretations.html  解读与吸收
```

零依赖、无构建；`file://` 也能打开核心页面。

自检：

```bash
BASE_URL=http://127.0.0.1:8137 python3 scripts/test-pixel.py
python3 scripts/test-library.py
```

覆盖数量、JS 错误、390/1440 溢出、移动菜单、44px 触控、表格卡片化、键盘 `/`、空态、详情抽屉、归档日期切换、链接完整性。`test-library.py` 额外检查 121 页模板、H1、正文与 2802 条相对链接。

---

## 3. 目录结构

```
index.html              像素桌面首页
embodied.html           具身技术（点阵 hero）
concepts.html           概念库
interpretations.html    解读与吸收

assets/pixel/           像素设计系统
  pixel.css             纸面/像素 token、组件、页面模板
  home.js               桌面场景、MicroDuck、卡片堆叠面板
  hubs.js               6 场所 + 8 上游 hub 数据
  concepts-page.js      概念库渲染
  interpretations-page.js 解读库渲染
  dotmatrix.js          点阵 hero 组件（图片亮度 → LED 点阵）
  folders.png           8 个上游 hub 文件夹 sheet（4×4）
  places.png            6 个场所文件夹 sheet（3×4）
  microduck.png         MicroDuck 5 帧跳跃
  hands.webp            点阵 hero 亮度源
  *.woff2               Press Start 2P / DotGothic16

assets/data.js          企业/模型/基准/课程等主数据
assets/papers.js        VLA/WAM 论文
assets/routes.js        路线
assets/observations.js  83 条四问解读
assets/absorption.js    5 张吸收卡
assets/concepts.js      32 个概念
assets/feed.js          多源动态
assets/archive.js       归档

scripts/                抓取、正文、解读、吸收、构建、日更
docs/                   PRD、迁移计划、预览图
library/                121 个站内论文/专题镜像页
```

---

## 3.5 Deep Note 试点

`deep-read.html` 是深读笔记的第一版样例：π0 / π0.5 / GR00T N1 的方法模块、claim 证据表、同族差异与审查状态。

- 数据源：`knowledge/papers/vla/*.json`
- 规则：`knowledge/README.md`
- 生成：`npm run notes:build`
- 目标：页面结论必须能回落到 claim 的 `quote / source / setting / baseline`
- 概念页样例：`concept.html?id=flow-matching`，数据源 `knowledge/concepts/flow-matching.json`
- 生成：`npm run concepts:build`

## 3.6 今天 6 分钟

`today.html`：一个概念 + 一条证据 + 一个问题，6 分钟计时，先写三句话再对照。进度与复述只存 localStorage，不上传。

概念页 `concept.html?id=flow-matching` 底部有 3 分钟自测。

## 4. 内容流水线

```
抓取 → 正文 → 归档 → 四问 → 锚定 → 吸收 → 合并 → 构建 → 发布
```

- 每日 08:00 抓取，08:40 生成四问，09:20 生成吸收卡；
- 多源：arXiv / HF / Dev.to / GitHub / 公众号 / 小红书 / 知乎；
- 全文只存本地 `data/contents/`，公开站只放摘要与解读；
- 概念库与解读库是知识闭环的落点：每条吸收卡必须挂 1–3 个概念。

关键脚本：

| 脚本 | 作用 |
|---|---|
| `scripts/fetch-feeds.mjs` | 多源抓取 |
| `scripts/fetch-content.py` | 正文抽取 |
| `scripts/observe-queue/merge.mjs` | 四问解读 |
| `scripts/absorb-queue/merge.mjs` | 吸收卡 |
| `scripts/archive.mjs` | 归档 |
| `scripts/daily-update.sh` | 日更总入口 |

---

## 5. 设计系统（像素版）

| Token | 值 |
|---|---|
| 纸面 | `#E9F1FB` / `#F4F2ED` |
| 墨 | `#16224A` |
| 钴蓝 | `#2F6FD0` |
| 橙 / 琥珀 | `#E8823C` / `#E9A93B` |
| 边框 | 2px 墨线 |
| 阴影 | `5px 5px 0` 硬阴影 |
| 像素字 | Press Start 2P + DotGothic16 |
| 正文 | Georgia / Noto Serif SC |

原则：**像素只做外壳，正文用衬线排版**；不用渐变、玻璃拟态、模糊阴影、透明度淡入。

---

## 6. 文档

- [PRD v1.2](docs/PRD.md)：定位、IA、功能、技术、设计规范、验收
- [迁移计划](docs/MIGRATION.md)：全站迁移批次、模板与验收记录
- [设计任务书](docs/design-brief.md)：给设计 Agent 的一页 brief

---

## 7. 部署

GitHub Pages，`main` 分支根目录，legacy build。推送后约 30–40s 生效。

```bash
git push origin main
```

> 迁移期站点是混合状态：已迁移页面为像素/纸张，其余仍是旧版；`*-classic.html` 作为回退。
