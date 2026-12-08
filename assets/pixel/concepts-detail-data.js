window.EA_CONCEPT_DETAILS = [
  {
    "id": "flow-matching",
    "name": "流匹配",
    "en": "Flow Matching",
    "layer": "动作与控制",
    "definition": "学习从噪声到动作的连续向量场，用少步 ODE 积分生成；保住多峰又把推理压到实时量级。",
    "problem": "扩散表达力够但太慢，回归快但丢多峰。",
    "boundary": [
      "属于连续生成式动作头，不是离散 token 分类。",
      "与扩散同属生成模型，但训练目标回归速度场，而非逐步噪声预测。",
      "少步积分是工程前提；步数不足会损失动作连贯性。"
    ],
    "contrasts": [
      {
        "id": "diffusion-policy",
        "why": "扩散多步去噪、表达强但慢；流匹配用连续向量场把步数压到约 10 步甚至 4 步。"
      },
      {
        "id": "discrete-token",
        "why": "离散 token 可复用 LLM 接口，但有量化误差与串行解码；流匹配直接在连续动作空间生成。"
      },
      {
        "id": "regression-head",
        "why": "回归单步最快，但单峰假设会把多解平均；流匹配保留多峰。"
      }
    ],
    "evidence": [
      {
        "note": "paper:vla-pi0",
        "claim": 0,
        "takeaway": "π0 用约 10 步去噪 + 50 步动作块支撑 50Hz，是流匹配进入高频灵巧操作的标志。"
      },
      {
        "note": "paper:vla-pi05",
        "claim": 1,
        "takeaway": "π0.5 把流匹配放在底层，高层用离散子任务；说明流匹配适合做“怎么做”的连续执行层。"
      },
      {
        "note": "paper:vla-groot-n1",
        "claim": 1,
        "takeaway": "GR00T N1 用 K=4 步欧拉积分、16 步动作块，在 L40 上约 63.9ms；少步积分是可部署性的关键。"
      }
    ],
    "openQuestions": [
      "步数压到 1–2 步时，动作质量与多峰表达如何权衡？",
      "流匹配在接触丰富/力控任务上，是否仍优于扩散或少步回归？",
      "动作块边界如何与实时观测对齐？块内不能根据新观测即时改，是结构性代价。",
      "跨本体时，动作归一化与流场尺度是否仍可共享？"
    ],
    "revisions": [
      {
        "version": "v0.1",
        "date": "2026-12-08",
        "change": "首个 Deep Note 概念页试点：挂接 π0 / π0.5 / GR00T N1 三条证据。"
      }
    ],
    "review": {
      "status": "warn",
      "reviewer": "internal pilot audit（Supervisor-Skills rubric）",
      "auditedAt": "2026-12-08",
      "issues": [
        "三条证据均来自作者自评/官方技术报告，缺独立复现。",
        "π0.5 的“开放世界泛化”边界仍需更多第三方评测。"
      ]
    }
  }
];
