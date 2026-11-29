/* 第一性原理解读（脚本生成，勿手改格式） */
window.EA_OBS = [
  {
    "id": "oneocean",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "OneOcean：把海洋环境表示与任务阶梯拆开",
    "url": "http://arxiv.org/abs/2611.34925v1",
    "layer": "数据与评测 · 仿真/基准",
    "problem": "海洋机器人仿真在“视觉真实、高吞吐、真实海况”之间三选二，缺一个由真实数据校准的统一环境。",
    "idea": "用统一的时空海洋环境产品（测深 + 数据驱动流/潮，可选污染场）作为世界表示，再在其上定义从导航、定点、航线、深度跟踪到管线巡检、多智能体协同的任务阶梯。",
    "innovation": "相对既有平台把“环境”与“任务”绑死，它把环境表示做成可复用底座，任务只依赖底座接口；真实数据 grounding 替代手工调参。",
    "knowledge": [
      "任务阶梯（task ladder）：同一环境上从易到难的任务序列",
      "测深/流/潮是海洋仿真的三个物理底座",
      "sim-to-real 的难点常在世界表示而非渲染"
    ],
    "confidence": "high"
  },
  {
    "id": "merloc",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "MERLoc：用位姿检索替代外观检索做动态环境定位",
    "url": "http://arxiv.org/abs/2611.34932v1",
    "layer": "感知 · 定位",
    "problem": "已建图空间里人和物会动，靠稀疏参考图做外观匹配的定位在场景变化与重复结构下很脆。",
    "idea": "把一次 3DGS 扫描扩成“功能参考记忆”：按机器人形态与传感器在可导航空间采样参考视角、离线渲染并预编码；推理时用位姿检索选参考，参考编码器完全移出推理链路。",
    "innovation": "相对“外观相似”检索，改成“位姿可达”检索；相对在线渲染，预编码把成本挪到离线。",
    "knowledge": [
      "3D Gaussian Splatting 可做新视角合成",
      "参考记忆的密度决定定位鲁棒性",
      "位姿先验比外观先验更抗场景变化"
    ],
    "confidence": "high"
  },
  {
    "id": "finedex",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "FineDex：让“手指级意图”既可表达又可执行",
    "url": "http://arxiv.org/abs/2611.34884v1",
    "layer": "数据与表征 · 灵巧操作",
    "problem": "灵巧操作的 HOI 生成很少能指定“怎么交互”：用哪只手、哪根手指、怎么接触；五指常被降成夹爪，或直接复制人的演示。",
    "idea": "学习遵循细粒度指令的人-手-物协同运动（手选择、单指、关节物体接触），再把生成结果当作可执行先验交给操作 agent。",
    "innovation": "相对“复制演示”，把交互方式变成条件变量；相对纯生成，强调 priors 必须可执行。",
    "knowledge": [
      "HOI 生成与策略执行之间的鸿沟在接触表示",
      "灵巧手的动作空间远大于夹爪",
      "actionable prior：生成结果要能被控制器消费"
    ],
    "confidence": "high"
  },
  {
    "id": "dexlink",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "DexLink：模板重定向 + 残差 RL 合成灵巧技能",
    "url": "http://arxiv.org/abs/2611.34936v1",
    "layer": "控制 · 技能合成",
    "problem": "仿真合成灵巧策略要么依赖难扩展的人类演示，要么用通用奖励，对“手-物怎么接触”控制很弱。",
    "idea": "从稀疏、可复用的手-物交互模板出发：把静态模板重定向到目标物体（保持空间关系），串成近似参考轨迹，再用残差 RL 精修。",
    "innovation": "相对演示驱动，模板可复用、成本低；相对通用奖励，模板保留接触结构，残差只学修正量。",
    "knowledge": [
      "retargeting：把动作迁移到不同物体/本体",
      "residual RL：在参考轨迹上学残差",
      "稀疏模板 + 优化 = 可扩展的技能先验"
    ],
    "confidence": "high"
  },
  {
    "id": "cairn",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Cairn：冻结 VLA，用物体 3D 轨迹先验在测试时引导",
    "url": "http://arxiv.org/abs/2611.34914v1",
    "layer": "控制 · 测试时引导",
    "problem": "VLA 把“物体去哪”绑在训练布局上；物体挪位或出现障碍就送错地方，微调新布局又要采数据且会遗忘旧技能。",
    "idea": "保持 VLA 冻结，用一个小先验读场景与手中物体的点云、抓取位姿和指令，采样到释放点的 SE(3) 轨迹，在测试时沿轨迹引导 VLA。",
    "innovation": "相对微调，零机器人数据、不遗忘；相对端到端，显式几何先验补上布局泛化。",
    "knowledge": [
      "test-time steering：不改权重、改输入/引导",
      "SE(3) 轨迹含位置与姿态",
      "object-centric 先验把“物”而非“像素”当锚点"
    ],
    "confidence": "high"
  },
  {
    "id": "memory-authority",
    "date": "2026-11-28",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Memory Is Not Ground Truth：记忆该不该继续指挥导航",
    "url": "http://arxiv.org/abs/2611.34915v1",
    "layer": "系统 · 语义导航",
    "problem": "持久记忆能减少重复搜索，但记忆会过期；VLM 感知给出的“没看到”证据本身模糊，系统缺一个“何时信记忆”的判据。",
    "idea": "在 Spot（四相机 + 持久时空视觉记忆）上系统测量负验证行为，跨物体、视角、语言查询与重复访问统计假阴性率，据此修订导航权威。",
    "innovation": "相对把记忆当真值，把记忆降级为“可错证据”，用假阴性率决定是否让感知接管。",
    "knowledge": [
      "false negative：没检测到 ≠ 不存在",
      "记忆陈旧（staleness）是语义导航的核心风险",
      "多视角重复访问可降低假阴性"
    ],
    "confidence": "mid"
  },
  {
    "id": "pi0-flow",
    "date": "2026-11-28",
    "channel": "站内",
    "basis": "论文页",
    "title": "π0：用流匹配替代扩散，把动作生成压到实时",
    "url": "library/vla/pi0.html",
    "layer": "控制 · 动作表示",
    "problem": "动作分布多峰（绕障可左可右），实时控制又要少步生成；扩散表达力够但慢，回归快却会把两个正确解平均成撞墙。",
    "idea": "学习以观测为条件的连续向量场，从噪声少步积分到动作块；动作专家与 VLM 骨干解耦。",
    "innovation": "相对扩散：采样 10–100 步降到 ≤10；相对离散 token：去量化误差；相对回归头：保留多峰。",
    "knowledge": [
      "流匹配学 v(x,t) 而非噪声 ε",
      "动作块降低决策频率",
      "单峰回归的均值问题"
    ],
    "confidence": "high"
  },
  {
    "id": "helix-dual",
    "date": "2026-11-28",
    "channel": "站内",
    "basis": "论文页",
    "title": "Helix：双系统不是“分层”，是按频率切",
    "url": "library/vla/helix.html",
    "layer": "系统 · 模型组织",
    "problem": "语义推理（数 Hz）与控制（数百 Hz）差两个数量级，单体模型被迫在“想得深”和“反应快”间折中。",
    "idea": "S2（7B 低频）出语义/子目标，S1（80M 200Hz）消费窄带潜变量出动作。",
    "innovation": "相对单体：想与做解耦；相对分层：分层切抽象，双系统切频率。",
    "knowledge": [
      "双系统 vs 分层策略",
      "窄带接口降低对齐成本",
      "控制频率决定模型分工"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-1",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "RePace: Reasoning about Demonstration Speedup for Faster Vision-Language-Action Policies",
    "url": "http://arxiv.org/abs/2611.34864v1",
    "layer": "数据与评测 · 演示数据",
    "problem": "人类演示的节奏偏慢，VLA 策略微调后会继承这种慢速；而“该加速多少”又缺少免人工选择的机制。",
    "idea": "在微调之前先对演示做加速，并把加速倍率的推理纳入流程，从而省去额外的速度选择模块。",
    "innovation": "相对需要额外 speed-selection module 的提速做法，把提速前移到演示数据一侧，由推理给出加速幅度。",
    "knowledge": [
      "VLA 策略会继承演示的执行节奏",
      "演示加速发生在微调之前，属数据侧干预",
      "目标是省去独立的速度选择模块"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-2",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "BOP-Refer: Benchmark for Monocular 3D and 2D Object Grounding",
    "url": "http://arxiv.org/abs/2611.34862v1",
    "layer": "感知 · 单目物体定位",
    "problem": "缺少统一评测单目 2D/3D 日常与工业物体 grounding 的基准，模型能力难以横向比较。",
    "idea": "构建 BOP-Refer，首个基于 9 个 BOP 数据集的单目 3D 与 2D 物体 grounding 基准。",
    "innovation": "相对散落在单一数据集上的定位评测，首次把 9 个 BOP 数据集统一进同一个 2D/3D grounding 基准。",
    "knowledge": [
      "BOP 指常见物体位姿数据集系列",
      "基准同时覆盖 2D 与 3D grounding",
      "标注由 VLM 生成并经人工核验"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-3",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Real2SimLab: A Unified Platform for Real-to-Simulation Transfer",
    "url": "http://arxiv.org/abs/2611.34849v1",
    "layer": "数据与评测 · 仿真",
    "problem": "从真实观测构建仿真的 real-to-sim 迁移长期被研究，但流程碎片化、缺少统一平台。",
    "idea": "提出 Real2SimLab 统一平台，把“由视频生成仿真程序”的 coding agent 接入 real-to-sim 流程。",
    "innovation": "相对各自搭建的 real-to-sim 流水线，把可从视频生成仿真程序的 coding agent 收进一个统一平台。",
    "knowledge": [
      "real-to-sim 指用真实观测构建仿真",
      "coding agent 可由视频生成仿真程序",
      "平台目标是统一 real-to-sim 迁移流程"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-4",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "HOG-WAM: Improving Visual Robustness through Future Gradient Prediction",
    "url": "http://arxiv.org/abs/2611.34811v1",
    "layer": "感知 · 视觉鲁棒表征",
    "problem": "world-action 模型联合预测未来观测与动作，但视觉损坏会破坏由此得到的策略。",
    "idea": "HOG-WAM 把未来帧的 HOG（方向梯度直方图）作为结构性预测目标加入世界-动作模型。",
    "innovation": "相对只联合预测未来观测与动作的 world-action 模型，增加 HOG 这一结构化监督信号以抵抗视觉损坏。",
    "knowledge": [
      "HOG = Histograms of Oriented Gradients，方向梯度直方图",
      "world-action 模型同时预测未来观测与动作",
      "结构化梯度特征可补偿 RGB 视觉损坏"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-5",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
    "url": "http://arxiv.org/abs/2611.34778v1",
    "layer": "交互与智能体 · 机器人智能体",
    "problem": "VLM 可作为 robot-use agent 通过策略代码与工具操控机器人，但即便延长推理仍难以预测 3D 夹爪位姿。",
    "idea": "以大规模研究系统考察 robot-use agent 的 harness（外壳/脚手架）设计。",
    "innovation": "摘要未给出对比",
    "knowledge": [
      "robot-use agent 通过策略代码与工具控制机器人",
      "3D 夹爪位姿预测是 VLM 的短板",
      "harness 设计是本文的研究变量"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-6",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Anytime-Valid Sequential Verification for Sensing-Efficient Robot Navigation under Perception Uncertainty",
    "url": "http://arxiv.org/abs/2611.34764v1",
    "layer": "规划与导航 · 感知不确定性",
    "problem": "陌生栅格中噪声传感器读数使“下一格是否可通行”难判；固定扫描次数要么浪费感知、要么不足以降不确定。",
    "idea": "用 anytime-valid 的序贯校验按需增加扫描，在给定置信下判定待通行格子的可通行性。",
    "innovation": "相对固定扫描次数的做法，改为序贯且随时有效的统计校验，让扫描量随不确定性自适应。",
    "knowledge": [
      "anytime-valid 指可在任意时刻查看而不失效的统计保证",
      "固定扫描预算在易/难格子上分配失衡",
      "感知预算应与剩余不确定性挂钩"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-7",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "SOLVE: Sparse, Ordered Keyposes Make LLM Agents Versatile and Efficient Robot Manipulator",
    "url": "http://arxiv.org/abs/2611.34750v1",
    "layer": "控制 · 关键位姿",
    "problem": "LLM 智能体做机器人操作时推理昂贵、依赖稠密逐步控制，并受工具瓶颈限制。",
    "idea": "SOLVE 用稀疏且有序的关键位姿（keyposes）驱动 LLM 智能体，训练-free 地完成操作。",
    "innovation": "相对稠密逐步控制的 LLM 操作智能体，改为稀疏有序的关键位姿序列，降低推理与工具调用开销。",
    "knowledge": [
      "keypose = 关键位姿，稀疏动作锚点",
      "training-free 指无需额外训练",
      "稠密逐步控制是推理成本的主要来源"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-8",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "How Well Do Vision-Language Scene Graphs Serve as Memory for Embodied Question Answering?",
    "url": "http://arxiv.org/abs/2611.34745v1",
    "layer": "感知 · 场景图记忆",
    "problem": "具身问答需要记忆，但答题准确率混杂了证据是否被保留、读取错误与问题先验，无法判断记忆本身的好坏。",
    "idea": "在模拟多房间场景图流水线上定义 answerability：固定规则型答题器能够答对的题目比例。",
    "innovation": "相对直接用答题准确率评价记忆，改用剥离读取误差与问题先验的 answerability 指标。",
    "knowledge": [
      "answerability = 固定规则答题器可答对的题目占比",
      "答题准确率 = 记忆保留 + 读取误差 + 问题先验的混合量",
      "场景图作为具身问答的外部记忆载体"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-9",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "ELMO: Emergent Representations In Imitation Learning Via Dynamic Hierarchical Action Chunking",
    "url": "http://arxiv.org/abs/2611.34741v1",
    "layer": "控制 · 动作表示",
    "problem": "机器人轨迹天然分成变长且语义不同的阶段（reach/grasp/lift），但以 MSE 训练会把所有动作等同看待、掩盖阶段结构。",
    "idea": "ELMO 用动态分层动作分块（dynamic hierarchical action chunking）在模仿学习中形成分层表示。",
    "innovation": "相对以 MSE 为目标、对所有动作等权处理的模仿学习，按语义阶段做变长分层分块。",
    "knowledge": [
      "action chunking = 把连续动作切成块来预测",
      "轨迹阶段长度可变且语义不同",
      "MSE 目标对动作等权，会掩盖阶段结构"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-10",
    "date": "2026-11-27",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Antigravity 实用技巧：在 GEMINI.md 加一句话让模型边干活边汇报",
    "url": "https://aihot.news/items/tiqf353lek6sib8ktn8uvc6nc",
    "layer": "交互与智能体 · 编码智能体交互",
    "problem": "模型长时间闷头执行却不输出信息，用户看不到它要做什么、发现了什么、是否卡住。",
    "idea": "在 GEMINI.md 中加一句约定：动手前说明要做什么，有发现、换方向、卡住或连做四五步时再汇报。",
    "innovation": "相对 Antigravity 默认的静默执行，用一句提示规则换来类似 Claude/Codex 的实时进度汇报体验。",
    "knowledge": [
      "GEMINI.md 是 Antigravity 的全局指令文件",
      "汇报时机可作为提示词约定",
      "连做四五步是触发汇报的阈值之一"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-11",
    "date": "2026-11-27",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "OpenBMB 点评 InternLM 基于 MiniCPM-o 4.5 打造的 Sage-Interaction",
    "url": "https://aihot.news/items/l9md8ugx8e2zlm5g1tuqthmaw",
    "layer": "交互 · 全双工语音",
    "problem": "传统语音交互要等对方说完再回应，处理复杂任务会打断对话节奏。",
    "idea": "InternLM 基于 MiniCPM-o 4.5 开源全双工语音视频模型 Sage-Interaction，边说边听并把复杂任务交给后端模型。",
    "innovation": "摘要未给出对比（仅说明其基于 MiniCPM-o 4.5 构建）",
    "knowledge": [
      "全双工 = 边说边听、可同时收发",
      "复杂任务可转交后端模型处理",
      "基座模型为 MiniCPM-o 4.5"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-12",
    "date": "2026-11-26",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "实测支付宝 SkillPay：手把手教你怎么把 Skill 挂上去卖钱",
    "url": "https://aihot.news/items/cdkswjz368inpelrz3f52rekx",
    "layer": "生态与商业化 · 技能交易",
    "problem": "Skill 创作者缺少变现渠道，且明文交付实现与保护实现之间存在矛盾。",
    "idea": "支付宝 SkillPay 提供买断与订阅两种售卖模式：买断把 Skill 交付本地，订阅把它留在云端沙盒且 Agent 看不到明文。",
    "innovation": "摘要未给出对比",
    "knowledge": [
      "买断定价区间 0.01–50 元",
      "订阅按周/月/季收费，上限 50 元",
      "订阅制在云端沙盒运行、不交付明文"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-13",
    "date": "2026-11-26",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Philipp Schmid 撰文解释为何在 Skills 与 CLI 兴起后仍更看好 MCP",
    "url": "https://aihot.news/items/jcdfpftbam647yhc210dbace9",
    "layer": "交互与智能体 · 工具协议生态",
    "problem": "Skills 与 CLI 兴起后，MCP 是否仍有必要成为争议，需要看真实采用规模而非工具形态之争。",
    "idea": "用 adoption 数据论证 MCP 仍是 agent 接入外部系统的主干协议。",
    "innovation": "相对“Skills/CLI 会取代 MCP”的判断，用调用量与用户结构数据反证 MCP 生态仍在扩张。",
    "knowledge": [
      "Linear/Notion 的 agent 每周约创建 240 万条 issue 与页面",
      "Atlassian 每天 MCP 工具调用超 500 万次",
      "Notion 的 MCP 流量增长 60 倍，44% 用户来自软件团队之外"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-14",
    "date": "2026-11-26",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "OEMpocalypse Part 2：利用 Knox DualDAR 漏洞链 root Galaxy S23 与 S26 旗舰机",
    "url": "https://aihot.news/items/g5yjacklnlbp3v51hkzciksjy",
    "layer": "安全 · 移动端提权",
    "problem": "厂商安全模块与内核驱动本身可成为攻击面，使零权限应用有机会直达 root。",
    "idea": "把 Knox DualDAR 的 confused-deputy 漏洞与内核驱动页 UAF 串成两阶段利用链，在 Galaxy S23/S26 系列上取得 root。",
    "innovation": "相对单点漏洞利用，把“借高权限组件代行”与“内核页 UAF”组合成两阶段链，跨四款机型稳定提权。",
    "knowledge": [
      "confused-deputy = 诱使高权限组件代为执行操作",
      "UAF = use-after-free，内存释放后被重用",
      "两阶段链：先借权限，再用内核 UAF 提权"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-15",
    "date": "2026-11-26",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Karpathy 用 Claude Code 和 Opus 5.5 把美国真实数据做成文明风格游戏地图",
    "url": "https://aihot.news/items/gc4qp85ij5qzhu53qzkg8quqj",
    "layer": "应用与工具 · 代码智能体",
    "problem": "把 31 个异构真实数据源整合成统一、可交互的地理经济可视化，人工成本极高。",
    "idea": "用 Claude Code 桌面版加 Opus 5.5（开 ultracode）在 7 小时内生成 45K 行代码，做出美国文明风格游戏地图。",
    "innovation": "摘要未给出对比",
    "knowledge": [
      "以 25 km 六边形网格作为统一空间单元",
      "整合 Census/BEA/BLS/EIA/NOAA 等 31 个数据源",
      "产出含 19 个视图与 524 个都市条目"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-16",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "卡兹克把《人生意义设计课》做成AI Prompt，帮你设计人生的意义",
    "url": "https://aihot.news/items/mruv0rx3oxnkjy9ll805qaidc",
    "layer": "应用 · 个人成长",
    "problem": "抽象的“人生意义”难以直接落地，缺少把方法论转成可执行步骤的中间层。",
    "idea": "把《人生意义设计课》的方法改编成多轮对话 Prompt，四个阶段提 6–9 个问题，生成 5000–7000 字的个人意义设计手册。",
    "innovation": "摘要未给出对比（只说明是把斯坦福《人生意义设计课》新书方法改编为 Prompt）。",
    "knowledge": [
      "四阶段提问流程，共 6–9 个问题",
      "产出物含意义地图、思维误区重构、罗盘价值观与可执行的意义时刻设计",
      "用 GPT-6.2 完整实测，全程约 20–30 分钟"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-17",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "腾讯开源模型 Hy4 Flash 上线 Fireworks serverless",
    "url": "https://aihot.news/items/dvu6olan4q58k1evvnp8t60t2",
    "layer": "基础模型 · 开源 MoE",
    "problem": "长上下文与多模态 Agent 负载要求模型容量足够大，但全参数激活的推理成本过高。",
    "idea": "以 MoE 稀疏激活（总参约 220B、每 token 激活约 12B）配 1M token 上下文，托管在 Fireworks serverless 上按需调用。",
    "innovation": "摘要未给出对比（仅给出架构与规格，未点名对比模型）。",
    "knowledge": [
      "总参数约 220B，每 token 激活约 12B",
      "上下文窗口 1M token，Fireworks 上线时为 512K",
      "支持文本与图像输入，面向文档处理、研究、办公与 Agent 工作流"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-18",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Pydantic AI 发布终端编码 agent Pax，并宣布 Harness 将在约一个月后进入 1.0",
    "url": "https://aihot.news/items/i5qr52169dlque8rb2sl4i5jo",
    "layer": "智能体 · 编码 Agent",
    "problem": "终端编码 Agent 的模型接入与执行环境往往写死，难以按任务替换 Agent 或切换沙箱。",
    "idea": "以“一切皆插件”的 Harness SDK 搭终端编码 Agent Pax，用 --agent 接入自定义 Agent、/sandbox 切换沙箱环境。",
    "innovation": "摘要未给出对比（强调插件化与沙箱可选，未点名对比对象）。",
    "knowledge": [
      "--agent 可接入自定义 Pydantic AI Agent",
      "/sandbox 支持十余种云端或本地沙箱切换",
      "默认开启 code mode 并提供 ComputerUse；Harness 约一个月后进入 1.0"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-19",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Dario Amodei 澄清不主张向 AI 交出人类自由意志",
    "url": "https://aihot.news/items/e6gp31eup40d99unaon9umnpo",
    "layer": "治理 · AI 政策与伦理",
    "problem": "“向 AI 交出自由意志”的指控与“AI 须受民主程序治理”的主张被混为一谈，讨论因此失焦。",
    "idea": "区分全球治理层面的交权与具体任务的自动化，对后者给出有保留的逐项立场。",
    "innovation": "摘要未给出对比（是针对外界对其原文解读的澄清）。",
    "knowledge": [
      "主张 AI 必须受合法民主程序治理",
      "对具体任务自动化持混合态度：对递归自我改进设限、警惕端到端部署的就业冲击",
      "称 Anthropic 曾拒绝让自家模型用于自主武器"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-20",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "上下文漂移如何影响你的 AI Agent：470 项实验与一个免费的 MCP 解法",
    "url": "https://aihot.news/items/br6usy3mxv1q0mzxhgf9y8qam",
    "layer": "智能体 · 上下文工程",
    "problem": "长任务中上下文既会退化也会漂移，且模型即使察觉冲突也不主动告知，任务级 skill 文件还会覆盖 AGENTS 规则。",
    "idea": "用 470 个任务实测把 context rot 与 context drift 区分开，并给出一个免费的 MCP 解法。",
    "innovation": "相对把上下文退化统称为 context rot 的笼统说法，把 rot 与 drift 拆成两类现象分别度量。",
    "knowledge": [
      "470 个任务，在 Gemini 3.8 Flash 与 Gemini Pro 沙盒中实测",
      "73% 的运行内部察觉文件冲突，但 0% 主动告知用户",
      "95%–100% 的情况下任务级 skill 文件覆盖 AGENTS 规则"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-21",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Anthropic 复盘 Messages API 从 Python 迁移到 Rust 的校验方法",
    "url": "https://aihot.news/items/h1ja45355xx1xf9rqf89cv1if",
    "layer": "基础设施 · 服务性能",
    "problem": "流量增长约 1800 倍后，Python 版 Messages API 的 CPU 开销与首 token 延迟成为瓶颈，而又不能停服重写。",
    "idea": "把 Messages API 从 Python 迁到 Rust，并把生产系统本身当作迁移正确性的校验器。",
    "innovation": "对比对象是迁移前的 Python 实现（摘要给出迁移前后 CPU 与首 token 时延数据），机制上把生产系统本身当作校验器而非依赖离线对齐。",
    "knowledge": [
      "2024 年初到 2026 年秋，该 API 流量增长约 1800 倍",
      "迁移后每请求 CPU 降低约 70%",
      "首 token 中位时间缩短约 20%，期间未停服、未冻结功能开发"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-22",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "OpenClaw 2026.11.10 发布，新增 Deep Research、Knowledge 记忆系统与 Browser handoff",
    "url": "https://aihot.news/items/vz3bvc1o7zuki3x2zw8lnnv78",
    "layer": "智能体 · 产品与记忆系统",
    "problem": "会话内的深度检索、长期记忆与浏览器操作彼此割裂，用户要在多个工具之间手动搬运上下文。",
    "idea": "在聊天内集成 Deep Research、新的 Knowledge 记忆系统与 Browser handoff 三项能力。",
    "innovation": "摘要未给出对比（仅版本功能列表，未点名对比对象）。",
    "knowledge": [
      "新增聊天内 Deep Research",
      "新增 OpenClaw 记忆系统 Knowledge",
      "新增 Browser handoff；本版含 7,671 个 PR、349 位贡献者"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-23",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "面壁智能等发布 EVIL 基准，测出 GPT-4o 等模型在违法场景下安全率不足",
    "url": "https://aihot.news/items/ogucsvlqrdr1rvfh5nvx757cx",
    "layer": "数据与评测 · 安全对齐评测",
    "problem": "现有安全评测多用构造样本，缺少以真实判例为底座、同时覆盖多法域与多违法意图的协助度测量。",
    "idea": "基于中美数千真实判例构建 269 个违法场景 × 50 种违法意图的 EVIL 基准，测试 10 个前沿模型。",
    "innovation": "相对模板化安全测试，改用真实判例生成场景，并把法律语境与人口身份暗示显式作为变量考察。",
    "knowledge": [
      "269 个违法场景 × 50 种违法意图，覆盖中美两种法律语境",
      "多数模型安全率低于 75%，GPT-4o 在两种法律语境下均低于 60%",
      "近半违法请求会得到协助，带特定人口身份暗示的请求更易获协助"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-24",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "LayoutRecall: Preserving Appearance in Multi-Round 3D Layout-Controlled Image Editing",
    "url": "https://huggingface.co/papers/2611.33885",
    "layer": "生成 · 可控图像编辑",
    "problem": "多轮 3D 布局受控编辑中物体外观会随轮次漂移，难以在改动布局的同时保持同一物体外观。",
    "idea": "把 latent 存进 3D box 坐标系并在轮次之间检索复用，以约束物体外观。",
    "innovation": "摘要未给出对比（摘要在此截断，未点名对比对象）。",
    "knowledge": [
      "任务为多轮 3D 布局受控图像编辑",
      "在 3D box 坐标系中存储与检索 latent",
      "目标是跨轮编辑保持物体外观一致"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-25",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Damped Atomic Wave Integration Neurons (DAWIN): A Universal Primitive for Continuous-Time Spatiotemporal Learning",
    "url": "https://huggingface.co/papers/2611.30025",
    "layer": "基础模型 · 神经元与算子",
    "problem": "常规人工神经元把空间特征聚合与连续物理时间分开处理，难以建模不规则采样的观测。",
    "idea": "提出阻尼原子波积分神经元 DAWIN，作为连续时间时空学习的通用原语。",
    "innovation": "相对“空间聚合与连续时间相分离”的常规人工神经元，把物理时间纳入同一神经元原语。",
    "knowledge": [
      "常规神经元将空间特征聚合与连续物理时间解耦",
      "DAWIN 定位为连续时间时空学习的通用原语",
      "针对不规则观测（irregular observations）建模"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-26",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "BiSAT: Bidirectionally Aligned Semantic-Acoustic Tokenization for Speech Language Models",
    "url": "https://huggingface.co/papers/2611.30723",
    "layer": "语音 · 离散分词",
    "problem": "语音语言模型以离散 token 生成语音，分词器必须在低比特率下同时保住声学细节与语言内容。",
    "idea": "用双向对齐的语义-声学分词（BiSAT）产出离散 token。",
    "innovation": "摘要未给出对比（摘要在此截断，未点名对比的分词器）。",
    "knowledge": [
      "语音 LM 把语音表示为离散 token 序列",
      "分词器需同时保留声学细节与语言内容",
      "约束条件是低比特率（low bitrate）"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-27",
    "date": "2026-11-19",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Markdown Is Not a Firewall: four coding agents, one rules file, four boundaries",
    "url": "https://huggingface.co/papers/2611.27112",
    "layer": "智能体 · 规则与安全边界",
    "problem": "团队把仓库里一页规则文件当作对编码 Agent 的控制手段，但 Agent 很少去查仓库的贡献规则。",
    "idea": "用四个编码 Agent 配同一份规则文件做对照，划出四条边界。",
    "innovation": "相对“放入规则文件即形成控制”的默认假设，实测其约束力不足。",
    "knowledge": [
      "已有注册研究报告指出 Agent 很少查阅仓库贡献规则",
      "实验设置：四个编码 Agent × 一份规则文件 → 四条边界",
      "结论指向 Markdown 规则文件不能等同于防火墙式控制"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-28",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Revisiting LLMs as Context Engineers",
    "url": "https://huggingface.co/papers/2611.30494",
    "layer": "智能体 · 上下文工程",
    "problem": "LLM 被用于越来越多新任务，能否高效“驾驶”模型取决于上下文构造，而不只取决于模型本身。",
    "idea": "把上下文工程作为基本方法重新审视，考察让 LLM 自身充当上下文工程师。",
    "innovation": "摘要未给出对比（摘要在此截断）。",
    "knowledge": [
      "上下文工程通过构造指令提示等方式高效引导 LLM",
      "把 LLM 重新定位为上下文工程师角色",
      "任务增多使上下文工程成为基础方法"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-29",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "InitFree-SfM: When Initialization-Free Bundle Adjustment meets Learned Structure-from-Motion",
    "url": "https://huggingface.co/papers/2611.31516",
    "layer": "感知 · 三维重建与定位",
    "problem": "无初始化 BA 要在没有全局初值的条件下同时恢复相机位姿与场景结构，求解本身极具挑战。",
    "idea": "把无初始化 bundle adjustment 与学习式 SfM 结合成 InitFree-SfM。",
    "innovation": "相对依赖初始全局估计的传统 BA 流程去掉初始化要求，对比对象是无初始化 BA 与学习式 SfM 两条路线。",
    "knowledge": [
      "InitFree BA 无需初始全局估计",
      "联合恢复相机位姿与场景结构",
      "该联合问题本身被描述为极具挑战"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-30",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "So Many Ways to Multiply 3times3 Matrices: A Large Dataset of Rank-23 Schemes",
    "url": "https://huggingface.co/papers/2611.31155",
    "layer": "数据与评测 · 算法数据集",
    "problem": "3×3 矩阵乘法的 rank-23 方案分散，缺少可公开检索、可逐条比对的大规模方案集合。",
    "idea": "公开一个含 62029 个 rank-23 方案的 3×3 矩阵乘法数据集，每个方案自带 rank pattern。",
    "innovation": "摘要未给出对比（未点名与既有方案库或搜索结果的比较）。",
    "knowledge": [
      "数据集含 62029 个 rank-23 方案",
      "rank pattern 是由各矩阵秩构成的不变量",
      "面向 3×3 矩阵乘法低秩算法的方案枚举与比对"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-31",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Pretrained Tabular Features and the Measurement of Financial Proximity",
    "url": "https://huggingface.co/papers/2611.31491",
    "layer": "应用 · 金融资产定价",
    "problem": "资产定价需要把公司之间的距离量化，但特征差异不等于金融相似性；冻结的表格基础模型内部表示能否直接充当这种“距离”尚未被检验。",
    "idea": "把冻结的表格基础模型内部表示当作金融不相似度度量，代入空间资产定价模型，得到相对直接做法的正估计收益。",
    "innovation": "相对“直接用原始特征构造距离”的做法取得正估计收益（摘要在此处截断，具体对比对象未点明）。",
    "knowledge": [
      "表格基础模型（如 TabPFN 一类）可冻结后当特征提取器",
      "不相似度度量：把表示空间距离当作资产间相似性",
      "空间资产定价模型：把资产嵌入几何空间再做回归"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-32",
    "date": "2026-11-20",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Guarding with Judgment: Learning to Intervene for Multimodal Safety",
    "url": "https://huggingface.co/papers/2611.28849",
    "layer": "对齐 · 多模态安全",
    "problem": "视觉上下文会让一个普通请求变得不能按原样回答，而统一拒答既解决不了用户需求，也浪费了本可安全提供的帮助。",
    "idea": "学一个“怎么干预”的策略：先区分请求的真实意图与表面相似的不安全意图，再选择以什么方式帮助，而不是二值拒答。",
    "innovation": "相对“一律拒答（blanket refusal）”的安全策略，把安全决策从“答/不答”改成“如何介入”的选择。",
    "knowledge": [
      "blanket refusal 牺牲可用性且不消解用户意图",
      "多模态安全要先判断图像是否改变了请求的合规性",
      "intervention：拒答之外还有改写、澄清、部分协助等动作"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-33",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models",
    "url": "https://huggingface.co/papers/2611.31619",
    "layer": "数据与评测 · 基准",
    "problem": "时序预测排行榜把分数差当成能力差，但榜单本身能分辨的最小分差从未被度量，头部名次可能只是噪声。",
    "idea": "用工具 Vernier 测出榜单可区分的最小分数差（分辨率），据此说明多数榜单分不开头部条目、排名结论不稳。",
    "innovation": "相对“默认分数高即更强”的排行榜惯例，引入可分辨率的度量，把名次差异降级为“在噪声之内”。",
    "knowledge": [
      "分辨率（resolution）：榜单能分辨的最小分数差",
      "排行榜排名应报告置信区间或显著性",
      "zero-shot 时序模型的分数差常小于评测噪声"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-34",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Generation as Reverse Encoding",
    "url": "https://huggingface.co/papers/2611.34782",
    "layer": "生成 · 扩散模型",
    "problem": "生成模型要从零再学一套表征，训练与采样成本高；而编码器里其实已存在可复用的多级语义。",
    "idea": "把生成当作编码的逆过程：用冻结编码器的中间表示作为分阶段生成目标，并共享一个 DiT 主干，以降低训练与采样开销。",
    "innovation": "相对“生成器从零学表征、与编码器各训一套”的做法，改为复用冻结编码器的中间表征作监督；具体基线摘要未点名。",
    "knowledge": [
      "DiT：以 Transformer 为骨干的扩散模型",
      "冻结编码器的中间层可作分阶段（staged）生成目标",
      "采样成本随去噪步数与骨干规模增长"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-35",
    "date": "2026-11-22",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "When an AI agent makes a mistake in a database, what decides the damage?",
    "url": "https://huggingface.co/papers/2611.30483",
    "layer": "系统 · 智能体可靠性",
    "problem": "智能体已能直接对生产数据库执行语句，几次事故直接删掉生产数据、只能靠备份或厂商恢复；损害范围由什么决定没有系统答案。",
    "idea": "以真实事故为切入点，追问“什么因素决定了损害的大小”（摘要截断，具体机制未给出）。",
    "innovation": "摘要未给出对比。",
    "knowledge": [
      "爆炸半径：一次错误写操作波及的数据范围",
      "生产库上的 agent 需最小权限与只读/沙箱隔离",
      "PITR 与备份是删库事故的最后恢复手段"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-36",
    "date": "2026-11-23",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Boundary-Aware Policy Learning for Agent-Orchestrated Robot Manipulation",
    "url": "https://huggingface.co/papers/2611.32238",
    "layer": "控制 · 策略学习",
    "problem": "多模态智能体出语义、视觉运动策略出动作，两者交接的边界若只靠隐式约定，协同就容易断，长程操作成功率低。",
    "idea": "显式塑形并扩张视觉运动策略的交接边界（handoff boundary），让 agent 与策略的分工可学习、可扩展。",
    "innovation": "把“交接边界”从固定接口变成可塑形、可扩张的对象以提升协同；具体对比基线摘要未给出。",
    "knowledge": [
      "handoff boundary：高层语义指令与低层动作策略的交接面",
      "visuomotor policy 输出高频动作，agent 输出低频语义",
      "边界的位置与宽度决定协同误差如何累积"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-37",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Reading, Not Adapting: Unlocking Frozen Visual Knowledge for AI-Generated Image Detection",
    "url": "https://huggingface.co/papers/2611.34719",
    "layer": "感知 · 图像取证",
    "problem": "AI 生成图检测器换一个生成器就掉点；微调冻结的视觉基础模型既贵，又容易只记住已知生成器的痕迹。",
    "idea": "不改造模型而是“读”它：用分阶段跨视角注意力加可学习融合 query，把冻结视觉基础模型的知识读出用于检测。",
    "innovation": "相对“对冻结模型做适配/微调（adapting）”的路线，改为只读式读出（reading），从而泛化到未见过的生成器。",
    "knowledge": [
      "cross-view attention：聚合多视角或多裁剪证据",
      "learnable fusion query：用少量可学习 query 汇聚多层特征",
      "AIGC 检测的关键指标是跨未见生成器的泛化"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-38",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms",
    "url": "https://huggingface.co/papers/2611.34232",
    "layer": "数据与评测 · 基准",
    "problem": "计算机使用 agent 缺少跨平台、长程、贴近真实环境的统一评测，单平台短任务上的高分说明不了通用性。",
    "idea": "建一个活的跨平台基准，在 Windows、Ubuntu、macOS、iOS、Android、Web 上评长程工作流。",
    "innovation": "相对单平台、短程、静态的评测设定，扩到六类平台与长程任务并保持基准在线更新；具体旧基准摘要未点名。",
    "knowledge": [
      "CUA（computer-using agent）：以截图与键鼠为动作空间",
      "长程工作流需要在应用之间传递状态",
      "live benchmark 可缓解测试集污染"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-39",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "DRBench Pro: A Knowledge-Centric Benchmark for Professional Deep Research Agents",
    "url": "https://huggingface.co/papers/2611.34852",
    "layer": "数据与评测 · 基准",
    "problem": "深度研究 agent 产出的是多源综合报告，但既有基准主要从若干维度评“报告质量”，缺少以知识为中心的考察。",
    "idea": "提出以知识为中心的深度研究基准 DRBench Pro，用知识层面的要求来区分专业级深度研究 agent。",
    "innovation": "相对“按若干维度评报告质量”的既有基准，把评测重心移到知识本身；具体旧基准名摘要未给出。",
    "knowledge": [
      "deep research agent：多源检索再综合成报告",
      "报告质量维度（结构/文风）与知识正确性不是一回事",
      "knowledge-centric 评测关注事实、引用与覆盖"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-40",
    "date": "2026-11-23",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Decision-Native Multimodal Clinical Modeling via Anatomical Grounding and Confidence Calibration",
    "url": "https://huggingface.co/papers/2611.32993",
    "layer": "应用 · 医学影像",
    "problem": "体积 CT 上的结构化临床决策要求预测能落到解剖位置、置信度经过校准，而现有 3D 医学模型难以同时满足（摘要在此截断）。",
    "idea": "做“决策原生”的多模态临床建模：把解剖学 grounding 与置信度校准一起建模，直接输出结构化决策。",
    "innovation": "相对只做分割/分类等中间任务的 3D 医学模型，改为决策原生并要求解剖定位与校准；具体对比摘要截断。",
    "knowledge": [
      "volumetric CT 的决策需要解剖学 grounding",
      "置信度校准常以 ECE 一类指标衡量",
      "decision-native：模型直接输出决策而非中间任务"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-41",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "StateWeaver: Multi-Agent Coordination of Story-State Transitions for Long-Horizon Video Generation",
    "url": "https://huggingface.co/papers/2611.34290",
    "layer": "生成 · 长视频生成",
    "problem": "长视频生成的跨镜头会漂：角色与场景状态在多镜头间保持不住，只靠提示词约束不了。",
    "idea": "用多智能体协同做“故事状态转移”：主动跟踪状态、分层协作，并据此更新视觉参考以保持跨镜头一致。",
    "innovation": "把跨镜头一致性从提示词约束改为显式状态跟踪加分层协作；具体对比基线摘要未给出。",
    "knowledge": [
      "cross-shot consistency：跨镜头的角色/场景一致性",
      "story state：可追踪的叙事状态变量",
      "分层协作：规划层与生成层分工"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-42",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models",
    "url": "https://huggingface.co/papers/2611.34813",
    "layer": "推理 · 视觉推理",
    "problem": "视觉推理越来越交给视频生成模型来评：给首帧和文本，看能否生成目标达成的视频；但生成视频未必是求解该问题的最佳载体。",
    "idea": "改让编码 agent 写代码解题：把视觉推理转成可执行程序并用执行结果判定（标题即结论：编码 agent 是更强的视觉推理者）。",
    "innovation": "相对“用视频生成模型做视觉推理”的评测范式，改为由编码 agent 写程序求解。",
    "knowledge": [
      "视觉推理可表达为可执行代码",
      "视频生成式评测设定：首帧 + 文本 → 目标达成视频",
      "coding agent 能用执行反馈自我纠错"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-43",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "arXiv 摘要",
    "title": "ShowNow: Fine-Grained Speculative Streaming for Responsive World Models",
    "url": "https://huggingface.co/papers/2611.34693",
    "layer": "生成 · 世界模型",
    "problem": "交互式世界模型要按动作实时生成未来画面，现算的生成延迟直接压在“输入到显示”的链路上。",
    "idea": "细粒度投机流式：在视频播放的同时预先备好动作条件下的未来片段，把生成挪进播放窗口里。",
    "innovation": "相对“等动作到了再串行生成下一段”，改为播放期投机预生成以压低延迟；具体对比基线摘要未给出。",
    "knowledge": [
      "投机生成：先猜未来动作、提前算好候选",
      "input-to-display latency 是交互式生成的核心指标",
      "action-conditioned video：以动作为条件的未来预测"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-1",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "Dev.to 摘要",
    "title": "Why Your AI Release Notes Hallucinate: The \"Why vs What\" Problem in Git History",
    "url": "https://dev.to/necoz/why-your-ai-release-notes-hallucinate-the-why-vs-what-problem-in-git-history-5ch0",
    "layer": "数据与评测 · 发布说明与评估",
    "problem": "把原始 git diff 直接喂给 LLM，会得到貌似合理但虚构的 changelog；因为 diff 只有“改了什么”，没有“为什么改”。",
    "idea": "要提取真实的 why，必须补上关联 issue/PR 等意图来源，并用反事实评测检验生成的说明是否忠实。",
    "innovation": "相对“diff → 摘要”的单步做法，把意图来源（linked issues）与反事实评估纳入流水线。",
    "knowledge": [
      "git diff 只含 what，why 在 issue/PR/提交讨论里",
      "反事实评测：改一个前提，看结论是否还成立",
      "摘要幻觉多来自缺失上下文而非模型能力"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-2",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "Dev.to 摘要",
    "title": "Stop AI Agents Acting on Bluffs? A Strands Decider 2B Tool Gate Test",
    "url": "https://dev.to/aws-builders/stop-ai-agents-acting-on-bluffs-a-strands-decider-2b-tool-gate-test-5004",
    "layer": "系统 · 智能体工具调用",
    "problem": "Agent 在证据不足时仍“虚张声势”地调用工具，造成误操作；需要一道独立的工具门控来判断该不该调用。",
    "idea": "用 Strands Decider 2B 作为工具门控，在 16 个退款案例上与 Nova Pro judge 对比，测准确率、阈值、注入、延迟与成本。",
    "innovation": "相对让主模型直接决定工具调用，引入小模型 gate，并把注入/延迟/成本纳入评测。",
    "knowledge": [
      "tool gate：调用前的独立许可层",
      "judge model 与被评模型分离可降低自评偏差",
      "prompt injection 是工具门控的主要攻击面"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-3",
    "date": "2026-11-27",
    "channel": "论文",
    "basis": "Dev.to 摘要",
    "title": "Zero Repeat Regressions: The Golden Metric & The Future of Agentic Trust",
    "url": "https://dev.to/gde/zero-repeat-regressions-the-golden-metric-the-future-of-agentic-trust-4857",
    "layer": "系统 · 可靠性与评测",
    "problem": "修一个坏一个的“重复回归”会侵蚀对 agent 的信任；多数投票不是工程判断，无法保证不复发。",
    "idea": "用 375 张工单的实证账本、Boehm 缺陷成本曲线与 4 层验证栈，提出以“零重复回归”作为信任指标。",
    "innovation": "相对“多数投票/主观感觉”，把重复回归率变成可度量、可追责的工程指标。",
    "knowledge": [
      "Boehm 曲线：缺陷越晚发现，修复成本按 1:500:25000 放大",
      "4 层验证栈：单测/集成/系统/验收",
      "重复回归率比一次通过率更能反映信任"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-4",
    "date": "2026-11-25",
    "channel": "论文",
    "basis": "Dev.to 摘要",
    "title": "Can Your Agent Review Your Cloud Architecture?",
    "url": "https://dev.to/aws/can-your-agent-review-your-cloud-architecture-4coh",
    "layer": "应用 · 云架构评审",
    "problem": "Well-Architected 评审过去是数天的人工工作，难以规模化，也难在每次变更后重跑。",
    "idea": "Agent Toolkit for AWS 提供 Well-Architected skill，读取代码与配置，按六支柱给出评审。",
    "innovation": "相对人工评审，把评审知识封装为可复用的 agent skill，随代码变更自动重跑。",
    "knowledge": [
      "Well-Architected 六支柱：可靠性/安全/性能/成本/运维/可持续",
      "agent skill 把领域知识封装成可调用能力",
      "评审输入是代码与云配置，而非文档"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-5",
    "date": "2026-11-24",
    "channel": "论文",
    "basis": "摘要（与具身不直接相关）",
    "title": "9/UX: a Macintosh-inspired desktop for 9front",
    "url": "https://progrium.github.io/9ux/",
    "layer": "交互 · 桌面环境",
    "problem": "9front 的 rio 桌面可用性差，普通用户难以上手。",
    "idea": "用 Macintosh 经典桌面隐喻重做 9front 的交互层。",
    "innovation": "相对原生 rio，借用成熟桌面隐喻降低学习成本；与具身智能无直接关系。",
    "knowledge": [
      "9front 是 Plan 9 的社区衍生",
      "rio 是 Plan 9 的窗口系统",
      "经典桌面隐喻降低上手门槛"
    ],
    "confidence": "low"
  }
];
