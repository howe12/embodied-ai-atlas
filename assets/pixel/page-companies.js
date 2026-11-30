(() => {
  const D = window.EA_DATA;
  if (!D) return;
  PixelShell.mount(null);
  const items = D.companies || [];
  const regions = [...new Set(items.map((x) => x.region).filter(Boolean))];
  const forms = [...new Set(items.flatMap((x) => x.forms || []))];
  const esc = PixelLedger.esc;
  PixelLedger.init({
    eyebrow: 'ECOSYSTEM / COMPANIES',
    title: '企业图谱',
    lead: '59 家具身智能企业，按区域、形态与任务筛选。先看“谁在做”，再看“用什么模型、卡在哪”。',
    stats: [{ n: items.length, label: '企业' }, { n: regions.length, label: '区域' }, { n: forms.length, label: '形态' }],
    items,
    filters: regions.map((r) => ({ label: r, test: (x) => x.region === r })),
    selects: [{ label: '形态', options: forms, test: (v, x) => (x.forms || []).includes(v) }],
    search: (x) => [x.name, x.en, x.city, x.region, x.model, x.note, x.stage, ...(x.forms || []), ...(x.tasks || [])].join(' '),
    placeholder: '搜索企业 / 模型 / 任务',
    card: (x) => `<span class="tag">${esc(x.region)} · ${esc(x.city || '—')}</span>
      <h3>${esc(x.name)}</h3><span class="en">${esc(x.en || '')}</span>
      <p class="def">${esc(x.note || '')}</p>
      <div class="meta"><span>${(x.forms || []).join(' · ')}</span><span>${esc(x.stage || '')}</span></div>`,
    detail: (x) => `<p class="en">${esc(x.en || '')}</p><h1>${esc(x.name)}</h1>
      <p>${esc(x.note || '')}</p>
      <h4>区域 / 阶段</h4><p>${esc(x.region)} · ${esc(x.city || '')} · ${esc(x.stage || '')}</p>
      <h4>形态</h4><div class="tags">${(x.forms || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <h4>任务</h4><div class="tags">${(x.tasks || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <h4>模型 / 数据</h4><p>${esc(x.model || '—')}<br>${esc(x.data || '')}</p>
      <p><a href="${esc(x.url)}" target="_blank" rel="noopener">官网 ↗</a></p>`
  });
})();
