# 06 内容质量审计：四问与吸收卡

- 审计对象：`/develop/IDEA/Research/atlas-p0`，基线 `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`；任务书规定审计日期为 **2026-12-16（Asia/Shanghai）**。实际只读检查从 2026-12-16 深夜延续到 2026-12-17 凌晨（Asia/Shanghai），文中时间仍按任务书记为 2026-12-16。
- 边界：只读核对；未修改生产代码、数据、页面、配置；未运行抓取、写库、合并、构建、打包、发布或提交。临时脚本在 `/tmp`，未进入仓库。
- 阅读约定：本文件的「已验证」只表示对照了本次可读的原文（仓库内页面、`data/contents.json` 指向的本地存储文本、或明确标注的公开摘要抽查）并核到对应事实/引文；「推断」表示原文未直述、由现有文本推出；「未核实」表示没有取得可读原文，只依据标题、截断摘要或二手摘要。**原文不可得时，不判定为「已核实」。**

## 0. 结论

1. **样本已按固定种子抽出，但样本框架与仓库文档不一致。** 当前 `assets/` 实际为 **849 条四问、159 张吸收卡、32 个概念**；`README.md:22-23,105-106`、`docs/PRD.md:18`、`docs/MIGRATION.md:18` 仍写 83/5，`data/content-audit-data.json:2-5` 与 `docs/CONTENT_AUDIT.md:14-15` 写 487/47，`interpretations.html:31-33` 静态写 487/47，`scripts/test-pixel.py:13` 断言 83。见 ATLAS-009。（已验证：对当前文件复算；文档值直接取自相应行。）
2. **四问 ID 不是全局唯一标识。** 849 条记录只有 525 个唯一 `id`，57 个 `id` 重复、多出 324 行；例如 `assets/observations.js:148,922,1012,...` 的 `id=obs-1` 出现 10 次。页面却用 `el.id = 'o-' + o.id` 设锚点（`assets/pixel/interpretations-page.js:49`）。见 ATLAS-008。（已验证。）
3. **Action Chunking 存在错误教学概括，且缺少真正的原始证据。** `knowledge/concepts/action-chunk.json:6,10,54,76` 与生成页面 `assets/pixel/concepts-detail-data.js:7,11,64,107-108` 把「块内通常开环、块边界才重新看观测」当作动作块的一般定义；ACT 原论文 §IV-A / Fig.4 明确描述了「每个时间步重新查询 + 对重叠块做 temporal ensemble」的推理方式，因此该说法不能作为通用定义。概念页的三条证据只有 π0/π0.5/GR00T，没有 ACT；`assets/concepts.js:26` 的 ACT 链接指向不存在的 `library/vla/act.html`。见 ATLAS-010 与 §5。（论文要求部分已验证；页面行号已验证；链接 404 已验证。）
4. **来源可得性没有成为可见证据等级。** 849 条四问中只有 255 条（30.0%）在 `data/contents.json` 有 `status=ok` 的存储文本；159 张吸收卡中只有 34 张（21.4%）。445/849 条四问的 `basis` 含「截断」，59 条是仅标题；159 张吸收卡中有 78 张自述 `content 为空`、76 张自述「仅依据摘要」、108 张提到截断。页面只显示 `basis`、`confidence` 和「已吸收/待吸收」，没有统一的「全文/摘要/标题」证据等级。生成时提示词又进一步截断：`scripts/observe-queue.mjs:21,33` 读取 1500 字符、送入 1200 字符；`scripts/absorb-queue.mjs:20,24` 读取 1200、送入 900；本报告按 `contents.json` 的 `chars` 与 1200/900 阈值复算得 833/849 条四问、159/159 张吸收卡处于摘要或截断状态（与 04/09 号审计同口径；未重跑队列）。见 ATLAS-011 与 ATLAS-014。（已验证：统计、字段与脚本；页面行为已验证。）
5. **四问和吸收卡里存在大量与具身无关的通用 AI/资讯内容。** 36 条四问样本中至少可点名 9 条明显不属于具身主线（如 O02 编码评测、O03 LLM 评审、O12 影评、O15 遗留系统、O19 学习工具、O20 生成式 UI、O26 AI 副业、O29 电商观点、O33 匿名计费）；`assets/pixel/interpretations-page.js:34-35` 只按渠道和「有吸收」筛选，没有 `feed` 已有的「具身相关」筛选（对比 `assets/pixel/page-feed.js:18-19`）。见 ATLAS-013。（已验证文本；相关性归类为人工推断。）
6. **抽取有硬性长度上限。** `scripts/fetch-content.py:68` 对 GitHub README 返回 `[:8000]`，`:94` 把落盘文本截到 `[:12000]`；本地内容库有 49 个文件恰为 8000 字符、21 个恰为 12000 字符。吸收卡 A21 却写「依据正文全文（该条正文约 8000 字符…）」。见 ATLAS-014。（代码上限已验证；文件长度已验证；「全文」措辞与截断的矛盾已验证。）
7. **抽样：** 四问 36 条、吸收卡 24 张；固定种子 `20261216`；分层规则、ID 和 URL 见 §2 与附录。两组样本的 URL 交集是 4 条（O06/A03、O13/A08、O27/A21、O35/A23）；全量层面 159 张吸收卡都能按 URL 匹配到一条四问（159/159，已验证）。
8. **总判断：** 当前四问/吸收卡适合作为「线索库」，不宜直接当作已核实课程内容。最小优先修复是：先修正 Action Chunking 的教学错误（ATLAS-010），再给 ID 和证据等级加稳定结构（ATLAS-008、ATLAS-011），同步改正会误导维护者的计数（ATLAS-009）。其余大量条目需要补全文或降级为线索，不需要逐条重写课程。

## 1. 范围、口径与基线数字

### 1.1 本次实际检查的数据与文件

- 四问：`assets/observations.js`（`window.EA_OBS`）。
- 吸收卡：`assets/absorption.js`（`window.EA_ABSORB`，以四问 URL 为键）。
- 概念：`assets/concepts.js`、`knowledge/concepts/action-chunk.json`、`knowledge/concepts/flow-matching.json`、`assets/pixel/concepts-detail-data.js`。
- 内容存储索引：`data/contents.json`（跟踪文件）；完整文本目录 `data/contents/` 由 `.gitignore:6` 排除，**不在基线提交中**。本次只读借用相邻工作区 `/develop/IDEA/Research/embodied-ai-atlas/data/contents` 中与 `contents.json` 逐一对应的 369 个文本文件（369/369 文件名匹配）；相邻工作区 `HEAD=07a30fadcaa3306485389af2289299e878c24434`。这些文本只用于核对引文和数字，不作为「基线内有全文」的证明。
- 页面/渲染：`interpretations.html`、`interpretations-page.js`、`concepts.html`、`concept.html`、`page-concept.js`、`page-learn.js`、`learn.html`、`route-action.html`、`route-training.html`、`library/vla/diffusion-policy.html`、`library/vla/glossary.html`、`library/vla/pi0.html`、`library/vla/helix.html`。浏览器运行方式见 §5.3。

### 1.2 基线计数与文档漂移

| 对象 | 当前 `assets/` 实测 | 其它文件中的值 | 证据/复算 |
|---|---:|---|---|
| 四问 | 849 | 83（README、PRD、MIGRATION、test-pixel）；487（content-audit-data、CONTENT_AUDIT、interpretations.html） | `assets/observations.js`；`README.md:23,105`；`docs/PRD.md:18`；`docs/MIGRATION.md:18`；`data/content-audit-data.json:3`；`docs/CONTENT_AUDIT.md:14`；`interpretations.html:31`；`scripts/test-pixel.py:13` |
| 吸收卡 | 159 | 5（README、PRD、concepts.html）；47（content-audit-data、CONTENT_AUDIT、interpretations.html） | `assets/absorption.js`；`README.md:23,106`；`docs/PRD.md:18`；`concepts.html:33`；`data/content-audit-data.json:4`；`interpretations.html:32` |
| 概念 | 32 | 32（一致） | `assets/concepts.js`；`concepts.html:31` |
| 四问唯一 id | 525 | — | 复算见下；57 个重复 id，多出 324 行 |
| 唯一 URL | 849 | — | 849 个 URL 均可唯一索引；无重复 URL |
| 内容存储 | 369 个 `ok` / 1158 条索引；789 个 `blocked` | — | `data/contents.json` |
| 四问有存储文本 | 255 / 849（30.0%） | — | 同上；按 `status=ok` |
| 吸收卡有存储文本 | 34 / 159（21.4%） | — | 同上；按吸收卡 URL |
| `interpretations.html` 初始静态值 | 487 / 47 | 页面 JS 运行后改写成 `O.length` / `Object.keys(A).length` | `interpretations.html:31-37`；`assets/pixel/interpretations-page.js:40-43` |
| 生成时可见输入（按 1200/900 阈值复算） | 四问：833/849 为摘要或截断；吸收卡：159/159 | 只统计「摘要/截断」标签，不是正确性 | `scripts/observe-queue.mjs:21,33`；`scripts/absorb-queue.mjs:20,24`；`data/contents.json`；与 04/09 一致 |

> `data/content-audit-data.json` 由 `scripts/content-audit-data.mjs` 生成，`docs/CONTENT_AUDIT.md` 标「生成时间 2026-12-08」；这些值无法从当前 `assets/` 复算，属于陈旧生成物（推断：生成时间早于当前数据；计数本身已验证）。

按渠道看，当前 849 条四问的存储文本覆盖极不均匀（已验证，`data/contents.json` + `assets/observations.js`）：

| 渠道 | 四问数 | 有存储文本 | 比例 |
|---|---:|---:|---:|
| 代码 | 62 | 62 | 100.0% |
| 公众号 | 52 | 52 | 100.0% |
| 社区 | 114 | 100 | 87.7% |
| 小红书 | 2 | 2 | 100.0% |
| 论文 | 246 | 39 | 15.9% |
| 模型 | 241 | 0 | 0.0% |
| 简报 | 130 | 0 | 0.0% |
| 站内 | 2 | 0 | 0.0% |

### 1.3 原文可得性的代码

本报告在逐条表中使用以下代码（原文链接在附录 A/B）：

- **F**：`data/contents.json` 有 `status=ok` 条目，且可读存储文本未被 8k/12k 上限截断；文本仅存在于相邻工作区，不在基线提交内。**注意：** `status=ok` 不保证是论文全文——`scripts/fetch-content.py:47-52` 对 arXiv 只取 API `<summary>`，GitHub 只取 README，小红书可能只得到页面样板；本报告一律称其为「存储文本」，不称「论文全文」。此外，生成四问/吸收卡时提示词只送 1200/900 字符（`observe-queue.mjs:21,33`、`absorb-queue.mjs:20,24`），所以「本报告核对到的存储文本」不等于「生成时模型实际看到的内容」；表中 V 是对本审计可见文本的核对。
- **F\***：有存储文本，但文件长度命中 `scripts/fetch-content.py` 的 8000/12000 字符上限，或 `chars > 12000`；只能核对截断前的部分。
- **L**：站内页面（`library/...` 或站内路径），页面本身可读；不在 `data/contents.json` 中。
- **E**：只有摘要、摘录或二手简报条目，`data/contents.json` 无 ok 条目；不能据此宣称核过全文。
- **T**：仅标题、页面样板或互动数据；没有可用正文。本次样本用 F/F*/L/E 标出，未出现 T；仅标题的条目也可能碰巧有存储文本（例如 O11、O13），此时保存的是「文本存在」，不是「四问依据了文本」。
- **V / I / U**：分别=已验证（对照可读原文）、推断、未核实。**V 不等于独立复现**；厂商自评、媒体转述和作者自报在表中会另行说明。

## 2. 抽样方法与样本

### 2.1 抽样框与分层

- 抽样框：当前 `assets/observations.js` 的全部 849 条四问；当前 `assets/absorption.js` 的全部 159 张吸收卡（通过 URL 映射到对应的四问，159/159 匹配）。
- 四问分层：**渠道 × 时间桶 × 内容类型**。内容类型定义为「已有吸收卡 / 待吸收」。时间桶为 A（< 2026-12-01）、B（2026-12-01 至 2026-12-08）、C（2026-12-09 至 2026-12-16）。共 26 个非空层。每层先取 1 条，余 10 条按层规模比例的最大余数法分配；层内用固定种子随机抽取。
- 吸收卡分层：**渠道 × 主锚定概念层**（`anchor[0]` 对应的 concept `layer`），共 22 个非空层，每层先取 1 张，余 2 张按层规模分配；时间桶只作抽样后覆盖检查（实际覆盖 A=5、B=11、C=8）。吸收卡自身没有日期字段，日期来自匹配的四问。
- 固定随机种子：`20261216`。层内使用 `random.Random(f"{seed}|obs|{stratum}")` / `random.Random(f"{seed}|abs|{stratum}")`，不依赖全局随机状态。
- 样本量：四问 36 条（≥30）；吸收卡 24 张（≥20）。
- 日期格式：849 条中有 130 条是 `Mon, 30 Nov 2026` 这类英文星期格式，其余为 ISO 日期；本次已解析，未把它们当异常丢掉。日期字段格式不统一建议在 P1 规范化（推断：不影响当前抽样；日期解析规则见复算脚本）。

分层和样本规模（已验证；分配由脚本复算）：

- 四问：主层覆盖 8 个渠道；时间覆盖 A=9、B=14、C=13；已吸收 11 条、待吸收 25 条。
- 吸收卡：覆盖 7 个渠道（无简报）、6 个概念层、3 个时间桶。
- 两组样本 URL 交集 4 条：O06/A03（π0）、O13/A08（王若宸加盟）、O27/A21（Hindsight）、O35/A23（小红书 VLA 帖）。全量交集：159 张卡均能匹配到四问。

### 2.2 样本构成与原文可得性（已验证）

| 样本 | 数量 | 有存储文本（F/F\*） | 站内页面（L） | 无存储（E） | 其中仅标题/样板 |
|---|---:|---:|---:|---:|---|
| 四问 | 36 | 14 | 1 | 21 | O11/O12/O13 的 basis 为仅标题；O35 正文为页面样板 |
| 吸收卡 | 24 | 10（含 A23 样板） | 2 | 12 | A23 仅标题+互动数 |

> 说明：四问 14 条存储文本中 5 条命中 8000 字符上限（O20/O24/O27/O34）；另有 1 条 12000 字符上限（O33），O35 为页面样板。吸收卡 10 条存储文本中 3 条命中上限（A20/A21/A22），A23 为页面样板。上表因此不能读成「有 14 条全文」。

### 2.3 复算命令

完整抽样脚本见附录 C。核心统计可由以下只读命令复算（在仓库根目录运行）：

```bash
node --input-type=module -e "import fs from 'node:fs';const f=p=>{const w={};new Function('window',fs.readFileSync(p,'utf8'))(w);return w};console.log('obs',f('assets/observations.js').EA_OBS.length,'abs',Object.keys(f('assets/absorption.js').EA_ABSORB).length,'concepts',f('assets/concepts.js').EA_CONCEPTS.length)"
python3 - <<'PY'
import json,re
from collections import Counter
def load(p,v):
    s=open(p).read(); s=re.sub(r'^.*?'+v+r'\s*=\s*','',s,count=1,flags=re.S).rstrip().rstrip(';'); return json.loads(s)
o=load('assets/observations.js','window.EA_OBS'); a=load('assets/absorption.js','window.EA_ABSORB'); c=json.load(open('data/contents.json'))
print('unique ids',len({x['id'] for x in o}),'duplicate ids',sum(1 for k,v in Counter(x['id'] for x in o).items() if v>1),'extra',sum(v-1 for v in Counter(x['id'] for x in o).values() if v>1))
print('obs full',sum(1 for x in o if c.get(x['url'],{}).get('status')=='ok'),'abs full',sum(1 for u in a if c.get(u,{}).get('status')=='ok'))
print('truncated basis',sum(1 for x in o if '截断' in x['basis']),'title-only basis',sum(1 for x in o if '仅标题' in x['basis'] or x['basis'].startswith('标题')))
PY
```

> 上例中的 `truncated basis` 以 basis 字符串是否含「截断」为准；它不是全文缺失的完整度量。`contents.json` 的 `status=ok` 也不保证文本未截断，见 §1.3 与 ATLAS-014。

## 3. 逐条证据

### 3.1 四问样本逐条（36 条）

**判定/处理代码：** C = 值得进入或修改课程（仍需标注证据等级）；P = 暂作线索、补证后再决定；X = 不建议进入具身课程/应降权或移出。原文 F/F\*/L/E 见 §1.3；逐条 URL 见附录 A。

| # | 原文 | 事实/推断（判定） | 对比条件 | 证据位置 | 概念归属 | 知识增量 | 课程处理 |
|---|---|---|---|---|---|---|---|
| O01 | E | U：摘要直述问题/方法；“通用原语”是定位转述。 | 无对照 | contents 无条目 | 未锚定 | 低（通用神经算子） | X 非具身主线 |
| O02 | E | U：摘要直述评测缺口；knowledge 三条多为泛化/推断。 | 与 SWE-bench 式对比，但无设置 | contents 无条目 | 未锚定 | 低（编码评测） | X 非具身 |
| O03 | E | U：摘要自述未给数字；knowledge 为概括。 | 九类偏置，无数字 | contents 无条目 | 未锚定 | 低（LLM 评审） | X 非具身 |
| O04 | E | U：仅标题+摘要开头；knowledge 中“VLA=…/复杂度权衡”超出摘要。 | 未给 | contents 无条目 | 未锚定 | 中（简单 VLA 线索） | P 补全文 |
| O05 | E | U：摘要数字未核；“端点部署”方法可迁移。 | 16 设置/15 达 8GB 水平；无设置细节 | contents 无条目 | 未锚定 | 中（边缘部署） | P 非具身方法 |
| O06 | L | V（站内）：机制/数字与 π0 页一致；一手论文未核。 | 机制对照（扩散/离散/回归），自报 | 站内页面 | flow-matching, action-chunk, action-expert, vla | 高（π0 机制） | C（同步修动作块表述） |
| O07 | E | U：二手日报摘要；跨项目同窗口对比。 | 6 项目；无统一实测 | contents 无条目 | 未锚定 | 低（推理基础设施） | X |
| O08 | E | U：摘要直述；关于“收益来自迭代取证”是推断。 | 无数字对照 | contents 无条目 | object-centric | 中（3D 重建） | P |
| O09 | F | V（本地存储正文）：8.6M/200M+/70% 等均命中；来源为站内二手页。 | EWMBench 等不可与成功率混比；自评 | contents ok；4026 字符 | wam, world-model, simulation-data | 高（WAM 机制） | C 好用例；标二手 |
| O10 | E | U：摘要直述快慢系统；无基线细节。 | 概念对照，无实测 | contents 无条目 | 未锚定 | 中（架构） | P |
| O11 | F | I：全文存在但四问只依据标题；knowledge 泛化。 | 无 | contents ok；2299 字符 | 未锚定 | 低（RSI 新闻） | X 并重生成 |
| O12 | F | I/U：全文是影评；四问与具身无关（离题）。 | 无 | contents ok；2107 字符 | 未锚定 | 无 | X 移出 |
| O13 | F | I：全文可用但四问只用标题；knowledge 为泛化判断。 | 无 | contents ok；1120 字符 | world-model（产业新闻） | 低 | X（仅产业观察） |
| O14 | E | U：摘要直述 rollout/CPU 指标；无数字。 | 有评估口径，无设置 | contents 无条目 | 未锚定 | 中（仿真压缩） | P |
| O15 | F | U：全文为遗留系统仿真；四问泛化（离题）。 | 无 | contents ok；3170 字符 | 未锚定 | 无 | X 移出 |
| O16 | E | U：摘要直述问题；无全文。 | 无 | contents 无条目 | 未锚定 | 中（agent 安全） | X 非具身 |
| O17 | E | U：二手日报摘要；无独立验证。 | 无 | contents 无条目 | 未锚定 | 低 | X |
| O18 | E | U：二手简报；6 项目数字不同口径。 | 有横向对照，无统一实测 | contents 无条目 | 未锚定 | 中（推理基础设施） | X |
| O19 | F | U：README/ShowHN 依据；作者自述，无对照。 | 无 | contents ok；5539 字符 | 未锚定 | 中（学习工具） | X |
| O20 | F* | U：GitHub README 抽取到 8000 字符上限。 | 无 | contents ok；8000 字符 | 未锚定 | 中（生成式 UI） | X |
| O21 | E | U：仅摘要；无全文。 | 无 | contents 无条目 | 未锚定 | 中（视觉记忆） | X |
| O22 | E | U：本地仅摘要；公开摘要抽查 V（300 pairs/89%/86.7%）。 | 摘要含数据集/成功率，无 paired baseline | contents 无条目 | semantic-navigation, video-pretraining | 高（VLN 方法） | P（需全文；可升 C） |
| O23 | E | U：摘要直述；agent memory 非具身。 | 无 | contents 无条目 | memory | 中（记忆治理） | X（跨领域） |
| O24 | F* | U：GitHub README 抽取到 8000 字符上限。 | 无 | contents ok；8000 字符 | 未锚定 | 低（课程定位） | X |
| O25 | E | U：摘要直述；无全文。 | 无 | contents 无条目 | simulation-data | 中（3D 场景生成） | P |
| O26 | F | U：README 为经验合集；无对照（离题）。 | 无 | contents ok；5326 字符 | 未锚定 | 低（副业经验） | X 移出 |
| O27 | F* | U：README 抽取到 8000 字符上限；四问只依据入口信息。 | 无 | contents ok；8000 字符 | memory | 中（agent 记忆） | P（跨领域） |
| O28 | E | U：摘要直述；无全文。 | 无 | contents 无条目 | 未锚定 | 中（黑盒蒸馏） | X |
| O29 | F | U：博客观点；无数据（离题）。 | 无 | contents ok；2334 字符 | 未锚定 | 低（电商观点） | X 移出 |
| O30 | E | U：摘要直述；无全文。 | 无 | contents 无条目 | 未锚定 | 中（人形状态估计） | P 补全文 |
| O31 | E | U：二手日报摘要；数字为二手。 | 6 项目；无统一实测 | contents 无条目 | 未锚定 | 中（推理基础设施） | X |
| O32 | E | U：二手日报摘要。 | 无 | contents 无条目 | 未锚定 | 低（厂商追踪） | X |
| O33 | F* | U：产品博客；抽取到 12000 字符上限。 | 无 | contents ok；13612 字符 | 未锚定 | 中（匿名计费） | X |
| O34 | F* | V（本地存储文本）：CiA 402/AGX Orin/JetPack 7.2.1 等命中；仍 8000 字符截断。 | 无 | contents ok；8000 字符 | realtime-inference | 高（工程驱动层） | C 工程；概念边界待审 |
| O35 | F | U：只有标题/作者/33 赞；正文是页面样板。 | 无 | contents ok；1873 字符 | vla | 低 | X 不应作为证据 |
| O36 | E | U：摘要直述；无全文。 | 无 | contents 无条目 | wam, cross-embodiment | 中（WAM 少样本） | P |

### 3.2 吸收卡样本逐条（24 张）

| # | 原文 | 事实/推断（判定） | 对比条件 | 证据位置 | 概念归属 | 知识增量 | 课程处理 |
|---|---|---|---|---|---|---|---|
| A01 | E | U：摘要仅 180 字符；公开摘要抽查 V，卡片局限声明准确。 | 无 | contents 无条目 | 3dgs, benchmark-protocol | 中（3DGS 评测） | P |
| A02 | L | V（站内）：S2 7B/S1 80M/200Hz 命中；窄带/潜变量为概括。 | 与分层策略对照 | 站内页面 | dual-system, hierarchical-policy, action-expert | 高（双系统机理） | C |
| A03 | L | V（站内）：π0 50 步/≤10 步/50Hz 命中；一手论文未核。 | 与扩散/离散/回归对照 | 站内页面 | flow-matching, action-chunk, action-expert, vla | 高（流匹配） | C |
| A04 | F | V（本地存储文本）：30 任务/180 配置/4,500 条/1.54TB/分数均命中；“第三方跑分”说法不准确。 | 有 benchmark 与条件；榜单非独立复现 | contents ok；2967 字符 | benchmark-protocol, simulation-data | 高（诊断基准） | C 修标签 |
| A05 | F | V（本地存储文本）：50 episode、30–120s、20%→65%、3× 等命中；明确作者自评。 | 有 HIL-SERL/PLD 等对照，自评 | contents ok；4269 字符 | residual-rl, vla | 高（残差 RL） | C 好例 |
| A06 | F | V（本地存储文本）：6 天直播、蓝思/长电、UNIDO 等命中。 | 产线案例，无对照试验 | contents ok；1289 字符 | real-robot-eval | 中（部署案例） | P |
| A07 | F | V（本地存储文本）：20 分钟/50 条/时薪 15–25→约 10 元等命中。 | 有采集成本数字；无平台对照 | contents ok；6093 字符 | teleoperation, data-flywheel | 中（数据劳动） | P（数据章候选） |
| A08 | F | V（本地存储文本）：A/B 公司事实、估值、ICLR 2021 命中；“2026 年”由文章日期推断。 | 无技术对照 | contents ok；1120 字符 | world-model | 低（人才流动） | X 不宜锚技术概念 |
| A09 | E | U：仅摘要；卡片自述 content 为空。 | 无 | contents 无条目 | object-centric, cross-embodiment, retargeting | 中（几何先验） | P |
| A10 | E | U：仅摘要；卡片自述无降幅/仿真或真机。 | 无具体降幅 | contents 无条目 | benchmark-protocol, teleoperation | 中（演示偏移） | P |
| A11 | E | U：仅摘要；卡片引用“第 6 条”同文。 | 无 | contents 无条目 | wam, video-pretraining | 中（视频统一表示） | P |
| A12 | E | U：仅摘要；卡片自述无误差/成功率。 | 无 | contents 无条目 | world-model | 中（HDLO 布线） | P |
| A13 | E | U：仅摘要；卡片自述无任务数/成功率。 | 无 | contents 无条目 | world-model, teleoperation | 中（接触技能复用） | P |
| A14 | E | U：摘要完整（无截断），引文可读；无全文。 | “优于 SOTA”无数字 | contents 无条目 | distillation-quantization | 中（量化搜索） | P |
| A15 | E | U：摘要截断；卡片自述无延迟分布。 | 无 | contents 无条目 | realtime-inference | 中（流式服务） | P |
| A16 | E | U：摘要截断；公开页面可达（仅部分摘要可见）；“200×”相对对象未说明。 | 标题 200×，无对照对象 | contents 无条目 | simulation-data, wam | 中（仿真加速） | P |
| A17 | E | U：摘要；无全文。 | 无 | contents 无条目 | flow-matching | 中（后训练） | P |
| A18 | E | U：arXiv/HF 同文两张卡；卡片自述重复。 | 无 | contents 无条目 | realtime-inference, wam, action-chunk | 中（延迟补偿） | P 去重 |
| A19 | E | U：仅摘要；卡片自述逐本体训练。 | 无 | contents 无条目 | cross-embodiment, retargeting | 中（规范化接口） | P |
| A20 | F* | V（本地存储文本）：引文在 12000 字符内命中；作者未给实证。 | 无对照实验 | contents ok；18147 字符 | memory | 中（记忆论证） | P 跨领域 |
| A21 | F* | I/V：引文在 8000 字符内命中；卡片称“正文全文”不准确；厂商自述未标。 | 自称优于 RAG/知识图谱，无独立验证 | contents ok；8000 字符 | memory | 中（agent 记忆） | P 修标签 |
| A22 | F* | V（本地存储文本）：引文命中；作者为厂商文章，无技术细节。 | 无对照 | contents ok；18862 字符 | world-model, simulation-data | 中（可验证环境） | P 标厂商 |
| A23 | F | U：只有标题/作者/33 赞；卡片自述“仅可作信号”。 | 无 | contents ok；1873 字符 | vla | 低 | X 不应作吸收卡 |
| A24 | F | V（本地存储文本）：737-800/X-Plane 12/结果分类命中。 | 有结果分类；无 baseline | contents ok；2325 字符 | benchmark-protocol | 中（应急评测设计） | P |

> 证据位置栏中的「contents ok」表示 `data/contents.json` 有对应条目、本次在相邻工作区读到文本；「contents 无条目」表示只能看到摘要/标题/站内页。逐条 URL 见附录 A/B。

### 3.3 补充抽查（公开页面）

除本地存储文本外，本次还只读抽查了以下公开页面（HTTP 200，仅摘要/入口可见；2026-12-17 00:1x–00:2x Asia/Shanghai，仍属于本轮只读审计）：

- `https://arxiv.org/abs/2611.37948`（O04）：摘要确认 CogACT2 是「deliberately simple VLA」、2.4B、ImageAct；O04 的三条 `knowledge` 中「VLA=…」「复杂度与数据规模权衡」仍是概括，不是摘要原句。
- `https://arxiv.org/abs/2612.11564`（O22）：摘要确认 300 个 frame–goal 对、14 步细化、Isaac Sim 89.0%、真机 86.7%；O22 的四问没有这些数字，且是截断摘要生成。
- `https://huggingface.co/papers/2611.33145`（A01）：摘要确认 Lost on Campus 是真实户外 3DGS 环境的空间推理基准；A01 卡片自述「content 为空 / 题量分数未获取」仍然准确，但公开摘要其实比流水线拿到的 180 字符更完整。
- `https://huggingface.co/papers/2612.14607`（A16）：页面可达，标题与「Over 200x Acceleration」一致；摘要部分可见，未逐项核对。
- ACT 原论文 `https://arxiv.org/abs/2304.13705` 与 HTML 全文（`https://arxiv.org/html/2304.13705v1`）：见 §5。

这些抽查只用于说明「公开页面可达」与「流水线可见文本」之间的差距，不改变未取得全文条目为 U 的判定。

## 4. 典型好例与反例

### 4.1 好例

- **O09（Qwen-RobotWorld）**：`assets/observations.js:1196-1197`，对应的吸收卡在 `assets/absorption.js:169`。本地存储文本 4026 字符，四问中的 8.6M / 200M+ / 70% / Qwen2.5-VL / EWK 等都在文本中命中；吸收卡明确写「EWMBench 等分数不可与 VLA 成功率混比」并标口径。**局限：** 原始素材是 `zhuyun97.github.io` 的站内二手页，不是 Qwen 团队一手报告；`confidence=high` 应理解为「对站内页的转述有把握」，不是「研究结论已独立核实」。
- **A05（VLA 在线 RL / RL Token）**：`assets/observations.js:1070`，吸收卡 `assets/absorption.js:88`。存储文本 4269 字符，20%→65%、50 episode/任务、30–120s 等数字与自评警示都能在文本中核到；卡片主动写「全部为作者自评，无独立第三方复现」。这是本样本中「数字—条件—局限」写得最完整的几种之一。
- **A07（一小时 10 块的众包采集）**：`assets/observations.js:2942`；吸收卡 `assets/absorption.js:323`。存储文本 6093 字符，20 分钟/条、50 条/包、时薪 15–25 元、实际约 10 元、0.78 kg 设备、133 元/7 天等数字均命中。**局限：** 这是媒体调查，不是平台实验；卡片本身没有把「媒体报道」标进 `source_type`/`evidence`（这正是 ATLAS-016 的问题）；适合做数据采集成本/伦理的案例，但不能当作行业总体估计。
- **A02 / A03（Helix / π0 站内页）**：`library/vla/helix.html`、`library/vla/pi0.html` 的站内页可读，S2 7B、S1 80M、200 Hz、50 步、≤10 步等关键数字在页内命中；卡片把「同族 / 差异 / 归因 / 迁移」拆开，比四问更适合课堂。**局限：** 卡片证据写「站内论文页」，没有直接落在一手 arXiv；π0 数字来自作者自报，仍需在课程中标注。

### 4.2 反例

- **O12（公众号影评）**：`assets/observations.js:2618-2619`，存储文本 2107 字符，内容是滨口龙介电影评论；四问却写成「商业电影在处理女性友谊题材时容易落入刻板叙事」的通用问题，`layer=应用 · 文化评论`。这是明确的筛选泄漏，不应进入具身课程；也说明 `interpretations` 缺少 relevance 门控。
- **O15（IBM AIX on QEMU）**：`assets/observations.js:4814-4815`，存储文本 3170 字符；与具身智能无关，四问的「knowledge」是通用遗留系统知识。属于同一类离题。
- **O26（AI money-maker handbook）**：`assets/observations.js:10520-10521`，README 5326 字符；四问把「副业路径分为卖工具与卖流量」等经验写进知识库。与具身无关，应降权/移出。
- **O29（Agentic checkout is a tar-pit idea）**：`assets/observations.js:11636-11637`；商业评论，四问泛化成「代理结账责任问题」。属于通用 agent/电商观察。
- **O11 / O13（有全文却只用标题）**：`assets/observations.js:2889`（O11）与 `assets/observations.js:2762`（O13）；`basis` 为「标题（摘要仅含公众号名）」，`confidence=low`，但 `data/contents.json` 有 2299 / 1120 字符存储文本。四问的 `knowledge` 是「RSI 研究关注生成-筛选-再训练闭环」「人才流动是技术路线选择的风向标」等常识；这是**可用全文未被利用**，不是「原文不可得」。
- **O35 / A23（小红书 VLA 帖）**：`assets/observations.js:12482`、`assets/absorption.js:1421`。basis 自述「摘要为互动数，正文为页面样板」；A23 卡片自己也写「仅可作‘中文社区在做 VLA 历史梳理’的信号；不可引用其具体判断」，但该卡仍以 `anchor=['vla']` 挂在 `vla` 概念下。既然正文不可读，就不应作为吸收卡/证据使用，应降为「待核实线索」。
- **A08（王若宸加盟任少卿公司）**：`assets/observations.js` 中 `obs-71`；吸收卡 `assets/absorption.js:301`，全文 1120 字符。卡片事实基本与全文一致（「今年 8 月」被规范化成「2026 年 8 月」，属于可解释的推断），但它是一则人才流动新闻，却以 `anchor=['world-model']` 挂到技术概念上；这是概念归属过宽。可以是产业观察，不应拿来支撑 world model 的技术主张。
- **A21（Hindsight）**：`assets/absorption.js:926`（卡片键；引文在 `:934`）。卡片写「依据正文全文（该条正文约 8000 字符…）」，但存储文本恰在 8000 字符处被 `fetch-content.py:68` 截断（末尾停在示例代码）。引文本身在截断范围内并命中，所以引文已验证；「全文」与「厂商自称『消除 RAG/知识图谱缺陷』」都未被正确标注。适用于 memory 概念的跨领域线索，不是具身证据。
- **A04（Mind2Act World）**：`assets/absorption.js:203`（卡片键；`evidence` 在 `:212`）。存储文本中的数字（30 任务、180 配置、4,500 条、1.54 TB、52.67% 等）均命中；但卡片把结果称为「第三方跑分，非本文自评」，而原文说的是「Mind2Act World此前公布的榜单」。榜单是该基准团队发布的，不能等同于独立第三方复现。评分本身可能是第三方模型的成绩，但表述需改为「基准团队公布的榜单（非独立复现）」。

### 4.3 抽样局限

样本只有 36/24，不能用来估计总体错误率；它是按渠道/时间/类型的分层样本，不是简单随机样本。相关性归类是人工判断（推断）；「好/坏」是审计者按任务书目标做的判断，不是用户研究。所有 U 条目都只代表本次未取得可读原文；公开页面可能可达，只是本次没有逐条抓取。特别地，**吸收卡样本中 12/24 没有存储文本**，所以本报告不能对「全部吸收卡的事实正确性」下结论。

## 5. 必查教学案例：Action Chunking

### 5.1 站内正在说什么

| 位置 | 原文/行为 | 判定 |
|---|---|---|
| `knowledge/concepts/action-chunk.json:6` | 「一次策略前向输出未来多步动作，降低决策频率、缓解误差累积；代价是块内不能根据新观测即时改。」 | 已验证存在；把「通常的执行方式」写进了定义 |
| `knowledge/concepts/action-chunk.json:10` | 「块内通常开环执行；块边界才重新看观测。」 | 已验证存在；这也是被 ACT 反例否定的概括 |
| `knowledge/concepts/action-chunk.json:38,46-48` | 场景/时间线：「一次算未来 50 步…执行完再算下一块」「期间不重新生成」「到边界重新看观测」 | 已验证存在；只描述了整块执行 |
| `knowledge/concepts/action-chunk.json:42,54,76` | 「块内开环」「通常不能」「只有到块边界才重新看观测；这是动作块的主要代价」 | 已验证存在；被自测题再次强化 |
| `knowledge/concepts/action-chunk.json:85` | 图注「块内是开环」 | 已验证存在 |
| `assets/pixel/concepts-detail-data.js:7,11,64,87-97` | 上述内容被构建进完整概念页（`concept.html?id=action-chunk`） | 已验证（页面实际渲染见 §5.3） |
| `assets/concepts.js:26` | 代表工作：`ACT` 链接 `library/vla/act.html` | 已验证链接存在；目标文件不存在，浏览器请求 404 |
| `knowledge/concepts/action-chunk.json` 的 `evidence` | 只有 `paper:vla-pi0`、`paper:vla-pi05`、`paper:vla-groot-n1`；没有 ACT | 已验证 |
| `library/vla/diffusion-policy.html:13` | 明确给出 Tₒ / Tₚ / Tₐ，写「Tₐ ≤ Tₚ」「执行 Tₐ 步后回到观测、重新预测（滚动重规划）」 | 已验证存在；这是站点里最接近正确区分的文本 |
| `library/vla/glossary.html:13` | 「动作分块」定义 + 单独的 `receding horizon（滚动时域/后退视界）` 条目 | 已验证存在；信息存在，但没有进入动作块概念页 |
| `route-action.html:45` | 「ACT 用动作分块 Transformer 做回归」 | 已验证存在；没有呈现 ACT 的时序集成/重查机制 |

**结论（已验证）：** 站点在 `diffusion-policy` 页和 `glossary` 页已经有正确/更完整的材料，但 `action-chunk` 概念页把它收回成了单一执行方式。它没有**区分**以下三个量：

1. **预测长度**（一次生成多少步，k / prediction horizon）；
2. **实际执行长度**（在重新推理前执行多少步，execution horizon / Tₐ）；
3. **重新观测/重新推理频率**（每个控制步查一次，还是执行若干步后再查）。

页面写了 50 步 ≈ 1 秒（已验证：按 50Hz 算），但这只是预测长度；它没有说明「50 步全部执行」还是「只执行 Tₐ 步」。这正是任务书要检查的区分。**已验证：** 完整概念页渲染文本中没有「预测长度」「执行长度」「重新观测」「Tₐ」这些词（浏览器文本检查，`concept.html?id=action-chunk`）。

### 5.2 ACT 原论文的对照事实

来源：Zhao, Kumar, Levine, Finn，*Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware*（arXiv:2304.13705v1，2023-04-23），§IV-A 与 Fig. 4（已从 [abs](https://arxiv.org/abs/2304.13705) 与 [HTML v1](https://arxiv.org/html/2304.13705v1) 核对）：

- 朴素做法：「every k steps, the agent receives an observation, generates the next k actions, and executes the actions in sequence」——这正是整块执行。
- 但论文随后明确写：「To improve smoothness and avoid discrete switching between executing and observing, we query the policy at every timestep. This makes different action chunks overlap with each other...」并用 temporal ensemble 对同一时间步的重叠预测加权平均；Algorithm 2 在每个 timestep 预测一块，把预测写入缓冲，并应用当前时间步的加权动作。
- Fig. 4 图注：「We employ both Action Chunking and Temporal Ensembling when applying actions, instead of interleaving observing and executing.」

**判定：** ACT 的预测长度是 k（原文固定 k，具体数值应在实验设置中查，本报告不引用未核对的数值）；它的推理实现是**每个控制步重新查询**并用时序集成；所以「块内开环、只有在块边界才重新看观测」不能作为动作块的通用定义。这是「单一执行方式被概括为通用定义」的明确例证。**已验证：** ACT 论文原句；**推断：** 站点文字会让读者把整块执行误认为唯一定义。

补充：`π0` 的 50 步动作块在本站页面上只能确认「一次预测 50 步 / H=50」「约 10 步去噪」「最高 50Hz」（`library/vla/pi0.html`），其实际执行长度与重新观测频率未在页面给出；本审计**未核实** π0 的具体执行 horizon。不要用 `action-chunk` 概念页的「块内开环」去代答 π0 或 ACT 的实现。

### 5.3 页面实际运行证据

本地只读 HTTP 服务 + headless Chromium（Playwright，Google Chrome）实际访问：

- `learn.html`：4 个 `path-step`，目标分别为 `concepts.html`、`interpretations.html`、`embodied.html`、`data.html`；无「机器人动作」「示范轨迹」「行为克隆」入口（详见 07）。
- `concepts.html`：32 张概念卡，搜索「动作块」返回「动作块/动作专家」；点开动作块弹窗，显示定义、6 张吸收卡、代表工作 `ACT ↗` 链接。
- `concept.html?id=action-chunk`：页面文本 2539 字符，含「零基础入口」「块内开环」「块的边界」与「3 分钟自测」；无「预测长度/执行长度/重新观测/Tₐ」。
- `library/vla/act.html`：HTTP **404**。
- `deep-read.html`：文本含 `OpenVLA` 与 `π0`；但 π0 对 OpenVLA 的对比是一条 `confidence=low` 的作者自报 claim（`assets/pixel/notes-data.js:40-44`）。
- 浏览器页面无 JS 异常（本次访问的页面未捕获到 `pageerror`）。

### 5.4 修正方向（未实施；可直接评审）

建议把「动作块」改成下面这个结构（不改名、不删旧链接）：

1. **定义**：一次策略前向预测未来 k 步动作。**k 只是预测长度**。补充：执行多少步、多久重看一次观测，是执行策略，不由 k 单独决定。
2. **三种常见执行方式（至少列三种）**：
   - 整块执行：预测 k 步，执行 k 步后再重看（朴素块执行）；
   - 滚动时域（receding horizon）：预测 k 步，执行 Tₐ ≤ k 步后重看，常用于 Diffusion Policy（`library/vla/diffusion-policy.html` 已有 Tₒ/Tₚ/Tₐ）；
   - 每步重查 + 时序集成：每个控制步都重新预测，对重叠块做加权平均，ACT 是代表。
3. **边界**：把「通常开环」改成「块内是否开环取决于执行方式；不能用一句话代替」。把「代价是块内不能即时改」改成「若采用整块执行，代价是反应延迟；若每步重查 + 时序集成，则计算成本与平滑性成为新的权衡」。
4. **证据**：给 action-chunk 增加 ACT 原始证据（`arXiv:2304.13705`，§IV-A/Fig. 4），把 `assets/concepts.js:26` 的 `library/vla/act.html` 改为可用的 ACT 页面（或先改为 arXiv/项目页，避免 404）。同时把 `library/vla/glossary.html:13` 的 `receding horizon` 与 `library/vla/diffusion-policy.html:13` 的 Tₒ/Tₚ/Tₐ 交叉链接进概念页。
5. **自测**：增加「ACT 每个控制步都重新看观测吗？那为什么不能说『块内开环』是动作块的定义？」以及「Tₚ=50、Tₐ=10 与 50Hz 下，重新规划频率分别是多少？」；保留现有「50 步在 50Hz 是 1 秒」题，但把它标注为**预测长度换算**，不是执行时长。
6. **验收**：从 `learn.html` 进入动作块页，文本必须出现三个量的定义；ACT 证据可点开且链接 200；自测题答案不再把「块内开环、只能等块边界」当作通用定义。页面应保留像素/纸张模板、旧锚点和旧 URL。

## 6. 问题清单（统一编号）

> 约定：★=高，▲=中，●=低。「阶段」按 `docs/ATLAS-ROADMAP.md` 的 P1–P6 暂定。以下均为审计发现，**不是已实施修复**。

### ATLAS-009 ★ 内容计数与文档/测试漂移

- **证据（已验证）：** 当前 `assets/observations.js` 有 849 条四问、`assets/absorption.js` 有 159 张卡、`assets/concepts.js` 有 32 个概念；`README.md:22-23,105-106`、`docs/PRD.md:18`、`docs/MIGRATION.md:18` 仍为 83/5，`data/content-audit-data.json:2-5` 与 `docs/CONTENT_AUDIT.md:14-15` 为 487/47，`interpretations.html:31-33` 为 487/47，`concepts.html:33` 为 5，`scripts/test-pixel.py:13` 断言 `.obs-card` 83 条。
- **影响：** P0 盘点、测试和课程规模决策会以错误计数为前提；`interpretations.html` 静态首屏与运行后数字不一致；后续 PR 的验收极易误判。
- **建议：** 只从 `assets/` 计算计数；页面初始值和测试断言由构建或测试读取同一数据源；`README`/`PRD`/`CONTENT_AUDIT` 由脚本生成或至少在 CI 校验。不要用「看起来合理」的旧数字。
- **验收：** 运行只读统计脚本，得到 849/159/32；文档、测试和页面静态值全部与之一致；另加一条「四问有吸收卡的数量」断言。对应 P1/P6。

### ATLAS-008 ★ 四问 ID 非全局唯一；DOM 锚点重复

- **证据（已验证）：** `assets/observations.js` 849 行只有 525 个唯一 `id`；57 个 id 重复、多出 324 行；`obs-1` 出现 10 次（如 `assets/observations.js:148,922,1012,1498,3298,...`），`obs-11` 也在多个渠道各出现（O02 与 O09 的样本即是）。`assets/pixel/interpretations-page.js:49` 用 `el.id = 'o-' + o.id`；同一 DOM 片段中会生成重复 `id`。
- **影响：** 深链、锚点、从吸收卡/课程回指四问、后续版本化提案都不可靠；P1 的「稳定 ID」目标无法在现有结构上直接实现。
- **建议：** 引入全局稳定 ID（例如 `日期-来源-内容哈希` 或 `source+slug`），保留旧 `id` 作为别名；在生成物中把 `o-{id}` 改为唯一 ID 并保留旧锚点重定向/兼容表。P4 的修改提案引用稳定 ID。
- **验收：** 849 条有唯一 ID；`document.querySelectorAll('[id]')` 无重复（至少 interpretations 页）；旧的 `#o-obs-1` 不 404 或有明确兼容页；吸收卡仍可按 URL 定位四问。对应 P1。

### ATLAS-010 ★ Action Chunking 把单一执行方式写成通用定义；ACT 证据/链接缺失

- **证据（已验证）：** 见 §5 与 §5.1；`knowledge/concepts/action-chunk.json:6,10,54,76`；`assets/pixel/concepts-detail-data.js:7,11,64`；`assets/concepts.js:26` 的 `library/vla/act.html` 缺失（404）；概念证据只有 π0/π0.5/GR00T。
- **影响：** 读者会以为「动作块 = 块内开环、只能到块边界才反应」，与 ACT 的实际推理（每步重查 + temporal ensemble）不符；也造成与 `diffusion-policy` 页的 Tₐ 滚动执行说明冲突。P2 的「能解释预测与执行长度差异」无法达成。
- **建议：** 按 §5.4 改写；补 ACT 证据；修复/替换链接；在自测中加入执行长度题。所有通道共用同一组变量（k / Tₚ / Tₐ / 重查频率）。
- **验收：** 页面出现三个量的区分；ACT 原论文可追溯；链接 200；自测答案与 ACT 原文一致。对应 P2/P4。

### ATLAS-011 ★ 来源可得性与证据等级不可见

- **证据（已验证）：** 255/849 四问与 34/159 卡有 `status=ok` 文本；`data/contents.json` 369 ok / 789 blocked；445/849 的 basis 含截断、59 标题-only；`assets/absorption.js` 中 78 张卡自述 `content 为空`、76 张「仅依据摘要」、108 张提到截断。53 条 `confidence=high` 中有 15 条在 `contents.json` 中没有 ok 条目（并非都因 8k/12k 截断）；页面展示 `basis` 与 `confidence`（`assets/pixel/interpretations-page.js:54`）与 `已吸收/待吸收`（`:62`），但没有可筛选/可聚合的 evidence grade；`已吸收` 只等于有卡。
- **影响：** 「已吸收」被误读为「已核实」；abstract-only/title-only 卡会进入概念页和课程候选；高 confidence 缺少可解释依据。
- **建议：** 给四问和吸收卡增加结构化字段：`source_status`（full/abstract/title）、`extract_limit/truncated`、`evidence_grade`（一手全文/摘要/仅标题）、`source_type`（论文/官方/媒体/厂商/社区）；UI 显示 chip。只有一手全文且引文匹配的条目标「V」；摘要级最多标「待复核」。吸收卡没有全文时不得自动升级为「已核实」。
- **验收：** 新 schema 可导出并覆盖 849/159 条；页面可按证据等级筛选；title-only 卡不再显示为已核实；`confidence=high` 与 evidence_grade 的冲突列为 0（或有明示原因）。对应 P1/P3/P4。

### ATLAS-012 ▲ `knowledge` 中的推断/常识被当作来源事实

- **证据（已验证/推断混合）：** `knowledge` 每条约 3 条（849×3=2547 条）；O04 的三条是泛化定义（「VLA=…」「模型复杂度与数据规模权衡」），公开摘要只支持「deliberately simple VLA / 2.4B / ImageAct」；O11/O13 的 basis 为仅标题，却给出「RSI 关注生成-筛选-再训练闭环」「人才流动是技术路线选择的风向标」等判断；O35 仅有标题/互动数，相关字段仍是「VLA 把视觉-语言表征接到动作输出」。A23 自述仅标题，却已锚定 `vla`。
- **影响：** 四问的「知识增量」被下降为通用常识，用户无法区分「论文说了」和「审计者/模型推断」。
- **建议：** schema 拆成 `stated_facts`（每条带引文或位置）与 `inferences`（标推断者和条件）；`knowledge` 中无声明的条目移入推断；标题-only 条目不自动生成知识结论。UI 上给推断加可见标记。
- **验收：** 任意抽 20 条，`stated_facts` 均可回到原文片段；`inferences` 不再混在事实字段；抽查 0 条标题-only 产生事实断言。对应 P1/P4。

### ATLAS-013 ▲ 离题内容进入具身知识库，且缺 relevance 筛选

- **证据（已验证文本；相关性判定为推断）：** 样本中 O12（影评，`assets/observations.js:2618-2619`）、O15（IBM AIX，`:4814-4815`）、O26（AI 副业，`:10520-10521`）、O29（电商观点，`:11636-11637`）明显离题；另有 O02/O03/O16/O19/O20/O33 等通用 AI 条目。`assets/pixel/interpretations-page.js:34-35` 只有渠道与 `onlyAbs` 过滤，`assets/pixel/page-feed.js:18-19` 却有 `related` 过滤。
- **影响：** 学习路径「看差异」会混入与具身无关的条目；吸收卡中如 A08 把人才新闻锚到 `world-model`，稀释了概念页。
- **建议：** 增加 `embodied_relevance`（related/adjacent/unrelated）字段；默认视图或「具身相关」chip 与 feed 一致；保留 `/interpretations.html?all=1` 或「全部」查看，不删除既有内容；对已离题条目降权、重生成或移出。锚定技术概念时要求至少一个可落到技术主张的句子。
- **验收：** 默认/具身视图不显示 O12/O15/O26/O29 类条目；全部视图仍可访问旧链接；A08 类产业新闻不再支撑技术概念结论。对应 P3/P6。

### ATLAS-014 ▲ 抽取截断与「全文」表述矛盾

- **证据（已验证）：** `scripts/fetch-content.py:68` 返回 GitHub README 的 `[:8000]`，`:94` 写入 `text[:12000]`；本地存储中 49 个文件恰为 8000 字符、21 个恰为 12000 字符；21 个索引条目的 `chars > 12000`。A21（引文见 `assets/absorption.js:934`）称「依据正文全文（该条正文约 8000 字符…）」；O20/O24/O27/O34 也是 8000 字符截断。**并且**生成阶段再截断：`scripts/observe-queue.mjs:33` 只把正文的前 1200 字符送入提示词，`scripts/absorb-queue.mjs:24` 只送 900 字符；本报告复算 833/849 四问、159/159 吸收卡处于摘要/截断状态（与 04/09 同口径）。因此即使存储文本是完整的，也不能假定模型读到了完整内容。
- **影响：** 吸收卡可能没看到后文的关键限制/数据；媒体或插件被误称为「全文」；证据门控失真。
- **建议：** 记录 `truncated`、`source_chars`、`extract_limit`；在卡片的 evidence 与 UI 中明示「抽取片段」；能取得全文的条目重取；不能取得的标为「部分文本」。不要把「chars=8000」当作者原文长度。
- **验收：** 所有存储条目有 `truncated` 字段；卡片不再把截断文本称为全文；A21 等卡片的措辞修正。对应 P3/P4。

### ATLAS-015 ▲ 卡片间用序号互引，同一工作存在重复卡

- **证据（已验证）：** `assets/absorption.js` 中有 8 处「第 N 条」式引用（如 `:649`「与第 6 条同文（arXiv 2612.11656）」、`:360-364`「与第 13 条是同一篇论文的 HF 版…两条应视为一条」）；arXiv/HF 同文两张卡（`assets/absorption.js:1280` 与 `:1366`，A18 自述重复）；卡片没有稳定的 card ID，键是 URL。
- **影响：** 同一工作可能重复计数、重复吸收；「第 N 条」依赖生成顺序，重构/增删后会失效；P4 的「重复」样例无法稳定引用。
- **建议：** 引入 `work_id`（如 arXiv 号）和 card/claim ID；以 canonical work 聚合卡片，重复 URL 显示为同一工作的不同来源；废弃序号引用，改用 ID/URL。
- **验收：** 同一 work 的 arXiv/HF 版本聚合到一个 canonical work；所有跨卡引用都是 ID/URL；索引统计不再把重复工作当两个来源。对应 P1/P3。

### ATLAS-016 ▲ 来源类型标签不准确/缺失

- **证据（已验证）：** A04（引文见 `assets/absorption.js:212`）把基准团队公布的榜单写成「第三方跑分，非本文自评」；原文为「Mind2Act World此前公布的榜单」。A21 的 `evidence` 引用厂商 README 的自述，但未标「厂商自称」；A06 使用公司获奖/产线报道作为部署证据（可作案例，但不是独立评测）。A04 其余数字确实与文本一致。
- **影响：** 读者会高估独立性，把厂商自述/榜单转述当第三方验证。
- **建议：** 给每条证据增加 `source_type`（peer reviewed / arXiv / benchmark leaderboard / official vendor / independent media / community）与 `independent` 字段；A04 的措辞改为「基准团队公布的榜单（非独立复现）」；厂商自述显式标注；没有独立验证的结果不得写「第三方」。
- **验收：** 抽检 24 张卡的 `source_type` 与 evidence 文本一致；所有「第三方」字样只用于确有独立复现的来源。对应 P4。

## 7. 限制与未核实范围

- **抽样而不是普查。** 只逐条读了 36 条四问和 24 张吸收卡；全量统计（849/159/255/34 等）是脚本复算，其余 813 条四问和 135 张卡未逐条审读。
- **原文可见性。** 本地完整文本不在基线提交内，只来自相邻工作区；相邻工作区与基线不是同一 commit，但 369 个文件名与 `data/contents.json` 全部匹配。未发现缺失文件；但内容可能已经更新。所有没有存储文本的条目只按标题/摘要/站内页判断，标为 U；公开页面可达与否未逐条抓取（只抽查了 §3.3 的 5 个地址）。
- **「已验证」的边界。** 本报告的 V 只到「与本次可读文本一致」，不包含独立实验复现、同行评审、第三方认证，也不表示生成时提示词看到了同样的文本（提示词另受 1200/900 字符切片限制）。吸收卡中的厂商自评/作者自报已在 §4/§5 与逐条表中标注；不要把 V 读成「结论正确」。
- **元数据质量。** 日期有 130 条英文格式；`confidence` 字段是生成时自评，本报告未重新校准；`basis` 中「截断」的判定是字符串匹配，可能漏掉其他未标明的截断。相关性分类（C/P/X）是人工推断，未做用户测试或编码者间一致性检验。
- **没有执行生产任务。** 未抓取、未写库、未运行 obs:merge/absorb:merge/build-data-json/pack-site/bump-meta/daily-update，未提交或推送。P1–P6 的修订见 `08-refactoring-roadmap.md`；本文件的修复建议均未实施。
- **浏览器运行环境。** 使用本地 `python3 -m http.server`（127.0.0.1:8141）与 headless Chromium/Playwright；测试页面为本地静态副本，不是线上站点。线上部署版本/缓存可能与基线不同，未验证。
- **未核实项示例：** π0 的实际执行 horizon；ACT 的 chunk size 具体数值；A01、A09–A19 等 12 张只有摘要的吸收卡的具体数字与对照设置；O04/O22 除公开摘要外的全文。它们均保持 U，不作为已核实结论。
- **存储文本不等于论文全文：** 即使 `status=ok`，arXiv 条目在 `scripts/fetch-content.py:47-52` 只取 API 摘要；因此本报告把「有存储文本」与「有论文全文」严格分开，后者本样本中没有可确认的条目（站内页面和媒体正文是另一类文本）。这与 02 号审计的发现一致；未在本次重跑抽取器。
- **提示词可见性：** 833/849 与 159/159 由本报告按 `contents.json` 的 `chars` 与 1200/900 阈值复算，与 04/09 号审计一致；本次未重跑 `observe-queue`/`absorb-queue`，只核对了它们当前的切片代码（`observe-queue.mjs:21,33`、`absorb-queue.mjs:20,24`）。历史批次是否都使用同一上限，未核实。

---

### 附录 A：四问样本（O01–O36）

| # | 记录 id | 渠道 | 日期 | 原文 | basis | 链接 |
|---|---|---|---|---|---|---|
| O01 | `obs-25` | 论文 | 2026-11-22 | E | arXiv 摘要 | [原文](https://huggingface.co/papers/2611.30025) |
| O02 | `obs-11` | 模型 | 2026-11-24 | E | HuggingFace 论文摘要（截断于 requi） | [原文](https://huggingface.co/papers/2611.38050) |
| O03 | `obs-35` | 模型 | 2026-11-25 | E | HuggingFace 摘要（截断于 “biases, w”） | [原文](https://huggingface.co/papers/2611.36705) |
| O04 | `obs-2` | 论文 | 2026-11-27 | E | arXiv 标题与摘要开头（摘要截断） | [原文](http://arxiv.org/abs/2611.37948v1) |
| O05 | `obs-90` | 社区 | 2026-11-27 | E | Dev.to 摘要 | [原文](https://dev.to/gde/thinking-on-constrained-deployments-gemma-e4b-on-4gb-1650-2cc6) |
| O06 | `pi0-flow` | 站内 | 2026-11-28 | L | 论文页 | [原文](../../../library/vla/pi0.html) |
| O07 | `obs-96` | 简报 | Mon, 30 Nov 2026 | E | agents-radar 简报摘要（英文版） | [原文](https://duanyytop.github.io/agents-radar/#2026-11-30/ai-infra-en) |
| O08 | `obs-17` | 模型 | 2026-11-30 | E | HuggingFace 摘要（截断于 “LLM a…”） | [原文](https://huggingface.co/papers/2612.02599) |
| O09 | `obs-11` | 论文 | 2026-11-30 | F | 正文 | [原文](https://zhuyun97.github.io/embodied-ai-learning/wam/papers/qwen-robotworld) |
| O10 | `obs-1` | 论文 | 2026-12-01 | E | arXiv 摘要（截断于 “Combining them”） | [原文](http://arxiv.org/abs/2612.02446v1) |
| O11 | `obs-78` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/D1dr2tq4DwMTFrjBb9nPgA) |
| O12 | `obs-63` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/XcaaoTZVA7SbwpR-v-um5Q) |
| O13 | `obs-71` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/stu5MMslo6GH64IyW0stVw) |
| O14 | `obs-12` | 论文 | 2026-12-02 | E | arXiv 摘要（截断于 “We com”） | [原文](http://arxiv.org/abs/2612.04208v1) |
| O15 | `obs-42` | 社区 | 2026-12-02 | F | 博客正文摘录 | [原文](https://virtuallyfun.com/2026/12/02/ibm-aix-5l-for-itanium-ia64-project-monterey-on-qemu-w-cde-and-networking/) |
| O16 | `obs-454` | 模型 | 2026-12-03 | E | HuggingFace 论文摘要（截断） | [原文](https://huggingface.co/papers/2612.07857) |
| O17 | `obs-51` | 简报 | Fri, 04 Dec 2026 | E | agents-radar 日报摘要（截断） | [原文](https://duanyytop.github.io/agents-radar/#2026-12-04/ai-agents-en) |
| O18 | `obs-20` | 简报 | Sat, 05 Dec 2026 | E | agents-radar 日报摘要（截断） | [原文](https://duanyytop.github.io/agents-radar/#2026-12-05/ai-infra) |
| O19 | `obs-13` | 社区 | 2026-12-05 | F | GitHub README / Show HN 正文 | [原文](https://github.com/nichochar/ari) |
| O20 | `obs-38` | 代码 | 2026-12-05 | F* | GitHub README 摘录 | [原文](https://github.com/thesysdev/openui) |
| O21 | `obs-503` | 模型 | 2026-12-06 | E | HuggingFace 摘要（截断） | [原文](https://huggingface.co/papers/2612.11715) |
| O22 | `obs-500` | 论文 | 2026-12-07 | E | arXiv 摘要（截断） | [原文](http://arxiv.org/abs/2612.11564v1) |
| O23 | `obs-621` | 模型 | 2026-12-07 | E | HuggingFace 摘要（截断）+ 标题 | [原文](https://huggingface.co/papers/2612.14093) |
| O24 | `obs-527` | 代码 | 2026-12-09 | F* | GitHub README 摘录（课程定位与入口） | [原文](https://github.com/rohitg00/ai-engineering-from-scratch) |
| O25 | `obs-683` | 模型 | 2026-12-09 | E | HuggingFace Daily 摘要（截断）+ 标题 | [原文](https://huggingface.co/papers/2612.16851) |
| O26 | `obs-585` | 代码 | 2026-12-10 | F | GitHub README 摘录（经验性内容） | [原文](https://github.com/XiaomingX/ai-money-maker-handbook) |
| O27 | `obs-579` | 代码 | 2026-12-10 | F* | GitHub README 摘录（仅入口信息） | [原文](https://github.com/hindsightai/hindsight) |
| O28 | `obs-814` | 模型 | 2026-12-10 | E | HuggingFace 摘要（截断）+ 标题 | [原文](https://huggingface.co/papers/2612.17933) |
| O29 | `obs-647` | 社区 | 2026-12-10 | F | 博客正文摘录 | [原文](https://storerouter.ai/blog/on-agentic-commerce) |
| O30 | `obs-755` | 论文 | 2026-12-11 | E | arXiv 摘要（截断）+ 标题 | [原文](http://arxiv.org/abs/2612.18951v1) |
| O31 | `obs-704` | 简报 | Fri, 11 Dec 2026 | E | agents-radar 简报摘要 | [原文](https://duanyytop.github.io/agents-radar/#2026-12-11/ai-infra) |
| O32 | `obs-707` | 简报 | Fri, 11 Dec 2026 | E | agents-radar 简报摘要（英文版） | [原文](https://duanyytop.github.io/agents-radar/#2026-12-11/ai-web-en) |
| O33 | `obs-697` | 社区 | 2026-12-11 | F* | 产品博客正文摘录 | [原文](https://obscurify.ai/blog/unlinkable_inference) |
| O34 | `obs-714` | 社区 | 2026-12-12 | F* | GitHub README 摘录（截断）+ 标题 | [原文](https://github.com/WIM-Corporation/PLEM) |
| O35 | `obs-694` | 小红书 | 2026-12-12 | F | 仅标题（摘要为互动数，正文为页面样板） | [原文](https://www.xiaohongshu.com/explore/6b0ff51400000000230384b1) |
| O36 | `obs-803` | 论文 | 2026-12-14 | E | arXiv 摘要（截断）+ 标题 | [原文](http://arxiv.org/abs/2612.22905v1) |

### 附录 B：吸收卡样本（A01–A24）

| # | 对应四问 id | 渠道 | 日期 | 原文 | basis | 链接 |
|---|---|---|---|---|---|---|
| A01 | `obs-22` | 模型 | 2026-11-23 | E | HuggingFace 摘要（截断于 “models s…”） | [原文](https://huggingface.co/papers/2611.33145) |
| A02 | `helix-dual` | 站内 | 2026-11-28 | L | 论文页 | [原文](../../../library/vla/helix.html) |
| A03 | `pi0-flow` | 站内 | 2026-11-28 | L | 论文页 | [原文](../../../library/vla/pi0.html) |
| A04 | `obs-23` | 论文 | 2026-11-30 | F | 正文 | [原文](https://mp.weixin.qq.com/s/uKo7wEX0B-05bA5CEwM6CQ) |
| A05 | `obs-4` | 论文 | 2026-11-30 | F | 正文 | [原文](https://zhuyun97.github.io/embodied-ai-learning/vla/papers/rl-token) |
| A06 | `obs-70` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/3JXbstmwkkbFQKkKpJDH4g) |
| A07 | `obs-81` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/V2rrFi07rvjAUARjk8yVlw) |
| A08 | `obs-71` | 公众号 | 2026-12-01 | F | 标题（摘要仅含公众号名） | [原文](https://mp.weixin.qq.com/s/stu5MMslo6GH64IyW0stVw) |
| A09 | `obs-3` | 论文 | 2026-12-03 | E | arXiv 摘要（截断于 “cross-embodiment, object-aware……”） | [原文](http://arxiv.org/abs/2612.06306v1) |
| A10 | `obs-520` | 模型 | 2026-12-04 | E | HuggingFace 摘要（截断） | [原文](https://huggingface.co/papers/2612.08887) |
| A11 | `obs-509` | 模型 | 2026-12-06 | E | HuggingFace 摘要（截断） | [原文](https://huggingface.co/papers/2612.11656) |
| A12 | `obs-495` | 论文 | 2026-12-07 | E | arXiv 摘要（截断） | [原文](http://arxiv.org/abs/2612.11634v1) |
| A13 | `obs-490` | 论文 | 2026-12-07 | E | arXiv 摘要（截断） | [原文](http://arxiv.org/abs/2612.11705v1) |
| A14 | `obs-559` | 模型 | 2026-12-07 | E | Hugging Face 论文摘要（含结论句） | [原文](https://huggingface.co/papers/2612.12957) |
| A15 | `obs-554` | 论文 | 2026-12-08 | E | arXiv 摘要（截断）+ 标题 | [原文](http://arxiv.org/abs/2612.13518v1) |
| A16 | `obs-631` | 模型 | 2026-12-08 | E | HuggingFace 摘要（截断）+ 标题 | [原文](https://huggingface.co/papers/2612.14607) |
| A17 | `obs-673` | 模型 | 2026-12-09 | E | HuggingFace Daily 摘要 + 标题 | [原文](https://huggingface.co/papers/2612.16508) |
| A18 | `obs-679` | 模型 | 2026-12-09 | E | HuggingFace Daily 摘要（截断）+ 标题 | [原文](https://huggingface.co/papers/2612.17132) |
| A19 | `obs-656` | 论文 | 2026-12-10 | E | arXiv 摘要（截断）+ 标题 | [原文](http://arxiv.org/abs/2612.17317v1) |
| A20 | `obs-648` | 社区 | 2026-12-10 | F* | 博客正文摘录 | [原文](https://dorcohen.dev/posts/from-neurons-to-notes/) |
| A21 | `obs-579` | 代码 | 2026-12-10 | F* | GitHub README 摘录（仅入口信息） | [原文](https://github.com/hindsightai/hindsight) |
| A22 | `obs-645` | 社区 | 2026-12-10 | F* | Sola 文章正文摘录 | [原文](https://www.sola.ai/articles/world-model-generator) |
| A23 | `obs-694` | 小红书 | 2026-12-12 | F | 仅标题（摘要为互动数，正文为页面样板） | [原文](https://www.xiaohongshu.com/explore/6b0ff51400000000230384b1) |
| A24 | `obs-795` | 社区 | 2026-12-14 | F | 产品页摘录（截断）+ 标题 | [原文](https://mayday-bench.ai/) |

> 注：O35 与 A23 的记录 URL 带分享查询串（含 `xsec_token` 参数），本报告省略查询串；核对时请以 `assets/observations.js` / `assets/absorption.js` 中的原值为准，不把该查询串当作公开证据。

## 附录 C：固定种子抽样脚本

以下脚本即本轮实际使用的选样实现（只读读取仓库文件，写 `/tmp`）。先导出概念层：

```bash
cd /develop/IDEA/Research/atlas-p0
node - <<'NODE'
const fs=require('fs');const w={};new Function('window',fs.readFileSync('assets/concepts.js','utf8'))(w);
fs.writeFileSync('/tmp/atlas_concepts.json',JSON.stringify(w.EA_CONCEPTS,null,1));
NODE
```

再运行 Python 脚本（与本轮一致；输出写到 `/tmp/atlas_sample.json`）：

```python
import json, re, random
from collections import Counter, defaultdict
from datetime import datetime
from math import floor
SEED = 20261216
ROOT='/develop/IDEA/Research/atlas-p0'
def load_js(path,var):
    s=open(path).read(); s=re.sub(r'^.*?'+re.escape(var)+r'\s*=\s*','',s,count=1,flags=re.S).rstrip().rstrip(';'); return json.loads(s)
obs=load_js(f'{ROOT}/assets/observations.js','window.EA_OBS')
ab=load_js(f'{ROOT}/assets/absorption.js','window.EA_ABSORB')
con=json.load(open('/tmp/atlas_concepts.json'))
cont=json.load(open(f'{ROOT}/data/contents.json'))
lay={c['id']:c['layer'] for c in con}
def pdate(d):
    return datetime.strptime(d,'%Y-%m-%d').date() if re.match(r'^\d{4}-\d\d-\d\d$',d) else datetime.strptime(d,'%a, %d %b %Y').date()
def bucket(d):
    if d < datetime.strptime('2026-12-01','%Y-%m-%d').date(): return 'A-pre1201'
    if d < datetime.strptime('2026-12-09','%Y-%m-%d').date(): return 'B-1201to08'
    return 'C-1209to16'
for o in obs:
    o['_d']=pdate(o['date']); o['_b']=bucket(o['_d'])
    o['_abs']=o['url'] in ab
    c=cont.get(o['url'])
    o['_full']= bool(c and c.get('status')=='ok')
    o['_chars']= (c or {}).get('chars', 0)
    o['_excerpt']= bool((c or {}).get('excerpt'))
    o['_stratum']=(o['channel'],o['_b'],'已吸收' if o['_abs'] else '待吸收')
bymap={o['url']:o for o in obs}
for u,a in ab.items():
    o=bymap[u]
    primary=a['anchor'][0] if a['anchor'] else None
    key=(o['channel'],lay.get(primary,'unknown'))
    a['_obs']=o; a['_url']=u; a['_stratum']=key

def allocate(cells, total):
    # cells: Counter stratum -> available
    keys=sorted(cells)
    alloc={k:1 for k in keys}
    rem=total-len(keys)
    weights={k:max(0,cells[k]-1) for k in keys}
    sw=sum(weights.values())
    if rem>0 and sw:
        raw={k:rem*weights[k]/sw for k in keys}
        add={k:floor(raw[k]) for k in keys}
        left=rem-sum(add.values())
        for k in sorted(keys, key=lambda k: (raw[k]-floor(raw[k]), k), reverse=True):
            if left<=0: break
            if alloc[k]+add[k] < cells[k]:
                add[k]+=1; left-=1
        for k in keys: alloc[k]+=add[k]
    # cap
    for k in keys: alloc[k]=min(alloc[k], cells[k])
    # fix shortfall
    while sum(alloc.values())<total:
        cand=[k for k in keys if alloc[k]<cells[k]]
        if not cand: break
        k=max(cand, key=lambda k: cells[k]-alloc[k])
        alloc[k]+=1
    while sum(alloc.values())>total:
        cand=[k for k in keys if alloc[k]>1]
        if not cand: break
        k=max(cand, key=lambda k: alloc[k])
        alloc[k]-=1
    return alloc

# observation sample
cells=Counter(o['_stratum'] for o in obs)
alloc=allocate(cells, 36)
obs_sample=[]
for k in sorted(alloc):
    pool=[o for o in obs if o['_stratum']==k]
    rng=random.Random(f'{SEED}|obs|{k}')
    obs_sample += rng.sample(pool, alloc[k])
obs_sample.sort(key=lambda o:(o['_d'], o['url']))
# absorption sample
cells2=Counter(a['_stratum'] for a in ab.values())
alloc2=allocate(cells2, 24)
abs_sample=[]
for k in sorted(alloc2):
    pool=[a for a in ab.values() if a['_stratum']==k]
    rng=random.Random(f'{SEED}|abs|{k}')
    abs_sample += rng.sample(pool, alloc2[k])
abs_sample.sort(key=lambda a:(a['_obs']['_d'], a['_url']))

out={'seed':SEED,'obs_population':len(obs),'abs_population':len(ab),
     'obs_alloc':{ ' | '.join(k):v for k,v in sorted(alloc.items())},
     'abs_alloc':{ ' | '.join(k):v for k,v in sorted(alloc2.items())},
     'obs_sample':obs_sample,'abs_sample':abs_sample}
def clean(x):
    if isinstance(x, dict): return {k:clean(v) for k,v in x.items() if k!='_d'}
    if isinstance(x, list): return [clean(v) for v in x]
    return x
json.dump(clean(out), open('/tmp/atlas_sample.json','w'), ensure_ascii=False, indent=1)
print('obs sample',len(obs_sample),'abs sample',len(abs_sample))
print('obs channels',Counter(o['channel'] for o in obs_sample))
print('obs time',Counter(o['_b'] for o in obs_sample))
print('obs absorbed',Counter(o['_abs'] for o in obs_sample))
print('obs fulltext',Counter(o['_full'] for o in obs_sample))
print('abs channels',Counter(a['_obs']['channel'] for a in abs_sample))
print('abs layers',Counter(a['_stratum'][1] for a in abs_sample))
print('abs fulltext',Counter(a['_obs']['_full'] for a in abs_sample))
# overlap
obsurls={o['url'] for o in obs_sample}; aburls={a['_url'] for a in abs_sample}
print('sample overlap urls',len(obsurls&aburls), sorted(obsurls&aburls))
print('obs absorbed in sample',sum(1 for o in obs_sample if o['_abs']))
```

脚本中 `ROOT` 指向审计工作区；`allocate()` 先每层取 1，再按剩余规模用最大余数法分配，层内用固定种子的 `random.Random`。
