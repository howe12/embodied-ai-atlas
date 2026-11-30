/* 通用账本页：筛选 + 搜索 + 卡片/表格 + 详情抽屉 */
window.PixelLedger = (() => {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function init(cfg) {
    const $ = (s) => document.querySelector(s);
    const head = $('#ledgerHead'), filters = $('#ledgerFilters'), bodyEl = $('#ledgerBody');
    head.innerHTML = `<div><p class="eyebrow">${cfg.eyebrow}</p><h1>${cfg.title}</h1><p>${cfg.lead}</p></div>
      <div class="page-stats">${(cfg.stats || []).map((s) => `<div><b>${s.n}</b>${s.label}</div>`).join('')}</div>`;

    let filter = cfg.initialFilter || '全部', q = '', shown = cfg.limit || 9999, date = cfg.dates ? cfg.dates[0] : null;
    const selVals = {};
    const filtersDef = [{ label: '全部', test: () => true }, ...(cfg.filters || [])];
    filters.innerHTML = filtersDef.map((f, i) => `<button type="button" class="chip-pixel${f.label === filter ? ' on' : ''}" data-i="${i}">${f.label}</button>`).join('')
      + (cfg.dates ? `<label class="date-pixel">日期 <select id="ledgerDate">${cfg.dates.map((d) => `<option>${d}</option>`).join('')}</select></label>` : '')
      + (cfg.selects || []).map((s, i) => `<label class="date-pixel">${s.label} <select data-s="${i}"><option value="">全部</option>${s.options.map((o) => `<option>${o}</option>`).join('')}</select></label>`).join('')
      + `<label class="search-pixel"><input id="ledgerQ" type="search" placeholder="${cfg.placeholder || '搜索'}" aria-label="搜索"><kbd>/</kbd></label>`;

    filters.querySelectorAll('.chip-pixel').forEach((b) => b.addEventListener('click', () => {
      filters.querySelectorAll('.chip-pixel').forEach((x) => x.classList.toggle('on', x === b));
      filter = filtersDef[Number(b.dataset.i)].label; shown = cfg.limit || 9999; draw();
    }));
    filters.querySelector('#ledgerQ').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); shown = cfg.limit || 9999; draw(); });
    document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') { e.preventDefault(); filters.querySelector('#ledgerQ').focus(); } });
    if (cfg.dates) filters.querySelector('#ledgerDate').addEventListener('change', (e) => { date = e.target.value; draw(); });
    (cfg.selects || []).forEach((s, i) => {
      filters.querySelector(`select[data-s="${i}"]`).addEventListener('change', (e) => { selVals[i] = e.target.value; draw(); });
    });

    function rows() {
      let r = cfg.items.slice();
      if (cfg.dates && date) r = r.filter((x) => x.date === date);
      const fdef = filtersDef.find((f) => f.label === filter);
      if (fdef) r = r.filter(fdef.test);
      (cfg.selects || []).forEach((s, i) => { if (selVals[i]) r = r.filter((x) => s.test(selVals[i], x)); });
      if (q) r = r.filter((x) => (cfg.search ? cfg.search(x) : JSON.stringify(x)).toLowerCase().includes(q));
      if (cfg.sort) r.sort(cfg.sort);
      return r;
    }
    function draw() {
      const r = rows(), slice = r.slice(0, shown);
      $('#ledgerCount').textContent = `显示 ${slice.length} / ${r.length}` + (cfg.dates && date ? ` · ${date}` : '');
      if (!r.length) { bodyEl.innerHTML = '<p class="empty-pixel">没有匹配的条目。换个筛选或关键词。</p>'; return; }
      if (cfg.view === 'table') {
        bodyEl.innerHTML = `<div class="p-table-wrap"><table class="p-table"><thead><tr>${cfg.columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${slice.map((x, i) => `<tr data-i="${i}">${cfg.row(x)}</tr>`).join('')}</tbody></table></div>`;
        bodyEl.querySelectorAll('tbody tr').forEach((tr) => {
          [...tr.children].forEach((td, i) => { td.dataset.label = cfg.columns[i] || ''; });
          tr.addEventListener('click', () => openDetail(slice[Number(tr.dataset.i)]));
        });
      } else {
        bodyEl.innerHTML = `<section class="ledger">${slice.map((x, i) => `<article class="p-card" data-i="${i}" tabindex="0" role="button">${cfg.card(x)}</article>`).join('')}</section>`;
        bodyEl.querySelectorAll('.p-card').forEach((el) => {
          const act = () => openDetail(slice[Number(el.dataset.i)]);
          el.addEventListener('click', act);
          el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
        });
      }
      if (cfg.limit && shown < r.length) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'load-more'; b.textContent = '加载更多';
        b.addEventListener('click', () => { shown += cfg.limit; draw(); });
        bodyEl.appendChild(b);
      }
      if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ block: 'center' }); }
    }
    function openDetail(item) {
      const d = document.getElementById('ledgerDrawer');
      if (!d || !cfg.detail) return;
      d.innerHTML = `<button class="close" id="drawerClose" type="button">CLOSE / 关闭</button><div class="drawer-body">${cfg.detail(item)}</div>`;
      d.hidden = false; document.body.style.overflow = 'hidden';
      document.getElementById('drawerClose').addEventListener('click', close);
      document.getElementById('drawerClose').focus();
    }
    function close() { const d = document.getElementById('ledgerDrawer'); if (d) d.hidden = true; document.body.style.overflow = ''; }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    draw();
  }
  return { init, esc };
})();
