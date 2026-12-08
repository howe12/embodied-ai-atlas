(() => {
  PixelShell.mount(null);
  const GROUPS = [
    ['入口与知识', [
      ['index.html','首页','6 个场所像素桌面，从文件夹进入。'],
      ['embodied.html','具身技术','点阵双手 hero + 本体到系统 6 个入口。'],
      ['concepts.html','概念库','32 个概念：定义、根本问题、对照、吸收卡。'],
      ['interpretations.html','解读与吸收','487 条四问：问题、主张、新意、知识。'],
      ['learn.html','学习','四步路径 + 22 条课程与开源资源。'],
      ['today.html','今天 6 分钟','一个概念、一条证据、一个问题；先写再对照。']
    ]],
    ['数据与评测', [
      ['data.html','数据与评测','9 种采法、选择顺序、数据集与基准入口。'],
      ['benchmarks.html','基准','21 个基准：分组、指标、口径。'],
      ['leaderboard.html','成绩榜','27 条模型×基准成绩与条件。']
    ]],
    ['工程与产业', [
      ['capability.html','本体·任务·验收','9 形态、10 任务、L0–L4、四层验收。'],
      ['models.html','技术底座','端/边/云、模型家族、开源权重、训练流水线。'],
      ['playbook.html','落地路线','9 个场景动作、8 类工程问题、12 周计划。'],
      ['companies.html','企业图谱','59 家企业，按区域/形态筛选。']
    ]],
    ['路线与论文', [
      ['routes.html','路线总览','8 个问题、四层模型、41 条路线。'],
      ['route-action.html','动作表示','5 条路线、差异矩阵、选型、失败模式。'],
      ['route-architecture.html','模型组织','单体/双系统/分层/MoE/记忆。'],
      ['route-training.html','怎么训练','6 条路线与真实配方。'],
      ['route-realtime.html','怎么做到实时','延迟预算与 6 条加速路线。'],
      ['vla.html','VLA','55 篇论文、5 条细读路线。'],
      ['wam.html','WAM','33 篇论文、6 条细读路线。'],
      ['deep-read.html','深读样例','π0 / π0.5 / GR00T N1 的 Deep Note 与证据表。'],
      ['graph.html','关系图','公司-形态-模型-论文-基准-路线。']
    ]],
    ['更新与归档', [
      ['feed.html','动态','264 条，默认具身相关。'],
      ['archive.html','归档','1265 条，按日期与渠道检索。']
    ]],
    ['工具', [
      ['concept.html?id=flow-matching','完整概念页（样例）','零基础场景、术语、图、任务卡与自测。'],
      ['space.html','3D 空间','概念与页面放进三维空间。'],
      ['catalog.html','目录','当前页。'],
      ['about.html','更新与维护','数据源、变更记录、来源与免责声明。']
    ]]
  ];
  const list = document.getElementById('catalogList'), count = document.getElementById('catalogCount'), q = document.getElementById('catalogQ');
  function draw() {
    const kw = q.value.trim().toLowerCase();
    let total = 0;
    list.innerHTML = GROUPS.map(([title, items]) => {
      const rows = items.filter(([u, t, d]) => !kw || (t + ' ' + d + ' ' + u).toLowerCase().includes(kw));
      total += rows.length;
      if (!rows.length) return '';
      return `<section class="catalog-group"><h2>${title}</h2><div class="catalog-grid">${rows.map(([u, t, d]) => `<a class="catalog-item" href="${u}"><b>${t}</b><span>${d}</span></a>`).join('')}</div></section>`;
    }).join('');
    count.textContent = `显示 ${total} / 28`;
    if (!total) list.innerHTML = '<p class="empty-pixel">没有匹配的页面。</p>';
  }
  q.addEventListener('input', draw);
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); q.focus(); } });
  draw();
})();
