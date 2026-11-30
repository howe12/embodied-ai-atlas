(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const items = D.scores || [];
  const benches = [...new Set(items.map((x) => x.bench).filter(Boolean))];
  const esc = PixelLedger.esc;
  PixelLedger.init({
    eyebrow: 'EVAL / LEADERBOARD', title: '成绩榜', lead: '27 条模型×基准成绩。分数只在同一基准、同一 setting 下可比；点行看来源。',
    stats: [{ n: items.length, label: '成绩' }, { n: benches.length, label: '基准' }],
    items, view: 'table',
    filters: [],
    selects: [{ label: '基准', options: benches, test: (v, x) => x.bench === v }],
    search: (x) => [x.model, x.bench, x.setting, x.date].join(' '),
    placeholder: '搜索模型 / 基准',
    sort: (a, b) => (b.value ?? -1) - (a.value ?? -1),
    columns: ['模型', '基准', '分数', '条件', '年份'],
    row: (x) => `<td><b>${esc(x.model)}</b></td><td>${esc(x.bench)}</td><td>${x.value != null ? esc(x.value) + esc(x.unit || '') : esc(x.raw || '—')}</td><td>${esc(x.setting)}</td><td>${esc(x.date)}</td>`,
    detail: (x) => `<p class="en">SCORE / ${esc(x.bench)}</p><h1>${esc(x.model)}</h1>
      <p><b>${x.value != null ? esc(x.value) + esc(x.unit || '') : esc(x.raw || '—')}</b> · ${esc(x.setting)}</p>
      <h4>基准</h4><p>${esc(x.bench)}</p>
      <h4>来源</h4><p><a href="${esc(x.src)}">站内来源 ↗</a></p>
      <h4>年份 / 置信</h4><p>${esc(x.date)} · ${esc(x.conf)}</p>`
  });
})();
