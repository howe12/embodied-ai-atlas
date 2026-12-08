(() => {
  const F = window.EA_FEED; if (!F) return;
  PixelShell.mount(null);
  const norm = (d) => {
    if (!d) return '';
    if (/^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10);
    const t = new Date(d);
    return isNaN(t) ? String(d) : t.toISOString().slice(0, 10);
  };
  const items = (F.items || []).map((x) => ({ ...x, date: norm(x.date) }));
  const chans = [...new Set(items.map((x) => x.channel).filter(Boolean))];
  const KW = /具身|机器人|人形|机械臂|抓取|操作|遥操作|VLA|WAM|embodied|robot|manipulat|humanoid|locomot|sim-to-real|teleop|grasp/i;
  items.forEach((x) => { x.related = KW.test((x.title || '') + ' ' + (x.summary || '')); });
  const esc = PixelLedger.esc;
  PixelLedger.init({
    eyebrow: 'MONITOR / FEED', title: '动态', lead: `${items.length} 条多源动态：论文、社区、模型、代码、公众号、知乎、小红书。先扫标题，再决定是否深读。`,
    stats: [{ n: items.length, label: '条目' }, { n: chans.length, label: '渠道' }],
    items, limit: 40, initialFilter: '具身相关',
    filters: [{ label: '具身相关', test: (x) => x.related }, ...chans.map((c) => ({ label: c, test: (x) => x.channel === c }))],
    search: (x) => [x.title, x.summary, x.source, x.channel, x.date].join(' '),
    placeholder: '搜索标题 / 摘要 / 来源',
    sort: (a, b) => String(b.date).localeCompare(String(a.date)),
    card: (x) => `<span class="tag">${esc(x.channel)} · ${esc(x.source)}</span>
      <h3>${esc(x.title)}</h3><span class="en">${esc(x.date || '')}</span>
      <p class="def">${esc((x.summary || '').slice(0, 160))}</p>`,
    detail: (x) => `<p class="en">${esc(x.channel)} · ${esc(x.source)} · ${esc(x.date)}</p><h1>${esc(x.title)}</h1>
      <p>${esc(x.summary || '—')}</p>
      <p><a href="${esc(x.url)}" target="_blank" rel="noopener">原文 ↗</a></p>`
  });
  const digest = window.EA_DIGEST || [], ds = document.getElementById('digestSection');
  if (digest.length) {
    ds.innerHTML = `<div class="section-title"><span class="n">FRAMEWORKS</span><h2>框架解读</h2></div>
      <p class="section-lead">不是摘要：每篇写清“怎么设计”和“与之前框架的区别”。点开看设计与差异。</p>
      <div class="digest-grid">${digest.map((d) => `<article class="digest-card"><span class="tag">${esc(d.tag)} · ${esc(d.date)}</span><h3>${esc(d.title)}</h3><p>${esc(d.tldr)}</p>
        <details><summary>设计与差异</summary><p><b>设计</b> ${esc(d.design)}</p><p><b>差异</b> ${esc(d.diff)}</p></details>
        <p class="digest-sources">${(d.sources || []).map((u) => `<a href="${esc(u)}">来源 ↗</a>`).join(' · ')}</p></article>`).join('')}</div>`;
  }
})();
