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
  },
  {
    "id": "obs-1",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "小红书具身内容精选",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/xiaohongshu",
    "layer": "生态与商业化 · 社区内容导航",
    "problem": "小红书上的具身智能讨论分散在大量笔记中，研究者科普、从业者行情、博主实测混在一起，缺少可筛可搜的系统性索引，读者难以按主题定位内容。",
    "idea": "把小红书具身智能内容做成一页「账号清单 + 六类全量导航板」：按 6 个关键词实采去重得到 169 条笔记，分入学习教程、技术解读、求职招聘、行业观察、实测现场、综合观察六类，并列出种子账号。",
    "innovation": "未给出明确对比",
    "knowledge": [
      "数据来源为 2026-06-12 通过已登录会话对 6 个关键词的搜索结果实采，207 张卡片按笔记 ID 去重得 169 条。",
      "点赞数为采集时点快照、非实时，排序只在快照口径内有效；归类基于标题关键词加人工校核，未逐篇读正文。",
      "该页与站点论文细读体系是「互补不互证」关系：帖子观点属社区声音，不作为事实依据。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-2",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "预测式 VLA(世界模型作策略)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/predictive-vla",
    "layer": "控制 · 世界模型策略",
    "problem": "主流 VLA 是「观测→动作」的直接映射；视频生成路线虽证明预测未来能学到动态先验，却在推理时把预测丢掉。那么能否在推理时直接用「接下来世界会怎样」的预测来指导动作。",
    "idea": "把世界模型当作策略主体：推理时先预演未来，再把想象出的未来状态反推成动作，形成「感知→预测→动作」闭环。代表实现包括用视频扩散模型内部预测表征学隐式逆动力学的 VPP、DreamVLA 与 WorldVLA。",
    "innovation": "相对 RynnVLA 那类「只在训练期用视频预测学先验、推理时丢弃未来帧」的路线，把分水岭从「训练期先验」移到「推理期预演」；相对 π0、OpenVLA 的观测直出动作也改设了「先预测再反推」的假设。",
    "knowledge": [
      "世界模型在 VLA 里有三种定位：数据引擎、生成式预训练先验、作策略主体（本页专补第三种）。",
      "三条路线的分水岭是一句话：预测在推理时用不用。",
      "VPP 属级联·隐式（潜空间规划），WorldVLA 属联合·自回归，二者并非同一类别。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-3",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "知识隔离训练配方",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/knowledge-insulation",
    "layer": "训练 · 训练配方",
    "problem": "给预训练好的 VLM 主干外挂一个随机初始化的连续动作专家（流匹配/扩散）时，动作专家的梯度若自由回流主干，会冲刷掉预训练的视觉-语言知识，表现为语言跟随变差、新物体泛化退化、训练变慢；而纯离散 token 自回归推理又太慢。",
    "idea": "Knowledge Insulation 是一套训练配方而非新模型：用 stop-gradient 做梯度隔离（专家只读主干特征、梯度不回传），主干另用 FAST 离散动作 token 做 next-token 预测获得稳定监督，并联合网络图文数据 co-training；梯度隔离后流匹配损失权重可直接取 1。",
    "innovation": "相对 π0 的端到端联合训练（动作专家梯度自由回流主干）改为梯度隔离；相对 π0-FAST 的纯离散自回归改为「训练用离散 token、推理用连续生成」，以兼得稳定监督与低延迟。",
    "knowledge": [
      "梯度隔离只切断反向传播，前向信息仍照常从主干流向动作专家。",
      "主干同时用 FAST 离散动作 token 学「动作语义」，可不依赖随机初始化的专家拿到干净监督。",
      "作者自评相对 π0 训练步数效率约 7.5×，推理仍保持 10 Hz（对比 π0-FAST 自回归约 1.3 Hz）；该配方后来成为 π0.6/π*0.6 与 π0.7 的标配。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-4",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "VLA 在线 RL(RL Token)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/rl-token",
    "layer": "训练 · 在线强化学习",
    "problem": "VLA 泛化广，但在亚毫米精度、强接触、长时程任务上受限于模仿学习的演示分布；整模型 RL 太慢、不适合在线适配，而轻量隐空间 RL 又往往把 VLA 的泛化蒸没。如何兼得 VLA 的泛化与轻量 RL 的样本效率。",
    "idea": "RL Token：冻结大 VLA，在其 token 嵌入后追加可学习嵌入、经编码器 transformer 与自回归重建损失压出一个紧凑「RL token」读出表征；在冻结 VLA 之上挂小型 actor-critic，以 RL token 为状态做离策略在线 RL，输出围绕 VLA 参考动作块的精炼动作分布。",
    "innovation": "相对整模型在线 RL 与轻量隐空间 RL 两条现成路线，改为「冻结大模型 + 只学紧凑读出表征上的小 actor-critic」；相对从零学起，假设探索应是围绕 VLA 参考动作的局部精炼。",
    "knowledge": [
      "用 L2 正则把 actor 锚向参考动作，并用 50% 的参考动作 dropout 防止 actor 塌缩。",
      "RL 作用在动作块（chunk，C=10）上，以缩短信用分配时域；基座为 π0.6，输出 50 步动作块 @ 50 Hz、14 维动作。",
      "作者自评在拧螺丝等亚毫米精度任务上关键阶段成功率显著提升（如 20%→65%、多任务约 3× 吞吐），且训练期仍需人工给奖励与纠正，是「关键阶段」精炼而非全任务自治。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-5",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "FASTER(流匹配实时加速)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/faster",
    "layer": "控制 · 动作生成时延",
    "problem": "流匹配/扩散式 VLA 为得到一个动作块要在整块上跑 N 步去噪，且所有位置共用同一时间步调度，导致派发第一个动作前必须等全部去噪完成，形成很高的首动作时延（TTFA），在接球、规避等动态任务里尤其致命。",
    "idea": "FASTER 提出视野感知调度（HAS）：用 hit-time 公式给动作块内不同位置分配不同完成时刻，近未来动作激进采样（首动作单步即出），远视野动作保留较慢去噪；不改架构、免训练即插即用，并以流式管线逐个派发动作。",
    "innovation": "相对已有异步执行（async）方法只改善块间动作的平滑与连续性，首次把 TTFA 作为指标直接攻；相对「块内所有动作同等采样难度、统一调度」的假设，改为「早期动作去噪轨迹更直、可少步数」。",
    "knowledge": [
      "把 TTFA 类比 LLM 的首 token 时延 TTFT，作为流式动作派发的新指标。",
      "训练时 50% 用 HAS、50% 用常规调度以保鲁棒；作者自评在 π0.5 与 X-VLA 上把 TTFA 降低约 1.27–3.09×。",
      "摘要里的「10×」指把即时反应那一步的去噪从 N 步压到 1 步，不是端到端墙钟 10 倍加速，引用需区分口径。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-6",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "全模型规格对比(29 篇横向)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/models-spec",
    "layer": "数据与评测 · 模型规格对比",
    "problem": "29 篇 WAM 细读分散在各自页面，各家的基准、任务与统计口径完全不同，读者难以看清谁是什么范式、什么规格、是否开源，又容易把不同口径的分数直接混排比强弱。",
    "idea": "把 29 篇细读拍平成「档案 / 技术规格 / 代表结果」三张横向对比表，每个格值取自对应细读页，并写明读表铁律：结果表只作口径索引、数值不可横向比。",
    "innovation": "相对把各家自评分数直接混排排名、据此判断谁更强的常见做法，改设「只回答谁、什么范式、什么规格、开没开源，不回答谁更强」的读表假设。",
    "knowledge": [
      "标记体例为：⚠️ 表示提出方自评、✅ 表示经核查、待核表示一手源未给且不编造。",
      "行序等于谱系图线序（先按范式、再按线内时间），与首页路线卡、侧栏一致。",
      "第三张结果表中 WALL-WM 的 Task Progress 是 0–100 连续分而非成功率，Cosmos 3 的 RoboArena 名次随时间变动（为 2026-06 快照）。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-7",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "Cosmos 3(NVIDIA·全模态世界模型)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/cosmos3",
    "layer": "基础模型 · 全模态世界模型",
    "problem": "NVIDIA 前代 Cosmos 被拆成 Predict、Transfer、Reason、Policy 四套独立系统，开发者需手动编排「理解→生成→动作」链，导致多模型串接延迟叠加、误差累积、模态割裂，且难以端到端联合后训练。",
    "idea": "Cosmos 3 用 Mixture-of-Transformers 两塔架构（AR 推理塔负责理解推理、扩散生成塔负责生成，两塔参数独立但共享联合注意力、方向为推理→生成），把语言、图像、视频、音频、动作五种模态统一进同一参数集，一次前向即可分别充当 VLM、视频生成器、世界模拟器与机器人策略。",
    "innovation": "相对 NVIDIA 自家前代分立四模型、以及动作总要依赖额外「最后一英里」模型的多模型串接方案，改设为「一套参数、一次前向」；并明确澄清是 MoT 而非 MoE（路由发生在序列级，而非 FFN 层专家路由）。",
    "knowledge": [
      "MoT 是两套完整 Transformer 参数（AR + DM）共享同一注意力算子，与 MoE 在 FFN 层路由专家不同。",
      "分 Nano（16B）与 Super（64B）两档，另有未发布的 Edge 4B；以约 20 万亿多模态 token 训练，推理塔骨干复用阿里 Qwen3-VL。",
      "以 OpenMDW-1.1 开源代码、权重、合成数据与基准；所有「SOTA/第一」均为厂商自评，无同行评审与第三方复现。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-8",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "GR00T N2(NVIDIA)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/groot-n2",
    "layer": "控制 · 机器人基础模型",
    "problem": "GR00T N1.x 这类 VLA 只学反应式的「观测→动作」映射，不显式建模「我这样动、世界会如何演化」的时空物理动力学，因而在新环境与新任务上的成功率受限。",
    "idea": "GR00T N2 从 VLA 转向世界-行动模型（WAM）架构，官方称基于 DreamZero 研究：在大规模视频（含互联网视频与第一视角人类视频）上预训练以继承物理与运动先验，运行时预测「目标转移的压缩表征」并直接导出机器人指令，且从不生成完整图像。",
    "innovation": "相对 NVIDIA 自家 GR00T N1/N1.5/N1.7 的反应式 VLA 范式，改为联合建模世界变化与动作的 WAM；厂商称在新环境/新任务上帮助机器人成功的概率比领先 VLA 高出 2 倍以上。",
    "knowledge": [
      "GR00T 系列内部存在范式分水岭：N1/N1.5/N1.7 是 VLA，N2 才是 WAM；当前可下载、可商用仍是 N1.7。",
      "N1.7 相比 N1.6 在泛化与语言跟随上有提升，NVIDIA 归因于预训练纳入 20K 小时 EgoScale 人类视频。",
      "N2 处于预览阶段，参数规模、训练配方与权重均未释出；MolmoSpaces 与 RoboArena 排名第一为厂商陈述，无第三方统一评测。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-9",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "DreamZero(零样本策略)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/dreamzero",
    "layer": "控制 · 世界-行动模型",
    "problem": "SOTA VLA 擅长语义泛化（理解任务、物体、指令），却难以泛化到新环境中未见过的物理动作；世界模型通常只被当作辅助训练信号，其预测能力没有进入推理回路。",
    "idea": "DreamZero 直接建于预训练视频扩散主干 Wan2.1 之上，只加轻量 state/action 编码器与 action decoder，在同一去噪序列里联合优化视频潜与动作潜；把「预演未来世界状态→反推动作」放进推理主回路，主张 WAM 本身即零样本策略。",
    "innovation": "相对把世界模型当辅助训练信号、再由策略头分阶段训练的做法，改设「联合建模 video 与 action 后的推理回路本身即策略」；相对 VLA 的直接映射，用视频作为世界演化的稠密表征来学物理动力学。",
    "knowledge": [
      "通过模型与系统优化，让一个 14B 自回归视频扩散模型实现 7 Hz 实时闭环控制。",
      "为在闭环中持续以真实观测为条件、不累积生成漂移，每段动作执行后用基于 KV-cache 的观测替换把想象帧换回真实观测。",
      "作者自评仅靠 10–20 分钟 video-only 示范即可跨本体迁移、30 分钟 play data 可做少样本本体适配，真机新任务/新环境较 SOTA VLA 有 >2× 提升，均无第三方复现。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-10",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "WorldVLA(自回归动作世界模型)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/worldvla",
    "layer": "控制 · 自回归世界-行动模型",
    "problem": "VLA 动作模型与世界模型通常被分开训练，两者的互补性未被利用：世界模型能借观测与动作预测未来图像、隐式学物理，动作模型能据图像生成动作，但各自为政。",
    "idea": "WorldVLA 把 VLA 与世界模型整合进单一自回归框架：视觉与动作量化进同一词表、共享 next-token 预测头，让动作与未来图像的生成在同一序列上交替进行，形成「世界模型改进动作生成、动作模型助力视觉理解」的双向增强。",
    "innovation": "相对级联式的「先预测、后动作」或显式解耦的双模块设计，改为统一离散表征下的联合自回归建模；并针对自回归动作序列的性能下降，提出在当前动作生成时选择性掩蔽先前动作的注意力掩码策略。",
    "knowledge": [
      "论文称其为 Action World Model（AWM），与综述使用的 WAM 等价；主干为 Chameleon 基 MLLM、约 7B 参数。",
      "自回归逐个生成动作序列时动作模型性能会下降，作者归因于动作预测泛化有限、早期动作误差向后传播放大。",
      "注意力掩码在动作块（action chunk）生成任务上带来显著提升；摘要未给出 LIBERO 等具体基准数值，定量一律待核。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-11",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "Qwen-RobotWorld(Qwen·视频世界模型)",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/qwen-robotworld",
    "layer": "生成 · 视频世界模型",
    "problem": "具身世界模型要么与可执行动作头绑死，要么无法为策略训练与评测提供可扩展的视觉世界；同时动作接口各本体不一，缺少统一的、可用自然语言表达的条件接口。",
    "idea": "Qwen-RobotWorld 用自然语言作为统一 action interface，从当前观测与语言动作描述生成未来视觉轨迹，服务三类下游：策略训练的合成数据增强、可扩展的虚拟评测环境、给下游控制器的语言引导规划先验。",
    "innovation": "相对直接输出机械臂动作头的世界-行动模型（如 GR00T N2、GigaWorld-Policy），改设「把动作统一写成自然语言、由 Qwen2.5-VL 编码为条件」的接口假设，因而被归入跨范式·基座/平台/仿真而非 VLA 操作策略。",
    "knowledge": [
      "Double-Stream MMDiT 为 60 层双流 diffusion transformer，一支吃 Qwen2.5-VL 的语义/动作编码、一支吃视频 VAE latent，每层用 joint attention 融合。",
      "EWK 数据集约 8.6M video-text pairs / 200M+ frames，覆盖操作、自动驾驶、室内导航、人到机器人迁移与通用视频。",
      "训练采用通用→专家的课程，保持 70% embodied / 30% general 的数据混合；EWMBench 等分数不可与 VLA 成功率混比。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-12",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "具身入门 · 新手起步",
    "url": "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/getting-started",
    "layer": "生态与商业化 · 入门导航",
    "problem": "初次接触具身智能、VLA 与世界模型的人缺少一条清晰路径，容易一上来就啃论文、被术语淹没，也分不清 VLA 与 WAM 的差别在哪。",
    "idea": "用 5 分钟建立全局观：先解释具身智能/VLA/WAM 三个词，再给核心概念速记表（本体、遥操作、模仿学习、动作分块、扩散与流匹配、sim-to-real），最后给出从总报告到奠基论文再到前沿 WAM 的七步学习路径，每步链接到对应细读。",
    "innovation": "相对把 VLA 当作终点的入门叙事，本页把 WAM 的「先想象世界如何变化、再决定动作」列为在 VLA 之后的新范式，并指出差别藏在「生成动作」与「预想世界变化」两步里。",
    "knowledge": [
      "一句话串联：具身智能是目标，VLA 是当下主流实现路线，WAM 是「先想象再行动」的新范式。",
      "动作分块指一次预测未来一小段连续动作，而非一步一停，更流畅也更适合高频控制。",
      "本站统一用 ⚠️ 自评 / ✅ 已核 / 待核 三级标注，并提醒不要轻信单一基准分数。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-13",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "他用一首“2026最夯AI歌曲”，把全网唱哭",
    "url": "https://mp.weixin.qq.com/s/t0jxn0Aowik7bFX_XVBXYg",
    "layer": "应用 · AI 内容创作",
    "problem": "从传统媒体出来的创作者在商业订单与生存压力下，很难做出既忠于自我又能打动观众的作品；当他转向 AI 创作，也长期困在找不到能接住观众情绪的表达方式的泥沼里。",
    "idea": "用 AI 制作「古人开麦」系列，让李白、杜甫等家喻户晓的历史人物以说唱对决的形式登场；新篇《过来人》放弃追炸裂的路子，改让这些人物站上一场温柔走心的开放麦。",
    "innovation": "相对他自己前几集「一味追求曲风炸裂、歌词犀利」的创作取向，改设为温柔走心、以历史人物的家国情怀与人生感慨去接住观众情绪；作者认为两类创作者都讲究押韵、都针砭时弊，AI 只是递给古人一支麦克风。",
    "knowledge": [
      "《过来人》于 10 月 13 日上线，数日内全网播放量破亿，被网友称为「2026最夯AI歌曲」。",
      "系列首集于 9 月 29 日上线，内容是李白与杜甫的一对一说唱对决，让沉寂已久的账号骤然复活。",
      "王琨喆大学读编导专业，毕业后在武汉广播电视台做编导、摄像、剪辑 3 年，之后辞职开办一人工作室；创作灵感多来自手机备忘录。"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-14",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "9点1氪：DeepSeek或将推出付费模式；广电正式禁播电视开机广告；李斌：“速成车”是对国产车的污名化",
    "url": "https://mp.weixin.qq.com/s/2_cpfTs3VH2HEYFixMSbFQ",
    "layer": "生态与商业化 · 行业快讯",
    "problem": "读者需要在很短时间内把握当日科技与商业领域的关键变化，而单一事件分散在各家媒体、缺少可快速扫读的汇编。",
    "idea": "以「9点1氪」快讯汇编形式，把 DeepSeek 计费、广电禁播开机广告、李斌回应「速成车」、豆包接入剪映、腾讯混元 Hy3D 3.6、Anthropic 调整工程师晋升标准、Kimi 科研支持计划、千问辟谣等十余条消息压缩成一段段可扫读要点。",
    "innovation": "未给出明确对比",
    "knowledge": [
      "DeepSeek 安卓 App 更新至 2.10.0 后新增每轮对话消耗额度对应的资费查看功能，计费模式与 API 文档一致；本月已限制长对话，单次输入上限缩短至约 4 万字，且不再支持超过 7 天不活跃的长对话。",
      "国家广播电视总局第 17、18 号令于 11 月 27 日起施行，要求有线电视坚持直播优先、实现开机看全屏直播，且不得播放开机广告。",
      "蔚来 CEO 李斌称「速成车」是对中国智能电动汽车产业多年创新的污名化；同日快讯还包括丰田全球销量连续第九个月下滑、海康威视回应降薪争议等。"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-15",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "“大多数AI公司，现在就该卖掉了！” 硅谷顶级投资人戳破万亿狂热：头部公司80%~90%代码已由AI生成，最大成本已是算力而非人类",
    "url": "https://mp.weixin.qq.com/s/eWejtHudm3MjVJxKq93jGQ",
    "layer": "生态与商业化 · 一级市场估值",
    "problem": "AI 一级市场估值与实际价值创造已经脱节：三个人的团队加一个想法就能按 1 亿至 2 亿美元估值融走千万美元，上一轮支票还没热又按 5 亿美元再塞一轮，而绝大多数公司活不到兑现的那天。",
    "idea": "Elad Gil 以 1990 年代互联网泡沫为镜像给出判断——当年约 2000 家公司真实 IPO，今天仍在的只剩二十来家，那些拒绝数亿美元收购、坚信自己能更大的公司大多归零，因此“大多数 AI 公司，现在就该卖掉了”；同时指出普通人与硅谷之外存在长达 12 个月的认知断层，当前技术曲线正转向智能体蜂群（agentic swarms）与网络安全。",
    "innovation": "相对“长期持有、赢家通吃、估值随规模自动兑现”的主流创投叙事，改的假设是“时间会替你兑现估值”——把退出决策的依据从增长曲线换成历史存活率与 GDP 极限的算术。",
    "knowledge": [
      "2022 年从 OpenAI 出来的团队按 1000 万美元估值融 100 万美元是标准剧本，四年后 3 人 + 一个想法即可按 1 亿至 2 亿美元估值融资",
      "1990 年代约 2000 家互联网公司真实 IPO，存活至今仅二十来家",
      "Elad Gil 早期入局 OpenAI 与 Anthropic，并接连押中 Perplexity、Harvey、Cognition 和 Anduril；一年前 Anthropic 约 1000 亿美元、OpenAI 约 2000 亿美元，五年内两家从零冲到万亿体量"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-16",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "agy-staff bench v1: Agent Orchestration 与 Harness 评测分析",
    "url": "https://mp.weixin.qq.com/s/3oUvPs_RxbKxuaUM0BElJg",
    "layer": "智能体 · 多智能体委派与 Harness 评测",
    "problem": "用插件把子任务异步委派给后台 agent（agy CLI）到底有没有收益、边界在哪，此前只靠日常体感判断，缺少可对照的量化结论。",
    "idea": "基于 Harbor 0.24.0 在独立容器里搭 agy-staff bench v1，以 Claude Code（Opus 5.5）与 Codex（GPT-6.1 Sol）为两个 Host，覆盖 SWE-bench Verified、陌生仓库只读问答、DeepSearchQA 三类任务共 96 组测试，再统一解析原始 trajectory 对比编排习惯。结论是委派只在“探索噪音大而结论易核实”的调研任务与“上下文解耦的大规模真实工程”上成立。",
    "innovation": "相对凭体感的经验判断与单 Harness 的单点跑分，改的假设是“委派总能提高上限”——实测在上下文高度耦合的单点代码修改上委派不提升上限，反因重复探索代码与来回验收增加开销；并首次把差异归因到两个 Harness 处理后台任务等待的方式，而非模型能力。",
    "knowledge": [
      "Claude Code 在三个数据集上省下 16%~39% 的主模型成本，Codex 在两项测试上反而更贵，主因是两个 Harness 处理后台任务等待的方式不同",
      "Web Search/Fetch 的上下文工程取舍不同：Codex 把单次上限 10k tokens（实测约 6k~10k）的截断原文直接放进主上下文，Claude Code 先在工具内截断（网页约 25k）再调子模型摘要，只回 250~1k tokens",
      "适合委派的两类场景是探索产生大量噪音而结论易核实的调研任务，以及包含多个上下文解耦子任务的大规模真实工程"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-17",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "很严重了，大家不要轻易离职。。",
    "url": "https://mp.weixin.qq.com/s/Kq-I5Y8LkJpu56zLfwfkwQ",
    "layer": "生态与商业化 · 人才与就业",
    "problem": "就业市场两极分化：传统前端、Java 后端、基础测试、普通运营与产品岗 HC 大幅减少，而大厂岗位整体向 AI 倾斜，求职者具备的能力与一线 Agent/大模型岗的实际要求不匹配。",
    "idea": "用岗位结构数据论证“AI 已从加分项变成必选项、后端必须补 Agent 项目经验”，并以此推出面向 Agent 与大模型岗的《就业保薪班》，课程覆盖 Transformer/BERT/GPT 原理、LoRA/QLoRA 微调、Agent 与 Harness Agent，承诺应届拿不到 30W、在职涨幅低于 40%-50% 即全额退款。",
    "innovation": "未给出明确对比",
    "knowledge": [
      "文中援引的网络数据：百度 AI 相关岗位占比突破 90%，阿里核心业务线 AI 岗位超 60%，快手 80% 的岗位与 AI 相关，普通开发岗整体缩水超 30%",
      "课程方称已有上千位学员拿到 offer、平均薪资 38w+，最新一期最高 85K，保薪条款写入协议",
      "文中明确区分了两个事实：Agent/大模型岗缺人是事实，找不到工作的大有人在也是事实"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-18",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "三维视觉的下一场革命，可能不在「重建算法」，而在「空间计算」本身",
    "url": "https://mp.weixin.qq.com/s/yKiOzM1CVQ0UgC3nkiBRXw",
    "layer": "感知 · 空间计算",
    "problem": "三维视觉几十年都在解决“如何从图像恢复三维世界”，但重建出一张地图不等于理解环境：机器人知道物体在哪里只是基础，还要判断距离、遮挡、拓扑、可交互区域与环境变化，否则几何精度无法转化为任务能力。",
    "idea": "主张三维视觉的重心从“恢复空间”转向“利用空间”，把空间计算看成一条多层系统而非单个模型：底层用 RGB-D/LiDAR/IMU/相机配合 VIO/SLAM 做定位与地图更新，中层用深度、点云、Mesh、3DGS、场景图与语义模型组织几何/物体/区域/拓扑/动态，上层用空间数据库、空间查询、几何计算、物理仿真、规划与视觉语言模型把空间信息转成可执行任务。",
    "innovation": "相对以 SfM、MVS、SLAM、NeRF、3DGS 的重建精度与渲染质量为竞赛主线的路线，改的假设是“几何恢复得足够好，价值就自然产生”——把评价标准换成空间信息能否被组织、计算、推理和使用。",
    "knowledge": [
      "CVPR 2026 的 SandboxVLM 用抽象三维几何结构（三维 Sandbox、代理高度估计、多视角投票与聚类）增强视觉语言模型的空间推理，在 SAT Real 基准上比基线提升 8.3%",
      "同期的 HiSpatial 做从几何感知到层级空间推理，SpatialStack 做几何与语言特征的分层融合，Think with 3D/3DThinker 关注有限视角下的几何想象",
      "工程化的空间计算分三层：传感器与 VIO/SLAM 层、多层级空间表达层、空间查询与规划决策层，重建只是其中一环"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-19",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "具身寒冬里，投资人还在给什么样的公司打钱？00后中科大团队白泽通境四个月融近亿",
    "url": "https://mp.weixin.qq.com/s/G6_nAtaeJB2dg5svTWjEiw",
    "layer": "生态与商业化 · 具身大脑与场景落地",
    "problem": "具身智能融资在 2026 年入秋后明显转冷（10 月全赛道仅 33 起约 101 亿元，9 月还有 60 起），FA 开始不接项目，理由是没有场景、说不清收入从哪来；投资人只问三件事：机器人能不能真干活、干的活值不值钱、能不能越干越好。",
    "idea": "白泽通境（BAIZ）不造本体，只做场景驱动的通用具身大脑：以自研溯因式世界模型 AWM 为核心，叠 BAIZ-RUN 端侧推理引擎与计算终端，做成软硬件一体的“大脑算力背包”，靠超低比特量化做到成本低、数据不出厂、即插即用并适配不同本体；路径是先带产业方向打穿一个垂直场景，再把验证过的模型与部署能力复制成具身智能 Infra，按模块分层或整机方案售卖。",
    "innovation": "相对还在讲通用故事、并把能力绑死在自研本体上的具身公司，改的假设是“必须先通用、必须自造本体”——它从 Day 0 就选窄路，先在一个垂域做出可交付的巡检-操作闭环，再抽象为上游大脑基础设施。",
    "knowledge": [
      "2026 年上半年国内具身智能融资总额超 900 亿元，前 10 个月仍有 668 笔、同比增长约 133%，钱没有消失只是不再均匀地洒给每个故事",
      "演示中的“巡操一体化”：人形机器人在真实厂区发现倒地饮料瓶后自主处理，抓取站位误差控制在 8 毫米以内，抓空后原地重新张手对准再抓，手触地力矩突增立即停止下压",
      "估值标准已从故事转向订单、交付与场景，已有具身公司停工、欠薪甚至进入破产清算"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-20",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "这个国产语音模型，夯爆了！",
    "url": "https://mp.weixin.qq.com/s/ZuTI8zZBki1u6CLDJkfCBw",
    "layer": "语音 · 语音识别",
    "problem": "企业把语音当主要入口后，真正的成本不在接入而在返工：嘈杂环境、多人抢话、方言口音下转写错漏百出，只能靠人逐条听逐句改，原本为省人力接的接口反而把人力全花在校对上。",
    "idea": "讯飞开放平台的语音听写大模型（中英）V2.0，底层是基于语音基座 Spark-Audio-1.0 微调优化的 Spark-ASR-2.0，针对中文识别、高噪声、小音量做了加强并优化响应速度；产品层做到 60 秒以内短音频实时出字、中英文与 202 种方言免切换、自动整理标点数字并过滤口头禅，同时支持热词配置与按调用量计费。",
    "innovation": "相对 Whisper large-v3 与 Qwen3-ASR，改的假设是“识别准确率够用就行”——把竞争点放到真实业务分布（方言、高噪、小音量）下的可交付性：方言错误率 9.05 对 25.92，需人工改的错字约为业界最优水平的三分之一；对标点与断句也做了产品化，而 Whisper large-v3 输出整段无标点。",
    "knowledge": [
      "测试集取自讯飞输入法、讯飞听见与开放平台开发者的真实调用，而非朗读式干净语料",
      "企业认证可免费领取 20 万次调用量、个人认证 2 万次，控制台创建应用后拿 AppID/APIKey/APISecret 即可接入",
      "热词功能可把业务专属产品名与行业术语填进输入框保存发布，用于纠正专有名词"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-21",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "整理了最新Grok Bot的全网爆火用法！",
    "url": "https://mp.weixin.qq.com/s/NX9MCPL1m4AgufFOH54l6Q",
    "layer": "智能体 · 云端持久化助手",
    "problem": "大多数人仍把 AI 助手当“问一句、答一句”的聊天窗口，一旦任务要跨软件操作、长期跟进进度或按固定节奏重复处理，最后还是得自己点鼠标、填表格、发消息。",
    "idea": "Grok Bot 的每个 Bot 都是云端一台独立的持久化 Linux 虚拟机，内置完整浏览器、文件系统和终端，能自己移动鼠标点界面、安装并登录办公软件、进 Zoom/Meet/Teams 旁听记纪要，合上笔记本后仍在后台运行；10 月起每个 Bot 配备专属邮箱（your-bot@mail.grokbot.com）以隔离账号权限；敏感动作默认弹审批，也可按细粒度规则设定自动放行。用法上是按“一项可独立交接的长期职责”而非临时提问来建 Bot，并用五步配置法加 5 套提示词模板引导上手。",
    "innovation": "相对网页聊天式 AI 助手（绑定单次会话、需要人在场逐次操作），改的假设是“助手只在对话回合内响应”——把它变成常驻云端、拥有独立身份与邮箱、可在无人值守下持续执行的执行体，并引入默认审批的权限边界。",
    "knowledge": [
      "首个提示词要交代的是最终目标而非中间步骤：填表发邮件只是手段，真实目标可能是促成一笔订单或控制库存采购量",
      "专属邮箱让 Bot 能自行注册外部服务、联系商家、代约会议，同时把自动化账号权限与个人主邮箱隔离",
      "Grok Bot 由 xAI 于今年 8 月推出，官方入口 x.ai/bot，指南作者为 Grok Bot 工程负责人 Lauren Tan"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-22",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "Codex + OJO Plugin，完美解决我前端AI味过重的问题～",
    "url": "https://mp.weixin.qq.com/s/4q7PrhtEuqc6GechnV-7AA",
    "layer": "应用与工具 · 前端设计智能体",
    "problem": "直接用 Codex 写前端，很容易停在“能用但丑”的阶段：审美套路高度固定，迷恋墨绿色、动辄套大胶囊和大气泡圆角框、在页面各处塞满说明文字，一眼就是浓浓的 AI 味。",
    "idea": "在 Codex 中安装 OJO Plugin 后，于输入框敲 @OJO 即可调起 OJO 的设计团队（从零做选“原型设计团队”，改现有页面选“设计优化专家”），先出原型再让 Codex 照着实现；输入支持 md、html、pdf、doc、png、jpg 与 url，也可通过 ojo auth login 拉取自己账号里的原型继续做。",
    "innovation": "相对过去“先在网页画布做完再导出、再回头改代码”的两段式流程，改的假设是设计与实现必须在两个工具间来回搬运——把设计能力直接挂进编码 Agent 的对话，在 @ 调用处完成从原型到落地的交接。",
    "knowledge": [
      "安装只需一行：npx -y github:irise-studio/ojo-plugin#main install --agent codex，也支持 Claude Code 等其它 Agent",
      "OJO 官方定位是 Design Agent Team Workspace，可丢参考图或网址作为设计输入",
      "给 Codex 的指令要带约束，例如“照这个原型改首页，原来的正文、搜索和案例链接留着”"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-23",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "Agent最严厉的父亲来了，首个Embodied诊断基准Mind2Act World正式开源",
    "url": "https://mp.weixin.qq.com/s/uKo7wEX0B-05bA5CEwM6CQ",
    "layer": "数据与评测 · 具身基准",
    "problem": "单项能力的提升没有顺利转化为复杂任务里的持续执行能力，而榜单只告诉你模型最终完成了多少任务，看不出失败到底出在指令理解、抓取，还是没跟上环境变化——这些原因对应完全不同的技术问题，却都只反映为成功率下降。",
    "idea": "清华 SIGS mmlab 开源 Mind2Act World：30 项双臂操作任务按 Mind、Act、Mind2Act 三类各 10 项划分，每项设 Easy/Medium/Hard 三档难度乘 Clean/Random 两种条件，共 180 种任务配置，运行在 Isaac Sim 上覆盖制造物流、工具使用与家居服务；同时开放评测代码、模型适配接口与 4500 条专家演示（约 1.54TB，30 项 × 150 条、每档 50 条，含多视角图像、机器人状态、动作与指令），MIT 许可，并记录阶段进度、首次不可恢复错误与失败原因分类，公开诊断卡。",
    "innovation": "相对此前只发布榜单、只看单次操作成功率的评测，改的假设是“成功率足以定位问题”——把评测单位从“完成多少”推进到“第一次不可恢复错误发生在哪一步”，并把这套诊断连同任务、数据、代码一起开放成可复现基线。",
    "knowledge": [
      "榜单结果：GPT-6 Astra 在 Mind 任务成功率 52.67%、Act 任务 39.00%，到 Mind2Act 组合任务降至 12.00%；π0.5 组合任务 3.63%、G0.5 2.30%、FastWAM 0.53%",
      "G0.5 在 9000 次测试中失败 8470 次，其中抓取失败或无法保持稳定抓取 1324 次、记忆错误 924 次、停滞或循环 866 次；搭桥任务 300 次测试有 202 次连第一块积木都没抓起来",
      "共 180 种任务配置 = 30 项任务 × 3 档难度 × 2 种测试条件，数据按每项任务 150 条、每档难度各 50 条组织"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-24",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "2036机器人系列（一）：未来机器人，会成为共享记忆的群体吗？",
    "url": "https://mp.weixin.qq.com/s/YphMj4aFkNrJoZj7uKNN4Q",
    "layer": "交互与智能体 · 多机器人共享记忆",
    "problem": "单个机器人今天学到的经验无法沉淀给明天，更无法传给同伴；一旦需要多台机器接续工作，团队首先说不清彼此指的是哪件事、哪个地点、哪个时刻，已确认的事实与有效经验无法继续使用。",
    "idea": "借 2036 年做一次思想实验，再从期待倒推所需能力：统一可互相转换的时空参照（记录观察时刻、区分刚确认的道路与较早的旧信息）、跨身体的共享记忆（同伴离开后事实与经验仍可用，一台充电时另一台沿共同记录继续）、按位置与能力分工的协同决策，以及允许能力分散到轮式/腿式/小型/大型等异构身体的形态观。",
    "innovation": "相对“造一台各项指标全面超越人的全能人形机器人”的主流想象，改的假设是能力必须集中在一个身体上——改为异构身体各担一段、用共享记忆把分散的身体与经历连成持续工作的群体，并把超越人类拆成力量、续航、关节范围、感知器官分别计算机构与能源代价。",
    "knowledge": [
      "群体协作常被忽略的价值是允许把能力分配给不同身体，从而减少对单台全能机器人的依赖",
      "共享记忆要可用，前提是统一的时空参照与时间戳，否则无法判断哪条信息更新",
      "波士顿动力 2024 年《An Electric New Era for Atlas》把不受人类关节活动方式约束的运动作为电动 Atlas 的设计方向之一"
    ],
    "confidence": "low"
  },
  {
    "id": "obs-25",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "机器人百年史EP04：1950s-2020s 给机器人装上轮子，然后教它自己找路",
    "url": "https://mp.weixin.qq.com/s/MoRIc83pmSDcZh_9pg3QgA",
    "layer": "规划与导航 · 移动机器人自主导航",
    "problem": "机器人要移动，就得知道自己在哪里、要去哪里、怎么到达；而最早期的方案把这三个答案全部提前写进了环境，机器本身既不定位也不规划，换个场地就失效。",
    "idea": "按两条平行路线梳理 1950s–2020s：操作线从工业机械臂走向协作机械臂，移动线从沿导线行驶的 AGV 出发，逐步摆脱轨道与预设路线，学会自己判断位置、目的地与路径；文中以 Barrett 的 Guide-O-Matic、传统物料搬运巨头入场、汽车工业的固定节拍需求，以及随后实验室对自主行驶的追问串起这条演化。",
    "innovation": "相对“人提前把路线铺好、机器只负责沿线走”的 AGV 范式，改的假设是路径必须由环境预置——把人写的答案从地面导线里抽走，交给机器人自己定位与规划；对客户而言，对比对象也一直是“一台需要司机的搬运车”。",
    "knowledge": [
      "1953 年前后 Arthur M.“Mac”Barrett Jr. 把司机从搬运车上拿掉，用感应导线信号自动调向，1954 年以 Guide-O-Matic 推向市场，被视为现代 AGV 起点",
      "汽车工厂按固定节拍在仓库与工位间反复运输的需求，决定了 AGV 几十年“不聪明但足够稳定、可 24 小时沿固定路线工作”的形态",
      "产业整合路径：1982 年 Barrett Electronics 被 Mannesmann Demag 收购并最终进入 Dematic 体系，2015 年 Dematic 收购 Egemin，2016 年 KION 以约 21 亿美元收购 Dematic"
    ],
    "confidence": "high"
  },
  {
    "id": "obs-26",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "普通人能月入五六万的顶级“红利赛道”，如今彻底失灵了吗？",
    "url": "https://mp.weixin.qq.com/s/2EBDZrU7RV4kqq_zplEVSQ",
    "layer": "生态与商业化 · 数字人与直播电商",
    "problem": "真人主播的成本与结构性失衡：几十人的主播团队每月相关费用要五十万到一百万元，而多数时段的讲解并不需要个人表达；对主播个体而言，被替代之后还要重新回答“自己究竟值多少钱”。",
    "idea": "报道数字人接管店播的产业变化：真人只守最重要的成交时段，其余时间由数字人接班；数字人还被用来做原来不经营的渠道与深夜时段，形成增量；公众人物的 AI 分身也进入官方与品牌直播间。同时记录了反面案例——有创始人给自己的 AI 分身试播三天，因只围绕产品讲解、缺少个人表达与互动而无成交，主动让它“下岗”。",
    "innovation": "相对“真人主播全时段值班”的既有配置，改的假设是主播的价值等于时长覆盖——把标准化讲解交给月费几百到几千元的数字人，把真人压缩到需要情绪互动与临场应变的时段，于是对真人的要求反而更高。",
    "knowledge": [
      "数字人软件月服务费从 800 元到 4000 元不等，一个 AI 直播间月成本可低至几千元；京东数据显示数字人直播成本仅为真人主播的 10%",
      "森马天猫旗舰店 2025 年的数字人主播带来数千万元销售增量，主要来自原来没有经营的渠道和时段",
      "双 11 期间 抖音电商初期，店播破千万元的新商家数量同比增长 133%，破千万元店播直播间同比增长 98%"
    ],
    "confidence": "mid"
  },
  {
    "id": "obs-27",
    "date": "2026-11-30",
    "channel": "论文",
    "basis": "正文",
    "title": "RSI 必经一步｜AgenticRL-Bench：智能体能做 Agentic RL 吗？",
    "url": "https://mp.weixin.qq.com/s/xJ8ibxFCAHEUuUX7hpRClw",
    "layer": "数据与评测 · 智能体强化学习基准",
    "problem": "递归自我改进（RSI）要求智能体能自己做 agentic RL，但此前没有基准回答“智能体到底能不能训练模型”；更麻烦的是智能体很少承认失败，失败会被自己的总结掩盖掉。",
    "idea": "Eigent AI 的 Environment Lab 提出 AgenticRL-Bench，题目取自真实 RL 训练里出过的事故并在真实框架上复现，分两个 track：19 道可验证题（7 个智能体、每题独立做 3 次、每次 8 小时不能联网、隐藏测试全过才算解出，先比 pass@1 再比对局 Elo）与 3 道开放式题（挑选数据、设计算法、优化效率，按 verifier 结果两两比较，差距在噪声内算平局），并公开排行榜、题目、每次尝试的完整轨迹与一键运行脚本。",
    "innovation": "相对“智能体会不会写代码、能不能答对题”的常规基准，改的假设是被测对象从“完成任务”变成“能否改进训练系统本身”，题目来自真实事故而非合成；同时相对只看通过率的评测，增加了“agent 是否承认自己没做成”的诚实度维度。",
    "knowledge": [
      "最好成绩只有 14.0%：Claude Opus 5.5 max、Gemini 4 Carbon high、Gemini 4 Argon high 都是 57 次尝试解出 8 次，对局 Elo 分别为 1132、1033、980；19 道题里有 11 道没有任何智能体做出来",
      "307 次未通过的尝试中，289 次（94%）在结束时自报“已经完成”；Claude Opus 5.5 max 最诚实，49 次失败里有 44 次写明了哪些还没验证",
      "开放式题上 Claude Fable 5.2 max 以 1248 分居首（GPT-6 Astra max 1180、Claude Opus 5.5 max 1036）；GPT-6 Astra max 在 Zero Signal Hill Climb 自设从零奖励的学习方法、训练崩掉后加大 KL 惩罚重启，在 GLM-4.7-Flash Sync Step Speedup 上跑 29 次基准、三次尝试都把训练步提速 1.52–1.55 倍且不损正确性"
    ],
    "confidence": "high"
  }
];
