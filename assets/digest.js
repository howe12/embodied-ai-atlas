/* 解读文章：框架设计 + 与先前框架的区别。定时任务会追加。 */
window.EA_DIGEST = [
  {
    id: 'flow-vs-diffusion', date: '2026-11-28', tag: '动作表示',
    title: '流匹配为什么替代扩散成为 VLA 主流动作头',
    sources: ['library/vla/pi0.html', 'library/vla/diffusion-policy.html'],
    tldr: '扩散靠多步去噪、表达多峰但推理慢；流匹配学连续向量场、少步直达，保住多峰又把频率推到 50Hz。',
    design: 'π0 用条件流匹配：以观测为条件学习从噪声到动作块的向量场，推理只需 ≤10 步积分；动作专家与 VLM 骨干解耦，高频控制不拖累语义推理。',
    diff: '相对 Diffusion Policy：步数从 10–100 降到 ≤10，推理成本降一个量级；相对 OpenVLA 离散 token：去掉量化误差与串行解码；相对 OpenVLA-OFT 回归头：保留多峰表达，不平均两种正确做法。'
  },
  {
    id: 'dual-system', date: '2026-11-28', tag: '模型组织',
    title: '双系统不是分层：按频率切 vs 按抽象切',
    sources: ['library/vla/helix.html', 'library/vla/go-1.html'],
    tldr: '双系统按频率切（慢思考 VLM + 快执行策略），分层按抽象切（任务→子任务→动作）；两者可叠加。',
    design: 'Helix 用 S2(7B,低频) 出语义/子目标，S1(80M,200Hz) 出连续动作；接口是窄带潜变量，降低两模型对齐成本。',
    diff: '相对单体 π0：把语言推理与控制解耦，各自跑在合适频率；相对 GO-1 分层：GO-1 切的是抽象层级（ViLLA 潜动作计划），不必然两个模型。判断标准：换“谁想谁做”=双系统，换“想多粗做多细”=分层。'
  }
];
