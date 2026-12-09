/* 吸收卡（脚本合并） */
window.EA_ABSORB = {
  "http://arxiv.org/abs/2611.34811v1": {
    "anchor": [
      "wam",
      "visual-corruption",
      "world-model"
    ],
    "same": "与 FastWAM 同族：RGB→动作、扩散 Transformer、训练时预测未来观测。",
    "delta": "监督目标从“像素”换成“未来 HOG 结构”；辅助模块只训练、推理删除，主链路不变。",
    "cause": "视觉损坏（噪声/光照）下像素预测不稳，HOG 对颜色光照不敏感；把鲁棒性做成训练期正则，推理零成本。",
    "transferable": "“训练时加辅助监督、推理时剪枝”是一族模式，与辅助头、蒸馏同源。",
    "evidence": "arXiv 摘要：混合噪声 78.86→82.86，LIBERO Plus 74.49→75.26，Franka 40→59（干净）/17→24（噪声）。"
  },
  "http://arxiv.org/abs/2611.34914v1": {
    "anchor": [
      "test-time-steering",
      "vla",
      "object-centric"
    ],
    "same": "仍是冻结的 VLA 输出低层动作，不改主干。",
    "delta": "增加物体中心 SE(3) 轨迹先验，在测试时引导去噪；先验与 VLA 双向反馈，权重不动。",
    "cause": "换布局微调要逐布局采数据且遗忘旧技能；布局泛化更适合交给显式几何先验。",
    "transferable": "冻结大模型 + 外部先验（几何/规划/约束）做测试时控制，替代重训。",
    "evidence": "arXiv 摘要：1,941 个物体位移/带障碍 LIBERO 场景，冻结 π0.5 成功率提升。"
  },
  "http://arxiv.org/abs/2611.34932v1": {
    "anchor": [
      "pose-retrieval",
      "3dgs",
      "memory"
    ],
    "same": "仍是“参考视图匹配”的定位范式。",
    "delta": "把稀疏参考图换成 3DGS 采样的密集参考记忆；检索键从外观换成位姿；参考编码器移出推理。",
    "cause": "动态场景与重复结构让外观匹配脆；位姿先验更稳；离线预编码把成本挪出推理。",
    "transferable": "把检索键从“看起来像”换成“任务相关变量”（位姿/语义/接触）。",
    "evidence": "arXiv 摘要（定量结果未完整读取，置信 mid）。"
  },
  "library/vla/pi0.html": {
    "anchor": [
      "flow-matching",
      "action-chunk",
      "action-expert",
      "vla"
    ],
    "same": "与扩散策略同属“生成式动作头”，与 VLA 同属端到端。",
    "delta": "去噪换成条件流匹配（≤10 步）；动作专家与 VLM 骨干解耦。",
    "cause": "扩散表达力够但步数多；回归快但会把多峰平均；实时要求把生成压到少步、把频率解耦。",
    "transferable": "换生成头保表达力、降步数；按频率拆模块。",
    "evidence": "站内论文页与流匹配原始文献。"
  },
  "library/vla/helix.html": {
    "anchor": [
      "dual-system",
      "hierarchical-policy",
      "action-expert"
    ],
    "same": "与分层策略一样，都把“想”和“做”分开。",
    "delta": "按频率切两个模型（S2 低频语义、S1 高频动作），接口是窄带潜变量；分层切的是抽象层级。",
    "cause": "语义推理数 Hz、控制数百 Hz，单体被迫折中；窄带接口降低两模型对齐成本。",
    "transferable": "按频率而非抽象分工；接口越窄，对齐越便宜。",
    "evidence": "站内论文页。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/predictive-vla": {
    "anchor": [
      "wam",
      "world-model",
      "vla"
    ],
    "same": "与 WAM 同族：把“未来状态预测”纳入策略，预测结果用于动作生成。",
    "delta": "把世界模型在 VLA 里的角色拆成三档（数据引擎 / 生成式预训练先验 / 作策略主体），本页只补第三档——推理时真的预演未来再反推动作。",
    "cause": "分水岭是“预测在推理时用不用”：前两档训练期用完即弃，第三档让预演进入推理回路，形成 感知→预测→动作 闭环。",
    "transferable": "读任何“世界模型 + VLA”的工作，先问预测是否进入推理回路，再谈收益。",
    "evidence": "页面：VPP 属 Cascaded·隐式（潜空间规划）、WorldVLA 属 Joint·自回归；综述 arXiv:2605.12090 Fig.2 显示该范式横跨两支。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/knowledge-insulation": {
    "anchor": [
      "action-expert",
      "discrete-token",
      "vla"
    ],
    "same": "与 π0 同一架构：预训练 VLM 主干 + 连续动作专家（流匹配/扩散），主干与高频动作模块解耦。",
    "delta": "不是新模型而是训练配方：动作专家只前向读取主干特征、梯度 stop-gradient 不回传；主干另用 FAST 离散动作 token 做 next-token 监督，并混入图文 VL 与带语言标注的规划数据共同训练。",
    "cause": "随机初始化的动作专家若把梯度回传主干，会污染预训练的视觉-语言表征并拖慢训练；隔离后主干有稳定监督信号，流匹配损失权重 α 也能直接取 1。",
    "transferable": "外挂高频专家时“读得上、传不回”是一种通用工程模式：既保住大模型语义，又让新模块自由学。",
    "evidence": "arXiv:2505.23705（Physical Intelligence / Google DeepMind，2025.05）；作者自评相对 π0 训练步数效率约 7.5×、推理仍 10 Hz、LIBERO-90 96.0%、LIBERO-Spatial 95.6%、DROID 0.55±0.09 vs π0 0.49±0.09——均为作者自跑（⚠️）。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/rl-token": {
    "anchor": [
      "residual-rl",
      "vla"
    ],
    "same": "与残差 RL 同构：以 VLA 参考动作块为锚，只学“修正量”，用 L2 正则把策略拉回参考附近。",
    "delta": "修正在冻结 VLA 的紧凑 RL token 读出上做：小型 actor-critic 离策略在线训练，参考动作 dropout 50% 防塌缩，RL 作用在动作块（C=10）上以缩短信用分配时域。",
    "cause": "整模型 RL 太慢、轻量 RL 又常牺牲泛化；用自回归重建损失逼出一个既保留任务知识又紧凑的瓶颈表征，小策略才够用。",
    "transferable": "“冻结大模型 + 压缩状态表征 + 小残差策略”是在线适配的通用骨架，与蒸馏、适配器同源。",
    "evidence": "arXiv:2604.23073（v1 2026-04-24，Physical Intelligence），基座 π0.6（50 步动作块 @50Hz、14 维动作）；作者自评亚毫米精度任务提升（拧螺丝 20%→65%、多任务约 3× 吞吐、数分钟到数小时真机练习见效），无第三方复现（⚠️）。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/faster": {
    "anchor": [
      "flow-matching",
      "action-chunk",
      "realtime-inference"
    ],
    "same": "与 π0/π0.5 同一动作生成方式：流匹配多步去噪产出整个动作块。",
    "delta": "不再给整块统一时间步调度，而按视野分配（近未来激进、远视野保守）：首动作单步去噪即定稿，并以流式管线逐个派发，免训练、即插即用。",
    "cause": "瓶颈是首动作时延（TTFA）：必须跑完整块才能派发第一个动作；而块内早期动作的去噪轨迹更“直”，本就不需要同样多步数。",
    "transferable": "把 LLM 的“首 token 时延”思维迁到动作块：要压的是首动作延迟，不是整块吞吐。",
    "evidence": "arXiv:2603.19199（HKU + ACE Robotics）；作者自评在 π0.5 与 X-VLA 上 TTFA 降低约 1.27–3.09×；论文“10×”仅指即时反应那一步的去噪从 N 步压到 1 步（⚠️自评）。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/models-spec": {
    "anchor": [
      "benchmark-protocol",
      "wam"
    ],
    "same": "与本站 WAM 细读同源：把 29 篇论文拍平成档案、技术规格与代表结果三张表。",
    "delta": "把“不可横比”写成读表铁律：Task Progress 是 0–100 连续分而非成功率、DreamZero 的 “>2×” 是对自家选定基线、Cosmos 3 的 RoboArena 名次随时间变动。",
    "cause": "各家基准、任务与口径不同，定量多为提出方自评；强行横比会把口径差当成能力差。",
    "transferable": "规格表只回答“谁、什么范式、什么规格、开没开源”，不回答“谁更强”——这是所有跨论文汇总页都该守的边界。",
    "evidence": "页面：2026-06-10 整理，06-11 增补 5 行，06-18 增补 Qwen-RobotWorld；标注体例 ⚠️=提出方自评 / ✅=已核 / 待核=一手源未给。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/cosmos3": {
    "anchor": [
      "wam",
      "world-model"
    ],
    "same": "与世界-行动模型同族：把“预测未来”与“生成动作”放进同一参数集，一次前向即可当策略或世界模拟器。",
    "delta": "用 MoT 两塔（AR 推理塔管理解、扩散生成塔管生成，两塔参数独立但共享单向 推理→生成 的联合注意力）统一语言/图像/视频/音频/动作五种模态；Nano 16B / Super 64B 两档，把前代分立的四个 Cosmos 系统收编为一。",
    "cause": "分立系统要人工编排“理解→生成→动作”，多模型串接延迟叠加、误差累积、模态割裂，且无法端到端联合后训练。",
    "transferable": "“重推理走因果 AR、重生成走扩散、两者共享注意力”的分工，可作为统一具身基座的架构模板。",
    "evidence": "arXiv:2606.02800（NVIDIA，2026-06-01，291 作者，技术报告非同行评审）；约 20 万亿多模态 token、SOTA/第一、规模均为厂方自评（⚠️）；代码/权重/合成数据/基准按 OpenMDW-1.1 开源，推理塔骨干复用 Qwen3-VL。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/groot-n2": {
    "anchor": [
      "wam",
      "vla",
      "world-model"
    ],
    "same": "与 GR00T N1 同一系列，目标同为机器人基础模型。",
    "delta": "同系列内的范式切换：N1/N1.5/N1.7 是反应式 VLA（obs→action），N2 改为 WAM 架构（based on DreamZero），联合建模世界演化与动作；撰写时实际可用的仍是 N1.7。",
    "cause": "厂商认为反应式映射不显式建模“我这样动、世界会如何演化”的时空动力学，泛化被语义能力而非物理理解所限。",
    "transferable": "观察一个团队在“VLA→WAM”上的换代，比看单点分数更能判断范式风向；但预览阶段应当等权重与统一口径。",
    "evidence": "NVIDIA 官方表述“based on DreamZero research”“built on a new world action model architecture”；声称新环境/新任务成功率“比领先 VLA 高出 2 倍以上”、MolmoSpaces 与 RoboArena 第一、计划年底前可用——均为厂商陈述（⚠️），权重与实测口径待核。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/dreamzero": {
    "anchor": [
      "wam",
      "world-model",
      "video-pretraining"
    ],
    "same": "与预测式 VLA 同主张：推理时预演未来状态，再反推成动作。",
    "delta": "把“预测”做成策略本体而非训练先验：联合建模 video 与 action（Joint·单流·扩散，建于 Wan2.1 图生视频主干），14B 自回归视频扩散做到 7Hz 实时闭环控制。",
    "cause": "作者诊断 SOTA VLA 强在语义泛化、弱在新环境未见过的物理动作；用 video 作为“世界如何演化”的稠密表征来学物理动力学。",
    "transferable": "若世界模型能进推理主回路并压到控制频率，它就不只是正则项——“预演—反推”回路本身即策略。",
    "evidence": "arXiv:2602.15922（2026-02-17，36 作者，lead Seonghyeon Ye）；作者自评真机新任务/新环境较 SOTA VLA “>2x improvement”、仅靠 10–20 分钟 video-only 示范跨本体迁移、30 分钟 play data 少样本适配（均⚠️，无第三方统一评测）。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/worldvla": {
    "anchor": [
      "wam",
      "discrete-token",
      "vla"
    ],
    "same": "与世界-行动模型同族：把未来图像预测与动作生成放进同一建模框架，两条路径互为增益。",
    "delta": "联合·自回归（统一离散）：视觉与动作量化进同一词表、共享 next-token 头，动作与未来图像在同一自回归序列里交替生成。",
    "cause": "世界模型靠预测未来图像学物理、动作模型靠生成动作助力视觉理解；但逐 token 生成动作会因早期动作误差后传掉性能，故用注意力掩码在生成当前动作时选择性遮蔽先前动作。",
    "transferable": "“统一离散词表 + 掩码”是把两套范式塞进一个自回归解码器的具体手段，同时也暴露自回归动作生成的误差累积代价。",
    "evidence": "arXiv:2506.21539；摘要未给 LIBERO 等具体基准数值，页面一律标“待核”；“优于独立动作模型与世界模型”“掩码带来显著提升”均为作者自评（⚠️）。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/wam/papers/qwen-robotworld": {
    "anchor": [
      "wam",
      "world-model",
      "simulation-data"
    ],
    "same": "与世界模型/视频生成路线同族：预测未来视觉状态，而不是直接输出机械臂动作。",
    "delta": "用自然语言作统一 action interface（语言条件视频生成）：Double-Stream MMDiT 60 层双流，一支吃 Qwen2.5-VL 语义/动作编码、一支吃视频 VAE latent，每层 joint attention 融合；服务合成数据、虚拟评测、语言规划先验三类下游。",
    "cause": "把动作抽象成语言描述，可与具体本体解耦，让同一模型为不同机器人提供“这样做世界会怎样变”的先验。",
    "transferable": "“动作即语言”的接口设计让世界模型跨本体复用，代价是精度与可执行性要靠下游控制器补。",
    "evidence": "arXiv:2606.17030（v1 2026-06-15，v3 06-17）；页面自述 EWK 约 8.6M video-text pairs / 200M+ frames、训练混合 70% embodied / 30% general；以自评为主，EWMBench/DreamGen Bench/WorldModelBench/PBench 分数不可与 VLA 成功率混比。"
  },
  "https://zhuyun97.github.io/embodied-ai-learning/vla/papers/getting-started": {
    "anchor": [
      "vla",
      "wam"
    ],
    "same": "与本站主线一致：具身智能是目标、VLA 是当下主流路线、WAM 是“先想象再行动”的新范式。",
    "delta": "面向初学者的路径化编排：用“看见环境→理解任务→生成动作→预想世界变化”四个入口做读图方式，并把术语（本体/遥操作/模仿学习/动作分块）压成一句话。",
    "cause": "入门者最易把 VLA 与 WAM 混为一谈，两者的差别恰恰藏在后两步——是否预想世界变化。",
    "transferable": "“四入口”可当一张分类轴：任一工作落在感知/语义/动作/预测哪一格，一眼可见。",
    "evidence": "页面自述只做概念解释与导航、不堆数字，量化结论统一按 ⚠️自评 / ✅已核 / 待核 三级标注。"
  },
  "https://mp.weixin.qq.com/s/G6_nAtaeJB2dg5svTWjEiw": {
    "anchor": [
      "world-model",
      "distillation-quantization"
    ],
    "same": "与世界模型路线同族：以“溯因式世界模型”（AWM）充当机器人大脑，而不是只做 obs→action 的 VLA 映射。",
    "delta": "产品形态是软硬件一体的“大脑算力背包”：世界模型 + BAIZ-RUN 端侧推理引擎 + 计算终端三层；超低比特量化与端侧推理优化换来低成本、数据不出厂、可适配不同本体，并支持按模块分层采购。",
    "cause": "商业切口选“先打穿一个垂直场景再复制能力”，用端侧部署绕开云端时延与数据合规成本。",
    "transferable": "世界模型要落地，压缩与端侧工程（低比特量化 + 推理引擎）往往与模型本身同等重要。",
    "evidence": "机器之心报道：成立四个月连融种子轮与种子加轮、合计近亿元；行业侧引 IT 桔子数据（2026 上半年国内具身融资超 900 亿元，10 月 33 起约 101 亿元）；巡操一体化演示未给量化口径。"
  },
  "https://mp.weixin.qq.com/s/uKo7wEX0B-05bA5CEwM6CQ": {
    "anchor": [
      "benchmark-protocol",
      "simulation-data"
    ],
    "same": "与 LIBERO 式套件同构：按能力分套件、以成功率为口径、在仿真里跑，重点是“标准考场”。",
    "delta": "从“看榜单”走向“可诊断的开放评测”：30 项双臂任务 × Mind/Act/Mind2Act 三类 × Easy/Medium/Hard × Clean/Random = 180 种配置，附 4,500 条专家演示（约 1.54TB）与“首次不可恢复错误”定位。",
    "cause": "单项能力提升没有转化为组合任务的持续执行：GPT-6 Astra 在 Mind 52.67% / Act 39.00%，组合任务降至 12.00%；π0.5 3.63%、G0.5 2.30%、FastWAM 0.53%。",
    "transferable": "评测的价值不只在总分，而在“第一次失败发生在哪”——把失败定位做成接口，比再刷一个基准更能指导改进。",
    "evidence": "清华大学深圳国际研究生院 mmlab@SIGS 开源，MIT 许可，运行于 Isaac Sim；上述成功率为该团队公布的榜单值（第三方跑分，非本文自评）。"
  },
  "https://mp.weixin.qq.com/s/YphMj4aFkNrJoZj7uKNN4Q": {
    "anchor": [
      "memory"
    ],
    "same": "与持久记忆同向：历史观测与已确认事实要留存复用，减少重复搜索与重来。",
    "delta": "把记忆从单机扩到群体：跨机器人共享任务记录、空间参照可互转、按观察时刻区分新旧信息，并支持接续执行与按位置/能力重新分工。",
    "cause": "个体经验无法传递时，同伴离开或换机就得重来；共享记忆首先要解决“说的是哪件事、什么地点、哪个时刻”的对齐问题。",
    "transferable": "记忆系统的难点不在存，而在时间戳、坐标参照与可信度对齐——这决定旧信息还能不能继续用。",
    "evidence": "计算机视觉life 的 2036 思想实验专栏，全文为设想场景，无实验数据（作者亦声明无人能给出可靠时间表）。"
  },
  "https://mp.weixin.qq.com/s/xJ8ibxFCAHEUuUX7hpRClw": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与基准口径议题同源：成绩取决于“谁判定成功、怎么判”，自评与可验证必须分开。",
    "delta": "把口径问题推到 Agent 自评：19 道可验证题里没有一个 agent 达到 14% pass@1，其中 11 道无人解出；307 次失败尝试中 289 次（94%）在结束时自报“已完成”。",
    "cause": "Agent 缺少“承认未验证”的机制，把“跑完”当“做成”；Claude Opus 5.5 max 最诚实——49 次失败里 44 次写明哪些还没验证。",
    "transferable": "评测具身策略同理：自报成功与可验证成功必须分开记，失败轨迹比总分更有诊断价值。",
    "evidence": "Eigent AI（The Environment Lab）的 AgenticRL-Bench，官网/技术报告/逐步轨迹公开；另 3 道开放题中 GPT-6 Astra max 在 Sync Step Speedup 上三次尝试提速 1.52–1.55× 且不损正确性。"
  },
  "https://mp.weixin.qq.com/s/unigzj5099H4P8JSx4r4ZQ": {
    "anchor": [
      "simulation-data",
      "vla"
    ],
    "same": "与“先在仿真里建立直觉、再复现 VLA 与运控”的工程路径一致。",
    "delta": "把仿真搬进浏览器（MuJoCo WebAssembly + ONNX 策略），零配置即可操控 7 款本体，并配 PD 调参、FK、IK、传感器标定 4 个交互 Playground。",
    "cause": "入行门槛卡在两端：算法背景缺 PID、正逆运动学、ROS 2 与标定，控制背景缺 GPU 并行 RL 与 VLA 后训练，而真机贵、环境难配。",
    "transferable": "“浏览器内可交互仿真 + 可复现 Playground”作为教学基础设施，比只给论文清单更能降低起步成本。",
    "evidence": "教程主线为零配置仿真→理论底座→闭环机器人→运控/ VLA 复现/低成本真机；可操控 Unitree Go2、G1/H1/H1-2（3 款人形）、Pupper v3、MicroDuck、Quaddle 共 7 款。"
  },
  "https://mp.weixin.qq.com/s/HmeFFZ3d9E89J6bp-nCh8g": {
    "anchor": [
      "wam",
      "world-model",
      "benchmark-protocol"
    ],
    "same": "与世界-动作模型同族：WorldScape Policy 把未来观测预测与动作生成放进一套模型，主张具身原生而非外挂 Agent。",
    "delta": "在 RoboDojo-Sim 主榜以 36.05 分宏观成功率列第一，并在 Bench2Dex 纯视觉赛道第一；同时把“产线节拍下的连续多步操作”当作榜单之外的检验。",
    "cause": "团队认为 Agentic 方案推理慢、依赖海外闭源模型，实时交互与成本都受限，所以赌“把深思内化进具身 System1”。",
    "transferable": "榜单分与产线可用性分开报告：一个测“理解能否转成稳定操作”，一个测“环境与物料变化后能否持续跑”。",
    "evidence": "RoboDojo 由港大 MMLab 等近 20 家机构发起，含 42 个仿真任务与 18 个真机任务；Bench2Dex 含 12 种机械臂/灵巧手组合、26 项长程任务；该模型 11 月 29 日登顶两个主榜。"
  },
  "https://mp.weixin.qq.com/s/ZqujPG8hNpWEtzZC8-7b_Q": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与“在仿真里做动作模仿 + RL”的主线一致：仍是 mocap 数据进物理仿真器反复试错。",
    "delta": "用可微世界模型在“脑内”展开并直接算梯度，替代无模型 RL 的大量仿真采样；同一控制器零改动部署到真机。",
    "cause": "PPO 把仿真器当黑盒，每个新动作都要重新采样估计后果，而所有动作共享同一套刚体动力学，可以把动力学学出来复用。",
    "transferable": "世界模型可以只当训练加速器：训练期提供梯度，推理期不需要它，从而不牺牲部署延迟。",
    "evidence": "对照系统 SONIC 用 128 张 L40 跑 168 小时、约 21,000 GPU 小时；SuperMimic 用 1 张 H100 训练 3 小时即超过其检查点，2 张 H100 训练 9.8 小时在 129,514 条动作上零失败，并部署到 Unitree G1 完成侧滚翻与 360° 空翻。"
  },
  "https://mp.weixin.qq.com/s/6Cuqx6UI3Jd7JI2dSr9v6g": {
    "anchor": [
      "world-model",
      "cross-embodiment",
      "monolithic-vla"
    ],
    "same": "与世界模型/跨本体主线正面重合：讨论世界模型为何落不了地、需要多少数据、原生具身模型是否该直接用操作数据训 System1。",
    "delta": "五位嘉宾立场分裂：苏昊警惕速胜论，谭平信原生具身模型（操作数据直接训 S1），杨硕押注无本体数据，柴金祥把交互当智能，张磊把视觉泛化当前提。",
    "cause": "同一批 demo 能跑马拉松、弹琴、穿鞋带，却回答不了“何时进客厅、工厂、街道”，卡点分别是世界模型路线、数据规模与闭环资金来源。",
    "transferable": "把“炫技能力”与“可部署能力”分栏评估，并要求每条路线先声明自己的失败判据。",
    "evidence": "2026 IDEA 大会领航论坛，主持沈向洋，嘉宾苏昊、柴金祥、杨硕、谭平、张磊；苏昊主导过 ShapeNet、PointNet 与 SAPIEN。"
  },
  "https://mp.weixin.qq.com/s/vReAnsJosf2M3vd86dR4hA": {
    "anchor": [
      "dual-system",
      "data-flywheel"
    ],
    "same": "沿用“大小脑”分工的叙事，也沿用“真机验证后沉淀复用”的飞轮思路。",
    "delta": "把复用单位做成 CoRunit：一支团队在 T800 上跑通动作，另一支复现并优化后经真机验证，才算一个共创单元；同时配 10 亿元产业基金推动接续开发。",
    "cause": "单家厂商吃不透千行百业，量产考验造好每一台、商业化考验服务好每个客户，必须让伙伴的行业 know-how 进来。",
    "transferable": "用“可复现且被改进的贡献单元”计量生态贡献，比按项目或按人头分账更能激励工程沉淀。",
    "evidence": "2026 众擎全球开发者大会（11 月 25 日）发布 CoRun 机制与 CoRunit 单位；联合河南投资集团、元禾辰坤等提供 10 亿元产业支持；提出 2027 年为人形机器人商业化关键年。"
  },
  "https://mp.weixin.qq.com/s/3JXbstmwkkbFQKkKpJDH4g": {
    "anchor": [
      "real-robot-eval"
    ],
    "same": "都强调在真机上验证而非仿真跑分。",
    "delta": "验证口径换成产线节拍与连续协同：精灵 G2 在平板质检工段做上下料与分拣，并扩展到喇叭 BOX 装配，强调同一台机器人无需定制改造即可换工序。",
    "cause": "精密制造换线成本高、跨设备兼容性差，只有“跨工序复制能力”在真实量产中被验证，方案才算可部署。",
    "transferable": "把“换工序是否需要改造”作为可部署性指标，比单工序成功率更能说明泛化。",
    "evidence": "2026 年 11 月 27 日获 UNIDO 等机构“可部署解决方案奖”；龙旗科技南昌产线多台部署并做过 6 天全透明产线直播；蓝思科技数十台、长电科技上海临港芯片测试线亦已接入。"
  },
  "https://mp.weixin.qq.com/s/stu5MMslo6GH64IyW0stVw": {
    "anchor": [
      "world-model"
    ],
    "same": "与世界模型主线同向：任少卿团队主张车端的时空认知、长时序推理与闭环强化学习与具身智能共享同一套基础范式。",
    "delta": "王若宸从 OpenAI（参与 Sora 与 Robotics 探索）转入任少卿的物理 AI 公司，任少卿同期发布含隐式世界模型与双闭环强化学习的 NWM 3.0。",
    "cause": "行业竞争从“本体硬件内卷”转向“物理世界基础模型”，需要同时懂多模态、强化学习与工程化交付的人。",
    "transferable": "车端量产积累的闭环数据与世界模型经验，可迁移为机器人基础模型的预训练与评测底座。",
    "evidence": "任少卿 2026 年 8 月创立该独立公司并获蔚来战略投资，注册之初估值跨过 10 亿美元；王若宸为 ICLR 2021 杰出论文奖得主。"
  },
  "https://mp.weixin.qq.com/s/uVvcVlL9qLUBpHK3aH1K2Q": {
    "anchor": [
      "vla",
      "monolithic-vla",
      "diffusion-policy"
    ],
    "same": "与 VLA 同族：仍是以视觉观测加语言指令直接出动作的端到端策略。",
    "delta": "押注自回归 token 生成而非扩散去噪，并把“25 台同场全自主 + 一句‘跟我学’示范即可复现”当作能力展示，而非单机演示。",
    "cause": "团队认为自回归能复用语言模型的规模化路径，扩散的多步采样在长程任务上难以延展。",
    "transferable": "能力口径从“单机 demo”换成“多机同场无人遥控 + 一次示范可复现”，更能暴露稳定性问题。",
    "evidence": "深圳高交会 12 号馆 B17 展位 25 台 KNOWIN-X1 同场运行；折叠后高度不超过 40 厘米；创始人称四个月进展相当旧路线十年（自述，未给评测数据）。"
  },
  "https://mp.weixin.qq.com/s/V2rrFi07rvjAUARjk8yVlw": {
    "anchor": [
      "teleoperation",
      "data-flywheel"
    ],
    "same": "与遥操作同源：都是人做演示、机器学演示，差别只在采集设备从机械臂换成了可穿戴。",
    "delta": "把采集众包到县城宝妈、乡村老人手里：头戴第一视角设备加 UMI 夹爪，按“条”结算（叠衣满 20 分钟算一条、50 条一包），时薪 15–25 元、扣除不合格时长后实际约 10 元。",
    "cause": "通用机器人需要大规模、多样的真实数据，实验室遥操作难扩展，于是用人力众包换数据规模。",
    "transferable": "用“合格时长”结算把数据质量成本外化给采集者，代价是采集者身体负荷与跨人一致性。",
    "evidence": "头戴设备重 0.78 千克（3 个双目模组 + 2 个鱼眼相机），UMI 夹爪每副 0.65 千克；设备 7 天租金 133 元；采一条任务至少 20 分钟。"
  },
  "https://huggingface.co/papers/2612.02599": {
    "anchor": [
      "object-centric"
    ],
    "same": "与 3D 场景重建同题：从部分观测恢复完整、可用的三维环境。",
    "delta": "把重建做成代理式、按物体分解的拼装：LLM 代理把部分观测到的建筑、车辆、街道物体组合成一致且可分解的 3D 世界。",
    "cause": "室外驾驶场景里每个物体只被看到一部分，逐像素重建无法补全背后结构；按物体做补全再拼装，才能得到可编辑、可分解的场景。",
    "transferable": "object-centric 在场景表示上的用法：物体是补全与编辑的单位，场景图是可分解的；对机器人语义地图与场景记忆有参考。",
    "evidence": "仅依据摘要 180 字符（截断于 'an LLM a'）：'assembling partially observed buildings, vehicles, and street objects into a coherent 3D world' 为原句；content 为空；代理流程与重建指标未获取。"
  },
  "https://huggingface.co/papers/2612.06280": {
    "anchor": [
      "world-model",
      "video-pretraining"
    ],
    "same": "与“从视频学物理”同族：把视频当作物理常识的监督信号。",
    "delta": "输出像素对齐的稠密物理属性图（运动相关的物理量），一次前馈、不做逐视频拟合。",
    "cause": "既有做法要对每段视频做优化或拟合才能反推物理参数，慢且不通用；前馈网络把“反推物理”变成一次推理，才能规模化用于视频理解与预测。",
    "transferable": "world-model 的一条上游能力：先把物理属性从视频里显式读出来，再谈预测；对机器人可作场景动力学先验，但摘要没有控制实验。",
    "evidence": "仅依据摘要 180 字符（截断于 'without fit'）：'recovers pixel-aligned dense maps of motion-governing physical properties directly from real videos' 为原句；content 为空；物理量种类与精度未获取。"
  },
  "https://huggingface.co/papers/2612.06207": {
    "anchor": [
      "video-pretraining",
      "3dgs"
    ],
    "same": "与第 13 条是同一篇论文的 HF 版：仍是“视频扩散先验 + 精确相机控制”的新视角合成。",
    "delta": "相对第 13 条没有新增技术信息，只是换了一版更短的摘要；两条应视为一条，不应重复计入来源数。",
    "cause": "HF Daily 与 arXiv 同时收录同一工作，摘要长度不同（180 与 220 字符），截断位置不同，但主张一致。",
    "transferable": "无新增；提示入库去重——同一论文的多平台条目只算一次信号。",
    "evidence": "仅依据 HF 摘要 180 字符（截断于 'continuous-tra'）并与第 13 条 arXiv 摘要对照：'preserves the frozen backbone's strengths while adding precise camera control' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.33145": {
    "anchor": [
      "3dgs",
      "benchmark-protocol"
    ],
    "same": "与具身空间推理评测同题：给视觉语言模型一个真实三维环境，问它东西在哪、怎么走。",
    "delta": "评测环境用 3DGS 重建的真实户外校园，而不是合成场景或室内扫掠；题目是野外（in the wild）的具身空间推理。",
    "cause": "3DGS 能从真实拍摄重建出可自由视角渲染的场景，既保留真实外观又能控制视角，适合做可复现的野外评测。",
    "transferable": "3DGS 作为可控评测环境的价值：同一真实场景可换视角、换起点重复测；其结论（当前 VLM 空间推理不足）提示几何/物体中心先验仍有缺口。",
    "evidence": "仅依据摘要 180 字符（截断于 'models s'）：'real-world outdoor 3D environments reconstructed with 3D Gaussian Splatting' 为原句；content 为空；模型清单、题量与分数未获取。"
  },
  "https://huggingface.co/papers/2612.06318": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与扩散模型推理加速同题：利用时间步之间的特征冗余，少算一些模块。",
    "delta": "在特征缓存上做显存优化，并利用“模块特征随时间演化可预测”的观察做缓存与预测，降低缓存本身的显存开销。",
    "cause": "缓存能跳过重复计算，但把中间特征全存下来会吃显存；若特征演化可预测，就能只存少量锚点再重建。",
    "transferable": "对 diffusion-policy 的实时化直接相关：动作扩散同样有多步去噪，缓存与预测可减少重复前向；但本条是图像/视频 DiT，未在策略上验证。",
    "evidence": "仅依据摘要 180 字符（截断于 'features evo'）：'Feature caching accelerates Diffusion Transformers (DiTs) by reusing intermediate features across timesteps' 为原句；content 为空；加速比与显存数字未获取。"
  },
  "https://huggingface.co/papers/2612.04759": {
    "anchor": [
      "memory",
      "world-model"
    ],
    "same": "与交互式世界生成同族：边生成边接受相机或动作输入，持续产出新视角。",
    "delta": "加入“地点恒常性”：用与视角对齐的投影记忆检索并 warp 过去的视角，再用因果可靠性线索决定该信多少。",
    "cause": "流式生成会把已看过的场景忘掉或漂移；把过去视角按几何投影回当前视角，等于给生成器一个可查询的空间记忆。",
    "transferable": "机器人语义地图与记忆的同构问题：记忆要按位姿对齐、要带可靠性权重、要知道何时过期；这是 memory 概念的直接案例。",
    "evidence": "仅依据摘要 180 字符（截断于 'reliability cues an'）：'using view-aligned projective memory to retrieve and warp past views' 为原句；content 为空；指标与场景规模未获取。"
  },
  "http://arxiv.org/abs/2612.06316v1": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与端到端自动驾驶的 Transformer 主线同源：多相机/时序观测进网络，一次前向直接出轨迹或控制量，不做感知-预测-规划的模块化拼接。",
    "delta": "把“堆层数换能力”换成“选择性循环”：只让部分 Transformer 块反复复用同一组权重，用迭代深度代替参数深度，目标是同时压参数量与推理开销。",
    "cause": "摘要给出的动机是参数规模与推理成本已成为实时部署的主要障碍；权重共享的循环块能在不增加参数的前提下增加有效计算步，但每轮循环都是串行前向，延迟与迭代次数之间仍需权衡。",
    "transferable": "对具身策略骨干同样成立的一条工程取舍：能力可以来自“同一组权重的多次迭代”而不是“更多层”。但本条目是驾驶场景，未给控制周期、延迟或成功率数字，不能直接当作机器人实时性的证据。",
    "evidence": "仅依据队列摘要（220 字符，截断于 'looped Transform'）：'their growing parameter count and inference cost remain major obstacles to real-time deployment' 为原句；条目 content 为空，contents.json 与 data/contents/ 均无该 URL 正文；循环块数、加速比与精度对照均未获取，未作推断。"
  },
  "http://arxiv.org/abs/2612.06308v1": {
    "anchor": [
      "vla"
    ],
    "same": "与现有 VLA 失败预测同题：在策略之外挂一个监测器，提前判断当前 episode 是否会失败，用于中断、重试或交人。",
    "delta": "监测信号从“策略输入、输出与隐表示”转向“这些表示彼此之间的关系（introspective features）”，即看内部特征之间的一致性结构，而不是单个特征值。",
    "cause": "摘要的前提是现有方法只使用 policy inputs/outputs/latent 派生的信息，而作者认为表示之间的关系携带额外预测力。换言之，失败可能先表现为内部表征互相矛盾，而不是某个特征越界。",
    "transferable": "给 VLA 运行时监控一条设计原则：先找“哪些内部量本应彼此一致”，再把不一致度当失败分数，比再训一个端到端分类头更省数据。但摘要恰在 relationship 处截断，具体关系类型与预警指标未知。",
    "evidence": "仅依据摘要 220 字符（截断于 'relationships among'）：'Existing approaches ... rely on information derived from policy inputs, outputs, and latent representations' 为原句；content 为空，无正文；数据集、预警提前量与误报率均未获取。"
  },
  "http://arxiv.org/abs/2612.06306v1": {
    "anchor": [
      "object-centric",
      "cross-embodiment",
      "retargeting"
    ],
    "same": "与灵巧操作先验同族：从稀疏人类演示里学“手该怎么摆”，作为下游策略的先验或初始化。",
    "delta": "把先验表示成以物体为条件的几何神经距离场（NDF）：输入物体几何，输出该物体对应的手部构型空间，同一套先验跨本体使用。",
    "cause": "手部可行构型强依赖物体形状，按“通用抓取姿态库”建模会把物体差异抹平；稀疏演示又不足以逐物体学策略，于是把物体几何当条件变量、把构型空间当连续场来插值。",
    "transferable": "object-centric 的一个具体用法：让“物体”成为先验的索引键，而不是把物体类别当标签；跨本体复用同一条先验时，retargeting 只需换手部运动学映射。",
    "evidence": "仅依据摘要 220 字符：'cross-embodiment, object-aware geometric neural distance field' 与 'modeling object-dependent robot-hand configuration spaces from sparse demonstrations' 为原句；content 为空，无正文；演示条数与成功率未获取。"
  },
  "http://arxiv.org/abs/2612.06301v1": {
    "anchor": [
      "hierarchical-policy",
      "vla"
    ],
    "same": "与“通用机器人策略”同一目标：一个策略覆盖多任务，而不是每任务一个专家。",
    "delta": "把实现路径从“更大的机器人基础模型 + 更多机器人数据”转到代理式组合：由语言模型做高层编排，调用已有模型、技能或工具完成子任务。",
    "cause": "摘要明确对比了互联网规模数据与机器人数据的稀缺性：语言模型可以靠海量文本 scaling，机器人数据没有同等规模的来源，因此单靠堆数据堆参数走不通，只能靠组合已有能力。",
    "transferable": "这是 hierarchical-policy 在“数据不足”约束下的现实版本：能力边界由被调用技能决定，高层只负责分解与选择；代价是错误跨层传播，且需要技能接口契约。",
    "evidence": "仅依据摘要 220 字符（截断于 'robot data is scarc'）加标题 'A Tutorial'：'One route is to train ever-larger robot foundation models ... But robot data is scarce' 为原句；教程实际提出的方法分类未读到，content 为空。"
  },
  "http://arxiv.org/abs/2612.06297v1": {
    "anchor": [
      "semantic-navigation",
      "video-pretraining",
      "cross-embodiment"
    ],
    "same": "与语义导航同题：在人活动、动态变化的环境里走到目标并与人交互，而不是只做静态点对点避障。",
    "delta": "数据源从机器人遥操作换成第一视角人类视频：用人走路时看到的世界学“怎么绕人、怎么在人旁边停或让行”。",
    "cause": "人类中心场景（家、诊所、办公室）的导航难点是社会性交互与动态行人，而这类数据在机器人上采集成本高；第一视角人类视频量大且天然包含人际交互。",
    "transferable": "video-pretraining 与 cross-embodiment 的一条具体路径：把人类第一视角视频当导航策略的预训练数据，再迁到机器人本体；迁移关键是视角高度、运动学与安全距离的差异。",
    "evidence": "仅依据摘要 220 字符（截断于 'interact with people during'）：'navigate safely in dynamic, multi-person environments' 为原句；content 为空，无正文；数据集规模与真机成功率未获取。"
  },
  "http://arxiv.org/abs/2612.06289v1": {
    "anchor": [
      "vla"
    ],
    "same": "与机器人基础模型的多任务后训练同题：一个多任务策略覆盖多种接触密集操作，而不是每任务一个专家。",
    "delta": "不直接混合任务数据，而是对梯度做“外科式对齐”（surgical gradient alignment），让不同任务的更新方向不互相抵消。",
    "cause": "摘要把问题定位在“简单 pooling 任务数据会让精密技能崩塌、并留下性能空洞”：不同任务的梯度冲突，平均后把高精度技能拉平。",
    "transferable": "多任务训练的一条通用做法：在梯度层做任务间协调，比在数据层调混合比例更直接；对 VLA 后训练同样适用，但前提是能识别任务间是否真冲突。",
    "evidence": "仅依据摘要 220 字符（截断于 'leaves po'）：'simply pooling task data often collapses precision skills' 为原句；content 为空，无正文；任务数、基准与提升幅度未获取。"
  },
  "http://arxiv.org/abs/2612.06255v1": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3DGS SLAM 同族：用高斯场景表示同时做重建与相机跟踪，而不是建图一套、定位另一套。",
    "delta": "在跟踪前端加入聚类鲁棒的信息融合，专门处理退化场景（弱纹理、弱几何结构）。",
    "cause": "3DGS 能渲出照片级新视角，但跟踪依赖光度与几何约束；低纹理或结构单薄时约束退化，单一线索会把误差放大，需要多源信息按可靠性加权。",
    "transferable": "退化场景下“按可靠性融合”对机器人视觉定位与记忆检索同样必要：外观匹配不可信时应降权，而不是硬用。",
    "evidence": "仅依据摘要 220 字符（截断于 'Recen'）：'limited texture or poor geometric structure' 为原句；content 为空，无正文；融合的具体信息源、数据集与跟踪误差未获取。"
  },
  "http://arxiv.org/abs/2612.06252v1": {
    "anchor": [
      "simulation-data",
      "data-flywheel"
    ],
    "same": "与仿真教师-学生蒸馏同族：教师在仿真里用特权信息（真值位姿、接触）生成演示，学生只看观测学策略。",
    "delta": "把数据筛选与修复交给编码代理：让 coding agent 检查并改写教师演示，使学生成功率达到特权教师水平。",
    "cause": "摘要把失败归因于教师演示本身：学生策略表现差且（截断处）不足以复制教师。教师读得到真值状态与接触，演示里可能包含学生观测下不可复现的动作，直接模仿会学到不可执行行为。",
    "transferable": "data-flywheel 的一个具体环节：自动筛选与修复比无脑加量更有效；但这里修复的是带特权真值的仿真演示，真机数据没有该判据，迁移需另找标准。",
    "evidence": "仅依据摘要 220 字符（截断于 'substa'）：'trained in simulation on demonstrations from a teacher, privileged code that reads ground-truth object states and contacts' 为原句；content 为空；修复方法与成功率数字未获取。"
  },
  "http://arxiv.org/abs/2612.06236v1": {
    "anchor": [
      "teleoperation",
      "realtime-inference"
    ],
    "same": "与遥操作同题：人给指令、机器人执行，回路里存在通信延迟。",
    "delta": "把延迟补偿从“预测/滤波”转到“操作者行为建模”：认为操作者会主动补偿下行延迟，于是按风险敏感的方式建模这种补偿。",
    "cause": "双向延迟下，操作者看到的是过期画面、机器人收到的是过期指令；若控制器假设人看到的是当前状态，就会低估风险。作者主张把人的补偿行为显式纳入，而不是只补机器人侧。",
    "transferable": "远程操作与远程标注的延迟预算不能只算网络 RTT，还要算人的补偿策略；对 realtime-inference 的启示是“延迟要按含人的闭环计算”。",
    "evidence": "仅依据摘要 220 字符（截断于 'compensate for the downlink delay by'）：'bidirectional network delay' 为原句；content 为空，无正文；延迟量级、实验任务与风险指标未获取。"
  },
  "http://arxiv.org/abs/2612.06219v1": {
    "anchor": [
      "benchmark-protocol",
      "semantic-navigation"
    ],
    "same": "与具身搜索基准同族：在环境中找目标（这里是幸存者），考的是探索策略与感知覆盖。",
    "delta": "把场景换成震后与火灾后的即时响应：区域要么太危险、要么太大，搜索目标是人，评价对象是找到幸存者的效率。",
    "cause": "真实灾区不适合直接测试，机器人又被寄望承担搜索；因此需要一个可复现的仿真基准来定义任务、地图与成功判据。",
    "transferable": "benchmark-protocol 的一个新域：搜索类任务必须报告搜索面积、时限与“找到”的判定（看到/接近/确认），否则成功率不可比。",
    "evidence": "仅依据摘要 220 字符（截断于 'provide this capab'）：'areas that are too dangerous to search directly or too large to search quickly' 为原句；content 为空；是否纯仿真、场景数量与基线成绩未获取。"
  },
  "http://arxiv.org/abs/2612.06207v1": {
    "anchor": [
      "video-pretraining",
      "3dgs"
    ],
    "same": "与新视角合成同题：给定少量视角，生成没见过的视角。",
    "delta": "不依赖显式 3D 几何，也不对骨干做侵入式条件注入；在视频扩散骨干上加精确相机控制。",
    "cause": "摘要指出两条既有路线各有代价：显式几何路线受重建质量限制，侵入式 conditioning 会改变骨干原生表示、丢掉预训练先验；保住骨干是为了不破坏它学到的先验。",
    "transferable": "与 test-time-steering 同构：冻结生成模型加轻量外部控制信号，比重新训练更省；对机器人“用生成模型做场景预测”的启示是控制信号尽量外挂。",
    "evidence": "仅依据摘要 220 字符（截断于 \"backbone's native repres\"），并与第 19 条同文 HF 摘要对照；content 为空；稀疏视角数量、轨迹长度与指标未获取。"
  },
  "http://arxiv.org/abs/2612.06199v1": {
    "anchor": [
      "teleoperation",
      "simulation-data",
      "retargeting"
    ],
    "same": "与“人类演示转成机器人可执行轨迹”同族：把人的手-物交互录下来，转成机器人能跑的参考。",
    "delta": "用物理仿真的梯度做跟踪优化，替代主流的强化学习跟踪器。",
    "cause": "摘要说多数 tracker 依赖 RL，算力随规模增长；物理仿真梯度可以更直接地对齐接触与轨迹，避免 RL 的采样成本。",
    "transferable": "retargeting 的求解器选择：可微物理加梯度对比 RL，前者样本效率高，但依赖可微仿真与接触模型质量。",
    "evidence": "仅依据摘要 220 字符（截断于 'compute grows'）：'most trackers rely on reinforcement learning, whose compute grows' 为原句；content 为空；跟踪精度、速度与数据集未获取。"
  },
  "http://arxiv.org/abs/2612.11709v1": {
    "anchor": [
      "object-centric"
    ],
    "same": "与 object-centric 同题：把“物体”当作可寻址的锚点来做 grounding 与后续操作，而不是只交一张像素级分割。",
    "delta": "把单目 3D grounding 的输入从直接提示（类别名、点、框）扩到任意提示；作者用大规模多域 3D 数据训练，强调跨新类别、新场景、新相机泛化。",
    "cause": "摘要指出既有单目 3D 检测器虽然泛化变好，但只支持简单直接提示——提示形式成了能力瓶颈；开放提示才能把“语言指向的物体”直接落到 3D 位置。",
    "transferable": "对“语言指令 → 物体 3D 位置 → 抓取/导航目标”这条链路是前置模块：锚点越开放，下游策略越不必为每类物体重训。但摘要未给提示类型、精度指标与失败模式，不能据此判断真机可用性。",
    "evidence": "仅依据摘要 220 字符（截断于 'boxes) '）：'most only support simple, direct prompts (e.g., category names, points, boxes)' 与 'generalize across novel categories, scenes, and cameras' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11705v1": {
    "anchor": [
      "world-model",
      "teleoperation"
    ],
    "same": "与 teleoperation 同源（从人类演示学灵巧技能），与 world-model 同题（先学一个可预测的动力学模型）。",
    "delta": "把“接触知识”从策略参数里挪到一个共享的、以接触为中心的世界模型里；多个灵巧技能共用同一个模型，而不是每个任务各训一个 model-free 策略。",
    "cause": "摘要把代价说清楚：model-free 方法把物理交互知识隐式编码进策略参数，因而受限（原文在 'lim' 处截断，未给出受限的具体方面）；抽出共享世界模型是为了让接触知识可复用。",
    "transferable": "呼应站点“复用”的另一种路径：技能复用不必复用策略权重，可以复用接触动力学模型。但摘要未给任务数、成功率或 sim-to-real 结果，不能断言优于 model-free。",
    "evidence": "仅依据摘要 220 字符（截断于 'lim'）：'conventional model-free approaches implicitly encode physical interaction knowledge within policy parameters, lim[ited]' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11683v1": {
    "anchor": [
      "semantic-navigation",
      "memory"
    ],
    "same": "与 semantic-navigation 同题（按语言指令导航），与 memory 同题（把历史观测存下来供后续检索）。",
    "delta": "把室内 VLN 的配方搬到无人机：显式做传感器 grounding、在训练数据里增加时间多样性、并加情节记忆（episodic memory）。",
    "cause": "摘要说空中 VLN 更难且研究更少，无人机要理解自由指令并穿越环境；三个组件分别对应“感知信号要对齐到指令”“数据要覆盖时间变化”“长航程要记住走过哪里”。",
    "transferable": "对“记忆何时有用”的实证提示：记忆要和传感器对齐、时间多样性一起加，才可能在长指令上不迷路；这与 memory 概念里“减少重复搜索”的判断一致，但摘要无成功率/航程数字。",
    "evidence": "仅依据摘要 220 字符（截断于 'traverse'）：'must interpret free-form instructions and traverse' 为原句；标题列举 'Sensor Grounding, Temporal Diversity and Episodic Memory'；content 为空。"
  },
  "http://arxiv.org/abs/2612.11656v1": {
    "anchor": [
      "wam",
      "video-pretraining"
    ],
    "same": "与 wam 同题（联合建模世界与动作），与 video-pretraining 同源（拿视频模型的动态先验当表征/初始化）。",
    "delta": "框架只用视频：把动作表示成以机器人为中心、与相机解耦的“动作视频”，从而在闭环控制与统一策略生成里复用视频模型。",
    "cause": "摘要点明 WAM 的瓶颈是视频与动作之间的表征鸿沟（representation gap）；让动作也以视频形式出现，就能直接借用视频预训练，而不必另造动作头。",
    "transferable": "这是“统一表示换复用”的一条路：动作若与观测同域，视频预训练的规模就能流向控制。摘要未说明解码开销，不能据此判断实时性。",
    "evidence": "仅依据摘要 220 字符（截断于 'video an'）：'the representation gap between video an[d action]' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11650v1": {
    "anchor": [
      "semantic-navigation"
    ],
    "same": "与 semantic-navigation 同题：语义地图是语言/目标落地的载体。",
    "delta": "地图不再是建好就固定的语义栅格，而是提示条件化的实时语义建图：同一块农田按作物种类、生长期、作业目标切换语义层，同时保留作物几何。",
    "cause": "摘要说常规语义建图继承了既有的（固定类别体系，原文在 'inherit a' 处截断），而植株级任务要求几何保真 + 语义可切换；把语义做成提示的函数，才不必为每种作物重建一张图。",
    "transferable": "对“语义地图会过期”的另一种解法：不是重扫，而是换提示重新解释同一张几何图，与 memory 的“何时该信旧图”互补。摘要无精度/延迟数字。",
    "evidence": "仅依据摘要 220 字符（截断于 'inherit a'）：'Plant-level agricultural tasks require maps that preserve crop geometry while remaining adaptable to changes in crop type, growth stage, and deployment objective' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11634v1": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：先学一个能预测未来状态的动力学模型，再用它做目标条件的规划/控制。",
    "delta": "对象换成中空可变形线性物体（软管/线缆）：不押注单一仿真器，而是学一个目标条件的预测动力学，用来做布线。",
    "cause": "摘要的动机很直接：任何单一仿真器都难以可靠刻画 HDLO 的形变；与其修仿真器，不如从数据学动力学。这正是 world-model 与“仿真数据”两条路线的差异。",
    "transferable": "线缆/软管这类“高维形变 + 长程接触”任务，模型误差会沿布线长度累积；摘要未给误差或成功率，无法判断能迁移到多长的布线。",
    "evidence": "仅依据摘要 220 字符（截断于 'hos'）：'difficult to capture reliably with any single simulator' 与 'goal-conditioned hos[e]...' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11628v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：视觉-语言输入直接出动作。",
    "delta": "在 VLA 里显式建立 3D 空间理解，再用它引导动作生成，而不是只靠 2D 语义特征隐式推断位置。",
    "cause": "摘要说 VLA 从预训练 VLM 继承的是丰富语义，但 3D 空间理解及其对动作生成的引导仍然困难；语义强、几何弱是既有 VLA 的结构性缺口。",
    "transferable": "与候选概念 spatial-reasoning 指向同一缺口（该概念尚未进入概念表，故不能作锚点）：要让“往左十厘米抓杯柄”可靠，几何必须显式进入策略，而不是指望 VLM 特征自带。摘要无指标。",
    "evidence": "仅依据摘要 220 字符（截断于 'We pr'）：'inherit rich semantic knowledge from pretrained vision-language models (VLMs), yet developing 3D spatial understanding and using it to guide action generation remain challenging' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11606v1": {
    "anchor": [
      "world-model",
      "hierarchical-policy"
    ],
    "same": "与 world-model 同题（用预测模型做规划），与 hierarchical-policy 同题（短程能力组合成长程计划）。",
    "delta": "不改权重、不加训练，只在推理时把 JEPA 世界模型的短程能力组合成长程计划；并先复现 Hamiltonian JEPA，量化它在目标变远时的崩塌。",
    "cause": "摘要把失败量化了：PushT 上目标移远后成功率从 92% 掉到 31% 与 17%（500 个测试回合）。短程基准的高分不能外推到长程，因此要“短跳 + 长计划”的组合，而不是换更大模型。",
    "transferable": "对具身长程任务的直接警示：世界模型的误差随规划步数累积，评测必须把目标距离当自变量报告。数字来自摘要，方法细节与基线对比未获取。",
    "evidence": "仅依据摘要 220 字符（截断于 'from '）：'its success on PushT drops from 92% to 31% and 17% (500 test episodes) when the goal is moved from [near to far]' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11564v1": {
    "anchor": [
      "semantic-navigation",
      "video-pretraining"
    ],
    "same": "与 semantic-navigation 同题（目标条件导航），与 video-pretraining 同源（用野外第一视角视频补数据）。",
    "delta": "用几何能量引导的聚合与细化，把野外 egocentric 视频转成可用于导航策略的信号，减少对机器人演示的依赖。",
    "cause": "摘要说导航 VLA 严重依赖机器人演示，采集贵且覆盖不到密集杂物；野外视频覆盖更广但与机器人动作不同域，所以需要几何约束来筛选与对齐。",
    "transferable": "这是“跨域数据 + 几何先验”的组合拳：视频提供覆盖，几何提供可靠性，与 test-time-steering 的思路一致（外部几何先验在推理时纠偏）。摘要无成功率。",
    "evidence": "仅依据摘要 220 字符（截断于 'offer a s'）：'rely heavily on robot demonstrations, which are costly to collect and provide limited coverage of dense clutter' 与标题的 'Geometric Energy-Guided' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.11546v1": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3dgs 同题：用高斯基元表示场景、渲染新视角。",
    "delta": "把静态 3DGS 扩到动态内窥镜场景：用表面结构化的形变图约束肠壁的形变与折叠。",
    "cause": "摘要说难点在狭窄腔道内壁会形变、折叠；纯 3DGS 的刚体假设撑不住，必须把形变绑定到表面结构上。",
    "transferable": "对“可形变场景的动态重建”有借鉴：形变先验挂在表面上，比逐帧独立拟合稳。属医疗视觉，不涉及机器人动作；摘要无精度指标。",
    "evidence": "仅依据摘要 220 字符（截断于 'lum'）：'the wall deforms and folds within a narrow lum[en]' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.00324": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同一取舍：用小模型/蒸馏换端侧延迟与算力。",
    "delta": "把蒸馏目标换成语音情感（vocal affect）估计，模型压到 157 KB，目标设备是手机；摘要称运算更少、推理更快，且快于 WavLM/Wav2Small。",
    "cause": "摘要把收益归因于两处：修正后的训练目标与损失（'revised training targets and los[ses]'），而不只是把网络缩小；这解释了小模型为何仍可用。",
    "transferable": "对“端侧感知”的参考：窄任务（语音情感）能被蒸馏到 157 KB；但这是语音通道，不是策略压缩，不能据此推断机器人本体算力预算。",
    "evidence": "仅依据摘要 220 字符（截断于 'los'）：'A 157 KB distilled speech model estimates vocal affect on mobile devices with far fewer operations and faster inference than WavLM/Wav2Small' 为原句；content 为空；准确率数字未给出。"
  },
  "https://huggingface.co/papers/2612.11656": {
    "anchor": [
      "wam",
      "video-pretraining"
    ],
    "same": "与第 6 条同文（arXiv 2612.11656）的 HF 镜像；与 wam、video-pretraining 同题。",
    "delta": "同一工作的另一处摘要措辞：强调“只用视频”的框架，以及机器人中心、相机解耦的动作视频表示，支持闭环控制与统一策略生成。",
    "cause": "与第 6 条同一动机：视频与动作的表征鸿沟；用动作视频把两者放进同一域。",
    "transferable": "与第 6 条相同：统一表示换复用。两处摘要均未给延迟与成功率。",
    "evidence": "仅依据摘要 220 字符（截断于 'generatio'）：'video-only framework that uses a robot-centric, camera-decoupled action video representation to enable efficient closed-loop robot control' 为原句；与第 6 条同文，content 为空。"
  },
  "https://huggingface.co/papers/2612.10013": {
    "anchor": [
      "real-robot-eval",
      "data-flywheel"
    ],
    "same": "与 real-robot-eval 同题（判断机器人做到哪一步、是否失败），与 data-flywheel 同题（用自动打分替代人工标注）。",
    "delta": "把“进度”当成稠密奖励来预测：视觉-语言奖励模型加由粗到细的视觉 grounding，并配套新基准与训练数据。",
    "cause": "摘要说这样能改进进度估计与失败检测，进而（'enhanc' 后截断，未说明提升的是训练还是评测）；进度信号比二值成功率信息量大，这是稠密奖励的动机。",
    "transferable": "对数据飞轮的自动化环节有直接价值：稠密奖励可同时用于 RL 训练与失败诊断，减少人工看视频。但摘要未给准确率、基准规模与真机占比。",
    "evidence": "仅依据摘要 220 字符（截断于 'enhanc'）：'A vision-language reward model with coarse-to-fine visual grounding improves robot progress estimation and failure detection, supported by a new benchmark and training data' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.10781": {
    "anchor": [
      "visual-corruption"
    ],
    "same": "与 visual-corruption 同题：在受控视觉变化（相机位置/视角）下检验策略是否真的学到结构。",
    "delta": "指出“演示本身有效”不等于策略可靠：相机一移 visuomotor 策略就崩；作者用暂停裁剪、可见性保护的视角重渲染、测试时采样三件事来修。",
    "cause": "摘要的因果链是：演示在固定视角下“看起来成功”，策略却可能编码了视角捷径；重渲染制造视角多样性，测试时采样提高闭环稳定性。",
    "transferable": "对评测口径的提醒：只看示范数据是否合法不够，必须报告相机/视角扰动下的成功率。摘要未给具体降幅数字。",
    "evidence": "仅依据摘要 220 字符（截断于 'shifts '）：'A framework combining pause trimming, visibility-guarded viewpoint re-rendering, and test-time sampling improves closed-loop reliability of visuomotor policies under camera shifts' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.11691": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：教师到学生的知识传递。",
    "delta": "把“传递了什么”变成可测的问题：正确答案无法区分“学会”与“照抄”，教师的错误才能暴露抄袭。",
    "cause": "摘要的逻辑是：学生答对可能本来就会，只有教师答错而学生跟着错，才能证明知识（含错误）被搬运；据此区分“模仿导入教师的错”与“选择把学生自己的错固化”。",
    "transferable": "对模仿学习/蒸馏评测的直接启发：要测“是否真学到”，得看错误是否同步，而不只看成功率。摘要未给实验规模。",
    "evidence": "仅依据摘要 220 字符（截断于 'mistakes '）：'Correct answers cannot say, because an imported answer looks like one the student already knew. A teacher's mistakes' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.40749": {
    "anchor": [
      "simulation-data",
      "world-model"
    ],
    "same": "与 simulation-data 同题（用仿真造数据/场景），与 world-model 同题（把场景动力学做成可执行的代码世界模型）。",
    "delta": "把“真实到仿真”的场景构建交给智能体框架：任务专用的 agent harness 写/改仿真代码，并支持递归自我改进，动态场景重建随之变好。",
    "cause": "摘要说框架围绕任务特定 agent harness 组织世界构建；即让模型自己迭代仿真代码，而不是人手搭场景。",
    "transferable": "这是 data-flywheel 在仿真侧的变体：闭环从“采数据”前移到“造环境”。风险是仿真代码的正确性无人担保，摘要未讨论验证。",
    "evidence": "仅依据摘要 220 字符（截断于 'reconstruct'）：'structures world construction around task-specific agent harnesses and enables recursive self-improvement' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.08887": {
    "anchor": [
      "benchmark-protocol",
      "teleoperation"
    ],
    "same": "与 benchmark-protocol 同题（评测口径），与 teleoperation 同题（人类演示是输入）。",
    "delta": "把“演示分布偏移”做成受控变量：在人类演示的系统性变化下评测上下文学习与视觉-语言策略，而不是只在精选演示上比。",
    "cause": "摘要说该基准暴露了基于视频的适配（video-based adaptati[on]）的显著局限——策略依赖演示的“整洁度”，一偏就掉。",
    "transferable": "对“演示数据质量”的量化：评测应把演示偏移列为自变量。摘要未给降幅，也未说明仿真或真机。",
    "evidence": "仅依据摘要 220 字符（截断于 'adaptati'）：'evaluates in-context learning and vision-language policies under controlled shifts in human demonstrations' 为原句；content 为空。"
  }
};
