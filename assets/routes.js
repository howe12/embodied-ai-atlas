/* 研究路线：按“问题”组织，而不是按“论文”组织。
   每个问题下挂若干路线；路线再挂代表工作（论文/模型）。
   status: ready = 已展开成页；planned = 已列出、待写。 */
window.EA_ROUTES = {
  updatedAt: '2026-11-06',
  questions: [
    {
      id: 'action', num: '01', title: '动作怎么表示',
      q: '同一段连续动作，用什么形式让模型学？',
      domains: ['VLA', 'WAM'],
      branches: ['离散 token', '连续回归', '扩散', '流匹配', '潜动作'],
      status: 'ready', href: 'route-action.html',
      take: '精度、多峰、频率三者的取舍'
    },
    {
      id: 'architecture', num: '02', title: '模型怎么组织',
      q: '一个模型端到端，还是拆成慢思考 + 快执行？',
      domains: ['VLA', 'WAM'],
      branches: ['单体', '双系统', '分层', 'MoE', '记忆增强'],
      status: 'ready', href: 'route-architecture.html',
      take: '接口、延迟、可训练性'
    },
    {
      id: 'training', num: '03', title: '怎么训练',
      q: '只有示教够不够？RL、蒸馏、世界模型预训练各补什么？',
      domains: ['VLA', 'WAM'],
      branches: ['行为克隆', '协同训练', '仿真预训练', '在线 RL', '蒸馏', '世界模型预训练'],
      status: 'ready', href: 'route-training.html',
      take: '数据效率与稳定性'
    },
    {
      id: 'data', num: '04', title: '数据从哪来',
      q: '遥操作、仿真、人类视频、跨本体，怎么组合？',
      domains: ['数据', 'VLA', 'WAM'],
      branches: ['遥操作', '仿真合成', '人类视频', '跨本体', '数据引擎'],
      status: 'planned',
      take: '成本、动作真值、sim2real'
    },
    {
      id: 'realtime', num: '05', title: '怎么做到实时',
      q: '50Hz 控制 Loop 里，推理怎么不拖后腿？',
      domains: ['部署', 'VLA'],
      branches: ['动作块', '并行解码', '量化编译', '异步流水线', '少步蒸馏', '双系统'],
      status: 'ready', href: 'route-realtime.html',
      take: '延迟预算与吞吐'
    },
    {
      id: 'generalization', num: '06', title: '怎么泛化',
      q: '换语言、换物体、换本体、换任务，各靠什么？',
      domains: ['VLA', 'WAM'],
      branches: ['语言泛化', '视觉泛化', '本体泛化', '长程', '记忆'],
      status: 'planned',
      take: '数据分布与结构先验'
    },
    {
      id: 'evaluation', num: '07', title: '怎么评',
      q: '仿真分数、真机成功率、失败模式，怎么拼成一张图？',
      domains: ['评测'],
      branches: ['仿真基准', '真机榜', '失败模式', '口径对齐'],
      status: 'planned',
      take: '可比性与可信度'
    },
    {
      id: 'deployment', num: '08', title: '怎么落地',
      q: '端云怎么分、安全怎么保、数据飞轮怎么转？',
      domains: ['落地', '部署'],
      branches: ['端侧', '边缘', '云端', '安全兜底', '数据回流'],
      status: 'planned',
      take: '成本、时延、可靠性'
    }
  ]
};
