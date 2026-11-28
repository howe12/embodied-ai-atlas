/* 信源注册表：多渠道多平台。新增信源 = 加一条；enabled=false 表示待接入/被墙。
   type: atom(arXiv) / html(列表页) / rss */
window.EA_FEEDS = {
  updatedAt: '2026-11-28',
  sources: [
    { id: 'arxiv-ro', name: 'arXiv cs.RO', channel: '论文', type: 'atom', enabled: true,
      url: 'https://export.arxiv.org/api/query?search_query=cat:cs.RO&sortBy=submittedDate&sortOrder=descending&max_results=15',
      note: '机器人最新预印本，官方 API' },
    { id: 'arxiv-vla', name: 'arXiv VLA/WAM', channel: '论文', type: 'atom', enabled: false,
      url: 'https://export.arxiv.org/api/query?search_query=all:%22vision+language+action%22+OR+all:%22world+model%22+robot&sortBy=submittedDate&sortOrder=descending&max_results=15',
      note: '按关键词检索 VLA/世界模型' },
    { id: 'atlas-daily', name: '具身星图·每日论文', channel: '社区', type: 'html', enabled: true,
      url: 'https://zhuyun97.github.io/embodied-ai-learning/papers/latest',
      note: '人工筛选的每日论文队列' },
    { id: 'atlas-changelog', name: '具身星图·更新', channel: '社区', type: 'html', enabled: true,
      url: 'https://zhuyun97.github.io/embodied-ai-learning/vla/changelog',
      note: '调研站更新日志' },
    { id: 'jqzx', name: '机器之心', channel: '媒体', type: 'html', enabled: true,
      url: 'https://www.jiqizhixin.com/', note: '中文 AI 媒体，首页头条（best-effort）' },
    { id: 'aihot-hot', name: 'AIHOT 热点榜', channel: '热点', type: 'json', parser: 'hot', enabled: true, proxy: true,
      url: 'https://aihot.news/api/v1/hot-topics', note: '事件级热度榜；另有 Skill/MCP/RSS/API',
      agent: { skill: 'https://aihot.news/aihot-skill/README.md', mcp: 'https://aihot.news/agent', api: 'https://aihot.news/openapi-v1.json' } },
    { id: 'aihot-items', name: 'AIHOT 精选', channel: '精选', type: 'json', parser: 'items', enabled: true, proxy: true,
      url: 'https://aihot.news/api/v1/items?window=7d&limit=20', note: '近 7 天精选条目' },
    { id: 'hf-daily', name: 'HuggingFace Daily', channel: '模型', type: 'json', parser: 'hf', enabled: true, proxy: true,
      url: 'https://huggingface.co/api/daily_papers?limit=20', note: 'HF 每日论文 API（经 Clash）' },
    { id: 'gh-trending', name: 'GitHub Trending', channel: '代码', type: 'github', enabled: true, proxy: true,
      url: 'https://github.com/trending', note: 'GitHub 趋势（经 Clash）' },
    { id: 'weread-mp', name: '微信读书·公众号', channel: '公众号', type: 'local', file: 'weread.json', enabled: true,
      note: '书架里的公众号（MP_WXS_*）；全量入 feed', },
    { id: 'zhihu-hot', name: '知乎热榜', channel: '知乎', type: 'json', parser: 'zhihu', enabled: true,
      url: 'https://api.zhihu.com/topstory/hot-lists/total?limit=50', note: '免登录热榜（api.zhihu.com）；按具身/AI 关键词过滤，无匹配取前 5',
      filter: ['机器人', '具身', '人形', '大模型', 'AI', '智能体', '自动驾驶', '机械臂', '芯片', '算力'] },
    { id: 'xhs', name: '小红书', channel: '小红书', type: 'local', file: 'xhs.json', enabled: true,
      note: '复用本机登录 profile（scripts/xhs-login.mjs 扫码一次）；匿名访问被安全限制' },
    { id: 's2', name: 'Semantic Scholar', channel: '论文', type: 'api', enabled: false,
      url: 'https://api.semanticscholar.org/graph/v1/paper/search?query=vision+language+action', note: '限流 429，待申请 key' }
  ]
};
