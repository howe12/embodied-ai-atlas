# 具身智能全景台 · Embodied AI Atlas

一张可维护的具身智能研究地图，按 **5 个领域** 组织：生态、VLA、WAM、数据与评测、学习；16 个栏目页 + 121 个站内镜像正文页。

静态站点，零依赖、无框架、无需构建即可浏览；数据结构独立，改 `assets/data.js` 就能更新全站。

---

## 1. 信息架构

```
总览
路线            按研究问题组织：8 个问题 → 路线 → 工作
  ├─ 路线总览        四层模型 + 问题矩阵
  ├─ 动作表示        5 条路线 / 差异矩阵 / 选型 / 失败模式
  ├─ 模型组织        单体 / 双系统 / 分层 / MoE / 记忆
  ├─ 怎么训练        行为克隆 / 协同 / 仿真 / RL / 蒸馏 / 世界模型
  └─ 怎么做到实时    动作块 / 并行解码 / 量化 / 异步 / 蒸馏 / 双系统
生态            产业 + 技术底座 + 落地
  ├─ 企业图谱        59 家，按区域 / 形态筛选，整卡直达官网
  ├─ 本体 · 任务 · 验收
  ├─ 技术底座        模型与算力 + 九步训练流水线
  └─ 落地路线        场景清单 / 优化 / 8 类问题 / 90 天
VLA             55 篇论文索引 + 五条路线 + 模型版图
WAM             33 篇论文索引 + 六条路线 + 模型版图
数据与评测        9 种采集方式 / 数据集图鉴 / 21 个基准
  └─ 评测与榜单
学习             22 条课程与开源资源
更新与维护        数据源、变更记录、来源
```

| 页面 | 归属 | 内容 |
| --- | --- | --- |
| `index.html` | — | 总览：三个判断、KPI、五个领域入口、最近更新 |
| `companies.html` | 生态 | 企业图谱 |
| `capability.html` | 生态 | 本体 · 任务 · 验收 |
| `models.html` | 生态 | 技术底座：端/边/云、延迟预算、模型家族、开源权重、训练流水线 |
| `playbook.html` | 生态 | 落地路线 |
| `routes.html` | 路线 | 路线总览：四层模型、8 个问题 |
| `route-action.html` | 路线 | 动作表示：5 条路线、差异矩阵、选型、失败模式 |
| `route-architecture.html` | 路线 | 模型组织：单体 / 双系统 / 分层 / MoE / 记忆 |
| `route-training.html` | 路线 | 怎么训练：6 条路线、真实配方、差异矩阵 |
| `route-realtime.html` | 路线 | 怎么做到实时：95ms 预算、6 条加速路线 |
| `vla.html` | VLA | 路线、框架演进（5 代）、55 篇论文索引、模型版图 |
| `wam.html` | WAM | 框架演进（6 条路线）、33 篇论文索引、模型版图 |
| `data.html` | 数据与评测 | 九种采集方式、数据集入口、评测入口 |
| `benchmarks.html` | 数据与评测 | 21 个基准与读表规则 |
| `learn.html` | 学习 | 课程与开源资源 |
| `about.html` | — | 更新与维护 |
| `library/` | 镜像 | 88 篇论文 + 33 个专题的站内正文（121 页） |

原则：**栏目是视图，实体只有一份**。模型、基准、论文在多个页面出现时，都指向同一个入口。

---

## 2. 快速开始

```bash
open index.html                 # 直接打开
python3 -m http.server 8137     # 或本地服务（启用在线数据检查）
npm run pack                    # 打包整站 zip → dist/
```

---

## 3. 目录结构

```
embodied-ai-atlas/
├── index.html / companies.html / capability.html / models.html / playbook.html
├── routes.html / route-action.html / route-architecture.html / route-training.html / route-realtime.html
├── vla.html / wam.html / data.html / benchmarks.html / learn.html / about.html
├── assets/
│   ├── styles.css        # 设计系统
│   ├── shell.js          # 全站外壳：顶栏、侧边栏、搜索、翻页、页脚、更新检查
│   ├── app.js            # 各页内容渲染与交互
│   ├── data.js           # ★ 主数据源：企业 / 本体 / 模型 / 基准 / 课程 / 路线
│   ├── papers.js         # 论文索引：VLA 55 + WAM 33（标题、分组、站内链接）
│   ├── routes.js         # 研究路线：8 个问题、39 条路线
│   └── data.json         # 由 data.js 生成，供在线版本检查
├── library/              # 镜像正文：vla/ wam/ topic/ + assets/img/
├── scripts/
│   ├── build-data-json.mjs
│   └── pack-site.mjs
├── docs/                 # 预览图与架构文档
└── README.md
```

每个页面底部加载三个脚本：

```html
<script src="assets/data.js"></script>
<script src="assets/papers.js"></script>
<script src="assets/app.js"></script>
```

`shell.js` 在页面顶部提前注入顶栏与骨架屏。

---

## 4. 如何更新

### 4.1 数据

1. 编辑 `assets/data.js`，更新 `meta.version` / `updatedAt` / `nextReview`，并在 `changelog` 顶部追加一条；
2. `npm run build` 生成 `data.json`；
3. 刷新页面；HTTP 环境下会提示新版本。

### 4.2 论文正文（镜像）

`library/` 是「具身星图」2026-08-19 快照的站内镜像：88 篇论文 + 33 个专题（基准、数据集、规格表、成绩榜、机器人本体、venue、术语表等）。每页保留原文链接与快照日期，版权归原作者。

`assets/papers.js` 只存索引：标题、分组、`library/` 链接、原文 URL。正文更新需要重跑镜像脚本（抓取 → 清洗 → 重写链接/图片 → 套本站外壳）。

图片策略：优先下载到 `library/assets/img/`（单张上限 1.2MB）；未下载的保留源站绝对地址。

### 4.3 页面

新增一个页面：在 `assets/shell.js` 的 `PAGES` 里加一项（`id / file / area / title / sections`），按现有页面复制 HTML 即可；顶栏、侧边栏、搜索、翻页会自动带上。

---

## 5. 数据结构

| 字段 | 说明 |
| --- | --- |
| `meta` | 版本、更新时间、复核周期、免责声明 |
| `kpis` | 首页四个指标 |
| `companies[]` | 企业：`name / en / url / region / city / forms[] / tasks[] / model / data / note / stage / conf` |
| `forms[]` | 本体形态，`match[]` 用于按形态筛选企业 |
| `taskLadder[]` / `taskCategories[]` | 任务阶梯与分类 |
| `acceptance` | 四层验收 + 场景阈值 |
| `models` | 三档部署、九维对照、延迟预算、家族（含 `track: vla/wam/both` 与 `url`） |
| `openModels[]` | 可下载权重：参数、许可、端侧可行性、链接 |
| `training` | 九步流水线与经验 |
| `dataMethods[]` | 九种采集方式 |
| `benchmarks[]` | 21 个基准（含 `url`）与读表铁律 |
| `courses[]` | 课程与开源资源 |
| `roadmap` | 场景 / 训练 / 模型 / 问题 / 90 天 |
| `changelog[]` / `sources[]` | 变更与来源 |

论文索引在 `assets/papers.js`：`{ track, group, slug, title, url }`。

---

## 6. 设计

- 骨架屏、极光渐变、玻璃拟态、粘性侧边栏、顶栏、微交互，实现位置见 `styles.css` 与 `shell.js`。
- 深色为默认主题，选择记忆在 `localStorage`。
- 快捷键：`⌘K` / `/` 搜索，`T` 换肤，`Esc` 关闭。
- 搜索跨页：企业名、基准、论文标题都能直接跳转。

---

## 7. 已知取舍

- 镜像正文是 2026-08-19 快照，源站更新后需要重跑同步；不保证与源站实时一致。
- 数据集图鉴（20 个）与论文详情页是下一步；当前是入口与占位。
- 榜单不合并：不同基准口径不可比，只做分类呈现。
- `data.json` 是生成物，改 `data.js`，不要直接改 JSON。

---

## 8. 来源

- 具身星图（VLA / WAM 论文索引、评测与生态）
- 2026 中国具身大模型 TOP30（eNet）
- Datawhale `dive-into-embodied-ai`、Seeed SO-ARM 课程
- 厂商官网与公开报道

引用请保留原始口径与日期；本站不构成投资或采购建议。
