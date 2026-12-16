# 07 学习体验审计：从学习首页走 VLA 基础路径

- 审计对象：`/develop/IDEA/Research/atlas-p0`，基线 `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`；任务书规定审计日期为 **2026-12-16（Asia/Shanghai）**。实际只读浏览延续到 2026-12-17 凌晨。
- 边界：只读浏览与静态检查；未修改生产页面/配置；未抓取、写库、合并、构建、打包、发布或提交。
- 方法：在仓库根目录起只读 `python3 -m http.server 8141 --bind 127.0.0.1`，用 headless Chromium（Google Chrome + Playwright）访问 `learn.html`、`concepts.html`、`concept.html?id=action-chunk`、`concept.html?id=flow-matching`、`concept.html?id=diffusion-policy`、`route-action.html`、`route-training.html`、`deep-read.html`、`embodied.html`、`data.html` 等页面；同时做静态链接与文本检索。页面为基线静态副本，不是线上部署；本次访问未捕获到 JS `pageerror`。
- 阅读约定：与 06 相同，「已验证」= 对照了本次可读的仓库页面/文本；「推断」= 原文未直述、由页面结构推出；「未核实」= 本次没有取得可读证据。浏览器/路径结论除非特别说明，均为已验证。

## 0. 结论

1. **学习首页没有实现任务书列出的七步序列。** `learn.html` 只有四个元路径（建地图 / 看差异 / 进领域 / 补数据与评测），`path-step` 目标是 `concepts.html`、`interpretations.html`、`embodied.html`、`data.html`（`learn.html:15-21`）。没有「机器人动作」「示范轨迹」「行为克隆」「动作块」「扩散策略」「流匹配」「OpenVLA 与 π0 对比」这条顺序，也没有把页面之间的前置和下一步连起来。见 ATLAS-017。（已验证。）
2. **严格从 learn 出发，第一处断点在第 1 步「机器人动作」。** 首页没有该主题入口；最接近的入口是 STEP 03 → `embodied.html:42` 的「动作与控制」→ `route-action.html`。读者必须先知道「进领域」里藏着「动作与控制」，而首页没有暗示。若把 route-action 当作第 1 步的绕行，**第一个实质内容断点在第 2 步「示范轨迹」**：站内 HTML/JS 中「示范轨迹」0 命中，没有概念卡、没有独立解释、没有自测。（已验证：浏览器路径与 grep。）
3. **第 2–3 步（示范轨迹、行为克隆）没有站内课程。** 唯一较像的「行为克隆」解释藏在 `route-training.html:36-37` 的「六条路线」里；`library/vla/glossary.html:13` 有一句术语定义；`library/vla/embodied-data.html` 有数据来源材料，但它不是「示范轨迹」教程，而且 `data.html:39-47` 没有链到它。两步都没有「前置 / 自测 / 下一步」。（已验证：文本与链接。）
4. **第 4 步「动作块」可达且有自测，但内容正在错误地概括 ACT，链接也断了。** 详细证据见 06 §5；`concept.html?id=action-chunk` 有完整的零基础层与 3 分钟自测，但无 ACT 证据，`assets/concepts.js:26` 的 ACT 链接 404。这是本路径中最需要先修的一步。（已验证。）
5. **第 5 步「扩散策略」有内容但没有完整概念页/自测。** `concept.html?id=diffusion-policy` 显示「还没有完整页」；`library/vla/diffusion-policy.html` 有正确的 Tₒ/Tₚ/Tₐ 说明，但它是图书馆长文，不是带自测的课程页。（已验证。）
6. **第 6 步「流匹配」是这条路径里最完整的站内步骤；但它没有通往下一次对比的入口。** `concept.html?id=flow-matching` 有零基础层、证据与 3 分钟自测；页面只链回 `today.html`，没有「下一步」。见 ATLAS-019。（已验证。）
7. **第 7 步「OpenVLA 与 π0 对比」不是成对条件比较。** 有 `route-action.html` 的五路线矩阵、`library/vla/models-spec.html` 的 27 项规格表、`deep-read.html` 的 π0 claim；后者是 `confidence=low` 的作者自报，设置是「作者自建的真机灵巧操作评测」（`assets/pixel/notes-data.js:40-44`）。没有一页把 OpenVLA 与 π0 放在同一基准/同一设置下比较，也没有自测。见 ATLAS-020。（已验证；「是否足够比较」的判断为推断。）
8. **学习资源没有接到路径上。** `learn.html` 的 22 条资源中有与路径直接相关的 ACT/ALOHA、Diffusion Policy、openpi、OpenVLA（`assets/data.js:932-936`），但路径步骤没有指向它们；4 条资源 URL 为空（`assets/data.js:927,937-939`），`page-learn.js:15` 会渲染成空 `href` 的课程卡。见 ATLAS-021。（已验证。）

## 1. 本次实际运行的路径

### 1.1 浏览器实测（2026-12-16 深夜至 2026-12-17 凌晨，Asia/Shanghai）

- `learn.html`：标题「学习 · 具身智能全景台」；统计「04 步路径 / 22 条资源 / 10 种类型」；4 个 `.path-step` 目标分别是 `concepts.html`、`interpretations.html`、`embodied.html`、`data.html`；页面无 `self-test`/`自测`、无「下一步」。
- `concepts.html`：32 张 `.p-card`；可搜索「动作块」，返回动作块/动作专家；页面本身可见文本没有「机器人动作」「示范轨迹」「行为克隆」「OpenVLA」「模仿学习」。
- `concept.html?id=action-chunk`：完整概念页可读，包含零基础层、实践层、3 分钟自测；无「预测长度」「执行长度」「重新观测」「Tₐ」。
- `concept.html?id=flow-matching`：完整概念页可读，含 3 分钟自测。
- `concept.html?id=diffusion-policy`：页面显示「还没有完整页」。
- `deep-read.html`：可读到 π0/π0.5/GR00T N1 的 Deep Note；π0 对 OpenVLA 的对比 claim 见 `assets/pixel/notes-data.js:40-44`。
- `library/vla/act.html`：HTTP **404**。
- `route-action.html`、`route-training.html`：页面可读；页面文本中没有 `自测`、`前置`、`下一步`。

### 1.2 静态检查补充

- `learn.html:4` 的 meta 描述仍写「22 条课程与开源资源」；`learn.html:12` 统计是 04/22/10；这些与 `/assets/data.js` 当前 22 条资源一致（资源数量本身已验证；四问数量在 `learn.html:18` 仍写 83，与 ATLAS-009 同源）。
- `learn.html:17-20` 的 4 个 path-step 是唯一的学习路径入口；没有 `route-action`、`route-training`、`library/vla/*`、`getting-started`、`roadmap` 链接（`grep` 与浏览器 DOM 均确认）。
- `embodied.html:42` 有「03 / ACTION 动作与控制」链接到 `route-action.html`；`embodied.html:45` 有 `routes.html`。因此「机器人动作」只能从「进领域」里绕入。
- `data.html:39-47` 链接到 `datasets-catalog.html`、`benchmarks.html`、`robots.html`、`glossary.html`，**没有**链接到 `library/vla/embodied-data.html`；后者虽在 `library/vla/glossary.html:13` 的「配套阅读」里有链接，但从 `learn.html` 出发要多跳两次，且仍不是「示范轨迹」教程。
- `library/vla/getting-started.html` 被 `library/vla/roadmap.html:13` 称为「线性的 7 步文字路径」，但实际页面只有 18 行 HTML，渲染正文约 592 字符，只有「一、一分钟搞懂三个词」一个 H2，内容在第一个「具身智能」卡片后即结束；页面页头自报 2013 字（`library/vla/getting-started.html:9,13`）。该页未从当前根页面链接。
- `library/vla/roadmap.html` 未从当前根页面链接到（无根页入链）；其正文写「覆盖 28 个节点」，同页统计写「共 25 个节点」（`library/vla/roadmap.html:13`）。这不在七步路径的范围，但影响前置材料的可信度。
- `library/vla/models-spec.html` 不在当前根页面中；仅 `models-classic.html:72` 有「规格大表（镜像）」链接。也就是说，最像「OpenVLA vs π0」的规格对照页不是当前学习入口的组成。

## 2. 逐步走查

> 以下每一步的核心六项按「入口 / 前置 / 站内解释 / 原始证据 / 自测 / 下一步」记录；判定列为「可继续 / 部分 / 断点」。引用行号均来自基线文件。

### 2.1 机器人动作

- **实际入口：** 不是 `learn.html` 的直接目标。实际路径为 `learn.html` → STEP 03 `embodied.html`（`learn.html:19`）→ `embodied.html:42`「03 / ACTION 动作与控制」→ `route-action.html`。`route-action.html:9` 的标题是「动作怎么表示」，不是「机器人动作」入门。
- **前置：** 页面默认读者能理解控制周期、离散/连续、多峰等概念；没有「先修」声明或入口。
- **站内解释：** `route-action.html:22-31` 给精度/多峰/频率/数据四个约束；`:33-70` 列离散 token、连续回归、扩散、流匹配、潜动作五条路线；`:77-94` 是八维矩阵；`:96-120` 是选型与失败模式。它讲「怎么表示/生成动作」，没有讲关节空间 vs 末端空间、动作维度、单位、频率的来源；这部分最多在 `library/vla/motion-control.html`（未进入此路径）。
- **原始证据：** 五条路线链接到 RT-2、OpenVLA、Diffusion Policy、π0、GO-1 等细读页；但本条路径没有直接呈现一手论文对照。ACT 只在 `route-action.html:45` 的文字里出现，没有链接。
- **自测：** 无（页面无 `自测`/`练习`，浏览器文本确认）。
- **下一步：** 没有显式的「下一节」；只有各代表工作的链接。
- **判定：** 部分可继续（能读，但入口隐藏、缺少基础前置、无自测/下一步）。**算作从 learn 出发的第一处断点**（因为首页没有这一站）；若接受绕行，则继续到 2.2。

### 2.2 示范轨迹

- **实际入口：** 无独立入口。`grep -RIn "示范轨迹" --include='*.html' --include='*.js' .` 在当前根页与 `library/` 中 **0 命中**（只出现在任务书/审计文档）。`library/vla/glossary.html:13` 有「行为克隆/模仿学习」但无「示范轨迹」词条；`library/vla/embodied-data.html` 讲数据来源、数据集、采集，但不是轨迹/回合/动作标签的教程。
- **前置：** 需要「机器人动作」的观测/动作空间概念；页面没有给出前置链接。
- **站内解释：** 没有一段从 `observation_t, action_t` 到 episode/trajectory 的入门解释。`data.html:39-47` 指向数据集图鉴和基准，不是示范轨迹教程；`route-training.html:36-37` 只从训练路线角度提到「行为克隆」。
- **原始证据：** 没有把 ALOHA/ACT 的示范采集、ACT 的演示数据或 OXE 的轨迹格式作为本步证据；外部资源 `assets/data.js:935`（Mobile ALOHA / ACT）只在 learn 的课程卡里，未映射到本步。
- **自测：** 无。
- **下一步：** 无（没有「示范轨迹之后学行为克隆」的链接）。
- **判定：** **断点**。这是接受 route-action 绕行后的第一个实质内容缺口。

### 2.3 行为克隆

- **实际入口：** `learn.html` 无直接入口。最近的是 `learn.html` → `embodied.html:45`（`routes.html`）→ `routes.html` 的「训练」（`assets/routes.js:28`）→ `route-training.html`；或者 `data.html:47` → `library/vla/glossary.html:13` 的术语定义。前者需要经 `assets/routes.js` 的动态路由链接；`route-training.html` 的 `行为克隆` 在 `:36-37`。
- **前置：** 示范数据（2.2）与监督学习基础；页面没有把 2.2 列为前置。
- **站内解释：** `route-training.html:36-37`「行为克隆：监督学习：看什么状态，就模仿什么动作」；`:107` 表里给「动作标签 / 真机示教 / RT-2 / OpenVLA / 分布偏移」；`:139` 失败模式说明「只学成功路径，遇到偏差不会恢复；数据越采越像，泛化越差」。这足够做一段概览，但没有把「为什么长程误差累积 → 为什么需要动作块」接到 2.4。
- **原始证据：** `route-training.html` 有指向 RT-2、OpenVLA、π0、rl-token 等的链接；没有 ACT 作为「行为克隆 + 动作块」的一手证据。`library/vla/glossary.html:13` 把 BC 指向 RT-1/几乎所有 VLA/π*0.6 RL；可作为术语补充。
- **自测：** 无。
- **下一步：** 无「行为克隆 → 动作块」的显式链接。
- **判定：** 部分可继续（有概览，缺前置、自测、下一步与向动作块的桥）。这也是 2.2「示范轨迹」断点之后的第二个断点。

### 2.4 动作块

- **实际入口：** `learn.html` → STEP 01 `concepts.html`（`learn.html:17`）→ 搜索「动作块」→ 打开概念弹窗；或直接 `concept.html?id=action-chunk`。浏览器实测搜索「动作块」确实返回「动作块/动作专家」，弹窗有「完整概念页 →」。
- **前置：** 概念页的对照只链到 `连续回归头` 与 `扩散策略`（`knowledge/concepts/action-chunk.json:14-15`）；没有「行为克隆」概念页可链（32 个概念中没有 BC/模仿学习）。读者缺 2.2/2.3 的前置，也没有入口补。
- **站内解释：** 有零基础场景、术语、时间线、任务卡与 4 道自测（`knowledge/concepts/action-chunk.json:36-85`；`assets/pixel/concepts-detail-data.js`）；但它把「整块执行」泛化成动作块定义（ATLAS-010、06 §5），且 `concept.html` 未呈现「预测长度 / 执行长度 / 重新观测」。
- **原始证据：** 3 条 evidence 为 π0 / π0.5 / GR00T N1 的 Deep Note claim（`knowledge/concepts/action-chunk.json:17-22`）；**没有 ACT**，与「动作块」的出处不相称。`assets/concepts.js:26` 把 ACT 的代表工作链到不存在的 `library/vla/act.html`（404）。
- **自测：** 有（4 道，见 `concept.html?id=action-chunk`），但「块内开环的最大风险 / 只能等块边界」把被 ACT 反例否定的说法固化成了标准答案。
- **下一步：** 无「下一节」；页面底部只有「今天 6 分钟」与「全站目录」。对照概念可以跳到扩散策略，但这不是路径。
- **判定：** 可达、有自测；**内容正确性与导航不合格**。这一站应作为 P2 的优先修正项。

### 2.5 扩散策略

- **实际入口：** `learn.html` → `concepts.html` 的「扩散策略」卡（或 `concept.html?id=diffusion-policy`，但后者显示「还没有完整页」）；详细内容在 `library/vla/diffusion-policy.html`。没有从 learn 直接到该 library 页的链接。
- **前置：** 动作块、多峰分布；动作块概念有对照链接到扩散策略（`knowledge/concepts/action-chunk.json:15`），但反向没有「先看动作块」的前置声明。
- **站内解释：** 概念卡有定义/根本问题/对照；`library/vla/diffusion-policy.html:13` 的 §2.2 明确写 Tₒ / Tₚ / Tₐ、Tₐ ≤ Tₚ、「执行 Tₐ 步后回到观测、重新预测」。这是路径里最清楚的执行 horizon 说明。
- **原始证据：** library 页给出 arXiv:2303.04137；概念卡弹窗的代表工作可到 `library/vla/diffusion-policy.html`。
- **自测：** 无。完整概念页不存在（浏览器确认）；library 长文也没有自测。
- **下一步：** 概念卡「对照」可到流匹配；但没有路径内的「下一节」。
- **判定：** 部分（有内容、无自测/下一步，且入口不一致）。

### 2.6 流匹配

- **实际入口：** `learn.html` → `concepts.html` 的「流匹配」→ 完整概念页 `concept.html?id=flow-matching`；这是 32 个概念中仅有 3 个完整页之一。
- **前置：** 对照里指向扩散策略（`knowledge/concepts/flow-matching.json` 的 `contrasts`）；有前置链接，但没有「先读扩散策略」的显式路径。
- **站内解释：** 完整概念页含零基础入口、术语、证据、开放问题、3 分钟自测（`concept.html?id=flow-matching`；`assets/pixel/page-concept.js:61-63`）。这比 2.4/2.5 完整。
- **原始证据：** π0 / π0.5 / GR00T N1 的 Deep Note evidence（`knowledge/concepts/flow-matching.json`）；与 2.4 共用同一组 note，但本步的 flow matching 主题更贴合。
- **自测：** 有（4 道四问：朴素/第一性/反事实/证伪）。
- **下一步：** 无。页面只给「→ 今天 6 分钟」；没有通往 OpenVLA / π0 对比或 2.7 的链接。
- **判定：** 可继续（本路径中最完整）；**导航在末尾断开**。

### 2.7 OpenVLA 与 π0 对比

- **实际入口：** 没有从 learn 的直接入口。候选：
  - `route-action.html`（五路线矩阵，`route-action.html:77-94`；代表工作含 OpenVLA 与 π0）——但要经 STEP03 绕入；
  - `library/vla/models-spec.html`（27 项 × 12 维规格表，含 OpenVLA、π0）——**不在当前根页面链接中**，只从 `models-classic.html:72` 可见；
  - `deep-read.html`（π0 的 Deep Note claim 把 OpenVLA 列为 baseline），从 `vla.html` 可到，但 learn 没有到 `vla.html` 的路径；
  - `library/vla/openvla.html` 与 `library/vla/pi0.html` 各自有单独页。
- **前置：** 需要离散 token / 流匹配 / 动作块；没有显式前置页。
- **站内解释：** `route-action.html` 矩阵对比的是「路线」不是两个模型；`models-spec.html` 对比的是规格表（参数量、action representation、频率、数据、开源状态），没有同基准成功率；`deep-read` 的 π0 claim 是「author self-reported beats OpenVLA(7B)/Octo(93M)」，并且 `confidence=low`，设置是「作者自建的真机灵巧操作评测」（`assets/pixel/notes-data.js:40-44`）。因此可以「读到对比」，但不能把它当成受控比较。
- **原始证据：** 两个模型的细读页和论文链接可找到；没有一页同时列出两者的相同任务、相同 setting、相同 baseline 的第三方评测。
- **自测：** 无。
- **下一步：** 无（路径到此结束）。
- **判定：** 部分/断点；需要补一个「同条件对比」块或明确标注为「规格对比，不是性能对比」。

## 3. 第一处断点与最小补课建议

### 3.1 第一处无法继续的位置

- **按 `learn.html` 的入口**，第一处断点是 **第 1 步「机器人动作」**：首页没有该站，也没有指向 `route-action.html` 的链接；`embodied.html:42` 是唯一可见的动作入口，但它要先点 STEP 03。
- **若把 route-action 作为第 1 步的绕行**，第一处站内内容断点是 **第 2 步「示范轨迹」**：当前 HTML/JS 中没有这个主题的课程段、原始证据、自测或下一步。
- 建议评审时把「入口缺失」和「内容缺失」分开登记：入口问题可以在 `learn.html` 加一个 7 步专题路径解决；内容问题需要补 2–3 个短节，不能只加链接。

### 3.2 最小补课（只补这条路径，不做整门十二章）

建议的顺序和最小内容如下；所有页面复用现有像素/纸张模板，新增内容用站内静态页或已有页面的新 section，不改旧 URL、不删旧入口。

1. **机器人动作（新增一个入口/短节）**
   - 必需：关节空间与末端空间动作、动作维度、单位（rad/m）、控制频率（Hz）、观测—动作时间对齐；一段实际例子（如 7-DoF 末端增量 + 夹爪）。
   - 证据：可以直接复用 `route-action.html` 的五路线矩阵；不要只把它当「动作表示」读。
   - 自测：给一个末端增量，问它对应哪个空间、需要多少维；把 50 步 @50Hz 换算成 1 秒。
   - 入口：`learn.html` 新增「专题路径」第 1 步链接。

2. **示范轨迹（新增短节）**
   - 必需：episode、时间步、`(o_t, a_t)`、轨迹长度、采样频率、演示条数、成功/失败与恢复行为；用 ALOHA/ACT 的「10 分钟 / 50 条演示」做例子（需在页面中给出 ACT 原文/链接）。
   - 复用：`library/vla/embodied-data.html` 的数据来源分层与 `library/vla/glossary.html` 的 BC 定义；`assets/data.js:935` 的 Mobile ALOHA/ACT 资源。
   - 自测：给一段文本「某人把杯子推到桌边」，问它的观测/动作/奖励/终止各是什么；问为什么「更多轨迹」不等于「更全覆盖」。
   - 下一步：链到行为克隆。

3. **行为克隆（新增短节）**
   - 必需：监督学习目标、最大化示教动作似然、分布偏移、误差累积（compounding error）、为什么长程任务会失败；不要只写「学一个映射」。
   - 复用：`route-training.html:36-37,107,139` 已有 BC 概览；`library/vla/glossary.html:13` 有定义。把 ACT 的「误差累积 → 动作块」动机作为下一步。
   - 自测：用一条 100 步轨迹问「如果第 20 步偏 2cm，行为克隆为什么可能在第 40 步失败？」；判断题：BC 能从失败中恢复吗？
   - 下一步：链到动作块。

4. **动作块（先修 ATLAS-010，再加自测）**
   - 按 06 §5.4 改写：预测长度 k、执行长度 Tₐ、重查频率；整块执行 / receding horizon / 每步重查+时序集成；补 ACT 原始证据；修复 `library/vla/act.html` 404。
   - 自测：ACT 每个控制步都重新看观测吗？Tₚ=50、Tₐ=10、50Hz 时重新规划间隔是多少？为什么「块内开环」不是动作块的定义？
   - 下一步：链到扩散策略。

5. **扩散策略与流匹配（复用已有内容）**
   - 扩散策略：把 `library/vla/diffusion-policy.html:13` 的 Tₒ/Tₚ/Tₐ 移到或链入概念页，并补 3 分钟自测；`concept.html?id=diffusion-policy` 目前是「还没有完整页」，建议至少补同结构的概念页，或在 library 页顶部加入课程式「自测」。
   - 流匹配：把 `concept.html?id=flow-matching` 作为完整页样板；补「下一步：OpenVLA vs π0」链接。
   - 自测：扩散策略与流匹配在「生成步数」和「执行 horizon」上分别处理什么（不要混为一题）。

6. **OpenVLA 与 π0 对比（新增一个对照块）**
   - 必需：同一任务/setting 下的结果对照；如果找不到，明确写「规格对比，不是性能对比」；列动作表示（离散 token / 流匹配）、action chunk、频率、数据、评测条件、是否作者自报。
   - 复用：`library/vla/models-spec.html`（规格）与 `deep-read.html` 的 π0 claim（标注 `confidence=low`、作者自建评测）。不要只放「π0 > OpenVLA」一句。
   - 自测：给两份不同 setting 的成功率，问能否比较；问 π0 的 50 步动作块与 OpenVLA 的离散 token 在频率/延迟上的区别。
   - 下一步：指向 `deep-read.html` 与 `models-spec.html`，并在页面结尾保留「回到路径」。

7. **导航（贯穿全部步骤）**
   - 每步页脚加「上一步 / 下一步」；在 `learn.html` 顶层增加「专题路径」列表（保留原四步元路径）。如担心替换 4 步路径的既有用户，采用「元路径（4 步）→ 专题路径（7 步）」两段式，不改原链接。
   - 把 22 条资源按步骤打标签（例如 ACT/ALOHA → 动作块；Diffusion Policy → 扩散策略；openpi → 流匹配；OpenVLA/OpenVLA-OFT → 对比），并补齐 4 条空 URL 或明确标「暂无链接」。
   - 不加新框架：沿用 `content-page`/像素/纸张模板与 `page-learn.js` 的筛选机制即可。

### 3.3 验收（最小）

- 本地浏览器从 `learn.html` 只靠页面内链接（不手输 URL）到达七步的每一步；路径顺序在页面上可见。
- 每一步都有「入口 / 前置 / 解释 / 原始证据 / 自测 / 下一步」；`route-action`、`route-training`、`diffusion-policy`、`flow-matching` 的现有链接不删除。
- 动作块页包含 `k / Tₐ / 重查频率` 三个量；ACT 链接返回 200；自测答案与 ACT 原文一致。
- 对比块明确标注作者自报与 setting；没有把不同 setting 的成功率当作可横比事实。
- 页面仍能在 `file://` 与本地静态服务器上打开，不引入构建依赖。

## 4. 问题清单（统一编号）

> 约定：★=高，▲=中，●=低。「阶段」按 `docs/ATLAS-ROADMAP.md` 暂定。以下均为审计发现，**不是已实施修复**。

### ATLAS-017 ★ 学习首页没有七步路径；第 1 步「机器人动作」无入口

- **证据（已验证）：** `learn.html:15-21` 只有 4 个 `path-step`（concepts / interpretations / embodied / data）；`learn.html:17-20` 的文案与浏览器抓取一致；`embodied.html:42` 才有 `route-action.html` 的入口。`concepts.html` 的 32 张卡中没有「机器人动作」；浏览器文本中没有该词。
- **影响：** 读者无法按任务书顺序开始；必须先猜到「进领域 → 动作与控制」才是动作主题。路径的「前置」不可见，后续每一步都缺上游。
- **建议：** 在 `learn.html` 增加「专题路径」或重新标注现有入口：第 1 步显式链 `route-action.html`（或新建短节）；保留原 4 步元路径；不要删除旧链接。第 2–7 步按 §3.2 串起来。
- **验收：** 浏览器从 learn 的首屏可点击到「机器人动作」；不需要搜索/手输 URL；旧四步链接仍存在。对应 P2/P6。

### ATLAS-018 ★/▲ 「示范轨迹」与「行为克隆」没有站内教学步骤

- **证据（已验证）：** 当前 HTML/JS 中「示范轨迹」0 命中；`assets/concepts.js` 的 32 个概念没有 `behavior-cloning`/`imitation-learning`（只在 `teleoperation` 解释里出现「模仿学习」，`assets/concepts.js:102`）；`route-training.html:36-37` 只有 BC 路线概览；`library/vla/glossary.html:13` 只有一句定义；`data.html:39-47` 没有链到 `library/vla/embodied-data.html`。`library/vla/getting-started.html` 的正文只有一节（见 ATLAS-022）。
- **影响：** 第 2–3 步无法在不跳外部课程的前提下完成「站内解释 + 原始证据 + 自测 + 下一步」；这也是从路线到动作块之间缺「为什么需要 chunk」的因果桥。
- **建议：** 按 §3.2 的 2、3 补两个短节；先复用 `route-training.html`、`glossary.html`、`embodied-data.html` 的现有内容，不新造整套课程；两节都要有 1 个自测与下一步。
- **验收：** learn 的专题路径里两步可点开；每步有原始证据链接与至少 1 道题；从「示范轨迹」可一键到「行为克隆」再到「动作块」。对应 P2/P6。

### ATLAS-019 ▲ 步骤链缺「自测 / 下一步」，且只有 3 个完整概念页

- **证据（已验证）：** `knowledge/concepts/` 只有 3 个 JSON（action-chunk、flow-matching、dual-system）；`assets/pixel/concepts-detail-data.js` 也只有 3 个完整页；浏览器中 `concept.html?id=diffusion-policy` 显示「还没有完整页」；`assets/pixel/page-concept.js:61-63` 的自测只出现在完整页；`route-action.html`、`route-training.html`、`library/vla/diffusion-policy.html` 没有自测；`concept.html?id=flow-matching` 的末尾只链「今天 6 分钟」，没有下一步。只有 2/7 路径步骤（动作块、流匹配）有站内自测。
- **影响：** 读者能「看完」但无法自验、也不知道下一站；这直接违背 P2 的「有题目、答案、实验与来源」与 P5 的「自测、复习」目标。
- **建议：** 先给 7 个步骤各加 1 个可折叠自测与 `上一步/下一步`；扩散策略先补完整概念页（或至少在 library 页顶部加同结构自测）；动作块页的自测按 ATLAS-010 修正。自测不必都用 `today.html` 的 6 分钟模板，但答案与来源要可追溯。
- **验收：** 七步每步至少 1 道题、1 个答案，答案含来源；从任一步能点「下一步」到达下一站；无「还没有完整页」出现在路径必经节点。对应 P2/P5。

### ATLAS-020 ▲ OpenVLA 与 π0 不是成对条件比较

- **证据（已验证）：** `assets/pixel/notes-data.js:40-44` 的 π0 claim：`metric`「作者自报任务成功率对比」、`setting`「作者自建的真机灵巧操作评测」、`baseline`「OpenVLA 7B、Octo 93M」、`confidence: low`；`route-action.html:77-94` 对比的是五条路线；`library/vla/models-spec.html` 是 27×12 规格表（没有同 setting 成功率），且当前根页面无链接（只从 `models-classic.html:72` 可见）；`vla.html` 的 paper 列表不构成对比；无自测。
- **影响：** 读者容易把「规格更强/作者自报更高」读成「同条件更优」；这正是任务书要求「对比条件」记录的内容。
- **建议：** 新增或复用一页「OpenVLA vs π0」对照块：分动作表示、action chunk、控制频率、预训练数据、benchmark、setting、是否自报、来源；没有同条件数据就明说。复用 `models-spec.html` 与 `deep-read` 时标注来源等级；加一道「哪些数字能横比」的自测。
- **验收：** 对照块不把不同 setting 的成功率混在一起；每个数字有 source/setting/baseline；`confidence` 或「自报」标记可见。对应 P2/P4。

### ATLAS-021 ▲ 4/22 学习资源没有 URL；资源没有映射到步骤

- **证据（已验证）：** `assets/data.js:927,937-939` 的 4 条课程 `url: ''`；`assets/pixel/page-learn.js:15` 用 `href="${x.url}"` 渲染，空 href 会回到当前页（浏览器默认行为；未逐条点击，属于推断）。与路径直接相关的资源在 `assets/data.js:932-936`（openpi、OpenVLA、Mobile ALOHA/ACT、Diffusion Policy），但路径步骤没有指向它们。
- **影响：** 学习页的「资源」与「路径」脱节；4 张卡片是空链接，给读者失败反馈。
- **建议：** 给 4 条补 URL 或改为明确标注「暂无公开链接」的非链接卡；在七步内加入相关的资源 chip/链接（ACT→动作块、Diffusion Policy→扩散策略、openpi→流匹配、OpenVLA/OpenVLA-OFT→对比）。不改已有 22 条资源和筛选结构。
- **验收：** 22 条中不再有空 `href`；每步至少挂 1 条相关资源；卡片计数仍为 22（或明确显示新增）。对应 P2/P6。

### ATLAS-022 ▲ 前置材料不接入路径，且 `getting-started` 镜像内容不完整

- **证据（已验证/推断混合）：** `library/vla/getting-started.html` 只有 18 行、渲染文本约 592 字符，只有「一、一分钟搞懂三个词」一节，页面自报 2013 字（`:9,13`），内容在第一个「具身智能」卡片后终止；`library/vla/roadmap.html:13` 却称它提供「线性的 7 步文字路径」。`library/vla/getting-started.html`、`roadmap.html`、`models-spec.html` 均不在当前根页面的入链中（`grep` 根页 HTML/JS 无命中的 models-spec/getting-started；仅 classic 页有 models-spec 链接）。`data.html:39-47` 不链 `embodied-data.html`。
- **影响：** 读者若从路线图的推荐进入前置材料，会看到不完整页；若从 learn 进入，则根本到不了这些页面。所谓「前置」在站内不成立。
- **建议：** 补全或明确标注 `getting-started.html` 为「镜像仅第一节」；`roadmap.html` 的 7 步说法要么补齐 7 步，要么改为「建议路径（见 getting-started 原文）」。把 `getting-started`/`roadmap`/`models-spec`/`embodied-data` 纳入 learn 的前置链接（或明确它们只是外部资料）；至少不要在站内宣称未实现的 7 步。
- **验收：** 前置页的标题、自称字数、实际内容一致；`roadmap` 的路径计数与页面实际步骤一致；learn 可到达前置页或明确标注不可达原因。对应 P2/P6。

## 5. 限制与未核实

- 本次只在本地基线静态副本上浏览（`127.0.0.1:8141`）；没有访问线上部署版本，线上可能已经修复/不同。浏览器为 headless Chrome，未做真实键盘/触控/屏幕阅读器测试。
- 只走了任务书指定的 7 个主题；没有覆盖全部 32 个概念、所有课程页和 22 条外部资源。外部链接是否可用没有逐一检查（4 条空 URL 是代码级事实，未逐个点击验证结果）。
- 「推荐学习路径」的合理性是审计者按任务书目标做的判断；没有用户测试、阅读时间测量或学习效果实验。路径判定（可继续/部分/断点）与补课建议属于经验判断（推断）。
- 未运行 `scripts/test-pixel.py` 等自检脚本；本次使用自写的只读 Playwright 探针。静态页面没有构建，因此「能否在构建后保持」未核实。
- `library/vla/getting-started.html` 的不完整可能是转换/镜像阶段的截断；本报告只记录当前基线渲染结果，不能判断上游原文是否完整（未核实）。
- 未修改任何生产文件；`docs/audit/2026-12-16/08-refactoring-roadmap.md` 中的 P1–P6 修订均未实施。
