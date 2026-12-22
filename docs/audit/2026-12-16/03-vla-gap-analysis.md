# 03 VLA 十维覆盖矩阵与缺口分析

**审计截点**：2026-12-16（Asia/Shanghai）
**仓库 / 分支 / 基线**：`github.com/howe12/embodied-ai-atlas` / `audit/atlas-p0` / `d39ca4d8048a8d0b4f83edf01af5764eba628f6c`
**矩阵明细**：`docs/audit/2026-12-16/03-vla-coverage-matrix.csv`（59 行 × 10 维，每格一个状态 + 匹配证据词）

## 0. 结论（先看）

1. **覆盖范围**：`assets/papers.js` 的 VLA 索引 55 条 + `library/vla/` 中 4 个已有四问/吸收但未进入索引的 VLA 研究/方法页（`faster`、`knowledge-insulation`、`predictive-vla`、`rl-token`），共 59 行。类型：44 个 VLA 模型、14 个相关基础方法/组件、1 个分析页。`library/vla` 的另外 22 个页是资源/专题/术语页，不是 VLA 条目，未纳入十维矩阵。
2. **最强的是动作生成与动作空间**：分别有 51/59、49/59 行在页面中找到具体描述；带明确编号、维度、离散/连续、动作头方法的证据较多。
3. **最弱的是部署与执行**：只有 33/59 行找到部署/时延/硬件/量化等具体证据；24 行仅出现“实时/真机/部署”等词，没有可核对数值或平台说明。`g3vla` 在这一维为未知。
4. **“视觉语言编码”与“观测”是第二薄弱层**：视觉语言编码 8 行未知、7 行仅提及；观测 4 行未知、12 行仅提及。未知集中在短页（`insight` 764 字符、`space` 633、`g3vla` 759、`svp-il` 770、`road-vla` 978 等）。这些是镜像页深度不足，不等于原论文没有该信息。
5. **需要人工复核方向性的一个已知情况**：`openvla` 的“时间建模”被判为有证据，证据词是页面“局限与争议”中的“不支持动作分块(action chunking)”。因此本矩阵的“有证据”只表示**页面谈到了这个维度**，不表示该模型在该维度“做得好”；方向必须读原文。抽检中还修正过将 `MemoryVLA` 的“Memory”、把动作 token 的“量化成 token”当作部署量化/记忆机制等误配。

## 1. 范围、类型与判定口径

### 1.1 条目范围

| 范围 | 数量 | 说明 |
|---|---:|---|
| `papers.js.vla` | 55 | 站点明确列为 VLA 的论文条目 |
| `library/vla` 未进入 `papers.js` 的 VLA 研究/方法页 | 4 | 已有 observations/吸收卡：`faster`、`knowledge-insulation`、`predictive-vla`、`rl-token` |
| **矩阵总行数** | **59** | CSV 第 7 列 `scope` 标明来源 |
| 不纳入的 `library/vla` 页 | 22 | 资源/专题/术语页；`library/vla` 共 81 页，55 个索引条目 + 4 个补入 + 22 个不纳入 |

类型（来自页面自述与主题，而不是仅凭名称）：

- **VLA 模型 44**：在页面中自述为 VLA 模型的条目（如 `rt2`、`openvla`、`pi0-fast`、`spatialvla`、`pi0`、`pi05` 等；完整清单看 CSV 的 `type` 列）。
- **相关基础方法 14**：`rt1`（页面明言“还不是 VLA”，但建立了离散 token 路线）、`diffusion-policy`（页面明言不是 VLA）、`octo`（通用策略/扩散策略底座）、`x-tokenizer`（动作分词器）、`space`（跨本体动作表示）、`learning-action-priors`（动作先验）、`steerable-policies`、`svp-il`、`robovlms`（系统实证）、`action-controlnet`（执行控制层）、`supervise-what-survives`（训练监督）、`faster`（推理调度）、`knowledge-insulation`（训练配方）、`rl-token`（在线 RL 后训练）。
- **分析页 1**：`predictive-vla`（世界模型作策略的专题/综述页，不是单一模型）。它的 10 维均标“不适用”。

**不适用**由结构性原因判定：`diffusion-policy` 的“视觉语言编码”因页面明确“没有语言大模型主干”而标不适用；其余行不因“没找到”而标不适用，只标未知。

### 1.2 状态定义

| 状态 | 判定 |
|---|---|
| 有证据 | 页面正文存在该维度的具体陈述（命名模块、动作表示、数据/训练阶段、基准或具体指标、时延/硬件等）；证据词可回指到 CSV 的匹配词 |
| 仅提及 | 只出现该维度的一般词（如“视觉”“动作”“实时”“训练”），没有足够技术信息 |
| 未知 | 页面正文没有可定位到该维度的陈述；**只代表站内页未提供，不代表原论文没有** |
| 不适用 | 该条目在结构上不属于此维度（例如非 VLA 方法没有语言编码、分析页不是模型） |

方向不编码：一个维度“有证据”既可能是方法陈述，也可能是限制陈述（见 §0 第 5 条的 `openvla` 例子）。

## 2. 抽取方法

- 对 59 个页面的 `library/vla/<slug>.html` 读取 `<article class="paper-legacy library-article">`（没有时回退 `<article>`），去掉 `script/style` 和 MathJax 的 `mjx-assistive-mml`，抽取可见正文。正文包含 TL;DR、方法、实验、局限与来源。
- 对每个维度使用“强模式/弱模式”两档正则。命中强模式 → 有证据；否则命中弱模式 → 仅提及；都不命中 → 未知。`不适用` 由条目类型/页面明确声明覆盖（仅 2 个单元格：Diffusion Policy 的视觉语言编码，以及分析页全行）。
- 匹配词保存在 CSV 最后一列，便于抽查上下文。
- 本报告不是全量人工逐格判读。对若干条目的证据词与页面上下文做了抽检，并收紧了规则（例如 `MemoryVLA` 的 Memory、动作 token 的“量化”、问题段落的“控制频率”、专家自评的“专家”等泛化词误配）；仍可能有类似噪声。规则模式见附录 A。
- 条目类型来自页面自述/明确的主题（如页面写“还不是 VLA”“不是新模型”）；没有按模型名称推断技术属性。

## 3. 矩阵结果概览

### 3.1 十维分布（59 行）

| 维度 | 有证据 | 仅提及 | 未知 | 不适用 |
|---|---:|---:|---:|---:|
| 任务 | 45 | 12 | 1 | 1 |
| 观测 | 42 | 12 | 4 | 1 |
| 视觉语言编码 | 42 | 7 | 8 | 2 |
| 动作空间 | 49 | 6 | 3 | 1 |
| 动作生成 | 51 | 2 | 5 | 1 |
| 时间建模 | 46 | 12 | 0 | 1 |
| 架构 | 46 | 10 | 2 | 1 |
| 数据与训练 | 49 | 8 | 1 | 1 |
| 泛化与评测 | 48 | 7 | 3 | 1 |
| 部署与执行 | 33 | 24 | 1 | 1 |

注：不适用列中的 1（或视觉语言编码的 2）包含 `predictive-vla` 全行；视觉语言编码的另一个不适用是 `diffusion-policy`。

### 3.2 “完全未找到”分布

有至少一个未知维度的条目共 13/59 个：`wolf-vla`、`space`、`insight`、`svp-il`、`simplevla-rl`、`gigabrain-05m`、`g3vla`、`supervise-what-survives`、`force-vla`、`road-vla`、`reflective-vla`、`action-controlnet`、`rl-token`。

按维度看未知条目：

- **视觉语言编码（8）**：`wolf-vla`、`space`、`gigabrain-05m`、`g3vla`、`force-vla`、`road-vla`、`reflective-vla`、`action-controlnet`。
- **观测（4）**：`space`、`insight`、`simplevla-rl`、`rl-token`。
- **动作生成（5）**：`space`、`insight`、`g3vla`、`force-vla`、`road-vla`。
- **动作空间（3）**：`svp-il`、`g3vla`、`road-vla`。
- **泛化与评测（3）**：`insight`、`svp-il`、`supervise-what-survives`。
- **任务/架构/部署与执行等**：任务、部署与执行的未知都指向 `g3vla`；架构未知为 `road-vla`、`reflective-vla`；数据与训练的未知为 `wolf-vla`。

### 3.3 类型差异与短页

- 44 个 VLA 模型平均每行有 8.2 个维度“有证据”；14 个基础方法平均 6.4 个。差异主要伴随页面长度：低覆盖行中既有基础方法，也有 VLA 模型（如 `insight`、`g3vla`、`road-vla`）。
- 以镜像页正文长度与“有证据维度数”对照：识别出的低覆盖行集中在 < 1,300 字符的页面。例如：`insight` 764 字符（0 个有证据、7 个仅提及、3 个未知）、`space` 633（1/6/3）、`svp-il` 770（1/7/2）、`g3vla` 759（2/3/5）、`supervise-what-survives` 626（2/7/1）、`road-vla` 978（2/4/4）、`reflective-vla` 938（2/6/2）。这支持“短页→信息缺口”的推断，不等于因果。
- 对照的长页（如 `pi0`、`rt1`、`diffusion-policy`）在多数维度有证据；但 `pi0` 的部署证据来自页面中的 RTX 4090 推理耗时，不是所有长页都有部署数据。

### 3.4 最薄弱条目（按有证据维度数升序，排除分析页）

| 条目 | 页面 | 类型 | 有证据/仅提及/未知 | 页面正文长度（约） | 主要缺口 |
|---|---|---|---:|---:|---|
| `insight` | `library/vla/insight.html` | VLA 模型 | 0 / 7 / 3 | 764 | 任务、动作空间、动作生成、观测、评测等均无具体细节 |
| `space` | `library/vla/space.html` | 基础方法 | 1 / 6 / 3 | 633 | 观测/视觉语言编码/动作生成未知 |
| `svp-il` | `library/vla/svp-il.html` | 基础方法 | 1 / 7 / 2 | 770 | 观测、动作空间、动作生成、评测无细节 |
| `g3vla` | `library/vla/g3vla.html` | VLA 模型 | 2 / 3 / 5 | 759 | 任务、编码、动作空间、动作生成、部署未知 |
| `supervise-what-survives` | `library/vla/supervise-what-survives.html` | 基础方法 | 2 / 7 / 1 | 626 | 任务/动作空间/时间/部署只有泛词 |
| `road-vla` | `library/vla/road-vla.html` | VLA 模型 | 2 / 4 / 4 | 978 | 视觉语言编码/动作空间/动作生成/任务无细节 |
| `reflective-vla` | `library/vla/reflective-vla.html` | VLA 模型 | 2 / 6 / 2 | 938 | 架构/视觉语言编码无细节 |
| `force-vla` | `library/vla/force-vla.html` | VLA 模型 | 3 / 5 / 2 | 1044 | 观测/编码/动作生成/部署无细节 |
| `wolf-vla` | `library/vla/wolf-vla.html` | VLA 模型 | 4 / 4 / 2 | 772 | 编码/数据/评测等 |
| `learning-action-priors` | `library/vla/learning-action-priors.html` | 基础方法 | 4 / 6 / 0 | 1298 | 无一维“未知”，但多数为泛词，缺具体编码/动作生成/部署信息 |

完整逐格状态见 CSV；上述页面均可在基线 checkout 中直接定位（`library/vla/<slug>.html`），原始论文/项目链接位于各页“来源”节。

## 4. 薄弱环节与证据

1. **部署与执行（最低覆盖）**：33 行有证据、24 行仅提及、1 行未知。仅提及的例子包括 `spatialvla`、`cogact`、`pi05`、`wall-oss`、`go-1`、`pointact`、`qwen-vla`、`memoryvla-plusplus`、`atomicvla` 等；这些页面只出现“实时/真机/部署/推理”的一般词，读者无法从站内确认硬件、时延、吞吐或量化口径。证据入口：`library/vla/spatialvla.html`、`library/vla/pi05.html`、`library/vla/pointact.html` 等（CSV 的“部署与执行”列均为“仅提及”，匹配词在最后一列）。
2. **视觉语言编码**：42 行有证据、7 行仅提及、8 行未知、2 行不适用。仅提及（如 `pi0-fast`、`learning-action-priors`、`insight`、`svp-il`、`atomicvla`、`faster`、`rl-token`）通常只写“VLM”而不写视觉编码器/语言主干；未知的 8 行见 §3.2。证据入口：`library/vla/pi0-fast.html`、`library/vla/insight.html`、`library/vla/gigabrain-05m.html`。
3. **观测**：42 行有证据、12 行仅提及、4 行未知。`space`、`insight`、`simplevla-rl`、`rl-token` 没有可定位的观测模态/相机/本体状态说明。证据入口：`library/vla/space.html`、`library/vla/insight.html`。
4. **任务**：45 行有证据、12 行仅提及、1 行未知。多数页面给出基准或任务名；仅提及为主的行包括 `learning-action-priors`、`gr-dexter`、`space`、`ecot`、`go-1`、`insight`、`svp-il`、`supervise-what-survives`、`force-vla`、`road-vla`、`reflective-vla`、`action-controlnet`；`g3vla` 未知。`rt1` 因页面给出 700+ 条指令而有证据。证据入口：`library/vla/rt1.html`、`library/vla/gr-dexter.html`。
5. **时间建模**：46 行有证据、12 行仅提及、0 行未知。没有未知，但有些“有证据”来自限制陈述（`openvla` 页面：“不支持动作分块(action chunking)”）。证据入口：`library/vla/openvla.html`。
6. **相关基础方法被当作 VLA 看时的缺口**：`space`、`x-tokenizer`、`svp-il`、`learning-action-priors` 等本来只研究动作表示/分词/提示，其“任务、部署、语言编码”矩阵格本就可能是未知或不适用；读者若把它们当完整 VLA 模型比较，会误读缺口。因此报告在 `type` 列分开标注。

## 5. 复算与验证

```bash
cd /develop/IDEA/Research/atlas-p0
git rev-parse HEAD
git branch --show-current
git status --porcelain
```

```bash
# 校验 CSV 行数、类型与各状态计数
python3 - <<'EOF'
import csv,collections
rows=list(csv.DictReader(open('docs/audit/2026-12-16/03-vla-coverage-matrix.csv',encoding='utf-8-sig')))
dims=['任务','观测','视觉语言编码','动作空间','动作生成','时间建模','架构','数据与训练','泛化与评测','部署与执行']
print('rows',len(rows),'types',collections.Counter(r['type'] for r in rows))
for d in dims:
    print(d,dict(collections.Counter(r[d] for r in rows)))
EOF
```

```bash
# 抽检格：定位页面中对应维度的词
grep -n "action chunk\|不支持动作分块" library/vla/openvla.html | head
grep -n "实时\|部署\|延迟" library/vla/insight.html | head
```

页面正文抽取入口：`library/vla/<slug>.html` 中的 `<article class="paper-legacy library-article">`，剔除 `script/style` 与 `mjx-assistive-mml` 后取可见文本；应用附录 A 的强/弱模式得到状态。CSV 的 `page` 列给出目标文件，`逐维证据` 列给出被匹配的关键词。

## 6. 限制

- 矩阵是**页面级文本覆盖**，不是原论文全文审读。`未知` 不能推断原论文缺少该属性；`有证据` 也可能来自限制/对比，而不是方法能力。
- 规则是自动正则，主要处理中英文混合技术词；长页包含相关工作报告、失败案例和局限，存在把旁述误计为方法证据的可能。已抽检并收紧，但未做 590 格全量人工复核；CSV 提供了匹配词以便逐格复核。
- 未打开浏览器核对页面渲染；页面文本来自基线镜像 HTML。
- 未覆盖 WAM 论文、`library/vla` 的 22 个资源/专题页，也未覆盖 `papers.js` 之外的新抓取内容（归档/feed 中未进入论文索引的 VLA 论文不在本矩阵）。4 个未索引研究页（`faster` 等）已作为补充行列明，但其他 2026-12 新论文的 VLA 技术维度不在这 59 行内。

## 附录 A：抽取规则（供复核）

规则与审计脚本使用同一组模式；`?`、`*`、`\b` 为 Python `re` 语义，匹配不区分大小写。强模式中任一命中即“有证据”；否则弱模式任一命中即“仅提及”；都不命中为“未知”。`diffusion-policy` 的“视觉语言编码”和 `predictive-vla` 的 10 维由明确声明覆盖为“不适用”。

```python
# 任务
strong: LIBERO|SimplerEnv|RoboCasa|CALVIN|Meta-?World|RLBench|Robotwin|RoboTwin|RoboDojo|VLABench|RoboVQA|BEHAVIOR|HumanoidBench|任务(?:集|套件|列表|定义)|[0-9]+\+?\s*(?:个|类|种|项|条)?\s*(?:任务|指令|技能)|叠衣服|叠衬衫|收拾餐桌|整理房间|抓取.{0,6}放置|pick[- ]and[- ]place|manipulation tasks?|navigation tasks?|assembly|laundry|long-horizon tasks?|loco-manipulation|自动驾驶|导航任务
weak:   任务|task|操作|manipulat|导航|navigat|抓取|grasp|人形|humanoid|机械臂|robot arm|全身|whole-body|场景|scenario

# 观测
strong: RGB|相机|camera|多视角|multi-?view|腕部|wrist|深度图|深度感知|depth|点云|point cloud|本体状态|propriocept|proprio\b|关节状态|joint state|触觉|tactile|力传感|force|多模态观测|观测.{0,6}(?:包含|包括|由|输入)|视觉观测|图像观测|单帧|多帧|帧堆叠|ego-centric|第一视角|第三视角|third-person
weak:   视觉|图像|观测|observation|image|视觉输入|感知|传感器|sensor

# 视觉语言编码
strong: PaliGemma|SigLIP|Gemma|Llama|LLaMA|Qwen|InternVL|Eagle-?2|DINOv2|CLIP|ViT|EfficientNet|TokenLearner|PaLI|PaLM|Florence|Flamingo|\bT5\b|LLaVA|Chameleon|Gemini|视觉编码器|语言主干|visual encoder|vision encoder|language model|VLM 主干|VLM backbone|视觉-语言主干|视觉语言主干|vision-language backbone
weak:   VLM|视觉语言|vision-language|视觉-语言|语言模型|视觉编码|图文|语言指令|自然语言|tokenizer|tokeniz

# 动作空间
strong: 7-?DoF|6-?DoF|DoF|自由度|关节角|关节空间|末端执行器|end-effector|EE pose|动作维度|action dimension|维度.{0,6}动作|连续动作|离散动作|256[- ]?bin|分箱|binning|delta|增量|归一化|动作空间|action space|Cartesian|笛卡尔|动作向量|7 维|6 维|多维动作|动作表示
weak:   动作|action|控制命令|command

# 动作生成
strong: 流匹配|flow matching|扩散|diffusion|自回归|autoregressive|回归|regression|离散.{0,4}token|动作 token|动作块|action chunk|去噪|denois|\bODE\b|欧拉|Euler|采样|sampling|\bFAST\b|\bVQ\b|RVQ|动作专家|action expert|策略头|policy head|动作头|action head|\bMSE\b|\bL1\b|cross-entropy|分类器|分类头|动作分词|动作 tokeniz|离散化
weak:   生成|预测动作|动作预测|输出动作|动作生成|解码

# 时间建模
strong: 动作块|action chunk|chunk|时序|temporal|记忆库|memory bank|记忆增强|记忆机制|memory (?:module|mechanism|buffer|bank)|历史帧|历史观测|观测历史|历史动作|帧堆叠|frame stack|receding[- ]horizon|滚动时域|temporal ensemble|关键帧|未来.{0,8}(?:观测|帧|动作|状态|预测)|future (?:frame|observation|action|state|prediction)|动作序列|action sequence|时间步|time step|long-horizon|non-Markov|非马尔可夫|时间一致性|时间集成|temporal integration
weak:   时间|频率|连续|预测|序列|历史|history|记忆|memory|长程

# 架构
strong: 双系统|dual-system|System 1|System 2|分层|hierarch|MoE|Mixture[- ]of[- ]Experts|混合专家|Transformer|DiT|Diffusion Transformer|encoder-decoder|编码器-解码器|动作专家|action expert|VLM 主干|VLM backbone|扩散 Transformer|交叉注意力|cross-attention|融合模块|多专家|\bMoT\b|模块化
weak:   架构|architecture|主干|backbone|模块|module|网络|network|结构|桥接|接口

# 数据与训练
strong: 预训练|pretrain|微调|fine-?tun|后训练|post-?train|强化学习|\bRL\b|GRPO|PPO|\bSFT\b|行为克隆|behavior cloning|DROID|OXE|Open X-Embodiment|AgiBot|BridgeData|Bridge v2|共训|co-?train|蒸馏|distill|数据增强|采样配比|损失|loss|优化器|训练阶段|两阶段|三阶段|\d[\d,\.]*\s*(?:万|k|K)?\s*(?:条|个)?\s*(?:轨迹|演示|demos|demonstrations|trajectories|episodes)
weak:   训练|training|数据|data|学习|样本|数据集|dataset|轨迹|trajectories|演示|demonstration|demos|episodes

# 泛化与评测
strong: 成功率|success rate|\bSR\b|LIBERO|SimplerEnv|RoboCasa|CALVIN|Meta-?World|RLBench|RoboTwin|VLABench|零样本|zero-shot|未见|unseen|消融|ablation|平均提升|提升\s*[0-9]|[0-9.]+%|[0-9.]+\s*(?:个百分点|分)
weak:   评测|评估|泛化|generaliz|基准|benchmark|evaluation|测试|结果|实验|对比|性能

# 部署与执行
strong: \d+\s*ms\b|毫秒|延迟.{0,10}\d+(?:\.\d+)?\s*(?:ms|毫秒|s\b|秒)|latency.{0,10}\d+(?:\.\d+)?\s*(?:ms|s\b)|FPS|吞吐|throughput|RTX|4090|A100|Jetson|Orin|端侧|边缘|量化部署|量化压缩|INT8|FP8|INT4|quantiz|推理成本|推理时间|推理速度|推理延迟|真机部署|部署到|部署在
weak:   真机|real robot|运行|执行|控制|robot|硬件|hardware|速度|快|开源|权重|代码|实时|real-?time|Hz|部署|deploy|延迟|latency|控制频率|control frequency|硬件平台|机器人平台|实时推理|实时控制|real-time control|real-time inference
```
