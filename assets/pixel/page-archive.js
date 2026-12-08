(() => {
  const A = window.EA_ARCHIVE; if (!A) return;
  PixelShell.mount(null);
  const norm = (d) => {
    if (!d) return '';
    if (/^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10);
    const t = new Date(d);
    return isNaN(t) ? String(d) : t.toISOString().slice(0, 10);
  };
  const items = (A.items || []).map((x) => ({ ...x, date: norm(x.date), firstSeen: norm(x.firstSeen), lastSeen: norm(x.lastSeen) }));
  const chans = [...new Set(items.map((x) => x.channel).filter(Boolean))];
  const dates = [...new Set(items.map((x) => x.date).filter(Boolean))].sort().reverse();
  const esc = PixelLedger.esc;
  PixelLedger.init({
    eyebrow: 'MONITOR / ARCHIVE', title: '归档', lead: `${items.length} 条按日期归档的素材。选一个日期，按渠道筛选；firstSeen / lastSeen 用来看它何时进入视野。`,
    stats: [{ n: items.length, label: '条目' }, { n: dates.length, label: '日期' }, { n: chans.length, label: '渠道' }],
    items, dates,
    filters: chans.map((c) => ({ label: c, test: (x) => x.channel === c })),
    search: (x) => [x.title, x.summary, x.source, x.channel].join(' '),
    placeholder: '搜索标题 / 来源',
    sort: (a, b) => String(b.date).localeCompare(String(a.date)),
    card: (x) => `<span class="tag">${esc(x.channel)} · ${esc(x.source)}</span>
      <h3>${esc(x.title)}</h3><span class="en">${esc(x.date)} · first ${esc(x.firstSeen)} / last ${esc(x.lastSeen)}</span>
      <p class="def">${esc((x.summary || '').slice(0, 150))}</p>`,
    detail: (x) => `<p class="en">${esc(x.channel)} · ${esc(x.source)}</p><h1>${esc(x.title)}</h1>
      <p>${esc(x.summary || '—')}</p>
      <h4>时间</h4><p>${esc(x.date)} · firstSeen ${esc(x.firstSeen)} · lastSeen ${esc(x.lastSeen)}</p>
      <p><a href="${esc(x.url)}" target="_blank" rel="noopener">原文 ↗</a></p>`
  });
})();
