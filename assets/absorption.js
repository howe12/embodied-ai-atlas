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
  },
  "http://arxiv.org/abs/2612.13645v1": {
    "anchor": [
      "vla",
      "test-time-steering"
    ],
    "same": "与 vla 同题：解释视觉-语言-动作模型内部表征，进而控制它的行为。与 test-time-steering 同目标：不改训练目标，在推理阶段把行为拉向期望区域。",
    "delta": "引导量不是加在输入或采样上的外部先验，而是从 SAE 特征里取出方向、直接改权重，属于“权重空间的推理时引导”，与概念表里“不改权重”的 steering 正好相反。",
    "cause": "摘要给的动机是 VLA 可解释性严重不足：LLM/VLM 的解释工具没被搬过来，而 VLA 失败有直接物理后果，所以要先读懂内部特征才谈得上定向改行为。",
    "transferable": "给“部署后纠偏”提供第三条路：重训 / 输入侧引导 / 权重编辑。代价是权重编辑的作用面难界定，摘要没给跨任务副作用，不能据此认为可安全上线。",
    "evidence": "仅依据摘要 230 字符（截断于 'Furt'）：`interpretability remains critically underexplored` 与 `the direct physical consequences of failures` 为原句；标题为 `Weights-based SAE Steering`；content 为空。"
  },
  "http://arxiv.org/abs/2612.13621v1": {
    "anchor": [
      "simulation-data",
      "world-model"
    ],
    "same": "与 simulation-data 同题：造可交互的仿真场景供训练与评测。与 world-model 同题：要的是“动了会怎样”的可交互世界，而不只是静态重建。",
    "delta": "起点是真机采集而非手工建模：把真实房间里的可动部件、小物体与被交互塑造的杂乱布置连同物理属性一起恢复，得到可交互世界（标题：from real captures to physically interactive worlds）。",
    "cause": "摘要说真实场景本身就记录了人怎么用空间（小物体、可动部件、由互动形成的杂乱），因此重建必须同时恢复几何与物理，否则“可交互”无从谈起。",
    "transferable": "对 sim-to-real 的另一半（real-to-sim）有用：把部署现场扫成可交互场景，比从零搭仿真更贴近真实分布。摘要未给物理参数精度、接触仿真误差与下游策略收益。",
    "evidence": "仅依据摘要 230 字符（截断于 'phy'）：`small objects, movable parts, and cluttered arrangements shaped by their interactions` 与 `recovering the detailed geometry as well as phy` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13613v1": {
    "anchor": [
      "vla",
      "realtime-inference"
    ],
    "same": "与 vla 同题：把视觉观测与自然语言指令映射成机器人操作的统一接口。与 realtime-inference 同关切：部署时的时延与算力预算。",
    "delta": "评测从 GPU 工作站搬到资源受限的嵌入式平台，做硬件感知的闭环评测，而不是再刷一遍离线或仿真成功率。",
    "cause": "摘要指出 VLA 在资源受限的嵌入式平台上部署困难——统一接口好用，但真实本体算力撑不住，因此硬件必须进入评测口径。摘要截断于 'embedde'。",
    "transferable": "呼应站点反复强调的“基准口径”：同一策略在 A100 与本体算力上的成功率不可横比，端侧闭环评测是上线前的必答题。摘要未给平台型号、延迟数字与掉点幅度。",
    "evidence": "仅依据摘要 230 字符（截断于 'embedde'）：`deploying VLA models on resource-constrained embedde` 与标题 `Hardware-Aware Closed-Loop Evaluation` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13611v1": {
    "anchor": [
      "hierarchical-policy"
    ],
    "same": "与 hierarchical-policy 同题：高层策略把复杂任务拆成可执行子任务，降低低层 VLA 策略的推理负担。",
    "delta": "关注点从“分层结构”挪到“子任务监督从哪来”：提出可扩展的子任务监督方案，而不是每条轨迹人工打标。",
    "cause": "摘要说多数现有机器人数[据缺少子任务标签]，因此高层拆分能力难以规模化；摘要截断于 'most existing robot d'，未说明监督是自动生成、弱监督还是仿真回放。",
    "transferable": "分层策略的瓶颈常常不在结构而在标签：谁能低成本造出子任务监督，谁才能把分层真正跑通。摘要未给数据规模与成功率。",
    "evidence": "仅依据摘要 230 字符（截断于 'most existing robot d'）：`high-level policies to decompose complex tasks into executable subtasks` 与标题 `Scalable Subtask Supervision` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13580v1": {
    "anchor": [
      "realtime-inference",
      "action-chunk"
    ],
    "same": "与 realtime-inference 同题：把延迟压进控制周期。与 action-chunk 相关：都要一次产出多步动作，但这里由编码 LLM 直接生成动作串，而不是训练好的策略头。",
    "delta": "用“动作—停止解耦”破解 horizon–latency 两难：让 LLM 负责生成长动作串，再由独立机制决定何时停；路线是不训 VLA/WAM，直接用 LLM 控机器人。",
    "cause": "摘要把两难说清楚了：要长视野就得生成长动作串，而长串会把延迟拖垮。摘要截断于 'generating fr'，未给解耦后的延迟数字。",
    "transferable": "给“用通用 LLM 当机器人策略”的成本结构一个具体解法：把“做什么”和“何时停”拆开设计、分开评测。但缺少安全兜底与失败率，不能据此判断可上线。",
    "evidence": "仅依据摘要 230 字符（截断于 'generating fr'）：`horizon-latency dilemma: generating fr` 与 `without end-to-end Vision-Language-Action (VLA) or World-Action Model (WAM) training` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13548v1": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同关切：评测必须说清口径。这里把“代码可用”本身变成口径：有没有指到代码、跑起来要什么、现在还能不能跑。",
    "delta": "把一句附录声明变成全领域可测量的三问，并给出领域规模的统计，而不是个案检查。",
    "cause": "摘要说机器人论文越来越爱写“代码已公开”，但没人按整个领域的规模测过这句话的成色。摘要截断于 'fie'。",
    "transferable": "与站点强调的“自评/第三方、可复现、口径不可横比”一致：复现性应作为独立评测维度。摘要未给采样论文数与可运行比例。",
    "evidence": "仅依据摘要 230 字符（截断于 'fie'）：`Robotics papers increasingly say that their source code is available` 与 `have not been measured at the scale of a whole fie` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13532v1": {
    "anchor": [
      "wam",
      "hierarchical-policy"
    ],
    "same": "与 wam 同题：联合建模视觉观测与动作、把“预测未来”当表征约束。与 hierarchical-policy 同构：高层出接触行为，低层出动作。",
    "delta": "把触觉接进世界-动作模型，并给出 TouchAtlas：32,081 条多模态轨迹、105 个任务、26 种接触行为，且刻意覆盖同一任务内的不同做法。",
    "cause": "摘要把数据动机写在“within-task strategies / shared contact behaviors”上：接触任务的难点是同一个任务有多种完成方式，数据必须覆盖这种多样性，否则分层学的只是最省事的那一种。",
    "transferable": "对“接触密集操作缺数据”是直接补位；分层的好处是接触行为可以跨任务共享。摘要未给成功率、真机迁移结果与触觉硬件规格。",
    "evidence": "仅依据摘要 230 字符（截断于 'behavior'）：`32,081 multimodal trajectories across 105 tasks and 26 contact behaviors` 与 `diverse within-task strategies` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13518v1": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与 realtime-inference 同题：在车端把 VLM 驾驶程序服务化，实时性由“送进模型的画面有多新”定义。",
    "delta": "把问题从“模型跑多快”换成“输入有多旧”：按摄像头流做快速且新鲜的 serving，而不是常规的请求-批处理式服务。",
    "cause": "摘要说 VLM 正成为自动驾驶的推理核心（例如轨迹规划程序），但车端实时服务很难，且与常规[服务]不同。摘要截断于 'trad'。",
    "transferable": "“新鲜度”这个指标值得直接搬到机器人：过期观测比慢一点更危险。主站实时推理页可借用这个口径。摘要未给延迟分布与掉帧策略。",
    "evidence": "仅依据摘要 230 字符（截断于 'trad'）：`serving these VLM programs efficiently on a vehicle in real time is challenging` 与 `Unlike a trad` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13513v1": {
    "anchor": [
      "data-flywheel"
    ],
    "same": "与 data-flywheel 同题：用离线/部署经验持续训练，形成“采集—训练—再用”的闭环。",
    "delta": "闭环里去掉奖励标注：从无奖励的离线经验学通用策略与 successor features，再按给定奖励“检索”策略，无需额外学习或规划；并支持持续训练。",
    "cause": "机制是 successor features 让“策略”与“奖励”解耦，因此换奖励不必重训。摘要截断于 'pla'，未给检索精度与持续训练的遗忘程度。",
    "transferable": "对“数据飞轮卡在标注成本”是一个可行替代：先学与奖励无关的行为基座，再按任务检索。摘要把场景放在通用 agent，未提机器人数据，不能假设可直接用于操作。",
    "evidence": "仅依据摘要 230 字符（截断于 'pla'）：`learn general-purpose policies and successor features from reward-free offline data` 与 `retrieve a policy for a given reward function without additional learning or pla` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13474v1": {
    "anchor": [
      "data-flywheel",
      "teleoperation"
    ],
    "same": "与 data-flywheel 同题：自改进闭环。与 teleoperation 同源：靠专家干预把策略从错误状态拉回来，这类干预数据本质上是遥操作式的示范。",
    "delta": "把 DAgger 做成 agentic 的自改进框架：既在分布外状态被拉回，又试图把在线专家干预的成本压下来。",
    "cause": "摘要的因果是复合误差把 VLA 推到分布外状态后难以恢复，DAgger 靠专家干预修正分布偏移，但在线[干预太贵]。摘要截断于 'online '。",
    "transferable": "对“真机失败数据怎么高效补”是标准答案的变体：纠偏要花人力，得让框架自己决定何时请人。摘要未给干预次数、人力成本与成功率。",
    "evidence": "仅依据摘要 230 字符（截断于 'online '）：`compounding errors push them into out-of-distribution states` 与 `DAgger addresses this distribution shift through expert interventions, but online` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.13438v1": {
    "anchor": [
      "wam",
      "realtime-inference"
    ],
    "same": "与 wam 同题：联合预测未来观测与动作。与 realtime-inference 同关切：推理延迟直接决定表示还能不能用。",
    "delta": "把 WAM 拆到云-边：云端出大模型表示、边端出动作，并显式处理“云表示到手时已经过期”的异步问题。",
    "cause": "摘要的因果是：远程部署能用上大的具身基础模型，但推理延迟会让云端表示在用于生成动作之前就陈旧。摘要截断于 'd'（deployment）。",
    "transferable": "与“端侧推理运行时”是同一取舍的两种切法：不是把模型压小，而是把计算分层并容忍陈旧。摘要未给网络条件、过期阈值与成功率掉点。",
    "evidence": "仅依据摘要 230 字符（截断于 'd'）：`inference latency can make cloud representations stale before they are used for action generation` 与 `training and d` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.12957": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：用低比特表示换取部署效率，代价是精度损失与分布偏移。",
    "delta": "把“选量化配方”交给 agent 自动搜索，并连带协同设计 GPU kernel；针对具体部署条件（GPU-模型对）而非通用配方。",
    "cause": "作者的前提是配方必须按部署条件定制、人工试错成本太高，因此让 agent 在真实服务栈上边试边挑。摘要未给精度损失与加速比。",
    "transferable": "对机器人端侧部署同样成立：量化的收益取决于硬件与内核，不能照抄论文里的配方。摘要未给搜索成本与泛化到新 GPU 的表现。",
    "evidence": "仅依据摘要：`automatically discovers deployment-specific quantization schemes and co-designs GPU kernels` 与 `outperforming state-of-the-art methods across diverse GPU-model pairs` 为原句（摘要完整，无截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.07966": {
    "anchor": [
      "regression-head",
      "action-chunk"
    ],
    "same": "与 regression-head 同题：网络直接回归连续动作。与 action-chunk 同形：回归的目标是一次多步动作块。",
    "delta": "极简基线：冻结的预训练视觉特征 + L1 回归动作块，就能在操作任务上拿到有竞争力的成功率。标题叫 World Action Model，但方法本身不含世界模型。",
    "cause": "摘要给的机制是“特征足够好时，动作头可以很笨”。摘要截断于 'succe'，未给对比对象与任务集。",
    "transferable": "对“非上大 VLA 或世界模型不可”的默认假设是个反例，适合当消融基线；同时提醒别把“名字里有 WAM”当成真有未来预测。摘要未给具体数字。",
    "evidence": "仅依据摘要 230 字符（截断于 'succe'）：`regresses action chunks directly from frozen pretrained visual features with an L1 loss` 与 `competitive robot manipulation succe` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.11416": {
    "anchor": [
      "dual-system"
    ],
    "same": "与 dual-system 同题但取向相反：dual-system 把“慢想”和“快做”拆成两个系统，这条把重复决策压成单个 System One 模型。",
    "delta": "面向“在备选项里挑一个”的重复决策（屏幕元素 / 物理环境里的动作），用一个模型跨数字与物理环境统一处理。",
    "cause": "摘要说这类 agent 必须反复基于当前观测在候选中选择，多模块拼接会带来一致性与延迟成本。摘要截断于 'screen '，未给双系统基线的对照。",
    "transferable": "对“分层或双系统是否必要”是一个反例：若任务主要是离散选择而非连续控制，单模型更划算。摘要未给成功率与延迟。",
    "evidence": "仅依据摘要 230 字符（截断于 'screen '）：`repeatedly choose among alternatives grounded in the current observation` 与 `from interface elements on a screen` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.13496": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3dgs 同题：用高斯基元表示场景并渲染新视角。",
    "delta": "前馈式的单遍增强器：按高斯合成权重在多个深度采样输入视图，再学习把采样颜色与渲染结果融合，专门补新视角质量。",
    "cause": "摘要的机制是“渲染不足的地方让采样去补”，而不是重训整个 3DGS。摘要截断于 'no'（novel view）。",
    "transferable": "对“把 3DGS 当可采样的参考记忆”这条路线有用：渲染质量直接决定检索与比对是否可信。摘要未给指标提升与额外耗时。",
    "evidence": "仅依据摘要 230 字符（截断于 'no'）：`samples input views at multiple depths suggested by Gaussian compositing weights` 与 `improving no` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.10395": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给 agent 能力定一套可比的评测口径（共享任务规格 + 保留各框架原生流程的适配器）。",
    "delta": "用“证据链接”把结论绑到可核查的产物上，而不是只看最终答案对错。",
    "cause": "摘要说这类评测与常规评测不同——若不保留各 agent 框架的原生工作流，测到的就是适配器而不是能力。摘要截断于 'evaluatio'。",
    "transferable": "对“评测要可复现、可审计”是直接呼应，可作为站点评测口径页的例证。对象是科研 agent，不是机器人策略，迁移时需替换任务与证据形态。",
    "evidence": "仅依据摘要 230 字符（截断于 'evaluatio'）：`shared task specifications and adapters that preserve each agent framework's native workflow` 与 `Unlike evaluatio` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.11322": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：蒸馏（把教师能力搬到学生），这里讨论的是 on-policy 蒸馏的成立条件。",
    "delta": "给出“教师可及性”的判据：只有当教师的输出分布落在学生可表示的流形上，on-policy 蒸馏才成立；同架构教师更可靠，跨架构则未必可及。",
    "cause": "摘要用统计流形解释跨架构蒸馏为何失败——不是训练不充分，而是目标分布根本不在学生的表示范围内。摘要截断于 'te'。",
    "transferable": "提醒“大模型蒸馏到小策略”有硬边界：先看表示容量，再谈蒸馏配方。主站的压缩页可直接引用这个判据。摘要未给实验规模与量化差距。",
    "evidence": "仅依据摘要 230 字符（截断于 'te'）：`only when their output distributions lie on the student` 与 `same-architecture te` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.08251": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：蒸馏。这里的教师是同一策略在 hindsight 信息下给出的逐 token 目标。",
    "delta": "用 hindsight 把结果奖励变成逐 token 的稠密监督，并且走 off-policy，绕开 GRPO 给整条轨迹同一个标量的问题。",
    "cause": "摘要说结果奖励（如 GRPO）对轨迹里每个 token 给同一个标量，信号稀疏且越来越弱。摘要截断于 'o'。",
    "transferable": "“信用分配”问题在机器人长程任务里同样存在；但这是 LLM RL，未涉及动作与观测。摘要未给提升幅度。",
    "evidence": "仅依据摘要 230 字符（截断于 'o'）：`assigns the same scalar reward to every token in a trajectory` 与 `increasingly weak learning signal o` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.09310": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：自蒸馏（学生与教师同源），目标是稳定训练而不是压缩。",
    "delta": "用“探索校准”约束外推目标，控制生成熵，从而稳住 on-policy 自蒸馏，并提升跨随机种子的稳定性。",
    "cause": "摘要把失败原因归到自蒸馏目标的外推导致熵失控，校准是为了不让分布塌缩或爆炸。摘要完整，未截断。",
    "transferable": "属 LLM 训练稳定性技巧，与机器人策略无直接关系，不提议新概念。",
    "evidence": "仅依据摘要：`calibrating extrapolated targets to control generation entropy` 与 `improving task performance and cross-seed stability` 为原句（摘要完整）；content 为空。"
  },
  "https://huggingface.co/papers/2612.06285": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与 realtime-inference 同题：端侧手机控制场景下的效率（延迟、算力、内存）。",
    "delta": "把效率问题从“策略多小多快”扩到“它作用的环境”：环境侧也能省（缓存、复用状态、减少重算），而不是只压缩模型。",
    "cause": "摘要说多数工作把效率只当 agent 设计问题，忽略它所处的环境（几乎总是[手机 GUI]）。摘要截断于 'almost always '。",
    "transferable": "对机器人端侧同样成立：延迟预算里有相当一部分花在环境交互与状态重建上，不只是模型推理。摘要未给节省比例与任务成功率。",
    "evidence": "仅依据摘要 230 字符（截断于 'almost always '）：`treats efficiency as a question of agent design alone` 与 `almost always` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.12298": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与 realtime-inference 同题：流式生成必须跟上输入节奏。",
    "delta": "约束更硬：只能看已经观测到的语音，不能“看未来”，因此要学无前瞻（without looking ahead）的在线动作生成。",
    "cause": "摘要说现有方法常把未来语音泄漏进生成，离线指标好看但流式不可用。摘要截断于 'leak f'。",
    "transferable": "与机器人“因果在线策略”同构：训练时若用了未来观测，部署时就会塌。主站实时推理页可引用这条“不许偷看”的纪律。摘要未给延迟与自然度指标。",
    "evidence": "仅依据摘要 230 字符（截断于 'leak f'）：`require online motion generation conditioned only on the observed speech` 与 `often leak f` 为原句；content 为空。"
  },
  "https://github.com/hindsightai/hindsight": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题：给 agent 一层跨会话、跨任务的持久记忆。",
    "delta": "卖点不是“回忆对话历史”，而是让 agent 从经验里学（learn, not just remember）；作者声称在长期记忆任务上优于 RAG 与知识图谱。",
    "cause": "正文说多数记忆系统只做对话召回，而 agent 真正需要的是随时间变聪明；截断处之后是性能与精度章节。",
    "transferable": "与机器人“持久记忆”同构：记忆的价值在复用经验而非存日志；但这是通用 agent 记忆服务，正文未提具身或机器人接入，迁移需自行验证。",
    "evidence": "依据正文全文（该条正文约 8000 字符，队列内前 1200 字符仅为徽章与链接）：`Hindsight™ is an agent memory system built to create smarter agents that learn over time` 与 `It eliminates the shortcomings of alternative techniques such as RAG and knowledge graph` 为原句。"
  },
  "http://arxiv.org/abs/2612.15479v1": {
    "anchor": [
      "simulation-data",
      "benchmark-protocol",
      "real-robot-eval"
    ],
    "same": "与 real-robot-eval、simulation-data、benchmark-protocol 同题：都在回答“在哪里评、按什么口径评”。",
    "delta": "不再在真机与仿真之间二选一，而是提出 simulation-native 的 agentic scoring 做开放式（open-world）机器人评测：评分由仿真原生流程给出，绕开手工设计的指标与环境工程，同时保住规模与可复现性。",
    "cause": "摘要的动机是两头都堵：真机测试贵且难复现，仿真基准又要大量环境工程与手工设计的评分标准，所以规模化评测一直卡住。",
    "transferable": "对本站 benchmark-protocol 的启示是：当评分本身由 agent 在仿真里生成，横比依赖的是评分器版本而不是固定 checklist，口径可比性问题会前移到评分器；摘要未给任务套件、规模与真机相关性。",
    "evidence": "仅依据摘要 220 字符（截断于 `manually designed`）：`real-world testing is costly and difficult to reproduce` 与 `simulation benchmarks require substantial environment engineering` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15470v1": {
    "anchor": [
      "vla",
      "monolithic-vla"
    ],
    "same": "与 vla 同题：把通用视觉-语言模型直接变成能操作机器人的 agent；与 monolithic-vla 同姿态：明确不要 bespoke action head，让一个模型同时管推理与物理控制。",
    "delta": "标题的 Physical Coding 暗示把物理动作当作可生成的“代码”而非连续回归量，并用在线 RL 在无示教条件下得到泛化——“native robot-use”指的是把机器人操作放进模型的原生输出空间。",
    "cause": "摘要动机：现有端到端路线（截断于 `existing end-t`）不足以把 VLM 变成机器人 agent，而 online RL 可以在没有演示、没有专用动作头的条件下统一推理与物理控制。",
    "transferable": "把动作输出建模成可解码的符号序列，就能复用语言模型的 RL 与推理基础设施；代价是这种“代码式动作”的实时性与安全约束在摘要里完全没有体现，不能据此认为可直接上真机。",
    "evidence": "仅依据摘要 220 字符（截断于 `existing end-t`）：`without demonstrations or bespoke action heads` 与 `unify reasoning and physical control` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15420v1": {
    "anchor": [
      "object-centric"
    ],
    "same": "与 object-centric 同题：把“果实是否可见、被叶子挡了多少”当成挂在物体上的属性来推理，而不是从整图判读。",
    "delta": "用几何感知的 3D 场景图显式编码可见性与遮挡关系，并把该问题固有的几何对称性写进模型；摘要指出既有学习模型没有显式利用这些对称性。",
    "cause": "农业采摘/监测的物理前提是“看得见才摘得到”，遮挡由叶片造成，所以遮挡判断必须落在 3D 几何关系上而不是二维纹理上。",
    "transferable": "给 object-centric 补了一层“可见性/遮挡”属性：抓取前先判断目标可见与可达，而不只判断类别与位姿。摘要未给数据集、遮挡率与成功率。",
    "evidence": "仅依据摘要 220 字符（截断于 `do not explicitly exploit`）：`consider the visibility of the fruits and occlusions caused by leaves` 与 `inherent geometric symmetries` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15352v1": {
    "anchor": [
      "benchmark-protocol",
      "data-flywheel"
    ],
    "same": "与 benchmark-protocol 同题：要一套可横比的评测口径；与 data-flywheel 同关切：考的是“越用越会”的闭环能力，而不是一次性成功率。",
    "delta": "把评测单位从“孤立任务”换成“日常工作中的连续人机交互”，考自我改进（self-improving）在长期交互里是否真的发生——摘要把“只评孤立任务、忽略持续人机交互”点名为现有具身基准的通病。",
    "cause": "摘要动机：LLM 已经在直接控机器人，但基准还停在孤立任务上，衡量不了部署后的持续适应。",
    "transferable": "对本站 benchmark-protocol 是个缺口提醒：要衡量数据飞轮，指标里得包含“第 N 轮之后是否变好”，否则飞轮无从验证。摘要未给任务数量、轮次与判据。",
    "evidence": "仅依据摘要 220 字符（截断于 `continual human intera`）：`evaluate only isolated tasks` 与标题 `Benchmarking Self-Improving Robot-Use Agents in Daily Work` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15351v1": {
    "anchor": [
      "vla",
      "residual-rl"
    ],
    "same": "与 vla 同题：起点是预训练的视觉-语言-动作模型；与 residual-rl 同关切：都在“已有策略之上”再做 RL，而不是从零学。",
    "delta": "把 RL 搬到真实世界，且目标分布刻意设在 OOD（任务设置变化、富接触任务），主要矛盾从表达能力换成了真机样本效率；摘要未说明是否用残差参数化，所以只是“在预训练策略之上做 RL”这一层相同。",
    "cause": "摘要动机：VLA 经过 SFT 之后，一旦任务设置改变就退化，富接触任务尤其明显，于是要用真机 RL 后训练补这个缺口。",
    "transferable": "提示了分工：SFT 学“像人演示”，真机 RL 学“扰动下不失败”。代价是真机 RL 的安全边界与样本成本，摘要未给 OOD 构造方式与提升幅度。",
    "evidence": "仅依据摘要 220 字符（截断于 `Real-world reinforcement learning (RL) is`）：`can fail after supervised fine-tuning (SFT) when the task setup changes` 与 `especially on contact-rich tasks` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15277v1": {
    "anchor": [
      "wam"
    ],
    "same": "与 wam 同题：世界-动作模型，联合建模“世界怎么变”与“动作怎么给”。",
    "delta": "把“可引导性（steerability）”本身当作预训练目标：不是先训完世界模型再挂动作头，而是在预训练阶段就让模型学会被 steer，从而按任务意图调节动作执行；标题的 Scaling 指这条路线可随规模放大。",
    "cause": "摘要动机：操作既要任务级推理又要精确高效的动作执行，VLM 强在前者、弱在直接控机器人，所以要在预训练阶段改造它，而不是外挂一个动作模块。",
    "transferable": "这是与 dual-system 不同的解法：dual-system 按频率切系统，steerability 切的是同一个模型的可控维度。摘要未给 steer 的接口形式与执行频率。",
    "evidence": "仅依据摘要 220 字符（截断于 `for direct robot`）：`VLMs provide strong task understanding and long-horizon reasoning` 与标题 `Scaling World-Action Models via Steerability Pretraining` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15254v1": {
    "anchor": [
      "benchmark-protocol",
      "video-pretraining"
    ],
    "same": "与 benchmark-protocol 同题：建一套零样本时序动作检测的评测；与 video-pretraining 同源：都依赖视频里的时序动态表征。",
    "delta": "把“时序定位 + 细粒度交互的语义描述”合成一个零样本基准，直接考多模态大模型在未裁剪视频上能否切出动作段——比视频问答更贴近具身数据标注的真实需求。",
    "cause": "摘要动机：给具身学习标注未裁剪视频，既要准确的时间定位又要忠实的语义描述，而通用 MLLM 未必做得到，所以先要有基准把差距量出来。",
    "transferable": "对 data-flywheel 的上游有用：自动切段 + 自动描述是“从视频批量造演示”的前置能力。摘要未给套件规模、指标与人类上限。",
    "evidence": "仅依据摘要 220 字符（截断于 `(MLLM`）：`accurate temporal localization and faithful semantic description` 与 `untrimmed video for embodied learning` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15247v1": {
    "anchor": [
      "hierarchical-policy"
    ],
    "same": "与 hierarchical-policy 正面对照：摘要把“感知/规划/运动三模块 + 固定接口”和“多阶段 teacher-student”当作要绕开的现状，主张一个网络同时学运动、导航与注视。",
    "delta": "把“看哪里（gaze）”也纳入联合学习：不只学怎么走、往哪走，还学主动感知的朝向——比只统一 locomotion + navigation 多了一层“注意力也是动作”。",
    "cause": "摘要动机：固定接口的分层让上层改不了下层的感知需求，teacher-student 多阶段又难调，所以改成端到端联合。",
    "transferable": "对分层策略的提醒很具体：接口一旦定死，“看哪里”这种跨层需求就没人负责。代价是端到端难调试、难复用。摘要未给地形难度与成功率。",
    "evidence": "仅依据摘要 220 字符（截断于 `locomotion, navigation, and gaze` 之后）：`modules with fixed interfaces` 与 `multi-stage teacher-student training` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15228v1": {
    "anchor": [
      "benchmark-protocol",
      "wam"
    ],
    "same": "与 benchmark-protocol 同题：要一个能同时比较“组件”和“整系统”的共享任务基准；与 wam 同关切：把 action-conditioned world model 当作被测组件之一。",
    "delta": "用同一批任务同时考 VLM 推理、ACWM 动作-结果预测与机器人控制，再把三者拼成闭环：组件分数与系统分数可比，能定位“哪个环节拖后腿”。",
    "cause": "摘要动机：现在的 agent 把这三类模型塞进交互控制回路，但每类各自有基准，合起来没人测。",
    "transferable": "对 benchmark-protocol 是方法论补充：闭环基准必须能归责到组件，否则涨点无法解释。摘要未给任务数、接口定义与评分方式。",
    "evidence": "仅依据摘要 220 字符（截断于 `(ACWMs`）：`vision-language reasoning, action-outcome prediction, and robot control` 与标题 `A Shared-Task Benchmark for Robotic Components and Systems` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15210v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：自动驾驶场景的视觉-语言-动作模型。",
    "delta": "几何监督加在输出层（output-level geometry supervision），要求模型吐出的动作/轨迹自带度量 3D 结构，而不是只在输入侧加几何编码；针对的是“预训练只对齐 2D 图文、几乎不编码米制结构”这个病根。",
    "cause": "摘要动机：VLA 继承了 VLM 的世界知识，但预训练是 2D 图像-文本对齐，编码的 3D 结构信息很少。",
    "transferable": "对具身 VLA 同样成立：语义先验不等于几何先验，要么在输出上加几何监督，要么别指望它自己长出尺度感。摘要未给数据集与误差指标。",
    "evidence": "仅依据摘要 220 字符（句子完整）：`pre-trained on 2D image-text alignment and encode little metric 3D structure` 与标题 `Output-Level Geometry Supervision for Driving VLAs` 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.15208v1": {
    "anchor": [
      "wam",
      "world-model"
    ],
    "same": "与 wam 同题：世界-动作模型；与 world-model 同关切：都在预测未来观测，只是这里把预测对象换了。",
    "delta": "把预测对象从像素/视觉表征换成“语义世界预测”，绕开视觉预测的两难：保物理保真就丢动作相关性，保动作相关性就丢物理保真。",
    "cause": "摘要动机：WAM 的视觉预测表征在 physical fidelity 与 action relevance 之间无法兼顾。",
    "transferable": "给 wam 的取舍提供第三条路：预测“语义状态怎么变”而不是“下一帧长什么样”，可能同时服务策略与规划；代价是语义预测本身难评。摘要未给任务与提升幅度。",
    "evidence": "仅依据摘要 220 字符（句子完整）：`struggle to balance physical fidelity with action relevance` 与标题 `Unified Robot Learning with Semantic World Prediction` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.40627": {
    "anchor": [
      "memory",
      "world-model"
    ],
    "same": "与 memory 同题：把历史观测沉淀成可反复检索的东西；与 world-model 同关切：维护一个“空间世界”的内部表征。",
    "delta": "这个记忆是可执行（executable）且会自我修订的：agent 从视频观测里搭出空间世界，发现不一致就改，而不是只往后追加条目；Palimpsest（重写本）这个名字点明的正是“覆盖旧信念”。",
    "cause": "摘要给的用途是空间问答与找回丢失物体，两者都要求世界表征能随新证据更新，所以必须能修订而不只是检索。",
    "transferable": "对“记忆会过期”这一条的正面回答：记忆不是日志而是信念，需要修订机制；但修订会带来错误传播的风险，摘要未给触发条件与代价。",
    "evidence": "仅依据摘要 150 字符：`builds and revises an executable spatial world from video observations` 与 `recovery of missing objects` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.04135": {
    "anchor": [
      "world-model",
      "visual-corruption"
    ],
    "same": "与 world-model 同题：攻击对象是视频生成式世界模型；与 visual-corruption 同关切：都在问“输入被扰动之后系统还稳不稳”，只是这里的扰动是对抗性而非自然损坏。",
    "delta": "攻击面极小：只改初始观测，不改中间步、不改动作输入，就能把世界模型引到攻击者指定的行为；手法分两阶段（语义 + 像素）。",
    "cause": "摘要没给机制细节（截断于 `achieving high`），但“只扰动初始观测”这个设定说明世界模型对初始条件的敏感性被当成了攻击入口。",
    "transferable": "如果世界模型被用来做规划或生成训练数据，初始帧就是一个信任边界——具身系统里“开机第一帧”可以被污染。摘要未给成功率与跨模型迁移性。",
    "evidence": "仅依据摘要 180 字符（截断于 `achieving high`）：`perturbing only the initial observation` 与 `attacker-specified behaviors` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.14093": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题：长期记忆的存储与检索。",
    "delta": "把失败点从“检索不准”挪到“索引之后”：来源会过期或被撤回、同一实体跨时代指代不同对象、扁平实体图丢主题——因此记忆要带连续时间衰减、概念覆盖层与自审计本体，落在 PostgreSQL 上。",
    "cause": "摘要动机：长寿命 agent 的记忆不是建完索引就完事，建完之后语义还在漂移。",
    "transferable": "对机器人持久记忆（语义地图）几乎可以照搬：地图条目要带“可信时间”与撤回机制，否则过期家具会让规划一直错。摘要未给具体 schema 与衰减参数。",
    "evidence": "仅依据摘要 180 字符（截断于 `lose themati`）：`sources go stale or get retracted` 与 `shared entities bridge conflicting eras` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.08438": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3dgs 同题：稀疏视角下的 3D 高斯泼溅重建。",
    "delta": "不改训练，而在渲染结果上做“修复”：借几何基础模型的潜空间，再把训练视角 warp 过去当条件，压掉稀疏视角导致的伪影。",
    "cause": "摘要动机：稀疏视角下 3DGS 的伪影来自几何约束不足，所以要引入外部几何先验来补。",
    "transferable": "对“把 3DGS 当参考记忆”的场景有用：现场只能扫几帧时，先修渲染再当参考，比多拍视角便宜。摘要未给 PSNR 与几何误差。",
    "evidence": "仅依据摘要 180 字符（截断于 `improve`）：`uses a geometric foundation model's latent space and warped training views to reduce artifacts` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.11940": {
    "anchor": [
      "benchmark-protocol",
      "video-pretraining"
    ],
    "same": "与 benchmark-protocol 同题：拷问基准本身的有效性；与 video-pretraining 相关：被质疑的正是“视频表征到底学到了什么”。",
    "delta": "结论很刺：时序视频定位基准的分数主要由标注长度与边界间距决定，而不是视频内容——一个完全不看帧的预测器就能追平甚至超过视频 LLM，说明基准在奖励标注伪影。",
    "cause": "摘要的路径是先问“这个基准有多少真的需要视频”，再用 frame-free predictor 做对照实验。",
    "transferable": "对本站所有视频/时序基准是通用警告：先做“去掉模态”的对照，否则涨点可能来自标注泄漏。摘要未给具体基准名与差距幅度。",
    "evidence": "仅依据摘要 180 字符（截断于 `an`）：`reward annotation length and boundary spacing rather than video content` 与 `frame-free predictors` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.14607": {
    "anchor": [
      "simulation-data",
      "wam"
    ],
    "same": "与 simulation-data 同题：造可大规模并行的具身仿真；与 wam 相关：明确把世界-动作模型的训练列为受益场景。",
    "delta": "把物理与渲染解耦，于是能同时跑海量实例并保持照片级画质；标题给出 200 倍以上的加速（相对对象摘要未说明）。",
    "cause": "摘要动机：RL、模仿学习与 WAM 训练都卡在仿真吞吐，而照片级仿真的瓶颈正是渲染与物理的耦合。",
    "transferable": "对 sim-to-real 的“规模端”是硬约束的解除：数据量与画质不必二选一。代价是解耦之后物理一致性是否还成立，摘要未回答。",
    "evidence": "仅依据摘要 180 字符（截断于 `t`）：`decouples physics from rendering` 与标题 `Over 200x Acceleration for Photorealistic Embodied Simulation` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.37825": {
    "anchor": [
      "world-model",
      "hierarchical-policy"
    ],
    "same": "与 world-model 同题：把视频扩散模型当“动作模拟器”，先预测动作后果再决定下一步；与 hierarchical-policy 同结构：高层（VLM 规划器）一次只出一个抽象动作，低层由模拟器把过渡展开。",
    "delta": "动作空间换成摄影机/灯光参数而非机器人关节；每次只改一个动作并生成“渐进过渡”，用可回滚的模拟代替真实试拍；优化目标是对抗性的美学评价。",
    "cause": "摘要动机：重拍人像的难点是“改什么”比“怎么改”更贵，所以先让规划器选单一动作，再用模拟器看效果。",
    "transferable": "这套“高层只出一个可解释动作 + 生成式模拟器做 rollout”的结构，比端到端 VLA 更适合需要人审的场合；迁到机器人要先解决模拟器的物理可信度。",
    "evidence": "仅依据摘要 180 字符（截断于逗号）：`propose one photographic action at a time` 与 `a video diffusion simulator to generate gradual transitions` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.37830": {
    "anchor": [
      "vla",
      "object-centric"
    ],
    "same": "与 vla 同题：视觉-语言-动作模型；与 object-centric 同题：把“3D 物体位姿”当作语言指令与动作之间的中间量。",
    "delta": "把公制指令（带单位的目标）转成目标位姿，再持续跟踪物体运动，把当前位姿与残差位姿一起喂给模型——即把位姿误差做成闭环输入，而不是让 VLA 从像素里自己猜。",
    "cause": "摘要动机：语言指令是相对的、像素是二维的，两者之间缺一个带尺度的中间表示，于是用 3D 位姿补上。",
    "transferable": "对“VLA 缺几何感”是低成本解法：不改预训练，只改输入接口。代价是依赖物体位姿跟踪的稳定性。摘要未给精度与任务集。",
    "evidence": "仅依据摘要 180 字符（截断于 `an`）：`converting metric instructions into a goal pose` 与 `feeding current and residual pose` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2611.37241": {
    "anchor": [
      "test-time-steering",
      "world-model"
    ],
    "same": "与 test-time-steering 同题：不改模型权重，在生成过程中用外部结构化先验把结果拉向期望；与 world-model 相关：被引导的是视频生成式世界模型。",
    "delta": "先验不是轨迹或几何约束，而是场景图（物体 + 关系）；用交叉注意力打分来量化“当前生成满足哪条关系”，因此不需要预先给定布局。",
    "cause": "摘要动机：文本提示表达不了多个物体之间的关系，而硬性指定布局又太死。",
    "transferable": "对“用生成式世界模型做规划”有用：把约束写成可打分的图关系，比写成 prompt 更可控；机器人场景里可对应“物体间关系约束”。摘要未给关系数量上限与保真度代价。",
    "evidence": "仅依据摘要 180 字符（截断于 `improving`）：`satisfy multiple object relations without predefined layouts` 与 `cross-attention-based scoring` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.15336": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同族：都为降本而压缩模型；这里的压缩手段是权重剪枝。",
    "delta": "把“校准数据”从固定前提改成可优化维度：不同模块对校准数据的敏感度不同，要按模块分别选校准源与数据流，利用跨模态异质性。",
    "cause": "摘要动机：剪枝效果高度依赖校准集，而 VLM 的两个模态分布不同，用同一套校准数据是浪费。",
    "transferable": "对端侧 VLA 的压缩有参考：别用一份校准集打天下，按模块（视觉塔/语言塔）分别校准。摘要未给压缩率与精度损失。",
    "evidence": "仅依据摘要 180 字符（截断于 `hetero`）：`treating calibration data as an optimization dimension` 与 `module-specific calibration choices` 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.14481": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同族：用蒸馏换推理步数；这里对象是文生图扩散模型。",
    "delta": "把“条件吸引”（教师 score 差）与“边缘排斥”结合做到少步生成，并去掉对辅助扩散模型的依赖。",
    "cause": "摘要动机：少步蒸馏通常要额外辅助模型或分布匹配，代价高。",
    "transferable": "与具身的关系是间接的：扩散策略同样吃推理步数，这套“教师 score 差 + 排斥项”的思路或可搬到 diffusion-policy 的少步化。摘要未给步数与生成质量指标。",
    "evidence": "仅依据摘要 180 字符（截断于 `diffusion`）：`combining teacher score differences with marginal repulsion` 与 `removing auxiliary diffusion` 为原句；content 为空。"
  },
  "https://www.sola.ai/articles/world-model-generator": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model 同题：为 agent 造一个能预测后果的环境；与 simulation-data 同构：把“先在仿真里失败、再上线”的做法从机器人搬到企业软件。",
    "delta": "被模拟的对象是 ERP/物流/医疗/金融等有状态、非幂等、不可撤销的工作流；难点是没有形式化验证，100 步流程对不对要几小时后才知道。",
    "cause": "正文动机：只要结果能被快速可靠地验证，agent 就能针对它做优化；企业流程恰好缺这个环境。",
    "transferable": "对具身是反向印证：机器人有物理仿真器是优势，软件 agent 正在补这一课；“不可撤销动作”这个概念对机器人同样成立（打翻的杯子不能 undo）。正文未给该生成器的技术细节。",
    "evidence": "依据正文：`physics simulators, compilers and sandboxed environments allow agents to act, observe the outcome` 与 `stateful, non-idempotent and irreversible` 为原句；摘要为空。"
  },
  "https://dorcohen.dev/posts/from-neurons-to-notes/": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题：既然发布后权重冻结，就把学到的东西写进外部（文本记忆、技能、检索），而不是改参数。",
    "delta": "立论很硬：few-shot 的定义就是“不许更新权重”，所以“学习”其实是上下文注入；又要一个模型服务所有人、重训会遗忘且不现实，因此外置记忆是唯一现实出路。",
    "cause": "正文的三段式：训练时改权重 → 发布时冻结 → 使用时只读。",
    "transferable": "对具身系统的直接含义：部署后的适应要么靠外置记忆/技能库，要么靠在线 RL 改权重（见本站 residual-rl 与数据飞轮），两者代价完全不同。正文未给实证数据。",
    "evidence": "依据正文：`the setting where \"no weight updates are allowed\"` 与 `Unless something writes it down, the next session makes the same mistake again` 为原句；摘要为空。"
  },
  "http://arxiv.org/abs/2612.17334v1": {
    "anchor": [
      "teleoperation",
      "retargeting"
    ],
    "same": "与遥操作采数据同属“人给演示→学策略”的模仿学习路线，仍是把人的动作变成机器人能执行的动作。",
    "delta": "演示来源换成动捕手套与 DexUMI 类外骨骼——只记录观测到的运动学（手/腕位姿），不含机器人的关节指令，因此要把“看到的手”反推成机器人动作。",
    "cause": "穿戴式动捕比遥操作采得快、采得多；代价是少掉了执行器那一层，演示与机器人动作不再一一对应，必须补一个推断环节。",
    "transferable": "“只记录末端位姿的廉价演示 + 反解出可执行动作”是可扩展的采集范式；灵巧手这类高维动作空间尤其吃这一套。",
    "evidence": "摘要：`kinematic demonstrations from motion-capture gloves and DexUMI-style exoskeletons are easier and faster to collect than demonstrations collected via robot teleoperation, but they record only observed`（原摘要在此截断，后半句不可见）。"
  },
  "http://arxiv.org/abs/2612.17331v1": {
    "anchor": [
      "test-time-steering"
    ],
    "same": "与“先生成候选动作、再按外部约束筛/修正”的测试时控制同路：动作由生成器给出，物理可行性交给后置环节把关。",
    "delta": "把任务所需 wrench、摩擦锥与力矩上限做成“抓得住”的硬约束，同时管住接近、路径搬运、放置与换手，并在线上加安全过滤；用 GPU 加速这套生成。",
    "cause": "多指抓取能否撑住任务需要的力由接触决定；只优化位姿不检查接触，到真机会打滑或超力矩，所以接触条件必须显式进约束。",
    "transferable": "“生成 + 在线安全过滤”的两段式可以挂到任何动作生成器后面；接触密集任务里，接触可行性应作为独立可检验项。",
    "evidence": "标题含 `Whole-Body Grasp and Contact-Aware Motion Generation with Online Safety Filtering`；摘要：`contacts sustaining prescribed task wrenches within friction cones and effort bounds at the reached posture, alongside collision-free acquisition, waypoint transport, recep`（截断）。"
  },
  "http://arxiv.org/abs/2612.17317v1": {
    "anchor": [
      "cross-embodiment",
      "retargeting"
    ],
    "same": "全身动作跟踪是 humanoid 技能的基础，做法仍是“参考运动 → 跟踪策略”，与既有 motion tracking 同族。",
    "delta": "提出一个规范化接口（canonical interface），让同一个策略在没见过的 humanoid 上零样本跟踪运动，取代给每台机器人单独训一个 tracker。",
    "cause": "人形硬件快速分化，按机器人逐个训 tracker 追不上硬件迭代；把本体差异收进统一接口，才能一策多用。",
    "transferable": "“跨本体先统一输入表征/动作空间，再谈泛化”与 cross-embodiment 同向；规范化接口是新本体接入的省事做法，也是 retargeting 的上位替代。",
    "evidence": "标题 `Canonical Interface for Zero-Shot Motion Tracking on Unseen Humanoids`；摘要：`existing trackers still require per-robot training, motivating a single policy t`（截断）。"
  },
  "http://arxiv.org/abs/2612.17272v1": {
    "anchor": [
      "world-model",
      "data-flywheel"
    ],
    "same": "与“学一个动力学模型、交给 MPPI/规划器用”的模型式控制同路。",
    "delta": "承认训练日志本身可能是错的、且错日志在某些工况下占多数，此时只靠日志无法判断哪一组与真机一致；FACT 改为先策展动力学模型（区分可信与不可信日志）再喂给 MPPI。",
    "cause": "瓶颈从模型容量转成数据质量——错日志训出的模型会让 MPPI 自信地做出不安全动作。",
    "transferable": "数据飞轮的关键环节本来就是“自动筛选与标注”；这里给出一个具体形态：先判别日志可信度，再决定信不信学到的动力学。",
    "evidence": "摘要：`A dynamics model trained on consistently wrong logs can make MPPI confidently unsafe. When faulty logs form a majority in a regime, the logs alone cannot reliably identify which group matches the deployed robot.`"
  },
  "http://arxiv.org/abs/2612.17206v1": {
    "anchor": [
      "vla",
      "wam",
      "semantic-navigation"
    ],
    "same": "与语言指令驱动的 VLA/WAM 导航同族：把指令映射成三维运动。",
    "delta": "指出 VLA 与 WAM 常把空间结构留在观测之外（原文 `often leave spatial structure i`），因此改成几何预测式：先预测视角变换后的几何会怎么变，再据此推理动作。",
    "cause": "语言指令要落到三维运动，模型必须知道“这个动作会让画面怎么变”；只对齐图像—指令—动作，学不到这层因果。",
    "transferable": "“显式预测几何变化”是把世界模型约束接到 VLA 上的一条具体路径；对需要精确空间关系的导航与操作都通用。",
    "evidence": "标题含 `Geometry-Predictive VLA for Fine-Grained UAV Navigation`；摘要：`Vision-language-action models (VLAs) and world action models (WAMs) often leave spatial structure i`（截断）。"
  },
  "http://arxiv.org/abs/2612.17195v1": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与“通过可微仿真器反传梯度、高效训机器人策略”的一阶 MBRL 同路。",
    "delta": "指出接触丰富的动力学是混合系统（接触开/关两种模式），即使软接触仿真也不连续，因此要在混合转移上做 MBRL。",
    "cause": "接触切换处梯度不连续，一阶方法跨越接触事件时会失真；不处理这点，学到的策略在接触密集任务上就退化。",
    "transferable": "可微仿真的可用边界在接触处——这直接决定“仿真数据”能否替代真机；接触多的任务必须额外处理转移的不连续性。",
    "evidence": "摘要：`First-order model-based reinforcement learning (MBRL) trains robot policies efficiently by propagating gradients through a differentiable simulator. Contact-rich dynamics, however, are hybrid, and even a soft-contact sim`（截断）。"
  },
  "http://arxiv.org/abs/2612.17172v1": {
    "anchor": [
      "discrete-token",
      "realtime-inference"
    ],
    "same": "与“把动作离散成 token 交给语言模型”的路线同族，也是“机器人用 agent”这一支。",
    "delta": "观察是“需要显式推理”与“文本式动作表征”内在绑定：用文本表示动作就得逐步推理，推理就吃掉实时性；因此把动作表征换成代码/Python 式接口，试图同时要实时与开放世界泛化。",
    "cause": "实时执行与开放世界泛化看似冲突，冲突的根因在动作表征——文本 token 天生串行、天生慢。",
    "transferable": "选动作表征时要把推理开销一起算进去：离散 token 的表达力与延迟是同一个旋钮，这也是离散动作路线最需要被检验的代价。",
    "evidence": "标题 `PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent`；摘要：`the need for explicit reasoning is intrinsically tied to text-based action representa`（截断）。"
  },
  "http://arxiv.org/abs/2612.17166v1": {
    "anchor": [
      "diffusion-policy",
      "test-time-steering"
    ],
    "same": "共享自主里的扩散策略：操作者用运动引导表达操作意图，模型按引导去噪出动作。",
    "delta": "把信息流反转——不只操作者→机器人，还让机器人把“自己有哪些策略模式”揭示给操作者，使引导落在模型真能做到的范围里。",
    "cause": "单向信息流下，操作者的引导可能指向模型不会的模式；先让模型自报能力边界，共享才有效。",
    "transferable": "人机共享控制的关键是“能力可解释”：把策略的多峰模式显式暴露出来，等于给操作者一张可用动作菜单，而不是让他盲给引导。",
    "evidence": "标题含 `Revealing Policy Modes through Guided Diffusion for Shared Autonomy`；摘要：`information flows only in one direction: from the operat`（截断）。"
  },
  "http://arxiv.org/abs/2612.17132v1": {
    "anchor": [
      "realtime-inference",
      "wam",
      "action-chunk"
    ],
    "same": "与“异步动作块把 VLA 推理与机器人执行重叠起来”的思路同路——想用块来掩盖推理延迟。",
    "delta": "指出异步分块的根因没被解决：新块仍基于过期观测（原文 `each new chunk is sti`），于是用 horizon 条件化的世界模型预测执行时刻的观测来对齐。",
    "cause": "延迟消不掉时，正确做法不是硬压延迟，而是让策略“看到”它将要执行时的世界。",
    "transferable": "世界模型在实时控制里的第一个用途可能不是规划，而是补上推理延迟造成的观测时差——这条对任何慢策略都成立。",
    "evidence": "摘要：`The high inference latency of vision-language-action (VLA) policies remains a major obstacle to real-time robot control. Asynchronous action chunking overlaps VLA inference with robot execution, but each new chunk is sti`（截断）。"
  },
  "http://arxiv.org/abs/2612.17077v1": {
    "anchor": [
      "residual-rl",
      "cross-embodiment"
    ],
    "same": "与“先给参考策略/轨迹、再用 RL 只学修正量”的残差 RL 同路。",
    "delta": "修正对象不是轨迹形状而是本体差异：名义相同的差速底盘因制造公差实际不同，语言指令要跨这些个体一致执行，就得免标定地学到每台的残差。",
    "cause": "语言指令本身不含硬件参数，一致性的缺口落在低层控制上；这类偏差无法建模，只能靠现场数据补。",
    "transferable": "残差 RL 的一个高价值用法是吃掉“同型号个体差异”这类不可建模的偏差，而不只是修补轨迹。",
    "evidence": "摘要：`a language-derived command is useful only if a low-level controller realizes it consistently across nominally identical differential-drive robots`（截断于 `Manufact`）。"
  },
  "http://arxiv.org/abs/2612.17072v1": {
    "anchor": [
      "cross-embodiment",
      "memory"
    ],
    "same": "与“把技能/经验迁到新本体、新相机、新场景”的跨本体迁移同路。",
    "delta": "迁移对象不是权重也不是数据，而是开发者在实现与调试任务中积累的本地经验——经验本身要能被带走。",
    "cause": "换本体/相机/场景后，现有学习式方法都要重新采数据、重训，经验每次归零，重复付同样的学费。",
    "transferable": "要让经验可复用，得先把它写成可读的结构（程序、检查表、约束），而不是留在权重里；这是 cross-embodiment 的一条非学习式路线。",
    "evidence": "标题 `From My Robot to Yours: Turning Local Experience into Transferable Robot Skills`；摘要：`learning-based approaches typically require new data and retrainin`（截断）。"
  },
  "https://huggingface.co/papers/2612.08451": {
    "anchor": [
      "memory"
    ],
    "same": "与长程 agent 的持久记忆同路：把历史观测压缩存下来供后续检索。",
    "delta": "联合优化两件事——压缩视觉记忆的保真度、以及 cache-aware 的执行方式，在保持任务表现的同时降成本。",
    "cause": "记忆的代价分两段：压缩带来的保真度损失，与缓存/调度的开销；只优化一段会把成本推给另一段。",
    "transferable": "记忆用在长程任务上时，瓶颈不是“记不记得”，而是“存多清楚 + 取多快”的联合权衡——这条对机器人记忆同样成立。",
    "evidence": "摘要：`jointly optimizing compressed visual memory fidelity and cache-aware execution while preserving task performance`。"
  },
  "https://huggingface.co/papers/2612.17284": {
    "anchor": [
      "world-model",
      "benchmark-protocol"
    ],
    "same": "与“测视频模型是否真懂时序因果”的时间箭头（Arrow of Time）评测同路。",
    "delta": "发现该评测对视频编解码的非对称伪影敏感——模型可能只是在吃 codec 留下的方向线索，而不是理解时间方向。",
    "cause": "评测数据经有损编码，编码过程本身不对称（帧间预测有方向），于是“看得出因果”里混进了压缩捷径。",
    "transferable": "基准口径会被数据管线污染：任何“看起来会某事”的评测都要先排除管线给的捷径，世界模型的能力主张尤其需要交叉验证。",
    "evidence": "标题含 `Can Secretly Cheat with Compression Artifacts Instead`；摘要：`Arrow of Time evaluation in video and world models is sensitive to asymmetric video codec artifacts`。"
  },
  "https://huggingface.co/papers/2611.38678": {
    "anchor": [
      "world-model",
      "distillation-quantization"
    ],
    "same": "与 Diffusion Forcing 一类的视频/世界模型蒸馏同路：把多步扩散教师压成少步自回归学生。",
    "delta": "关键在教师类型——因果教师优于双向教师：让学生在自己的 rollout 上（带噪声历史）接受教师评分，做 on-policy 蒸馏。",
    "cause": "交互式世界模型推理时只能看过去；训练目标若按双向教师对齐，就与推理时的可用信息不一致。",
    "transferable": "蒸馏一致性不只要求“输出像教师”，还要求“可用历史与推理时一致”；对实时世界模型与世界-动作模型都适用。",
    "evidence": "标题 `Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation`；摘要：`by having a Diffusion-Forcing teacher score on-policy student rollouts under noised history, improving long vi`（截断）。"
  },
  "https://huggingface.co/papers/2612.16508": {
    "anchor": [
      "flow-matching"
    ],
    "same": "与流匹配/扩散模型的偏好对齐后训练同路：不改推理结构，只改训练目标。",
    "delta": "把奖励改写成“与奖励加权的特征分布做匹配”，从而在不求奖励梯度的情况下做后训练；视觉生成与具身控制都受益。",
    "cause": "奖励梯度沿采样链反传代价高且不稳；匹配特征分布可以绕开这条梯度路径。",
    "transferable": "后训练可以直接借力已训好的表征，不必对奖励求导——这对动作生成（策略后训练）比像素生成更有价值。",
    "evidence": "摘要：`post-trains flow models by matching samples to reward-weighted feature distributions` 与 `without reward gradients`。"
  },
  "https://huggingface.co/papers/2612.13194": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3D 高斯泼溅的人体化身（avatar）表示同路：一组高斯基元当可渲染资产。",
    "delta": "前馈式地给高斯化身套风格——用 token 调制，而不是逐风格优化，一次前向出结果。",
    "cause": "逼真化身已易得，游戏/影视/远程在场所需的多样风格成了新需求；逐风格微调太慢。",
    "transferable": "与策略学习无关，但说明 3DGS 资产正从“重建”走向“可编辑的一次前向变换”；若把 3DGS 当参考记忆，这类编辑能力会影响记忆的可复用性。",
    "evidence": "标题 `TokenBrush: Feed-Forward Gaussian Avatar Stylization via Token Modulation`；摘要：`As photorealistic 3D Gaussian avatars become easy to obtain, there is a growing demand to present them in diverse artistic styles`。"
  },
  "https://huggingface.co/papers/2612.17132": {
    "anchor": [
      "realtime-inference",
      "wam",
      "action-chunk"
    ],
    "same": "与同批 arXiv 版（2612.17132v1）的同一工作 WM4VLA 重复，仍是“用世界模型补异步动作块的观测时差”。",
    "delta": "此处 HuggingFace 版摘要更明确：用 horizon 条件化的世界模型预测执行时刻观测，以降低延迟（原文含 `enabling real-time control with lower l`）。",
    "cause": "与 arXiv 版同因：异步分块的新块基于过期观测，世界模型负责把“将要看到的”提前给出。",
    "transferable": "与 arXiv 版同：世界模型的第一用途可以是补偿推理延迟，而不是做规划。两张卡分别按 URL 记录，内容不重复计数。",
    "evidence": "摘要：`WM4VLA forecasts execution-time observations with a horizon-conditioned world model to align asynchronous VLA inference and robot execution`。"
  },
  "https://huggingface.co/papers/2612.15277": {
    "anchor": [
      "wam",
      "vla"
    ],
    "same": "与“VLM 提供任务理解 + 动作模块执行”的世界-动作模型（WAM）同路。",
    "delta": "用“可操控性（steerability）预训练”来扩规模：先让模型学会按指令/引导改变生成，再拿来做世界-动作模型。",
    "cause": "操作任务既要任务级推理又要精确高效执行，只靠 VLM 微调难以兼顾，于是把可控性单独做成预训练目标。",
    "transferable": "“先把可控性当预训练目标、再谈动作”是可复用的训练顺序；也解释了 WAM 相比 VLA 多出来的那部分能力从哪来。",
    "evidence": "标题 `Steer-S1: Scaling World-Action Models via Steerability Pretraining`；摘要：`Vision-language models (VLMs) provide strong task understanding and long-horizon re`（截断）。"
  },
  "https://huggingface.co/papers/2611.40844": {
    "anchor": [
      "memory",
      "benchmark-protocol"
    ],
    "same": "与“用真实用户长程轨迹评测 agent”同路。",
    "delta": "用真实长期多模态用户轨迹 + 人格设定 + 隐式偏好问卷做四类任务，结论落在记忆与…（摘要在此截断）。",
    "cause": "个人智能体的难点是跨天的偏好与上下文保持，短程基准测不出来。",
    "transferable": "长程评测的口径（真实轨迹、隐式偏好而非显式问卷）对机器人长程任务评测有借鉴；但研究对象是个人 agent，不是本体。",
    "evidence": "摘要：`using real long-term multimodal user traces, personas, and implicit-preference surveys across four tasks, showing that memory an`（截断）。"
  },
  "https://huggingface.co/papers/2612.16851": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与“生成 3D 世界资产”同路，目标却是可直接用的城市级语义网格。",
    "delta": "从单张布局（语义图 + 高度图）出发，逐级施加语义条件、再用视频扩散补真实感，生成细节化城市网格。",
    "cause": "仿真/数字孪生缺的往往不是单个物体而是成套场景；逐级条件比一次性生成更可控。",
    "transferable": "与仿真数据同源：场景供给决定仿真数据规模，“级联语义条件”是可复用的可控生成结构。",
    "evidence": "摘要：`generates detailed semantic urban meshes from semantic and height maps by cascading semantic conditioning across generation stages`。"
  },
  "https://www.xiaohongshu.com/explore/6916fbd8000000000d03b935?xsec_token=ABRKZ5V_-rVaeecBgaBlrKtqCfp77vfBz9cZF8upp2sjo=&xsec_source=pc_user": {
    "anchor": [
      "vla",
      "world-model"
    ],
    "same": "与本站“端到端 / 世界模型 / VLA”的路线三分法同构，只是场景换成智能驾驶。",
    "delta": "用三条路线对照讲智驾的技术分野；但抓到的“正文”只是页面模板（导航、备案号、推荐流），只有标题与话题标签可用。",
    "cause": "社区内容的信号价值在标题与热度（1345 赞）；正文常被登录墙或模板遮挡，不能当技术依据。",
    "transferable": "可作为“路线三分法在智驾侧同样被使用”的外部信号，佐证本站的概念划分；具体技术细节不可引用。",
    "evidence": "仅标题 `智驾三大路线：端到端、世界模型、VLA` 与 `赞 1345` 可见；正文为页面模板与备案信息，无技术正文。"
  },
  "https://www.xiaohongshu.com/explore/6b0ff51400000000230384b1?xsec_token=ABkCSTnMFGdmIFr5gVUvQJihQhxndz7I8qfU6Z_AP9eFs=&xsec_source=pc_user": {
    "anchor": [
      "vla"
    ],
    "same": "与本站把 VLA 当作一条演进路线来梳理的做法一致。",
    "delta": "以四年为跨度回顾 VLA 的发展脉络并给出当下评价；同样只抓到标题与热度（33 赞）。",
    "cause": "同上：社区平台正文不可得，能用的只有标题、作者与热度。",
    "transferable": "仅可作“中文社区在做 VLA 历史梳理”的信号；不可引用其具体判断。",
    "evidence": "仅标题 `从VLA的4年发展脉络，看它如今到底怎样？`、作者 `深蓝具身智能`、`赞 33` 可见；正文为页面模板。"
  },
  "https://github.com/WIM-Corporation/PLEM": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与实时推理同路：都把“在一个控制周期内完成闭环”当成硬约束，调度与时序是重点。",
    "delta": "PLEM 做的是策略之下的驱动层：Jetson 上跑 EtherCAT 伺服，一总线一个 YAML，ros2_control 下实时环路，外加 Python 客户端；不含感知/决策模型。",
    "cause": "上层策略再快，若驱动层不在确定性的实时环路里，端到端闭环仍无法保证；驱动抽象需要独立于策略演进。",
    "transferable": "端到端延迟预算要把驱动层算进去；“一总线一配置 + ROS2 控制接口”是把新硬件接进策略栈的可复用做法。",
    "evidence": "正文：`runs EtherCAT servo drives from an NVIDIA Jetson with one YAML file per bus, a real time loop under ros2_control, and a Python client`。"
  },
  "http://arxiv.org/abs/2612.19034v1": {
    "anchor": [
      "vla",
      "dual-system"
    ],
    "same": "与本站“VLA 负责高效执行、慢推理交给通用 agent”的双系统思路同路。",
    "delta": "PLAMI 用通用 agent 的推理与适应能力补 VLA 在长程操作与失败恢复上的短板。",
    "cause": "VLA 动作执行高效，但长程推理与出错后恢复有限；通用 agent 具备互补的推理与适应能力，两者能力需要拼接。",
    "transferable": "把长程推理与失败恢复从 VLA 执行器中拆出来，是可复用的系统拆分方式。",
    "evidence": "摘要：`Vision-language-action models (VLAs) provide efficient action execution but remain limited in long-horizon reasoning and failure recovery. General-purpose agents offer complementary reasoning and adaptation capabilities`（截断）。"
  },
  "http://arxiv.org/abs/2612.19032v1": {
    "anchor": [
      "video-pretraining",
      "vla"
    ],
    "same": "与“用视频基础模型给操作策略补可迁移知识”同路。",
    "delta": "提出 Visual Thought Action Model，尝试把视频基础模型中的知识接地为可泛化的机器人操作。",
    "cause": "机器人演示数据昂贵，通用视频基础模型是可迁移操作知识的潜在来源；但视觉指令跟随并不直接等同于有效的动作泛化。",
    "transferable": "视频预训练的表征要经过动作接地才可能迁移到操作，直接把视频模型当策略并不够。",
    "evidence": "标题 `Visual Thought Action Model: Grounding Video Foundation Models for Generalizable Robot Manipulation`；摘要：`video foundation models offer a promising source of transferable manipulation knowledge beyond costly robot demonstrations. Yet visual instruction following does not directly translate into effec`（截断）。"
  },
  "http://arxiv.org/abs/2612.18819v1": {
    "anchor": [
      "retargeting"
    ],
    "same": "与动作重定向（retargeting）同题：把源动作映射到人形机器人。",
    "delta": "DexAnchor 在关系空间而非独立身体关键点上做身体参照几何的重定向，适配依赖身体部位空间关系的动作。",
    "cause": "人形动作重定向常独立映射身体关键点，但对“含义取决于部位间空间关系”的动作不够好。",
    "transferable": "重定向的目标表征应保留身体部位之间的关系，而不只对齐单个关键点；对灵巧操作动作迁移有借鉴。",
    "evidence": "标题 `DexAnchor: Relation-Space Retargeting for Body-Referenced Geometry on Dexterous Humanoids`；摘要：`Humanoid motion retargeting often tracks independently mapped body landmarks. This representation is poorly suited to motions where meaning depends on spatial relationships between body parts`（截断）。"
  },
  "http://arxiv.org/abs/2612.18778v1": {
    "anchor": [
      "retargeting"
    ],
    "same": "与动作重定向（retargeting）相关：把动作/负载映射到人形并实时控制。",
    "delta": "针对人形机器人搬运重物，做动态全身优化、实时控制与动态重定向；重物大惯量会显著影响机器人动力学。",
    "cause": "重物惯量改变系统动力学，既要保持稳定又要完成搬运，固定动作模板不够，需要随负载动态重定向和优化。",
    "transferable": "重定向不只看运动学，还要把负载惯量纳入；是人形搬运场景下 retargeting 与全身控制结合的思路。",
    "evidence": "标题 `Dynamic Whole-Body Optimization for Humanoid Heavy Lifting: Real-Time Control and Dynamic Retargeting`；摘要：`Dynamic manipulation of heavy payloads presents a significant challenge... The large inertia of the object can substantially affect the robot's dynamics...`（截断）。"
  },
  "http://arxiv.org/abs/2612.18693v1": {
    "anchor": [
      "memory"
    ],
    "same": "与持久记忆（memory）同题：为连续观测流维护可检索的历史空间信息。",
    "delta": "面向连续视频流的在线空间记忆与实时推理，回答“已不在视野中的物体/地点”问题。",
    "cause": "离线回答每个问题时重扫全部历史不可行；可穿戴助手与具身机器人又需要回答当前视野之外的空间问题。",
    "transferable": "空间记忆要支持“视野外回忆”，意味着在线增量维护与按需检索，而不是存全量历史重算。",
    "evidence": "标题 `LiveSpace: Online Spatial Memory and Real-Time Reasoning for Streaming Spatial Intelligence`；摘要：`must answer spatial questions from continuous video streams, including questions about objects and places no longer in view. Processing the entire observation history for each quer`（截断）。"
  },
  "https://huggingface.co/papers/2612.15909": {
    "anchor": [
      "world-model"
    ],
    "same": "与探索世界模型（world-model）同题：用视频学可交互预测。",
    "delta": "把潜在动作建模为正交矩阵，作为注意力中的相对变换，得到可组合的相机可控视频世界模型。",
    "cause": "要让世界模型按相机运动生成一致视角，需在潜在空间里表达可控的相对变换，而不是只被动预测下一帧。",
    "transferable": "用正交矩阵参数化潜在相机/动作变换，是视频世界模型可控性的低成本实现；与机器人采集视角变化相关。",
    "evidence": "标题 `Self-Supervised Camera-Controllable World Models with Latent Transform Attention`；摘要：`Latent Transform Attention models latent actions as orthogonal matrices used as relative transformations in attention, yielding compositional camera-controllable video world models`"
  },
  "https://huggingface.co/papers/2612.16826": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：强调可复现、可横比的评测口径。",
    "delta": "EvidenceQuest 用交织（woven）任务与确定性评分评测 Web agent，避免把任务表现误测成事实记忆或评测随意性。",
    "cause": "工具型 agent 的评测若只考事实回忆、评分宽松或依赖搜索引擎运气，就测不出真实任务能力。",
    "transferable": "确定性评分 + 交织任务设计，是为 agent 建可复现基准的口径做法；对机器人任务基准有借鉴。",
    "evidence": "标题 `EvidenceQuest: A Woven, Deterministically Graded Benchmark for Reproducible Evaluations of Web Agents`；摘要：`Benchmarks for tool-using agents should measure task performance, not fact recall, lenient grading, or luck with a working search engine.`"
  },
  "https://huggingface.co/papers/2612.15199": {
    "anchor": [
      "world-model",
      "cross-embodiment"
    ],
    "same": "与世界模型 + 跨本体同题：用动作条件视频预测做跨机器人学习。",
    "delta": "DejaWorld 用上下文示例把动作接进动作条件视频世界模型，使其能跨机器人迁移并适应未见设置（摘要后段截断）。",
    "cause": "动作条件世界模型若不能把动作语义与观测动态对齐，就难以跨不同机器人/设置复用。",
    "transferable": "用 in-context 示例给动作条件世界模型接地，是跨本体复用视频世界模型的一条路径。",
    "evidence": "标题 `DejaWorld: Scaling Action-Conditioned World Models through In-Context Dynamics Grounding`；摘要：`trains action-conditioned video world models to ground actions using in-context examples, enabling cross-robot learning and adaptation to unseen setups while improving ro`（截断）。"
  },
  "https://huggingface.co/papers/2612.03212": {
    "anchor": [
      "vla",
      "wam"
    ],
    "same": "同时涉及 VLA 与世界-动作模型，与本站两条动作生成路线都相关。",
    "delta": "分析闭环 VLA/WAM 中哪些步骤真正重要：接触前错误比抓取时更贵，而抓取时因夹爪闭合最难纠正。",
    "cause": "策略误差的代价随阶段不同；抓取阶段夹爪闭合后纠正窗口收窄，导致错误代价和可纠正性错位。",
    "transferable": "评测与训练重点应按阶段分配（接触前 vs 抓取后），不能只看总成功率。",
    "evidence": "标题 `Not Where You Think: Which Steps Matter to Robot Policies`；摘要：`In closed-loop vision-language-action and world action models, errors before contact are more costly than at grasp, and corrections are hardest at grasp because the gripper closes`（截断）。"
  },
  "https://huggingface.co/papers/2612.18396": {
    "anchor": [
      "teleoperation",
      "retargeting"
    ],
    "same": "与跨数据源示范学习、动作重定向同题。",
    "delta": "Σ-0 从任意示范学习人形机器人灵巧全身操作；示范来源包括不同全身控制器下的遥操作、可穿戴人体动作捕捉和公开在线数据集。",
    "cause": "人形示范来源多样、控制器各异，学习器需要吸收异构示范，而不是绑定单一遥操作管线。",
    "transferable": "把异构人/机器人示范统一进同一训练管线，关键是重定向与数据源归一；对数据飞轮有借鉴。",
    "evidence": "标题 `Σ-0: Learning Humanoid Dexterous Whole-Body Manipulation from Any Demonstration`；摘要：`Humanoid demonstrations now come from diverse sources, including teleoperation through different whole-body controllers, wearable human motion capture, and public online datasets.`"
  },
  "https://huggingface.co/papers/2612.13924": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给 coding agent 能力定可复现的评测口径。",
    "delta": "PatchlessBench 评测编码 agent 能否在“补丁已公开但公告未发布”的窗口里识别高危安全修复。",
    "cause": "漏洞修复先提交、公告后发布，中间存在信息公开的窗口；agent 能否在这段时间发现问题值得单独测量。",
    "transferable": "基准口径可针对“时间窗口”设计，而不只是任务难度；对评测设计有方法学参考。",
    "evidence": "标题 `PatchlessBench: Can Coding Agents Spot High-Severity Fixes Inside the Patchless Window?`；摘要：`When a vulnerability in open-source software is fixed, the fix is committed in public before anyone announces it. Until the advisory appears, the fix is visible to everyone and fla`（截断）。"
  },
  "https://mayday-bench.ai/": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：按统一场景、评分标准评测 AI 能力。",
    "delta": "MaydayBench 让 AI 飞行员在 X-Plane 12 连续物理 737-800 模拟中处理未通告故障、实时 ATC 与 QRH 检查，并按结果分类评分。",
    "cause": "要用真实时间、连续物理与突发事件检验 AI 在危急驾驶中的决策，而非静态问答。",
    "transferable": "突发故障+实时时钟+明确结果分级（landed/ditched/crashed）的评测设计，对具身 agent 的长程应急评测有借鉴。",
    "evidence": "正文：`Two independent AI pilots fly a continuous-physics Boeing 737-800 inside X-Plane 12 through unannounced emergencies, live ATC vectoring, and physical QRH checklist lookups while the simulator clock runs in real time.`；结果列含 `Landed / Ditched / Excursion / Undershoot / Overshoot / Crashed`。"
  },
  "http://arxiv.org/abs/2612.22959v1": {
    "anchor": [
      "hierarchical-policy",
      "vla"
    ],
    "same": "与分层策略同路：高层 LLM 出任务、低层用解析基元执行；也与 VLA 相关：系统里常配一个冻结 VLA（摘要）。",
    "delta": "AtomHarness 把机器人操作拆到原子级：LLM agent 通过工具感知场景，再用解析基元控制机械臂，并常以冻结 VLA 作为组件（摘要止于 VLA 一词后）。",
    "cause": "摘要没有给出明确诱因；能读到的事实是 agentic robots 在操作领域受到关注，且常把冻结 VLA 放进 LLM agent 的工具链。",
    "transferable": "把冻结 VLA 放进 agent 工具链、由解析基元负责精确原子动作，是模块化集成的可复用做法。",
    "evidence": "标题 `AtomHarness: Atomic-Level Harnessing for Efficient Agentic Robots`；摘要：`Agentic robots have rapidly gained traction in robot manipulation. An LLM agent perceives the scene through tools and controls the arm with analytic primitives, often with a frozen vision-language-action model (VLA) as o`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22954v1": {
    "anchor": [
      "dual-system",
      "vla"
    ],
    "same": "与双系统同题：慢规划器（System 2）知道操作什么、在哪里，快 VLA（System 1）知道怎么做。",
    "delta": "不重训 VLA，而是用运动学重锚定（kinematic re-anchoring）作为几何接口，提升冻结 VLA 的空间泛化（标题与摘要）。",
    "cause": "VLA 只在少量示教上微调，空间泛化不足；标题表明作者选择不重训而改接口。",
    "transferable": "冻结 VLA 的空间能力可用输入/几何层的重锚定来扩展，对换场景、换物体位姿的部署有参考。",
    "evidence": "标题 `Don't Retrain, Re-Frame: Kinematic Re-Anchoring as a Geometric Interface for Spatial Generalization of Frozen VLAs`；摘要：`Dual-system robot architectures pair a slow planner (System 2) that knows what to manipulate and where it is with a fast vision-language-action (VLA) policy (System 1) that knows how. VLAs fine-tuned from a few demonstra`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22941v1": {
    "anchor": [
      "vla",
      "discrete-token",
      "realtime-inference"
    ],
    "same": "与 VLA 同题：VLM 控制机器人；与离散动作 token 同路：末端位姿目标直接落在原生 token 空间；标题还指向实时推理。",
    "delta": "把控制机器人的 VLM 当作 robot-use agent：直接输出末端位姿目标、不依赖外部手写接口，并讨论从预训练到实时部署的扩展（摘要与标题）。",
    "cause": "前沿 VLM 已能在原生 token 空间输出末端位姿，省掉外部手写控制接口；标题把实时部署列为下一步问题。",
    "transferable": "用原生 token 空间统一机器人动作输出、复用 VLM 预训练；实时部署是随之而来的瓶颈。",
    "evidence": "标题 `Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment`；摘要：`Frontier models such as GPT-6 Astra show that vision-language models (VLMs) can control robots natively as robot-use agents (RUAs), directly outputting end-effector pose targets in native token space without external har`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22936v1": {
    "anchor": [
      "hierarchical-policy"
    ],
    "same": "与分层策略同路：MLLM 负责多模态推理并生成控制程序，低层执行操作。",
    "delta": "PRIORA 把学习到的动作先验接进 MLLM 的推理式操作，用来补复杂物理交互（摘要止于 difficult 一词后）。",
    "cause": "RUA 能推理并生成控制程序，但复杂的物理交互仅靠语言推理很难处理，因而需要动作先验。",
    "transferable": "在 agent 式程序生成之上叠学习到的动作先验，可作为高层推理落地的接口。",
    "evidence": "标题 `PRIORA: Integrating Multimodal Reasoning and Learned Action Priors for Generalist Robot Manipulation`；摘要：`Robot-use-agents (RUAs) built on multimodal large language models (MLLMs) can reason about tasks and generate control programs. However, manipulation tasks often involve complex physical interactions that are difficult t`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22931v1": {
    "anchor": [
      "retargeting",
      "teleoperation"
    ],
    "same": "与遥操作同题：用 VR 人体示范做数据源；与动作重定向同题：把人的动作映到机器人灵巧手。",
    "delta": "ImPress 把接触压力当作交互表征，用它引导从 VR 人体示范到机器人的重定向，关注手—物—环境之间的接触传递。",
    "cause": "灵巧操作取决于手与物体、物体与环境的交互；接触压力能表达这些交互，所以适合作为迁移引导。",
    "transferable": "VR 人体示范 + 接触压力引导的重定向，是一条可扩展的灵巧操作数据路线。",
    "evidence": "标题 `ImPress: Imitation Learning from VR Human Demonstrations via Contact Pressure-Guided Retargeting`；摘要：`Dexterous manipulation depends on how the hand interacts with an object and how the object interacts with its surroundings. Contact pressure provides a representation of these interactions and can guide their transfer fr`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22905v1": {
    "anchor": [
      "wam",
      "cross-embodiment"
    ],
    "same": "与世界-动作模型同题：联合预测机器人动作与未来视觉观测；与跨本体同题：要适应新的机器人本体或任务。",
    "delta": "提出 Spotlight-WAM，为 WAM 做交互定位（Interaction Grounding），支持少样本机器人操作（标题与摘要）。",
    "cause": "摘要指出 WAM 虽有前景，但迁到新本体或新任务往往仍需额外适配，存在少样本迁移缺口。",
    "transferable": "WAM 的少样本/跨本体适配；交互定位让预测聚焦实际接触，对部署新任务有参考。",
    "evidence": "标题 `Spotlight-WAM: Interaction Grounding for Few-Shot Robot Manipulation`；摘要：`World-action models (WAMs), which jointly predict robot actions and future visual observations, have emerged as a promising approach to robot manipulation. Adapting them to a new robot embodiment or task, however, often`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.22772v1": {
    "anchor": [
      "diffusion-policy"
    ],
    "same": "与扩散策略同题：用扩散过程生成动作/运动。",
    "delta": "把文字驱动的人形控制直接作为运动扩散问题，不依赖单独训练的运动跟踪器（标题与摘要）。",
    "cause": "现有文本驱动人形控制要么用运动生成器配独立跟踪策略，要么通过教师模仿训动作策略，二者都需要单独训练跟踪器。",
    "transferable": "跳开“先生成再跟踪”的两段式，直接生成可执行动作，对文本到人形动作有参考。",
    "evidence": "标题 `Direct Text-Driven Humanoid Control as Motion Diffusion`；摘要：`Text-driven humanoid control either pairs a kinematic motion generator with a separate tracking policy or trains a direct action-space policy via teacher imitation. Both paradigms still rely on a separately trained track`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.22806": {
    "anchor": [
      "world-model"
    ],
    "same": "与世界模型同题：学习物理系统状态演化的预测模型。",
    "delta": "把 PDE 算子学成潜空间里的 operator language model（用 JEPA 训练），面向 PDE 仿真预测而非机器人操作（摘要）。",
    "cause": "标题把它定位为“有数值求解器精度的 PDE 世界模型”，目标是用学习模型快速预测；数值求解器精确但通常慢。",
    "transferable": "latent PDE operator 世界模型对物理仿真与规划有远期参考；摘要未给出机器人迁移。",
    "evidence": "标题 `Operator Language Model: a world model of PDEs with the precision of numerical solvers`；摘要：`An operator language model trained with a joint-embedding predictive architecture learns a latent space of PDE operators, enabling fast predictions from descriptions, measurements,`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.06975": {
    "anchor": [
      "semantic-navigation"
    ],
    "same": "与语义导航同题：视觉-语言导航（VLN），按语言指令在环境里导航。",
    "delta": "用按操作类型区分的视觉 KV-cache 删除与精度分配信号，替代共享的注意力排序，形成免训练压缩方法以保住导航成功率（摘要）。",
    "cause": "VLN 的视觉 KV cache 随历史增长，共享注意力排序的压缩不够细，会损伤导航成功率。",
    "transferable": "按操作类型分配 KV 预算的压缩思路，对需要长历史感知的导航/操作推理部署有参考。",
    "evidence": "标题 `How Far Can We Compress? On the Limits of KV Caching for Vision-and-Language Navigation`；摘要：`Operation-specific signals for visual KV-cache deletion and precision allocation, rather than a shared attention ranking, enable a training-free method to preserve navigation succe`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.22396": {
    "anchor": [
      "world-model"
    ],
    "same": "与世界模型同题：不只追求画面逼真，还要忠实于物理动力学与因果后果，并走向可交互世界。",
    "delta": "HiDream Video 系列从原生生成走向 agentic、可编程、可交互的世界（标题与摘要）。",
    "cause": "视频生成智能取决于物理动力学与因果后果是否忠实，而不只是视觉保真度。",
    "transferable": "把物理/因果一致性作为视频生成与具身世界模型的评价轴，对仿真和规划有参考。",
    "evidence": "标题 `HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds`；摘要：`Video-generation intelligence depends not only on visual fidelity, but on faithful physical dynamics and causal consequences. This report introduces a series of HiDream Video model`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.16641": {
    "anchor": [
      "test-time-steering"
    ],
    "same": "与测试时引导同题：不改模型权重，在采样/推理时把生成分布推向目标。",
    "delta": "OT-Steering 用最优输运引导基于粒子的扩散与流匹配生成，推向 reward-tilted 分布并保持粒子几何（摘要）。",
    "cause": "扩散/流匹配生成要按奖励调整分布，直接引导容易破坏粒子几何；OT 给出一种保持几何的推法。",
    "transferable": "与 diffusion-policy/flow-matching 共享生成机制，OT 引导可作为策略推理时对齐的候选；本文未在机器人上验证。",
    "evidence": "标题 `OT-Steering: Inference-time Scaling and Steering of Diffusion Models Via Optimal Transport`；摘要：`OT-steering uses optimal transport to steer particle-based diffusion and flow-matching generation toward reward-tilted distributions while preserving particle geometry, improving q`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.22942": {
    "anchor": [
      "wam",
      "video-pretraining"
    ],
    "same": "与世界-动作模型同题：同时预测未来场景运动与机器人动作；与视频预训练同源：复用预训练的视频扩散 3D 点跟踪器。",
    "delta": "把预训练的视频扩散 3D 点跟踪器改造成操作策略，预测稠密 3D 场景运动并据此给出机器人动作，支持零样本真机（摘要）。",
    "cause": "视频预训练的 3D 点跟踪器已经编码场景运动，可直接作为操作策略的预测基底。",
    "transferable": "复用视频基础模型的场景运动表征来做策略，而不是从头训动作网络；摘要强调零样本真机。",
    "evidence": "标题 `Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy`；摘要：`A pretrained video-diffusion 3D point tracker is repurposed as a manipulation policy that forecasts dense 3D scene motion and predicts robot actions, enabling zero-shot real-world`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.18693": {
    "anchor": [
      "memory"
    ],
    "same": "与持久记忆同题：从连续视频流增量构建可检索的空间记忆。",
    "delta": "LiveSpace 是免训练框架，在线空间记忆配合 query-aware 的 plan-retrieve-answer，用冻结 MLLM 回答问题（摘要）。此 HF 页面与已入站的 arXiv 2612.18693v1 为同一论文。",
    "cause": "流式空间智能需要记住已不在视野中的物体或地点，而模型本身不更新权重。",
    "transferable": "免训练的空间记忆 + 检索式问答，对机器人长时任务的历史召回有参考。",
    "evidence": "标题 `LiveSpace: Online Spatial Memory and Real-Time Reasoning for Streaming Spatial Intelligence`；摘要：`LiveSpace is a training-free framework that incrementally builds online spatial memory from continuous video and uses query-aware plan-retrieve-answer with a frozen MLLM to answer`（摘要止于此，可能截断）。"
  },
  "https://huggingface.co/papers/2612.22746": {
    "anchor": [
      "wam",
      "world-model"
    ],
    "same": "与世界-动作模型同题，也直接分析世界表征；与本站世界模型主线同题。",
    "delta": "ReWAM 为自动驾驶规划下的 world-action modeling 提供以表征为中心的统一分析框架，并比较 world-action 交互范式（摘要）。",
    "cause": "世界表征如何影响驾驶规划、world 与 action 应怎样交互，缺少统一比较口径。",
    "transferable": "对“世界模型该如何服务于动作决策”提供表征视角的分析框架；场景是自动驾驶。",
    "evidence": "标题 `ReWAM: A Unified Framework for Representation-Centric Analysis of World-Action Modeling`；摘要：`ReWAM provides a unified framework for analyzing how diverse world representations influence autonomous driving planning, compares world-action interaction paradigms, and introduce`（摘要止于此，可能截断）。"
  },
  "http://arxiv.org/abs/2612.25144v1": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与仿真数据同题：为 real2sim 提供可交互的仿真对象/数字孪生。",
    "delta": "PokeBot 主打低成本：用手机拍摄加“戳一戳”采集，补上外观重建无法唯一确定的摩擦、质量分布等交互物理属性，产出 physics-ready 数字孪生（摘要，后文截断）。",
    "cause": "只重建形状和外观不足以保证仿真里的交互可信；摩擦、质量这类物理属性必须单独获取。",
    "transferable": "real2sim 数据链要把“物理属性采集”纳入流程，而不是把外观网格直接当仿真资产；低成本手机采集是降低门槛的方向。",
    "evidence": "仅依据摘要 220 字符（截断于 'cheap and access'）：'appearance alone does not uniquely determine interaction physics properties like friction or mass distribution' 与 'PokeBot, a cheap and access' 为原句；content 为空；具体方法与实验数字未获取。"
  },
  "http://arxiv.org/abs/2612.25122v1": {
    "anchor": [
      "benchmark-protocol",
      "data-flywheel"
    ],
    "same": "与 benchmark-protocol 同题：给“越用越会”的能力定评测口径；与 data-flywheel 同关切：测的是迭代改进闭环，而非一次性成功率。",
    "delta": "把“递归自我改进（RSI）”本身作为被测对象：具身智能体通过物理交互反复改自己的代码、技能或记忆；摘要称现有成功率在上升（截断）。",
    "cause": "基础模型让具身智能体能靠交互自改代码/技能/记忆，但如何度量这种改进还缺统一口径。",
    "transferable": "评 RSI 要固定“改进轮次/可改对象/成功判据”，否则无法区分一次性能提升与真正闭环改进；摘要未给具体指标与任务数。",
    "evidence": "仅依据摘要 220 字符（截断于 'rising succes'）：'iteratively refining their own code, skills, or memory -- a capability known as recursive self-improvement (RSI)' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.25045v1": {
    "anchor": [
      "semantic-navigation",
      "benchmark-protocol"
    ],
    "same": "与 semantic-navigation 同题（按语言/环境导航）；与 benchmark-protocol 同题：给 VLM 导航推理定评测口径。",
    "delta": "指出室内仿真缺真实视觉复杂度、真机试验又难扩展，因此把评测搬到开放世界（摘要截断，具体数据构建方式未获取）。",
    "cause": "VLM 越来越多用于机器人导航，但开放世界下的导航推理缺少可扩展的评测。",
    "transferable": "评测开放世界导航时，关键是把“真实视觉复杂度”与“可扩展”同时纳入设计；摘要未给样本量、任务定义与指标。",
    "evidence": "仅依据摘要 220 字符（截断于 'costly to sca'）：'evaluating them in the open world remains difficult: indoor simulations lack real-world visual complexity, real-robot trials are costly to sca' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24998v1": {
    "anchor": [
      "wam"
    ],
    "same": "与 wam 同题：联合预测未来视频与动作；本条质疑动作与视频预测之间的对应只是隐式学出来的。",
    "delta": "主张把 WAM 的动作-未来观测对应“接地”到物理表征上，而不是让网络自己隐式对齐；摘要称这样能改善（截断，具体表征与指标未获取）。",
    "cause": "WAM 借视频生成器的物理先验学策略，但联合预测的两路之间没有显式对应，模型可能学到虚假相关。",
    "transferable": "对 WAM 的读法：除了“预测得准不准”，还要问动作与未来观测是否被显式对齐；物理表征可作为 grounding 的锚点。",
    "evidence": "仅依据摘要 220 字符（截断于 'This su'）：'jointly predicting future videos and actions, yet leave the correspondence between the two to be learned implicitly' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24999v1": {
    "anchor": [
      "hierarchical-policy"
    ],
    "same": "与 hierarchical-policy 同题：按抽象层级切分灵巧操作；本条是现状与未来方向综述。",
    "delta": "把多指灵巧手视为通用具身末端，梳理分层策略学习的现状与未来，涉及“为人手设计的工具与操作策略如何被多指手复用”（摘要截断，具体分类与数据未获取）。",
    "cause": "多指手能直接复用为人手设计的工具与操作策略，因此被认为是通用具身智能的关键末端；但高维手部控制难，分层是主线之一。",
    "transferable": "读灵巧操作论文时可先问“高层管什么、低层管什么、切在哪”；摘要未给性能对比或代表性结果。",
    "evidence": "仅依据摘要 220 字符（截断于 'general-purpose embodied'）：'multi-fingered dexterous hands can directly reuse the tools and manipulation strategies designed for human hands' 与 'regarded as the key end effector for general-purpose embodied' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24939v1": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：先在可重置的廉价环境里试错，再到真机执行。",
    "delta": "把编码智能体的“沙箱试错”搬进机器人操作：多智能体框架在物理沙箱中按规格预演/排练，减少真机上的不可逆试错（摘要截断，沙箱实现与指标未获取）。",
    "cause": "真机上的试错昂贵且可能不可逆；编码智能体能快速迭代是因为有廉价可重置的沙箱。",
    "transferable": "“先在可重置物理沙箱里排练、再上真机”的范式，对数据稀缺/昂贵场景有参考；注意沙箱与真机的差距本身是新问题。",
    "evidence": "仅依据摘要 220 字符（截断于 'recon'）：'Coding agents iterate rapidly by testing programs in cheap, resettable sandboxes' 与 'a multi-agent framework that recon' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24933v1": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用统一世界模型做机器人学习；摘要称把具身理解、世界预测等整合进一个模型。",
    "delta": "主张通用机器人不能只靠机器人演示，要从更多样的“世界经验”学；HWM-0 是 Horizon World Model，统一建模多个目标（摘要截断）。",
    "cause": "只学机器人演示覆盖不了多样的真实世界经验；统一世界模型可作为规模化学习的底座。",
    "transferable": "“统一世界模型”的卖点要追问：哪些预测目标、哪些数据源、是否进入策略推理；摘要未给规模与结果。",
    "evidence": "仅依据摘要 220 字符（截断于 'world predic'）：'Building generalist robots requires learning from diverse world experience beyond robot demonstrations' 与 'a unified world model that integrates embodied understanding, world predic' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24864v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：图像+语言→动作；本条针对接触密集操作（插入、按压）。",
    "delta": "不加力传感器，只用相机教 VLA 学接触密集操作，核心是让视觉推断“按得有多重”（摘要截断，具体训练方式未获取）。",
    "cause": "接触密集任务依赖按压力度，但 VLA 在纯视觉引导下仍不擅长；力传感器又有成本/集成门槛。",
    "transferable": "若要省掉力传感，关键是把接触状态变成视觉可学的信号；摘要未给成功率与力估计误差。",
    "evidence": "仅依据摘要 220 字符（截断于 'the robot pres'）：'they still struggle with contact-rich tasks such as insertion and pressing, which depend on how hard the robot pres' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.24847v1": {
    "anchor": [
      "teleoperation"
    ],
    "same": "与 teleoperation 同题：用人手/腕部做远程操作；本条把可及性作为目标（让手术机器人研究更易开展）。",
    "delta": "不走整臂逆运动学，而是做“腕部映射”：避免冗余关节把姿态指令摊到近端关节、在受限空间里产生多余动作（摘要截断，映射方式与实验未获取）。",
    "cause": "整臂 IK 会把姿态指令分配到冗余关节，导致近端运动；在狭窄术野里这不可接受。",
    "transferable": "遥操作映射要选对控制变量：映射腕部而非整臂，等价于把人的意图限制在真正需要的自由度上。",
    "evidence": "仅依据摘要 220 字符（截断于 'confined'）：'whole-arm inverse kinematics can distribute orientation commands across redundant joints, producing undesirable proximal motion in confined' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.22634": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给“System-One 决策”定跨生命周期评测口径；本条是通用 agent 文本基准。",
    "delta": "规模为 15,696 条文本、8 个领域、80 个任务，覆盖 agent 生命周期；结论是仍有大量提升空间且存在瓶颈（摘要截断，指标未获取）。",
    "cause": "现有评测多按单任务/单阶段，缺少覆盖生命周期、专门测“快决策/System-One”的基准。",
    "transferable": "把“System-One 决策”单独拿出来测，对双系统路线是评测层的提醒：快系统也需要独立口径；但对象是文本 agent，不是机器人本体。",
    "evidence": "仅依据摘要 180 字符：'AS1Bench is an agent-lifecycle benchmark of 15,696 text items across 8 domains and 80 tasks for evaluating System-One decision models, revealing substantial headroom and bottleneck' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.24939": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：在廉价可重置沙箱里排练机器人操作；本条是 arXiv 2612.24939 的 HuggingFace 页面，属同一论文。",
    "delta": "同一工作：多智能体框架在物理沙箱中按规格排练，减少真机试错（本页摘要更短，细节未获取）。",
    "cause": "同 arXiv 2612.24939：真机试错昂贵且不可逆。",
    "transferable": "同 arXiv 2612.24939；重复条目按同一张卡处理，避免重复计数。",
    "evidence": "标题 `RehearseBot: Specification-Grounded Rehearsal in Physical Sandboxes for Agentic Manipulation`；摘要：`Coding agents iterate rapidly by testing programs in cheap, resettable sandboxes... We introduce Rehears`（截断）。"
  },
  "https://huggingface.co/papers/2612.22969": {
    "anchor": [
      "data-flywheel"
    ],
    "same": "与 data-flywheel 同题：部署后从历史执行轨迹与结果里离线改技能，再回到部署。",
    "delta": "把“技能改进”做成离线过程：不重新训练基座，而是从历史执行轨迹与观察到的结果精炼已部署 agent 的技能；摘要称在表格操作、数学推理等任务上提升（截断）。",
    "cause": "部署后的 agent 会积累大量执行轨迹，这些轨迹带成功/失败结果，可直接作为技能改进的监督，而不必重训模型。",
    "transferable": "对具身数据飞轮的对应：失败轨迹不只是日志，要能回流成技能修改；但对象是通用 agent，摘要未涉及机器人与真实物理。",
    "evidence": "仅依据摘要 180 字符（截断于 'mathematical reaso'）：'SkillRefiner refines deployed agent skills offline from historical execution traces and observed outcomes, improving performance across spreadsheet manipulation, mathematical reaso' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.15111": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：在仿真里学习重型机械/移动机器人；本条强调物理建模（耦合动力学、接触、材料变形）。",
    "delta": "AGX Cave 是物理based学习框架，面向重型工程机械与移动机器人，把耦合动力学、接触和材料变形放进学习环境（摘要截断，算法与结果未获取）。",
    "cause": "这类机器人在复杂物理环境中作业，忽略接触/变形/耦合动力学的仿真无法支撑可信学习。",
    "transferable": "sim-to-real 的瓶颈常在物理保真度：接触与材料变形要不要建、建到什么程度，是仿真数据可信度的关键；摘要未给指标。",
    "evidence": "仅依据摘要 180 字符（截断于 'lear'）：'Robot learning for machines operating in complex physical environments requires simulation of coupled dynamics, contact, and material deformation' 与 'Integrating such models into lear' 为原句；content 为空。"
  },
  "https://huggingface.co/papers/2612.24625": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题（持久记忆），且与本站已收的“agent 长期记忆”条目同族；本条关注记忆的可靠性。",
    "delta": "主张长期记忆不能只靠隐式[一致性]，而要用“certain answers”给出可判定/可保证的回答；面向与用户及彼此交互数周的 LLM agent（摘要截断）。",
    "cause": "agent 长期记忆会冲突、过期或不确定，需要一套能说明“为什么可信”的语义。",
    "transferable": "与机器人语义地图的“何时信旧记忆”同构：记忆条目需要可信度/确定性标注，而不只是检索排序；摘要未给形式化定义与实验。",
    "evidence": "仅依据摘要 180 字符（截断于 'an i'）：'However, existing agent memories rely on an i' 为原句，标题 `CertMem: Towards Reliable Long-Term Memory for LLM Agents via Certain Answers`；content 为空。"
  },
  "https://huggingface.co/papers/2612.24271": {
    "anchor": [
      "wam"
    ],
    "same": "与 wam 同题：世界-动作模型；本条重新审视其中“状态表示对齐”的目标。",
    "delta": "DRAWAM 用可学习动作查询去匹配预训练 Unified Latent Action Model 的潜动作目标，把物理动力学与视觉外观分开，并提升[?]（摘要截断）。",
    "cause": "世界-动作模型若只对齐未来帧的视觉状态，容易把外观变化和动作后果混在一起；对齐“动作目标/转移”更聚焦动力学。",
    "transferable": "对 WAM 的评测/训练：问模型学的是“下一步长什么样”还是“动作导致了什么转移”；摘要未给基准与数值。",
    "evidence": "仅依据摘要 180 字符（截断于 'improving'）：'DRAWAM uses learnable action queries to match latent action targets from a pretrained Unified Latent Action Model, separating physical dynamics from visual appearance and improving' 为原句；content 为空。"
  },
  "http://arxiv.org/abs/2612.27229v1": {
    "anchor": [
      "wam"
    ],
    "same": "与 wam 同题：联合预测未来视频与动作；本条讨论动作 token 对“想象出的未来”的依赖程度。",
    "delta": "指出两类极端策略：联合建模策略始终完全依赖想象出的未来，video-free 策略则从不依赖；标题表明 Cardea 学的是“该依赖多少”。",
    "cause": "动作注意力若固定依赖想象出的未来，模型就无法按状态决定何时该信想象、何时只用当前观测。",
    "transferable": "把“用不用未来预测”做成可学习的门控，而不是整条策略的二选一；具体门控形式与实验数字未获取。",
    "evidence": "标题 `Cardea: Learning How Much Robot Policies Should Rely on Imagination`；摘要：'The joint-modeling policy always fully relies on it and the video-free policy never do'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.27226v1": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 LIBERO/SimplerEnv 等机器人操作基准同域：给出任务设定与评测口径；本条提出 late-bound 设定。",
    "delta": "任务指令在机器人收集经验之后才给出；摘要说明机器人先收集经验、再收到后续请求所需的细节（截断）。",
    "cause": "人类日常先经历事件，之后才知道哪个细节会被用到；机器人也要在不知道任务时先积累经验。",
    "transferable": "评测可把“任务何时给定”作为变量：先验任务指令 vs 后验任务指令，考的是先前经验能否被后续目标利用。",
    "evidence": "标题 `MOSAIC: Benchmarking Late-Bound Robotic Manipulation`；摘要：'we formulate late-bound manipulation, where a robot collects experience before receiving its task instructi'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.27170v1": {
    "anchor": [
      "wam",
      "diffusion-policy"
    ],
    "same": "与 wam 同题：世界-动作模型；与 diffusion-policy 同族：动作仍需迭代去噪生成。",
    "delta": "用 L₁ 微调把 WAM 的动作去噪压成单步，直接针对“迭代动作去噪”这一推理瓶颈（标题与摘要）。",
    "cause": "即便未来想象已经提速，迭代动作去噪仍成为 WAM 推理的主要瓶颈。",
    "transferable": "“少步化”的收益来自训练目标调整，而非只改采样器；摘要未给具体改法与数值。",
    "evidence": "标题 `You Only Denoise Once: $L_1$ Fine-Tuning for One-Step Action Prediction in World Action Models`；摘要：'many of these methods still retain iterative action denoising, which is becoming a major bottleneck of WAM'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.27082v1": {
    "anchor": [
      "memory",
      "object-centric"
    ],
    "same": "与 memory 同题：把交互中获取的信息留存供后续规划；与 object-centric 同题：信息挂在铰接物体而非整帧。",
    "delta": "物体外观不足以说明如何交互；一次短交互只能揭示部分运动学，后续规划要求持续保留并更新这部分信息（摘要截断）。",
    "cause": "铰接物体的运动学无法从静态外观完全读出，需要在交互中逐步探测并更新。",
    "transferable": "把“会动的物体”的交互经验做成可演化的物体记忆，而不是一次性感知；具体表示与更新规则未获取。",
    "evidence": "标题 `Act to See: Evolving Articulated Memory for Vision-Language Manipulation`；摘要：'A short interaction can reveal part of the object's kinematics, but planning subsequent actions requires retaining and updati'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.27056v1": {
    "anchor": [
      "hierarchical-policy"
    ],
    "same": "与 hierarchical-policy 同题：决策跨多个抽象/自主层级；本条关注这些层级之间的安全保证。",
    "delta": "提出 Safety Handshakes：让不同层级的自主系统互相给出保证/确认，而不是只在单层做安全（标题与摘要）。",
    "cause": "能力增强后决策跨越异构自主层，传统安全机制虽能给出物理保证，但不足以覆盖跨层交互（摘要截断）。",
    "transferable": "安全不能只在底层控制器；跨层的“双向保证”接口是可复用的拆分；具体形式化与实验未获取。",
    "evidence": "标题 `Safety Handshakes: Bidirectional Assurances for Hierarchical Embodied Systems`；摘要：'ensuring safety becomes increasingly difficult as decisions span heterogeneous layers of autonomy. Conventional safety mechanisms provide physically grounded guarantees but'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.26939v1": {
    "anchor": [
      "world-model",
      "video-pretraining"
    ],
    "same": "与 world-model 同题：预测机器人环境演化；与 video-pretraining 同题：借大型视频模型的时序先验。",
    "delta": "把 33B MiniMax-H3 适配为分钟级机器人世界模型，通过显式转移预测等机制维持动作跟随与交互一致性（标题与摘要）。",
    "cause": "机器人世界建模要求动作跟随和交互一致性在数分钟内持续，而不只是短视频片段。",
    "transferable": "长时世界模型的难点从单帧质量转到“分钟级一致性”；具体适配层与指标未获取。",
    "evidence": "标题 `EtherWM: Large Video Models for Minute-Long Robot World Modeling`；摘要：'adapts 33B MiniMax-H3 through explicit transition prediction an'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.26920v1": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用预测模型支撑真实机器人上的决策/训练；本条用于认证人类干预。",
    "delta": "提出 TrustIntervene：借世界模型认证真机 agentic 强化学习中的干预，目标是减少人机回环 RL 所需的大量人工监督（标题与摘要）。",
    "cause": "真机 HIL-RL 学习精确操作依赖大量人工干预；如何在有限人类介入下保证干预可信，是标题所指的问题。",
    "transferable": "世界模型不仅是规划器，也可作为干预的“认证器”；具体认证条件与实验未获取。",
    "evidence": "标题 `TrustIntervene: Certified Interventions via World Modeling for Real-Robot Agentic Reinforcement Learning`；摘要：'its training relies on extensive interventions from human supervisors. Recent work introduces interven'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.26909v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：视觉-语言-动作策略；本条以 π0.5 为对象检查表征质量与闭环控制的关系。",
    "delta": "发现策略能把机械臂位姿编码得更准，却在陌生初始配置下更常失败；用成对的闭环操作 rollout 研究这一落差（标题与摘要）。",
    "cause": "表征质量与闭环控制成功不是同一件事；陌生初始配置下，好表征不一定转化为好动作。",
    "transferable": "评测 VLA 不能只看表征/离线误差，要在闭环与分布外初始状态上测；具体实验数字未获取。",
    "evidence": "标题 `Knowing Is Not Acting: When Better Representations Fail to Improve Robot Control`；摘要：'A robot policy can encode its arm pose more accurately yet fail more often when deployed from an unfamiliar starting configuration'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.26902v1": {
    "anchor": [
      "realtime-inference",
      "hierarchical-policy"
    ],
    "same": "与 realtime-inference 同题：把机器人决策压进交互时间尺度；与 hierarchical-policy 同题：计划与执行的节奏差。",
    "delta": "提出 StreamRUA 全双工流式机器人 agent；指出把桌面亚秒级命令流搬到 3D 机器人会因时间尺度倒置而失败，并指出生成完整计划时存在空转（标题与摘要）。",
    "cause": "机器人代理在生成完整计划期间处于闲置，而 3D 操作的时间尺度与桌面命令流不同（摘要截断）。",
    "transferable": "流式不是把 token 速度调快就行，要处理计划延迟与物理执行的时间尺度不匹配；具体流式协议未获取。",
    "evidence": "标题 `StreamRUA: Full-Duplex Streaming Robot-Use Agents`；摘要：'Robot-Use Agents (RUAs) generalize zero-shot across manipulation tasks but idle while generating full plans'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.26898v1": {
    "anchor": [
      "cross-embodiment",
      "wam"
    ],
    "same": "与 cross-embodiment 同题：用多本体经验训练操作；与 wam 同题：基于视频的世界-动作模型。",
    "delta": "提出 WAIM（World Action Image Models），以视频式 WAM 跨本体扩展操作能力，减少每个平台逐技能示范（标题与摘要）。",
    "cause": "跨本体经验可提升操作能力、降低对逐平台示范的依赖。",
    "transferable": "统一的图像式世界动作建模是跨本体迁移的一条路径；具体动作空间与实验数字未获取。",
    "evidence": "标题 `WAIM: Scaling Cross-Embodiment Manipulation with World Action Image Models`；摘要：'Learning from experience collected across embodiments can improve manipulation capabilities'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.24873": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题（持久记忆）：把经历沉淀下来供后续任务/改进使用；本条对象是通用生物医学语言模型 agent。",
    "delta": "Distilled Memory Evolution 把无标注的尝试蒸馏成人类可读的原则，使固定 LM agent 能从科学经验中持续改进（摘要截断）。",
    "cause": "固定权重的 agent 没有在线训练，需要把交互经验转成可复用的记忆/原则。",
    "transferable": "与机器人记忆的“把失败经验抽象成可检索规则”同构，但这里是文本科学任务，不涉及本体与物理执行；具体蒸馏与评测未获取。",
    "evidence": "标题 `Memory Enables Continual Improvement of Biomedical AI Agents`；摘要：'Distilled Memory Evolution enables fixed language-model agents to continually improve from scientific experience by distilling unlabeled attempts into human-readable principles'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.27029": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题（持久/外部记忆）：给固定上下文窗口的模型补记忆；本条以快速权重编程做外部神经记忆。",
    "delta": "通过 fast weight programming 给预训练语言模型加外部神经记忆，使固定窗口模型能召回被逐出上下文的长上下文信息（摘要截断）。",
    "cause": "固定上下文窗口会丢掉旧信息；外部记忆是补回的办法。",
    "transferable": "与机器人记忆的“窗口之外如何保留历史”同构，但对象是语言模型文本记忆，不是观测/地图；具体机制与指标未获取。",
    "evidence": "标题 `Fast Weight External Memory`；摘要：'augments pretrained language models with an external neural memory via fast weight programming, enabling fixed-window models to recall evicted long-context information'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.27224": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3dgs 同题：用可编辑的高斯基元表示场景并实时渲染；本条面向视频回放与物体编辑。",
    "delta": "NanoRelive 把场景存成可编辑 Gaussian proxies 与紧凑 tokens，支持静态/动态场景的实时高保真回放和物体编辑。",
    "cause": "要同时做到实时回放、高保真与可编辑，需要紧凑且可编辑的场景表示。",
    "transferable": "3DGS 作为可编辑场景代理，与机器人参考记忆/场景回放的用途相通；本条不含机器人实验。",
    "evidence": "标题 `NanoRelive: Interactive Video Replay in Real Time`；摘要：'stores scenes as editable Gaussian proxies and compact tokens to enable real-time, high-fidelity video replay and object editing across static and dynamic scenes.'；content 为空。"
  },
  "https://huggingface.co/papers/2612.19034": {
    "anchor": [
      "vla",
      "dual-system"
    ],
    "same": "与本站已收的 arXiv 版（2612.19034v1）同文：仍是 VLA 执行 + 通用 agent 推理的双系统思路。",
    "delta": "同一工作（更短摘要）：PLAMI 用通用 agent 规划、监控并干预冻结的 VLA 策略，提升长程操作成功率并降低推理成本（摘要截断）。",
    "cause": "同 arXiv 版：VLA 高效执行但长程推理与失败恢复有限。",
    "transferable": "同 arXiv 版；重复条目按同一工作处理，避免重复计数。",
    "evidence": "标题 `PLAMI: Efficient Robot Agents for Long-Horizon Manipulation`；摘要：'an agentic framework that plans, monitors, and intervenes with a frozen vision-language-action policy'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.27229": {
    "anchor": [
      "wam"
    ],
    "same": "与 wam 同题：世界-动作模型；也是队列第 1 条 Cardea 的 HuggingFace 版。",
    "delta": "摘要给出机制：可学习的、状态相关的门控缩放动作 token 对“想象出的未来”的注意力，使策略在完全使用与忽略该未来之间切换并提升表现（摘要截断）。",
    "cause": "对未来想象的依赖不应固定，应随状态调整。",
    "transferable": "把“何时信想象”做成状态相关门控；与第 1 条同一工作，重复条目按同一工作处理。",
    "evidence": "标题 `Cardea: Learning How Much Robot Policies Should Rely on Imagination`；摘要：'A learned state-dependent gate scales attention from action tokens to an imagined future'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29441v1": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用隐式世界模型做零样本机器人操作规划。",
    "delta": "现有方法通常只用单相机视角，摘要称这限制了规划精度；MEO-WM 面向多视角的“效率导向”世界模型（标题）。",
    "cause": "单视角世界模型难以提供规划所需的精度，多视角是补足信息的方向。",
    "transferable": "把“用几路相机、看多少信息”当作世界模型的效率/精度变量；具体融合方式与实验数字未获取。",
    "evidence": "标题 `MEO-WM: Multi-view Efficiency-Oriented World Model for Better Zero-Shot Robotic Planning`；摘要：'Existing approaches typically rely on a single camera view, limiting the precision'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29429v1": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：为仿真中的物理计算提供梯度，供策略学习使用。",
    "delta": "指出 GPU 批量可微仿真器通常靠对前向动力学做源码级自动微分取梯度；摘要说这样得到的稳定梯度……（截断，未给出混合解析/自动微分的具体做法）。",
    "cause": "源码自动微分在张量框架里实现，稳定梯度难以保证。",
    "transferable": "仿真器梯度质量决定可微仿真训练能否稳定；具体解析/混合拆分方案未获取。",
    "evidence": "标题 `Hybrid Analytic Differentiability for Physics Simulation`；摘要：'GPU-batched differentiable simulators usually obtain gradients through source-to-source auto-differentiation ... Obtaining stable gradients this way c'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29411v1": {
    "anchor": [
      "teleoperation",
      "data-flywheel"
    ],
    "same": "与 teleoperation 同题：数据来自人类演示；与 data-flywheel 同题：数据质量筛选决定策略训练。",
    "delta": "指出即使成功的演示也可能缺少与动作相关的信息，并用“可观测性估计”做数据整理/筛选（标题）。",
    "cause": "模仿学习性能取决于演示数据质量，而“成功”不等于“包含了做对动作所需的信息”。",
    "transferable": "数据筛选要问“策略能不能从这帧里看到动作依据”，而不只看任务是否成功；具体估计量与实验未获取。",
    "evidence": "标题 `What Your Policy Cannot See: Robot Data Curation via Observability Estimation`；摘要：'Even successful demonstrations may omit action-relevant information, an aspect of data quality that remains underexplored in r'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29375v1": {
    "anchor": [
      "wam",
      "world-model"
    ],
    "same": "与 wam 同题：联合预测未来视频与动作；与 world-model 同题：用未来预测支撑策略。",
    "delta": "把 WAM 当作研究对象，系统比较什么在起作用；摘要说 WAM 训练成本高，因此其训练……（截断）。",
    "cause": "WAM 训练成本高，需要知道哪些设计真正重要。",
    "transferable": "对 WAM 这类架构，先做“什么重要”的分析/消融比继续堆规模更有价值；具体结论与数值未获取。",
    "evidence": "标题 `WAMology: What Matters in World Action Modeling`；摘要：'Because WAMs are expensive to train, their numer'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29367v1": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model 同题：预测未来驾驶场景；与 simulation-data 同题：生成仿真场景供策略训练与评测。",
    "delta": "现有世界模型主要用安全驾驶片段训练，因此偏向安全；DangerWorld 要学习安全关键/危险驾驶世界模型（标题）。",
    "cause": "只在安全片段上训练的世界模型无法覆盖危险情形，导致安全评测与训练失真。",
    "transferable": "安全评测需要能可控生成“危险未来”的世界模型，而不只拟合正常数据分布；具体可控机制与数字未获取。",
    "evidence": "标题 `DangerWorld for Safer Policy: Learning Safety-critical World Models for Safer Autonomous Driving Policies`；摘要：'current world models are predominantly trained on safe driving clips and are therefore biased toward'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29351v1": {
    "anchor": [
      "video-pretraining",
      "cross-embodiment"
    ],
    "same": "与 video-pretraining 同题：用视频中的时序动态学操作；与 cross-embodiment 同题：把人类第一视角经验迁移到机器人。",
    "delta": "第一视角人类视频可大规模提供多样操作，但相比遥操作数据缺少可靠动作标签；EgoCraft 给出把人类经验转成机器人技能的做法（标题）。",
    "cause": "人类视频没有遥操作那样可靠的动作标注，动作标签是 human→robot 迁移的缺口。",
    "transferable": "无动作标签的第一视角视频要转成可训练机器人技能，核心是补出/推断动作监督；具体配方未获取。",
    "evidence": "标题 `EgoCraft: A Recipe for Turning Human Experience into Robot Skills`；摘要：'unlike robot teleoperation data, they lack reliable action lab'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29342v1": {
    "anchor": [
      "wam",
      "realtime-inference"
    ],
    "same": "与 wam 同题：世界-动作模型；与 realtime-inference 同题：面向实时操作执行。",
    "delta": "对比 RUA（泛化广但慢）与 WAM（适合快速、领域专用执行）；指出现有 WAM 依赖数十亿参数预训练视频模型，SwiftWAM 要做从零训练的滚动多时域隐式 WAM（标题）。",
    "cause": "实时操作需要小而快的世界-动作模型，而大预训练视频骨干太重。",
    "transferable": "为实时控制，“从零训小 WAM”是与“从大视频模型适配”并行的路线；具体规模与延迟数字未获取。",
    "evidence": "标题 `SwiftWAM: Rolling Multi-Horizon Latent World-Action Models from Scratch for Real-Time Manipulation`；摘要：'recent WAMs rely on multi-billion-parameter pretrained v'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29337v1": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：为机器人策略训练/迁移提供仿真物理。",
    "delta": "Metamorphysics 是面向 Real2Sim2Real 的 GPU 物理引擎，结合 Bullet 4 与来自……的关节动力学（摘要截断）。",
    "cause": "sim-to-real 需要高保真的 real-to-sim 建模与可并行的仿真。",
    "transferable": "物理引擎的定位是把真机场景建成可训练仿真；具体求解器/性能数字未获取。",
    "evidence": "标题 `Metamorphysics: A GPU Physics Engine for Real2Sim2Real Robotics`；摘要：'combines Bullet 4, the next generation of Bullet Physics, with articulated dynamics from t'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29333v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：用视觉-语言模型的任务知识驱动机器人操作。",
    "delta": "WISP 不在每个控制步查询 VLM，而是通过“权重空间迭代合成”让 VLM 设计/写出灵巧手策略（标题）。",
    "cause": "逐步查询 VLM 控制高频灵巧手代价高；把 VLM 知识一次性写进策略权重可避开每步查询。",
    "transferable": "VLM 可以充当离线策略设计者而非在线控制器；权重空间合成的具体做法与效果未获取。",
    "evidence": "标题 `WISP: Dexterous Manipulation Policies from Scratch via Weight Space Programming`；摘要：'Can a vision-language model (VLM) use its knowledge of a task to control a dexterous hand without being queried at every control step?'；content 为空。"
  },
  "http://arxiv.org/abs/2612.29330v1": {
    "anchor": [
      "flow-matching"
    ],
    "same": "与 flow-matching 同题：用流模型生成多峰动作的机器人策略。",
    "delta": "指出用在线 RL 优化流策略在交互数据和多步生成两方面都很贵；提出可引导编辑的优化（标题）。",
    "cause": "流策略的在线 RL 受多步去噪采样成本拖累，需降低生成/交互开销。",
    "transferable": "优化流策略要同时算生成步数与交互成本的账；具体编辑机制与实验数字未获取。",
    "evidence": "标题 `Flow Policy Optimization with Steerable Editing`；摘要：'optimizing them with online reinforcement learning remains costly in both interaction data and multi-step generation'；content 为空。"
  },
  "http://arxiv.org/abs/2612.29272v1": {
    "anchor": [
      "data-flywheel"
    ],
    "same": "与 data-flywheel 同题：用真机交互数据持续后训练策略，形成部署—采集—训练闭环。",
    "delta": "DexLoop 是异步边云基础设施，目标是降低真机后训练在时间、算力与人力上的成本（摘要）。",
    "cause": "真机部署级策略的后训练仍昂贵，需要边云异步来分担。",
    "transferable": "后训练的数据/算力调度可以独立于策略结构优化；具体架构与指标未获取。",
    "evidence": "标题 `DexLoop: A Scalable, Generalizable, Asynchronous Learning System for Real-World Robot Post-Training`；摘要：'we present DexLoop, an asynchronous edge-cloud infrastructure for efficient real-ro'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29267v1": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model 同题：用可微世界模型学动力学；与 simulation-data 同题：在仿真 rollout 上学多智能体策略。",
    "delta": "对比无模型 MARL（如 MAPPO）从采样回报估梯度，MA-BPTT 用可微世界模型做 BPTT 扩展多智能体 RL（标题）。",
    "cause": "多智能体信用分配需要跨时间反传；无模型方法只能靠采样回报，样本效率低。",
    "transferable": "把可微世界模型当作多智能体策略梯度的传播路径；具体稳定性处理与规模未获取。",
    "evidence": "标题 `MA-BPTT: Scaling Multi-Agent Reinforcement Learning with Differentiable World Models`；摘要：'learn from simulator rollouts and estimate each agent's policy gradient from sampled returns'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29261v1": {
    "anchor": [
      "world-model",
      "data-flywheel"
    ],
    "same": "与 world-model 同题：为机器人世界模型训练采集数据；与 data-flywheel 同题：以自动采集支撑模型迭代。",
    "delta": "指出世界模型精度的最重要驱动是训练数据；提出“模仿式自主玩乐”来收集这类数据（标题）。",
    "cause": "世界模型能力受数据覆盖限制，需要自主采集多样交互数据。",
    "transferable": "世界模型的数据获取可交给机器人自主玩乐而非示范；具体采集策略与效果未获取。",
    "evidence": "标题 `Imitative Autonomous Play for Robotic World Model Data Collection`；摘要：'One of the most important drivers for the accuracy of a world model is its training d'（截断）；content 为空。"
  },
  "http://arxiv.org/abs/2612.29249v1": {
    "anchor": [
      "flow-matching"
    ],
    "same": "与 flow-matching 同题：用流生成的多峰驾驶策略。",
    "delta": "BC 训练的端到端驾驶策略在自主行驶时，小错会把车带到示范少的状态并累积误差；提出闭环后训练（标题）。",
    "cause": "行为克隆的分布偏移与误差累积需要闭环修正。",
    "transferable": "用闭环后训练补 BC 的 distribution shift；具体 RL/优化形式与实验数字未获取。",
    "evidence": "标题 `Closed-Loop Post-Training of Flow-Matching Policies for Autonomous Driving`；摘要：'small mistakes can take it into states its demonstrations rarely cover, and errors compound.'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28290": {
    "anchor": [
      "data-flywheel"
    ],
    "same": "与 data-flywheel 同题：用自生成数据与异步 RL 形成持续改进闭环；对象是检索 agent，不是机器人。",
    "delta": "35B 搜索 agent 在本地类 Web 语料中，用自生成问题+异步 RL 训练，提升长程搜索准确率（摘要）。",
    "cause": "长程搜索能力要靠在能力边界上不断自造任务来练。",
    "transferable": "与机器人自改进的数据飞轮同构（自生成任务→RL 提升）；具体任务合成与训练细节未获取。",
    "evidence": "标题 `Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis`；摘要：'trained with self-generated questions and asynchronous reinforcement learning in a local web-like corpus'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.29393": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给具身能力定评测口径。",
    "delta": "研究“具身流体智能”：从第一人称视角高效推断并利用陌生环境中可行动结构的能力，并在沉浸式……中评测（摘要截断）。",
    "cause": "要测的不只是成功率，而是面对陌生环境时多快看出该怎么行动。",
    "transferable": "评测可把“陌生环境中的可行动结构推断”单列成能力，而非只测既定任务；具体场景与指标未获取。",
    "evidence": "标题 `Benchmarking Embodied Fluid Intelligence`；摘要：'the capacity to efficiently infer and exploit the actionable structure of an unfamiliar environment from first-person perspective in immersive'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.25628": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给 agent 能力定评测口径；对象是实验室里操作设备的 agent。",
    "delta": "FEAL 是面向 agentic laboratories 的首个考试：部分实验室里 agent 已开始操作设备（摘要截断）。",
    "cause": "agent 开始真正操作实验设备，需要独立评测来检验其能力。",
    "transferable": "评测对象从“问答/代码”转向“操作物理设备”，与机器人评测同属具身化方向；具体任务与指标未获取。",
    "evidence": "标题 `FEAL: The First Exam for Agentic Laboratories`；摘要：'In some laboratories, agents now operate equipment a'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.29367": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 arXiv 版 2612.29367v1 同一工作；与 world-model 同题（预测驾驶未来）、simulation-data 同题（生成场景供训练/评测）。",
    "delta": "可控安全关键世界模型：由视觉历史、自车 meta-action 与安全标签生成安全/不安全驾驶未来，支持安全基准和策略……（摘要截断）。",
    "cause": "安全评测需要能同时生成安全与危险未来的可控世界模型。",
    "transferable": "同 arXiv 版；重复条目按同一工作处理，避免重复计数。",
    "evidence": "标题 `DangerWorld for Safer Policy: Learning Safety-critical World Models for Safer Autonomous Driving Policies`；摘要：'A controllable safety-critical world model generates safe and unsafe driving futures from visual history, ego meta-action, and safety labels'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28528": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用 JEPA 世界模型做目标条件规划。",
    "delta": "结合 action excitation 与 action inference，改善 JEPA 世界模型在专家示范之外目标上的目标条件规划（摘要）。",
    "cause": "世界模型在训练示范之外的目标上规划能力有限；需要更好地推断动作后果。",
    "transferable": "把“探索动作以看清后果”和“从后果反推动作”结合，可扩展世界模型的规划目标范围；具体机制未获取。",
    "evidence": "标题 `A^2-JEPA: From Continuation to Consequences, Learning Action Dynamics in JEPA World Models`；摘要：'improve goal-conditioned planning in JEPA world models on goals beyond expert demonstrations'；content 为空。"
  },
  "https://huggingface.co/papers/2612.28106": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给客服语音 agent 的决策能力定评测。",
    "delta": "DECIDE Benchmark 评测语音 AI 通话里的决策；系统正从脚本化 IVR 转向更像人的对话（摘要截断）。",
    "cause": "语音通话系统从固定菜单走向自由对话，需要新的决策评测。",
    "transferable": "与机器人策略评测同属“在真实交互中测决策”；对象是电话语音，不含物理执行；具体任务与指标未获取。",
    "evidence": "标题 `DECIDE Benchmark: Decision Evaluation in Calls`；摘要：'Voice AI call systems are rapidly transforming from scripted interactive voice response menus to smarter systems'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28814": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：评测 LLM 生成物是否忠实于输入；对象是推荐系统的自然语言用户画像。",
    "delta": "区分静态描述性与动态……的用户画像，检验其是否忠实于用户历史（摘要截断）。",
    "cause": "LLM 生成的用户画像可能不忠实于真实用户历史。",
    "transferable": "“生成文本是否忠实于观测历史”的评测与机器人记忆/摘要忠实性同型；具体指标未获取。",
    "evidence": "标题 `FaithProfile-Bench: Benchmarking Faithfulness in LLM-Generated Natural-Language User Profiles for Recommendation`；摘要：'distinguishing static descriptive from dynamic'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28817": {
    "anchor": [
      "benchmark-protocol",
      "simulation-data"
    ],
    "same": "与 benchmark-protocol 同题：给 agent 能力定评测；与 simulation-data 同题：在仿真 3D 环境中评任务执行。",
    "delta": "ARC-AGI-3D 是一个基于物理的基准，覆盖 12 个场景、五个域……（摘要截断），要求 agent 从抽象目标出发通过视觉交互完成任务。",
    "cause": "要测 agent 能否只靠视觉交互、从抽象目标执行 3D 任务。",
    "transferable": "抽象目标+视觉交互的 3D 任务基准，比固定任务指令更接近通用具身评测；具体场景与指标未获取。",
    "evidence": "标题 `ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments`；摘要：'We introduce ARC-AGI-3D, a physics-based benchmark spanning 12 scenes, five dom'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.29437": {
    "anchor": [
      "discrete-token"
    ],
    "same": "与 discrete-token 同族：把生成单位变成词表 token 并行解码；本条对象是语言 token，不是动作 token。",
    "delta": "离散扩散语言模型可并行生成多 token，但通常每步内各 token 独立采样；低步数时质量急剧下降（摘要）。",
    "cause": "并行但独立采样丢失了同一步内 token 之间的相关性，步数一少质量就崩。",
    "transferable": "token 空间生成要保留 token 间依赖，才敢用少步并行；对动作 token 的少步生成有方法参考；具体机制与指标未获取。",
    "evidence": "标题 `Joint Discrete Diffusion`；摘要：'typically sample each token independently within a step. Quality breaks down drastically at low step co'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28870": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：从 RGB 预测未来；本条预测物理合理的 4D 未来。",
    "delta": "PhyState 不预测像素，而预测物体将在 3D 何处、运动多快以及……（摘要截断），得到从 RGB 出发的物理 grounded 4D 隐式世界模型。",
    "cause": "像素预测难以保证物理一致；改在 3D/4D 状态空间预测。",
    "transferable": "世界模型输出从像素转向“3D 位置+速度”等物理状态可提升物理合理性；具体表示与评测未获取。",
    "evidence": "标题 `PhyState: From RGB to Physics-Grounded 4D Latent World Models`；摘要：'Instead of predicting pixels, PhyState predicts where things will be in 3D, how fast they'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.29449": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：预测未来运动；本条是世界运动模型，从单 RGB 图+语言指令预测接触与度量 3D 运动（标题/摘要）。",
    "delta": "把“未来”当作查询（query）来预测接触与随后的度量 3D 运动（摘要）。",
    "cause": "要从图像与语言指令推演接触和物体后续 3D 轨迹，需要以未来结果为查询。",
    "transferable": "把未来查询作为接口，让模型预测接触与 3D 运动，而不只生成像素；具体架构与实验未获取。",
    "evidence": "标题 `AMoMo: The Future as a Query for World Motion Models`；摘要：'uses the future as a query to predict contact and the subsequent metric 3D motion from a single RGB image and a language instruction'；content 为空。"
  },
  "https://huggingface.co/papers/2612.23279": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：跨数据集/基准评测；对象是语音深伪检测。",
    "delta": "指出在各自基准上看似解决的语音深伪检测器，面对新生成器、新语言与新信道会失效；AASIST4 做大规模跨基础模型/数据/基准研究（摘要）。",
    "cause": "检测器过拟合了同分布基准，泛化到真实新条件下崩溃。",
    "transferable": "“在自家基准上解决了，换分布就失效”的评测警示，与具身策略的分布外评测同型；具体数据与指标未获取。",
    "evidence": "标题 `AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks`；摘要：'detectors that look solved on their own benchmark break down on audio from new generators, languages and channels'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.29327": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：专家评审的领域基准；对象是地下测井解释，与机器人无关。",
    "delta": "给出专家评审的基准与领域专用 LLM，用于长程、多变量、按深度索引的测井测量推理（摘要截断）。",
    "cause": "测井解释需要专业领域知识与长程多变量推理，通用模型不够。",
    "transferable": "领域专家评审基准+专用模型的做法可参考，但无机器人内容；具体任务与指标未获取。",
    "evidence": "标题 `Expert-Reviewed Benchmark and Domain-Specialized LLM for Subsurface Well-Log Interpretation`；摘要：'requires reasoning over long, multivariate, depth-indexed measurements. The oil and gas industry relies on it'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28044": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：给长时运行 agent 定评测口径。",
    "delta": "单任务 agent 运行时间已拉长到数小时；Ageval 是可组合、可持久化的评测框架，支持在固定任务与评分标准下跨模型、harness、环境比较（摘要）。",
    "cause": "长时 agent 需要稳定复现的评测基础设施，否则跨模型/harness 的结果不可比。",
    "transferable": "评测框架本身要经得起数小时运行与组件可组合；具体设计未获取。",
    "evidence": "标题 `Ageval: Composable and Durable Framework for Evaluating Long-Running Agents`；摘要：'evaluation frameworks must support comparisons across models, harnesses, and environments under fixed tasks and grading criteria'（截断）；content 为空。"
  },
  "https://huggingface.co/papers/2612.17766": {
    "anchor": [
      "diffusion-policy"
    ],
    "same": "与 diffusion-policy 同题：用扩散策略做机器人控制；本条研究在线 RL 后训练。",
    "delta": "在线 RL 可以后训练扩散式通用机器人策略，但探索发生在高维……（摘要截断）。",
    "cause": "扩散策略的动作空间高维且多峰，探索是 RL 后训练的瓶颈。",
    "transferable": "后训练扩散策略时，探索策略比奖励设计更关键；具体探索机制与实验数字未获取。",
    "evidence": "标题 `Rethinking Exploration in Online RL with Diffusion-Based Robot Policies`；摘要：'RL offers a promising approach to post-training diffusion-based generalist robot policies through interaction. However, exploration spans a high-dimensiona'（截断）；content 为空。"
  },
  "https://avartha.ai/blog/cascaded-approach-to-duplex/": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与 realtime-inference 同题：推理延迟直接决定系统架构与交互能力。",
    "delta": "讨论全双工语音交互：人边听边说且随时修正，agent 在保持对话的同时还要完成任务推理与外部系统交互；在更紧的推理约束下重新设计架构（正文）。",
    "cause": "流式对话模型之外，推理/任务执行延迟会决定能否真正“边听边说边做”。",
    "transferable": "延迟约束会反过来决定架构（对话 vs 推理/任务）；与机器人端到端延迟问题同型；具体级联方案未读完（正文截断）。",
    "evidence": "正文：'Human conversation is inherently full duplex ... A voice agent has the additional responsibility of accomplishing the task at hand ...'；正文截断于 1200 字符。"
  },
  "https://github.com/tchekov/bonsai-mac": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：用低比特表示压缩模型以适配有限内存；对象是编码 agent 而非机器人策略。",
    "delta": "Ternary Bonsai 2.5 27B 训练到 2 bits，模型文件 6.0 GB，在 16 GB Apple Silicon Mac 上经 llama.cpp 运行，由 Pi 或 Kilo 驱动并带面向长任务的 runner（正文）。",
    "cause": "27B 模型无法原样驻留 16 GB 内存，需要极低比特量化把模型压到 6 GB。",
    "transferable": "与机器人端侧策略部署同构的“低比特换内存/延迟、牺牲精度”取舍；本条无机器人实验。",
    "evidence": "标题 'Show HN: Bonsai-Mac – local coding agent on 16+GB Macs for long running tasks'；正文：'a 27B model trained to 2 bits, as a coding agent on an Apple Silicon Mac with 16 GB of memory'；'The model file is 6.0 GB'；content 截断于 1200 字符。"
  },
  "https://estatedrawer.com/blog/estatebench/": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：以固定 held-out 文件集与统一口径比较模型；对象是个人文档处理而非机器人。",
    "delta": "EstateBench 用 226 个来自杂乱个人电脑的 held-out 文件、零 OCR，测试 13 个云端前沿/决策模型；一个 439M 本地 EmbeddingGemma 2 模型以每文件 $0.00、49ms 胜出 12/13，且 10/13 云端模型误判了一封 14 行 Fastmail 收据（正文）。",
    "cause": "文件整理任务在真实杂乱文档上尚未解决，模型会在看似简单的收据上集体出错。",
    "transferable": "评测口径（held-out、无 OCR、按文件成本/延迟对比）可类比具身策略评测；本条无机器人内容。",
    "evidence": "标题 'Why Ten Frontier AI Models Missed a $90 Fastmail Receipt'；正文：'EstateBench—226 held-out files from a messy personal computer, with zero OCR—a 439M local EmbeddingGemma 2 model beat 12 of 13 ... cloud frontier and decision models at $0.00 and 49 milliseconds a file.'；content 截断于 1200 字符。"
  },
  "http://arxiv.org/abs/2612.31359v1": {
    "anchor": [
      "retargeting"
    ],
    "same": "与 retargeting 相邻：都把参考动作当作模仿训练的目标；本条反过来主张去掉任务特定的运动参考（Mimic-Free）。",
    "delta": "提出 Mimic-Free 人形 loco-manipulation，并用 agentic reset synthesis 替代依赖参考动作的训练流程；摘要只交代参考采集/生成昂贵、需要泛化到多样起点与目标配置（摘要截断，方法细节未见）。",
    "cause": "任务特定运动参考的采集/生成成本高，且固定参考难以覆盖多样的起始与目标配置。",
    "transferable": "对依赖动捕/遥操作参考的人形操作数据管线，提示把“重置/参考”改成可自动合成的过程；具体机制需读全文。",
    "evidence": "标题 `Mimic-Free Humanoid Loco-Manipulation via Agentic Reset Synthesis`；摘要：'Learning humanoid loco-manipulation often relies on task-specific motion references and imitation-based training. Collecting or generating these references is costly, and generalizing to diverse start and goal configurat'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31345v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：把视觉-语言模型变成会操作机器人的策略；本条问如何用开源 VLM 训练 robot-use agent。",
    "delta": "提出 AuroRUA 与 Reflective Fine-Tuning，针对“专有 VLM 在机器人操作上已表现很强、开源 robot-use agent 的训练配方仍是开放问题”这一空白；摘要未给出训练细节（截断）。",
    "cause": "闭源 VLM 强而开源 robot-use agent 的训练方法尚未定型，能力难以复现到开源模型。",
    "transferable": "若配方成立，可把开源 VLM 后训练为操作 agent，降低对闭源模型的依赖；需读全文核实数据与指标。",
    "evidence": "标题 `AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning`；摘要：'While proprietary vision-language models (VLMs) have demonstrated remarkable performance in robot manipulation, the recipe for training a corresponding open-source robot-use agent remains an open question. To this end, w'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31228v1": {
    "anchor": [
      "real-robot-eval"
    ],
    "same": "与 real-robot-eval 同题：在真实机器人上执行任务来测能力；本条测的是“模型是否会拒绝有害指令”。",
    "delta": "让六个前沿多模态语言模型通过真实机器人执行 19 个不安全任务，检验拒答能力是否随具身形态可靠泛化；摘要未给结果数字（截断）。",
    "cause": "语言层面的安全对齐可能不会迁移到控制真实机器人的场景。",
    "transferable": "把真实机器人安全拒答纳入评测口径的提醒；与 benchmark-protocol 相关但本条方法未展开。",
    "evidence": "标题 `Refusal Does Not Reliably Generalize When Models Are Embodied`；摘要：'We study whether frontier multimodal language models (LMs) reliably refuse instructions that could harm humans when controlling real robots. We ask six frontier models to execute 19 unsafe tasks by: (a) issuing end-effec'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31145v1": {
    "anchor": [
      "diffusion-policy",
      "action-chunk"
    ],
    "same": "与 diffusion-policy / action-chunk 同题：生成式策略一次生成一段动作；本条关注训练时的腐蚀/加噪分布。",
    "delta": "指出标准高斯腐蚀不显式建模动作时域（action horizon）内跨步的依赖，提出 Geometry-First Corruption（GFC）；摘要未给出几何定义与基准结果（截断）。",
    "cause": "动作块内各步相互依赖，独立高斯噪声的腐蚀方式忽略了这种结构。",
    "transferable": "若有效，可改进扩散/流匹配策略的动作块训练；具体几何形式需读全文。",
    "evidence": "标题 `GFC: Geometry-First Corruption for Generative Imitation Learning`；摘要：'Generative policies model expressive action distributions for robotic manipulation, but standard Gaussian corruption does not explicitly account for dependencies across the action horizon. To address this issue, we propo'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31136v1": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用联合嵌入预测（JEPA）学习潜空间表征与动态，供规划/最优控制使用，而不重建观测。",
    "delta": "从谱几何与“可控仿射动态”角度讨论如何设计面向控制的 JEPA；摘要只给出适用性存疑的问题设定（截断）。",
    "cause": "JEPA 表征紧凑、无需重建，但是否适合连续控制/最优控制尚需分析其谱几何与动力学结构。",
    "transferable": "为以世界模型做规划提供表征层面的设计线索；摘要未给实验结论或具体架构。",
    "evidence": "标题 `Designing JEPAs for Control: Spectral Geometry and Controllable Affine Dynamics`；摘要：'Joint-embedding predictive world models learn visual representations and latent dynamics without reconstructing observations, offering a compact space for planning and optimal control. However, their suitability for cont'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31068v1": {
    "anchor": [
      "memory"
    ],
    "same": "与 memory 同题：让 agent 保留并复用过去的经验，从一次性的 episodic 执行走向 continual。",
    "delta": "面向长时程移动操作，把通用 robot-use agent 从 episodic 推向 continual：摘要指出常规 RUA 受限于……（截断），未给出记忆或学习载体。",
    "cause": "长时程移动操作只有单次执行不足以复用经验，需要跨任务的持续机制。",
    "transferable": "与持久记忆/持续改进的讨论同构；具体是外部记忆、技能库还是权重更新，摘要未能确认。",
    "evidence": "标题 `From Episodic to Continual Robot-Use Agents for Long-Horizon Mobile Manipulation`；摘要：'General-purpose robot-use agents (RUAs) offer a flexible way to perform mobile manipulation by composing perception and control skills through tool interfaces without task-specific pipelines. However, conventional RUAs r'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.31059v1": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model / simulation-data 同题：把具身视频转成可仿真、可执行的世界，作为仿真数据来源。",
    "delta": "ExecWorld 让多模态 LLM agent 从具身操作视频经代码合成构建 sim-ready 世界；指出既有 agent 主要靠视觉检查与无依据的自我评估，引入 task-execution feedback 做校验（摘要截断）。",
    "cause": "视觉上像不够，生成的世界必须能跑任务；仅靠视觉检查与自评不可靠。",
    "transferable": "为“视频→仿真资产→策略训练”的管线补充执行反馈校验；摘要未给任务、指标与成功率。",
    "evidence": "标题 `ExecWorld: Sim-Ready World Modeling from Embodied Videos via Task-Execution Feedback`；摘要：'Multimodal LLM agents offer a promising paradigm for building simulation-ready worlds from embodied manipulation videos via code synthesis. However, existing agents rely primarily on visual checks, ungrounded self-assess'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.30970v1": {
    "anchor": [
      "semantic-navigation"
    ],
    "same": "与 semantic-navigation 同题：按自然语言指令在室内环境导航；本条把载体换成无人机并要求机载 3D 理解。",
    "delta": "SARA-3D 是单个语言模型，让室内无人机听懂自然语言请求：理解房间三维结构、规划飞行，并在指令含糊时主动提问；其 3D 编码器细节摘要截断。",
    "cause": "语言指令需与三维空间推理及安全飞行规划结合，含糊请求应由系统反问。",
    "transferable": "相关缺口可对应既有候选 spatial-reasoning、aerial-navigation；本条未给任务集与成功率。",
    "evidence": "标题 `Onboard 3D Spatial Reasoning for Safe and Interactive Language-Guided UAV Planning`；摘要：'We present SARA-3D, a single language model that lets an indoor drone follow natural-language requests: it understands the room in 3D, plans its own flight, and asks when a request is ambiguous. Its 3D encoder captures t'（截断于 220 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.13841": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：把环境动态学进模型权重，用模型内 rollout 代替真实环境交互。",
    "delta": "神经世界模型通过离散化预测状态克隆 Atari 游戏，支持精确长时程 rollout，并让在模型内训练的策略迁移回原游戏（摘要截断）。",
    "cause": "若世界模型足够精确，可在模型内低成本训练策略。",
    "transferable": "对模型内训练/策略迁移到真实环境有直接类比；这里是游戏而非机器人。",
    "evidence": "标题 `Cloning Atari Worlds: Learning Games in the Weights`；摘要：'A neural world model can clone Atari games by discretizing predicted states, enabling exact long-horizon rollouts and transfer of policies trained inside it to the original games.'（摘要 179 字符，已完整显示）；content 为空。"
  },
  "https://huggingface.co/papers/2612.19990": {
    "anchor": [
      "video-pretraining"
    ],
    "same": "与 video-pretraining 同题：评估视频生成模型是否学到可泛化的视觉推理，而非只拟合任务模式。",
    "delta": "发现仅做后训练不能让视频生成模型学会可泛化的视觉推理：它们在熟悉任务模式上提升，但在未见或组合规则任务上失败（标题与摘要）。",
    "cause": "视频生成能力不等于可迁移的推理能力。",
    "transferable": "提醒把视频预训练当作机器人动态/推理先验时需额外验证泛化；这里对象是视频生成模型。",
    "evidence": "标题 `Can Video Generation Models Really Learn to Reason?`；摘要：'Post-training alone does not make video generation models learn generalizable visual reasoning; they improve only on familiar task patterns and fail on unseen or combined-rule task'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.31059": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model / simulation-data 同题，且与 arXiv 版 2612.31059v1 为同文（本条为 Hugging Face 镜像）：从具身视频合成可仿真世界。",
    "delta": "同 arXiv 版：多模态 LLM agent 经代码合成从具身操作视频构建 sim-ready 世界，并用 task-execution feedback 替代仅视觉检查与无依据自评（摘要截断）。",
    "cause": "同 arXiv 版。",
    "transferable": "同 arXiv 版；为视频→仿真资产管线补执行反馈校验。",
    "evidence": "标题 `ExecWorld: Sim-Ready World Modeling from Embodied Videos via Task-Execution Feedback`；摘要：'Multimodal LLM agents offer a promising paradigm for building simulation-ready worlds from embodied manipulation videos via code synthesis. However, existing agents rely primarily'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.28879": {
    "anchor": [
      "vla",
      "wam"
    ],
    "same": "与 vla / wam 同题：用视觉-语言-动作或世界-动作模型驱动操作；本条主张“超越动作策略”的 robot-use agent。",
    "delta": "Native-RUA 指出机器人操作不仅需要精确运动，还需要在场景变化或动作失败时改计划；摘要开篇对比 VLA 与 WAM 的局限（截断）。",
    "cause": "固定动作策略缺少失败识别与计划修正。",
    "transferable": "面向需要 replan 的长时程操作；摘要未给训练数据、评测任务或结果。",
    "evidence": "标题 `Native-RUA: Learning to Use Robots Beyond Action Policies`；摘要：'Robot manipulation requires precise motion and the ability to revise a plan when the scene changes or a motion fails. Vision-language-action (VLA) and world-action models (WAMs) le'（截断于 180 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35513v1": {
    "anchor": [
      "simulation-data"
    ],
    "same": "与 simulation-data 同题：用高保真驾驶仿真替代真实数据采集，服务于感知、规划与策略学习；属自动驾驶而非机器人操作。",
    "delta": "提出 Driving-LRM（面向驾驶场景的 4D 大重建模型）；摘要强调仿真正在成为真实数据采集的可扩展替代（细节截断）。",
    "cause": "自动驾驶真实数据采集成本高，仿真需同时具备照片级真实感与 4D 时序一致性。",
    "transferable": "属自动驾驶仿真资产构建；其中“重建→可仿真场景”的思路对机器人仿真环境生成有参考。",
    "evidence": "标题 `Driving-LRM: 4D Large Reconstruction Model for Driving Scenes`；摘要：'High-fidelity driving simulation is essential for advancing autonomous driving systems in perception, planning, and policy learning. As simulation becomes a scalable alternative to real-world data collection, photorealis'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35449v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：把视觉-语言模型能力从数字域延伸到物理执行，面向智能体灵巧操作扩展具身基础模型。",
    "delta": "提出 DexWLA；摘要指出直接依赖 VLM 做物理执行会带来很高的计算开销（架构与实验截断，细节未见）。",
    "cause": "VLM 直接驱动物理执行时算力/延迟开销高，难以支撑灵巧操作。",
    "transferable": "对“VLM 直接出动作”路线的开销问题给出专门的基础模型方向；需读全文看其是解耦动作模块还是分层。",
    "evidence": "标题 `DexWLA: Scaling Embodied Foundation Models for Agentic Dexterous Manipulation`；摘要：'Agentic robotics extends the capabilities of vision-language models (VLMs) from the digital realm to the physical world. However, directly relying on VLMs for physical execution often incurs high computational overhead a'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35354v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：以文本为条件生成人形 loco-manipulation 的全身协调动作，把语言语义落到可执行运动。",
    "delta": "提出 CoLM 做可控制的文本驱动生成；摘要强调运动需语义对齐、接触一致、空间可控且物理可执行，并指出现有遥操作采集数据昂贵（截断）。",
    "cause": "遥操作采集全身 loco-manipulation 数据成本高，难以覆盖语义多样、接触一致的动作。",
    "transferable": "对语言条件的人形全身动作生成/数据扩增有参考；若落地人形仍需接触与可执行性校验。",
    "evidence": "标题 `CoLM: Controllable Generation for Text-Driven Humanoid Loco-Manipulation`；摘要：'Humanoid loco-manipulation requires coordinated whole-body motion that is semantically aligned, contact-consistent, spatially controllable, and physically executable. However, collecting such motion data through teleoper'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35352v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同层：让机器人从指令推断任务并执行；本条把指令通道换成视觉演示（what + how）。",
    "delta": "正式定义 visual instruction following（VIF）：从演示推断任务，并研究机器人是否真的按演示执行；摘要强调演示承载难以言说的空间与程序细节（截断）。",
    "cause": "语言难以表达空间/程序细节，演示能示范做什么和怎么做，但策略是否跟随演示尚缺形式化评估。",
    "transferable": "为“看演示办事”的机器人策略提供问题定义与评测方向；方法细节需读全文。",
    "evidence": "标题 `RoboVIF: Do Robots Follow What They Are Shown?`；摘要：'A demonstration can communicate both what to do and how to do it, including spatial and procedural details that are cumbersome to express in words. We formally study visual instruction following (VIF): inferring the task'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35292v1": {
    "anchor": [
      "flow-matching",
      "realtime-inference"
    ],
    "same": "与 flow-matching 同方法、与 realtime-inference 同诉求：用条件流匹配替代多步扩散，在相机帧率下估计布料完整 3D 状态。",
    "delta": "FlowCloth 从单张深度视图估计布料全 3D（含自遮挡层）；摘要指出扩散估计器能表达歧义但迭代慢，故改用 conditional flow matching（截断）。",
    "cause": "闭环布料操作需要实时拿到完整 3D 状态，扩散的多步迭代拖慢反馈回路。",
    "transferable": "把少步流匹配用于高频状态估计（替代扩散）对机器人实时感知回路有借鉴。",
    "evidence": "标题 `FlowCloth: Real-Time Cloth State Estimation for Robotic Manipulation via Conditional Flow Matching`；摘要：'Closed-loop cloth manipulation needs the full 3D state of the cloth, including its self-occluded layers, from a single depth view at camera rate. Diffusion-based estimators can represent this ambiguity, but their iterati'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35284v1": {
    "anchor": [
      "teleoperation",
      "memory"
    ],
    "same": "与 teleoperation 同题：以单次遥操作演示为起点学习操作技能；与 memory 同题：策略靠持久记忆积累并复用经验。",
    "delta": "研究 agentic manipulation policies（AMP）的自主 agentic 学习：前沿模型留在控制回路中通过代码与工具指挥机器人，并借助 persistent memory 可在多次尝试后学会技能（细节截断）。",
    "cause": "单条遥操作演示信息有限，需要跨次尝试积累经验；前沿模型在环可用代码/工具做自主迭代。",
    "transferable": "对“少演示 + 自主试错 + 持久记忆”的技能获取路线有参考；需读全文看失败恢复与安全边界。",
    "evidence": "标题 `Autonomous Agentic Learning of Manipulation Skills from a Single Teleoperation Demonstration`；摘要：'Agentic manipulation policies (AMP), in which a frontier model stays in the control loop and commands the robot through code and tools, have recently achieved strong results, and with a persistent memory they can learn f'（截断于 220 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.35259v1": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：质疑固定测试实例的成功率评测——编码智能体写机器人程序正快速使基准饱和、失去排序与诊断能力。",
    "delta": "提出 RoboNemesis 做 agentic 机器人程序的主动测试（active testing），在基准饱和后继续区分能力（细节截断）。",
    "cause": "固定实例基准饱和后既不能排序也不能度量程序质量，需要自适应地产生测试。",
    "transferable": "给具身评测设计提供“主动测试/自适应出题”的思路，而非再刷固定集成功率。",
    "evidence": "标题 `RoboNemesis: Active Testing of Agentic Robotics`；摘要：'Robotic benchmarks evaluate policies by their success rate on fixed test instances, yet coding agents writing robot programs are rapidly saturating these benchmarks. Once saturated, a benchmark can neither rank programs'（截断于 220 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.32299": {
    "anchor": [
      "distillation-quantization",
      "realtime-inference"
    ],
    "same": "与 distillation-quantization 同题：图像扩散模型从 50–100 步蒸馏到 4–8 步；与 realtime-inference 同题：多模型目录下的低延迟服务。",
    "delta": "提出 Rosace，服务大量少步扩散模型的 model-as-a-service 平台；摘要只交代背景（蒸馏步数压缩）与问题，系统细节截断。",
    "cause": "生成/编辑模型目录越来越大，模型多为少步蒸馏版，仍要低延迟服务多租户。",
    "transferable": "属图像生成服务系统，非机器人；少步蒸馏模型的批量服务调度对端侧生成/VLA 推理基础设施有间接参考。",
    "evidence": "标题 `Rosace: Serving Many Few-Step Diffusion Models for Image Generation and Editing`；摘要：'Model-as-a-service platforms serve a growing catalog of image generation and editing models, many of which are now distilled from 50-100 denoising steps down to 4-8. Serving such c'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.31846": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：从当前切片预测未来观测（下一张串行病理切片），且只学习变化量。",
    "delta": "HistoDelta 用“只学变化”的世界模型预测尚未切/染的下一张切片；摘要强调每张切片成本高且结果在切染前未知（细节截断）。",
    "cause": "串行切片/额外染色昂贵且结果在切染前未知，希望提前预测以指导取材。",
    "transferable": "属医学影像预测，非机器人；增量式世界模型思路对低变化场景预测有借鉴。",
    "evidence": "标题 `HistoDelta: Forecasting Serial Histology by Learning Only What Changes`；摘要：'Pathologists cut serial sections for extra stains and deeper levels, yet each costly section stays unknown until it is cut and stained. A world model that forecasts, from the curre'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.18871": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：为防御型 agent 在真实事件中的处置能力定义评测（行动速度 vs 维持生产的张力）。",
    "delta": "提出 ITDRBench（live incident 场景），核心是变更在某刻可能紧急、之后就不再值得；如何平衡遏制攻击与不停机是考点（细节截断）。",
    "cause": "防御 agent 的“紧急行动”与“保持生产运行”相互冲突，静态/离线任务难刻画时序权衡。",
    "transferable": "属安全运营 agent 评测，非机器人；对可逆/不可逆行动的时序决策评测有借鉴。",
    "evidence": "标题 `ITDRBench: An Agent in a China Shop`；摘要：'In a live incident, a defensive agent must manage the tension between acting quickly to contain the attacker and keeping production workloads running. A change can be urgent before'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.30011": {
    "anchor": [
      "3dgs"
    ],
    "same": "与 3dgs 同题：用高斯基元表示场景并渲染新视角；本条面向动态（4D）场景，追求快且紧凑。",
    "delta": "指出每个基元都带完整角度-时间基函数代价高、且各高斯贡献不均等；Flash4DGS 据此压缩/加速 4D 建模（细节截断）。",
    "cause": "动态场景的时间+视角建模维度高，显式高斯全基函数成本大。",
    "transferable": "属动态场景渲染，非策略；可作为机器人动态环境重建/仿真的表示候选。",
    "evidence": "标题 `Flash4DGS: Fast and Compact 4D Gaussian Splatting for Dynamic Scene Rendering`；摘要：'Capturing view- and time-dependent appearance with explicit Gaussian models can be costly when every primitive receives a full angular-temporal basis. Gaussians contribute unequall'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.33656": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：指出代码检索基准因“隐藏正例”低估模型质量，并统一评测协议。",
    "delta": "用 LLM 判定的统一评估协议 + 193M 对语义筛选数据集，使代码检索嵌入模型超过更大基线。",
    "cause": "基准数据集漏标/未召回正例，导致对模型排序失真。",
    "transferable": "属代码检索评测，非机器人；对“标注不完备如何影响基准结论”有方法警示。",
    "evidence": "标题 `Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality`；摘要：'A unified LLM-judged evaluation protocol and a 193M-pair semantically curated dataset enable code retrieval embedding models to outperform larger baselines.'（摘要完整，156 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.35160": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：为 AI 生成文本检测建立基准，比较不同学术写作任务与 humanizer 改写对可检测性的影响。",
    "delta": "SciDet-Bench 显示检测器召回低（low detector recall）并提供互补评估；摘要称不同写作任务/改写会影响可检测性（细节截断）。",
    "cause": "AI 生成文本在学术写作中经 humanizer 改写后更难检出，需统一基准暴露检测器短板。",
    "transferable": "属文本检测/学术诚信，非具身。",
    "evidence": "标题 `SciDet-Bench: Benchmarking AI-Generated Text Detection in Academic Writing`；摘要：'A benchmark evaluates how different academic writing tasks and humanizer rewrites affect the detectability of AI-generated text, revealing low detector recall and complementary eva'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.32383": {
    "anchor": [
      "realtime-inference"
    ],
    "same": "与 realtime-inference 同题：全双工语音智能体要求实时响应，同时异步执行工具。",
    "delta": "LiveAct 把 floor control 与异步工具执行解耦，在实时、工具使用与口语对话上取得强结果（细节截断）。",
    "cause": "工具调用延迟不可预测，与全双工对话的抢话/轮次控制需要解耦。",
    "transferable": "属语音对话 agent，非机器人；异步工具执行与轮次控制的解耦对机器人对话/任务执行有借鉴。",
    "evidence": "标题 `LiveAct: A Lightweight Agentic Full-Duplex Speech-to-Speech Framework`；摘要：'LiveAct is a lightweight agentic full-duplex speech framework that separates floor control from asynchronous tool execution and achieves strong real-time, tool-use, and spoken dial'（截断于 180 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.35038": {
    "anchor": [
      "benchmark-protocol"
    ],
    "same": "与 benchmark-protocol 同题：度量具身 AI 在自主科学实验中的进展，并把“计算型 AI 科学家”与“自驱动实验室”两条脱节路线放到同一评价框架。",
    "delta": "摘要指出现有两条线（面向文献/代码的 AI 科学家、自驱动实验室）相互脱节，本文要 measuring progress in embodied AI（细节截断）。",
    "cause": "AI 科学发现的两条路线各自推进，缺统一进展度量。",
    "transferable": "为具身科研自动化立评测框架；对“机器人 + 科学实验”的任务定义有参考。",
    "evidence": "标题 `Measuring progress in embodied AI for autonomous scientific experimentation`；摘要：'Artificial intelligence advances scientific discovery along two disconnected tracks: computational AI scientists reasoning over literature and code, and self-driving laboratories b'（截断于 180 字符）；content 为空。"
  },
  "https://engineering.drawthings.ai/p/llm-and-quantization": {
    "anchor": [
      "distillation-quantization"
    ],
    "same": "与 distillation-quantization 同题：用更少比特表示 LLM 权重换取端侧内存/推理效率，并权衡分布内/外能力保持。",
    "delta": "Draw Things/Local Code 团队分享：从矢量量化到 flexible trellis coding、比特分配、层重建与模型蒸馏，用于 iPhone/iPad/Mac 本地 LLM（正文截断）。",
    "cause": "在端侧内存/算力限制下跑本地 LLM 与编码 agent，需要压缩模型体积同时保住能力。",
    "transferable": "属端侧 LLM 量化工程，非机器人；VLA 上机的权重压缩与校准可参考其“分布外能力保持”口径。",
    "evidence": "标题 `LLM & Quantization`；content：'From vector quantization to flexible trellis coding, bit allocation, layer reconstruction, and model distillation, we share the research and engineering behind Local Code’s quantized models.' 与 'Since early April this year, we’ve shifted our focus toward running large language models locally.'（content 截断于 1200 字符）；summary 为空。"
  },
  "http://arxiv.org/abs/2612.47170v1": {
    "anchor": [
      "real-robot-eval",
      "benchmark-protocol"
    ],
    "same": "与 real-robot-eval / benchmark-protocol 同题：自动评估器最终要用真机成功率验证，涉及评测口径与排序效度。",
    "delta": "指出现有验证只覆盖 3–8 个策略上的秩相关，回答不了“评估器挑出的第一名是否真是最好”，并提出 selection regret 这一选择损失视角（摘要截断）。",
    "cause": "部署时只在候选里选一个策略，排序相关高不代表选中的就是最优，评估误差会直接变成选择损失。",
    "transferable": "评测报告除相关性外，还应报告与“最终只选一个”决策相关的指标，避免被高相关误导。",
    "evidence": "标题 `Selection Regret: Validating Automatic Evaluators for Robot Policies`；摘要：'Automatic evaluators choose which robot policy to deploy, yet they are validated by rank correlation with real-robot success over three to eight policies. A rank correlation does not say whether the evaluator's top pick'（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.47164v1": {
    "anchor": [
      "vla",
      "memory",
      "simulation-data"
    ],
    "same": "与 vla / memory / simulation-data 同题：用 VLM 的原生文本接口控制机器人，任务需要记忆与推理，数据来自仿真演示。",
    "delta": "在 RoboMME 上报告零样本差距：GPT-6 Astra 成功率达 92.1%，而对比项只有 2.6–18.5（摘要截断，单位与对比对象未完整给出）；标题强调从仿真演示学习记忆与推理。",
    "cause": "原生可用的前沿 VLM 在需要记忆/推理的机器人任务上落差明显，零样本不足。",
    "transferable": "记忆与推理应作为单独评测维度；仿真演示是补齐 VLM 短板的可行数据来源。",
    "evidence": "标题 `WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations`；摘要：'On RoboMME, zero-shot success reaches 92.1% for GPT-6 Astra but only 2.6-18.5'（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.47093v1": {
    "anchor": [
      "world-model",
      "simulation-data"
    ],
    "same": "与 world-model / simulation-data 同题：动作条件世界模型的训练数据与仿真补充。",
    "delta": "提出仿真与真实联合训练（co-training）来补真实交互与相机视角多样性的不足；摘要截断，配比与增益未给出。",
    "cause": "世界模型要泛化需覆盖多样交互与视角，而真机大规模采集困难。",
    "transferable": "世界模型训练可让仿真做数据增广源，但需验证 sim-to-real 的视觉/物理差。",
    "evidence": "标题 `MixWorld: Sim-and-Real Co-Training for Robotic World Models`；摘要：'Action-conditioned world models require training data spanning diverse interactions and camera viewpoints to generalize reliably, yet collecting such data at scale in the real world is challenging.'（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.46953v1": {
    "anchor": [
      "wam",
      "visual-corruption"
    ],
    "same": "与 wam / visual-corruption 同题：世界-动作模型，以及在视觉场景变化下的鲁棒性。",
    "delta": "指出在干净演示上微调的 WAM 遇到视觉场景偏移会明显退化，并重新审视条件输入与监督目标（标题即 Rethinking Conditioning and Supervision Targets）。",
    "cause": "干净演示容易让模型依赖与场景耦合的捷径，环境视觉一变就失效。",
    "transferable": "WAM 微调应显式考虑视觉扰动，而非只用干净演示。",
    "evidence": "标题 `ReCAST-WAM: Rethinking Conditioning and Supervision Targets for Robust World-Action Modeling`；摘要：'World-action models (WAMs) couple future world prediction with action generation to ground physical control, yet policies fine-tuned on clean demonstrations degrade sharply under visual scene shifts.'（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.46910v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：用前沿 VLM 选视觉目标并生成末端位姿，再组织物理交互做操作。",
    "delta": "RoboX 试图以“脚手架”方式组织端到端训练，把 VLM 的观测→目标/位姿能力接到操作上（摘要截断，细节未见）。",
    "cause": "VLM 已能选目标与给位姿，但从单步能力到完整操作还缺组织物理交互的框架。",
    "transferable": "强调 VLM 的定位/位姿输出需由外层训练与交互组织承接。",
    "evidence": "标题 `RoboX: Scaffolding End-to-End Training for Robot Manipulation Agents`；摘要：'A key question is how to organize physical interaction so this capability '（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.46896v1": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：研究视觉指令（在相机画面中标注目标）如何补足语言指令的歧义。",
    "delta": "不止问“要不要给视觉指令”，还问“何时、如何给”，以提高可控性（摘要截断）。",
    "cause": "VLA 需要精确任务指令，语言描述有歧义；直接在画面标记目标可减少歧义。",
    "transferable": "多模态指令的“何时注入、以什么形式注入”可作为独立设计维度。",
    "evidence": "标题 `When and How to Apply Visual Instructions for Vision-Language-Action Models`；摘要：'Visual instructions can reduce the ambiguity of language inputs and improve steerability by marking targets directly in ca'（截断于 200 字符）；content 为空。"
  },
  "http://arxiv.org/abs/2612.46840v1": {
    "anchor": [
      "wam",
      "realtime-inference"
    ],
    "same": "与 wam / realtime-inference 同题：世界-动作模型的推理效率，强调即时解码。",
    "delta": "指出现有 WAM 每次重规划都从噪声重新生成整段动作，而其中很多已在上一轮预测过；InstantWAM 用非对称一步解码复用时序结构（标题）。",
    "cause": "重复从噪声重规划浪费算力，也忽略动作计划的时间结构。",
    "transferable": "重规划应复用上一轮已预测的部分；动作生成可做增量式解码。",
    "evidence": "标题 `InstantWAM: Instant World Action Model via Asymmetric One-Step Decoding`；摘要：'World Action Models (WAMs) regenerate every action plan from noise, even though much of the next plan was already predicted at the previous replan.'（截断于 200 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.45578": {
    "anchor": [
      "semantic-navigation",
      "benchmark-protocol"
    ],
    "same": "与 semantic-navigation / benchmark-protocol 同题：VLM 智能体按人类可读地图导航到真实建筑，并给出基准。",
    "delta": "名称即指示“地图到现实”的落差（Map-to-World Gaps）：评估带工具访问的 VLM 代理，并揭示简化或过期地图导致的失败（摘要截断）。",
    "cause": "人类可读地图与真实世界存在表示差异与时效差异，照地图导航会失败。",
    "transferable": "导航评测应把地图质量（简化/过期）作为变量显式控制。",
    "evidence": "标题 `MapNavBench: Diagnosing Navigation with Vision-Language Models under Map-to-World Gaps`；摘要：'MapNavBench measures how well vision-language agents with tool access navigate from human-oriented maps to real-world buildings, revealing failures with simplified or outdated maps'（截断于 200 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.42257": {
    "anchor": [
      "memory",
      "object-centric"
    ],
    "same": "与 memory / object-centric 同题：从视频流做长期物体建图，给每个物体持久表示。",
    "delta": "指出现有前馈 3D 重建能估计相机运动与场景几何，但缺单个物体的持久表示；SLALOM 补上物体级长期映射（摘要截断）。",
    "cause": "场景级重建不足以支持按物体查询/记忆，需要物体槽位跨时间保持。",
    "transferable": "机器人长期记忆最好按物体而非按帧组织；本条无机器人实验。",
    "evidence": "标题 `SLALOM: Streaming Localization And Long-term Object Mapping from Video`；摘要：'Feed-forward 3D reconstruction models estimate camera motion and scene geometry from RGB video, but typically lack persistent representations of individual objects.'（截断于 200 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.43639": {
    "anchor": [
      "vla"
    ],
    "same": "与 vla 同题：用机器人中心点图（pointmap）与 3D 空间视觉问答预训练 VLA。",
    "delta": "把 3D 空间理解做成预训练信号（机器人中心 pointmaps + 3D 空间 VQA），而非只喂 RGB（摘要截断）。",
    "cause": "VLA 的 3D 空间理解与精细操作能力不足，需要显式 3D 预训练。",
    "transferable": "VLA 预训练可从 2D 语料转向 3D 几何；代价是要有点图这类空间监督。",
    "evidence": "标题 `PointmapVLA: Scaling Robot Learning with Robot-Centric Pointmaps`；摘要：'PointmapVLA pretrains vision-language-action models with robot-centric pointmaps and 3D spatial visual question answering to improve 3D spatial understanding and precise robot mani'（截断于 200 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.47064": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：把交互式三维世界/程序当作世界模型来研究。",
    "delta": "编码代理能直接写单文件 Three.js/WebGL 世界，本条从这类代码世界模型中“发现高效公式”（标题）；摘要截断，公式形式与任务未给出。",
    "cause": "代码世界模型已易得，希望从中提取可复用的紧凑规律/公式。",
    "transferable": "若代码世界模型能替代部分真机经验，是有价值的仿真来源；但本条是否面向机器人未见。",
    "evidence": "标题 `Discovering Efficient Formulas from Code World Models`；摘要：'Frontier coding agents increasingly build interactive three-dimensional worlds, games, and procedural videos as standalone single-file HTML programs in Three.js, WebGL2, and OpenGL'（截断于 200 字符）；content 为空。"
  },
  "https://huggingface.co/papers/2612.47147": {
    "anchor": [
      "world-model"
    ],
    "same": "与 world-model 同题：用视频生成建模物理世界演化，追求物理一致性。",
    "delta": "指出现有视频生成视觉逼真但物理一致性不足，混合方法把 3D 仿真与扩散解耦；PixelWorld 用像素编程（标题）弥合（摘要截断）。",
    "cause": "要让生成视频遵守物理，需把仿真结构与生成模型结合。",
    "transferable": "世界模型若用于机器人规划，物理一致性比视觉逼真更关键；本条无机器人实验。",
    "evidence": "标题 `PixelWorld: Physically Consistent Video Generation with Pixel Programming`；摘要：'Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diff'（截断于 200 字符）；content 为空。"
  }
};
