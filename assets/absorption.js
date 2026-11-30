/* 吸收卡：把“新知识”锚定到概念表，只记录差异与归因。
   键为素材 URL（与 observations 对齐）。 */
window.EA_ABSORB = {
  'http://arxiv.org/abs/2611.34811v1': {
    anchor: ['wam', 'visual-corruption', 'world-model'],
    same: '与 FastWAM 同族：RGB→动作、扩散 Transformer、训练时预测未来观测。',
    delta: '监督目标从“像素”换成“未来 HOG 结构”；辅助模块只训练、推理删除，主链路不变。',
    cause: '视觉损坏（噪声/光照）下像素预测不稳，HOG 对颜色光照不敏感；把鲁棒性做成训练期正则，推理零成本。',
    transferable: '“训练时加辅助监督、推理时剪枝”是一族模式，与辅助头、蒸馏同源。',
    evidence: 'arXiv 摘要：混合噪声 78.86→82.86，LIBERO Plus 74.49→75.26，Franka 40→59（干净）/17→24（噪声）。'
  },
  'http://arxiv.org/abs/2611.34914v1': {
    anchor: ['test-time-steering', 'vla', 'object-centric'],
    same: '仍是冻结的 VLA 输出低层动作，不改主干。',
    delta: '增加物体中心 SE(3) 轨迹先验，在测试时引导去噪；先验与 VLA 双向反馈，权重不动。',
    cause: '换布局微调要逐布局采数据且遗忘旧技能；布局泛化更适合交给显式几何先验。',
    transferable: '冻结大模型 + 外部先验（几何/规划/约束）做测试时控制，替代重训。',
    evidence: 'arXiv 摘要：1,941 个物体位移/带障碍 LIBERO 场景，冻结 π0.5 成功率提升。'
  },
  'http://arxiv.org/abs/2611.34932v1': {
    anchor: ['pose-retrieval', '3dgs', 'memory'],
    same: '仍是“参考视图匹配”的定位范式。',
    delta: '把稀疏参考图换成 3DGS 采样的密集参考记忆；检索键从外观换成位姿；参考编码器移出推理。',
    cause: '动态场景与重复结构让外观匹配脆；位姿先验更稳；离线预编码把成本挪出推理。',
    transferable: '把检索键从“看起来像”换成“任务相关变量”（位姿/语义/接触）。',
    evidence: 'arXiv 摘要（定量结果未完整读取，置信 mid）。'
  },
  'library/vla/pi0.html': {
    anchor: ['flow-matching', 'action-chunk', 'action-expert', 'vla'],
    same: '与扩散策略同属“生成式动作头”，与 VLA 同属端到端。',
    delta: '去噪换成条件流匹配（≤10 步）；动作专家与 VLM 骨干解耦。',
    cause: '扩散表达力够但步数多；回归快但会把多峰平均；实时要求把生成压到少步、把频率解耦。',
    transferable: '换生成头保表达力、降步数；按频率拆模块。',
    evidence: '站内论文页与流匹配原始文献。'
  },
  'library/vla/helix.html': {
    anchor: ['dual-system', 'hierarchical-policy', 'action-expert'],
    same: '与分层策略一样，都把“想”和“做”分开。',
    delta: '按频率切两个模型（S2 低频语义、S1 高频动作），接口是窄带潜变量；分层切的是抽象层级。',
    cause: '语义推理数 Hz、控制数百 Hz，单体被迫折中；窄带接口降低两模型对齐成本。',
    transferable: '按频率而非抽象分工；接口越窄，对齐越便宜。',
    evidence: '站内论文页。'
  }
};
