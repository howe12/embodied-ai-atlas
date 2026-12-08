window.EA_NOTES = [
  {
    "id": "paper:vla-pi0",
    "type": "paper",
    "source": {
      "title": "π0: A Vision-Language-Action Flow Model for General Robot Control",
      "url": "https://arxiv.org/abs/2410.24164",
      "venue": "Physical Intelligence, 2024.10",
      "code": "https://github.com/Physical-Intelligence/openpi"
    },
    "problem": "通用机器人控制要同时满足开放语义理解与 50Hz 级连续灵巧执行；RT-2/OpenVLA 的离散动作 token + 自回归解码在频率、精度和动作分块上都有结构性上限。",
    "priorAssumptions": [
      "动作可以像文本一样离散成 token，并复用 VLM 的自回归接口。",
      "逐 token 串行解码足以支撑控制频率。",
      "单步动作预测不需要显式建模一整段轨迹。"
    ],
    "method": {
      "summary": "PaliGemma VLM 主干（约 3B）+ 从零初始化的 action expert（约 300M），在同一个 Transformer 中用两套权重处理图文 token 与机器人状态/带噪动作 token；用条件流匹配直接生成连续动作块。",
      "modules": [
        "VLM 主干：SigLIP-So400m 视觉编码器 + Gemma 2B 语言模型；图文 token 走 VLM 权重。",
        "Action expert：约 300M，窄宽度（width=1024, mlp_dim=4096），处理本体状态 q_t 与带噪动作 token。",
        "块状因果注意力：图文块 → 状态块 → 动作块；块内双向，块间只能看过去。",
        "动作分块：一次输出 50 步动作（action chunk），推理约 10 步去噪积分，支撑最高约 50Hz。"
      ],
      "trainingObjective": "条件流匹配：A_t^τ = τA_t + (1−τ)ε，网络回归速度场 ε − A_t，损失为 MSE。",
      "actionRepresentation": "连续动作块；流匹配生成，而非离散 token 自回归。",
      "worldRepresentation": "不做显式未来观测预测；语义来自 VLM 预训练，动作由 action expert 生成。"
    },
    "claims": [
      {
        "claim": "π0 用 50 步动作块与约 10 步去噪支撑 50Hz 灵巧操作。",
        "metric": "动作块 50 步；去噪约 10 步；最高约 50Hz",
        "setting": "作者展示的灵巧操作任务（如叠衣服）",
        "baseline": "OpenVLA、Octo 等离散/扩散基线",
        "quote": "模型一次性输出 50 步的动作块，推理时只需约 10 步去噪积分，可支撑高达 50 Hz 的高频灵巧操作。",
        "source": "https://arxiv.org/abs/2410.24164",
        "confidence": "mid"
      },
      {
        "claim": "作者自报 π0 在评测中超过 OpenVLA(7B) 与 Octo(93M)，π0-small(470M) 也超过两者。",
        "metric": "作者自报任务成功率对比",
        "setting": "作者自建的真机灵巧操作评测",
        "baseline": "OpenVLA 7B、Octo 93M",
        "quote": "π0 在作者自报的评测中超越 OpenVLA(7B)与 Octo (93M)；即便缩小版 π0-small(470M) 也胜过这两个基线。",
        "source": "https://arxiv.org/abs/2410.24164",
        "confidence": "low"
      }
    ],
    "limitations": [
      "性能对比为作者自报，非独立第三方复现。",
      "论文发表时数据集与权重未完全开源。",
      "展示任务集中在叠衣等灵巧操作，不能外推到所有通用任务。"
    ],
    "relations": {
      "sameFamily": [
        "π0.5",
        "GR00T N1"
      ],
      "delta": "相对 RT-2/OpenVLA：把离散 token 自回归头换成连续流匹配 action expert，并一次生成动作块。",
      "cause": "离散化损失精度、串行解码限制频率、token 序列难以表达动作块；流匹配在连续空间一次生成整段轨迹。",
      "transferable": "VLM 主干 + 轻量高频动作专家 + 动作块，是后续分层/双系统 VLA 的共同骨架。"
    },
    "anchors": [
      "vla",
      "flow-matching",
      "action-chunk"
    ],
    "review": {
      "status": "pending",
      "reviewer": "Supervisor-Skills / pre-submission-reviewer (method reference)",
      "auditedAt": "",
      "issues": [
        "等待逐条 claim 核验",
        "作者自报数据需标注"
      ]
    },
    "order": 1
  },
  {
    "id": "paper:vla-pi05",
    "type": "paper",
    "source": {
      "title": "π0.5: a Vision-Language-Action Model with Open-World Generalization",
      "url": "https://arxiv.org/abs/2504.16054",
      "venue": "Physical Intelligence, 2025.04",
      "code": ""
    },
    "problem": "VLA 在受控环境可用，但开放世界家庭要求对新物体、新布局、新背景鲁棒，并能完成 10–15 分钟的多阶段长程任务。",
    "priorAssumptions": [
      "单一高层语义策略可以同时承担“想做什么”和“怎么做”。",
      "仅靠机器人演示数据足以覆盖开放世界语义。",
      "离散动作 token 足以支撑高频连续控制。"
    ],
    "method": {
      "summary": "在 π0 的双流结构上把高层与底层合进同一个 Transformer：高层用 FAST 离散 token 自回归生成自然语言子任务，底层用流匹配 action expert 输出 50 步连续动作块；用异构数据协同训练 + 两阶段配方（先离散统一，再加流匹配）。",
      "modules": [
        "高层：自回归离散 token，生成子任务语言 ℓ̂；先预测相关物体 bounding box，再输出子任务。",
        "底层：流匹配 action expert，以 ℓ̂ 为条件，输出 50 步（约 1 秒）连续关节动作块。",
        "两阶段训练：预训练 α=0，全部用 next-token（文本/FAST 动作/框）；后训练 α=10.0，加入流匹配损失。",
        "异构协同训练：多机器人移动操作、多环境静态机器人、π0 跨本体数据、网络 VQA/字幕/检测、口头分步指令、带框高层子任务。"
      ],
      "trainingObjective": "组合损失：文本/FAST 动作 token 交叉熵 + α × 流匹配速度场 MSE；预训练 α=0，后训练 α=10.0。",
      "actionRepresentation": "高层离散 FAST token；底层连续动作块（流匹配）。",
      "worldRepresentation": "不显式预测未来观测；通过高层子任务与异构语义数据获得开放世界泛化。"
    },
    "claims": [
      {
        "claim": "π0.5 在约 100 个训练环境、约 400 小时移动操作数据上训练，在 3 个全新真实住宅完成 10–15 分钟长程任务。",
        "metric": "训练环境约 100 个；数据约 400 小时；测试 3 个全新住宅；任务 10–15 分钟",
        "setting": "Physical Intelligence 自建真机家用评测",
        "baseline": "在测试住宅直接采数训练的基线上界",
        "quote": "在约 100 个训练环境（约 400 小时移动操作数据，采集地点从 3 处扩展到 104 处）训练后，π0.5 在 3 个全新真实住宅上的表现逼近了“直接在测试住宅里采数训练”的基线。",
        "source": "https://arxiv.org/abs/2504.16054",
        "confidence": "mid"
      },
      {
        "claim": "高层离散子任务 + 底层流匹配动作块，在同一个模型里实现分层两级推理。",
        "metric": "高层自回归；底层 50 步动作块；约 50Hz",
        "setting": "π0.5 方法描述",
        "baseline": "π0 的单层流匹配 VLA",
        "quote": "高层用自回归离散 token（FAST tokenizer）生成自然语言子任务；底层用流匹配 action expert，根据该子任务输出 50 步（约 1 秒）的连续关节动作块。",
        "source": "https://arxiv.org/abs/2504.16054",
        "confidence": "high"
      },
      {
        "claim": "两阶段训练先用离散 token 统一异构数据，再用流匹配补控制精度。",
        "metric": "预训练 α=0；后训练 α=10.0",
        "setting": "π0.5 训练配方",
        "baseline": "π0 的纯流匹配训练",
        "quote": "预训练阶段（离散统一，α = 0）……后训练 / 专门化阶段（加上流匹配，α = 10.0）。",
        "source": "https://arxiv.org/abs/2504.16054",
        "confidence": "high"
      }
    ],
    "limitations": [
      "真机评测与全部消融均为 Physical Intelligence 实验室自评；训练数据与权重未开源。",
      "“全新住宅”虽不在训练集，但布局/物体仍属常见家居分布，难度边界需读者判断。",
      "长程任务仍依赖高层子任务质量；底层没有显式轨迹规划/碰撞检测。"
    ],
    "relations": {
      "sameFamily": [
        "π0",
        "GR00T N1"
      ],
      "delta": "相对 π0：增加高层离散子任务与异构数据协同训练；相对纯分层：高层与底层共享同一 Transformer 参数。",
      "cause": "开放世界与长程任务需要语义规划；纯连续底层缺少可解释的中间子任务，纯离散高层又损失控制精度。",
      "transferable": "“离散高层 + 连续底层 + 两阶段训练”可迁移到家用、仓储等长程多阶段任务。"
    },
    "anchors": [
      "hierarchical-policy",
      "flow-matching",
      "vla"
    ],
    "review": {
      "status": "pending",
      "reviewer": "Supervisor-Skills / pre-submission-reviewer (method reference)",
      "auditedAt": "",
      "issues": [
        "作者自评；无可复现权重",
        "“逼近基线”需保留条件"
      ]
    },
    "order": 2
  },
  {
    "id": "paper:vla-groot-n1",
    "type": "paper",
    "source": {
      "title": "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
      "url": "https://arxiv.org/abs/2503.14734",
      "venue": "NVIDIA, 2025.03",
      "code": "https://github.com/NVIDIA/Isaac-GR00T"
    },
    "problem": "通用人形机器人同时面临本体自由度高、真机数据稀缺、语义推理慢与实时控制快的频率冲突。",
    "priorAssumptions": [
      "单一 VLA 可以用同一频率同时完成慢语义推理与快动作生成。",
      "真机遥操作数据足以支撑通用人形基础模型。",
      "不同本体的状态/动作空间可以直接共享。"
    ],
    "method": {
      "summary": "显式双系统：System 2 用 Eagle-2 VLM（约 10Hz）做视觉-语言推理；System 1 用 DiT + 流匹配（最高 120Hz）生成 16 步连续动作块；两系统通过 cross-attention 紧耦合、端到端联合训练。",
      "modules": [
        "System 2：Eagle-2（SmolLM2 + SigLIP-2），取 LLM 第 12 层中间表示，约 10Hz。",
        "System 1：DiT 动作头，AdaLN 注入去噪步；self-attention 处理动作/状态，cross-attention 读取 VLM token。",
        "动作分块 H=16；流匹配训练，推理 K=4 步欧拉积分。",
        "具身感知状态/动作编码器 + 相对末端执行器动作空间，支持跨本体。",
        "数据金字塔：人类视频 / 合成数据 / 真机遥操作。"
      ],
      "trainingObjective": "流匹配速度场回归：A_t^τ = τA_t + (1−τ)ε，V_θ 逼近 ε − A_t，损失为 MSE；时间步用偏置 Beta 分布采样。",
      "actionRepresentation": "连续 16 步动作块；相对末端执行器动作空间。",
      "worldRepresentation": "不显式预测未来观测；通过 VLM 语义表征与数据金字塔获得世界知识。"
    },
    "claims": [
      {
        "claim": "GR00T N1 用 System 2 约 10Hz + System 1 最高 120Hz 的显式双系统解耦语义与实时控制。",
        "metric": "VLM 约 10Hz；动作模块最高 120Hz；动作块 16 步",
        "setting": "NVIDIA L40 GPU，bf16",
        "baseline": "单系统 VLA / 纯离散 token VLA",
        "quote": "System 2 是预训练的视觉-语言模块（VLM，采用 Eagle-2），以约 10 Hz 慢速运行……System 1 是一个扩散 Transformer，一次推理输出 16 步连续电机动作块，以高达 120 Hz 的频率闭环执行。",
        "source": "https://arxiv.org/abs/2503.14734",
        "confidence": "high"
      },
      {
        "claim": "流匹配仅需 K=4 步欧拉积分，16 步动作块在 L40 上约 63.9ms。",
        "metric": "K=4；16 步块；63.9ms/块",
        "setting": "L40 GPU，bf16",
        "baseline": "多步扩散采样",
        "quote": "论文发现 K = 4 步即可在所有本体上良好工作；公开权重 GR00T-N1-2B 在 L40 GPU 上以 bf16 采样一个 16 步动作块约 63.9 ms。",
        "source": "https://arxiv.org/abs/2503.14734",
        "confidence": "mid"
      },
      {
        "claim": "GR00T-N1-2B 约 2.2B 参数（VLM 约 1.34B），预训练约 50,000 H100 GPU 小时，权重/数据/仿真基准开放。",
        "metric": "2.2B 参数；VLM 1.34B；50k H100 小时",
        "setting": "GR00T-N1-2B 公开检查点",
        "baseline": "闭源人形基础模型",
        "quote": "公开权重 GR00T-N1-2B 共约 2.2B 参数，其中 VLM 约 1.34B；预训练约耗 50,000 H100 GPU 小时。",
        "source": "https://arxiv.org/abs/2503.14734",
        "confidence": "high"
      }
    ],
    "limitations": [
      "绝大多数性能数字为 NVIDIA 作者自评，评测以仿真为主，真机集中在 GR-1。",
      "缺乏独立第三方在统一基准下的复现。",
      "“DiT”是 NVIDIA 命名，技术实质是流匹配；术语需区分。"
    ],
    "relations": {
      "sameFamily": [
        "π0",
        "π0.5"
      ],
      "delta": "相对 π0 的双权重 MoE：用显式双系统 + cross-attention 桥接，System 2/1 频率解耦；增加数据金字塔与跨本体编码。",
      "cause": "语义 VLM 天然慢、动作控制天然快；单系统同频率会互相牵制。",
      "transferable": "双系统频率解耦、相对末端执行器动作空间、具身感知编码器，可迁移到其他人形/多本体基础模型。"
    },
    "anchors": [
      "dual-system",
      "flow-matching",
      "cross-embodiment"
    ],
    "review": {
      "status": "pending",
      "reviewer": "Supervisor-Skills / pre-submission-reviewer (method reference)",
      "auditedAt": "",
      "issues": [
        "作者自评为主",
        "仿真/单一真机本体，外推需谨慎"
      ]
    },
    "order": 3
  }
];
