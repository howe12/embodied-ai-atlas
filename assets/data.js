/* ==========================================================================
   具身智能全景台 / Embodied AI Atlas
   --------------------------------------------------------------------------
   这是全站唯一的内容数据源。改这个文件即可更新页面，不需要动 HTML/CSS/JS。
   更新完执行： node scripts/build-data-json.mjs
   （会生成 assets/data.json，供 HTTP 环境下的“在线数据源/热更新校验”使用）
   ========================================================================== */
window.EA_DATA = {
  meta: {
    version: '2026.12.30',
    updatedAt: '2026-12-31',
    nextReview: '2027-02-14',
    staleAfterDays: 45,
    title: '具身智能全景台',
    subtitle: 'Embodied AI Atlas',
    curator: '内部研究整理',
    scope: '全球 + 国内五城（北京 / 上海 / 杭州 / 深圳 / 其他）',
    caveat:
      '本站是研究快照，不是官方排名。企业估值、量产台数、榜单分数均随口径变化，引用前请回到一手来源核对。'
  },

  kpis: [
    { k: 'firms', label: '企业档案', suffix: '家', hint: '海外 16 · 国内 43 · 6 个区域' },
    { k: 'forms', label: '本体形态', suffix: '类', hint: '从双足人形到灵巧手' },
    { k: 'benches', label: '评测基准', suffix: '个', hint: '仿真 / 真机 / 推理 / 导航' },
    { k: 'days', label: '距下次复核', suffix: '天', hint: '建议每 45 天滚动一次' }
  ],

  /* ---------------------------------------------------------------- 企业 ---- */
  companies: [
    /* ===== 海外 ===== */
    {
      name: 'Physical Intelligence', en: 'π', region: '海外', city: '旧金山',
      url: 'https://www.pi.website/',
      forms: ['双臂', '移动操作'], tasks: ['叠衣', '装箱', '清洁', '装配'],
      model: 'π0 · π0.5 · π0.6 / π*0.6',
      data: '自建遥操作 + 跨本体混训，开源 openpi',
      note: '跨本体 VLA 的范式标杆，主打开源权重 + 真机泛化。',
      stage: '基座 + 授权', conf: 'high'
    },
    {
      name: 'Figure AI', en: 'Figure', region: '海外', city: '圣何塞',
      url: 'https://www.figure.ai/',
      forms: ['人形双足'], tasks: ['物流分拣', '上下料', '家庭整理'],
      model: 'Helix（双系统 VLA，上体 200Hz）',
      data: '遥操作采集 + 自研仿真，BotQ 产线自用',
      note: '把“大脑-小脑”频率分层讲得最清楚的一家，量产节奏激进。',
      stage: '量产爬坡', conf: 'high'
    },
    {
      name: 'Tesla', en: 'Optimus', region: '海外', city: '奥斯汀',
      url: 'https://www.tesla.com/optimus',
      forms: ['人形双足'], tasks: ['工厂搬运', '电池分拣', '巡检'],
      model: 'FSD 端到端栈迁移 + 自研训练集群',
      data: '车队/工厂真实数据 + 遥操作示教',
      note: '用自动驾驶的数据飞轮与制造能力降本，软件迭代靠自采。',
      stage: '工厂自用', conf: 'high'
    },
    {
      name: 'Boston Dynamics', en: 'Atlas', region: '海外', city: '波士顿',
      url: 'https://bostondynamics.com/',
      forms: ['人形双足', '四足'], tasks: ['搬运', '巡检', '跑跳/体操'],
      model: 'LBM（与丰田研究院合作的行为大模型）',
      data: '动捕 + 仿真 + 真机 RL',
      note: '运动控制天花板，商业化由现代汽车场景牵引。',
      stage: '试点交付', conf: 'high'
    },
    {
      name: 'Google DeepMind', en: 'Gemini Robotics', region: '海外', city: '伦敦/山景城',
      url: 'https://deepmind.google/models/gemini-robotics/',
      forms: ['人形', '机械臂', '平台'], tasks: ['通用操作', '导航', '具身推理'],
      model: 'Gemini Robotics 1.5 / ER（具身推理）',
      data: '大规模视频预训练 + 合作方真机数据',
      note: '把“慢思考 VLM + 快执行 VLA”拆成两个模型分工。',
      stage: '合作落地', conf: 'high'
    },
    {
      name: 'NVIDIA', en: 'GR00T', region: '海外', city: '圣克拉拉',
      url: 'https://research.nvidia.com/labs/gear/',
      forms: ['平台'], tasks: ['全形态', '仿真', '合成数据'],
      model: 'GR00T N1.5 / N2 + Cosmos 世界模型',
      data: 'Isaac Sim 合成 + 真机微调',
      note: '卖铲人：模型、仿真、算力三件套，生态最完整。',
      stage: '平台', conf: 'high'
    },
    {
      name: '1X', en: 'NEO', region: '海外', city: '奥斯陆/帕洛阿尔托',
      url: 'https://www.1x.tech/',
      forms: ['人形双足'], tasks: ['家务', '整理', '递物'],
      model: 'Redwood 世界模型 + 自研具身策略',
      data: '远程操作员代采（保姆模式）',
      note: '用真人远程兜底换取早期可用性，边服务边攒数据。',
      stage: '家用量产', conf: 'high'
    },
    {
      name: 'Agility Robotics', en: 'Digit', region: '海外', city: '俄勒冈',
      url: 'https://www.agilityrobotics.com/',
      forms: ['人形双足'], tasks: ['仓储搬运', '码垛', '料箱流转'],
      model: 'Digit 自研栈 + Arc 管理平台',
      data: '结构化仓储真机数据',
      note: '最早跑通 RaaS 按件计费的人形公司。',
      stage: '商业交付', conf: 'high'
    },
    {
      name: 'Apptronik', en: 'Apollo', region: '海外', city: '奥斯汀',
      url: 'https://apptronik.com/',
      forms: ['人形双足'], tasks: ['工厂', '物流', '家庭'],
      model: 'Apollo + 与 Google DeepMind 联合的 Gemini Robotics',
      data: '合作方场景真机 + 遥操作',
      note: '硬件工程化强，软件借力 DeepMind。',
      stage: '试点', conf: 'high'
    },
    {
      name: 'Skild AI', en: 'Skild Brain', region: '海外', city: '匹兹堡',
      url: 'https://www.skild.ai/',
      forms: ['跨本体'], tasks: ['多形态通用操作'],
      model: 'Skild Brain（跨本体基础模型）',
      data: '仿真为主 + 混合真机',
      note: '只做“大脑”，不碰本体，赌跨本体缩放律。',
      stage: '基座', conf: 'high'
    },
    {
      name: 'Sanctuary AI', en: 'Phoenix', region: '海外', city: '温哥华',
      url: 'https://sanctuary.ai/',
      forms: ['人形'], tasks: ['精细操作', '零售', '分拣'],
      model: 'Carbon 手 + 自研控制栈',
      data: '人类遥操作示教（远程操作员）',
      note: '触觉与手部是长板，公司战略近年有调整，需跟踪。',
      stage: '调整中', conf: 'mid'
    },
    {
      name: 'Neura Robotics', en: '4NE-1', region: '海外', city: '慕尼黑',
      url: 'https://neura-robotics.com/',
      forms: ['人形', '协作臂'], tasks: ['工业装配', '家庭', '物流'],
      model: 'Neuraverse 认知机器人栈',
      data: '自采 + 合作场景',
      note: '欧洲代表，强调“认知机器人”与安全协作。',
      stage: '试点', conf: 'mid'
    },
    {
      name: 'Dexmate', en: 'Vega', region: '海外', city: '首尔',
      url: 'https://www.dexmate.com/',
      forms: ['轮式双臂'], tasks: ['零售', '物流', '服务'],
      model: '自研 VLA + 遥操作平台',
      data: '遥操作数据工厂',
      note: '韩国新锐，主打移动双臂的商业闭环。',
      stage: '试点', conf: 'mid'
    },
    {
      name: 'Rainbow Robotics', en: 'RB-Y1', region: '海外', city: '大田',
      url: 'https://rainbow-robotics.com/',
      forms: ['人形', '双臂'], tasks: ['研究平台', '工业'],
      model: '自研控制 + 第三方 VLA 适配',
      data: '平台型，客户自采',
      note: '被三星收购后成为其机器人主力平台。',
      stage: '平台', conf: 'mid'
    },
    {
      name: 'Covariant', en: 'RFM', region: '海外', city: '伯克利',
      url: 'https://covariant.ai/',
      forms: ['机械臂'], tasks: ['物流抓取', '分拣', '拆垛'],
      model: 'RFM 机器人基础模型',
      data: '大规模真机抓取数据',
      note: '工业抓取是最早跑通 ROI 的具身场景，RFM 是其机器人基础模型。',
      stage: '规模交付', conf: 'high'
    },
    {
      name: 'Dexterity', en: 'Dexterity', region: '海外', city: '圣何塞',
      url: 'https://dexterity.ai/',
      forms: ['机械臂', '双臂'], tasks: ['物流分拣', '柔性装配', '料箱搬运'],
      model: 'Dexterity 自研操作栈（Mech 大脑 + 灵巧手）',
      data: '工业现场真机数据',
      note: '主打带触觉的双手，在物流与制造做“机械臂即服务”。',
      stage: '规模交付', conf: 'high'
    },

    /* ===== 北京 ===== */
    {
      name: '银河通用', en: 'Galbot', region: '北京', city: '北京',
      url: 'https://www.galbot.com/',
      forms: ['轮式双臂', '人形'], tasks: ['零售药店', '工厂料箱', '家庭整理'],
      model: '银河星脑 + GraspVLA / GroceryVLA',
      data: '合成数据为主（仿真占比极高）+ 少量真机校准',
      note: '国内“合成数据路线”的代表，门店场景已千台级铺开。',
      stage: '规模化商业', conf: 'high'
    },
    {
      name: '星海图', en: 'Galaxea', region: '北京', city: '北京',
      url: 'https://www.galaxea-ai.com/',
      forms: ['轮式双臂'], tasks: ['数据采集', '科研', '工业操作'],
      model: 'G0 / G0 Plus + Fast-WAM 世界模型',
      data: '真机遥操作 + 开源数据集',
      note: '软硬一体 + 开源数据，科研市场占有率高。',
      stage: '交付中', conf: 'high'
    },
    {
      name: '自变量机器人', en: 'X Square', region: '北京', city: '北京',
      url: 'https://x2robot.com/',
      forms: ['双臂', '人形'], tasks: ['家庭长程', '工业操作'],
      model: 'WALL-A / WALL-OSS（开源）',
      data: '端到端统一模型，自采 + 互联网视频',
      note: '坚持“一个模型端到端”，并开源权重。',
      stage: '基座 + 试点', conf: 'high'
    },
    {
      name: '星动纪元', en: 'Robot Era', region: '北京', city: '北京',
      url: 'https://www.robotera.com/',
      forms: ['全尺寸人形'], tasks: ['工厂', '服务', '科研'],
      model: 'ERA-42 具身大模型',
      data: '真机遥操作 + 仿真',
      note: '清华系，硬件本体自研程度高。',
      stage: '试点', conf: 'high'
    },
    {
      name: '极佳视界', en: 'GigaAI', region: '北京', city: '北京',
      url: 'https://gigaai.cc/',
      forms: ['平台', '人形'], tasks: ['操作', '自动驾驶', '数据生成'],
      model: 'GigaWorld 世界模型 + GigaBrain 基模',
      data: '视频生成式合成数据',
      note: '“世界模型即数据工厂”路线的代表。',
      stage: '基座', conf: 'high'
    },
    {
      name: '小米', en: 'Xiaomi Robotics', region: '北京', city: '北京',
      url: 'https://www.mi.com/',
      forms: ['人形'], tasks: ['工厂装配', '家庭'],
      model: 'MiMo-Embodied（开源）',
      data: '自建工厂真实场景',
      note: '用自有产线做闭环验证，开源模型换取生态。',
      stage: '工厂试点', conf: 'high'
    },
    {
      name: '北京人形机器人创新中心', en: 'X-Humanoid', region: '北京', city: '北京',
      url: 'https://www.x-humanoid.com/',
      forms: ['人形'], tasks: ['通用平台', '科研', '赛事'],
      model: '天工 / 慧思开物平台',
      data: '联合体共享 + 开源',
      note: '半官方平台，承担标准与共性技术。',
      stage: '平台', conf: 'high'
    },
    {
      name: '加速进化', en: 'Booster', region: '北京', city: '北京',
      url: 'https://www.booster.tech/',
      forms: ['双足', '人形'], tasks: ['教育', '赛事', '科研'],
      model: '自研运控 + 第三方模型适配',
      data: '赛事与教育场景数据',
      note: '机器人运动会常客，教育市场出货快。',
      stage: '出货中', conf: 'mid'
    },
    {
      name: '灵初智能', en: 'Psi Robot', region: '北京', city: '北京',
      url: 'https://www.psibot.ai/',
      forms: ['灵巧手', '双臂'], tasks: ['精细操作', '柔性装配'],
      model: 'Psi 系列具身模型',
      data: '灵巧手遥操作 + 触觉',
      note: '主攻高自由度手部操作这一最难子问题。',
      stage: '试点', conf: 'mid'
    },
    {
      name: '梅卡曼德', en: 'Mech-Mind', region: '北京', city: '北京',
      url: 'https://mech-mind.com.cn/',
      forms: ['工业臂'], tasks: ['无序抓取', '上下料', '分拣'],
      model: 'Mech-GPT 多模态模型',
      data: '3D 视觉 + 工业真机数据',
      note: '工业视觉老玩家，商业化最扎实的一类。',
      stage: '规模交付', conf: 'high'
    },
    {
      name: '京东', en: 'JD Explore', region: '北京', city: '北京',
      url: 'https://www.jd.com/',
      forms: ['机械臂', '人形'], tasks: ['仓储', '零售', '配送'],
      model: 'JoyAI-RA 具身大模型',
      data: '自有仓储场景数据',
      note: '场景即数据，供应链是最强壁垒。',
      stage: '内部落地', conf: 'mid'
    },
    {
      name: '智源研究院', en: 'BAAI', region: '北京', city: '北京',
      url: 'https://www.baai.ac.cn/',
      forms: ['研究'], tasks: ['多模态', '具身基座', '评测'],
      model: 'Emu3 / RoboBrain 系列',
      data: '开源数据集 + 联合采集',
      note: '做公共基座与基准，偏非营利。',
      stage: '研究', conf: 'mid'
    },

    /* ===== 上海 ===== */
    {
      name: '智元机器人', en: 'AgiBot', region: '上海', city: '上海',
      url: 'https://www.agibot.com/',
      forms: ['人形', '轮式'], tasks: ['工厂', '展厅导览', '科研'],
      model: 'GO-1（ViLLA）/ GO-2',
      data: 'AgiBot World 百万级真机数据集（开源）',
      note: '国内数据规模+量产节奏最激进的组合之一。',
      stage: '量产', conf: 'high'
    },
    {
      name: '傅利叶智能', en: 'Fourier', region: '上海', city: '上海',
      url: 'https://www.fftai.com/',
      forms: ['人形', '康复'], tasks: ['康复训练', '科研', '导览'],
      model: 'GR-3（与字节 Seed 合作）',
      data: '康复场景真机 + 合作数据',
      note: '康复基本盘稳，人形成本控制好。',
      stage: '交付中', conf: 'high'
    },
    {
      name: '穹彻智能', en: 'Noematrix', region: '上海', city: '上海',
      url: 'https://www.noematrix.ai/',
      forms: ['双臂', '力控臂'], tasks: ['柔性装配', '家庭', '精密操作'],
      model: 'Noematrix Brain（具身大脑）',
      data: '力控真机数据，强调接触丰富的任务',
      note: '非夕孵化，力控是差异化壁垒。',
      stage: '试点', conf: 'high'
    },
    {
      name: '非夕科技', en: 'Flexiv', region: '上海', city: '上海',
      url: 'https://www.flexiv.com/',
      forms: ['力控臂'], tasks: ['精密装配', '打磨', '插拔'],
      model: '自适应力控 + 学习增强',
      data: '工业真机 + 工艺参数',
      note: '“力控 + 学习”在 3C 装配里最容易算清 ROI。',
      stage: '规模交付', conf: 'high'
    },
    {
      name: '擎朗智能', en: 'Keenon', region: '上海', city: '上海',
      url: 'https://www.keenon.com/',
      forms: ['服务移动', '配送'], tasks: ['酒店配送', '餐饮', '导览'],
      model: '具身服务机器人栈',
      data: '海量门店运行数据',
      note: '移动服务已规模化，正在向操作延伸。',
      stage: '规模运营', conf: 'high'
    },
    {
      name: '开普勒', en: 'Kepler', region: '上海', city: '上海',
      url: 'https://www.gotokepler.com/',
      forms: ['人形'], tasks: ['工厂', '物流'],
      model: 'K2 先行者自研栈',
      data: '真机遥操作',
      note: '本体先行，模型生态仍在补课。',
      stage: '试点', conf: 'mid'
    },
    {
      name: '达闼', en: 'CloudMinds', region: '上海', city: '上海',
      url: 'https://www.cloudminds.com/',
      forms: ['人形', '云端'], tasks: ['服务', '康养', '导览'],
      model: '海睿云端大脑',
      data: '云端集中 + 端侧执行',
      note: '“云端大脑”路线最早的布道者，也最早暴露时延问题。',
      stage: '收缩调整', conf: 'mid'
    },
    {
      name: '上海 AI Lab · OpenDriveLab', en: 'OpenDriveLab', region: '上海', city: '上海',
      url: 'https://www.shlab.org.cn/',
      forms: ['研究', '平台'], tasks: ['操作', '导航', '数据'],
      model: 'AgiBot World / GO-1 合作',
      data: '开源数据集与基准',
      note: '国内开源具身数据与基准的重要供给方。',
      stage: '研究/开源', conf: 'high'
    },
    {
      name: '蚂蚁灵波', en: 'LingBot', region: '上海', city: '上海',
      url: 'https://www.robbyant.com/',
      forms: ['人形', '大脑'], tasks: ['操作', '服务'],
      model: 'LingBot-VLA（开源）',
      data: '自采 + 开源',
      note: '大厂体系内新玩家，模型先开源。',
      stage: '基座', conf: 'mid'
    },

    /* ===== 杭州 ===== */
    {
      name: '宇树科技', en: 'Unitree', region: '杭州', city: '杭州',
      url: 'https://www.unitree.com/',
      forms: ['四足', '人形', '轮足'], tasks: ['科研', '巡检', '表演', '工业'],
      model: 'UnifoLM-VLA-0（开源）',
      data: '硬件自研降本，真机 + 仿真',
      note: '成本曲线最陡的一家，2026 年科创板 IPO。',
      stage: 'IPO / 量产', conf: 'high'
    },
    {
      name: '云深处', en: 'DEEP Robotics', region: '杭州', city: '杭州',
      url: 'https://www.deeprobotics.cn/',
      forms: ['四足', '轮足'], tasks: ['电力巡检', '应急', '工业'],
      model: '绝影系列运控栈',
      data: '行业场景真机数据',
      note: '四足在电力/应急的付费意愿最真实。',
      stage: '规模交付', conf: 'high'
    },
    {
      name: '千寻智能', en: 'Spirit AI', region: '杭州', city: '杭州',
      url: 'https://www.spirit-ai.com/',
      forms: ['人形', '双臂'], tasks: ['工业', '家庭'],
      model: 'Spirit v1.5（开源）',
      data: '自采真机 + 开源',
      note: '模型开源换生态，硬件与场景同步推进。',
      stage: '试点', conf: 'high'
    },
    {
      name: '阿里达摩院', en: 'DAMO', region: '杭州', city: '杭州',
      url: 'https://damo.alibaba.com/',
      forms: ['研究', '平台'], tasks: ['操作', '导航', '基座'],
      model: 'RynnVLA / RynnBrain',
      data: '大模型能力迁移 + 真机',
      note: '把通义的多模态能力下放到具身。',
      stage: '研究/开源', conf: 'high'
    },
    {
      name: '强脑科技', en: 'BrainCo', region: '杭州', city: '杭州',
      url: 'https://www.brainco.cn/',
      forms: ['灵巧手', '仿生'], tasks: ['假肢', '交互', '教育'],
      model: '脑机接口 + 手部控制',
      data: '人体信号 + 手部数据',
      note: '手部与神经接口是独特资产。',
      stage: '商业化', conf: 'high'
    },
    {
      name: '群核科技', en: 'Manycore', region: '杭州', city: '杭州',
      url: 'https://www.manycoretech.com/',
      forms: ['空间数据', '平台'], tasks: ['合成数据', '场景重建'],
      model: 'SpatialVerse 空间智能',
      data: '家居 3D 场景库 → 合成数据',
      note: '“场景资产即数据”，为具身提供仿真燃料。',
      stage: '平台', conf: 'high'
    },
    {
      name: '浙江大学 FastLab', en: 'ZJU', region: '杭州', city: '杭州',
      url: 'https://www.zju.edu.cn/',
      forms: ['研究'], tasks: ['四足', '操作', '控制'],
      model: '开源运控与学习算法',
      data: '实验室真机',
      note: '云深处等公司的技术源头之一。',
      stage: '研究', conf: 'high'
    },

    /* ===== 深圳 ===== */
    {
      name: '优必选', en: 'UBTECH', region: '深圳', city: '深圳',
      url: 'https://www.ubtrobot.com/',
      forms: ['人形'], tasks: ['车厂实训', '质检', '搬运'],
      model: 'Thinker（开源）+ Walker S2',
      data: '车厂实训真机数据',
      note: '上市公司，交付节奏可被财报验证。',
      stage: '交付中', conf: 'high'
    },
    {
      name: '众擎机器人', en: 'EngineAI', region: '深圳', city: '深圳',
      url: 'https://www.engineai.com.cn/',
      forms: ['人形'], tasks: ['科研', '表演', '工业'],
      model: '自研运控 + 第三方 VLA',
      data: '真机运动数据',
      note: '运动能力出圈，商业闭环仍在早期。',
      stage: '早期', conf: 'mid'
    },
    {
      name: '逐际动力', en: 'LimX Dynamics', region: '深圳', city: '深圳',
      url: 'https://www.limxdynamics.com/',
      forms: ['双足', '轮足', '人形'], tasks: ['科研', '巡检', '工业'],
      model: 'LimX VGM（视频生成驱动）',
      data: '真机 + 视频生成',
      note: '运控底子好，走“视频→动作”的生成路线。',
      stage: '试点', conf: 'high'
    },
    {
      name: '智平方', en: 'AI² Robotics', region: '深圳', city: '深圳',
      url: 'https://ai2robotics.com/',
      forms: ['轮式双臂', '人形'], tasks: ['工业', '服务', '家庭'],
      model: 'GOVLA 全域全身 VLA',
      data: '真机遥操作',
      note: '强调“全域全身”，把移动与操作放在一个策略里。',
      stage: '试点', conf: 'mid'
    },
    {
      name: '帕西尼感知', en: 'PaXini', region: '深圳', city: '深圳',
      url: 'https://www.paxini.com/',
      forms: ['触觉', '人形'], tasks: ['精细装配', '抓取'],
      model: 'OmniVTLA 全模态模型',
      data: '多维触觉数据（自研传感器）',
      note: '触觉是 VLA 缺失的模态，硬件即数据入口。',
      stage: '交付中', conf: 'high'
    },
    {
      name: '乐聚机器人', en: 'Leju', region: '深圳', city: '深圳',
      url: 'https://www.lejurobot.com/',
      forms: ['人形'], tasks: ['教育', '科研', '工业'],
      model: 'Kuavo + 开源生态',
      data: '教育科研场景',
      note: '教育渠道强，开源友好。',
      stage: '出货中', conf: 'high'
    },
    {
      name: '越疆科技', en: 'Dobot', region: '深圳', city: '深圳',
      url: 'https://www.dobot.cn/',
      forms: ['协作臂', '人形'], tasks: ['工业', '教育', '商业'],
      model: 'Atom 人形自研栈',
      data: '工业客户真机',
      note: '协作臂基本盘反哺人形。',
      stage: '交付中', conf: 'high'
    },
    {
      name: '腾讯 Robotics X', en: 'Tencent', region: '深圳', city: '深圳',
      url: 'https://roboticsx.tencent.com/',
      forms: ['四足', '灵巧手', '研究'], tasks: ['研究', '多模态', '平台'],
      model: '具身智能平台 + 多模态大模型',
      data: '研究数据 + 开源',
      note: '研究导向，灵巧手与多模态积累深。',
      stage: '研究', conf: 'high'
    },
    {
      name: '华为', en: 'Huawei', region: '深圳', city: '深圳',
      url: 'https://www.huawei.com/cn/',
      forms: ['平台'], tasks: ['基座', '算力', '工业'],
      model: '盘古具身智能大模型 + 昇腾',
      data: '行业伙伴数据 + 合成',
      note: '国产算力 + 行业渠道，是绕不开的一极。',
      stage: '平台', conf: 'high'
    },
    {
      name: '优艾智合', en: 'Youibot', region: '深圳', city: '深圳',
      url: 'https://www.youibot.com/',
      forms: ['移动操作'], tasks: ['半导体', '能源巡检'],
      model: 'MAIC 一脑多态',
      data: '工业现场数据',
      note: '移动操作在半导体洁净室的落地样本。',
      stage: '规模交付', conf: 'high'
    },

    /* ===== 其他 ===== */
    {
      name: '科大讯飞 · 聆动通用', en: 'iFlyBot', region: '其他', city: '合肥',
      url: 'https://www.iflytek.com/',
      forms: ['人形', '双臂'], tasks: ['交互', '教育', '工业'],
      model: 'iFlyBot-VLM / VLA',
      data: '语音交互数据 + 真机',
      note: '语音入口优势明显。',
      stage: '试点', conf: 'mid'
    },
    {
      name: '小鹏汽车', en: 'XPeng', region: '其他', city: '广州',
      url: 'https://www.xpeng.com/',
      forms: ['人形'], tasks: ['工厂', '门店'],
      model: '第二代 VLA（车-人共用）',
      data: '智驾数据迁移 + 工厂场景',
      note: '车企把智驾的端到端经验直接复用。',
      stage: '工厂试点', conf: 'mid'
    },
    {
      name: '广汽集团', en: 'GAC', region: '其他', city: '广州',
      url: 'https://www.gacgroup.com/cn',
      forms: ['人形', '轮式'], tasks: ['工厂', '服务'],
      model: 'GoMate 自研栈',
      data: '产线场景',
      note: '主机厂自用逻辑，先解决自家工位。',
      stage: '试点', conf: 'mid'
    },
    {
      name: '魔法原子', en: 'MagicLab', region: '其他', city: '苏州',
      forms: ['人形', '四足'], tasks: ['工业', '商业'],
      model: '原子万象大模型',
      data: '真机遥操作',
      note: '长三角新势力，追量产节奏。',
      stage: '早期', conf: 'mid'
    },
    {
      name: '视比特机器人', en: 'Viewtrix', region: '其他', city: '长沙',
      forms: ['工业臂'], tasks: ['产线检测', '上下料'],
      model: '坤吾 LineGen 产线生成模型',
      data: '工业视觉数据',
      note: '“用模型生成产线方案”是少见的角度。',
      stage: '交付中', conf: 'mid'
    }
  ],

  /* ---------------------------------------------------------------- 形态 ---- */
  forms: [
    {
      name: '双足人形', en: 'Bipedal Humanoid', count: 0, match: ['人形双足','双足','人形','全尺寸人形'],
      desc: '30–50 自由度，最贴近人类工位与工具，但对平衡、能耗、安全的要求最高。',
      spec: ['身高 1.2–1.8m', '续航 2–4h', '负载 5–20kg'],
      hard: '全身控制 + 摔倒保护', who: 'Figure / Tesla / 宇树 / 优必选'
    },
    {
      name: '轮式人形 / 轮式双臂', en: 'Wheeled Dual-Arm', count: 0, match: ['轮式双臂','轮式','轮式人形'],
      desc: '底盘稳定、成本低、可靠，是目前商业落地最快的一类“人形”。',
      spec: ['升降 0.8–1.8m', '续航 6–10h', '负载 5–15kg'],
      hard: '移动与操作的时序耦合', who: '银河通用 / 星海图 / 智元远征'
    },
    {
      name: '四足 / 轮足', en: 'Quadruped', count: 0, match: ['四足','轮足'],
      desc: '复杂地形与巡检刚需，负载与续航优于双足，操作能力弱。',
      spec: ['负载 10–50kg', '爬坡 30°+', '续航 2–5h'],
      hard: '非结构化地形鲁棒性', who: '宇树 / 云深处 / 腾讯 Robotics X'
    },
    {
      name: '固定机械臂 / 协作臂', en: 'Fixed Manipulator', count: 0, match: ['机械臂','协作臂','工业臂','力控臂'],
      desc: '精度与节拍最高，ROI 最清晰，是具身智能最早赚钱的形态。',
      spec: ['重复精度 ±0.02mm', '节拍 1–3s', '7 轴'],
      hard: '柔性上料与换型', who: '非夕 / 越疆 / 梅卡曼德'
    },
    {
      name: '移动操作', en: 'Mobile Manipulation', count: 0, match: ['移动操作','服务移动','配送'],
      desc: 'AMR/AGV + 机械臂，覆盖“取-送-放”全链路，工业与仓储主力。',
      spec: ['导航 ±2cm', '举升 1.5m', '双工位'],
      hard: '导航精度与操作精度的对齐', who: '优艾智合 / 擎朗'
    },
    {
      name: '灵巧手 / 末端执行器', en: 'Dexterous Hand', count: 0, match: ['灵巧手','触觉'],
      desc: '决定操作上限的部件，触觉与自由度是分水岭。',
      spec: ['12–22 DoF', '触觉阵列', '指尖力 0.1N'],
      hard: '触觉闭环与耐久', who: '帕西尼 / 强脑 / 灵初'
    },
    {
      name: '一脑多型', en: 'One Brain, Many Bodies', count: 0, match: ['平台','跨本体','全形态'],
      desc: '一个模型跨本体迁移，是“通用性”叙事的核心，也是数据效率的关键。',
      spec: ['跨 3+ 本体', '统一动作空间', '共享视觉编码'],
      hard: '动作空间对齐', who: 'Skild / π / 智元 / 宇树'
    },
    {
      name: '软体 / 仿生', en: 'Soft & Bio-inspired', count: 0, match: ['软体','仿生'],
      desc: '柔性抓取与安全交互，多在食品、农业、医疗等细分场景。',
      spec: ['气动/绳驱', '大变形', '低刚度'],
      hard: '建模与控制精度', who: '高校与初创'
    },
    {
      name: '专用特种', en: 'Special Purpose', count: 0, match: ['研究'],
      desc: '电力、核工业、医疗、农业，任务窄但壁垒高、付费强。',
      spec: ['防爆/无菌', '遥操作', '高可靠'],
      hard: '极端环境可靠性', who: '云深处 / 元化智能'
    }
  ],

  taskLadder: [
    { level: 'L0', name: '遥操作 / 示教复现', desc: '人带着做，系统只做轨迹复现与安全限幅。', signal: '可用性 < 60%，人工干预频繁' },
    { level: 'L1', name: '单技能 · 固定场景', desc: '一个工位、一个物体族、一种指令。', signal: 'SR 85%+，换物体即掉点' },
    { level: 'L2', name: '多任务 · 同域泛化', desc: '十几种任务共享一个策略，能听懂改写指令。', signal: 'SR 60–80%，需少量示教' },
    { level: 'L3', name: '长程组合 · 抗扰动', desc: '多步骤串联，光照/位姿/干扰物变化下仍稳定。', signal: '5 步链完成率 40%+' },
    { level: 'L4', name: '开放世界自主', desc: '新场景零样本、自行拆解目标、失败自恢复。', signal: '仍在实验室阶段' }
  ],

  taskCategories: [
    { name: '抓取放置', en: 'Pick & Place', share: 38, metrics: '成功率、位姿误差、节拍' },
    { name: '精密装配', en: 'Assembly', share: 14, metrics: '间隙/力控、良率、一次通过率' },
    { name: '柔性物体', en: 'Deformable', share: 9, metrics: '形变误差、无损伤、完成度' },
    { name: '工具使用', en: 'Tool Use', share: 7, metrics: '工具末端轨迹、任务达成' },
    { name: '开关/旋拧', en: 'Articulated', share: 8, metrics: '扭矩窗口、到位检测' },
    { name: '移动操作', en: 'Loco-Manipulation', share: 11, metrics: '导航精度 + 操作成功率' },
    { name: '全身动作', en: 'Whole-body', share: 5, metrics: '步态稳定、能耗、恢复时间' },
    { name: '导航', en: 'Navigation', share: 4, metrics: 'SR / SPL / 碰撞次数' },
    { name: '人机协作', en: 'Human-Robot', share: 2, metrics: '交接成功率、安全距离' },
    { name: '巡检/检测', en: 'Inspection', share: 2, metrics: '漏检率、误报率、覆盖度' }
  ],

  /* ---------------------------------------------------------------- 验收 ---- */
  acceptance: {
    groups: [
      {
        title: '任务级（是否完成）', items: [
          '成功率 SR@N：每个任务 ≥ 20 次独立试验，报告均值与 Wilson 95% 置信区间',
          '一次成功率 vs 允许重试成功率必须分开报告，不能混用',
          '千次人工干预数（interventions / 1000 cycles）——比 SR 更早暴露退化',
          '任务完成时间 P50/P95，与人工基准对比'
        ]
      },
      {
        title: '过程级（完成得好不好）', items: [
          '子目标完成率：把长任务拆成 3–7 个子目标分别计分（部分分）',
          '路径效率 SPL、无效动作占比、动作抖动 jerk',
          '首次接触前的定位误差，接触后的力/位混合偏差',
          '失败可恢复率：失败后能否自行重试成功'
        ]
      },
      {
        title: '质量级（做出来行不行）', items: [
          '位姿误差（mm / deg）、力控偏差（N）、扭矩窗口（N·m）',
          '良率、损伤率、表面划伤等级',
          '放置公差、插装间隙、拧紧扭矩曲线合格率'
        ]
      },
      {
        title: '安全与工程级', items: [
          '碰撞力上限、急停响应时间（< 200ms）、人机最小距离',
          '连续运行 72h / 30 天的 MTBF 与任务成功率漂移',
          '推理延迟 P50/P95/P99、控制周期抖动、丢帧率',
          '故障恢复时间（MTTR）与降级策略是否生效'
        ]
      }
    ],
    rules: [
      '口径先行：同一张表里不能混用不同本体、不同输入模态、不同训练数据量的分数。',
      '随机化 ≥ 3 个因素（位姿、光照、背景/干扰物），并报告随机种子。',
      '优先第三方或双盲评审（如 RoboArena 的成对偏好），厂商自评必须标注 ⚠️。',
      '报告“失败模式分布”，而不是只报一个成功率的数字。'
    ],
    table: [
      { task: '抓取放置（料箱→产线）', primary: 'SR / 节拍 / 千次干预', target: 'SR ≥ 98%，节拍 ≤ 6s，干预 ≤ 3' },
      { task: '精密插装（连接器/轴孔）', primary: '一次通过率 / 力控偏差', target: '≥ 95%，力偏差 ±1.5N，间隙 ≤ 0.1mm' },
      { task: '柔性物体（线缆/布料）', primary: '形变误差 / 无损伤率', target: '形变 ≤ 5mm，损伤率 = 0' },
      { task: '移动导航（跨楼层）', primary: 'SR / SPL / 碰撞', target: 'SR ≥ 99%，碰撞 = 0，SPL ≥ 0.85' },
      { task: '人形行走（非平整地面）', primary: '稳定步数 / 恢复时间', target: '连续 500 步无摔，恢复 < 2s' },
      { task: '人机交接（工具/物料）', primary: '交接成功率 / 安全距离', target: '≥ 99%，最小距离 ≥ 0.5m' }
    ]
  },

  /* ---------------------------------------------------------------- 模型 ---- */
  models: {
    tiers: [
      {
        name: '端侧 · 本体计算', where: 'Jetson Thor / Orin、移动工作站',
        size: '1–4B（量化后 2–8GB）', rate: '20–50 Hz', latency: '20–80 ms',
        role: '动作生成（System 1）、视觉编码、安全兜底', risk: '散热降频、显存抖动'
      },
      {
        name: '边缘 · 工位/机房', where: '局域网工作站、边缘服务器',
        size: '3–8B', rate: '10–30 Hz', latency: '30–120 ms',
        role: '多机共享推理、数据回流、轻量规划', risk: '网络抖动、GPU 抢占'
      },
      {
        name: '云端 · 大模型', where: '公有云 / 私有云',
        size: '8B–100B+', rate: '0.5–2 Hz', latency: '200 ms–2 s',
        role: '任务拆解（System 2）、世界模型想象、失败复盘', risk: '断网、隐私、成本'
      }
    ],
    families: [
      { name: 'π0 / π0.5 / π0.6', org: 'Physical Intelligence', kind: '流匹配 VLA', note: '跨本体、开源 openpi，动作块 + 高频执行', track: 'vla', url: 'https://github.com/Physical-Intelligence/openpi' },
      { name: 'GR00T N1.5 / N2', org: 'NVIDIA', kind: '双系统 VLA', note: '与 Isaac 仿真 / 合成数据强绑定', track: 'both', url: 'https://github.com/NVIDIA/Isaac-GR00T' },
      { name: 'GO-1 / GO-2', org: '智元', kind: 'ViLLA 潜动作', note: '潜空间动作表示，降低真机数据需求', track: 'vla', url: 'https://www.agibot.com/' },
      { name: 'G0 / G0 Plus', org: '星海图', kind: '双系统 + 3D', note: '空间表征与开放世界数据', track: 'vla', url: 'https://www.galaxea-ai.com/' },
      { name: 'Gemini Robotics 1.5 / ER', org: 'Google DeepMind', kind: '推理 + 执行分离', note: 'ER 先想清楚，VLA 再执行', track: 'vla', url: 'https://deepmind.google/models/gemini-robotics/' },
      { name: 'Helix', org: 'Figure', kind: '双系统', note: '上体 200Hz 控制，端侧实时', track: 'vla', url: 'https://www.figure.ai/' },
      { name: 'WALL-A / WALL-OSS', org: '自变量', kind: '端到端统一模型', note: '开源权重，强调单一模型', track: 'vla', url: 'https://x2robot.com/' },
      { name: 'RDT-1B / OpenVLA / Octo', org: '清华 / 斯坦福 / 伯克利', kind: '开源基座', note: '复现与教学的默认起点（见下方开源清单）', track: 'vla', url: '#openModelGrid' },
      { name: 'Cosmos', org: 'NVIDIA', kind: '世界模型', note: '视频世界模型，用于合成数据与预测', track: 'wam', url: 'https://www.nvidia.com/en-us/ai/cosmos/' },
      { name: 'GigaWorld', org: '极佳视界', kind: '世界模型', note: '生成式数据工厂', track: 'wam', url: 'https://gigaai.cc/' },
      { name: 'Fast-WAM', org: '星海图', kind: '世界动作模型', note: '世界模型直接作为策略', track: 'wam', url: 'https://www.galaxea-ai.com/' }
    ],
    localVsCloud: [
      { dim: '典型参数', local: '1–8B（量化）', cloud: '8B–100B+' },
      { dim: '端到端延迟', local: '20–120 ms', cloud: '300 ms–2 s' },
      { dim: '控制频率', local: '20–50 Hz', cloud: '0.5–2 Hz（只能做规划）' },
      { dim: '断网可用', local: '完全可用', cloud: '不可用，需降级' },
      { dim: '数据隐私', local: '数据不出厂', cloud: '需脱敏/专线' },
      { dim: '迭代速度', local: '需 OTA，慢', cloud: '随时热更新' },
      { dim: '单机成本', local: '一次性 1–5 万元', cloud: '按调用计费，长期更贵' },
      { dim: '适用任务', local: '高频动作、安全相关', cloud: '长程规划、语义理解、复盘' },
      { dim: '推荐形态', local: '双系统 System 1', cloud: '双系统 System 2 + 影子模式' }
    ],
    budget: [
      { step: '相机曝光 + 读出', ms: 33, note: '30fps 下限；工业相机可到 8ms' },
      { step: '传输 + 解码', ms: 6, note: 'USB3 抖动大，GigE + 硬件触发更稳' },
      { step: '预处理（resize/normalize）', ms: 5, note: '放到 GPU 上做，避免 CPU 拷贝' },
      { step: '视觉编码', ms: 22, note: 'ViT-L 级别，TensorRT FP16' },
      { step: '语言/跨模态融合', ms: 10, note: '指令缓存可摊薄' },
      { step: '动作头（扩散 10 步）', ms: 14, note: '蒸馏到 1–4 步可降到 5ms' },
      { step: '后处理 + 安全校验', ms: 3, note: '限幅、碰撞预测、看门狗' },
      { step: '总线下发（EtherCAT）', ms: 2, note: '周期 1–4ms' }
    ]
  },

  /* --------------------------------------------------------------- 开源权重 ---- */
  openModels: [
    { name: 'SmolVLA', org: 'Hugging Face', params: '450M', kind: '轻量 VLA', license: 'Apache-2.0', fit: '单卡 24G 微调 / 端侧推理', note: '为社区数据与消费级 GPU 设计，最小闭环首选', url: 'https://huggingface.co/lerobot/smolvla_base' },
    { name: 'TinyVLA', org: '上海 AI Lab 等', params: '0.4B / 1.4B', kind: '轻量 VLA', license: '见仓库', fit: '单卡', note: '数据高效，小样本微调友好', url: '' },
    { name: 'OpenVLA', org: '斯坦福 / 伯克利', params: '7B', kind: 'VLA 基线', license: '见仓库（Llama 2 派生）', fit: '≥24G 推理', note: '复现最多、社区权重最多', url: 'https://github.com/openvla/openvla' },
    { name: 'OpenVLA-OFT', org: '斯坦福 / 伯克利', params: '7B', kind: 'VLA（优化微调）', license: '见仓库', fit: '≥24G', note: 'LIBERO 上接近饱和，常作强基线', url: 'https://github.com/openvla/openvla' },
    { name: 'Octo', org: '伯克利', params: '27M / 93M', kind: '通用策略', license: 'Apache-2.0', fit: '可端侧', note: '小模型、多本体，教学与消融首选', url: 'https://github.com/octo-models/octo' },
    { name: 'RDT-1B', org: '清华', params: '1.2B', kind: '扩散 VLA（双臂）', license: 'MIT', fit: '单卡 24G', note: '中文社区复现多，双臂操作', url: 'https://github.com/thu-ml/RDT' },
    { name: 'π0（openpi）', org: 'Physical Intelligence', params: '≈3.3B', kind: '流匹配 VLA', license: 'Apache-2.0', fit: '≥24G，量化可端侧', note: '跨本体 + 动作块，工业级参考实现', url: 'https://github.com/Physical-Intelligence/openpi' },
    { name: 'π0-FAST', org: 'Physical Intelligence', params: '≈3B', kind: '自回归 VLA', license: 'Apache-2.0', fit: '≥24G', note: '离散动作 token，训练/推理更简单', url: 'https://github.com/Physical-Intelligence/openpi' },
    { name: 'GR00T N1.5', org: 'NVIDIA', params: '3B', kind: '双系统 VLA', license: 'NVIDIA Open Model', fit: '≥24G', note: '与 Isaac 仿真 / 合成数据强绑定', url: 'https://github.com/NVIDIA/Isaac-GR00T' },
    { name: 'ACT', org: '斯坦福 / LeRobot', params: '≈80M', kind: '模仿学习基线', license: 'Apache-2.0', fit: '可端侧', note: '50 条示教就能跑，最小闭环首选', url: 'https://github.com/huggingface/lerobot' },
    { name: 'Diffusion Policy', org: '哥伦比亚 / MIT', params: '视配置', kind: '扩散策略基线', license: 'MIT', fit: '可端侧', note: '连续动作生成的奠基工作', url: 'https://github.com/real-stanford/diffusion_policy' },
    { name: 'WALL-OSS', org: '自变量机器人', params: '—', kind: '端到端 VLA', license: '见仓库', fit: '≥24G', note: '国产开源权重，单一模型端到端', url: '' }
  ],

  /* ---------------------------------------------------------------- 训练 ---- */
  training: {
    steps: [
      { n: '01', t: '定义任务与成功判据', d: '先把“什么算成功”写成可测指标（见验收章节），否则采多少数据都无法收敛。', out: '验收表 + 失败模式清单' },
      { n: '02', t: '场景与本体标定', d: '手眼标定、相机内外参、坐标系统一、时间戳同步（PTP/NTP），误差直接决定上限。', out: '标定报告，重投影误差 < 1px' },
      { n: '03', t: '采集种子数据', d: '每任务 30–100 条高质量示教；覆盖 ≥ 5 种位姿、3 种光照、20% 失败样本。', out: '数据集 v0（含元数据）' },
      { n: '04', t: '清洗与对齐', d: '剔除静止帧但保留接触帧；动作与视觉对齐误差 < 10ms；统一动作空间与归一化。', out: '可训练集 + 数据卡' },
      { n: '05', t: '选基座', d: '有开源权重优先（π0 / GR00T / OpenVLA / RDT）；跨本体任务选通用基座，单工位选小模型。', out: '基座对比表（3 选 1）' },
      { n: '06', t: '后训练', d: 'LoRA 起步（1–3% 参数），数据量 > 500 条再考虑全参；与基座数据 1:1 共训防遗忘。', out: 'checkpoint + 训练曲线' },
      { n: '07', t: '离线与仿真评估', d: '动作 L1/DTW + 仿真回放；仿真只做回归，不做唯一判据。', out: '离线指标报告' },
      { n: '08', t: '真机 A/B 与灰度', d: '同工位、同物料、同班次对比；影子模式先跑不接管，观察 24h。', out: 'A/B 报告 + 上线决策' },
      { n: '09', t: '失败回流', d: '每周聚类 Top-5 失败模式，定向补数据；坏例比好例更值钱。', out: '周迭代日志' }
    ],
    tips: [
      { t: '多样性 > 数量', d: '20 条覆盖 10 种位姿，优于 200 条同一姿态。' },
      { t: '语言改写 ×10', d: '同一任务写 10 种说法，指令泛化立刻变好，成本几乎为零。' },
      { t: '动作块（chunk）', d: '一次预测 16–50 步，降低推理频率，是实时性的第一杠杆。' },
      { t: '共训防遗忘', d: '新任务数据与基座数据按 1:1 混合，避免灾难性遗忘。' },
      { t: '失败样本 20–30%', d: '只学好例的模型不会恢复，失败恢复能力靠坏例。' },
      { t: '固定视角再扩展', d: '先把一个视角做到 95%，再加腕部相机，否则调不动。' }
    ]
  },

  /* ---------------------------------------------------------------- 数据 ---- */
  dataMethods: [
    {
      name: '主从遥操作', en: 'Teleoperation', cost: 4, scale: 2, quality: 5, gap: '低',
      how: '操作员用主臂/VR/手柄带动从臂，同步记录图像、关节、力/触觉。',
      good: '动作真值最准、含力觉，直接可训', bad: '人力成本高、速度慢、操作员水平影响大',
      fit: '精细操作、装配、灵巧手'
    },
    {
      name: '动捕重定向', en: 'Mocap Retargeting', cost: 3, scale: 3, quality: 4, gap: '中',
      how: '光学/惯性动捕采集人体动作，重定向到机器人骨架。',
      good: '全身动作自然、无接触、可批量', bad: '手部与接触力缺失，重定向误差',
      fit: '行走、全身动作、舞蹈/表演'
    },
    {
      name: '手持夹爪（UMI 类）', en: 'Handheld Gripper', cost: 2, scale: 4, quality: 4, gap: '中',
      how: '人手拿夹爪在真实场景里操作，鱼眼相机记录，事后对齐到机器人。',
      good: '低成本、场景真实、采集快 5–10×', bad: '无本体动力学，需域对齐',
      fit: '抓取放置、桌面操作'
    },
    {
      name: '人类第一视角视频', en: 'Egocentric Video', cost: 1, scale: 5, quality: 2, gap: '高',
      how: '头戴/眼镜相机记录日常操作，如 Ego4D、EgoDex。',
      good: '海量、便宜、场景多样', bad: '无动作标签，需逆动力学/重定向',
      fit: '预训练、语义先验'
    },
    {
      name: '网络视频', en: 'Web Video', cost: 1, scale: 5, quality: 1, gap: '极高',
      how: 'YouTube/短视频里的操作视频，弱监督或自监督。',
      good: '规模无限、覆盖长尾', bad: '视角/本体/动作全不对齐，信号极弱',
      fit: '世界模型预训练、常识'
    },
    {
      name: '仿真 + 域随机化', en: 'Sim + DR', cost: 2, scale: 5, quality: 3, gap: '高',
      how: 'Isaac Sim / MuJoCo / Genesis 里批量生成，随机光照、材质、物理参数。',
      good: '无限量、带完美真值、可并行', bad: 'sim2real gap，接触/摩擦最难迁移',
      fit: '预训练、抓取、RL 策略'
    },
    {
      name: '生成式合成', en: 'Generative', cost: 2, scale: 5, quality: 3, gap: '中高',
      how: 'MimicGen 放大示教、数字孪生换材质、世界模型生成轨迹。',
      good: '把 50 条示教放大到 5000 条', bad: '误差会被放大，可能学到幻觉',
      fit: '数据放大、长尾补全'
    },
    {
      name: '真机自主 + 失败数据', en: 'Autonomous', cost: 3, scale: 4, quality: 4, gap: '—',
      how: '让模型自己跑，记录成功与失败，人工只做筛选与标注。',
      good: '分布最真实，覆盖模型自己的失败模式', bad: '需要安全兜底，前期成功率低',
      fit: '上线后持续迭代'
    },
    {
      name: '众包远程操作', en: 'Paid Teleop', cost: 5, scale: 5, quality: 4, gap: '低',
      how: '雇佣远程操作员在真实场景中长期操作（1X 的保姆模式）。',
      good: '边服务边产数据，商业与数据合一', bad: '组织成本高、合规与隐私复杂',
      fit: '家庭/服务场景的冷启动'
    }
  ],

  /* ---------------------------------------------------------------- 评测 ---- */
  scores: [
    { model: 'Octo', bench: 'SimplerEnv', value: 11.0, raw: null, unit: '%', setting: '视觉匹配', src: 'library/vla/octo.html', date: '2025', conf: 'mid' },
    { model: 'OpenVLA', bench: 'SimplerEnv', value: 34.3, raw: null, unit: '%', setting: '视觉匹配', src: 'library/vla/openvla.html', date: '2025', conf: 'mid' },
    { model: 'RT-2-X', bench: 'SimplerEnv', value: 46.3, raw: null, unit: '%', setting: '视觉匹配', src: 'library/vla/rt2.html', date: '2025', conf: 'mid' },
    { model: 'π0', bench: 'SimplerEnv', value: 71.4, raw: null, unit: '%', setting: '视觉匹配 · PI 口径', src: 'library/vla/pi0.html', date: '2025', conf: 'warn' },
    { model: 'CogACT', bench: 'SimplerEnv', value: 74.8, raw: null, unit: '%', setting: '视觉匹配 · 核查确认', src: 'library/vla/cogact.html', date: '2025', conf: 'high' },
    { model: 'MemoryVLA', bench: 'SimplerEnv', value: 77.7, raw: null, unit: '%', setting: '视觉匹配', src: 'library/vla/memoryvla.html', date: '2025', conf: 'mid' },
    { model: 'OpenVLA', bench: 'SimplerEnv', value: null, raw: '1.0–4.2', unit: '%', setting: '真机 · 近乎归零', src: 'library/vla/openvla.html', date: '2025', conf: 'mid' },
    { model: 'π0', bench: 'SimplerEnv', value: 68.4, raw: null, unit: '%', setting: '真机 · PI 口径', src: 'library/vla/pi0.html', date: '2025', conf: 'warn' },
    { model: 'Octo', bench: 'LIBERO', value: null, raw: '~75.1', unit: '%', setting: '4 套件', src: 'library/vla/octo.html', date: '2025', conf: 'mid' },
    { model: 'OpenVLA', bench: 'LIBERO', value: 75.9, raw: null, unit: '%', setting: '4 套件', src: 'library/vla/openvla.html', date: '2025', conf: 'mid' },
    { model: 'π0-FAST', bench: 'LIBERO', value: 85.0, raw: null, unit: '%', setting: '额外本体感知+腕部相机', src: 'library/vla/pi0-fast.html', date: '2025', conf: 'warn' },
    { model: 'OpenVLA-OFT', bench: 'LIBERO', value: null, raw: '95.3–97.1', unit: '%', setting: '发表时 SOTA', src: 'library/vla/openvla-oft.html', date: '2025', conf: 'mid' },
    { model: 'MemoryVLA', bench: 'LIBERO', value: 96.5, raw: null, unit: '%', setting: '5 套件', src: 'library/vla/memoryvla.html', date: '2025', conf: 'mid' },
    { model: 'Qwen-VLA', bench: 'LIBERO', value: 97.9, raw: null, unit: '%', setting: '厂商自评', src: 'library/vla/qwen-vla.html', date: '2025', conf: 'warn' },
    { model: 'π0', bench: 'CALVIN', value: null, raw: '3.509 (avg-len)', unit: '%', setting: 'ABC→D · 复现口径偏差', src: 'library/vla/pi0.html', date: '2025', conf: 'warn' },
    { model: 'GR00T N1.5', bench: 'RoboCasa', value: 20.0, raw: null, unit: '%', setting: '官方 multitask · 核查', src: 'library/vla/groot-n1.html', date: '2025', conf: 'high' },
    { model: 'π0.5', bench: 'RoboCasa', value: 16.9, raw: null, unit: '%', setting: '官方 multitask · 核查', src: 'library/vla/pi05.html', date: '2025', conf: 'high' },
    { model: 'π0', bench: 'RoboCasa', value: 14.8, raw: null, unit: '%', setting: '官方 multitask · 核查', src: 'library/vla/pi0.html', date: '2025', conf: 'high' },
    { model: 'Diffusion Policy', bench: 'RoboCasa', value: 6.1, raw: null, unit: '%', setting: '官方 multitask · 核查', src: 'library/vla/diffusion-policy.html', date: '2025', conf: 'high' },
    { model: 'GR00T N1.5', bench: 'RoboCasa', value: 47.5, raw: null, unit: '%', setting: '30-demo 低数据 · 厂商自评', src: 'library/vla/groot-n1.html', date: '2025', conf: 'warn' },
    { model: 'GR00T N1', bench: 'RoboCasa', value: 17.4, raw: null, unit: '%', setting: '30-demo · 厂商自评', src: 'library/vla/groot-n1.html', date: '2025', conf: 'warn' },
    { model: 'π0', bench: 'RoboTwin', value: 64.9, raw: null, unit: '%', setting: '2.0 Easy(clean) · 提出方自评', src: 'library/vla/pi0.html', date: '2025', conf: 'warn' },
    { model: 'RDT', bench: 'RoboTwin', value: 47.8, raw: null, unit: '%', setting: '2.0 Easy · 提出方自评', src: 'library/vla/rdt-1b.html', date: '2025', conf: 'warn' },
    { model: 'ACT', bench: 'RoboTwin', value: 9.4, raw: null, unit: '%', setting: '2.0 Easy · 提出方自评', src: 'library/vla/benchmarks.html', date: '2025', conf: 'warn' },
    { model: 'π0.5', bench: 'RoboChallenge', value: 43.7, raw: null, unit: '%', setting: 'task-specific · 维护方统评', src: 'library/vla/pi05.html', date: '2025', conf: 'mid' },
    { model: 'π0', bench: 'RoboChallenge', value: 28.3, raw: null, unit: '%', setting: 'task-specific · 维护方统评', src: 'library/vla/pi0.html', date: '2025', conf: 'mid' },
    { model: 'CogACT', bench: 'RoboChallenge', value: 11.7, raw: null, unit: '%', setting: 'task-specific · 维护方统评', src: 'library/vla/cogact.html', date: '2025', conf: 'mid' }
  ],
  benchmarks: [
    { name: 'SimplerEnv', group: '仿真操作', org: '伯克利等', metric: '成功率（real-to-sim 代理）', why: '把真机策略直接放进仿真，用视觉匹配还原真机成功率', note: 'Google Robot / WidowX 两套，不可混算', year: '2024' , url: 'https://github.com/simpler-env/SimplerEnv' },
    { name: 'LIBERO', group: '仿真操作', org: 'UT Austin 等', metric: '平均成功率', why: '130 个语言任务，解耦空间/物体/目标/长程四类迁移', note: '4 套件 vs 5 套件口径不同', year: '2023' , url: 'https://github.com/Lifelong-Robot-Learning/LIBERO' },
    { name: 'CALVIN', group: '仿真操作', org: '弗莱堡大学', metric: '平均链长 avg-len / 5', why: '长程语言链，连续完成 5 个子目标', note: 'ABC→D 才是零样本迁移', year: '2022' , url: 'https://github.com/mees/calvin' },
    { name: 'RoboCasa', group: '仿真操作', org: 'UT Austin / NVIDIA', metric: '成功率（seen/unseen）', why: '大规模厨房，考长程组合与场景泛化', note: '四种口径，最易误读', year: '2024' , url: 'https://robocasa.ai' },
    { name: 'ManiSkill', group: '仿真操作', org: 'UCSD', metric: '成功率 / 吞吐', why: 'GPU 并行物理仿真，训练与评测同栈', note: '适合大规模 RL', year: '2023' , url: 'https://github.com/mani-skill/ManiSkill' },
    { name: 'RLBench', group: '仿真操作', org: '帝国理工', metric: '成功率（100 任务）', why: '每任务 100 条示教，少样本学习标准', note: '任务定义清晰、复现性好', year: '2020' , url: 'https://github.com/stepjam/RLBench' },
    { name: 'MetaWorld', group: '仿真操作', org: '斯坦福', metric: '成功率（50 任务）', why: '元学习与多任务基线，轻量', note: '常作 sanity check', year: '2019' , url: 'https://github.com/Farama-Foundation/Metaworld' },
    { name: 'RoboTwin', group: '双臂/人形', org: '上海 AI Lab 等', metric: '成功率（双臂协同）', why: '双臂协调 + 生成式数据，贴近真实产线', note: '2.0 增加更多本体', year: '2024' , url: 'https://robotwin-platform.github.io' },
    { name: 'HumanoidBench', group: '双臂/人形', org: 'NYU 等', metric: '回报 / 成功率', why: '高维人形全身控制，27 个任务', note: 'RL 友好', year: '2024' , url: 'https://humanoid-bench.github.io' },
    { name: 'BEHAVIOR-1K', group: '双臂/人形', org: '斯坦福', metric: 'Q-score（1000 任务）', why: '家务长程任务，含可交互物体与物理', note: '重仿真、算力要求高', year: '2024' , url: 'https://behavior.stanford.edu/challenge' },
    { name: 'RoboArena', group: '真机评测', org: '伯克利等', metric: '成对偏好 Elo', why: '众包双盲对比，绕开“绝对分数不可比”', note: '当前最接近评测共识的形态', year: '2025' , url: 'https://robo-arena.github.io' },
    { name: 'RoboChallenge', group: '真机评测', org: '云托管平台', metric: '真机成功率', why: '统一硬件与场景，远程提交策略', note: '降低真机复现门槛', year: '2025' , url: 'https://robochallenge.ai' },
    { name: 'AgiBot World Challenge', group: '真机评测', org: '智元 / 上海 AI Lab', metric: '真机成功率 / 榜单', why: '百万级真机数据集配套赛事', note: '国内生态代表性最强', year: '2025' , url: 'https://agibot-world.com' },
    { name: 'Open X-Embodiment', group: '真机评测', org: 'Google 等 20+ 机构', metric: '跨本体迁移成功率', why: '60+ 数据集统一格式，RT-X 跨本体训练', note: '更像“数据集联盟”', year: '2023' , url: 'https://robotics-transformer-x.github.io' },
    { name: 'DROID', group: '真机评测', org: '斯坦福等', metric: '成功率（多场景）', why: '76k 条多机构真机轨迹，场景多样', note: '数据质量参差需过滤', year: '2024' , url: 'https://droid-dataset.github.io' },
    { name: 'ERQA', group: '具身推理', org: 'Embodied Reasoning', metric: '多选准确率', why: '空间/因果/可供性推理，测“想不想得明白”', note: '不测执行', year: '2025' , url: 'https://github.com/embodiedreasoning/ERQA' },
    { name: 'RoboVQA', group: '具身推理', org: 'Google', metric: 'VQA 准确率', why: '长程视频问答，考时序理解', note: '需人工标注', year: '2023' , url: 'https://robovqa.github.io' },
    { name: 'VLABench', group: '具身推理', org: '上海 AI Lab', metric: '成功率 + 推理准确率', why: '语言条件的长程操作，双轨评分', note: '任务设计贴近真实', year: '2024' , url: 'https://vlabench.github.io' },
    { name: 'EmbodiedBench', group: '具身推理', org: '多机构', metric: '任务成功率', why: '多环境统一接口，评测 VLM 的具身决策', note: '偏高层决策', year: '2025' , url: 'https://embodiedbench.github.io' },
    { name: 'VLN-CE / R2R', group: '导航', org: '多机构', metric: 'SR / SPL', why: '连续环境视觉语言导航，经典基准', note: '仿真到真机仍有 gap', year: '2020' , url: 'https://github.com/jacobkrantz/VLN-CE' },
    { name: 'WorldModelBench', group: '世界模型', org: '多机构', metric: '三轴人工评分', why: '视频生成的物理/常识/指令一致性', note: '主观性强', year: '2025', url: 'https://worldmodelbench-team.github.io' },
  ],

  benchRules: [
    '先看口径再看分数：同模型在不同 split / 输入模态下可差 20+ 个百分点。',
    '一律标注来源：✅ 一手/第三方复现，⚠️ 厂商自评，🟡 待核。',
    '真机 > 仿真 > 离线：仿真分数只用于回归，不用于对外宣称。',
    '成对比较优于绝对分数：RoboArena 式双盲偏好更接近真实可用性。',
    '看失败模式：同等 SR 下，失败是否可恢复、是否安全，比数字更重要。'
  ],

  /* ---------------------------------------------------------------- 课程 ---- */
  courses: [
    { name: 'CS 224R · Deep Reinforcement Learning', org: 'Stanford', kind: '课程', lang: 'EN', note: '策略学习地基，含机器人控制案例', url: 'https://cs224r.stanford.edu/' },
    { name: 'CS 223A · Introduction to Robotics', org: 'Stanford', kind: '课程', lang: 'EN', note: '运动学/动力学/控制，具身前置课', url: 'https://cs.stanford.edu/' },
    { name: 'CS 285 · Deep Reinforcement Learning', org: 'Berkeley', kind: '课程', lang: 'EN', note: '公开视频齐全，适合系统入门', url: 'https://rail.eecs.berkeley.edu/deeprlcourse/' },
    { name: 'CS 287 · Advanced Robotics', org: 'Berkeley', kind: '课程', lang: 'EN', note: 'RL + 机器人，偏研究前沿', url: 'https://people.eecs.berkeley.edu/~pabbeel/cs287-fa19/' },
    { name: '16-831 · Introduction to Robot Learning', org: 'CMU', kind: '课程', lang: 'EN', note: '模仿学习与 VLA 的系统课', url: 'https://16-831.github.io/' },
    { name: '6.4210 · Robotic Manipulation', org: 'MIT', kind: '课程', lang: 'EN', note: '操作理论最扎实的一门，含 Drake', url: 'https://manipulation.csail.mit.edu/' },
    { name: '6.832 · Underactuated Robotics', org: 'MIT', kind: '课程', lang: 'EN', note: '欠驱动与动态行走，人形必读', url: 'https://underactuated.mit.edu/' },
    { name: 'Robot Dynamics', org: 'ETH Zürich', kind: '课程', lang: 'EN', note: '腿足动力学与优化控制', url: 'https://rsl.ethz.ch/education-students/lectures.html' },
    { name: '智能机器人 / 具身智能方向课群', org: '清华 / 北大 / 上交 / 浙大', kind: '课程', lang: 'ZH', note: '各校每年调整，以当年课表与公开讲座为准', url: '' },
    { name: 'dive-into-embodied-ai（Datawhale）', org: '开源社区', kind: '开源教程', lang: 'ZH', note: '中文具身智能学习路线 + LeRobot 实操', url: 'https://github.com/datawhalechina/dive-into-embodied-ai' },
    { name: '具身星图 Embodied AI Atlas', org: '社区', kind: '开源教程', lang: 'ZH', note: 'VLA/WAM 论文细读 + 基准 + 生态，更新勤', url: 'https://zhuyun97.github.io/embodied-ai-learning/' },
    { name: 'SO-ARM 具身智能入门课程', org: 'Seeed Studio', kind: '开源课程', lang: 'ZH/EN', note: '百元级机械臂从装到训的完整路径', url: 'https://wiki.seeedstudio.com/cn/robotics/soarm_physical_ai_course_introduction/' },
    { name: 'LeRobot', org: 'Hugging Face', kind: '开源框架', lang: 'EN', note: '数据格式、训练脚本、硬件方案的事实标准', url: 'https://github.com/huggingface/lerobot' },
    { name: 'openpi', org: 'Physical Intelligence', kind: '开源权重', lang: 'EN', note: 'π0/π0.5 官方实现与 checkpoint', url: 'https://github.com/Physical-Intelligence/openpi' },
    { name: 'Isaac-GR00T', org: 'NVIDIA', kind: '开源权重', lang: 'EN', note: 'GR00T 训练/微调/部署一条龙', url: 'https://github.com/NVIDIA/Isaac-GR00T' },
    { name: 'OpenVLA / OpenVLA-OFT', org: '斯坦福等', kind: '开源权重', lang: 'EN', note: '最容易被复现的 7B VLA 基线', url: 'https://github.com/openvla/openvla' },
    { name: 'Mobile ALOHA / ACT', org: '斯坦福', kind: '开源代码', lang: 'EN', note: '低成本双臂遥操作与模仿学习经典', url: 'https://mobile-aloha.github.io/' },
    { name: 'Diffusion Policy', org: '哥伦比亚/ MIT', kind: '开源代码', lang: 'EN', note: '连续动作生成的奠基工作', url: 'https://diffusion-policy.cs.columbia.edu/' },
    { name: 'RoboTwin / ManiSkill / RoboCasa', org: '开源社区', kind: '仿真环境', lang: 'EN', note: '训练与评测同栈，适合做基线', url: '' },
    { name: 'Isaac Sim / MuJoCo MJX / Genesis', org: 'NVIDIA / Google / 社区', kind: '仿真引擎', lang: 'EN', note: '合成数据与大规模并行的三条路线', url: '' },
    { name: 'Open X-Embodiment / DROID / AgiBot World', org: '多机构', kind: '开放数据集', lang: 'EN/ZH', note: '跨本体、多场景的真机数据底座', url: '' },
    { name: 'Awesome-Embodied-AI / VLA-Handbook', org: '社区', kind: '资料索引', lang: 'EN', note: '论文与项目索引，适合追更', url: 'https://github.com/TianxingChen/Embodied-AI-Guide' }
  ],

  /* ---------------------------------------------------------------- 落地 ---- */
  roadmap: {
    scenario: [
      { t: '先选“高频、低容错、结构化”的任务', d: '料箱搬运、上下料、螺丝锁付、质检上下件。不要从叠衣服开始。', check: '该任务每天重复 ≥ 200 次，人工成本可量化' },
      { t: '工位光照与背景改造', d: '500–1000 lux、无频闪、无强反光；桌面用哑光纯色，避免纹理干扰视觉编码。', check: '连续 10 帧图像直方图差异 < 5%' },
      { t: '相机布置与标定', d: '眼在手外 1 台 + 腕部 1 台起步；手眼标定重投影误差 < 1px，每周复标。', check: '标定板 20 点位误差 < 1mm' },
      { t: '物料与供料标准化', d: '固定来料姿态、料框定位销、防呆；把“找东西”从任务里删掉。', check: '来料位姿标准差 < 5mm' },
      { t: '算力与网络', d: '工位旁放边缘工作站（单卡 24–48G），千兆有线；云端只做规划与复盘。', check: 'P95 推理延迟 < 100ms，丢包 < 0.1%' },
      { t: '安全与降级', d: '力矩限幅、急停、安全光幕；断网/超时自动进入安全停或保守策略。', check: '急停响应 < 200ms，断网 3s 内安全停' },
      { t: '数据工位与时间同步', d: '双相机 + 关节 + 力/触觉 + 动作日志统一时间戳（PTP），rosbag2/MCAP 落盘。', check: '跨模态时间偏差 < 10ms' },
      { t: '评估工位', d: '与生产工位隔离的 A/B 台，同样的物料与节拍，用于每周回归。', check: '每周 ≥ 20 trials/任务' },
      { t: '运营 SOP', d: '异常分级、人工接管话术、班次交接、故障码字典。', check: '一线人员 10 分钟可上手接管' }
    ],
    training: [
      { t: '数据配比', d: '新任务 : 基座 = 1:1 起步；失败样本占 20–30%；每个位姿至少 3 条。' },
      { t: 'LoRA 优先', d: '500 条以下只训 LoRA（r=16–64），全参微调容易过拟合且贵。' },
      { t: '动作块与频率', d: 'chunk 16–50，执行端插值；高频控制交给底层 PD/阻抗控制。' },
      { t: '多视角与本体感知', d: '先单视角到 95%，再加腕部与关节状态，避免一次改太多变量。' },
      { t: '课程学习', d: '从“大目标、慢速、无干扰”到“小目标、快速、有干扰”，逐级加难度。' },
      { t: '评估闭环', d: '离线 L1/DTW → 仿真回放 → 真机 20 trials，三级门禁都过才上线。' }
    ],
    model: [
      { t: '量化', d: 'FP8/INT8（AWQ 或 TensorRT-LLM），精度损失 < 1%，延迟降 30–50%。' },
      { t: '蒸馏动作头', d: '扩散 10 步 → 1–4 步，或用 flow matching 的少步采样。' },
      { t: '视觉 token 压缩', d: '池化/查询式压缩到 64–256 token，编码耗时降一半以上。' },
      { t: '模型级联', d: '小模型常态执行，置信度低时升级到大模型；用不确定性做路由。' },
      { t: '异步推理', d: '推理与执行解耦，维护动作队列；配合 RTC/action blending 防跳变。' },
      { t: 'KV/指令缓存', d: '固定指令与场景先验预计算，减少重复编码。' },
      { t: '双系统分层', d: 'System 2（云端/低频）做拆解，System 1（端侧/高频）做执行。' },
      { t: '编译优化', d: 'TensorRT/ONNX Runtime + CUDA Graph + 固定 shape + 零拷贝。' }
    ],
    issues: [
      {
        s: '推理延迟抖动，P99 远超 P50', cause: 'GPU 被其他进程抢占、热降频、显存碎片、CPU 预处理阻塞',
        fix: '独占 GPU + 锁频 + 实时内核；预处理搬上 GPU；固定 batch/shape；看门狗监控 P99', kpi: 'P99 ≤ 1.5 × P50'
      },
      {
        s: '动作在 chunk 边界跳变、抖动', cause: '相邻动作块不连续、无时间集成、滤波缺失',
        fix: 'action blending / temporal ensemble；二阶低通；速度与加速度限幅；RTC 对齐', kpi: 'jerk 峰值下降 50%'
      },
      {
        s: '相机掉帧、多模态时间戳漂移', cause: 'USB 带宽争抢、无硬件触发、软件时间戳',
        fix: 'GigE/工业相机 + 硬件触发；PTP 同步；环形缓冲 + 丢帧补偿', kpi: '跨模态偏差 < 10ms'
      },
      {
        s: '远程推理断连导致任务中断', cause: '公网/Wi-Fi 抖动、无本地兜底',
        fix: '本地小模型兜底；断线保持 + 重连状态机；双通道（有线 + 5G）', kpi: '断网 3s 内安全降级'
      },
      {
        s: '长时运行后成功率缓慢下降', cause: '场景漂移（物料批次、光照、磨损）、模型无在线更新',
        fix: '漂移监控（特征分布/成功率滑窗）；影子模式；每周数据回流', kpi: '周成功率波动 < 2%'
      },
      {
        s: '内存/句柄泄漏，跑 48h 后崩溃', cause: 'Python 侧缓存、日志无限增长、第三方库泄漏',
        fix: '资源看门狗 + 定时软重启；日志轮转；核心链路用 C++/Rust 重写', kpi: '72h 无重启'
      },
      {
        s: '安全停机误触发，影响节拍', cause: '碰撞阈值过紧、滤波不足、标定漂移',
        fix: '分级阈值 + 迟滞（hysteresis）；振动抑制；标定周期化', kpi: '误触发 < 1 次/班'
      },
      {
        s: '多机协同时序错乱', cause: '各机时钟不同步、调度无全局视图',
        fix: '统一 PTP 时钟；集中调度器；任务租约与超时回收', kpi: '协同时序偏差 < 20ms'
      }
    ],
    plan: [
      { w: 'W1–W2', t: '选场景 + 基线复现', d: '选定 1 个工位，跑通开源基座（π0/GR00T/OpenVLA）的零样本基线', gate: '基线 SR 有数，失败模式清单 ≥ 10 条' },
      { w: 'W3–W4', t: '搭采集工位 + 首批数据', d: '标定、同步、采 200–300 条示教，含 20% 失败样本', gate: '数据卡齐备，跨模态偏差 < 10ms' },
      { w: 'W5–W6', t: '微调 + 离线评估', d: 'LoRA 微调，离线 L1/DTW + 仿真回放筛选 3 个候选', gate: '离线指标优于基线 20%' },
      { w: 'W7–W8', t: '真机 A/B', d: '同工位 20 trials × 3 候选，双盲评分', gate: 'SR ≥ 85%，千次干预 ≤ 10' },
      { w: 'W9–W10', t: '实时性优化', d: '量化、蒸馏动作头、异步推理、TensorRT', gate: 'P95 < 100ms，jerk 降 50%' },
      { w: 'W11–W12', t: '稳定性压测 + 复盘', d: '72h 连续跑，故障注入（断网/断相机/急停）', gate: 'MTBF > 24h，恢复 < 5min' }
    ]
  },

  /* ---------------------------------------------------------------- 维护 ---- */
  changelog: [
    { v: '2026.12.30', date: '2026-12-31', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.29', date: '2026-12-30', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.28', date: '2026-12-29', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.27', date: '2026-12-28', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.26', date: '2026-12-27', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.25', date: '2026-12-26', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.24', date: '2026-12-25', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.23', date: '2026-12-24', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.22', date: '2026-12-23', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.21', date: '2026-12-22', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.20', date: '2026-12-21', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.19', date: '2026-12-20', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.18', date: '2026-12-19', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.17', date: '2026-12-18', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.16', date: '2026-12-17', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.15', date: '2026-12-16', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.14', date: '2026-12-15', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.13', date: '2026-12-14', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.12', date: '2026-12-13', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.11', date: '2026-12-12', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.10', date: '2026-12-11', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.9', date: '2026-12-10', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.8', date: '2026-12-09', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.7', date: '2026-12-08', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.6', date: '2026-12-07', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.5', date: '2026-12-06', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.4', date: '2026-12-05', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.3', date: '2026-12-04', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.2', date: '2026-12-03', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    { v: '2026.12.1', date: '2026-12-02', tag: '维护', items: ['每日流水线自动更新版本、快照日期与复核日期'] },
    {
      v: '2026.11.51', date: '2026-11-30', tag: '数据',
      items: [
        '小红书账号2同步完成：117 关注、46 条具身/AI/设计收藏（第一个号）',
        '新增 17 个具身博主到抓取列表，卡片 URL 带 xsec_token',
        '小红书正文改为登录态抓取（图片笔记只有标题与标签）'
      ]
    },
    {
      v: '2026.11.50', date: '2026-11-30', tag: '界面',
      items: ['移除页底「相关章节」卡片，只保留上一页/下一页；页脚维持一行']
    },
    {
      v: '2026.11.49', date: '2026-11-30', tag: '界面',
      items: [
        '页脚收成一行：品牌 · 版本 · 更新日 · 维护说明',
        '侧栏快照卡改为单行，移除重复的更新日/复核日/企业数/检查按钮',
        '删除重复免责声明，保留“研究快照”一处'
      ]
    },
    {
      v: '2026.11.48', date: '2026-11-30', tag: '3D',
      items: [
        '空间加入 HUD 四角框、边缘刻度与节点/连边读数',
        '连线上加入流动光点，方向可读；概念外圈按吸收卡数量生成琥珀刻度环',
        '地面雷达扫描扇区缓慢旋转；进入时节点从中心汇聚（开机动画）',
        '首页预览同步：扫描环、流动点、刻度、HUD、汇聚动画'
      ]
    },
    {
      v: '2026.11.47', date: '2026-11-30', tag: '3D',
      items: [
        '首页新增「全息知识空间」：懒加载 Three.js，拖动旋转、点击进入',
        '视觉改为贾维斯式：单色青 + 琥珀强调、线框球壳、双光环、粒子、脉冲扫描',
        '空间页统一色板与发光，减少彩虹色；节点保留球/八面体/二十面体语义'
      ]
    },
    {
      v: '2026.11.46', date: '2026-11-30', tag: '3D',
      items: [
        '新增「空间」页：站点级 3D 概念空间（6 领域 → 页面 → 32 概念 + 对照边）',
        'Three.js 本地内置、仅此页懒加载；程序化几何、无外部模型/贴图',
        '交互：拖动旋转、滚轮缩放、悬停、点击飞行、搜索直达、选中聚焦（光环+压暗）',
        '右侧详情栏与画布分离；自动 fit、标签避让、2D 回退'
      ]
    },
    {
      v: '2026.11.45', date: '2026-11-30', tag: '知识库',
      items: [
        '侧栏只显示当前大类（顶栏负责跨大类），减少重复',
        '微信读书重新登录：抓到 26 篇新公众号文章（本地共 72），feed 已刷新',
        '新增吸收队列/合并脚本；每天 09:20 自动生成吸收卡（锚点/差异/归因/可迁移）',
        '解读队列 64 条待处理（08:40 自动）'
      ]
    },
    {
      v: '2026.11.44', date: '2026-11-30', tag: '修复',
      items: [
        '修复筛选后卡片不可见：动态插入的 .reveal 未被观察，停在 opacity:0',
        '新增 MutationObserver 托管所有新插入的 reveal 节点；全站 8 页实测 0 隐藏',
        '概念分类/解读分类现在真正可见（此前只生成了 DOM）'
      ]
    },
    {
      v: '2026.11.43', date: '2026-11-30', tag: '知识库',
      items: [
        '概念库页头新增「打开思维导图」入口；支持 ?view=map 直接打开',
        '静态资源加版本号（?v=），避免旧 JS/CSS 缓存导致按钮无效',
        '导图节点可点回概念卡'
      ]
    },
    {
      v: '2026.11.42', date: '2026-11-30', tag: '知识库',
      items: [
        '修复概念库分类筛选无反馈：显示“显示 N / 32”并自动滚到结果',
        '修复 hash 定位：概念/解读链接现在会滚到目标卡片',
        '新增「思维导图」视图：中心→6 层→32 概念，对照关系虚线，可点节点',
        '概念卡“N 张吸收卡”可点，直达对应解读'
      ]
    },
    {
      v: '2026.11.41', date: '2026-11-30', tag: '知识库',
      items: [
        '新增「概念库」：32 个核心概念（6 层），含定义/根本问题/对照/代表工作',
        '新增「吸收卡」：锚点/相同/差异/归因/可迁移/证据，先做 5 张（HOG-WAM、Cairn、MERLoc、π0、Helix）',
        '解读卡自动挂吸收卡与概念链接；目录页同步收录'
      ]
    },
    {
      v: '2026.11.40', date: '2026-11-30', tag: '正文',
      items: [
        '新增正文抓取：公众号/Dev.to/arXiv/HF/GitHub/通用页，全文存本地，站点只用摘要',
        '解读队列改用正文摘录（>300 字即入队），本轮新增 27 条基于正文的解读，共 83 条',
        'agents-radar RSS 解析 content:encoded；GitHub 抓 README',
        '知乎被反爬、小红书缺 xsec_token，正文暂不可得（标注限制）'
      ]
    },
    {
      v: '2026.11.39', date: '2026-11-28', tag: '解读',
      items: [
        '一次性清空队列：新增 43 条四问解读，共 51 条',
        '层级收敛为固定分类（感知/表征/控制/数据/评测/系统/交互/基础模型/应用/安全）',
        '接入 agents-radar 的信源：HN / Dev.to / Lobste.rs / agents-radar 简报 / HF 热门模型',
        '按日期查看优化：日期下拉（带条数）+ 前后一天 + 今天'
      ]
    },
    {
      v: '2026.11.38', date: '2026-11-28', tag: '解读',
      items: [
        '新增「解读库」：逐条四问（层级/根本问题/提出什么/改了什么假设）+ 知识点 + 依据/置信度',
        '管道：observe-queue 出队列 → 模型产出 JSON → observe-merge 合并',
        '动态与归档条目加「四问」徽标；当前 8 条解读，队列 43 条'
      ]
    },
    {
      v: '2026.11.37', date: '2026-11-28', tag: '日更',
      items: [
        '日更脚本增加自动 commit + push（经 Clash），公开站随抓取更新',
        '归档库按日期分组（每日表头），新增日期筛选与跳转 chips',
        '今日为手动验证；首次自动运行在明天 08:00'
      ]
    },
    {
      v: '2026.11.36', date: '2026-11-28', tag: '论文',
      items: [
        '恢复站内论文：library/ 重新纳入仓库并公开部署',
        '关闭 github.io 自动外链上游（保留 window.EA_PAPER_BASE 手动开关）',
        '论文页保留来源与作者标注；版权风险由站点承担'
      ]
    },
    {
      v: '2026.11.35', date: '2026-11-28', tag: '修复',
      items: [
        '修复线上论文打不开：搜索（⌘K）与关系图点击绕过改写，直接跳 library/',
        '统一 paperHref 映射 + MutationObserver，覆盖动态插入的链接与 data-href',
        '88 条上游论文 URL 全部实测 200'
      ]
    },
    {
      v: '2026.11.34', date: '2026-11-28', tag: '发布',
      items: [
        'fork 上游 具身星图（howe12/embodied-ai-learning）；上游无 LICENSE，公开版不转载',
        '部署开关：github.io 上论文链接自动改写为上游 /vla/papers/<slug>，本地仍用镜像',
        'library/ 排除出 git（约 13MB），GitHub Pages 仅发布自有内容',
        'SQLite FTS5 全文检索进入日更；新增第一性原理观察区块'
      ]
    },
    {
      v: '2026.11.33', date: '2026-11-28', tag: '检索与观察',
      items: [
        '归档迁 SQLite（FTS5 trigram）：data/archive.db，支持中文全文检索与按渠道过滤',
        '新增「第一性原理观察」：层级分类 / 根本问题 / 提出了什么 / 相对谁改了什么 + 知识点',
        '准备 GitHub Pages：.github/workflows/pages.yml + .nojekyll + .gitignore，已本地提交',
        '日更串联 archive.mjs → archive-db.py sync'
      ]
    },
    {
      v: '2026.11.32', date: '2026-11-28', tag: '信息架构',
      items: [
        '新增「归档库」：抓取条目只增不删，按渠道/来源/关键词检索（JSON 归档，无需数据库）',
        '新增「目录」页：六领域→页面→节的一页全览，顶栏与侧栏均可进入',
        '动态页加「主题观察」：按关键词聚类给出条目数与代表内容，作为理解的第一层',
        '全局字号上调：正文 16.5px、导航/表格/卡片同步放大'
      ]
    },
    {
      v: '2026.11.31', date: '2026-11-28', tag: '信源',
      items: [
        '微信读书公众号改为全量：46 个号全部入 feed（不再关键词过滤）',
        '首页新增「最新收录」区块：公众号/小红书/热点/精选各 3 条，右上直达动态页',
        'index.html 加载 feed.js；动态页仍在 学习 → 动态与解读'
      ]
    },
    {
      v: '2026.11.30', date: '2026-11-28', tag: '信源',
      items: [
        '微信读书公众号跑通：书架 1235 本 / 公众号 46 个，抓到 46 篇最新文章',
        '全量保留在 weread.json，站点按 AI/具身关键词过滤后入 feed（25 条）',
        '修正 cover 接口扁平结构解析；日期留空避免“抓取日”冒充“发布日”'
      ]
    },
    {
      v: '2026.11.29', date: '2026-11-28', tag: '信源',
      items: [
        '微信读书「公众号」接入：书架 MP_WXS_* → /api/mp/cover 取各号最新一篇，增量去重',
        '只存标题/公众号/原文链接，不抓正文（版权）；复用本机扫码 profile，2 秒/号限速',
        '日更脚本串联 weread 抓取；未登录自动跳过'
      ]
    },
    {
      v: '2026.11.28', date: '2026-11-28', tag: '信源',
      items: [
        '小红书改为「关注博主为主 + 关键词兜底」：5 个具身/机器人博主，30 条按作者/点赞结构化',
        '新增 xhs-candidates.json 候选博主（44 个）与 xhs-creators.json 关注列表，均可编辑',
        '关键词相关性收紧（去掉泛“机器人”），过滤置顶重复，抓取 0 模型 token'
      ]
    },
    {
      v: '2026.11.27', date: '2026-11-28', tag: '信源',
      items: [
        '小红书接入脚手架：本机扫码登录一次（持久化 profile），之后无头复用；未登录自动跳过',
        '知乎免登录可用热榜+推荐流；搜索/话题/关注需登录与签名，接口层不可匿名',
        '日更脚本串联 XHS 抓取（浏览器，0 模型 token）；当前 7 渠道 89 条'
      ]
    },
    {
      v: '2026.11.26', date: '2026-11-28', tag: '信源',
      items: [
        '接入知乎热榜（api.zhihu.com 免登录，按具身/AI 关键词过滤），当前 7 渠道 90 条',
        '小红书匿名访问被“安全限制”，需登录+签名，标记待接入',
        'arXiv 复杂 OR 查询限流超时，暂停 arxiv-vla（cs.RO 已覆盖），抓取 0 失败',
        '日更改为 cron 直跑脚本（0 token）；周报改为子代理执行，主会话只收一行'
      ]
    },
    {
      v: '2026.11.25', date: '2026-11-28', tag: '信源',
      items: [
        'AIHOT 改用官方 /api/v1（热点榜+精选），HF 改用 daily_papers API，结构化取数更全',
        '当前 6 渠道 91 条（论文20/社区12/热点10/精选20/模型20/代码12）',
        '记录 AIHOT 的 Agent Skill / MCP / RSS / REST 四种接入；开源版为 MIT（Node24+PG17+Docker）'
      ]
    },
    {
      v: '2026.11.24', date: '2026-11-28', tag: '信源',
      items: [
        'Clash 代理接入（7897）：HF Papers / GitHub Trending / AIHOT 热点榜恢复抓取',
        '新增 AIHOT 热点榜信源；当前 5 渠道 64 条（论文/社区/热点/模型/代码）',
        'fetch-feeds 支持 per-source proxy，失败信源不中断并记录'
      ]
    },
    {
      v: '2026.11.23', date: '2026-11-28', tag: '信源',
      items: [
        '多信源聚合：feeds.js 注册表（arXiv/具身星图/机器之心等，可达启用、被墙标待接入）',
        'scripts/fetch-feeds.mjs 抓取并归一化为 feed.json/feed.js；npm run feed 一键更新',
        '新增「动态与解读」页：渠道分组最新动向 + 框架设计/差异解读（digest.js）',
        '定时任务：每日 08:00 抓取、每周一 09:30 产出解读周报'
      ]
    },
    {
      v: '2026.11.22', date: '2026-11-24', tag: '首页',
      items: [
        '首页新增高密度「一屏总览」四联仪表：核查成绩预览 / 更新动态 / 研究谱系 / 产业分布',
        '全部由数据实时推导，带跳转入口；响应式 4→2→1 列'
      ]
    },
    {
      v: '2026.11.21', date: '2026-11-24', tag: '数据',
      items: [
        '成绩榜填入 27 条真实成绩（SimplerEnv/LIBERO/CALVIN/RoboCasa/RoboTwin/RoboChallenge），全部带口径与来源',
        '可信度三档：5 条核查确认 / 12 条无标注 / 10 条厂商自评或口径受限；范围值保留原文不取单点',
        '成绩→论文/基准的边自动进入关系图；基准页反向关系随之更新'
      ]
    },
    {
      v: '2026.11.20', date: '2026-11-24', tag: '关系',
      items: [
        '新增「关系图」页：204 节点 / 121 边，力导向霓虹图，类型过滤、拖拽、点击跳转',
        '边由数据自动推导：公司→形态、模型→论文/路线、模型/论文→基准，不手写大表',
        '基准页加「谁在测这些基准」反向关系；论文页加「评测于」反向链接'
      ]
    },
    {
      v: '2026.11.19', date: '2026-11-24', tag: 'A版',
      items: [
        'NEON TERMINAL 视觉落地：近黑+青/品红双霓虹、扫描线、HUD 四角括号、霓虹悬停辉光',
        '新增「冷静模式」开关（顶栏）：一键降霓虹/关扫描线/减动效，对冲二阶成本',
        '开场 boot 扫描光带；高密度间距；丰富动效但尊重 prefers-reduced-motion',
        '数据驱动示范：新增 scores 实体 + 成绩榜页（模型×基准×口径×来源×日期），未核验显示待核'
      ]
    },
    {
      v: '2026.11.18', date: '2026-11-24', tag: '视觉',
      items: [
        '引入 Orbitron 显示字体（数字/眉题/编号），离线自动回退等宽，复刻参考站仪表感',
        '全站蓝图网格底纹（顶部渐隐），呼应参考站坐标系背景',
        'KPI 数字悬停辉光、首页 hero 中轴光线，强化“观测站”视觉锚点'
      ]
    },
    {
      v: '2026.11.17', date: '2026-11-24', tag: '层级',
      items: [
        '对照具身星图补层级：VLA/WAM 侧栏新增「论文分组」第三级（离散/连续/分层/新范式等），可点击定位',
        '镜像论文页加「定位」条：领域 / 分组 / 标题 + 框架演进入口，论文不再孤立',
        '技术底座新增「关系索引」表：模型家族 ↔ 代表论文 ↔ 研究路线 ↔ 轨道，跨页关系显式化'
      ]
    },
    {
      v: '2026.11.16', date: '2026-11-23', tag: '设计',
      items: [
        '九个内容页页头加「本页概览」仪表板：关键数 + 分布条（区域/轨道/论文分组/基准/资源）',
        '按视觉审查修复：路线数口径统一为 41、侧栏六领域层级一致、标题与卡片左轴对齐',
        '提升小字对比度（--muted/--faint），表格加斑马纹与行悬停，浅色主题仪表组件修正',
        '卡片单一入口、描述 text-wrap:balance 消除 CJK 孤行；新增返回顶部按钮'
      ]
    },
    {
      v: '2026.11.15', date: '2026-11-23', tag: '设计',
      items: [
        '首页重排：左侧叙事 + 右侧快照面板，版本、复核、论文、企业与最近变更一屏可见',
        '标题与间距收紧：H1 62px、区块 58px、卡片更紧凑，信息密度提升',
        '首页卡片改为 3×2 的紧凑网格，KPI 与图例对齐到同一基线'
      ]
    },
    {
      v: '2026.11.14', date: '2026-11-12', tag: '链接',
      items: [
        '镜像页内链全量归一化：994 条源站链接改为站内镜像（含 papers/rt1 这类别名）',
        '论文表里的「→ 细读」现在直接打开站内正文，不再跳源站',
        '去掉镜像内链的 target=_blank；补上 assets/favicon.svg',
        '全站镜像页本地链接检查：0 条失效'
      ]
    },
    {
      v: '2026.11.13', date: '2026-11-12', tag: '排版',
      items: [
        '修正镜像正文里 h1 被放大到 74px 的问题：源站用 h1 作大节标题，现按 27px 渲染',
        '正文列宽放宽到 920px，表格不再挤在 630px；段落仍保持 76ch 的阅读宽度',
        '标题层级统一为 h1 27 / h2 21 / h3 16，移动端同步缩小',
        '补齐源站组件样式：基准分类卡、公司统计与卡片、筛选按钮、地图占位'
      ]
    },
    {
      v: '2026.11.12', date: '2026-11-12', tag: '路线',
      items: [
        '新增路线页「怎么做到实时」：动作块 / 并行解码 / 量化编译 / 异步流水线 / 少步蒸馏 / 双系统',
        '把 95ms 端到端延迟预算拆成 8 段并可视化，标出每段占比',
        '差异矩阵覆盖加速层、收益、反应性、质量、难度与代表；6 类失败模式',
        '选型、开放问题与 11 篇代表工作；路线总览标记为已展开'
      ]
    },
    {
      v: '2026.11.11', date: '2026-11-12', tag: '路线',
      items: [
        '新增路线页「怎么训练」：行为克隆 / 协同训练 / 仿真预训练 / 在线 RL / 蒸馏 / 世界模型预训练',
        '给出真实配方：表征预训练 → 多源协同 BC → 真机微调 → RL 后训练 → 蒸馏上端',
        '差异矩阵覆盖监督信号、数据来源、是否交互、稳定性、成本、代表、局限',
        '选型、6 类失败模式、开放问题与 12 篇代表工作；路线总览标记为已展开'
      ]
    },
    {
      v: '2026.11.10', date: '2026-11-09', tag: '路线',
      items: [
        '新增路线页「模型怎么组织」：单体 / 双系统 / 分层 / MoE / 记忆',
        '专门拆开「双系统 vs 分层」：一个按频率切，一个按抽象层级切，并给出判断标准',
        '差异矩阵覆盖模型数、推理路径、频率、训练、接口、可解释性、代价',
        '选型、失败模式、开放问题与 12 篇代表工作；路线总览标记为已展开'
      ]
    },
    {
      v: '2026.11.9', date: '2026-11-06', tag: '路线',
      items: [
        '新增一级栏目「路线」：按研究问题组织，不按论文',
        '路线总览：四层模型 + 8 个问题（动作表示、模型组织、训练、数据、实时、泛化、评测、落地）',
        '动作表示页：5 条路线的机制、差异矩阵、选型决策、失败模式、开放问题与 11 篇代表工作',
        '首页与导航扩展到 6 个领域；路线页的论文链接指向站内镜像正文'
      ]
    },
    {
      v: '2026.11.8', date: '2026-11-06', tag: '内容',
      items: [
        'VLA 增加「框架演进」：离散 token → 连续生成 → 混合回归 → 分层双系统 → 后训练，含换代原因与对照表',
        'WAM 增加「框架演进」：三条选择轴 + 六条路线 + 与 VLA 的分工，替换掉重复的路线索引',
        '相关章节与上一页/下一页自动去重，底部不再出现两排同样的卡片',
        '翻页改为细线条，不再与相关章节卡片同款'
      ]
    },
    {
      v: '2026.11.7', date: '2026-11-05', tag: '镜像',
      items: [
        '88 篇 VLA / WAM 论文正文落到站内（library/），不再跳转外站',
        '33 个专题页同步镜像：基准全景、数据集图鉴、模型规格、成绩榜、机器人本体、venue、术语表等',
        '论文页带本站外壳：面包屑、本页目录、上一篇/下一篇、原文链接与快照日期',
        '图片按需下载（63 张本地化，其余回源），全站搜索可直接搜到论文'
      ]
    },
    {
      v: '2026.11.6', date: '2026-11-05', tag: '改版',
      items: [
        '信息架构改为 5 个一级领域：生态 / VLA / WAM / 数据与评测 / 学习',
        'VLA、WAM 独立成栏目，接入 88 篇论文索引（55 + 33，带分组与原文链接）',
        '产业、技术底座、落地合并进「生态」；采集与基准合并进「数据与评测」',
        '数据与训练页拆分：训练流水线并入技术底座，采集方式并入数据与评测'
      ]
    },
    {
      v: '2026.11.5', date: '2026-11-05', tag: '链接',
      items: [
        '本体卡片可点击：跳转到按形态筛选后的企业列表（companies.html?form=…）',
        '模型家族卡片外链到官方项目页或仓库（π0 / GR00T / GO-1 / G0 / Helix / WALL / Cosmos 等）',
        '21 个评测基准全部补上官网或仓库链接，卡片整卡可点',
        '企业页支持形态筛选状态条，可一键清除'
      ]
    },
    {
      v: '2026.11.4', date: '2026-11-05', tag: '补充',
      items: [
        '模型页新增「开源权重清单」12 个：SmolVLA / TinyVLA / Octo / RDT-1B / π0 / GR00T N1.5 / ACT 等',
        '补充每页「相关章节」跳转卡片，正文关键处加入跨页链接',
        '说明此前未收录的原因：原清单按“旗舰家族”口径筛选，未覆盖可下载的小模型与基线'
      ]
    },
    {
      v: '2026.11.3', date: '2026-11-05', tag: '改版',
      items: [
        '站点拆分为 9 个页面：总览 + 企业 / 本体 / 模型 / 数据 / 评测 / 课程 / 落地 / 关于',
        '首页改为章节地图，保留三个判断与关键指标；各章独立 URL，可直接分享',
        '新增跨页搜索（企业名可直达筛选）、上一章 / 下一章、每页独立骨架屏',
        '单文件版下线，改为 npm run pack 打包整站 zip'
      ]
    },
    {
      v: '2026.11.2', date: '2026-11-05', tag: '增强',
      items: [
        '企业卡片整卡可点击，新窗口跳转对应官网；59 家中 57 家提供官方直链（56 条实测 HTTP 200）',
        '未收录公开官网的 2 家（魔法原子、视比特）降级为“搜索官网”，避免指向停售域名',
        '拆分 Covariant / Dexterity 为两条独立档案',
        '校正官网域名：傅利叶 fftai.com、星海图 galaxea-ai.com、蚂蚁灵波 robbyant.com、开普勒 gotokepler.com'
      ]
    },
    {
      v: '2026.11.1', date: '2026-11-05', tag: '首版',
      items: [
        '建立 58 家企业档案（海外 15 / 北京 12 / 上海 9 / 杭州 7 / 深圳 10 / 其他 5）',
        '整理 9 类本体形态、5 级任务阶梯、10 类任务与 4 组验收标准',
        '收录 21 个评测基准、22 门课程与开源资源',
        '给出 90 天落地路线与 8 类运行期问题对策'
      ]
    }
  ],

  sources: [
    { t: '2026 中国具身大模型 TOP30（eNet）', u: 'http://www.enet.com.cn/article/2026/0506/A202605061275528.html' },
    { t: '具身星图 · 评测基准全景', u: 'https://zhuyun97.github.io/embodied-ai-learning/vla/papers/benchmarks' },
    { t: '具身星图 · 生态总览', u: 'https://zhuyun97.github.io/embodied-ai-learning/ecosystem/' },
    { t: 'Datawhale dive-into-embodied-ai', u: 'https://github.com/datawhalechina/dive-into-embodied-ai' },
    { t: 'Seeed · SO-ARM 具身智能入门课程', u: 'https://wiki.seeedstudio.com/cn/robotics/soarm_physical_ai_course_introduction/' },
    { t: '广东人形机器人“十骏”与深圳产业圈（报道）', u: 'https://global.hk01.com/%E4%B8%AD%E5%9B%BD%E8%A7%82%E5%AF%9F/60382263/' }
  ]
};
