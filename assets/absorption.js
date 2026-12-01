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
  }
};
