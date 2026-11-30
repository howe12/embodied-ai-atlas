(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const items = D.benchmarks || [];
  const groups = [...new Set(items.map((x) => x.group).filter(Boolean))];
  const esc = PixelLedger.esc;
  PixelLedger.init({
    eyebrow: 'EVAL / BENCHMARKS', title: '基准', lead: '21 个基准，按任务与环境分组。读表前先看成功判定与泛化设置，不同基准的分数不可直接横比。',
    stats: [{ n: items.length, label: '基准' }, { n: groups.length, label: '分组' }],
    items, view: 'table',
    filters: groups.map((g) => ({ label: g, test: (x) => x.group === g })),
    search: (x) => [x.name, x.group, x.org, x.metric, x.note, x.why].join(' '),
    placeholder: '搜索基准 / 指标 / 机构',
    columns: ['基准', '分组', '机构', '指标', '年份'],
    row: (x) => `<td><b>${esc(x.name)}</b></td><td>${esc(x.group)}</td><td>${esc(x.org)}</td><td>${esc(x.metric)}</td><td>${esc(x.year)}</td>`,
    detail: (x) => `<p class="en">BENCHMARK / ${esc(x.group)}</p><h1>${esc(x.name)}</h1>
      <p>${esc(x.why)}</p>
      <h4>指标</h4><p>${esc(x.metric)}</p>
      <h4>口径提醒</h4><p>${esc(x.note)}</p>
      <h4>机构 / 年份</h4><p>${esc(x.org)} · ${esc(x.year)}</p>
      <p><a href="${esc(x.url)}" target="_blank" rel="noopener">项目主页 ↗</a></p>`
  });
})();
