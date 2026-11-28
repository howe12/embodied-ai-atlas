/* 第一性原理解读：每条回答四问——层级 / 根本问题 / 提出了什么 / 相对谁改了什么假设；附知识点。
   生成方式：scripts/observe-queue.mjs 出队列 → 模型按 schema 产出 → scripts/observe-merge.mjs 合并。 */
window.EA_OBS = [
  {
    id: 'oneocean', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'OneOcean：把海洋环境表示与任务阶梯拆开',
    url: 'http://arxiv.org/abs/2611.34925v1',
    layer: '数据与评测 · 仿真/基准',
    problem: '海洋机器人仿真在“视觉真实、高吞吐、真实海况”之间三选二，缺一个由真实数据校准的统一环境。',
    idea: '用统一的时空海洋环境产品（测深 + 数据驱动流/潮，可选污染场）作为世界表示，再在其上定义从导航、定点、航线、深度跟踪到管线巡检、多智能体协同的任务阶梯。',
    innovation: '相对既有平台把“环境”与“任务”绑死，它把环境表示做成可复用底座，任务只依赖底座接口；真实数据 grounding 替代手工调参。',
    knowledge: ['任务阶梯（task ladder）：同一环境上从易到难的任务序列', '测深/流/潮是海洋仿真的三个物理底座', 'sim-to-real 的难点常在世界表示而非渲染'],
    confidence: 'high'
  },
  {
    id: 'merloc', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'MERLoc：用位姿检索替代外观检索做动态环境定位',
    url: 'http://arxiv.org/abs/2611.34932v1',
    layer: '感知 · 定位',
    problem: '已建图空间里人和物会动，靠稀疏参考图做外观匹配的定位在场景变化与重复结构下很脆。',
    idea: '把一次 3DGS 扫描扩成“功能参考记忆”：按机器人形态与传感器在可导航空间采样参考视角、离线渲染并预编码；推理时用位姿检索选参考，参考编码器完全移出推理链路。',
    innovation: '相对“外观相似”检索，改成“位姿可达”检索；相对在线渲染，预编码把成本挪到离线。',
    knowledge: ['3D Gaussian Splatting 可做新视角合成', '参考记忆的密度决定定位鲁棒性', '位姿先验比外观先验更抗场景变化'],
    confidence: 'high'
  },
  {
    id: 'finedex', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'FineDex：让“手指级意图”既可表达又可执行',
    url: 'http://arxiv.org/abs/2611.34884v1',
    layer: '数据与表征 · 灵巧操作',
    problem: '灵巧操作的 HOI 生成很少能指定“怎么交互”：用哪只手、哪根手指、怎么接触；五指常被降成夹爪，或直接复制人的演示。',
    idea: '学习遵循细粒度指令的人-手-物协同运动（手选择、单指、关节物体接触），再把生成结果当作可执行先验交给操作 agent。',
    innovation: '相对“复制演示”，把交互方式变成条件变量；相对纯生成，强调 priors 必须可执行。',
    knowledge: ['HOI 生成与策略执行之间的鸿沟在接触表示', '灵巧手的动作空间远大于夹爪', 'actionable prior：生成结果要能被控制器消费'],
    confidence: 'high'
  },
  {
    id: 'dexlink', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'DexLink：模板重定向 + 残差 RL 合成灵巧技能',
    url: 'http://arxiv.org/abs/2611.34936v1',
    layer: '控制 · 技能合成',
    problem: '仿真合成灵巧策略要么依赖难扩展的人类演示，要么用通用奖励，对“手-物怎么接触”控制很弱。',
    idea: '从稀疏、可复用的手-物交互模板出发：把静态模板重定向到目标物体（保持空间关系），串成近似参考轨迹，再用残差 RL 精修。',
    innovation: '相对演示驱动，模板可复用、成本低；相对通用奖励，模板保留接触结构，残差只学修正量。',
    knowledge: ['retargeting：把动作迁移到不同物体/本体', 'residual RL：在参考轨迹上学残差', '稀疏模板 + 优化 = 可扩展的技能先验'],
    confidence: 'high'
  },
  {
    id: 'cairn', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'Cairn：冻结 VLA，用物体 3D 轨迹先验在测试时引导',
    url: 'http://arxiv.org/abs/2611.34914v1',
    layer: '控制 · 测试时引导',
    problem: 'VLA 把“物体去哪”绑在训练布局上；物体挪位或出现障碍就送错地方，微调新布局又要采数据且会遗忘旧技能。',
    idea: '保持 VLA 冻结，用一个小先验读场景与手中物体的点云、抓取位姿和指令，采样到释放点的 SE(3) 轨迹，在测试时沿轨迹引导 VLA。',
    innovation: '相对微调，零机器人数据、不遗忘；相对端到端，显式几何先验补上布局泛化。',
    knowledge: ['test-time steering：不改权重、改输入/引导', 'SE(3) 轨迹含位置与姿态', 'object-centric 先验把“物”而非“像素”当锚点'],
    confidence: 'high'
  },
  {
    id: 'memory-authority', date: '2026-11-28', channel: '论文', basis: 'arXiv 摘要',
    title: 'Memory Is Not Ground Truth：记忆该不该继续指挥导航',
    url: 'http://arxiv.org/abs/2611.34915v1',
    layer: '系统 · 语义导航',
    problem: '持久记忆能减少重复搜索，但记忆会过期；VLM 感知给出的“没看到”证据本身模糊，系统缺一个“何时信记忆”的判据。',
    idea: '在 Spot（四相机 + 持久时空视觉记忆）上系统测量负验证行为，跨物体、视角、语言查询与重复访问统计假阴性率，据此修订导航权威。',
    innovation: '相对把记忆当真值，把记忆降级为“可错证据”，用假阴性率决定是否让感知接管。',
    knowledge: ['false negative：没检测到 ≠ 不存在', '记忆陈旧（staleness）是语义导航的核心风险', '多视角重复访问可降低假阴性'],
    confidence: 'mid'
  },
  {
    id: 'pi0-flow', date: '2026-11-28', channel: '站内', basis: '论文页',
    title: 'π0：用流匹配替代扩散，把动作生成压到实时',
    url: 'library/vla/pi0.html',
    layer: '控制 · 动作表示',
    problem: '动作分布多峰（绕障可左可右），实时控制又要少步生成；扩散表达力够但慢，回归快却会把两个正确解平均成撞墙。',
    idea: '学习以观测为条件的连续向量场，从噪声少步积分到动作块；动作专家与 VLM 骨干解耦。',
    innovation: '相对扩散：采样 10–100 步降到 ≤10；相对离散 token：去量化误差；相对回归头：保留多峰。',
    knowledge: ['流匹配学 v(x,t) 而非噪声 ε', '动作块降低决策频率', '单峰回归的均值问题'],
    confidence: 'high'
  },
  {
    id: 'helix-dual', date: '2026-11-28', channel: '站内', basis: '论文页',
    title: 'Helix：双系统不是“分层”，是按频率切',
    url: 'library/vla/helix.html',
    layer: '系统 · 模型组织',
    problem: '语义推理（数 Hz）与控制（数百 Hz）差两个数量级，单体模型被迫在“想得深”和“反应快”间折中。',
    idea: 'S2（7B 低频）出语义/子目标，S1（80M 200Hz）消费窄带潜变量出动作。',
    innovation: '相对单体：想与做解耦；相对分层：分层切抽象，双系统切频率。',
    knowledge: ['双系统 vs 分层策略', '窄带接口降低对齐成本', '控制频率决定模型分工'],
    confidence: 'high'
  }
];
